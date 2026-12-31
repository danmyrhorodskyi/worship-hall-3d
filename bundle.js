var jK="172",p9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},m9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yK=0,TQ=1,vK=2;var SQ=1,WJ=2,H9=3,g6=0,l8=1,g8=2,d9=0,z7=1,jQ=2,yQ=3,vQ=4,fK=5,p6=100,bK=101,xK=102,hK=103,gK=104,pK=200,mK=201,dK=202,uK=203,lK=204,cK=205,nK=206,sK=207,iK=208,oK=209,aK=210,rK=211,tK=212,eK=213,JZ=214,OJ=0,DJ=1,HJ=2,_7=3,FJ=4,RJ=5,VJ=6,GJ=7,QZ=0,$Z=1,KZ=2,P9=0,ZZ=1,UZ=2,YZ=3,MJ=4,NZ=5,XZ=6,qZ=7;var m6=301,Z6=302,kJ=303,zJ=304,I7=306,B7=1000,L7=1001,EZ=1002,d6=1003,WZ=1004;var C7=1005;var U6=1006,_J=1007;var u6=1008;var u9=1009,OZ=1010,DZ=1011,w7=1012,fQ=1013,l6=1014,l9=1015,P7=1016,bQ=1017,xQ=1018,c6=1020,HZ=35902,FZ=1021,RZ=1022,F9=1023,VZ=1024,GZ=1025,IJ=1026,A7=1027,MZ=1028,hQ=1029,kZ=1030,gQ=1031;var pQ=1033,BJ=33776,LJ=33777,CJ=33778,wJ=33779,mQ=35840,dQ=35841,uQ=35842,lQ=35843,cQ=36196,nQ=37492,sQ=37496,iQ=37808,oQ=37809,aQ=37810,rQ=37811,tQ=37812,eQ=37813,J$=37814,Q$=37815,$$=37816,K$=37817,Z$=37818,U$=37819,Y$=37820,N$=37821,PJ=36492,X$=36494,q$=36495,zZ=36283,E$=36284,W$=36285,O$=36286;var _Z=3201;var IZ=0,BZ=1,Y6="",n6="srgb",T7="srgb-linear",D$="linear",F8="srgb";var LZ=512,CZ=513,wZ=514,H$=515,PZ=516,AZ=517,TZ=518,SZ=519;var F$="300 es",jZ=2000;class A9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let K=this._listeners[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,U=K.length;Z<U;Z++)K[Z].call(this,J);J.target=null}}}var b8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],NK=1234567,D7=Math.PI/180,$6=180/Math.PI;function N6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(b8[J&255]+b8[J>>8&255]+b8[J>>16&255]+b8[J>>24&255]+"-"+b8[Q&255]+b8[Q>>8&255]+"-"+b8[Q>>16&15|64]+b8[Q>>24&255]+"-"+b8[$&63|128]+b8[$>>8&255]+"-"+b8[$>>16&255]+b8[$>>24&255]+b8[K&255]+b8[K>>8&255]+b8[K>>16&255]+b8[K>>24&255]).toLowerCase()}function r0(J,Q,$){return Math.max(Q,Math.min($,J))}function R$(J,Q){return(J%Q+Q)%Q}function JY(J,Q,$,K,Z){return K+(J-Q)*(Z-K)/($-Q)}function QY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function H7(J,Q,$){return(1-$)*J+$*Q}function $Y(J,Q,$,K){return H7(J,Q,1-Math.exp(-$*K))}function KY(J,Q=1){return Q-Math.abs(R$(J,Q*2)-Q)}function ZY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function UY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function YY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function NY(J,Q){return J+Math.random()*(Q-J)}function XY(J){return J*(0.5-Math.random())}function qY(J){if(J!==void 0)NK=J;let Q=NK+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function EY(J){return J*D7}function WY(J){return J*$6}function OY(J){return(J&J-1)===0&&J!==0}function DY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function HY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function FY(J,Q,$,K,Z){let{cos:U,sin:Y}=Math,N=U($/2),q=Y($/2),X=U((Q+K)/2),E=Y((Q+K)/2),W=U((Q-K)/2),O=Y((Q-K)/2),D=U((K-Q)/2),R=Y((K-Q)/2);switch(Z){case"XYX":J.set(N*E,q*W,q*O,N*X);break;case"YZY":J.set(q*O,N*E,q*W,N*X);break;case"ZXZ":J.set(q*W,q*O,N*E,N*X);break;case"XZX":J.set(N*E,q*R,q*D,N*X);break;case"YXY":J.set(q*D,N*E,q*R,N*X);break;case"ZYZ":J.set(q*R,q*D,N*E,N*X);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function f6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function u8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var V$={DEG2RAD:D7,RAD2DEG:$6,generateUUID:N6,clamp:r0,euclideanModulo:R$,mapLinear:JY,inverseLerp:QY,lerp:H7,damp:$Y,pingpong:KY,smoothstep:ZY,smootherstep:UY,randInt:YY,randFloat:NY,randFloatSpread:XY,seededRandom:qY,degToRad:EY,radToDeg:WY,isPowerOfTwo:OY,ceilPowerOfTwo:DY,floorPowerOfTwo:HY,setQuaternionFromProperEuler:FY,normalize:u8,denormalize:f6};class H0{constructor(J=0,Q=0){H0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(r0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(r0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,U=this.y-J.y;return this.x=Z*$-U*K+J.x,this.y=Z*K+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class o0{constructor(J,Q,$,K,Z,U,Y,N,q){if(o0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,Y,N,q)}set(J,Q,$,K,Z,U,Y,N,q){let X=this.elements;return X[0]=J,X[1]=K,X[2]=Y,X[3]=Q,X[4]=Z,X[5]=N,X[6]=$,X[7]=U,X[8]=q,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],Y=$[3],N=$[6],q=$[1],X=$[4],E=$[7],W=$[2],O=$[5],D=$[8],R=K[0],V=K[3],F=K[6],H=K[1],_=K[4],G=K[7],L=K[2],j=K[5],I=K[8];return Z[0]=U*R+Y*H+N*L,Z[3]=U*V+Y*_+N*j,Z[6]=U*F+Y*G+N*I,Z[1]=q*R+X*H+E*L,Z[4]=q*V+X*_+E*j,Z[7]=q*F+X*G+E*I,Z[2]=W*R+O*H+D*L,Z[5]=W*V+O*_+D*j,Z[8]=W*F+O*G+D*I,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],Y=J[5],N=J[6],q=J[7],X=J[8];return Q*U*X-Q*Y*q-$*Z*X+$*Y*N+K*Z*q-K*U*N}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],Y=J[5],N=J[6],q=J[7],X=J[8],E=X*U-Y*q,W=Y*N-X*Z,O=q*Z-U*N,D=Q*E+$*W+K*O;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/D;return J[0]=E*R,J[1]=(K*q-X*$)*R,J[2]=(Y*$-K*U)*R,J[3]=W*R,J[4]=(X*Q-K*N)*R,J[5]=(K*Z-Y*Q)*R,J[6]=O*R,J[7]=($*N-q*Q)*R,J[8]=(U*Q-$*Z)*R,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,U,Y){let N=Math.cos(Z),q=Math.sin(Z);return this.set($*N,$*q,-$*(N*U+q*Y)+U+J,-K*q,K*N,-K*(-q*U+N*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply(KQ.makeScale(J,Q)),this}rotate(J){return this.premultiply(KQ.makeRotation(-J)),this}translate(J,Q){return this.premultiply(KQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var KQ=new o0;function G$(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function V7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function yZ(){let J=V7("canvas");return J.style.display="block",J}var XK={};function X6(J){if(J in XK)return;XK[J]=!0,console.warn(J)}function vZ(J,Q,$){return new Promise(function(K,Z){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:K()}}setTimeout(U,$)})}function fZ(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function bZ(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var qK=new o0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),EK=new o0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function RY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,U,Y){if(this.enabled===!1||U===Y||!U||!Y)return Z;if(this.spaces[U].transfer==="srgb")Z.r=C9(Z.r),Z.g=C9(Z.g),Z.b=C9(Z.b);if(this.spaces[U].primaries!==this.spaces[Y].primaries)Z.applyMatrix3(this.spaces[U].toXYZ),Z.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")Z.r=x6(Z.r),Z.g=x6(Z.g),Z.b=x6(Z.b);return Z},fromWorkingColorSpace:function(Z,U){return this.convert(Z,this.workingColorSpace,U)},toWorkingColorSpace:function(Z,U){return this.convert(Z,U,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getLuminanceCoefficients:function(Z,U=this.workingColorSpace){return Z.fromArray(this.spaces[U].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,U,Y){return Z.copy(this.spaces[U].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:qK,fromXYZ:EK,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:qK,fromXYZ:EK,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var Z8=RY();function C9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function x6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var I6;class M${static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(I6===void 0)I6=V7("canvas");I6.width=J.width,I6.height=J.height;let $=I6.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=I6}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=V7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let U=0;U<Z.length;U++)Z[U]=C9(Z[U]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(C9(Q[$]/255)*255);else Q[$]=C9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var VY=0;class AJ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:VY++}),this.uuid=N6(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let U=0,Y=K.length;U<Y;U++)if(K[U].isDataTexture)Z.push(ZQ(K[U].image));else Z.push(ZQ(K[U]))}else Z=ZQ(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function ZQ(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return M$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var GY=0;class h8 extends A9{constructor(J=h8.DEFAULT_IMAGE,Q=h8.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,U=1008,Y=1023,N=1009,q=h8.DEFAULT_ANISOTROPY,X=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:GY++}),this.uuid=N6(),this.name="",this.source=new AJ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=U,this.anisotropy=q,this.format=Y,this.internalFormat=null,this.type=N,this.offset=new H0(0,0),this.repeat=new H0(1,1),this.center=new H0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new o0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=X,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}h8.DEFAULT_IMAGE=null;h8.DEFAULT_MAPPING=300;h8.DEFAULT_ANISOTROPY=1;class Y8{constructor(J=0,Q=0,$=0,K=1){Y8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K+U[12]*Z,this.y=U[1]*Q+U[5]*$+U[9]*K+U[13]*Z,this.z=U[2]*Q+U[6]*$+U[10]*K+U[14]*Z,this.w=U[3]*Q+U[7]*$+U[11]*K+U[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,U=0.01,Y=0.1,N=J.elements,q=N[0],X=N[4],E=N[8],W=N[1],O=N[5],D=N[9],R=N[2],V=N[6],F=N[10];if(Math.abs(X-W)<0.01&&Math.abs(E-R)<0.01&&Math.abs(D-V)<0.01){if(Math.abs(X+W)<0.1&&Math.abs(E+R)<0.1&&Math.abs(D+V)<0.1&&Math.abs(q+O+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let _=(q+1)/2,G=(O+1)/2,L=(F+1)/2,j=(X+W)/4,I=(E+R)/4,P=(D+V)/4;if(_>G&&_>L)if(_<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(_),K=j/$,Z=I/$;else if(G>L)if(G<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(G),$=j/K,Z=P/K;else if(L<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(L),$=I/Z,K=P/Z;return this.set($,K,Z,Q),this}let H=Math.sqrt((V-D)*(V-D)+(E-R)*(E-R)+(W-X)*(W-X));if(Math.abs(H)<0.001)H=1;return this.x=(V-D)/H,this.y=(E-R)/H,this.z=(W-X)/H,this.w=Math.acos((q+O+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this.z=r0(this.z,J.z,Q.z),this.w=r0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this.z=r0(this.z,J,Q),this.w=r0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(r0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class k$ extends A9{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new Y8(0,0,J,Q),this.scissorTest=!1,this.viewport=new Y8(0,0,J,Q);let K={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let Z=new h8(K,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);Z.flipY=!1,Z.generateMipmaps=$.generateMipmaps,Z.internalFormat=$.internalFormat,this.textures=[];let U=$.count;for(let Y=0;Y<U;Y++)this.textures[Y]=Z.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,Z=this.textures.length;K<Z;K++)this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,K=J.textures.length;$<K;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new AJ(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class T9 extends k${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class TJ extends h8{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class z$ extends h8{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class q9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,U,Y){let N=$[K+0],q=$[K+1],X=$[K+2],E=$[K+3],W=Z[U+0],O=Z[U+1],D=Z[U+2],R=Z[U+3];if(Y===0){J[Q+0]=N,J[Q+1]=q,J[Q+2]=X,J[Q+3]=E;return}if(Y===1){J[Q+0]=W,J[Q+1]=O,J[Q+2]=D,J[Q+3]=R;return}if(E!==R||N!==W||q!==O||X!==D){let V=1-Y,F=N*W+q*O+X*D+E*R,H=F>=0?1:-1,_=1-F*F;if(_>Number.EPSILON){let L=Math.sqrt(_),j=Math.atan2(L,F*H);V=Math.sin(V*j)/L,Y=Math.sin(Y*j)/L}let G=Y*H;if(N=N*V+W*G,q=q*V+O*G,X=X*V+D*G,E=E*V+R*G,V===1-Y){let L=1/Math.sqrt(N*N+q*q+X*X+E*E);N*=L,q*=L,X*=L,E*=L}}J[Q]=N,J[Q+1]=q,J[Q+2]=X,J[Q+3]=E}static multiplyQuaternionsFlat(J,Q,$,K,Z,U){let Y=$[K],N=$[K+1],q=$[K+2],X=$[K+3],E=Z[U],W=Z[U+1],O=Z[U+2],D=Z[U+3];return J[Q]=Y*D+X*E+N*O-q*W,J[Q+1]=N*D+X*W+q*E-Y*O,J[Q+2]=q*D+X*O+Y*W-N*E,J[Q+3]=X*D-Y*E-N*W-q*O,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:U}=J,Y=Math.cos,N=Math.sin,q=Y($/2),X=Y(K/2),E=Y(Z/2),W=N($/2),O=N(K/2),D=N(Z/2);switch(U){case"XYZ":this._x=W*X*E+q*O*D,this._y=q*O*E-W*X*D,this._z=q*X*D+W*O*E,this._w=q*X*E-W*O*D;break;case"YXZ":this._x=W*X*E+q*O*D,this._y=q*O*E-W*X*D,this._z=q*X*D-W*O*E,this._w=q*X*E+W*O*D;break;case"ZXY":this._x=W*X*E-q*O*D,this._y=q*O*E+W*X*D,this._z=q*X*D+W*O*E,this._w=q*X*E-W*O*D;break;case"ZYX":this._x=W*X*E-q*O*D,this._y=q*O*E+W*X*D,this._z=q*X*D-W*O*E,this._w=q*X*E+W*O*D;break;case"YZX":this._x=W*X*E+q*O*D,this._y=q*O*E+W*X*D,this._z=q*X*D-W*O*E,this._w=q*X*E-W*O*D;break;case"XZY":this._x=W*X*E-q*O*D,this._y=q*O*E-W*X*D,this._z=q*X*D+W*O*E,this._w=q*X*E+W*O*D;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],U=Q[1],Y=Q[5],N=Q[9],q=Q[2],X=Q[6],E=Q[10],W=$+Y+E;if(W>0){let O=0.5/Math.sqrt(W+1);this._w=0.25/O,this._x=(X-N)*O,this._y=(Z-q)*O,this._z=(U-K)*O}else if($>Y&&$>E){let O=2*Math.sqrt(1+$-Y-E);this._w=(X-N)/O,this._x=0.25*O,this._y=(K+U)/O,this._z=(Z+q)/O}else if(Y>E){let O=2*Math.sqrt(1+Y-$-E);this._w=(Z-q)/O,this._x=(K+U)/O,this._y=0.25*O,this._z=(N+X)/O}else{let O=2*Math.sqrt(1+E-$-Y);this._w=(U-K)/O,this._x=(Z+q)/O,this._y=(N+X)/O,this._z=0.25*O}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(r0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,Y=Q._x,N=Q._y,q=Q._z,X=Q._w;return this._x=$*X+U*Y+K*q-Z*N,this._y=K*X+U*N+Z*Y-$*q,this._z=Z*X+U*q+$*N-K*Y,this._w=U*X-$*Y-K*N-Z*q,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,K=this._y,Z=this._z,U=this._w,Y=U*J._w+$*J._x+K*J._y+Z*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=U,this._x=$,this._y=K,this._z=Z,this;let N=1-Y*Y;if(N<=Number.EPSILON){let O=1-Q;return this._w=O*U+Q*this._w,this._x=O*$+Q*this._x,this._y=O*K+Q*this._y,this._z=O*Z+Q*this._z,this.normalize(),this}let q=Math.sqrt(N),X=Math.atan2(q,Y),E=Math.sin((1-Q)*X)/q,W=Math.sin(Q*X)/q;return this._w=U*E+this._w*W,this._x=$*E+this._x*W,this._y=K*E+this._y*W,this._z=Z*E+this._z*W,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(J=0,Q=0,$=0){C.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(WK.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(WK.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,U=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*U,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*U,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,U=J.y,Y=J.z,N=J.w,q=2*(U*K-Y*$),X=2*(Y*Q-Z*K),E=2*(Z*$-U*Q);return this.x=Q+N*q+U*E-Y*X,this.y=$+N*X+Y*q-Z*E,this.z=K+N*E+Z*X-U*q,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this.z=r0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this.z=r0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(r0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,U=Q.x,Y=Q.y,N=Q.z;return this.x=K*N-Z*Y,this.y=Z*U-$*N,this.z=$*Y-K*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return UQ.copy(this).projectOnVector(J),this.sub(UQ)}reflect(J){return this.sub(UQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(r0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var UQ=new C,WK=new q9;class q6{constructor(J=new C(1/0,1/0,1/0),Q=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(Z9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(Z9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=Z9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0)for(let U=0,Y=Z.count;U<Y;U++){if(J.isMesh===!0)J.getVertexPosition(U,Z9);else Z9.fromBufferAttribute(Z,U);Z9.applyMatrix4(J.matrixWorld),this.expandByPoint(Z9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();u7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();u7.copy($.boundingBox)}u7.applyMatrix4(J.matrixWorld),this.union(u7)}}let K=J.children;for(let Z=0,U=K.length;Z<U;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,Z9),Z9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(X7),l7.subVectors(this.max,X7),B6.subVectors(J.a,X7),L6.subVectors(J.b,X7),C6.subVectors(J.c,X7),v9.subVectors(L6,B6),f9.subVectors(C6,L6),t9.subVectors(B6,C6);let Q=[0,-v9.z,v9.y,0,-f9.z,f9.y,0,-t9.z,t9.y,v9.z,0,-v9.x,f9.z,0,-f9.x,t9.z,0,-t9.x,-v9.y,v9.x,0,-f9.y,f9.x,0,-t9.y,t9.x,0];if(!YQ(Q,B6,L6,C6,l7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!YQ(Q,B6,L6,C6,l7))return!1;return c7.crossVectors(v9,f9),Q=[c7.x,c7.y,c7.z],YQ(Q,B6,L6,C6,l7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,Z9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(Z9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return z9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),z9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),z9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),z9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),z9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),z9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),z9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),z9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(z9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var z9=[new C,new C,new C,new C,new C,new C,new C,new C],Z9=new C,u7=new q6,B6=new C,L6=new C,C6=new C,v9=new C,f9=new C,t9=new C,X7=new C,l7=new C,c7=new C,e9=new C;function YQ(J,Q,$,K,Z){for(let U=0,Y=J.length-3;U<=Y;U+=3){e9.fromArray(J,U);let N=Z.x*Math.abs(e9.x)+Z.y*Math.abs(e9.y)+Z.z*Math.abs(e9.z),q=Q.dot(e9),X=$.dot(e9),E=K.dot(e9);if(Math.max(-Math.max(q,X,E),Math.min(q,X,E))>N)return!1}return!0}var MY=new q6,q7=new C,NQ=new C;class S7{constructor(J=new C,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else MY.setFromPoints(J).getCenter($);let K=0;for(let Z=0,U=J.length;Z<U;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;q7.subVectors(J,this.center);let Q=q7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(q7,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else NQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(q7.copy(J.center).add(NQ)),this.expandByPoint(q7.copy(J.center).sub(NQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var _9=new C,XQ=new C,n7=new C,b9=new C,qQ=new C,s7=new C,EQ=new C;class j7{constructor(J=new C,Q=new C(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,_9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=_9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return _9.copy(this.origin).addScaledVector(this.direction,Q),_9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){XQ.copy(J).add(Q).multiplyScalar(0.5),n7.copy(Q).sub(J).normalize(),b9.copy(this.origin).sub(XQ);let Z=J.distanceTo(Q)*0.5,U=-this.direction.dot(n7),Y=b9.dot(this.direction),N=-b9.dot(n7),q=b9.lengthSq(),X=Math.abs(1-U*U),E,W,O,D;if(X>0)if(E=U*N-Y,W=U*Y-N,D=Z*X,E>=0)if(W>=-D)if(W<=D){let R=1/X;E*=R,W*=R,O=E*(E+U*W+2*Y)+W*(U*E+W+2*N)+q}else W=Z,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*N)+q;else W=-Z,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*N)+q;else if(W<=-D)E=Math.max(0,-(-U*Z+Y)),W=E>0?-Z:Math.min(Math.max(-Z,-N),Z),O=-E*E+W*(W+2*N)+q;else if(W<=D)E=0,W=Math.min(Math.max(-Z,-N),Z),O=W*(W+2*N)+q;else E=Math.max(0,-(U*Z+Y)),W=E>0?Z:Math.min(Math.max(-Z,-N),Z),O=-E*E+W*(W+2*N)+q;else W=U>0?-Z:Z,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*N)+q;if($)$.copy(this.origin).addScaledVector(this.direction,E);if(K)K.copy(XQ).addScaledVector(n7,W);return O}intersectSphere(J,Q){_9.subVectors(J.center,this.origin);let $=_9.dot(this.direction),K=_9.dot(_9)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let U=Math.sqrt(Z-K),Y=$-U,N=$+U;if(N<0)return null;if(Y<0)return this.at(N,Q);return this.at(Y,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,U,Y,N,q=1/this.direction.x,X=1/this.direction.y,E=1/this.direction.z,W=this.origin;if(q>=0)$=(J.min.x-W.x)*q,K=(J.max.x-W.x)*q;else $=(J.max.x-W.x)*q,K=(J.min.x-W.x)*q;if(X>=0)Z=(J.min.y-W.y)*X,U=(J.max.y-W.y)*X;else Z=(J.max.y-W.y)*X,U=(J.min.y-W.y)*X;if($>U||Z>K)return null;if(Z>$||isNaN($))$=Z;if(U<K||isNaN(K))K=U;if(E>=0)Y=(J.min.z-W.z)*E,N=(J.max.z-W.z)*E;else Y=(J.max.z-W.z)*E,N=(J.min.z-W.z)*E;if($>N||Y>K)return null;if(Y>$||$!==$)$=Y;if(N<K||K!==K)K=N;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,_9)!==null}intersectTriangle(J,Q,$,K,Z){qQ.subVectors(Q,J),s7.subVectors($,J),EQ.crossVectors(qQ,s7);let U=this.direction.dot(EQ),Y;if(U>0){if(K)return null;Y=1}else if(U<0)Y=-1,U=-U;else return null;b9.subVectors(this.origin,J);let N=Y*this.direction.dot(s7.crossVectors(b9,s7));if(N<0)return null;let q=Y*this.direction.dot(qQ.cross(b9));if(q<0)return null;if(N+q>U)return null;let X=-Y*b9.dot(EQ);if(X<0)return null;return this.at(X/U,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class D8{constructor(J,Q,$,K,Z,U,Y,N,q,X,E,W,O,D,R,V){if(D8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,Y,N,q,X,E,W,O,D,R,V)}set(J,Q,$,K,Z,U,Y,N,q,X,E,W,O,D,R,V){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=$,F[12]=K,F[1]=Z,F[5]=U,F[9]=Y,F[13]=N,F[2]=q,F[6]=X,F[10]=E,F[14]=W,F[3]=O,F[7]=D,F[11]=R,F[15]=V,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new D8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,K=1/w6.setFromMatrixColumn(J,0).length(),Z=1/w6.setFromMatrixColumn(J,1).length(),U=1/w6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,U=Math.cos($),Y=Math.sin($),N=Math.cos(K),q=Math.sin(K),X=Math.cos(Z),E=Math.sin(Z);if(J.order==="XYZ"){let W=U*X,O=U*E,D=Y*X,R=Y*E;Q[0]=N*X,Q[4]=-N*E,Q[8]=q,Q[1]=O+D*q,Q[5]=W-R*q,Q[9]=-Y*N,Q[2]=R-W*q,Q[6]=D+O*q,Q[10]=U*N}else if(J.order==="YXZ"){let W=N*X,O=N*E,D=q*X,R=q*E;Q[0]=W+R*Y,Q[4]=D*Y-O,Q[8]=U*q,Q[1]=U*E,Q[5]=U*X,Q[9]=-Y,Q[2]=O*Y-D,Q[6]=R+W*Y,Q[10]=U*N}else if(J.order==="ZXY"){let W=N*X,O=N*E,D=q*X,R=q*E;Q[0]=W-R*Y,Q[4]=-U*E,Q[8]=D+O*Y,Q[1]=O+D*Y,Q[5]=U*X,Q[9]=R-W*Y,Q[2]=-U*q,Q[6]=Y,Q[10]=U*N}else if(J.order==="ZYX"){let W=U*X,O=U*E,D=Y*X,R=Y*E;Q[0]=N*X,Q[4]=D*q-O,Q[8]=W*q+R,Q[1]=N*E,Q[5]=R*q+W,Q[9]=O*q-D,Q[2]=-q,Q[6]=Y*N,Q[10]=U*N}else if(J.order==="YZX"){let W=U*N,O=U*q,D=Y*N,R=Y*q;Q[0]=N*X,Q[4]=R-W*E,Q[8]=D*E+O,Q[1]=E,Q[5]=U*X,Q[9]=-Y*X,Q[2]=-q*X,Q[6]=O*E+D,Q[10]=W-R*E}else if(J.order==="XZY"){let W=U*N,O=U*q,D=Y*N,R=Y*q;Q[0]=N*X,Q[4]=-E,Q[8]=q*X,Q[1]=W*E+R,Q[5]=U*X,Q[9]=O*E-D,Q[2]=D*E-O,Q[6]=Y*X,Q[10]=R*E+W}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(kY,J,zY)}lookAt(J,Q,$){let K=this.elements;if(a8.subVectors(J,Q),a8.lengthSq()===0)a8.z=1;if(a8.normalize(),x9.crossVectors($,a8),x9.lengthSq()===0){if(Math.abs($.z)===1)a8.x+=0.0001;else a8.z+=0.0001;a8.normalize(),x9.crossVectors($,a8)}return x9.normalize(),i7.crossVectors(a8,x9),K[0]=x9.x,K[4]=i7.x,K[8]=a8.x,K[1]=x9.y,K[5]=i7.y,K[9]=a8.y,K[2]=x9.z,K[6]=i7.z,K[10]=a8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],Y=$[4],N=$[8],q=$[12],X=$[1],E=$[5],W=$[9],O=$[13],D=$[2],R=$[6],V=$[10],F=$[14],H=$[3],_=$[7],G=$[11],L=$[15],j=K[0],I=K[4],P=K[8],y=K[12],k=K[1],M=K[5],A=K[9],v=K[13],f=K[2],m=K[6],i=K[10],d=K[14],t=K[3],l=K[7],e=K[11],q0=K[15];return Z[0]=U*j+Y*k+N*f+q*t,Z[4]=U*I+Y*M+N*m+q*l,Z[8]=U*P+Y*A+N*i+q*e,Z[12]=U*y+Y*v+N*d+q*q0,Z[1]=X*j+E*k+W*f+O*t,Z[5]=X*I+E*M+W*m+O*l,Z[9]=X*P+E*A+W*i+O*e,Z[13]=X*y+E*v+W*d+O*q0,Z[2]=D*j+R*k+V*f+F*t,Z[6]=D*I+R*M+V*m+F*l,Z[10]=D*P+R*A+V*i+F*e,Z[14]=D*y+R*v+V*d+F*q0,Z[3]=H*j+_*k+G*f+L*t,Z[7]=H*I+_*M+G*m+L*l,Z[11]=H*P+_*A+G*i+L*e,Z[15]=H*y+_*v+G*d+L*q0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],U=J[1],Y=J[5],N=J[9],q=J[13],X=J[2],E=J[6],W=J[10],O=J[14],D=J[3],R=J[7],V=J[11],F=J[15];return D*(+Z*N*E-K*q*E-Z*Y*W+$*q*W+K*Y*O-$*N*O)+R*(+Q*N*O-Q*q*W+Z*U*W-K*U*O+K*q*X-Z*N*X)+V*(+Q*q*E-Q*Y*O-Z*U*E+$*U*O+Z*Y*X-$*q*X)+F*(-K*Y*X-Q*N*E+Q*Y*W+K*U*E-$*U*W+$*N*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],Y=J[5],N=J[6],q=J[7],X=J[8],E=J[9],W=J[10],O=J[11],D=J[12],R=J[13],V=J[14],F=J[15],H=E*V*q-R*W*q+R*N*O-Y*V*O-E*N*F+Y*W*F,_=D*W*q-X*V*q-D*N*O+U*V*O+X*N*F-U*W*F,G=X*R*q-D*E*q+D*Y*O-U*R*O-X*Y*F+U*E*F,L=D*E*N-X*R*N-D*Y*W+U*R*W+X*Y*V-U*E*V,j=Q*H+$*_+K*G+Z*L;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/j;return J[0]=H*I,J[1]=(R*W*Z-E*V*Z-R*K*O+$*V*O+E*K*F-$*W*F)*I,J[2]=(Y*V*Z-R*N*Z+R*K*q-$*V*q-Y*K*F+$*N*F)*I,J[3]=(E*N*Z-Y*W*Z-E*K*q+$*W*q+Y*K*O-$*N*O)*I,J[4]=_*I,J[5]=(X*V*Z-D*W*Z+D*K*O-Q*V*O-X*K*F+Q*W*F)*I,J[6]=(D*N*Z-U*V*Z-D*K*q+Q*V*q+U*K*F-Q*N*F)*I,J[7]=(U*W*Z-X*N*Z+X*K*q-Q*W*q-U*K*O+Q*N*O)*I,J[8]=G*I,J[9]=(D*E*Z-X*R*Z-D*$*O+Q*R*O+X*$*F-Q*E*F)*I,J[10]=(U*R*Z-D*Y*Z+D*$*q-Q*R*q-U*$*F+Q*Y*F)*I,J[11]=(X*Y*Z-U*E*Z-X*$*q+Q*E*q+U*$*O-Q*Y*O)*I,J[12]=L*I,J[13]=(X*R*K-D*E*K+D*$*W-Q*R*W-X*$*V+Q*E*V)*I,J[14]=(D*Y*K-U*R*K-D*$*N+Q*R*N+U*$*V-Q*Y*V)*I,J[15]=(U*E*K-X*Y*K+X*$*N-Q*E*N-U*$*W+Q*Y*W)*I,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,U=J.x,Y=J.y,N=J.z,q=Z*U,X=Z*Y;return this.set(q*U+$,q*Y-K*N,q*N+K*Y,0,q*Y+K*N,X*Y+$,X*N-K*U,0,q*N-K*Y,X*N+K*U,Z*N*N+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,U){return this.set(1,$,Z,0,J,1,U,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,U=Q._y,Y=Q._z,N=Q._w,q=Z+Z,X=U+U,E=Y+Y,W=Z*q,O=Z*X,D=Z*E,R=U*X,V=U*E,F=Y*E,H=N*q,_=N*X,G=N*E,L=$.x,j=$.y,I=$.z;return K[0]=(1-(R+F))*L,K[1]=(O+G)*L,K[2]=(D-_)*L,K[3]=0,K[4]=(O-G)*j,K[5]=(1-(W+F))*j,K[6]=(V+H)*j,K[7]=0,K[8]=(D+_)*I,K[9]=(V-H)*I,K[10]=(1-(W+R))*I,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements,Z=w6.set(K[0],K[1],K[2]).length(),U=w6.set(K[4],K[5],K[6]).length(),Y=w6.set(K[8],K[9],K[10]).length();if(this.determinant()<0)Z=-Z;J.x=K[12],J.y=K[13],J.z=K[14],U9.copy(this);let q=1/Z,X=1/U,E=1/Y;return U9.elements[0]*=q,U9.elements[1]*=q,U9.elements[2]*=q,U9.elements[4]*=X,U9.elements[5]*=X,U9.elements[6]*=X,U9.elements[8]*=E,U9.elements[9]*=E,U9.elements[10]*=E,Q.setFromRotationMatrix(U9),$.x=Z,$.y=U,$.z=Y,this}makePerspective(J,Q,$,K,Z,U,Y=2000){let N=this.elements,q=2*Z/(Q-J),X=2*Z/($-K),E=(Q+J)/(Q-J),W=($+K)/($-K),O,D;if(Y===2000)O=-(U+Z)/(U-Z),D=-2*U*Z/(U-Z);else if(Y===2001)O=-U/(U-Z),D=-U*Z/(U-Z);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return N[0]=q,N[4]=0,N[8]=E,N[12]=0,N[1]=0,N[5]=X,N[9]=W,N[13]=0,N[2]=0,N[6]=0,N[10]=O,N[14]=D,N[3]=0,N[7]=0,N[11]=-1,N[15]=0,this}makeOrthographic(J,Q,$,K,Z,U,Y=2000){let N=this.elements,q=1/(Q-J),X=1/($-K),E=1/(U-Z),W=(Q+J)*q,O=($+K)*X,D,R;if(Y===2000)D=(U+Z)*E,R=-2*E;else if(Y===2001)D=Z*E,R=-1*E;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return N[0]=2*q,N[4]=0,N[8]=0,N[12]=-W,N[1]=0,N[5]=2*X,N[9]=0,N[13]=-O,N[2]=0,N[6]=0,N[10]=R,N[14]=-D,N[3]=0,N[7]=0,N[11]=0,N[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var w6=new C,U9=new D8,kY=new C(0,0,0),zY=new C(1,1,1),x9=new C,i7=new C,a8=new C,OK=new D8,DK=new q9;class X9{constructor(J=0,Q=0,$=0,K=X9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],U=K[4],Y=K[8],N=K[1],q=K[5],X=K[9],E=K[2],W=K[6],O=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(r0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-X,O),this._z=Math.atan2(-U,Z);else this._x=Math.atan2(W,q),this._z=0;break;case"YXZ":if(this._x=Math.asin(-r0(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(Y,O),this._z=Math.atan2(N,q);else this._y=Math.atan2(-E,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(r0(W,-1,1)),Math.abs(W)<0.9999999)this._y=Math.atan2(-E,O),this._z=Math.atan2(-U,q);else this._y=0,this._z=Math.atan2(N,Z);break;case"ZYX":if(this._y=Math.asin(-r0(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(W,O),this._z=Math.atan2(N,Z);else this._x=0,this._z=Math.atan2(-U,q);break;case"YZX":if(this._z=Math.asin(r0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(-X,q),this._y=Math.atan2(-E,Z);else this._x=0,this._y=Math.atan2(Y,O);break;case"XZY":if(this._z=Math.asin(-r0(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(W,q),this._y=Math.atan2(Y,Z);else this._x=Math.atan2(-X,O),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return OK.makeRotationFromQuaternion(J),this.setFromRotationMatrix(OK,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return DK.setFromEuler(this),this.setFromQuaternion(DK,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}X9.DEFAULT_ORDER="XYZ";class SJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var _Y=0,HK=new C,P6=new q9,I9=new D8,o7=new C,E7=new C,IY=new C,BY=new q9,FK=new C(1,0,0),RK=new C(0,1,0),VK=new C(0,0,1),GK={type:"added"},LY={type:"removed"},A6={type:"childadded",child:null},WQ={type:"childremoved",child:null};class z8 extends A9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:_Y++}),this.uuid=N6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=z8.DEFAULT_UP.clone();let J=new C,Q=new X9,$=new q9,K=new C(1,1,1);function Z(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new D8},normalMatrix:{value:new o0}}),this.matrix=new D8,this.matrixWorld=new D8,this.matrixAutoUpdate=z8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=z8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new SJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return P6.setFromAxisAngle(J,Q),this.quaternion.multiply(P6),this}rotateOnWorldAxis(J,Q){return P6.setFromAxisAngle(J,Q),this.quaternion.premultiply(P6),this}rotateX(J){return this.rotateOnAxis(FK,J)}rotateY(J){return this.rotateOnAxis(RK,J)}rotateZ(J){return this.rotateOnAxis(VK,J)}translateOnAxis(J,Q){return HK.copy(J).applyQuaternion(this.quaternion),this.position.add(HK.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(FK,J)}translateY(J){return this.translateOnAxis(RK,J)}translateZ(J){return this.translateOnAxis(VK,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(I9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)o7.copy(J);else o7.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),E7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)I9.lookAt(E7,o7,this.up);else I9.lookAt(o7,E7,this.up);if(this.quaternion.setFromRotationMatrix(I9),K)I9.extractRotation(K.matrixWorld),P6.setFromRotationMatrix(I9),this.quaternion.premultiply(P6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(GK),A6.child=J,this.dispatchEvent(A6),A6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(LY),WQ.child=J,this.dispatchEvent(WQ),WQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),I9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),I9.multiply(J.parent.matrixWorld);return J.applyMatrix4(I9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(GK),A6.child=J,this.dispatchEvent(A6),A6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E7,J,IY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E7,BY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,this.name!=="")K.name=this.name;if(this.castShadow===!0)K.castShadow=!0;if(this.receiveShadow===!0)K.receiveShadow=!0;if(this.visible===!1)K.visible=!1;if(this.frustumCulled===!1)K.frustumCulled=!1;if(this.renderOrder!==0)K.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.matrixAutoUpdate===!1)K.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.visibility=this._visibility,K.active=this._active,K.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.geometryCount=this._geometryCount,K.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere={center:K.boundingSphere.center.toArray(),radius:K.boundingSphere.radius};if(this.boundingBox!==null)K.boundingBox={min:K.boundingBox.min.toArray(),max:K.boundingBox.max.toArray()}}function Z(Y,N){if(Y[N.uuid]===void 0)Y[N.uuid]=N.toJSON(J);return N.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let N=Y.shapes;if(Array.isArray(N))for(let q=0,X=N.length;q<X;q++){let E=N[q];Z(J.shapes,E)}else Z(J.shapes,N)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let N=0,q=this.material.length;N<q;N++)Y.push(Z(J.materials,this.material[N]));K.material=Y}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let Y=0;Y<this.children.length;Y++)K.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let Y=0;Y<this.animations.length;Y++){let N=this.animations[Y];K.animations.push(Z(J.animations,N))}}if(Q){let Y=U(J.geometries),N=U(J.materials),q=U(J.textures),X=U(J.images),E=U(J.shapes),W=U(J.skeletons),O=U(J.animations),D=U(J.nodes);if(Y.length>0)$.geometries=Y;if(N.length>0)$.materials=N;if(q.length>0)$.textures=q;if(X.length>0)$.images=X;if(E.length>0)$.shapes=E;if(W.length>0)$.skeletons=W;if(O.length>0)$.animations=O;if(D.length>0)$.nodes=D}return $.object=K,$;function U(Y){let N=[];for(let q in Y){let X=Y[q];delete X.metadata,N.push(X)}return N}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}}z8.DEFAULT_UP=new C(0,1,0);z8.DEFAULT_MATRIX_AUTO_UPDATE=!0;z8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Y9=new C,B9=new C,OQ=new C,L9=new C,T6=new C,S6=new C,MK=new C,DQ=new C,HQ=new C,FQ=new C,RQ=new Y8,VQ=new Y8,GQ=new Y8;class Q9{constructor(J=new C,Q=new C,$=new C){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),Y9.subVectors(J,Q),K.cross(Y9);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){Y9.subVectors(K,Q),B9.subVectors($,Q),OQ.subVectors(J,Q);let U=Y9.dot(Y9),Y=Y9.dot(B9),N=Y9.dot(OQ),q=B9.dot(B9),X=B9.dot(OQ),E=U*q-Y*Y;if(E===0)return Z.set(0,0,0),null;let W=1/E,O=(q*N-Y*X)*W,D=(U*X-Y*N)*W;return Z.set(1-O-D,D,O)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,L9)===null)return!1;return L9.x>=0&&L9.y>=0&&L9.x+L9.y<=1}static getInterpolation(J,Q,$,K,Z,U,Y,N){if(this.getBarycoord(J,Q,$,K,L9)===null){if(N.x=0,N.y=0,"z"in N)N.z=0;if("w"in N)N.w=0;return null}return N.setScalar(0),N.addScaledVector(Z,L9.x),N.addScaledVector(U,L9.y),N.addScaledVector(Y,L9.z),N}static getInterpolatedAttribute(J,Q,$,K,Z,U){return RQ.setScalar(0),VQ.setScalar(0),GQ.setScalar(0),RQ.fromBufferAttribute(J,Q),VQ.fromBufferAttribute(J,$),GQ.fromBufferAttribute(J,K),U.setScalar(0),U.addScaledVector(RQ,Z.x),U.addScaledVector(VQ,Z.y),U.addScaledVector(GQ,Z.z),U}static isFrontFacing(J,Q,$,K){return Y9.subVectors($,Q),B9.subVectors(J,Q),Y9.cross(B9).dot(K)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return Y9.subVectors(this.c,this.b),B9.subVectors(this.a,this.b),Y9.cross(B9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return Q9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return Q9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return Q9.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return Q9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return Q9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,U,Y;T6.subVectors(K,$),S6.subVectors(Z,$),DQ.subVectors(J,$);let N=T6.dot(DQ),q=S6.dot(DQ);if(N<=0&&q<=0)return Q.copy($);HQ.subVectors(J,K);let X=T6.dot(HQ),E=S6.dot(HQ);if(X>=0&&E<=X)return Q.copy(K);let W=N*E-X*q;if(W<=0&&N>=0&&X<=0)return U=N/(N-X),Q.copy($).addScaledVector(T6,U);FQ.subVectors(J,Z);let O=T6.dot(FQ),D=S6.dot(FQ);if(D>=0&&O<=D)return Q.copy(Z);let R=O*q-N*D;if(R<=0&&q>=0&&D<=0)return Y=q/(q-D),Q.copy($).addScaledVector(S6,Y);let V=X*D-O*E;if(V<=0&&E-X>=0&&O-D>=0)return MK.subVectors(Z,K),Y=(E-X)/(E-X+(O-D)),Q.copy(K).addScaledVector(MK,Y);let F=1/(V+R+W);return U=R*F,Y=W*F,Q.copy($).addScaledVector(T6,U).addScaledVector(S6,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var xZ={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},h9={h:0,s:0,l:0},a7={h:0,s:0,l:0};function MQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class J8{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,Z8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,K=Z8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,Z8.toWorkingColorSpace(this,K),this}setHSL(J,Q,$,K=Z8.workingColorSpace){if(J=R$(J,1),Q=r0(Q,0,1),$=r0($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-Z;this.r=MQ(U,Z,J+0.3333333333333333),this.g=MQ(U,Z,J),this.b=MQ(U,Z,J-0.3333333333333333)}return Z8.toWorkingColorSpace(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,U=K[1],Y=K[2];switch(U){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setRGB(Math.min(100,parseInt(Z[1],10))/100,Math.min(100,parseInt(Z[2],10))/100,Math.min(100,parseInt(Z[3],10))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],U=Z.length;if(U===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(Z,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=xZ[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=C9(J.r),this.g=C9(J.g),this.b=C9(J.b),this}copyLinearToSRGB(J){return this.r=x6(J.r),this.g=x6(J.g),this.b=x6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return Z8.fromWorkingColorSpace(x8.copy(this),J),Math.round(r0(x8.r*255,0,255))*65536+Math.round(r0(x8.g*255,0,255))*256+Math.round(r0(x8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=Z8.workingColorSpace){Z8.fromWorkingColorSpace(x8.copy(this),Q);let{r:$,g:K,b:Z}=x8,U=Math.max($,K,Z),Y=Math.min($,K,Z),N,q,X=(Y+U)/2;if(Y===U)N=0,q=0;else{let E=U-Y;switch(q=X<=0.5?E/(U+Y):E/(2-U-Y),U){case $:N=(K-Z)/E+(K<Z?6:0);break;case K:N=(Z-$)/E+2;break;case Z:N=($-K)/E+4;break}N/=6}return J.h=N,J.s=q,J.l=X,J}getRGB(J,Q=Z8.workingColorSpace){return Z8.fromWorkingColorSpace(x8.copy(this),Q),J.r=x8.r,J.g=x8.g,J.b=x8.b,J}getStyle(J="srgb"){Z8.fromWorkingColorSpace(x8.copy(this),J);let{r:Q,g:$,b:K}=x8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(h9),this.setHSL(h9.h+J,h9.s+Q,h9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(h9),J.getHSL(a7);let $=H7(h9.h,a7.h,Q),K=H7(h9.s,a7.s,Q),Z=H7(h9.l,a7.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var x8=new J8;J8.NAMES=xZ;var CY=0;class E6 extends A9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:CY++}),this.uuid=N6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J8(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let U=[];for(let Y in Z){let N=Z[Y];delete N.metadata,U.push(N)}return U}if(Q){let Z=K(J.textures),U=K(J.images);if(Z.length>0)$.textures=Z;if(U.length>0)$.images=U}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=new Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class s6 extends E6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new J8(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var k8=new C,r7=new H0;class i8{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)r7.fromBufferAttribute(this,Q),r7.applyMatrix3(J),this.setXY(Q,r7.x,r7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)k8.fromBufferAttribute(this,Q),k8.applyMatrix3(J),this.setXYZ(Q,k8.x,k8.y,k8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)k8.fromBufferAttribute(this,Q),k8.applyMatrix4(J),this.setXYZ(Q,k8.x,k8.y,k8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)k8.fromBufferAttribute(this,Q),k8.applyNormalMatrix(J),this.setXYZ(Q,k8.x,k8.y,k8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)k8.fromBufferAttribute(this,Q),k8.transformDirection(J),this.setXYZ(Q,k8.x,k8.y,k8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=f6($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=u8($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=f6(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=u8(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=f6(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=u8(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=f6(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=u8(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=f6(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=u8(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=u8(Q,this.array),$=u8($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=u8(Q,this.array),$=u8($,this.array),K=u8(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=u8(Q,this.array),$=u8($,this.array),K=u8(K,this.array),Z=u8(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class jJ extends i8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class yJ extends i8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class K8 extends i8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var wY=0,J9=new D8,kQ=new z8,j6=new C,r8=new q6,W7=new q6,S8=new C;class I8 extends A9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wY++}),this.uuid=N6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((G$(J))?yJ:jJ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new o0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return J9.makeRotationFromQuaternion(J),this.applyMatrix4(J9),this}rotateX(J){return J9.makeRotationX(J),this.applyMatrix4(J9),this}rotateY(J){return J9.makeRotationY(J),this.applyMatrix4(J9),this}rotateZ(J){return J9.makeRotationZ(J),this.applyMatrix4(J9),this}translate(J,Q,$){return J9.makeTranslation(J,Q,$),this.applyMatrix4(J9),this}scale(J,Q,$){return J9.makeScale(J,Q,$),this.applyMatrix4(J9),this}lookAt(J){return kQ.lookAt(J),kQ.updateMatrix(),this.applyMatrix4(kQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(j6).negate(),this.translate(j6.x,j6.y,j6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new K8($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new q6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(r8.setFromBufferAttribute(Z),this.morphTargetsRelative)S8.addVectors(this.boundingBox.min,r8.min),this.boundingBox.expandByPoint(S8),S8.addVectors(this.boundingBox.max,r8.max),this.boundingBox.expandByPoint(S8);else this.boundingBox.expandByPoint(r8.min),this.boundingBox.expandByPoint(r8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new S7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(J){let $=this.boundingSphere.center;if(r8.setFromBufferAttribute(J),Q)for(let Z=0,U=Q.length;Z<U;Z++){let Y=Q[Z];if(W7.setFromBufferAttribute(Y),this.morphTargetsRelative)S8.addVectors(r8.min,W7.min),r8.expandByPoint(S8),S8.addVectors(r8.max,W7.max),r8.expandByPoint(S8);else r8.expandByPoint(W7.min),r8.expandByPoint(W7.max)}r8.getCenter($);let K=0;for(let Z=0,U=J.count;Z<U;Z++)S8.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(S8));if(Q)for(let Z=0,U=Q.length;Z<U;Z++){let Y=Q[Z],N=this.morphTargetsRelative;for(let q=0,X=Y.count;q<X;q++){if(S8.fromBufferAttribute(Y,q),N)j6.fromBufferAttribute(J,q),S8.add(j6);K=Math.max(K,$.distanceToSquared(S8))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new i8(new Float32Array(4*$.count),4));let U=this.getAttribute("tangent"),Y=[],N=[];for(let P=0;P<$.count;P++)Y[P]=new C,N[P]=new C;let q=new C,X=new C,E=new C,W=new H0,O=new H0,D=new H0,R=new C,V=new C;function F(P,y,k){q.fromBufferAttribute($,P),X.fromBufferAttribute($,y),E.fromBufferAttribute($,k),W.fromBufferAttribute(Z,P),O.fromBufferAttribute(Z,y),D.fromBufferAttribute(Z,k),X.sub(q),E.sub(q),O.sub(W),D.sub(W);let M=1/(O.x*D.y-D.x*O.y);if(!isFinite(M))return;R.copy(X).multiplyScalar(D.y).addScaledVector(E,-O.y).multiplyScalar(M),V.copy(E).multiplyScalar(O.x).addScaledVector(X,-D.x).multiplyScalar(M),Y[P].add(R),Y[y].add(R),Y[k].add(R),N[P].add(V),N[y].add(V),N[k].add(V)}let H=this.groups;if(H.length===0)H=[{start:0,count:J.count}];for(let P=0,y=H.length;P<y;++P){let k=H[P],M=k.start,A=k.count;for(let v=M,f=M+A;v<f;v+=3)F(J.getX(v+0),J.getX(v+1),J.getX(v+2))}let _=new C,G=new C,L=new C,j=new C;function I(P){L.fromBufferAttribute(K,P),j.copy(L);let y=Y[P];_.copy(y),_.sub(L.multiplyScalar(L.dot(y))).normalize(),G.crossVectors(j,y);let M=G.dot(N[P])<0?-1:1;U.setXYZW(P,_.x,_.y,_.z,M)}for(let P=0,y=H.length;P<y;++P){let k=H[P],M=k.start,A=k.count;for(let v=M,f=M+A;v<f;v+=3)I(J.getX(v+0)),I(J.getX(v+1)),I(J.getX(v+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new i8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let W=0,O=$.count;W<O;W++)$.setXYZ(W,0,0,0);let K=new C,Z=new C,U=new C,Y=new C,N=new C,q=new C,X=new C,E=new C;if(J)for(let W=0,O=J.count;W<O;W+=3){let D=J.getX(W+0),R=J.getX(W+1),V=J.getX(W+2);K.fromBufferAttribute(Q,D),Z.fromBufferAttribute(Q,R),U.fromBufferAttribute(Q,V),X.subVectors(U,Z),E.subVectors(K,Z),X.cross(E),Y.fromBufferAttribute($,D),N.fromBufferAttribute($,R),q.fromBufferAttribute($,V),Y.add(X),N.add(X),q.add(X),$.setXYZ(D,Y.x,Y.y,Y.z),$.setXYZ(R,N.x,N.y,N.z),$.setXYZ(V,q.x,q.y,q.z)}else for(let W=0,O=Q.count;W<O;W+=3)K.fromBufferAttribute(Q,W+0),Z.fromBufferAttribute(Q,W+1),U.fromBufferAttribute(Q,W+2),X.subVectors(U,Z),E.subVectors(K,Z),X.cross(E),$.setXYZ(W+0,X.x,X.y,X.z),$.setXYZ(W+1,X.x,X.y,X.z),$.setXYZ(W+2,X.x,X.y,X.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)S8.fromBufferAttribute(J,Q),S8.normalize(),J.setXYZ(Q,S8.x,S8.y,S8.z)}toNonIndexed(){function J(Y,N){let{array:q,itemSize:X,normalized:E}=Y,W=new q.constructor(N.length*X),O=0,D=0;for(let R=0,V=N.length;R<V;R++){if(Y.isInterleavedBufferAttribute)O=N[R]*Y.data.stride+Y.offset;else O=N[R]*X;for(let F=0;F<X;F++)W[D++]=q[O++]}return new i8(W,X,E)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new I8,$=this.index.array,K=this.attributes;for(let Y in K){let N=K[Y],q=J(N,$);Q.setAttribute(Y,q)}let Z=this.morphAttributes;for(let Y in Z){let N=[],q=Z[Y];for(let X=0,E=q.length;X<E;X++){let W=q[X],O=J(W,$);N.push(O)}Q.morphAttributes[Y]=N}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let Y=0,N=U.length;Y<N;Y++){let q=U[Y];Q.addGroup(q.start,q.count,q.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let N=this.parameters;for(let q in N)if(N[q]!==void 0)J[q]=N[q];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let N in $){let q=$[N];J.data.attributes[N]=q.toJSON(J.data)}let K={},Z=!1;for(let N in this.morphAttributes){let q=this.morphAttributes[N],X=[];for(let E=0,W=q.length;E<W;E++){let O=q[E];X.push(O.toJSON(J.data))}if(X.length>0)K[N]=X,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let K=J.attributes;for(let q in K){let X=K[q];this.setAttribute(q,X.clone(Q))}let Z=J.morphAttributes;for(let q in Z){let X=[],E=Z[q];for(let W=0,O=E.length;W<O;W++)X.push(E[W].clone(Q));this.morphAttributes[q]=X}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let q=0,X=U.length;q<X;q++){let E=U[q];this.addGroup(E.start,E.count,E.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let N=J.boundingSphere;if(N!==null)this.boundingSphere=N.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var kK=new D8,J6=new j7,t7=new S7,zK=new C,e7=new C,JJ=new C,QJ=new C,zQ=new C,$J=new C,_K=new C,KJ=new C;class T extends z8{constructor(J=new I8,Q=new s6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let Y=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,K=$.attributes.position,Z=$.morphAttributes.position,U=$.morphTargetsRelative;Q.fromBufferAttribute(K,J);let Y=this.morphTargetInfluences;if(Z&&Y){$J.set(0,0,0);for(let N=0,q=Z.length;N<q;N++){let X=Y[N],E=Z[N];if(X===0)continue;if(zQ.fromBufferAttribute(E,J),U)$J.addScaledVector(zQ,X);else $J.addScaledVector(zQ.sub(Q),X)}Q.add($J)}return Q}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(t7.copy($.boundingSphere),t7.applyMatrix4(Z),J6.copy(J.ray).recast(J.near),t7.containsPoint(J6.origin)===!1){if(J6.intersectSphere(t7,zK)===null)return;if(J6.origin.distanceToSquared(zK)>(J.far-J.near)**2)return}if(kK.copy(Z).invert(),J6.copy(J.ray).applyMatrix4(kK),$.boundingBox!==null){if(J6.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,J6)}_computeIntersections(J,Q,$){let K,Z=this.geometry,U=this.material,Y=Z.index,N=Z.attributes.position,q=Z.attributes.uv,X=Z.attributes.uv1,E=Z.attributes.normal,W=Z.groups,O=Z.drawRange;if(Y!==null)if(Array.isArray(U))for(let D=0,R=W.length;D<R;D++){let V=W[D],F=U[V.materialIndex],H=Math.max(V.start,O.start),_=Math.min(Y.count,Math.min(V.start+V.count,O.start+O.count));for(let G=H,L=_;G<L;G+=3){let j=Y.getX(G),I=Y.getX(G+1),P=Y.getX(G+2);if(K=ZJ(this,F,J,$,q,X,E,j,I,P),K)K.faceIndex=Math.floor(G/3),K.face.materialIndex=V.materialIndex,Q.push(K)}}else{let D=Math.max(0,O.start),R=Math.min(Y.count,O.start+O.count);for(let V=D,F=R;V<F;V+=3){let H=Y.getX(V),_=Y.getX(V+1),G=Y.getX(V+2);if(K=ZJ(this,U,J,$,q,X,E,H,_,G),K)K.faceIndex=Math.floor(V/3),Q.push(K)}}else if(N!==void 0)if(Array.isArray(U))for(let D=0,R=W.length;D<R;D++){let V=W[D],F=U[V.materialIndex],H=Math.max(V.start,O.start),_=Math.min(N.count,Math.min(V.start+V.count,O.start+O.count));for(let G=H,L=_;G<L;G+=3){let j=G,I=G+1,P=G+2;if(K=ZJ(this,F,J,$,q,X,E,j,I,P),K)K.faceIndex=Math.floor(G/3),K.face.materialIndex=V.materialIndex,Q.push(K)}}else{let D=Math.max(0,O.start),R=Math.min(N.count,O.start+O.count);for(let V=D,F=R;V<F;V+=3){let H=V,_=V+1,G=V+2;if(K=ZJ(this,U,J,$,q,X,E,H,_,G),K)K.faceIndex=Math.floor(V/3),Q.push(K)}}}}function PY(J,Q,$,K,Z,U,Y,N){let q;if(Q.side===1)q=K.intersectTriangle(Y,U,Z,!0,N);else q=K.intersectTriangle(Z,U,Y,Q.side===0,N);if(q===null)return null;KJ.copy(N),KJ.applyMatrix4(J.matrixWorld);let X=$.ray.origin.distanceTo(KJ);if(X<$.near||X>$.far)return null;return{distance:X,point:KJ.clone(),object:J}}function ZJ(J,Q,$,K,Z,U,Y,N,q,X){J.getVertexPosition(N,e7),J.getVertexPosition(q,JJ),J.getVertexPosition(X,QJ);let E=PY(J,Q,$,K,e7,JJ,QJ,_K);if(E){let W=new C;if(Q9.getBarycoord(_K,e7,JJ,QJ,W),Z)E.uv=Q9.getInterpolatedAttribute(Z,N,q,X,W,new H0);if(U)E.uv1=Q9.getInterpolatedAttribute(U,N,q,X,W,new H0);if(Y){if(E.normal=Q9.getInterpolatedAttribute(Y,N,q,X,W,new C),E.normal.dot(K.direction)>0)E.normal.multiplyScalar(-1)}let O={a:N,b:q,c:X,normal:new C,materialIndex:0};Q9.getNormal(e7,JJ,QJ,O.normal),E.face=O,E.barycoord=W}return E}class o extends I8{constructor(J=1,Q=1,$=1,K=1,Z=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:U};let Y=this;K=Math.floor(K),Z=Math.floor(Z),U=Math.floor(U);let N=[],q=[],X=[],E=[],W=0,O=0;D("z","y","x",-1,-1,$,Q,J,U,Z,0),D("z","y","x",1,-1,$,Q,-J,U,Z,1),D("x","z","y",1,1,J,$,Q,K,U,2),D("x","z","y",1,-1,J,$,-Q,K,U,3),D("x","y","z",1,-1,J,Q,$,K,Z,4),D("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(N),this.setAttribute("position",new K8(q,3)),this.setAttribute("normal",new K8(X,3)),this.setAttribute("uv",new K8(E,2));function D(R,V,F,H,_,G,L,j,I,P,y){let k=G/I,M=L/P,A=G/2,v=L/2,f=j/2,m=I+1,i=P+1,d=0,t=0,l=new C;for(let e=0;e<i;e++){let q0=e*M-v;for(let G0=0;G0<m;G0++){let S0=G0*k-A;l[R]=S0*H,l[V]=q0*_,l[F]=f,q.push(l.x,l.y,l.z),l[R]=0,l[V]=0,l[F]=j>0?1:-1,X.push(l.x,l.y,l.z),E.push(G0/I),E.push(1-e/P),d+=1}}for(let e=0;e<P;e++)for(let q0=0;q0<I;q0++){let G0=W+q0+m*e,S0=W+q0+m*(e+1),s=W+(q0+1)+m*(e+1),Y0=W+(q0+1)+m*e;N.push(G0,S0,Y0),N.push(S0,s,Y0),t+=6}Y.addGroup(O,t,y),O+=t,W+=d}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new o(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function W6(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(Z&&(Z.isColor||Z.isMatrix3||Z.isMatrix4||Z.isVector2||Z.isVector3||Z.isVector4||Z.isTexture||Z.isQuaternion))if(Z.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function p8(J){let Q={};for(let $=0;$<J.length;$++){let K=W6(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function AY(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function _$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return Z8.workingColorSpace}var hZ={clone:W6,merge:p8},TY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,SY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class R9 extends E6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TY,this.fragmentShader=SY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=W6(J.uniforms),this.uniformsGroups=AY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let U=this.uniforms[K].value;if(U&&U.isTexture)Q.uniforms[K]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[K]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[K]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[K]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[K]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[K]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[K]={type:"m4",value:U.toArray()};else Q.uniforms[K]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class vJ extends z8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new D8,this.projectionMatrix=new D8,this.projectionMatrixInverse=new D8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var g9=new C,IK=new H0,BK=new H0;class y8 extends vJ{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=$6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(D7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return $6*2*Math.atan(Math.tan(D7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){g9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(g9.x,g9.y).multiplyScalar(-J/g9.z),g9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(g9.x,g9.y).multiplyScalar(-J/g9.z)}getViewSize(J,Q){return this.getViewBounds(J,IK,BK),Q.subVectors(BK,IK)}setViewOffset(J,Q,$,K,Z,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(D7*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:N,fullHeight:q}=U;Z+=U.offsetX*K/N,Q-=U.offsetY*$/q,K*=U.width/N,$*=U.height/q}let Y=this.filmOffset;if(Y!==0)Z+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var y6=-90,v6=1;class I$ extends z8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new y8(y6,v6,J,Q);K.layers=this.layers,this.add(K);let Z=new y8(y6,v6,J,Q);Z.layers=this.layers,this.add(Z);let U=new y8(y6,v6,J,Q);U.layers=this.layers,this.add(U);let Y=new y8(y6,v6,J,Q);Y.layers=this.layers,this.add(Y);let N=new y8(y6,v6,J,Q);N.layers=this.layers,this.add(N);let q=new y8(y6,v6,J,Q);q.layers=this.layers,this.add(q)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,U,Y,N]=Q;for(let q of Q)this.remove(q);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),N.up.set(0,1,0),N.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),N.up.set(0,-1,0),N.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let q of Q)this.add(q),q.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,U,Y,N,q,X]=this.children,E=J.getRenderTarget(),W=J.getActiveCubeFace(),O=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let R=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,K),J.render(Q,Z),J.setRenderTarget($,1,K),J.render(Q,U),J.setRenderTarget($,2,K),J.render(Q,Y),J.setRenderTarget($,3,K),J.render(Q,N),J.setRenderTarget($,4,K),J.render(Q,q),$.texture.generateMipmaps=R,J.setRenderTarget($,5,K),J.render(Q,X),J.setRenderTarget(E,W,O),J.xr.enabled=D,$.texture.needsPMREMUpdate=!0}}class fJ extends h8{constructor(J,Q,$,K,Z,U,Y,N,q,X){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,K,Z,U,Y,N,q,X);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class B$ extends T9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new fJ(K,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new o(5,5,5),Z=new R9({name:"CubemapFromEquirect",uniforms:W6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});Z.uniforms.tEquirect.value=Q;let U=new T(K,Z),Y=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new I$(1,10,this).update(J,U),Q.minFilter=Y,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q,$,K){let Z=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,K);J.setRenderTarget(Z)}}class y7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new J8(J),this.density=Q}clone(){return new y7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class i6 extends z8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new X9,this.environmentIntensity=1,this.environmentRotation=new X9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var _Q=new C,jY=new C,yY=new o0;class N9{constructor(J=new C(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=_Q.subVectors($,Q).cross(jY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(_Q),K=this.normal.dot($);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let Z=-(J.start.dot(this.normal)+this.constant)/K;if(Z<0||Z>1)return null;return Q.copy(J.start).addScaledVector($,Z)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||yY.getNormalMatrix(J),K=this.coplanarPoint(_Q).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Q6=new S7,UJ=new C;class v7{constructor(J=new N9,Q=new N9,$=new N9,K=new N9,Z=new N9,U=new N9){this.planes=[J,Q,$,K,Z,U]}set(J,Q,$,K,Z,U){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(K),Y[4].copy(Z),Y[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,K=J.elements,Z=K[0],U=K[1],Y=K[2],N=K[3],q=K[4],X=K[5],E=K[6],W=K[7],O=K[8],D=K[9],R=K[10],V=K[11],F=K[12],H=K[13],_=K[14],G=K[15];if($[0].setComponents(N-Z,W-q,V-O,G-F).normalize(),$[1].setComponents(N+Z,W+q,V+O,G+F).normalize(),$[2].setComponents(N+U,W+X,V+D,G+H).normalize(),$[3].setComponents(N-U,W-X,V-D,G-H).normalize(),$[4].setComponents(N-Y,W-E,V-R,G-_).normalize(),Q===2000)$[5].setComponents(N+Y,W+E,V+R,G+_).normalize();else if(Q===2001)$[5].setComponents(Y,E,R,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();Q6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();Q6.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(Q6)}intersectsSprite(J){return Q6.center.set(0,0,0),Q6.radius=0.7071067811865476,Q6.applyMatrix4(J.matrixWorld),this.intersectsSphere(Q6)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(UJ.x=K.normal.x>0?J.max.x:J.min.x,UJ.y=K.normal.y>0?J.max.y:J.min.y,UJ.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(UJ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class p0 extends z8{constructor(){super();this.isGroup=!0,this.type="Group"}}class bJ extends h8{constructor(J,Q,$,K,Z,U,Y,N,q){super(J,Q,$,K,Z,U,Y,N,q);this.isCanvasTexture=!0,this.needsUpdate=!0}}class xJ extends h8{constructor(J,Q,$,K,Z,U,Y,N,q,X=1026){if(X!==1026&&X!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&X===1026)$=1014;if($===void 0&&X===1027)$=1020;super(null,K,Z,U,Y,N,X,$,q);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=Y!==void 0?Y:1003,this.minFilter=N!==void 0?N:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class $9{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),Z=0;Q.push(0);for(let U=1;U<=J;U++)$=this.getPoint(U/J),Z+=$.distanceTo(K),Q.push(Z),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),K=0,Z=$.length,U;if(Q)U=Q;else U=J*$[Z-1];let Y=0,N=Z-1,q;while(Y<=N)if(K=Math.floor(Y+(N-Y)/2),q=$[K]-U,q<0)Y=K+1;else if(q>0)N=K-1;else{N=K;break}if(K=N,$[K]===U)return K/(Z-1);let X=$[K],W=$[K+1]-X,O=(U-X)/W;return(K+O)/(Z-1)}getTangent(J,Q){let K=J-0.0001,Z=J+0.0001;if(K<0)K=0;if(Z>1)Z=1;let U=this.getPoint(K),Y=this.getPoint(Z),N=Q||(U.isVector2?new H0:new C);return N.copy(Y).sub(U).normalize(),N}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new C,K=[],Z=[],U=[],Y=new C,N=new D8;for(let O=0;O<=J;O++){let D=O/J;K[O]=this.getTangentAt(D,new C)}Z[0]=new C,U[0]=new C;let q=Number.MAX_VALUE,X=Math.abs(K[0].x),E=Math.abs(K[0].y),W=Math.abs(K[0].z);if(X<=q)q=X,$.set(1,0,0);if(E<=q)q=E,$.set(0,1,0);if(W<=q)$.set(0,0,1);Y.crossVectors(K[0],$).normalize(),Z[0].crossVectors(K[0],Y),U[0].crossVectors(K[0],Z[0]);for(let O=1;O<=J;O++){if(Z[O]=Z[O-1].clone(),U[O]=U[O-1].clone(),Y.crossVectors(K[O-1],K[O]),Y.length()>Number.EPSILON){Y.normalize();let D=Math.acos(r0(K[O-1].dot(K[O]),-1,1));Z[O].applyMatrix4(N.makeRotationAxis(Y,D))}U[O].crossVectors(K[O],Z[O])}if(Q===!0){let O=Math.acos(r0(Z[0].dot(Z[J]),-1,1));if(O/=J,K[0].dot(Y.crossVectors(Z[0],Z[J]))>0)O=-O;for(let D=1;D<=J;D++)Z[D].applyMatrix4(N.makeRotationAxis(K[D],O*D)),U[D].crossVectors(K[D],Z[D])}return{tangents:K,normals:Z,binormals:U}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class f7 extends $9{constructor(J=0,Q=0,$=1,K=1,Z=0,U=Math.PI*2,Y=!1,N=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=Z,this.aEndAngle=U,this.aClockwise=Y,this.aRotation=N}getPoint(J,Q=new H0){let $=Q,K=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,U=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=K;while(Z>K)Z-=K;if(Z<Number.EPSILON)if(U)Z=0;else Z=K;if(this.aClockwise===!0&&!U)if(Z===K)Z=-K;else Z=Z-K;let Y=this.aStartAngle+J*Z,N=this.aX+this.xRadius*Math.cos(Y),q=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let X=Math.cos(this.aRotation),E=Math.sin(this.aRotation),W=N-this.aX,O=q-this.aY;N=W*X-O*E+this.aX,q=W*E+O*X+this.aY}return $.set(N,q)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class L$ extends f7{constructor(J,Q,$,K,Z,U){super(J,Q,$,$,K,Z,U);this.isArcCurve=!0,this.type="ArcCurve"}}function C$(){let J=0,Q=0,$=0,K=0;function Z(U,Y,N,q){J=U,Q=N,$=-3*U+3*Y-2*N-q,K=2*U-2*Y+N+q}return{initCatmullRom:function(U,Y,N,q,X){Z(Y,N,X*(N-U),X*(q-Y))},initNonuniformCatmullRom:function(U,Y,N,q,X,E,W){let O=(Y-U)/X-(N-U)/(X+E)+(N-Y)/E,D=(N-Y)/E-(q-Y)/(E+W)+(q-N)/W;O*=E,D*=E,Z(Y,N,O,D)},calc:function(U){let Y=U*U,N=Y*U;return J+Q*U+$*Y+K*N}}}var YJ=new C,IQ=new C$,BQ=new C$,LQ=new C$;class c9 extends $9{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new C){let $=Q,K=this.points,Z=K.length,U=(Z-(this.closed?0:1))*J,Y=Math.floor(U),N=U-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/Z)+1)*Z;else if(N===0&&Y===Z-1)Y=Z-2,N=1;let q,X;if(this.closed||Y>0)q=K[(Y-1)%Z];else YJ.subVectors(K[0],K[1]).add(K[0]),q=YJ;let E=K[Y%Z],W=K[(Y+1)%Z];if(this.closed||Y+2<Z)X=K[(Y+2)%Z];else YJ.subVectors(K[Z-1],K[Z-2]).add(K[Z-1]),X=YJ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let O=this.curveType==="chordal"?0.5:0.25,D=Math.pow(q.distanceToSquared(E),O),R=Math.pow(E.distanceToSquared(W),O),V=Math.pow(W.distanceToSquared(X),O);if(R<0.0001)R=1;if(D<0.0001)D=R;if(V<0.0001)V=R;IQ.initNonuniformCatmullRom(q.x,E.x,W.x,X.x,D,R,V),BQ.initNonuniformCatmullRom(q.y,E.y,W.y,X.y,D,R,V),LQ.initNonuniformCatmullRom(q.z,E.z,W.z,X.z,D,R,V)}else if(this.curveType==="catmullrom")IQ.initCatmullRom(q.x,E.x,W.x,X.x,this.tension),BQ.initCatmullRom(q.y,E.y,W.y,X.y,this.tension),LQ.initCatmullRom(q.z,E.z,W.z,X.z,this.tension);return $.set(IQ.calc(N),BQ.calc(N),LQ.calc(N)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new C().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function LK(J,Q,$,K,Z){let U=(K-Q)*0.5,Y=(Z-$)*0.5,N=J*J,q=J*N;return(2*$-2*K+U+Y)*q+(-3*$+3*K-2*U-Y)*N+U*J+$}function vY(J,Q){let $=1-J;return $*$*Q}function fY(J,Q){return 2*(1-J)*J*Q}function bY(J,Q){return J*J*Q}function F7(J,Q,$,K){return vY(J,Q)+fY(J,$)+bY(J,K)}function xY(J,Q){let $=1-J;return $*$*$*Q}function hY(J,Q){let $=1-J;return 3*$*$*J*Q}function gY(J,Q){return 3*(1-J)*J*J*Q}function pY(J,Q){return J*J*J*Q}function R7(J,Q,$,K,Z){return xY(J,Q)+hY(J,$)+gY(J,K)+pY(J,Z)}class hJ extends $9{constructor(J=new H0,Q=new H0,$=new H0,K=new H0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new H0){let $=Q,K=this.v0,Z=this.v1,U=this.v2,Y=this.v3;return $.set(R7(J,K.x,Z.x,U.x,Y.x),R7(J,K.y,Z.y,U.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class w$ extends $9{constructor(J=new C,Q=new C,$=new C,K=new C){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new C){let $=Q,K=this.v0,Z=this.v1,U=this.v2,Y=this.v3;return $.set(R7(J,K.x,Z.x,U.x,Y.x),R7(J,K.y,Z.y,U.y,Y.y),R7(J,K.z,Z.z,U.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class gJ extends $9{constructor(J=new H0,Q=new H0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new H0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new H0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class P$ extends $9{constructor(J=new C,Q=new C){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new C){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new C){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class pJ extends $9{constructor(J=new H0,Q=new H0,$=new H0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new H0){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(F7(J,K.x,Z.x,U.x),F7(J,K.y,Z.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class mJ extends $9{constructor(J=new C,Q=new C,$=new C){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new C){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(F7(J,K.x,Z.x,U.x),F7(J,K.y,Z.y,U.y),F7(J,K.z,Z.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class dJ extends $9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new H0){let $=Q,K=this.points,Z=(K.length-1)*J,U=Math.floor(Z),Y=Z-U,N=K[U===0?U:U-1],q=K[U],X=K[U>K.length-2?K.length-1:U+1],E=K[U>K.length-3?K.length-1:U+2];return $.set(LK(Y,N.x,q.x,X.x,E.x),LK(Y,N.y,q.y,X.y,E.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new H0().fromArray(K))}return this}}var EJ=Object.freeze({__proto__:null,ArcCurve:L$,CatmullRomCurve3:c9,CubicBezierCurve:hJ,CubicBezierCurve3:w$,EllipseCurve:f7,LineCurve:gJ,LineCurve3:P$,QuadraticBezierCurve:pJ,QuadraticBezierCurve3:mJ,SplineCurve:dJ});class A$ extends $9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new EJ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),K=this.getCurveLengths(),Z=0;while(Z<K.length){if(K[Z]>=$){let U=K[Z]-$,Y=this.curves[Z],N=Y.getLength(),q=N===0?0:1-U/N;return Y.getPointAt(q,Q)}Z++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,K=this.curves.length;$<K;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let K=0,Z=this.curves;K<Z.length;K++){let U=Z[K],Y=U.isEllipseCurve?J*2:U.isLineCurve||U.isLineCurve3?1:U.isSplineCurve?J*U.points.length:J,N=U.getPoints(Y);for(let q=0;q<N.length;q++){let X=N[q];if($&&$.equals(X))continue;Q.push(X),$=X}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(K.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let K=this.curves[Q];J.curves.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(new EJ[K.type]().fromJSON(K))}return this}}class h6 extends A${constructor(J){super();if(this.type="Path",this.currentPoint=new H0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new gJ(this.currentPoint.clone(),new H0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,K){let Z=new pJ(this.currentPoint.clone(),new H0(J,Q),new H0($,K));return this.curves.push(Z),this.currentPoint.set($,K),this}bezierCurveTo(J,Q,$,K,Z,U){let Y=new hJ(this.currentPoint.clone(),new H0(J,Q),new H0($,K),new H0(Z,U));return this.curves.push(Y),this.currentPoint.set(Z,U),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new dJ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,K,Z,U){let Y=this.currentPoint.x,N=this.currentPoint.y;return this.absarc(J+Y,Q+N,$,K,Z,U),this}absarc(J,Q,$,K,Z,U){return this.absellipse(J,Q,$,$,K,Z,U),this}ellipse(J,Q,$,K,Z,U,Y,N){let q=this.currentPoint.x,X=this.currentPoint.y;return this.absellipse(J+q,Q+X,$,K,Z,U,Y,N),this}absellipse(J,Q,$,K,Z,U,Y,N){let q=new f7(J,Q,$,K,Z,U,Y,N);if(this.curves.length>0){let E=q.getPoint(0);if(!E.equals(this.currentPoint))this.lineTo(E.x,E.y)}this.curves.push(q);let X=q.getPoint(1);return this.currentPoint.copy(X),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class S9 extends I8{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let Z=[],U=[],Y=[],N=[],q=new C,X=new H0;U.push(0,0,0),Y.push(0,0,1),N.push(0.5,0.5);for(let E=0,W=3;E<=Q;E++,W+=3){let O=$+E/Q*K;q.x=J*Math.cos(O),q.y=J*Math.sin(O),U.push(q.x,q.y,q.z),Y.push(0,0,1),X.x=(U[W]/J+1)/2,X.y=(U[W+1]/J+1)/2,N.push(X.x,X.y)}for(let E=1;E<=Q;E++)Z.push(E,E+1,0);this.setIndex(Z),this.setAttribute("position",new K8(U,3)),this.setAttribute("normal",new K8(Y,3)),this.setAttribute("uv",new K8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new S9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class u0 extends I8{constructor(J=1,Q=1,$=1,K=32,Z=1,U=!1,Y=0,N=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:Z,openEnded:U,thetaStart:Y,thetaLength:N};let q=this;K=Math.floor(K),Z=Math.floor(Z);let X=[],E=[],W=[],O=[],D=0,R=[],V=$/2,F=0;if(H(),U===!1){if(J>0)_(!0);if(Q>0)_(!1)}this.setIndex(X),this.setAttribute("position",new K8(E,3)),this.setAttribute("normal",new K8(W,3)),this.setAttribute("uv",new K8(O,2));function H(){let G=new C,L=new C,j=0,I=(Q-J)/$;for(let P=0;P<=Z;P++){let y=[],k=P/Z,M=k*(Q-J)+J;for(let A=0;A<=K;A++){let v=A/K,f=v*N+Y,m=Math.sin(f),i=Math.cos(f);L.x=M*m,L.y=-k*$+V,L.z=M*i,E.push(L.x,L.y,L.z),G.set(m,I,i).normalize(),W.push(G.x,G.y,G.z),O.push(v,1-k),y.push(D++)}R.push(y)}for(let P=0;P<K;P++)for(let y=0;y<Z;y++){let k=R[y][P],M=R[y+1][P],A=R[y+1][P+1],v=R[y][P+1];if(J>0||y!==0)X.push(k,M,v),j+=3;if(Q>0||y!==Z-1)X.push(M,A,v),j+=3}q.addGroup(F,j,0),F+=j}function _(G){let L=D,j=new H0,I=new C,P=0,y=G===!0?J:Q,k=G===!0?1:-1;for(let A=1;A<=K;A++)E.push(0,V*k,0),W.push(0,k,0),O.push(0.5,0.5),D++;let M=D;for(let A=0;A<=K;A++){let f=A/K*N+Y,m=Math.cos(f),i=Math.sin(f);I.x=y*i,I.y=V*k,I.z=y*m,E.push(I.x,I.y,I.z),W.push(0,k,0),j.x=m*0.5+0.5,j.y=i*0.5*k+0.5,O.push(j.x,j.y),D++}for(let A=0;A<K;A++){let v=L+A,f=M+A;if(G===!0)X.push(f,f+1,v);else X.push(f+1,f,v);P+=3}q.addGroup(F,P,G===!0?1:2),F+=P}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new u0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class _8 extends h6{constructor(J){super(J);this.uuid=N6(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,K=this.holes.length;$<K;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let K=this.holes[Q];J.holes.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(new h6().fromJSON(K))}return this}}var mY={triangulate:function(J,Q,$=2){let K=Q&&Q.length,Z=K?Q[0]*$:J.length,U=gZ(J,0,Z,$,!0),Y=[];if(!U||U.next===U.prev)return Y;let N,q,X,E,W,O,D;if(K)U=nY(J,Q,U,$);if(J.length>80*$){N=X=J[0],q=E=J[1];for(let R=$;R<Z;R+=$){if(W=J[R],O=J[R+1],W<N)N=W;if(O<q)q=O;if(W>X)X=W;if(O>E)E=O}D=Math.max(X-N,E-q),D=D!==0?32767/D:0}return G7(U,Y,$,N,q,D,0),Y}};function gZ(J,Q,$,K,Z){let U,Y;if(Z===K1(J,Q,$,K)>0)for(U=Q;U<$;U+=K)Y=CK(U,J[U],J[U+1],Y);else for(U=$-K;U>=Q;U-=K)Y=CK(U,J[U],J[U+1],Y);if(Y&&uJ(Y,Y.next))k7(Y),Y=Y.next;return Y}function K6(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,K;do if(K=!1,!$.steiner&&(uJ($,$.next)||V8($.prev,$,$.next)===0)){if(k7($),$=Q=$.prev,$===$.next)break;K=!0}else $=$.next;while(K||$!==Q);return Q}function G7(J,Q,$,K,Z,U,Y){if(!J)return;if(!Y&&U)rY(J,K,Z,U);let N=J,q,X;while(J.prev!==J.next){if(q=J.prev,X=J.next,U?uY(J,K,Z,U):dY(J)){Q.push(q.i/$|0),Q.push(J.i/$|0),Q.push(X.i/$|0),k7(J),J=X.next,N=X.next;continue}if(J=X,J===N){if(!Y)G7(K6(J),Q,$,K,Z,U,1);else if(Y===1)J=lY(K6(J),Q,$),G7(J,Q,$,K,Z,U,2);else if(Y===2)cY(J,Q,$,K,Z,U);break}}}function dY(J){let Q=J.prev,$=J,K=J.next;if(V8(Q,$,K)>=0)return!1;let Z=Q.x,U=$.x,Y=K.x,N=Q.y,q=$.y,X=K.y,E=Z<U?Z<Y?Z:Y:U<Y?U:Y,W=N<q?N<X?N:X:q<X?q:X,O=Z>U?Z>Y?Z:Y:U>Y?U:Y,D=N>q?N>X?N:X:q>X?q:X,R=K.next;while(R!==Q){if(R.x>=E&&R.x<=O&&R.y>=W&&R.y<=D&&b6(Z,N,U,q,Y,X,R.x,R.y)&&V8(R.prev,R,R.next)>=0)return!1;R=R.next}return!0}function uY(J,Q,$,K){let Z=J.prev,U=J,Y=J.next;if(V8(Z,U,Y)>=0)return!1;let N=Z.x,q=U.x,X=Y.x,E=Z.y,W=U.y,O=Y.y,D=N<q?N<X?N:X:q<X?q:X,R=E<W?E<O?E:O:W<O?W:O,V=N>q?N>X?N:X:q>X?q:X,F=E>W?E>O?E:O:W>O?W:O,H=PQ(D,R,Q,$,K),_=PQ(V,F,Q,$,K),G=J.prevZ,L=J.nextZ;while(G&&G.z>=H&&L&&L.z<=_){if(G.x>=D&&G.x<=V&&G.y>=R&&G.y<=F&&G!==Z&&G!==Y&&b6(N,E,q,W,X,O,G.x,G.y)&&V8(G.prev,G,G.next)>=0)return!1;if(G=G.prevZ,L.x>=D&&L.x<=V&&L.y>=R&&L.y<=F&&L!==Z&&L!==Y&&b6(N,E,q,W,X,O,L.x,L.y)&&V8(L.prev,L,L.next)>=0)return!1;L=L.nextZ}while(G&&G.z>=H){if(G.x>=D&&G.x<=V&&G.y>=R&&G.y<=F&&G!==Z&&G!==Y&&b6(N,E,q,W,X,O,G.x,G.y)&&V8(G.prev,G,G.next)>=0)return!1;G=G.prevZ}while(L&&L.z<=_){if(L.x>=D&&L.x<=V&&L.y>=R&&L.y<=F&&L!==Z&&L!==Y&&b6(N,E,q,W,X,O,L.x,L.y)&&V8(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function lY(J,Q,$){let K=J;do{let Z=K.prev,U=K.next.next;if(!uJ(Z,U)&&pZ(Z,K,K.next,U)&&M7(Z,U)&&M7(U,Z))Q.push(Z.i/$|0),Q.push(K.i/$|0),Q.push(U.i/$|0),k7(K),k7(K.next),K=J=U;K=K.next}while(K!==J);return K6(K)}function cY(J,Q,$,K,Z,U){let Y=J;do{let N=Y.next.next;while(N!==Y.prev){if(Y.i!==N.i&&J1(Y,N)){let q=mZ(Y,N);Y=K6(Y,Y.next),q=K6(q,q.next),G7(Y,Q,$,K,Z,U,0),G7(q,Q,$,K,Z,U,0);return}N=N.next}Y=Y.next}while(Y!==J)}function nY(J,Q,$,K){let Z=[],U,Y,N,q,X;for(U=0,Y=Q.length;U<Y;U++){if(N=Q[U]*K,q=U<Y-1?Q[U+1]*K:J.length,X=gZ(J,N,q,K,!1),X===X.next)X.steiner=!0;Z.push(eY(X))}Z.sort(sY);for(U=0;U<Z.length;U++)$=iY(Z[U],$);return $}function sY(J,Q){return J.x-Q.x}function iY(J,Q){let $=oY(J,Q);if(!$)return Q;let K=mZ($,J);return K6(K,K.next),K6($,$.next)}function oY(J,Q){let $=Q,K=-1/0,Z,U=J.x,Y=J.y;do{if(Y<=$.y&&Y>=$.next.y&&$.next.y!==$.y){let O=$.x+(Y-$.y)*($.next.x-$.x)/($.next.y-$.y);if(O<=U&&O>K){if(K=O,Z=$.x<$.next.x?$:$.next,O===U)return Z}}$=$.next}while($!==Q);if(!Z)return null;let N=Z,q=Z.x,X=Z.y,E=1/0,W;$=Z;do{if(U>=$.x&&$.x>=q&&U!==$.x&&b6(Y<X?U:K,Y,q,X,Y<X?K:U,Y,$.x,$.y)){if(W=Math.abs(Y-$.y)/(U-$.x),M7($,J)&&(W<E||W===E&&($.x>Z.x||$.x===Z.x&&aY(Z,$))))Z=$,E=W}$=$.next}while($!==N);return Z}function aY(J,Q){return V8(J.prev,J,Q.prev)<0&&V8(Q.next,J,J.next)<0}function rY(J,Q,$,K){let Z=J;do{if(Z.z===0)Z.z=PQ(Z.x,Z.y,Q,$,K);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==J);Z.prevZ.nextZ=null,Z.prevZ=null,tY(Z)}function tY(J){let Q,$,K,Z,U,Y,N,q,X=1;do{$=J,J=null,U=null,Y=0;while($){Y++,K=$,N=0;for(Q=0;Q<X;Q++)if(N++,K=K.nextZ,!K)break;q=X;while(N>0||q>0&&K){if(N!==0&&(q===0||!K||$.z<=K.z))Z=$,$=$.nextZ,N--;else Z=K,K=K.nextZ,q--;if(U)U.nextZ=Z;else J=Z;Z.prevZ=U,U=Z}$=K}U.nextZ=null,X*=2}while(Y>1);return J}function PQ(J,Q,$,K,Z){return J=(J-$)*Z|0,Q=(Q-K)*Z|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function eY(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function b6(J,Q,$,K,Z,U,Y,N){return(Z-Y)*(Q-N)>=(J-Y)*(U-N)&&(J-Y)*(K-N)>=($-Y)*(Q-N)&&($-Y)*(U-N)>=(Z-Y)*(K-N)}function J1(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!Q1(J,Q)&&(M7(J,Q)&&M7(Q,J)&&$1(J,Q)&&(V8(J.prev,J,Q.prev)||V8(J,Q.prev,Q))||uJ(J,Q)&&V8(J.prev,J,J.next)>0&&V8(Q.prev,Q,Q.next)>0)}function V8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function uJ(J,Q){return J.x===Q.x&&J.y===Q.y}function pZ(J,Q,$,K){let Z=XJ(V8(J,Q,$)),U=XJ(V8(J,Q,K)),Y=XJ(V8($,K,J)),N=XJ(V8($,K,Q));if(Z!==U&&Y!==N)return!0;if(Z===0&&NJ(J,$,Q))return!0;if(U===0&&NJ(J,K,Q))return!0;if(Y===0&&NJ($,J,K))return!0;if(N===0&&NJ($,Q,K))return!0;return!1}function NJ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function XJ(J){return J>0?1:J<0?-1:0}function Q1(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&pZ($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function M7(J,Q){return V8(J.prev,J,J.next)<0?V8(J,Q,J.next)>=0&&V8(J,J.prev,Q)>=0:V8(J,Q,J.prev)<0||V8(J,J.next,Q)<0}function $1(J,Q){let $=J,K=!1,Z=(J.x+Q.x)/2,U=(J.y+Q.y)/2;do{if($.y>U!==$.next.y>U&&$.next.y!==$.y&&Z<($.next.x-$.x)*(U-$.y)/($.next.y-$.y)+$.x)K=!K;$=$.next}while($!==J);return K}function mZ(J,Q){let $=new AQ(J.i,J.x,J.y),K=new AQ(Q.i,Q.x,Q.y),Z=J.next,U=Q.prev;return J.next=Q,Q.prev=J,$.next=Z,Z.prev=$,K.next=$,$.prev=K,U.next=K,K.prev=U,K}function CK(J,Q,$,K){let Z=new AQ(J,Q,$);if(!K)Z.prev=Z,Z.next=Z;else Z.next=K.next,Z.prev=K,K.next.prev=Z,K.next=Z;return Z}function k7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function AQ(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function K1(J,Q,$,K){let Z=0;for(let U=Q,Y=$-K;U<$;U+=K)Z+=(J[Y]-J[U])*(J[U+1]+J[Y+1]),Y=U;return Z}class w9{static area(J){let Q=J.length,$=0;for(let K=Q-1,Z=0;Z<Q;K=Z++)$+=J[K].x*J[Z].y-J[Z].x*J[K].y;return $*0.5}static isClockWise(J){return w9.area(J)<0}static triangulateShape(J,Q){let $=[],K=[],Z=[];wK(J),PK($,J);let U=J.length;Q.forEach(wK);for(let N=0;N<Q.length;N++)K.push(U),U+=Q[N].length,PK($,Q[N]);let Y=mY.triangulate($,K);for(let N=0;N<Y.length;N+=3)Z.push(Y.slice(N,N+3));return Z}}function wK(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function PK(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class K9 extends I8{constructor(J=new _8([new H0(0.5,0.5),new H0(-0.5,0.5),new H0(-0.5,-0.5),new H0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,K=[],Z=[];for(let Y=0,N=J.length;Y<N;Y++){let q=J[Y];U(q)}this.setAttribute("position",new K8(K,3)),this.setAttribute("uv",new K8(Z,2)),this.computeVertexNormals();function U(Y){let N=[],q=Q.curveSegments!==void 0?Q.curveSegments:12,X=Q.steps!==void 0?Q.steps:1,E=Q.depth!==void 0?Q.depth:1,W=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,O=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,D=Q.bevelSize!==void 0?Q.bevelSize:O-0.1,R=Q.bevelOffset!==void 0?Q.bevelOffset:0,V=Q.bevelSegments!==void 0?Q.bevelSegments:3,F=Q.extrudePath,H=Q.UVGenerator!==void 0?Q.UVGenerator:Z1,_,G=!1,L,j,I,P;if(F)_=F.getSpacedPoints(X),G=!0,W=!1,L=F.computeFrenetFrames(X,!1),j=new C,I=new C,P=new C;if(!W)V=0,O=0,D=0,R=0;let y=Y.extractPoints(q),k=y.shape,M=y.holes;if(!w9.isClockWise(k)){k=k.reverse();for(let r=0,X0=M.length;r<X0;r++){let w=M[r];if(w9.isClockWise(w))M[r]=w.reverse()}}let v=w9.triangulateShape(k,M),f=k;for(let r=0,X0=M.length;r<X0;r++){let w=M[r];k=k.concat(w)}function m(r,X0,w){if(!X0)console.error("THREE.ExtrudeGeometry: vec does not exist");return r.clone().addScaledVector(X0,w)}let i=k.length,d=v.length;function t(r,X0,w){let z0,Q0,u,p=r.x-X0.x,I0=r.y-X0.y,$0=w.x-r.x,k0=w.y-r.y,S=p*p+I0*I0,z=p*k0-I0*$0;if(Math.abs(z)>Number.EPSILON){let g=Math.sqrt(S),Z0=Math.sqrt($0*$0+k0*k0),U0=X0.x-I0/g,a=X0.y+p/g,f0=w.x-k0/Z0,_0=w.y+$0/Z0,P0=((f0-U0)*k0-(_0-a)*$0)/(p*k0-I0*$0);z0=U0+p*P0-r.x,Q0=a+I0*P0-r.y;let d0=z0*z0+Q0*Q0;if(d0<=2)return new H0(z0,Q0);else u=Math.sqrt(d0/2)}else{let g=!1;if(p>Number.EPSILON){if($0>Number.EPSILON)g=!0}else if(p<-Number.EPSILON){if($0<-Number.EPSILON)g=!0}else if(Math.sign(I0)===Math.sign(k0))g=!0;if(g)z0=-I0,Q0=p,u=Math.sqrt(S);else z0=p,Q0=I0,u=Math.sqrt(S/2)}return new H0(z0/u,Q0/u)}let l=[];for(let r=0,X0=f.length,w=X0-1,z0=r+1;r<X0;r++,w++,z0++){if(w===X0)w=0;if(z0===X0)z0=0;l[r]=t(f[r],f[w],f[z0])}let e=[],q0,G0=l.concat();for(let r=0,X0=M.length;r<X0;r++){let w=M[r];q0=[];for(let z0=0,Q0=w.length,u=Q0-1,p=z0+1;z0<Q0;z0++,u++,p++){if(u===Q0)u=0;if(p===Q0)p=0;q0[z0]=t(w[z0],w[u],w[p])}e.push(q0),G0=G0.concat(q0)}for(let r=0;r<V;r++){let X0=r/V,w=O*Math.cos(X0*Math.PI/2),z0=D*Math.sin(X0*Math.PI/2)+R;for(let Q0=0,u=f.length;Q0<u;Q0++){let p=m(f[Q0],l[Q0],z0);F0(p.x,p.y,-w)}for(let Q0=0,u=M.length;Q0<u;Q0++){let p=M[Q0];q0=e[Q0];for(let I0=0,$0=p.length;I0<$0;I0++){let k0=m(p[I0],q0[I0],z0);F0(k0.x,k0.y,-w)}}}let S0=D+R;for(let r=0;r<i;r++){let X0=W?m(k[r],G0[r],S0):k[r];if(!G)F0(X0.x,X0.y,0);else I.copy(L.normals[0]).multiplyScalar(X0.x),j.copy(L.binormals[0]).multiplyScalar(X0.y),P.copy(_[0]).add(I).add(j),F0(P.x,P.y,P.z)}for(let r=1;r<=X;r++)for(let X0=0;X0<i;X0++){let w=W?m(k[X0],G0[X0],S0):k[X0];if(!G)F0(w.x,w.y,E/X*r);else I.copy(L.normals[r]).multiplyScalar(w.x),j.copy(L.binormals[r]).multiplyScalar(w.y),P.copy(_[r]).add(I).add(j),F0(P.x,P.y,P.z)}for(let r=V-1;r>=0;r--){let X0=r/V,w=O*Math.cos(X0*Math.PI/2),z0=D*Math.sin(X0*Math.PI/2)+R;for(let Q0=0,u=f.length;Q0<u;Q0++){let p=m(f[Q0],l[Q0],z0);F0(p.x,p.y,E+w)}for(let Q0=0,u=M.length;Q0<u;Q0++){let p=M[Q0];q0=e[Q0];for(let I0=0,$0=p.length;I0<$0;I0++){let k0=m(p[I0],q0[I0],z0);if(!G)F0(k0.x,k0.y,E+w);else F0(k0.x,k0.y+_[X-1].y,_[X-1].x+w)}}}s(),Y0();function s(){let r=K.length/3;if(W){let X0=0,w=i*X0;for(let z0=0;z0<d;z0++){let Q0=v[z0];N0(Q0[2]+w,Q0[1]+w,Q0[0]+w)}X0=X+V*2,w=i*X0;for(let z0=0;z0<d;z0++){let Q0=v[z0];N0(Q0[0]+w,Q0[1]+w,Q0[2]+w)}}else{for(let X0=0;X0<d;X0++){let w=v[X0];N0(w[2],w[1],w[0])}for(let X0=0;X0<d;X0++){let w=v[X0];N0(w[0]+i*X,w[1]+i*X,w[2]+i*X)}}$.addGroup(r,K.length/3-r,0)}function Y0(){let r=K.length/3,X0=0;M0(f,X0),X0+=f.length;for(let w=0,z0=M.length;w<z0;w++){let Q0=M[w];M0(Q0,X0),X0+=Q0.length}$.addGroup(r,K.length/3-r,1)}function M0(r,X0){let w=r.length;while(--w>=0){let z0=w,Q0=w-1;if(Q0<0)Q0=r.length-1;for(let u=0,p=X+V*2;u<p;u++){let I0=i*u,$0=i*(u+1),k0=X0+z0+I0,S=X0+Q0+I0,z=X0+Q0+$0,g=X0+z0+$0;D0(k0,S,z,g)}}}function F0(r,X0,w){N.push(r),N.push(X0),N.push(w)}function N0(r,X0,w){b0(r),b0(X0),b0(w);let z0=K.length/3,Q0=H.generateTopUV($,K,z0-3,z0-2,z0-1);v0(Q0[0]),v0(Q0[1]),v0(Q0[2])}function D0(r,X0,w,z0){b0(r),b0(X0),b0(z0),b0(X0),b0(w),b0(z0);let Q0=K.length/3,u=H.generateSideWallUV($,K,Q0-6,Q0-3,Q0-2,Q0-1);v0(u[0]),v0(u[1]),v0(u[3]),v0(u[1]),v0(u[2]),v0(u[3])}function b0(r){K.push(N[r*3+0]),K.push(N[r*3+1]),K.push(N[r*3+2])}function v0(r){Z.push(r.x),Z.push(r.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return U1(Q,$,J)}static fromJSON(J,Q){let $=[];for(let Z=0,U=J.shapes.length;Z<U;Z++){let Y=Q[J.shapes[Z]];$.push(Y)}let K=J.options.extrudePath;if(K!==void 0)J.options.extrudePath=new EJ[K.type]().fromJSON(K);return new K9($,J.options)}}var Z1={generateTopUV:function(J,Q,$,K,Z){let U=Q[$*3],Y=Q[$*3+1],N=Q[K*3],q=Q[K*3+1],X=Q[Z*3],E=Q[Z*3+1];return[new H0(U,Y),new H0(N,q),new H0(X,E)]},generateSideWallUV:function(J,Q,$,K,Z,U){let Y=Q[$*3],N=Q[$*3+1],q=Q[$*3+2],X=Q[K*3],E=Q[K*3+1],W=Q[K*3+2],O=Q[Z*3],D=Q[Z*3+1],R=Q[Z*3+2],V=Q[U*3],F=Q[U*3+1],H=Q[U*3+2];if(Math.abs(N-E)<Math.abs(Y-X))return[new H0(Y,1-q),new H0(X,1-W),new H0(O,1-R),new H0(V,1-H)];else return[new H0(N,1-q),new H0(E,1-W),new H0(D,1-R),new H0(F,1-H)]}};function U1(J,Q,$){if($.shapes=[],Array.isArray(J))for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.shapes.push(U.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class H8 extends I8{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,U=Q/2,Y=Math.floor($),N=Math.floor(K),q=Y+1,X=N+1,E=J/Y,W=Q/N,O=[],D=[],R=[],V=[];for(let F=0;F<X;F++){let H=F*W-U;for(let _=0;_<q;_++){let G=_*E-Z;D.push(G,-H,0),R.push(0,0,1),V.push(_/Y),V.push(1-F/N)}}for(let F=0;F<N;F++)for(let H=0;H<Y;H++){let _=H+q*F,G=H+q*(F+1),L=H+1+q*(F+1),j=H+1+q*F;O.push(_,G,j),O.push(G,L,j)}this.setIndex(O),this.setAttribute("position",new K8(D,3)),this.setAttribute("normal",new K8(R,3)),this.setAttribute("uv",new K8(V,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new H8(J.width,J.height,J.widthSegments,J.heightSegments)}}class t8 extends I8{constructor(J=new _8([new H0(0,0.5),new H0(-0.5,-0.5),new H0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],K=[],Z=[],U=[],Y=0,N=0;if(Array.isArray(J)===!1)q(J);else for(let X=0;X<J.length;X++)q(J[X]),this.addGroup(Y,N,X),Y+=N,N=0;this.setIndex($),this.setAttribute("position",new K8(K,3)),this.setAttribute("normal",new K8(Z,3)),this.setAttribute("uv",new K8(U,2));function q(X){let E=K.length/3,W=X.extractPoints(Q),O=W.shape,D=W.holes;if(w9.isClockWise(O)===!1)O=O.reverse();for(let V=0,F=D.length;V<F;V++){let H=D[V];if(w9.isClockWise(H)===!0)D[V]=H.reverse()}let R=w9.triangulateShape(O,D);for(let V=0,F=D.length;V<F;V++){let H=D[V];O=O.concat(H)}for(let V=0,F=O.length;V<F;V++){let H=O[V];K.push(H.x,H.y,0),Z.push(0,0,1),U.push(H.x,H.y)}for(let V=0,F=R.length;V<F;V++){let H=R[V],_=H[0]+E,G=H[1]+E,L=H[2]+E;$.push(_,G,L),N+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return Y1(Q,J)}static fromJSON(J,Q){let $=[];for(let K=0,Z=J.shapes.length;K<Z;K++){let U=Q[J.shapes[K]];$.push(U)}return new t8($,J.curveSegments)}}function Y1(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,K=J.length;$<K;$++){let Z=J[$];Q.shapes.push(Z.uuid)}else Q.shapes.push(J.uuid);return Q}class o6 extends I8{constructor(J=1,Q=32,$=16,K=0,Z=Math.PI*2,U=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:Z,thetaStart:U,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let N=Math.min(U+Y,Math.PI),q=0,X=[],E=new C,W=new C,O=[],D=[],R=[],V=[];for(let F=0;F<=$;F++){let H=[],_=F/$,G=0;if(F===0&&U===0)G=0.5/Q;else if(F===$&&N===Math.PI)G=-0.5/Q;for(let L=0;L<=Q;L++){let j=L/Q;E.x=-J*Math.cos(K+j*Z)*Math.sin(U+_*Y),E.y=J*Math.cos(U+_*Y),E.z=J*Math.sin(K+j*Z)*Math.sin(U+_*Y),D.push(E.x,E.y,E.z),W.copy(E).normalize(),R.push(W.x,W.y,W.z),V.push(j+G,1-_),H.push(q++)}X.push(H)}for(let F=0;F<$;F++)for(let H=0;H<Q;H++){let _=X[F][H+1],G=X[F][H],L=X[F+1][H],j=X[F+1][H+1];if(F!==0||U>0)O.push(_,G,j);if(F!==$-1||N<Math.PI)O.push(G,L,j)}this.setIndex(O),this.setAttribute("position",new K8(D,3)),this.setAttribute("normal",new K8(R,3)),this.setAttribute("uv",new K8(V,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new o6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class E9 extends I8{constructor(J=1,Q=0.4,$=12,K=48,Z=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:Z},$=Math.floor($),K=Math.floor(K);let U=[],Y=[],N=[],q=[],X=new C,E=new C,W=new C;for(let O=0;O<=$;O++)for(let D=0;D<=K;D++){let R=D/K*Z,V=O/$*Math.PI*2;E.x=(J+Q*Math.cos(V))*Math.cos(R),E.y=(J+Q*Math.cos(V))*Math.sin(R),E.z=Q*Math.sin(V),Y.push(E.x,E.y,E.z),X.x=J*Math.cos(R),X.y=J*Math.sin(R),W.subVectors(E,X).normalize(),N.push(W.x,W.y,W.z),q.push(D/K),q.push(O/$)}for(let O=1;O<=$;O++)for(let D=1;D<=K;D++){let R=(K+1)*O+D-1,V=(K+1)*(O-1)+D-1,F=(K+1)*(O-1)+D,H=(K+1)*O+D;U.push(R,V,H),U.push(V,F,H)}this.setIndex(U),this.setAttribute("position",new K8(Y,3)),this.setAttribute("normal",new K8(N,3)),this.setAttribute("uv",new K8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new E9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class n9 extends I8{constructor(J=new mJ(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),Q=64,$=1,K=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:K,closed:Z};let U=J.computeFrenetFrames(Q,Z);this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals;let Y=new C,N=new C,q=new H0,X=new C,E=[],W=[],O=[],D=[];R(),this.setIndex(D),this.setAttribute("position",new K8(E,3)),this.setAttribute("normal",new K8(W,3)),this.setAttribute("uv",new K8(O,2));function R(){for(let _=0;_<Q;_++)V(_);V(Z===!1?Q:0),H(),F()}function V(_){X=J.getPointAt(_/Q,X);let G=U.normals[_],L=U.binormals[_];for(let j=0;j<=K;j++){let I=j/K*Math.PI*2,P=Math.sin(I),y=-Math.cos(I);N.x=y*G.x+P*L.x,N.y=y*G.y+P*L.y,N.z=y*G.z+P*L.z,N.normalize(),W.push(N.x,N.y,N.z),Y.x=X.x+$*N.x,Y.y=X.y+$*N.y,Y.z=X.z+$*N.z,E.push(Y.x,Y.y,Y.z)}}function F(){for(let _=1;_<=Q;_++)for(let G=1;G<=K;G++){let L=(K+1)*(_-1)+(G-1),j=(K+1)*_+(G-1),I=(K+1)*_+G,P=(K+1)*(_-1)+G;D.push(L,j,P),D.push(j,I,P)}}function H(){for(let _=0;_<=Q;_++)for(let G=0;G<=K;G++)q.x=_/Q,q.y=G/K,O.push(q.x,q.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new n9(new EJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class g0 extends E6{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new J8(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J8(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class T$ extends E6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class S$ extends E6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function qJ(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function N1(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class a6{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let U;Q:{K:if(!(J<K)){for(let Y=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(Z=K,K=Q[++$],J<K)break J}U=Q.length;break Q}if(!(J>=Z)){let Y=Q[1];if(J<Y)$=2,Z=Y;for(let N=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===N)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}U=$,$=0;break Q}break $}while($<U){let Y=$+U>>>1;if(J<Q[Y])U=Y;else $=Y+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let U=0;U!==K;++U)Q[U]=$[Z+U];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class j$ extends a6{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,U=J+1,Y=K[Z],N=K[U];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,Y=2*Q-$;break;case 2402:Z=K.length-2,Y=Q+K[Z]-K[Z+1];break;default:Z=J,Y=$}if(N===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,N=2*$-Q;break;case 2402:U=1,N=$+K[1]-K[0];break;default:U=J-1,N=Q}let q=($-Q)*0.5,X=this.valueSize;this._weightPrev=q/(Q-Y),this._weightNext=q/(N-$),this._offsetPrev=Z*X,this._offsetNext=U*X}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,N=J*Y,q=N-Y,X=this._offsetPrev,E=this._offsetNext,W=this._weightPrev,O=this._weightNext,D=($-Q)/(K-Q),R=D*D,V=R*D,F=-W*V+2*W*R-W*D,H=(1+W)*V+(-1.5-2*W)*R+(-0.5+W)*D+1,_=(-1-O)*V+(1.5+O)*R+0.5*D,G=O*V-O*R;for(let L=0;L!==Y;++L)Z[L]=F*U[X+L]+H*U[q+L]+_*U[N+L]+G*U[E+L];return Z}}class y$ extends a6{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,N=J*Y,q=N-Y,X=($-Q)/(K-Q),E=1-X;for(let W=0;W!==Y;++W)Z[W]=U[q+W]*E+U[N+W]*X;return Z}}class v$ extends a6{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class W9{constructor(J,Q,$,K){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=qJ(Q,this.TimeBufferType),this.values=qJ($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:qJ(J.times,Array),values:qJ(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new v$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new y$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new j$(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,U=K-1;while(Z!==K&&$[Z]<J)++Z;while(U!==-1&&$[U]>Q)--U;if(++U,Z!==0||U!==K){if(Z>=U)U=Math.max(U,1),Z=U-1;let Y=this.getValueSize();this.times=$.slice(Z,U),this.values=this.values.slice(Z*Y,U*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let Y=0;Y!==Z;Y++){let N=$[Y];if(typeof N==="number"&&isNaN(N)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,N),J=!1;break}if(U!==null&&U>N){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,N,U),J=!1;break}U=N}if(K!==void 0){if(N1(K))for(let Y=0,N=K.length;Y!==N;++Y){let q=K[Y];if(isNaN(q)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,q),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,U=1;for(let Y=1;Y<Z;++Y){let N=!1,q=J[Y],X=J[Y+1];if(q!==X&&(Y!==1||q!==J[0]))if(!K){let E=Y*$,W=E-$,O=E+$;for(let D=0;D!==$;++D){let R=Q[E+D];if(R!==Q[W+D]||R!==Q[O+D]){N=!0;break}}}else N=!0;if(N){if(Y!==U){J[U]=J[Y];let E=Y*$,W=U*$;for(let O=0;O!==$;++O)Q[W+O]=Q[E+O]}++U}}if(Z>0){J[U]=J[Z];for(let Y=Z*$,N=U*$,q=0;q!==$;++q)Q[N+q]=Q[Y+q];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);return K.createInterpolant=this.createInterpolant,K}}W9.prototype.TimeBufferType=Float32Array;W9.prototype.ValueBufferType=Float32Array;W9.prototype.DefaultInterpolation=2301;class O6 extends W9{constructor(J,Q,$){super(J,Q,$)}}O6.prototype.ValueTypeName="bool";O6.prototype.ValueBufferType=Array;O6.prototype.DefaultInterpolation=2300;O6.prototype.InterpolantFactoryMethodLinear=void 0;O6.prototype.InterpolantFactoryMethodSmooth=void 0;class f$ extends W9{}f$.prototype.ValueTypeName="color";class b$ extends W9{}b$.prototype.ValueTypeName="number";class x$ extends a6{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,N=($-Q)/(K-Q),q=J*Y;for(let X=q+Y;q!==X;q+=4)q9.slerpFlat(Z,0,U,q-Y,U,q,N);return Z}}class lJ extends W9{InterpolantFactoryMethodLinear(J){return new x$(this.times,this.values,this.getValueSize(),J)}}lJ.prototype.ValueTypeName="quaternion";lJ.prototype.InterpolantFactoryMethodSmooth=void 0;class D6 extends W9{constructor(J,Q,$){super(J,Q,$)}}D6.prototype.ValueTypeName="string";D6.prototype.ValueBufferType=Array;D6.prototype.DefaultInterpolation=2300;D6.prototype.InterpolantFactoryMethodLinear=void 0;D6.prototype.InterpolantFactoryMethodSmooth=void 0;class h$ extends W9{}h$.prototype.ValueTypeName="vector";class g${constructor(J,Q,$){let K=this,Z=!1,U=0,Y=0,N=void 0,q=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(X){if(Y++,Z===!1){if(K.onStart!==void 0)K.onStart(X,U,Y)}Z=!0},this.itemEnd=function(X){if(U++,K.onProgress!==void 0)K.onProgress(X,U,Y);if(U===Y){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(X){if(K.onError!==void 0)K.onError(X)},this.resolveURL=function(X){if(N)return N(X);return X},this.setURLModifier=function(X){return N=X,this},this.addHandler=function(X,E){return q.push(X,E),this},this.removeHandler=function(X){let E=q.indexOf(X);if(E!==-1)q.splice(E,2);return this},this.getHandler=function(X){for(let E=0,W=q.length;E<W;E+=2){let O=q[E],D=q[E+1];if(O.global)O.lastIndex=0;if(O.test(X))return D}return null}}}var dZ=new g$;class p${constructor(J){this.manager=J!==void 0?J:dZ,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}p$.DEFAULT_MATERIAL_NAME="__DEFAULT";class r6 extends z8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new J8(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class t6 extends r6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(z8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J8(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var CQ=new D8,AK=new C,TK=new C;class cJ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H0(512,512),this.map=null,this.mapPass=null,this.matrix=new D8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new v7,this._frameExtents=new H0(1,1),this._viewportCount=1,this._viewports=[new Y8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;AK.setFromMatrixPosition(J.matrixWorld),Q.position.copy(AK),TK.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(TK),Q.updateMatrixWorld(),CQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(CQ),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(CQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class uZ extends cJ{constructor(){super(new y8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=$6*2*J.angle*this.focus,K=this.mapSize.width/this.mapSize.height,Z=J.distance||Q.far;if($!==Q.fov||K!==Q.aspect||Z!==Q.far)Q.fov=$,Q.aspect=K,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class j9 extends r6{constructor(J,Q,$=0,K=Math.PI/3,Z=0,U=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(z8.DEFAULT_UP),this.updateMatrix(),this.target=new z8,this.distance=$,this.angle=K,this.penumbra=Z,this.decay=U,this.map=null,this.shadow=new uZ}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var SK=new D8,O7=new C,wQ=new C;class lZ extends cJ{constructor(){super(new y8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new H0(4,2),this._viewportCount=6,this._viewports=[new Y8(2,1,1,1),new Y8(0,1,1,1),new Y8(3,1,1,1),new Y8(1,1,1,1),new Y8(3,0,1,1),new Y8(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,K=this.matrix,Z=J.distance||$.far;if(Z!==$.far)$.far=Z,$.updateProjectionMatrix();O7.setFromMatrixPosition(J.matrixWorld),$.position.copy(O7),wQ.copy($.position),wQ.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(wQ),$.updateMatrixWorld(),K.makeTranslation(-O7.x,-O7.y,-O7.z),SK.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(SK)}}class V9 extends r6{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new lZ}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class nJ extends vJ{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,U=$+J,Y=K+Q,N=K-Q;if(this.view!==null&&this.view.enabled){let q=(this.right-this.left)/this.view.fullWidth/this.zoom,X=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=q*this.view.offsetX,U=Z+q*this.view.width,Y-=X*this.view.offsetY,N=Y-X*this.view.height}this.projectionMatrix.makeOrthographic(Z,U,Y,N,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class cZ extends cJ{constructor(){super(new nJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class s9 extends r6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(z8.DEFAULT_UP),this.updateMatrix(),this.target=new z8,this.shadow=new cZ}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class m$ extends y8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var d$="\\[\\]\\.:\\/",X1=new RegExp("["+d$+"]","g"),u$="[^"+d$+"]",q1="[^"+d$.replace("\\.","")+"]",E1=/((?:WC+[\/:])*)/.source.replace("WC",u$),W1=/(WCOD+)?/.source.replace("WCOD",q1),O1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",u$),D1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",u$),H1=new RegExp("^"+E1+W1+O1+D1+"$"),F1=["material","materials","bones","map"];class nZ{constructor(J,Q,$){let K=$||U8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class U8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||U8.parseTrackName(Q),this.node=U8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new U8(J,Q,$);else return new U8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(X1,"")}static parseTrackName(J){let Q=H1.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(F1.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let U=0;U<Z.length;U++){let Y=Z[U];if(Y.name===Q||Y.uuid===Q)return Y;let N=$(Y.children);if(N)return N}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=U8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let q=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let X=0;X<J.length;X++)if(J[X].name===q){q=X;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(q!==void 0){if(J[q]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[q]}}let U=J[K];if(U===void 0){let q=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+q+"."+K+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let N=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}N=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=Z}else if(U.fromArray!==void 0&&U.toArray!==void 0)N=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))N=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=K;this.getValue=this.GetterByBindingType[N],this.setValue=this.SetterByBindingTypeAndVersioning[N][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}U8.Composite=nZ;U8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};U8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};U8.prototype.GetterByBindingType=[U8.prototype._getValue_direct,U8.prototype._getValue_array,U8.prototype._getValue_arrayElement,U8.prototype._getValue_toArray];U8.prototype.SetterByBindingTypeAndVersioning=[[U8.prototype._setValue_direct,U8.prototype._setValue_direct_setNeedsUpdate,U8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[U8.prototype._setValue_array,U8.prototype._setValue_array_setNeedsUpdate,U8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[U8.prototype._setValue_arrayElement,U8.prototype._setValue_arrayElement_setNeedsUpdate,U8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[U8.prototype._setValue_fromArray,U8.prototype._setValue_fromArray_setNeedsUpdate,U8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vE=new Float32Array(1);class b7{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=r0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(r0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class sJ extends A9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function l$(J,Q,$,K){let Z=R1(K);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function R1(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function RU(){let J=null,Q=!1,$=null,K=null;function Z(U,Y){$(U,Y),K=J.requestAnimationFrame(Z)}return{start:function(){if(Q===!0)return;if($===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){J.cancelAnimationFrame(K),Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function I1(J){let Q=new WeakMap;function $(N,q){let{array:X,usage:E}=N,W=X.byteLength,O=J.createBuffer();J.bindBuffer(q,O),J.bufferData(q,X,E),N.onUploadCallback();let D;if(X instanceof Float32Array)D=J.FLOAT;else if(X instanceof Uint16Array)if(N.isFloat16BufferAttribute)D=J.HALF_FLOAT;else D=J.UNSIGNED_SHORT;else if(X instanceof Int16Array)D=J.SHORT;else if(X instanceof Uint32Array)D=J.UNSIGNED_INT;else if(X instanceof Int32Array)D=J.INT;else if(X instanceof Int8Array)D=J.BYTE;else if(X instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(X instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+X);return{buffer:O,type:D,bytesPerElement:X.BYTES_PER_ELEMENT,version:N.version,size:W}}function K(N,q,X){let{array:E,updateRanges:W}=q;if(J.bindBuffer(X,N),W.length===0)J.bufferSubData(X,0,E);else{W.sort((D,R)=>D.start-R.start);let O=0;for(let D=1;D<W.length;D++){let R=W[O],V=W[D];if(V.start<=R.start+R.count+1)R.count=Math.max(R.count,V.start+V.count-R.start);else++O,W[O]=V}W.length=O+1;for(let D=0,R=W.length;D<R;D++){let V=W[D];J.bufferSubData(X,V.start*E.BYTES_PER_ELEMENT,E,V.start,V.count)}q.clearUpdateRanges()}q.onUploadCallback()}function Z(N){if(N.isInterleavedBufferAttribute)N=N.data;return Q.get(N)}function U(N){if(N.isInterleavedBufferAttribute)N=N.data;let q=Q.get(N);if(q)J.deleteBuffer(q.buffer),Q.delete(N)}function Y(N,q){if(N.isInterleavedBufferAttribute)N=N.data;if(N.isGLBufferAttribute){let E=Q.get(N);if(!E||E.version<N.version)Q.set(N,{buffer:N.buffer,type:N.type,bytesPerElement:N.elementSize,version:N.version});return}let X=Q.get(N);if(X===void 0)Q.set(N,$(N,q));else if(X.version<N.version){if(X.size!==N.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(X.buffer,N,q),X.version=N.version}}return{get:Z,remove:U,update:Y}}var B1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L1=`#ifdef USE_ALPHAHASH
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
#endif`,C1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T1=`#ifdef USE_AOMAP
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
#endif`,S1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j1=`#ifdef USE_BATCHING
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
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s1=`#define PI 3.141592653589793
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
} // validated`,i1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o1=`vec3 transformedNormal = objectNormal;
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
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,JN="gl_FragColor = linearToOutputTexel( gl_FragColor );",QN=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$N=`#ifdef USE_ENVMAP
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
#endif`,KN=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ZN=`#ifdef USE_ENVMAP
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
#endif`,UN=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,YN=`#ifdef USE_ENVMAP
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
#endif`,NN=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,XN=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,EN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,WN=`#ifdef USE_GRADIENTMAP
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
}`,ON=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,DN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FN=`uniform bool receiveShadow;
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
#endif`,RN=`#ifdef USE_ENVMAP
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
#endif`,VN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,GN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,MN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zN=`PhysicalMaterial material;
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
#endif`,_N=`struct PhysicalMaterial {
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
}`,IN=`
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
#endif`,BN=`#if defined( RE_IndirectDiffuse )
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
#endif`,LN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CN=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wN=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PN=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AN=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,TN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,SN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yN=`#if defined( USE_POINTS_UV )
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
#endif`,vN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xN=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gN=`#ifdef USE_MORPHTARGETS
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
#endif`,pN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nN=`#ifdef USE_NORMALMAP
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
#endif`,sN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X5=`float getShadowMask() {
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
}`,q5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E5=`#ifdef USE_SKINNING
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
#endif`,W5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O5=`#ifdef USE_SKINNING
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
#endif`,D5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V5=`#ifdef USE_TRANSMISSION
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
#endif`,G5=`#ifdef USE_TRANSMISSION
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
#endif`,M5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B5=`uniform sampler2D t2D;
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
}`,L5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C5=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A5=`#include <common>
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
}`,T5=`#if DEPTH_PACKING == 3200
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
}`,S5=`#define DISTANCE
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
}`,j5=`#define DISTANCE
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
}`,y5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f5=`uniform float scale;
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
}`,b5=`uniform vec3 diffuse;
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
}`,x5=`#include <common>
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
}`,h5=`uniform vec3 diffuse;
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
}`,g5=`#define LAMBERT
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
}`,p5=`#define LAMBERT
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
}`,m5=`#define MATCAP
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
}`,d5=`#define MATCAP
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
}`,u5=`#define NORMAL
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
}`,l5=`#define NORMAL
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
}`,c5=`#define PHONG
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
}`,n5=`#define PHONG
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
}`,s5=`#define STANDARD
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
}`,i5=`#define STANDARD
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
}`,o5=`#define TOON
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
}`,a5=`#define TOON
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
}`,r5=`uniform float size;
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
}`,t5=`uniform vec3 diffuse;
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
}`,e5=`#include <common>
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
}`,JX=`uniform vec3 color;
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
}`,QX=`uniform float rotation;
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
}`,$X=`uniform vec3 diffuse;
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
}`,t0={alphahash_fragment:B1,alphahash_pars_fragment:L1,alphamap_fragment:C1,alphamap_pars_fragment:w1,alphatest_fragment:P1,alphatest_pars_fragment:A1,aomap_fragment:T1,aomap_pars_fragment:S1,batching_pars_vertex:j1,batching_vertex:y1,begin_vertex:v1,beginnormal_vertex:f1,bsdfs:b1,iridescence_fragment:x1,bumpmap_pars_fragment:h1,clipping_planes_fragment:g1,clipping_planes_pars_fragment:p1,clipping_planes_pars_vertex:m1,clipping_planes_vertex:d1,color_fragment:u1,color_pars_fragment:l1,color_pars_vertex:c1,color_vertex:n1,common:s1,cube_uv_reflection_fragment:i1,defaultnormal_vertex:o1,displacementmap_pars_vertex:a1,displacementmap_vertex:r1,emissivemap_fragment:t1,emissivemap_pars_fragment:e1,colorspace_fragment:JN,colorspace_pars_fragment:QN,envmap_fragment:$N,envmap_common_pars_fragment:KN,envmap_pars_fragment:ZN,envmap_pars_vertex:UN,envmap_physical_pars_fragment:RN,envmap_vertex:YN,fog_vertex:NN,fog_pars_vertex:XN,fog_fragment:qN,fog_pars_fragment:EN,gradientmap_pars_fragment:WN,lightmap_pars_fragment:ON,lights_lambert_fragment:DN,lights_lambert_pars_fragment:HN,lights_pars_begin:FN,lights_toon_fragment:VN,lights_toon_pars_fragment:GN,lights_phong_fragment:MN,lights_phong_pars_fragment:kN,lights_physical_fragment:zN,lights_physical_pars_fragment:_N,lights_fragment_begin:IN,lights_fragment_maps:BN,lights_fragment_end:LN,logdepthbuf_fragment:CN,logdepthbuf_pars_fragment:wN,logdepthbuf_pars_vertex:PN,logdepthbuf_vertex:AN,map_fragment:TN,map_pars_fragment:SN,map_particle_fragment:jN,map_particle_pars_fragment:yN,metalnessmap_fragment:vN,metalnessmap_pars_fragment:fN,morphinstance_vertex:bN,morphcolor_vertex:xN,morphnormal_vertex:hN,morphtarget_pars_vertex:gN,morphtarget_vertex:pN,normal_fragment_begin:mN,normal_fragment_maps:dN,normal_pars_fragment:uN,normal_pars_vertex:lN,normal_vertex:cN,normalmap_pars_fragment:nN,clearcoat_normal_fragment_begin:sN,clearcoat_normal_fragment_maps:iN,clearcoat_pars_fragment:oN,iridescence_pars_fragment:aN,opaque_fragment:rN,packing:tN,premultiplied_alpha_fragment:eN,project_vertex:J5,dithering_fragment:Q5,dithering_pars_fragment:$5,roughnessmap_fragment:K5,roughnessmap_pars_fragment:Z5,shadowmap_pars_fragment:U5,shadowmap_pars_vertex:Y5,shadowmap_vertex:N5,shadowmask_pars_fragment:X5,skinbase_vertex:q5,skinning_pars_vertex:E5,skinning_vertex:W5,skinnormal_vertex:O5,specularmap_fragment:D5,specularmap_pars_fragment:H5,tonemapping_fragment:F5,tonemapping_pars_fragment:R5,transmission_fragment:V5,transmission_pars_fragment:G5,uv_pars_fragment:M5,uv_pars_vertex:k5,uv_vertex:z5,worldpos_vertex:_5,background_vert:I5,background_frag:B5,backgroundCube_vert:L5,backgroundCube_frag:C5,cube_vert:w5,cube_frag:P5,depth_vert:A5,depth_frag:T5,distanceRGBA_vert:S5,distanceRGBA_frag:j5,equirect_vert:y5,equirect_frag:v5,linedashed_vert:f5,linedashed_frag:b5,meshbasic_vert:x5,meshbasic_frag:h5,meshlambert_vert:g5,meshlambert_frag:p5,meshmatcap_vert:m5,meshmatcap_frag:d5,meshnormal_vert:u5,meshnormal_frag:l5,meshphong_vert:c5,meshphong_frag:n5,meshphysical_vert:s5,meshphysical_frag:i5,meshtoon_vert:o5,meshtoon_frag:a5,points_vert:r5,points_frag:t5,shadow_vert:e5,shadow_frag:JX,sprite_vert:QX,sprite_frag:$X},C0={common:{diffuse:{value:new J8(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new o0}},envmap:{envMap:{value:null},envMapRotation:{value:new o0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new o0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new o0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new o0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new o0},normalScale:{value:new H0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new o0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new o0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new o0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new o0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new J8(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new J8(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0},uvTransform:{value:new o0}},sprite:{diffuse:{value:new J8(16777215)},opacity:{value:1},center:{value:new H0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}}},G9={basic:{uniforms:p8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.fog]),vertexShader:t0.meshbasic_vert,fragmentShader:t0.meshbasic_frag},lambert:{uniforms:p8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,C0.lights,{emissive:{value:new J8(0)}}]),vertexShader:t0.meshlambert_vert,fragmentShader:t0.meshlambert_frag},phong:{uniforms:p8([C0.common,C0.specularmap,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,C0.lights,{emissive:{value:new J8(0)},specular:{value:new J8(1118481)},shininess:{value:30}}]),vertexShader:t0.meshphong_vert,fragmentShader:t0.meshphong_frag},standard:{uniforms:p8([C0.common,C0.envmap,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.roughnessmap,C0.metalnessmap,C0.fog,C0.lights,{emissive:{value:new J8(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:t0.meshphysical_vert,fragmentShader:t0.meshphysical_frag},toon:{uniforms:p8([C0.common,C0.aomap,C0.lightmap,C0.emissivemap,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.gradientmap,C0.fog,C0.lights,{emissive:{value:new J8(0)}}]),vertexShader:t0.meshtoon_vert,fragmentShader:t0.meshtoon_frag},matcap:{uniforms:p8([C0.common,C0.bumpmap,C0.normalmap,C0.displacementmap,C0.fog,{matcap:{value:null}}]),vertexShader:t0.meshmatcap_vert,fragmentShader:t0.meshmatcap_frag},points:{uniforms:p8([C0.points,C0.fog]),vertexShader:t0.points_vert,fragmentShader:t0.points_frag},dashed:{uniforms:p8([C0.common,C0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:t0.linedashed_vert,fragmentShader:t0.linedashed_frag},depth:{uniforms:p8([C0.common,C0.displacementmap]),vertexShader:t0.depth_vert,fragmentShader:t0.depth_frag},normal:{uniforms:p8([C0.common,C0.bumpmap,C0.normalmap,C0.displacementmap,{opacity:{value:1}}]),vertexShader:t0.meshnormal_vert,fragmentShader:t0.meshnormal_frag},sprite:{uniforms:p8([C0.sprite,C0.fog]),vertexShader:t0.sprite_vert,fragmentShader:t0.sprite_frag},background:{uniforms:{uvTransform:{value:new o0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:t0.background_vert,fragmentShader:t0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new o0}},vertexShader:t0.backgroundCube_vert,fragmentShader:t0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:t0.cube_vert,fragmentShader:t0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:t0.equirect_vert,fragmentShader:t0.equirect_frag},distanceRGBA:{uniforms:p8([C0.common,C0.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:t0.distanceRGBA_vert,fragmentShader:t0.distanceRGBA_frag},shadow:{uniforms:p8([C0.lights,C0.fog,{color:{value:new J8(0)},opacity:{value:1}}]),vertexShader:t0.shadow_vert,fragmentShader:t0.shadow_frag}};G9.physical={uniforms:p8([G9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new o0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new o0},clearcoatNormalScale:{value:new H0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new o0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new o0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new o0},sheen:{value:0},sheenColor:{value:new J8(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new o0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new o0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new o0},transmissionSamplerSize:{value:new H0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new o0},attenuationDistance:{value:0},attenuationColor:{value:new J8(0)},specularColor:{value:new J8(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new o0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new o0},anisotropyVector:{value:new H0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new o0}}]),vertexShader:t0.meshphysical_vert,fragmentShader:t0.meshphysical_frag};var iJ={r:0,b:0,g:0},H6=new X9,KX=new D8;function ZX(J,Q,$,K,Z,U,Y){let N=new J8(0),q=U===!0?0:1,X,E,W=null,O=0,D=null;function R(G){let L=G.isScene===!0?G.background:null;if(L&&L.isTexture)L=(G.backgroundBlurriness>0?$:Q).get(L);return L}function V(G){let L=!1,j=R(G);if(j===null)H(N,q);else if(j&&j.isColor)H(j,1),L=!0;let I=J.xr.getEnvironmentBlendMode();if(I==="additive")K.buffers.color.setClear(0,0,0,1,Y);else if(I==="alpha-blend")K.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||L)K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function F(G,L){let j=R(L);if(j&&(j.isCubeTexture||j.mapping===I7)){if(E===void 0)E=new T(new o(1,1,1),new R9({name:"BackgroundCubeMaterial",uniforms:W6(G9.backgroundCube.uniforms),vertexShader:G9.backgroundCube.vertexShader,fragmentShader:G9.backgroundCube.fragmentShader,side:l8,depthTest:!1,depthWrite:!1,fog:!1})),E.geometry.deleteAttribute("normal"),E.geometry.deleteAttribute("uv"),E.onBeforeRender=function(I,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(E.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(E);if(H6.copy(L.backgroundRotation),H6.x*=-1,H6.y*=-1,H6.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1)H6.y*=-1,H6.z*=-1;if(E.material.uniforms.envMap.value=j,E.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,E.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,E.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,E.material.uniforms.backgroundRotation.value.setFromMatrix4(KX.makeRotationFromEuler(H6)),E.material.toneMapped=Z8.getTransfer(j.colorSpace)!==F8,W!==j||O!==j.version||D!==J.toneMapping)E.material.needsUpdate=!0,W=j,O=j.version,D=J.toneMapping;E.layers.enableAll(),G.unshift(E,E.geometry,E.material,0,0,null)}else if(j&&j.isTexture){if(X===void 0)X=new T(new H8(2,2),new R9({name:"BackgroundMaterial",uniforms:W6(G9.background.uniforms),vertexShader:G9.background.vertexShader,fragmentShader:G9.background.fragmentShader,side:g6,depthTest:!1,depthWrite:!1,fog:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(X);if(X.material.uniforms.t2D.value=j,X.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,X.material.toneMapped=Z8.getTransfer(j.colorSpace)!==F8,j.matrixAutoUpdate===!0)j.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(j.matrix),W!==j||O!==j.version||D!==J.toneMapping)X.material.needsUpdate=!0,W=j,O=j.version,D=J.toneMapping;X.layers.enableAll(),G.unshift(X,X.geometry,X.material,0,0,null)}}function H(G,L){G.getRGB(iJ,_$(J)),K.buffers.color.setClear(iJ.r,iJ.g,iJ.b,L,Y)}function _(){if(E!==void 0)E.geometry.dispose(),E.material.dispose();if(X!==void 0)X.geometry.dispose(),X.material.dispose()}return{getClearColor:function(){return N},setClearColor:function(G,L=1){N.set(G),q=L,H(N,q)},getClearAlpha:function(){return q},setClearAlpha:function(G){q=G,H(N,q)},render:V,addToRenderList:F,dispose:_}}function UX(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=O(null),U=Z,Y=!1;function N(M,A,v,f,m){let i=!1,d=W(f,v,A);if(U!==d)U=d,X(U.object);if(i=D(M,f,v,m),i)R(M,f,v,m);if(m!==null)Q.update(m,J.ELEMENT_ARRAY_BUFFER);if(i||Y){if(Y=!1,L(M,A,v,f),m!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(m).buffer)}}function q(){return J.createVertexArray()}function X(M){return J.bindVertexArray(M)}function E(M){return J.deleteVertexArray(M)}function W(M,A,v){let f=v.wireframe===!0,m=K[M.id];if(m===void 0)m={},K[M.id]=m;let i=m[A.id];if(i===void 0)i={},m[A.id]=i;let d=i[f];if(d===void 0)d=O(q()),i[f]=d;return d}function O(M){let A=[],v=[],f=[];for(let m=0;m<$;m++)A[m]=0,v[m]=0,f[m]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:v,attributeDivisors:f,object:M,attributes:{},index:null}}function D(M,A,v,f){let m=U.attributes,i=A.attributes,d=0,t=v.getAttributes();for(let l in t)if(t[l].location>=0){let q0=m[l],G0=i[l];if(G0===void 0){if(l==="instanceMatrix"&&M.instanceMatrix)G0=M.instanceMatrix;if(l==="instanceColor"&&M.instanceColor)G0=M.instanceColor}if(q0===void 0)return!0;if(q0.attribute!==G0)return!0;if(G0&&q0.data!==G0.data)return!0;d++}if(U.attributesNum!==d)return!0;if(U.index!==f)return!0;return!1}function R(M,A,v,f){let m={},i=A.attributes,d=0,t=v.getAttributes();for(let l in t)if(t[l].location>=0){let q0=i[l];if(q0===void 0){if(l==="instanceMatrix"&&M.instanceMatrix)q0=M.instanceMatrix;if(l==="instanceColor"&&M.instanceColor)q0=M.instanceColor}let G0={};if(G0.attribute=q0,q0&&q0.data)G0.data=q0.data;m[l]=G0,d++}U.attributes=m,U.attributesNum=d,U.index=f}function V(){let M=U.newAttributes;for(let A=0,v=M.length;A<v;A++)M[A]=0}function F(M){H(M,0)}function H(M,A){let{newAttributes:v,enabledAttributes:f,attributeDivisors:m}=U;if(v[M]=1,f[M]===0)J.enableVertexAttribArray(M),f[M]=1;if(m[M]!==A)J.vertexAttribDivisor(M,A),m[M]=A}function _(){let{newAttributes:M,enabledAttributes:A}=U;for(let v=0,f=A.length;v<f;v++)if(A[v]!==M[v])J.disableVertexAttribArray(v),A[v]=0}function G(M,A,v,f,m,i,d){if(d===!0)J.vertexAttribIPointer(M,A,v,m,i);else J.vertexAttribPointer(M,A,v,f,m,i)}function L(M,A,v,f){V();let m=f.attributes,i=v.getAttributes(),d=A.defaultAttributeValues;for(let t in i){let l=i[t];if(l.location>=0){let e=m[t];if(e===void 0){if(t==="instanceMatrix"&&M.instanceMatrix)e=M.instanceMatrix;if(t==="instanceColor"&&M.instanceColor)e=M.instanceColor}if(e!==void 0){let{normalized:q0,itemSize:G0}=e,S0=Q.get(e);if(S0===void 0)continue;let{buffer:s,type:Y0,bytesPerElement:M0}=S0,F0=Y0===J.INT||Y0===J.UNSIGNED_INT||e.gpuType===fQ;if(e.isInterleavedBufferAttribute){let N0=e.data,D0=N0.stride,b0=e.offset;if(N0.isInstancedInterleavedBuffer){for(let v0=0;v0<l.locationSize;v0++)H(l.location+v0,N0.meshPerAttribute);if(M.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=N0.meshPerAttribute*N0.count}else for(let v0=0;v0<l.locationSize;v0++)F(l.location+v0);J.bindBuffer(J.ARRAY_BUFFER,s);for(let v0=0;v0<l.locationSize;v0++)G(l.location+v0,G0/l.locationSize,Y0,q0,D0*M0,(b0+G0/l.locationSize*v0)*M0,F0)}else{if(e.isInstancedBufferAttribute){for(let N0=0;N0<l.locationSize;N0++)H(l.location+N0,e.meshPerAttribute);if(M.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=e.meshPerAttribute*e.count}else for(let N0=0;N0<l.locationSize;N0++)F(l.location+N0);J.bindBuffer(J.ARRAY_BUFFER,s);for(let N0=0;N0<l.locationSize;N0++)G(l.location+N0,G0/l.locationSize,Y0,q0,G0*M0,G0/l.locationSize*N0*M0,F0)}}else if(d!==void 0){let q0=d[t];if(q0!==void 0)switch(q0.length){case 2:J.vertexAttrib2fv(l.location,q0);break;case 3:J.vertexAttrib3fv(l.location,q0);break;case 4:J.vertexAttrib4fv(l.location,q0);break;default:J.vertexAttrib1fv(l.location,q0)}}}}_()}function j(){y();for(let M in K){let A=K[M];for(let v in A){let f=A[v];for(let m in f)E(f[m].object),delete f[m];delete A[v]}delete K[M]}}function I(M){if(K[M.id]===void 0)return;let A=K[M.id];for(let v in A){let f=A[v];for(let m in f)E(f[m].object),delete f[m];delete A[v]}delete K[M.id]}function P(M){for(let A in K){let v=K[A];if(v[M.id]===void 0)continue;let f=v[M.id];for(let m in f)E(f[m].object),delete f[m];delete v[M.id]}}function y(){if(k(),Y=!0,U===Z)return;U=Z,X(U.object)}function k(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:N,reset:y,resetDefaultState:k,dispose:j,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:V,enableAttribute:F,disableUnusedAttributes:_}}function YX(J,Q,$){let K;function Z(X){K=X}function U(X,E){J.drawArrays(K,X,E),$.update(E,K,1)}function Y(X,E,W){if(W===0)return;J.drawArraysInstanced(K,X,E,W),$.update(E,K,W)}function N(X,E,W){if(W===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,X,0,E,0,W);let D=0;for(let R=0;R<W;R++)D+=E[R];$.update(D,K,1)}function q(X,E,W,O){if(W===0)return;let D=Q.get("WEBGL_multi_draw");if(D===null)for(let R=0;R<X.length;R++)Y(X[R],E[R],O[R]);else{D.multiDrawArraysInstancedWEBGL(K,X,0,E,0,O,0,W);let R=0;for(let V=0;V<W;V++)R+=E[V]*O[V];$.update(R,K,1)}}this.setMode=Z,this.render=U,this.renderInstances=Y,this.renderMultiDraw=N,this.renderMultiDrawInstances=q}function NX(J,Q,$,K){let Z;function U(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let P=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function Y(P){if(P!==F9&&K.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function N(P){let y=P===P7&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(P!==u9&&K.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==l9&&!y)return!1;return!0}function q(P){if(P==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let X=$.precision!==void 0?$.precision:"highp",E=q(X);if(E!==X)console.warn("THREE.WebGLRenderer:",X,"not supported, using",E,"instead."),X=E;let W=$.logarithmicDepthBuffer===!0,O=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),H=J.getParameter(J.MAX_VERTEX_ATTRIBS),_=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),G=J.getParameter(J.MAX_VARYING_VECTORS),L=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),j=R>0,I=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:q,textureFormatReadable:Y,textureTypeReadable:N,precision:X,logarithmicDepthBuffer:W,reverseDepthBuffer:O,maxTextures:D,maxVertexTextures:R,maxTextureSize:V,maxCubemapSize:F,maxAttributes:H,maxVertexUniforms:_,maxVaryings:G,maxFragmentUniforms:L,vertexTextures:j,maxSamples:I}}function XX(J){let Q=this,$=null,K=0,Z=!1,U=!1,Y=new N9,N=new o0,q={value:null,needsUpdate:!1};this.uniform=q,this.numPlanes=0,this.numIntersection=0,this.init=function(W,O){let D=W.length!==0||O||K!==0||Z;return Z=O,K=W.length,D},this.beginShadows=function(){U=!0,E(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(W,O){$=E(W,O,0)},this.setState=function(W,O,D){let{clippingPlanes:R,clipIntersection:V,clipShadows:F}=W,H=J.get(W);if(!Z||R===null||R.length===0||U&&!F)if(U)E(null);else X();else{let _=U?0:K,G=_*4,L=H.clippingState||null;q.value=L,L=E(R,O,G,D);for(let j=0;j!==G;++j)L[j]=$[j];H.clippingState=L,this.numIntersection=V?this.numPlanes:0,this.numPlanes+=_}};function X(){if(q.value!==$)q.value=$,q.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function E(W,O,D,R){let V=W!==null?W.length:0,F=null;if(V!==0){if(F=q.value,R!==!0||F===null){let H=D+V*4,_=O.matrixWorldInverse;if(N.getNormalMatrix(_),F===null||F.length<H)F=new Float32Array(H);for(let G=0,L=D;G!==V;++G,L+=4)Y.copy(W[G]).applyMatrix4(_,N),Y.normal.toArray(F,L),F[L+3]=Y.constant}q.value=F,q.needsUpdate=!0}return Q.numPlanes=V,Q.numIntersection=0,F}}function qX(J){let Q=new WeakMap;function $(Y,N){if(N===kJ)Y.mapping=m6;else if(N===zJ)Y.mapping=Z6;return Y}function K(Y){if(Y&&Y.isTexture){let N=Y.mapping;if(N===kJ||N===zJ)if(Q.has(Y)){let q=Q.get(Y).texture;return $(q,Y.mapping)}else{let q=Y.image;if(q&&q.height>0){let X=new B$(q.height);return X.fromEquirectangularTexture(J,Y),Q.set(Y,X),Y.addEventListener("dispose",Z),$(X.texture,Y.mapping)}else return null}}return Y}function Z(Y){let N=Y.target;N.removeEventListener("dispose",Z);let q=Q.get(N);if(q!==void 0)Q.delete(N),q.dispose()}function U(){Q=new WeakMap}return{get:K,dispose:U}}var J7=4,sZ=[0.125,0.215,0.35,0.446,0.526,0.582],V6=20,c$=new nJ,iZ=new J8,n$=null,s$=0,i$=0,o$=!1,R6=(1+Math.sqrt(5))/2,e6=1/R6,oZ=[new C(-R6,e6,0),new C(R6,e6,0),new C(-e6,0,R6),new C(e6,0,R6),new C(0,R6,-e6),new C(0,R6,e6),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class g7{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,K=100){n$=this._renderer.getRenderTarget(),s$=this._renderer.getActiveCubeFace(),i$=this._renderer.getActiveMipmapLevel(),o$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let Z=this._allocateTargets();if(Z.depthBuffer=!0,this._sceneToCubeUV(J,$,K,Z),Q>0)this._blur(Z,0,0,Q);return this._applyPMREM(Z),this._cleanup(Z),Z}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=tZ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=rZ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(n$,s$,i$),this._renderer.xr.enabled=o$,J.scissorTest=!1,oJ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===m6||J.mapping===Z6)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);n$=this._renderer.getRenderTarget(),s$=this._renderer.getActiveCubeFace(),i$=this._renderer.getActiveMipmapLevel(),o$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:U6,minFilter:U6,generateMipmaps:!1,type:P7,format:F9,colorSpace:T7,depthBuffer:!1},K=aZ(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=aZ(J,Q,$);let{_lodMax:Z}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=EX(Z)),this._blurMaterial=WX(Z,J,Q)}return K}_compileMaterial(J){let Q=new T(this._lodPlanes[0],J);this._renderer.compile(Q,c$)}_sceneToCubeUV(J,Q,$,K){let Y=new y8(90,1,Q,$),N=[1,-1,1,1,1,1],q=[1,1,1,-1,-1,-1],X=this._renderer,E=X.autoClear,W=X.toneMapping;X.getClearColor(iZ),X.toneMapping=P9,X.autoClear=!1;let O=new s6({name:"PMREM.Background",side:l8,depthWrite:!1,depthTest:!1}),D=new T(new o,O),R=!1,V=J.background;if(V){if(V.isColor)O.color.copy(V),J.background=null,R=!0}else O.color.copy(iZ),R=!0;for(let F=0;F<6;F++){let H=F%3;if(H===0)Y.up.set(0,N[F],0),Y.lookAt(q[F],0,0);else if(H===1)Y.up.set(0,0,N[F]),Y.lookAt(0,q[F],0);else Y.up.set(0,N[F],0),Y.lookAt(0,0,q[F]);let _=this._cubeSize;if(oJ(K,H*_,F>2?_:0,_,_),X.setRenderTarget(K),R)X.render(D,Y);X.render(J,Y)}D.geometry.dispose(),D.material.dispose(),X.toneMapping=W,X.autoClear=E,J.background=V}_textureToCubeUV(J,Q){let $=this._renderer,K=J.mapping===m6||J.mapping===Z6;if(K){if(this._cubemapMaterial===null)this._cubemapMaterial=tZ();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=rZ();let Z=K?this._cubemapMaterial:this._equirectMaterial,U=new T(this._lodPlanes[0],Z),Y=Z.uniforms;Y.envMap.value=J;let N=this._cubeSize;oJ(Q,0,0,3*N,2*N),$.setRenderTarget(Q),$.render(U,c$)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let K=this._lodPlanes.length;for(let Z=1;Z<K;Z++){let U=Math.sqrt(this._sigmas[Z]*this._sigmas[Z]-this._sigmas[Z-1]*this._sigmas[Z-1]),Y=oZ[(K-Z-1)%oZ.length];this._blur(J,Z-1,Z,U,Y)}Q.autoClear=$}_blur(J,Q,$,K,Z){let U=this._pingPongRenderTarget;this._halfBlur(J,U,Q,$,K,"latitudinal",Z),this._halfBlur(U,J,$,$,K,"longitudinal",Z)}_halfBlur(J,Q,$,K,Z,U,Y){let N=this._renderer,q=this._blurMaterial;if(U!=="latitudinal"&&U!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let X=3,E=new T(this._lodPlanes[K],q),W=q.uniforms,O=this._sizeLods[$]-1,D=isFinite(Z)?Math.PI/(2*O):2*Math.PI/(2*V6-1),R=Z/D,V=isFinite(Z)?1+Math.floor(X*R):V6;if(V>V6)console.warn(`sigmaRadians, ${Z}, is too large and will clip, as it requested ${V} samples when the maximum is set to ${V6}`);let F=[],H=0;for(let I=0;I<V6;++I){let P=I/R,y=Math.exp(-P*P/2);if(F.push(y),I===0)H+=y;else if(I<V)H+=2*y}for(let I=0;I<F.length;I++)F[I]=F[I]/H;if(W.envMap.value=J.texture,W.samples.value=V,W.weights.value=F,W.latitudinal.value=U==="latitudinal",Y)W.poleAxis.value=Y;let{_lodMax:_}=this;W.dTheta.value=D,W.mipInt.value=_-$;let G=this._sizeLods[K],L=3*G*(K>_-J7?K-_+J7:0),j=4*(this._cubeSize-G);oJ(Q,L,j,3*G,2*G),N.setRenderTarget(Q),N.render(E,c$)}}function EX(J){let Q=[],$=[],K=[],Z=J,U=J-J7+1+sZ.length;for(let Y=0;Y<U;Y++){let N=Math.pow(2,Z);$.push(N);let q=1/N;if(Y>J-J7)q=sZ[Y-J+J7-1];else if(Y===0)q=0;K.push(q);let X=1/(N-2),E=-X,W=1+X,O=[E,E,W,E,W,W,E,E,W,W,E,W],D=6,R=6,V=3,F=2,H=1,_=new Float32Array(V*R*D),G=new Float32Array(F*R*D),L=new Float32Array(H*R*D);for(let I=0;I<D;I++){let P=I%3*2/3-1,y=I>2?0:-1,k=[P,y,0,P+0.6666666666666666,y,0,P+0.6666666666666666,y+1,0,P,y,0,P+0.6666666666666666,y+1,0,P,y+1,0];_.set(k,V*R*I),G.set(O,F*R*I);let M=[I,I,I,I,I,I];L.set(M,H*R*I)}let j=new I8;if(j.setAttribute("position",new i8(_,V)),j.setAttribute("uv",new i8(G,F)),j.setAttribute("faceIndex",new i8(L,H)),Q.push(j),Z>J7)Z--}return{lodPlanes:Q,sizeLods:$,sigmas:K}}function aZ(J,Q,$){let K=new T9(J,Q,$);return K.texture.mapping=I7,K.texture.name="PMREM.cubeUv",K.scissorTest=!0,K}function oJ(J,Q,$,K,Z){J.viewport.set(Q,$,K,Z),J.scissor.set(Q,$,K,Z)}function WX(J,Q,$){let K=new Float32Array(V6),Z=new C(0,1,0);return new R9({name:"SphericalGaussianBlur",defines:{n:V6,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:K},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:Z}},vertexShader:t$(),fragmentShader:`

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
		`,blending:d9,depthTest:!1,depthWrite:!1})}function rZ(){return new R9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:t$(),fragmentShader:`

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
		`,blending:d9,depthTest:!1,depthWrite:!1})}function tZ(){return new R9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:t$(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:d9,depthTest:!1,depthWrite:!1})}function t$(){return`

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
	`}function OX(J){let Q=new WeakMap,$=null;function K(N){if(N&&N.isTexture){let q=N.mapping,X=q===kJ||q===zJ,E=q===m6||q===Z6;if(X||E){let W=Q.get(N),O=W!==void 0?W.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==O){if($===null)$=new g7(J);return W=X?$.fromEquirectangular(N,W):$.fromCubemap(N,W),W.texture.pmremVersion=N.pmremVersion,Q.set(N,W),W.texture}else if(W!==void 0)return W.texture;else{let D=N.image;if(X&&D&&D.height>0||E&&D&&Z(D)){if($===null)$=new g7(J);return W=X?$.fromEquirectangular(N):$.fromCubemap(N),W.texture.pmremVersion=N.pmremVersion,Q.set(N,W),N.addEventListener("dispose",U),W.texture}else return null}}}return N}function Z(N){let q=0,X=6;for(let E=0;E<X;E++)if(N[E]!==void 0)q++;return q===X}function U(N){let q=N.target;q.removeEventListener("dispose",U);let X=Q.get(q);if(X!==void 0)Q.delete(q),X.dispose()}function Y(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:K,dispose:Y}}function DX(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z;switch(K){case"WEBGL_depth_texture":Z=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":Z=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":Z=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":Z=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:Z=J.getExtension(K)}return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)X6("THREE.WebGLRenderer: "+K+" extension not supported.");return Z}}}function HX(J,Q,$,K){let Z={},U=new WeakMap;function Y(W){let O=W.target;if(O.index!==null)Q.remove(O.index);for(let R in O.attributes)Q.remove(O.attributes[R]);O.removeEventListener("dispose",Y),delete Z[O.id];let D=U.get(O);if(D)Q.remove(D),U.delete(O);if(K.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;$.memory.geometries--}function N(W,O){if(Z[O.id]===!0)return O;return O.addEventListener("dispose",Y),Z[O.id]=!0,$.memory.geometries++,O}function q(W){let O=W.attributes;for(let D in O)Q.update(O[D],J.ARRAY_BUFFER)}function X(W){let O=[],D=W.index,R=W.attributes.position,V=0;if(D!==null){let _=D.array;V=D.version;for(let G=0,L=_.length;G<L;G+=3){let j=_[G+0],I=_[G+1],P=_[G+2];O.push(j,I,I,P,P,j)}}else if(R!==void 0){let _=R.array;V=R.version;for(let G=0,L=_.length/3-1;G<L;G+=3){let j=G+0,I=G+1,P=G+2;O.push(j,I,I,P,P,j)}}else return;let F=new((G$(O))?yJ:jJ)(O,1);F.version=V;let H=U.get(W);if(H)Q.remove(H);U.set(W,F)}function E(W){let O=U.get(W);if(O){let D=W.index;if(D!==null){if(O.version<D.version)X(W)}}else X(W);return U.get(W)}return{get:N,update:q,getWireframeAttribute:E}}function FX(J,Q,$){let K;function Z(O){K=O}let U,Y;function N(O){U=O.type,Y=O.bytesPerElement}function q(O,D){J.drawElements(K,D,U,O*Y),$.update(D,K,1)}function X(O,D,R){if(R===0)return;J.drawElementsInstanced(K,D,U,O*Y,R),$.update(D,K,R)}function E(O,D,R){if(R===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,D,0,U,O,0,R);let F=0;for(let H=0;H<R;H++)F+=D[H];$.update(F,K,1)}function W(O,D,R,V){if(R===0)return;let F=Q.get("WEBGL_multi_draw");if(F===null)for(let H=0;H<O.length;H++)X(O[H]/Y,D[H],V[H]);else{F.multiDrawElementsInstancedWEBGL(K,D,0,U,O,0,V,0,R);let H=0;for(let _=0;_<R;_++)H+=D[_]*V[_];$.update(H,K,1)}}this.setMode=Z,this.setIndex=N,this.render=q,this.renderInstances=X,this.renderMultiDraw=E,this.renderMultiDrawInstances=W}function RX(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(U,Y,N){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=N*(U/3);break;case J.LINES:$.lines+=N*(U/2);break;case J.LINE_STRIP:$.lines+=N*(U-1);break;case J.LINE_LOOP:$.lines+=N*U;break;case J.POINTS:$.points+=N*U;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function VX(J,Q,$){let K=new WeakMap,Z=new Y8;function U(Y,N,q){let X=Y.morphTargetInfluences,E=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,W=E!==void 0?E.length:0,O=K.get(N);if(O===void 0||O.count!==W){let k=function(){P.dispose(),K.delete(N),N.removeEventListener("dispose",k)};if(O!==void 0)O.texture.dispose();let D=N.morphAttributes.position!==void 0,R=N.morphAttributes.normal!==void 0,V=N.morphAttributes.color!==void 0,F=N.morphAttributes.position||[],H=N.morphAttributes.normal||[],_=N.morphAttributes.color||[],G=0;if(D===!0)G=1;if(R===!0)G=2;if(V===!0)G=3;let L=N.attributes.position.count*G,j=1;if(L>Q.maxTextureSize)j=Math.ceil(L/Q.maxTextureSize),L=Q.maxTextureSize;let I=new Float32Array(L*j*4*W),P=new TJ(I,L,j,W);P.type=l9,P.needsUpdate=!0;let y=G*4;for(let M=0;M<W;M++){let A=F[M],v=H[M],f=_[M],m=L*j*4*M;for(let i=0;i<A.count;i++){let d=i*y;if(D===!0)Z.fromBufferAttribute(A,i),I[m+d+0]=Z.x,I[m+d+1]=Z.y,I[m+d+2]=Z.z,I[m+d+3]=0;if(R===!0)Z.fromBufferAttribute(v,i),I[m+d+4]=Z.x,I[m+d+5]=Z.y,I[m+d+6]=Z.z,I[m+d+7]=0;if(V===!0)Z.fromBufferAttribute(f,i),I[m+d+8]=Z.x,I[m+d+9]=Z.y,I[m+d+10]=Z.z,I[m+d+11]=f.itemSize===4?Z.w:1}}O={count:W,texture:P,size:new H0(L,j)},K.set(N,O),N.addEventListener("dispose",k)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)q.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let D=0;for(let V=0;V<X.length;V++)D+=X[V];let R=N.morphTargetsRelative?1:1-D;q.getUniforms().setValue(J,"morphTargetBaseInfluence",R),q.getUniforms().setValue(J,"morphTargetInfluences",X)}q.getUniforms().setValue(J,"morphTargetsTexture",O.texture,$),q.getUniforms().setValue(J,"morphTargetsTextureSize",O.size)}return{update:U}}function GX(J,Q,$,K){let Z=new WeakMap;function U(q){let X=K.render.frame,E=q.geometry,W=Q.get(q,E);if(Z.get(W)!==X)Q.update(W),Z.set(W,X);if(q.isInstancedMesh){if(q.hasEventListener("dispose",N)===!1)q.addEventListener("dispose",N);if(Z.get(q)!==X){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);Z.set(q,X)}}if(q.isSkinnedMesh){let O=q.skeleton;if(Z.get(O)!==X)O.update(),Z.set(O,X)}return W}function Y(){Z=new WeakMap}function N(q){let X=q.target;if(X.removeEventListener("dispose",N),$.remove(X.instanceMatrix),X.instanceColor!==null)$.remove(X.instanceColor)}return{update:U,dispose:Y}}var VU=new h8,eZ=new xJ(1,1),GU=new TJ,MU=new z$,kU=new fJ,JU=[],QU=[],$U=new Float32Array(16),KU=new Float32Array(9),ZU=new Float32Array(4);function Q7(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,U=JU[Z];if(U===void 0)U=new Float32Array(Z),JU[Z]=U;if(Q!==0){K.toArray(U,0);for(let Y=1,N=0;Y!==Q;++Y)N+=$,J[Y].toArray(U,N)}return U}function B8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function L8(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function tJ(J,Q){let $=QU[Q];if($===void 0)$=new Int32Array(Q),QU[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function MX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function kX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(B8($,Q))return;J.uniform2fv(this.addr,Q),L8($,Q)}}function zX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(B8($,Q))return;J.uniform3fv(this.addr,Q),L8($,Q)}}function _X(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(B8($,Q))return;J.uniform4fv(this.addr,Q),L8($,Q)}}function IX(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(B8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),L8($,Q)}else{if(B8($,K))return;ZU.set(K),J.uniformMatrix2fv(this.addr,!1,ZU),L8($,K)}}function BX(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(B8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),L8($,Q)}else{if(B8($,K))return;KU.set(K),J.uniformMatrix3fv(this.addr,!1,KU),L8($,K)}}function LX(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(B8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),L8($,Q)}else{if(B8($,K))return;$U.set(K),J.uniformMatrix4fv(this.addr,!1,$U),L8($,K)}}function CX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function wX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(B8($,Q))return;J.uniform2iv(this.addr,Q),L8($,Q)}}function PX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(B8($,Q))return;J.uniform3iv(this.addr,Q),L8($,Q)}}function AX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(B8($,Q))return;J.uniform4iv(this.addr,Q),L8($,Q)}}function TX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function SX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(B8($,Q))return;J.uniform2uiv(this.addr,Q),L8($,Q)}}function jX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(B8($,Q))return;J.uniform3uiv(this.addr,Q),L8($,Q)}}function yX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(B8($,Q))return;J.uniform4uiv(this.addr,Q),L8($,Q)}}function vX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_2D_SHADOW)eZ.compareFunction=H$,U=eZ;else U=VU;$.setTexture2D(Q||U,Z)}function fX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||MU,Z)}function bX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTextureCube(Q||kU,Z)}function xX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||GU,Z)}function hX(J){switch(J){case 5126:return MX;case 35664:return kX;case 35665:return zX;case 35666:return _X;case 35674:return IX;case 35675:return BX;case 35676:return LX;case 5124:case 35670:return CX;case 35667:case 35671:return wX;case 35668:case 35672:return PX;case 35669:case 35673:return AX;case 5125:return TX;case 36294:return SX;case 36295:return jX;case 36296:return yX;case 35678:case 36198:case 36298:case 36306:case 35682:return vX;case 35679:case 36299:case 36307:return fX;case 35680:case 36300:case 36308:case 36293:return bX;case 36289:case 36303:case 36311:case 36292:return xX}}function gX(J,Q){J.uniform1fv(this.addr,Q)}function pX(J,Q){let $=Q7(Q,this.size,2);J.uniform2fv(this.addr,$)}function mX(J,Q){let $=Q7(Q,this.size,3);J.uniform3fv(this.addr,$)}function dX(J,Q){let $=Q7(Q,this.size,4);J.uniform4fv(this.addr,$)}function uX(J,Q){let $=Q7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function lX(J,Q){let $=Q7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function cX(J,Q){let $=Q7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function nX(J,Q){J.uniform1iv(this.addr,Q)}function sX(J,Q){J.uniform2iv(this.addr,Q)}function iX(J,Q){J.uniform3iv(this.addr,Q)}function oX(J,Q){J.uniform4iv(this.addr,Q)}function aX(J,Q){J.uniform1uiv(this.addr,Q)}function rX(J,Q){J.uniform2uiv(this.addr,Q)}function tX(J,Q){J.uniform3uiv(this.addr,Q)}function eX(J,Q){J.uniform4uiv(this.addr,Q)}function Jq(J,Q,$){let K=this.cache,Z=Q.length,U=tJ($,Z);if(!B8(K,U))J.uniform1iv(this.addr,U),L8(K,U);for(let Y=0;Y!==Z;++Y)$.setTexture2D(Q[Y]||VU,U[Y])}function Qq(J,Q,$){let K=this.cache,Z=Q.length,U=tJ($,Z);if(!B8(K,U))J.uniform1iv(this.addr,U),L8(K,U);for(let Y=0;Y!==Z;++Y)$.setTexture3D(Q[Y]||MU,U[Y])}function $q(J,Q,$){let K=this.cache,Z=Q.length,U=tJ($,Z);if(!B8(K,U))J.uniform1iv(this.addr,U),L8(K,U);for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||kU,U[Y])}function Kq(J,Q,$){let K=this.cache,Z=Q.length,U=tJ($,Z);if(!B8(K,U))J.uniform1iv(this.addr,U),L8(K,U);for(let Y=0;Y!==Z;++Y)$.setTexture2DArray(Q[Y]||GU,U[Y])}function Zq(J){switch(J){case 5126:return gX;case 35664:return pX;case 35665:return mX;case 35666:return dX;case 35674:return uX;case 35675:return lX;case 35676:return cX;case 5124:case 35670:return nX;case 35667:case 35671:return sX;case 35668:case 35672:return iX;case 35669:case 35673:return oX;case 5125:return aX;case 36294:return rX;case 36295:return tX;case 36296:return eX;case 35678:case 36198:case 36298:case 36306:case 35682:return Jq;case 35679:case 36299:case 36307:return Qq;case 35680:case 36300:case 36308:case 36293:return $q;case 36289:case 36303:case 36311:case 36292:return Kq}}class zU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=hX(Q.type)}}class _U{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=Zq(Q.type)}}class IU{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,U=K.length;Z!==U;++Z){let Y=K[Z];Y.setValue(J,Q[Y.id],$)}}}var a$=/(\w+)(\])?(\[|\.)?/g;function UU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function Uq(J,Q,$){let K=J.name,Z=K.length;a$.lastIndex=0;while(!0){let U=a$.exec(K),Y=a$.lastIndex,N=U[1],q=U[2]==="]",X=U[3];if(q)N=N|0;if(X===void 0||X==="["&&Y+2===Z){UU($,X===void 0?new zU(N,J,Q):new _U(N,J,Q));break}else{let W=$.map[N];if(W===void 0)W=new IU(N),UU($,W);$=W}}}class h7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let Z=J.getActiveUniform(Q,K),U=J.getUniformLocation(Q,Z.name);Uq(Z,U,this)}}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,U=Q.length;Z!==U;++Z){let Y=Q[Z],N=$[Y.id];if(N.needsUpdate!==!1)Y.setValue(J,N.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let U=J[K];if(U.id in Q)$.push(U)}return $}}function YU(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var Yq=37297,Nq=0;function Xq(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let Y=Z;Y<U;Y++){let N=Y+1;K.push(`${N===Q?">":" "} ${N}: ${$[Y]}`)}return K.join(`
`)}var NU=new o0;function qq(J){Z8._getMatrix(NU,Z8.workingColorSpace,J);let Q=`mat3( ${NU.elements.map(($)=>$.toFixed(4))} )`;switch(Z8.getTransfer(J)){case D$:return[Q,"LinearTransferOETF"];case F8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function XU(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),Z=J.getShaderInfoLog(Q).trim();if(K&&Z==="")return"";let U=/ERROR: 0:(\d+)/.exec(Z);if(U){let Y=parseInt(U[1]);return $.toUpperCase()+`

`+Z+`

`+Xq(J.getShaderSource(Q),Y)}else return Z}function Eq(J,Q){let $=qq(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function Wq(J,Q){let $;switch(Q){case ZZ:$="Linear";break;case UZ:$="Reinhard";break;case YZ:$="Cineon";break;case MJ:$="ACESFilmic";break;case XZ:$="AgX";break;case qZ:$="Neutral";break;case NZ:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var aJ=new C;function Oq(){Z8.getLuminanceCoefficients(aJ);let J=aJ.x.toFixed(4),Q=aJ.y.toFixed(4),$=aJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Dq(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(x7).join(`
`)}function Hq(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function Fq(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let U=J.getActiveAttrib(Q,Z),Y=U.name,N=1;if(U.type===J.FLOAT_MAT2)N=2;if(U.type===J.FLOAT_MAT3)N=3;if(U.type===J.FLOAT_MAT4)N=4;$[Y]={type:U.type,location:J.getAttribLocation(Q,Y),locationSize:N}}return $}function x7(J){return J!==""}function qU(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function EU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var Rq=/^[ \t]*#include +<([\w\d./]+)>/gm;function r$(J){return J.replace(Rq,Gq)}var Vq=new Map;function Gq(J,Q){let $=t0[Q];if($===void 0){let K=Vq.get(Q);if(K!==void 0)$=t0[K],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,K);else throw new Error("Can not resolve #include <"+Q+">")}return r$($)}var Mq=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function WU(J){return J.replace(Mq,kq)}function kq(J,Q,$,K){let Z="";for(let U=parseInt(Q);U<parseInt($);U++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return Z}function OU(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function zq(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===SQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===WJ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===H9)Q="SHADOWMAP_TYPE_VSM";return Q}function _q(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case m6:case Z6:Q="ENVMAP_TYPE_CUBE";break;case I7:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function Iq(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case Z6:Q="ENVMAP_MODE_REFRACTION";break}return Q}function Bq(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case QZ:Q="ENVMAP_BLENDING_MULTIPLY";break;case $Z:Q="ENVMAP_BLENDING_MIX";break;case KZ:Q="ENVMAP_BLENDING_ADD";break}return Q}function Lq(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,K=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:K,maxMip:$}}function Cq(J,Q,$,K){let Z=J.getContext(),U=$.defines,Y=$.vertexShader,N=$.fragmentShader,q=zq($),X=_q($),E=Iq($),W=Bq($),O=Lq($),D=Dq($),R=Hq(U),V=Z.createProgram(),F,H,_=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R].filter(x7).join(`
`),F.length>0)F+=`
`;if(H=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R].filter(x7).join(`
`),H.length>0)H+=`
`}else F=[OU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+E:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+q:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(x7).join(`
`),H=[OU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+X:"",$.envMap?"#define "+E:"",$.envMap?"#define "+W:"",O?"#define CUBEUV_TEXEL_WIDTH "+O.texelWidth:"",O?"#define CUBEUV_TEXEL_HEIGHT "+O.texelHeight:"",O?"#define CUBEUV_MAX_MIP "+O.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+q:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==P9?"#define TONE_MAPPING":"",$.toneMapping!==P9?t0.tonemapping_pars_fragment:"",$.toneMapping!==P9?Wq("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",t0.colorspace_pars_fragment,Eq("linearToOutputTexel",$.outputColorSpace),Oq(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(x7).join(`
`);if(Y=r$(Y),Y=qU(Y,$),Y=EU(Y,$),N=r$(N),N=qU(N,$),N=EU(N,$),Y=WU(Y),N=WU(N),$.isRawShaderMaterial!==!0)_=`#version 300 es
`,F=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,H=["#define varying in",$.glslVersion===F$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===F$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+H;let G=_+F+Y,L=_+H+N,j=YU(Z,Z.VERTEX_SHADER,G),I=YU(Z,Z.FRAGMENT_SHADER,L);if(Z.attachShader(V,j),Z.attachShader(V,I),$.index0AttributeName!==void 0)Z.bindAttribLocation(V,0,$.index0AttributeName);else if($.morphTargets===!0)Z.bindAttribLocation(V,0,"position");Z.linkProgram(V);function P(A){if(J.debug.checkShaderErrors){let v=Z.getProgramInfoLog(V).trim(),f=Z.getShaderInfoLog(j).trim(),m=Z.getShaderInfoLog(I).trim(),i=!0,d=!0;if(Z.getProgramParameter(V,Z.LINK_STATUS)===!1)if(i=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,V,j,I);else{let t=XU(Z,j,"vertex"),l=XU(Z,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(V,Z.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+v+`
`+t+`
`+l)}else if(v!=="")console.warn("THREE.WebGLProgram: Program Info Log:",v);else if(f===""||m==="")d=!1;if(d)A.diagnostics={runnable:i,programLog:v,vertexShader:{log:f,prefix:F},fragmentShader:{log:m,prefix:H}}}Z.deleteShader(j),Z.deleteShader(I),y=new h7(Z,V),k=Fq(Z,V)}let y;this.getUniforms=function(){if(y===void 0)P(this);return y};let k;this.getAttributes=function(){if(k===void 0)P(this);return k};let M=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=Z.getProgramParameter(V,Yq);return M},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=Nq++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=j,this.fragmentShader=I,this}var wq=0;class BU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,K=this._getShaderStage(Q),Z=this._getShaderStage($),U=this._getShaderCacheForMaterial(J);if(U.has(K)===!1)U.add(K),K.usedTimes++;if(U.has(Z)===!1)U.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new LU(J),Q.set(J,$);return $}}class LU{constructor(J){this.id=wq++,this.code=J,this.usedTimes=0}}function Pq(J,Q,$,K,Z,U,Y){let N=new SJ,q=new BU,X=new Set,E=[],W=Z.logarithmicDepthBuffer,O=Z.vertexTextures,D=Z.precision,R={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function V(k){if(X.add(k),k===0)return"uv";return`uv${k}`}function F(k,M,A,v,f){let m=v.fog,i=f.geometry,d=k.isMeshStandardMaterial?v.environment:null,t=(k.isMeshStandardMaterial?$:Q).get(k.envMap||d),l=!!t&&t.mapping===I7?t.image.height:null,e=R[k.type];if(k.precision!==null){if(D=Z.getMaxPrecision(k.precision),D!==k.precision)console.warn("THREE.WebGLProgram.getParameters:",k.precision,"not supported, using",D,"instead.")}let q0=i.morphAttributes.position||i.morphAttributes.normal||i.morphAttributes.color,G0=q0!==void 0?q0.length:0,S0=0;if(i.morphAttributes.position!==void 0)S0=1;if(i.morphAttributes.normal!==void 0)S0=2;if(i.morphAttributes.color!==void 0)S0=3;let s,Y0,M0,F0;if(e){let l0=G9[e];s=l0.vertexShader,Y0=l0.fragmentShader}else s=k.vertexShader,Y0=k.fragmentShader,q.update(k),M0=q.getVertexShaderID(k),F0=q.getFragmentShaderID(k);let N0=J.getRenderTarget(),D0=J.state.buffers.depth.getReversed(),b0=f.isInstancedMesh===!0,v0=f.isBatchedMesh===!0,r=!!k.map,X0=!!k.matcap,w=!!t,z0=!!k.aoMap,Q0=!!k.lightMap,u=!!k.bumpMap,p=!!k.normalMap,I0=!!k.displacementMap,$0=!!k.emissiveMap,k0=!!k.metalnessMap,S=!!k.roughnessMap,z=k.anisotropy>0,g=k.clearcoat>0,Z0=k.dispersion>0,U0=k.iridescence>0,a=k.sheen>0,f0=k.transmission>0,_0=z&&!!k.anisotropyMap,P0=g&&!!k.clearcoatMap,d0=g&&!!k.clearcoatNormalMap,R0=g&&!!k.clearcoatRoughnessMap,A0=U0&&!!k.iridescenceMap,i0=U0&&!!k.iridescenceThicknessMap,h0=a&&!!k.sheenColorMap,j0=a&&!!k.sheenRoughnessMap,c0=!!k.specularMap,n0=!!k.specularColorMap,R8=!!k.specularIntensityMap,b=f0&&!!k.transmissionMap,O0=f0&&!!k.thicknessMap,J0=!!k.gradientMap,K0=!!k.alphaMap,w0=k.alphaTest>0,B0=!!k.alphaHash,s0=!!k.extensions,q8=P9;if(k.toneMapped){if(N0===null||N0.isXRRenderTarget===!0)q8=J.toneMapping}let G8={shaderID:e,shaderType:k.type,shaderName:k.name,vertexShader:s,fragmentShader:Y0,defines:k.defines,customVertexShaderID:M0,customFragmentShaderID:F0,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:D,batching:v0,batchingColor:v0&&f._colorsTexture!==null,instancing:b0,instancingColor:b0&&f.instanceColor!==null,instancingMorph:b0&&f.morphTexture!==null,supportsVertexTextures:O,outputColorSpace:N0===null?J.outputColorSpace:N0.isXRRenderTarget===!0?N0.texture.colorSpace:T7,alphaToCoverage:!!k.alphaToCoverage,map:r,matcap:X0,envMap:w,envMapMode:w&&t.mapping,envMapCubeUVHeight:l,aoMap:z0,lightMap:Q0,bumpMap:u,normalMap:p,displacementMap:O&&I0,emissiveMap:$0,normalMapObjectSpace:p&&k.normalMapType===BZ,normalMapTangentSpace:p&&k.normalMapType===IZ,metalnessMap:k0,roughnessMap:S,anisotropy:z,anisotropyMap:_0,clearcoat:g,clearcoatMap:P0,clearcoatNormalMap:d0,clearcoatRoughnessMap:R0,dispersion:Z0,iridescence:U0,iridescenceMap:A0,iridescenceThicknessMap:i0,sheen:a,sheenColorMap:h0,sheenRoughnessMap:j0,specularMap:c0,specularColorMap:n0,specularIntensityMap:R8,transmission:f0,transmissionMap:b,thicknessMap:O0,gradientMap:J0,opaque:k.transparent===!1&&k.blending===z7&&k.alphaToCoverage===!1,alphaMap:K0,alphaTest:w0,alphaHash:B0,combine:k.combine,mapUv:r&&V(k.map.channel),aoMapUv:z0&&V(k.aoMap.channel),lightMapUv:Q0&&V(k.lightMap.channel),bumpMapUv:u&&V(k.bumpMap.channel),normalMapUv:p&&V(k.normalMap.channel),displacementMapUv:I0&&V(k.displacementMap.channel),emissiveMapUv:$0&&V(k.emissiveMap.channel),metalnessMapUv:k0&&V(k.metalnessMap.channel),roughnessMapUv:S&&V(k.roughnessMap.channel),anisotropyMapUv:_0&&V(k.anisotropyMap.channel),clearcoatMapUv:P0&&V(k.clearcoatMap.channel),clearcoatNormalMapUv:d0&&V(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R0&&V(k.clearcoatRoughnessMap.channel),iridescenceMapUv:A0&&V(k.iridescenceMap.channel),iridescenceThicknessMapUv:i0&&V(k.iridescenceThicknessMap.channel),sheenColorMapUv:h0&&V(k.sheenColorMap.channel),sheenRoughnessMapUv:j0&&V(k.sheenRoughnessMap.channel),specularMapUv:c0&&V(k.specularMap.channel),specularColorMapUv:n0&&V(k.specularColorMap.channel),specularIntensityMapUv:R8&&V(k.specularIntensityMap.channel),transmissionMapUv:b&&V(k.transmissionMap.channel),thicknessMapUv:O0&&V(k.thicknessMap.channel),alphaMapUv:K0&&V(k.alphaMap.channel),vertexTangents:!!i.attributes.tangent&&(p||z),vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!i.attributes.color&&i.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!i.attributes.uv&&(r||K0),fog:!!m,useFog:k.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:k.flatShading===!0,sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:W,reverseDepthBuffer:D0,skinning:f.isSkinnedMesh===!0,morphTargets:i.morphAttributes.position!==void 0,morphNormals:i.morphAttributes.normal!==void 0,morphColors:i.morphAttributes.color!==void 0,morphTargetsCount:G0,morphTextureStride:S0,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:k.dithering,shadowMapEnabled:J.shadowMap.enabled&&A.length>0,shadowMapType:J.shadowMap.type,toneMapping:q8,decodeVideoTexture:r&&k.map.isVideoTexture===!0&&Z8.getTransfer(k.map.colorSpace)===F8,decodeVideoTextureEmissive:$0&&k.emissiveMap.isVideoTexture===!0&&Z8.getTransfer(k.emissiveMap.colorSpace)===F8,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===g8,flipSided:k.side===l8,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:s0&&k.extensions.clipCullDistance===!0&&K.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(s0&&k.extensions.multiDraw===!0||v0)&&K.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:K.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return G8.vertexUv1s=X.has(1),G8.vertexUv2s=X.has(2),G8.vertexUv3s=X.has(3),X.clear(),G8}function H(k){let M=[];if(k.shaderID)M.push(k.shaderID);else M.push(k.customVertexShaderID),M.push(k.customFragmentShaderID);if(k.defines!==void 0)for(let A in k.defines)M.push(A),M.push(k.defines[A]);if(k.isRawShaderMaterial===!1)_(M,k),G(M,k),M.push(J.outputColorSpace);return M.push(k.customProgramCacheKey),M.join()}function _(k,M){k.push(M.precision),k.push(M.outputColorSpace),k.push(M.envMapMode),k.push(M.envMapCubeUVHeight),k.push(M.mapUv),k.push(M.alphaMapUv),k.push(M.lightMapUv),k.push(M.aoMapUv),k.push(M.bumpMapUv),k.push(M.normalMapUv),k.push(M.displacementMapUv),k.push(M.emissiveMapUv),k.push(M.metalnessMapUv),k.push(M.roughnessMapUv),k.push(M.anisotropyMapUv),k.push(M.clearcoatMapUv),k.push(M.clearcoatNormalMapUv),k.push(M.clearcoatRoughnessMapUv),k.push(M.iridescenceMapUv),k.push(M.iridescenceThicknessMapUv),k.push(M.sheenColorMapUv),k.push(M.sheenRoughnessMapUv),k.push(M.specularMapUv),k.push(M.specularColorMapUv),k.push(M.specularIntensityMapUv),k.push(M.transmissionMapUv),k.push(M.thicknessMapUv),k.push(M.combine),k.push(M.fogExp2),k.push(M.sizeAttenuation),k.push(M.morphTargetsCount),k.push(M.morphAttributeCount),k.push(M.numDirLights),k.push(M.numPointLights),k.push(M.numSpotLights),k.push(M.numSpotLightMaps),k.push(M.numHemiLights),k.push(M.numRectAreaLights),k.push(M.numDirLightShadows),k.push(M.numPointLightShadows),k.push(M.numSpotLightShadows),k.push(M.numSpotLightShadowsWithMaps),k.push(M.numLightProbes),k.push(M.shadowMapType),k.push(M.toneMapping),k.push(M.numClippingPlanes),k.push(M.numClipIntersection),k.push(M.depthPacking)}function G(k,M){if(N.disableAll(),M.supportsVertexTextures)N.enable(0);if(M.instancing)N.enable(1);if(M.instancingColor)N.enable(2);if(M.instancingMorph)N.enable(3);if(M.matcap)N.enable(4);if(M.envMap)N.enable(5);if(M.normalMapObjectSpace)N.enable(6);if(M.normalMapTangentSpace)N.enable(7);if(M.clearcoat)N.enable(8);if(M.iridescence)N.enable(9);if(M.alphaTest)N.enable(10);if(M.vertexColors)N.enable(11);if(M.vertexAlphas)N.enable(12);if(M.vertexUv1s)N.enable(13);if(M.vertexUv2s)N.enable(14);if(M.vertexUv3s)N.enable(15);if(M.vertexTangents)N.enable(16);if(M.anisotropy)N.enable(17);if(M.alphaHash)N.enable(18);if(M.batching)N.enable(19);if(M.dispersion)N.enable(20);if(M.batchingColor)N.enable(21);if(k.push(N.mask),N.disableAll(),M.fog)N.enable(0);if(M.useFog)N.enable(1);if(M.flatShading)N.enable(2);if(M.logarithmicDepthBuffer)N.enable(3);if(M.reverseDepthBuffer)N.enable(4);if(M.skinning)N.enable(5);if(M.morphTargets)N.enable(6);if(M.morphNormals)N.enable(7);if(M.morphColors)N.enable(8);if(M.premultipliedAlpha)N.enable(9);if(M.shadowMapEnabled)N.enable(10);if(M.doubleSided)N.enable(11);if(M.flipSided)N.enable(12);if(M.useDepthPacking)N.enable(13);if(M.dithering)N.enable(14);if(M.transmission)N.enable(15);if(M.sheen)N.enable(16);if(M.opaque)N.enable(17);if(M.pointsUvs)N.enable(18);if(M.decodeVideoTexture)N.enable(19);if(M.decodeVideoTextureEmissive)N.enable(20);if(M.alphaToCoverage)N.enable(21);k.push(N.mask)}function L(k){let M=R[k.type],A;if(M){let v=G9[M];A=hZ.clone(v.uniforms)}else A=k.uniforms;return A}function j(k,M){let A;for(let v=0,f=E.length;v<f;v++){let m=E[v];if(m.cacheKey===M){A=m,++A.usedTimes;break}}if(A===void 0)A=new Cq(J,M,k,U),E.push(A);return A}function I(k){if(--k.usedTimes===0){let M=E.indexOf(k);E[M]=E[E.length-1],E.pop(),k.destroy()}}function P(k){q.remove(k)}function y(){q.dispose()}return{getParameters:F,getProgramCacheKey:H,getUniforms:L,acquireProgram:j,releaseProgram:I,releaseShaderCache:P,programs:E,dispose:y}}function Aq(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let N=J.get(Y);if(N===void 0)N={},J.set(Y,N);return N}function K(Y){J.delete(Y)}function Z(Y,N,q){J.get(Y)[N]=q}function U(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:U}}function Tq(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function DU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function HU(){let J=[],Q=0,$=[],K=[],Z=[];function U(){Q=0,$.length=0,K.length=0,Z.length=0}function Y(W,O,D,R,V,F){let H=J[Q];if(H===void 0)H={id:W.id,object:W,geometry:O,material:D,groupOrder:R,renderOrder:W.renderOrder,z:V,group:F},J[Q]=H;else H.id=W.id,H.object=W,H.geometry=O,H.material=D,H.groupOrder=R,H.renderOrder=W.renderOrder,H.z=V,H.group=F;return Q++,H}function N(W,O,D,R,V,F){let H=Y(W,O,D,R,V,F);if(D.transmission>0)K.push(H);else if(D.transparent===!0)Z.push(H);else $.push(H)}function q(W,O,D,R,V,F){let H=Y(W,O,D,R,V,F);if(D.transmission>0)K.unshift(H);else if(D.transparent===!0)Z.unshift(H);else $.unshift(H)}function X(W,O){if($.length>1)$.sort(W||Tq);if(K.length>1)K.sort(O||DU);if(Z.length>1)Z.sort(O||DU)}function E(){for(let W=Q,O=J.length;W<O;W++){let D=J[W];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:U,push:N,unshift:q,finish:E,sort:X}}function Sq(){let J=new WeakMap;function Q(K,Z){let U=J.get(K),Y;if(U===void 0)Y=new HU,J.set(K,[Y]);else if(Z>=U.length)Y=new HU,U.push(Y);else Y=U[Z];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function jq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new C,color:new J8};break;case"SpotLight":$={position:new C,direction:new C,color:new J8,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new C,color:new J8,distance:0,decay:0};break;case"HemisphereLight":$={direction:new C,skyColor:new J8,groundColor:new J8};break;case"RectAreaLight":$={color:new J8,position:new C,halfWidth:new C,halfHeight:new C};break}return J[Q.id]=$,$}}}function yq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var vq=0;function fq(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function bq(J){let Q=new jq,$=yq(),K={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let X=0;X<9;X++)K.probe.push(new C);let Z=new C,U=new D8,Y=new D8;function N(X){let E=0,W=0,O=0;for(let k=0;k<9;k++)K.probe[k].set(0,0,0);let D=0,R=0,V=0,F=0,H=0,_=0,G=0,L=0,j=0,I=0,P=0;X.sort(fq);for(let k=0,M=X.length;k<M;k++){let A=X[k],v=A.color,f=A.intensity,m=A.distance,i=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)E+=v.r*f,W+=v.g*f,O+=v.b*f;else if(A.isLightProbe){for(let d=0;d<9;d++)K.probe[d].addScaledVector(A.sh.coefficients[d],f);P++}else if(A.isDirectionalLight){let d=Q.get(A);if(d.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let t=A.shadow,l=$.get(A);l.shadowIntensity=t.intensity,l.shadowBias=t.bias,l.shadowNormalBias=t.normalBias,l.shadowRadius=t.radius,l.shadowMapSize=t.mapSize,K.directionalShadow[D]=l,K.directionalShadowMap[D]=i,K.directionalShadowMatrix[D]=A.shadow.matrix,_++}K.directional[D]=d,D++}else if(A.isSpotLight){let d=Q.get(A);d.position.setFromMatrixPosition(A.matrixWorld),d.color.copy(v).multiplyScalar(f),d.distance=m,d.coneCos=Math.cos(A.angle),d.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),d.decay=A.decay,K.spot[V]=d;let t=A.shadow;if(A.map){if(K.spotLightMap[j]=A.map,j++,t.updateMatrices(A),A.castShadow)I++}if(K.spotLightMatrix[V]=t.matrix,A.castShadow){let l=$.get(A);l.shadowIntensity=t.intensity,l.shadowBias=t.bias,l.shadowNormalBias=t.normalBias,l.shadowRadius=t.radius,l.shadowMapSize=t.mapSize,K.spotShadow[V]=l,K.spotShadowMap[V]=i,L++}V++}else if(A.isRectAreaLight){let d=Q.get(A);d.color.copy(v).multiplyScalar(f),d.halfWidth.set(A.width*0.5,0,0),d.halfHeight.set(0,A.height*0.5,0),K.rectArea[F]=d,F++}else if(A.isPointLight){let d=Q.get(A);if(d.color.copy(A.color).multiplyScalar(A.intensity),d.distance=A.distance,d.decay=A.decay,A.castShadow){let t=A.shadow,l=$.get(A);l.shadowIntensity=t.intensity,l.shadowBias=t.bias,l.shadowNormalBias=t.normalBias,l.shadowRadius=t.radius,l.shadowMapSize=t.mapSize,l.shadowCameraNear=t.camera.near,l.shadowCameraFar=t.camera.far,K.pointShadow[R]=l,K.pointShadowMap[R]=i,K.pointShadowMatrix[R]=A.shadow.matrix,G++}K.point[R]=d,R++}else if(A.isHemisphereLight){let d=Q.get(A);d.skyColor.copy(A.color).multiplyScalar(f),d.groundColor.copy(A.groundColor).multiplyScalar(f),K.hemi[H]=d,H++}}if(F>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=C0.LTC_FLOAT_1,K.rectAreaLTC2=C0.LTC_FLOAT_2;else K.rectAreaLTC1=C0.LTC_HALF_1,K.rectAreaLTC2=C0.LTC_HALF_2;K.ambient[0]=E,K.ambient[1]=W,K.ambient[2]=O;let y=K.hash;if(y.directionalLength!==D||y.pointLength!==R||y.spotLength!==V||y.rectAreaLength!==F||y.hemiLength!==H||y.numDirectionalShadows!==_||y.numPointShadows!==G||y.numSpotShadows!==L||y.numSpotMaps!==j||y.numLightProbes!==P)K.directional.length=D,K.spot.length=V,K.rectArea.length=F,K.point.length=R,K.hemi.length=H,K.directionalShadow.length=_,K.directionalShadowMap.length=_,K.pointShadow.length=G,K.pointShadowMap.length=G,K.spotShadow.length=L,K.spotShadowMap.length=L,K.directionalShadowMatrix.length=_,K.pointShadowMatrix.length=G,K.spotLightMatrix.length=L+j-I,K.spotLightMap.length=j,K.numSpotLightShadowsWithMaps=I,K.numLightProbes=P,y.directionalLength=D,y.pointLength=R,y.spotLength=V,y.rectAreaLength=F,y.hemiLength=H,y.numDirectionalShadows=_,y.numPointShadows=G,y.numSpotShadows=L,y.numSpotMaps=j,y.numLightProbes=P,K.version=vq++}function q(X,E){let W=0,O=0,D=0,R=0,V=0,F=E.matrixWorldInverse;for(let H=0,_=X.length;H<_;H++){let G=X[H];if(G.isDirectionalLight){let L=K.directional[W];L.direction.setFromMatrixPosition(G.matrixWorld),Z.setFromMatrixPosition(G.target.matrixWorld),L.direction.sub(Z),L.direction.transformDirection(F),W++}else if(G.isSpotLight){let L=K.spot[D];L.position.setFromMatrixPosition(G.matrixWorld),L.position.applyMatrix4(F),L.direction.setFromMatrixPosition(G.matrixWorld),Z.setFromMatrixPosition(G.target.matrixWorld),L.direction.sub(Z),L.direction.transformDirection(F),D++}else if(G.isRectAreaLight){let L=K.rectArea[R];L.position.setFromMatrixPosition(G.matrixWorld),L.position.applyMatrix4(F),Y.identity(),U.copy(G.matrixWorld),U.premultiply(F),Y.extractRotation(U),L.halfWidth.set(G.width*0.5,0,0),L.halfHeight.set(0,G.height*0.5,0),L.halfWidth.applyMatrix4(Y),L.halfHeight.applyMatrix4(Y),R++}else if(G.isPointLight){let L=K.point[O];L.position.setFromMatrixPosition(G.matrixWorld),L.position.applyMatrix4(F),O++}else if(G.isHemisphereLight){let L=K.hemi[V];L.direction.setFromMatrixPosition(G.matrixWorld),L.direction.transformDirection(F),V++}}}return{setup:N,setupView:q,state:K}}function FU(J){let Q=new bq(J),$=[],K=[];function Z(E){X.camera=E,$.length=0,K.length=0}function U(E){$.push(E)}function Y(E){K.push(E)}function N(){Q.setup($)}function q(E){Q.setupView($,E)}let X={lightsArray:$,shadowsArray:K,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:Z,state:X,setupLights:N,setupLightsView:q,pushLight:U,pushShadow:Y}}function xq(J){let Q=new WeakMap;function $(Z,U=0){let Y=Q.get(Z),N;if(Y===void 0)N=new FU(J),Q.set(Z,[N]);else if(U>=Y.length)N=new FU(J),Y.push(N);else N=Y[U];return N}function K(){Q=new WeakMap}return{get:$,dispose:K}}var hq=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gq=`uniform sampler2D shadow_pass;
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
}`;function pq(J,Q,$){let K=new v7,Z=new H0,U=new H0,Y=new Y8,N=new T$({depthPacking:_Z}),q=new S$,X={},E=$.maxTextureSize,W={[g6]:l8,[l8]:g6,[g8]:g8},O=new R9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H0},radius:{value:4}},vertexShader:hq,fragmentShader:gq}),D=O.clone();D.defines.HORIZONTAL_PASS=1;let R=new I8;R.setAttribute("position",new i8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let V=new T(R,O),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=SQ;let H=this.type;this.render=function(I,P,y){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(I.length===0)return;let k=J.getRenderTarget(),M=J.getActiveCubeFace(),A=J.getActiveMipmapLevel(),v=J.state;v.setBlending(d9),v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let f=H!==H9&&this.type===H9,m=H===H9&&this.type!==H9;for(let i=0,d=I.length;i<d;i++){let t=I[i],l=t.shadow;if(l===void 0){console.warn("THREE.WebGLShadowMap:",t,"has no shadow.");continue}if(l.autoUpdate===!1&&l.needsUpdate===!1)continue;Z.copy(l.mapSize);let e=l.getFrameExtents();if(Z.multiply(e),U.copy(l.mapSize),Z.x>E||Z.y>E){if(Z.x>E)U.x=Math.floor(E/e.x),Z.x=U.x*e.x,l.mapSize.x=U.x;if(Z.y>E)U.y=Math.floor(E/e.y),Z.y=U.y*e.y,l.mapSize.y=U.y}if(l.map===null||f===!0||m===!0){let G0=this.type!==H9?{minFilter:d6,magFilter:d6}:{};if(l.map!==null)l.map.dispose();l.map=new T9(Z.x,Z.y,G0),l.map.texture.name=t.name+".shadowMap",l.camera.updateProjectionMatrix()}J.setRenderTarget(l.map),J.clear();let q0=l.getViewportCount();for(let G0=0;G0<q0;G0++){let S0=l.getViewport(G0);Y.set(U.x*S0.x,U.y*S0.y,U.x*S0.z,U.y*S0.w),v.viewport(Y),l.updateMatrices(t,G0),K=l.getFrustum(),L(P,y,l.camera,t,this.type)}if(l.isPointLightShadow!==!0&&this.type===H9)_(l,y);l.needsUpdate=!1}H=this.type,F.needsUpdate=!1,J.setRenderTarget(k,M,A)};function _(I,P){let y=Q.update(V);if(O.defines.VSM_SAMPLES!==I.blurSamples)O.defines.VSM_SAMPLES=I.blurSamples,D.defines.VSM_SAMPLES=I.blurSamples,O.needsUpdate=!0,D.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new T9(Z.x,Z.y);O.uniforms.shadow_pass.value=I.map.texture,O.uniforms.resolution.value=I.mapSize,O.uniforms.radius.value=I.radius,J.setRenderTarget(I.mapPass),J.clear(),J.renderBufferDirect(P,null,y,O,V,null),D.uniforms.shadow_pass.value=I.mapPass.texture,D.uniforms.resolution.value=I.mapSize,D.uniforms.radius.value=I.radius,J.setRenderTarget(I.map),J.clear(),J.renderBufferDirect(P,null,y,D,V,null)}function G(I,P,y,k){let M=null,A=y.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(A!==void 0)M=A;else if(M=y.isPointLight===!0?q:N,J.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let v=M.uuid,f=P.uuid,m=X[v];if(m===void 0)m={},X[v]=m;let i=m[f];if(i===void 0)i=M.clone(),m[f]=i,P.addEventListener("dispose",j);M=i}if(M.visible=P.visible,M.wireframe=P.wireframe,k===H9)M.side=P.shadowSide!==null?P.shadowSide:P.side;else M.side=P.shadowSide!==null?P.shadowSide:W[P.side];if(M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let v=J.properties.get(M);v.light=y}return M}function L(I,P,y,k,M){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&M===H9)&&(!I.frustumCulled||K.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,I.matrixWorld);let f=Q.update(I),m=I.material;if(Array.isArray(m)){let i=f.groups;for(let d=0,t=i.length;d<t;d++){let l=i[d],e=m[l.materialIndex];if(e&&e.visible){let q0=G(I,e,k,M);I.onBeforeShadow(J,I,P,y,f,q0,l),J.renderBufferDirect(y,null,f,q0,I,l),I.onAfterShadow(J,I,P,y,f,q0,l)}}}else if(m.visible){let i=G(I,m,k,M);I.onBeforeShadow(J,I,P,y,f,i,null),J.renderBufferDirect(y,null,f,i,I,null),I.onAfterShadow(J,I,P,y,f,i,null)}}}let v=I.children;for(let f=0,m=v.length;f<m;f++)L(v[f],P,y,k,M)}function j(I){I.target.removeEventListener("dispose",j);for(let y in X){let k=X[y],M=I.target.uuid;if(M in k)k[M].dispose(),delete k[M]}}}var mq={[OJ]:DJ,[HJ]:VJ,[FJ]:GJ,[_7]:RJ,[DJ]:OJ,[VJ]:HJ,[GJ]:FJ,[RJ]:_7};function dq(J,Q){function $(){let b=!1,O0=new Y8,J0=null,K0=new Y8(0,0,0,0);return{setMask:function(w0){if(J0!==w0&&!b)J.colorMask(w0,w0,w0,w0),J0=w0},setLocked:function(w0){b=w0},setClear:function(w0,B0,s0,q8,G8){if(G8===!0)w0*=q8,B0*=q8,s0*=q8;if(O0.set(w0,B0,s0,q8),K0.equals(O0)===!1)J.clearColor(w0,B0,s0,q8),K0.copy(O0)},reset:function(){b=!1,J0=null,K0.set(-1,0,0,0)}}}function K(){let b=!1,O0=!1,J0=null,K0=null,w0=null;return{setReversed:function(B0){if(O0!==B0){let s0=Q.get("EXT_clip_control");if(O0)s0.clipControlEXT(s0.LOWER_LEFT_EXT,s0.ZERO_TO_ONE_EXT);else s0.clipControlEXT(s0.LOWER_LEFT_EXT,s0.NEGATIVE_ONE_TO_ONE_EXT);let q8=w0;w0=null,this.setClear(q8)}O0=B0},getReversed:function(){return O0},setTest:function(B0){if(B0)N0(J.DEPTH_TEST);else D0(J.DEPTH_TEST)},setMask:function(B0){if(J0!==B0&&!b)J.depthMask(B0),J0=B0},setFunc:function(B0){if(O0)B0=mq[B0];if(K0!==B0){switch(B0){case OJ:J.depthFunc(J.NEVER);break;case DJ:J.depthFunc(J.ALWAYS);break;case HJ:J.depthFunc(J.LESS);break;case _7:J.depthFunc(J.LEQUAL);break;case FJ:J.depthFunc(J.EQUAL);break;case RJ:J.depthFunc(J.GEQUAL);break;case VJ:J.depthFunc(J.GREATER);break;case GJ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}K0=B0}},setLocked:function(B0){b=B0},setClear:function(B0){if(w0!==B0){if(O0)B0=1-B0;J.clearDepth(B0),w0=B0}},reset:function(){b=!1,J0=null,K0=null,w0=null,O0=!1}}}function Z(){let b=!1,O0=null,J0=null,K0=null,w0=null,B0=null,s0=null,q8=null,G8=null;return{setTest:function(l0){if(!b)if(l0)N0(J.STENCIL_TEST);else D0(J.STENCIL_TEST)},setMask:function(l0){if(O0!==l0&&!b)J.stencilMask(l0),O0=l0},setFunc:function(l0,j8,c8){if(J0!==l0||K0!==j8||w0!==c8)J.stencilFunc(l0,j8,c8),J0=l0,K0=j8,w0=c8},setOp:function(l0,j8,c8){if(B0!==l0||s0!==j8||q8!==c8)J.stencilOp(l0,j8,c8),B0=l0,s0=j8,q8=c8},setLocked:function(l0){b=l0},setClear:function(l0){if(G8!==l0)J.clearStencil(l0),G8=l0},reset:function(){b=!1,O0=null,J0=null,K0=null,w0=null,B0=null,s0=null,q8=null,G8=null}}}let U=new $,Y=new K,N=new Z,q=new WeakMap,X=new WeakMap,E={},W={},O=new WeakMap,D=[],R=null,V=!1,F=null,H=null,_=null,G=null,L=null,j=null,I=null,P=new J8(0,0,0),y=0,k=!1,M=null,A=null,v=null,f=null,m=null,i=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,t=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)t=parseFloat(/^WebGL (\d)/.exec(l)[1]),d=t>=1;else if(l.indexOf("OpenGL ES")!==-1)t=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),d=t>=2;let e=null,q0={},G0=J.getParameter(J.SCISSOR_BOX),S0=J.getParameter(J.VIEWPORT),s=new Y8().fromArray(G0),Y0=new Y8().fromArray(S0);function M0(b,O0,J0,K0){let w0=new Uint8Array(4),B0=J.createTexture();J.bindTexture(b,B0),J.texParameteri(b,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(b,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let s0=0;s0<J0;s0++)if(b===J.TEXTURE_3D||b===J.TEXTURE_2D_ARRAY)J.texImage3D(O0,0,J.RGBA,1,1,K0,0,J.RGBA,J.UNSIGNED_BYTE,w0);else J.texImage2D(O0+s0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,w0);return B0}let F0={};F0[J.TEXTURE_2D]=M0(J.TEXTURE_2D,J.TEXTURE_2D,1),F0[J.TEXTURE_CUBE_MAP]=M0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),F0[J.TEXTURE_2D_ARRAY]=M0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),F0[J.TEXTURE_3D]=M0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),Y.setClear(1),N.setClear(0),N0(J.DEPTH_TEST),Y.setFunc(_7),u(!1),p(TQ),N0(J.CULL_FACE),z0(d9);function N0(b){if(E[b]!==!0)J.enable(b),E[b]=!0}function D0(b){if(E[b]!==!1)J.disable(b),E[b]=!1}function b0(b,O0){if(W[b]!==O0){if(J.bindFramebuffer(b,O0),W[b]=O0,b===J.DRAW_FRAMEBUFFER)W[J.FRAMEBUFFER]=O0;if(b===J.FRAMEBUFFER)W[J.DRAW_FRAMEBUFFER]=O0;return!0}return!1}function v0(b,O0){let J0=D,K0=!1;if(b){if(J0=O.get(O0),J0===void 0)J0=[],O.set(O0,J0);let w0=b.textures;if(J0.length!==w0.length||J0[0]!==J.COLOR_ATTACHMENT0){for(let B0=0,s0=w0.length;B0<s0;B0++)J0[B0]=J.COLOR_ATTACHMENT0+B0;J0.length=w0.length,K0=!0}}else if(J0[0]!==J.BACK)J0[0]=J.BACK,K0=!0;if(K0)J.drawBuffers(J0)}function r(b){if(R!==b)return J.useProgram(b),R=b,!0;return!1}let X0={[p6]:J.FUNC_ADD,[bK]:J.FUNC_SUBTRACT,[xK]:J.FUNC_REVERSE_SUBTRACT};X0[hK]=J.MIN,X0[gK]=J.MAX;let w={[pK]:J.ZERO,[mK]:J.ONE,[dK]:J.SRC_COLOR,[lK]:J.SRC_ALPHA,[aK]:J.SRC_ALPHA_SATURATE,[iK]:J.DST_COLOR,[nK]:J.DST_ALPHA,[uK]:J.ONE_MINUS_SRC_COLOR,[cK]:J.ONE_MINUS_SRC_ALPHA,[oK]:J.ONE_MINUS_DST_COLOR,[sK]:J.ONE_MINUS_DST_ALPHA,[rK]:J.CONSTANT_COLOR,[tK]:J.ONE_MINUS_CONSTANT_COLOR,[eK]:J.CONSTANT_ALPHA,[JZ]:J.ONE_MINUS_CONSTANT_ALPHA};function z0(b,O0,J0,K0,w0,B0,s0,q8,G8,l0){if(b===d9){if(V===!0)D0(J.BLEND),V=!1;return}if(V===!1)N0(J.BLEND),V=!0;if(b!==fK){if(b!==F||l0!==k){if(H!==p6||L!==p6)J.blendEquation(J.FUNC_ADD),H=p6,L=p6;if(l0)switch(b){case z7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case jQ:J.blendFunc(J.ONE,J.ONE);break;case yQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case vQ:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case z7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case jQ:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case yQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case vQ:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}_=null,G=null,j=null,I=null,P.set(0,0,0),y=0,F=b,k=l0}return}if(w0=w0||O0,B0=B0||J0,s0=s0||K0,O0!==H||w0!==L)J.blendEquationSeparate(X0[O0],X0[w0]),H=O0,L=w0;if(J0!==_||K0!==G||B0!==j||s0!==I)J.blendFuncSeparate(w[J0],w[K0],w[B0],w[s0]),_=J0,G=K0,j=B0,I=s0;if(q8.equals(P)===!1||G8!==y)J.blendColor(q8.r,q8.g,q8.b,G8),P.copy(q8),y=G8;F=b,k=!1}function Q0(b,O0){b.side===g8?D0(J.CULL_FACE):N0(J.CULL_FACE);let J0=b.side===l8;if(O0)J0=!J0;u(J0),b.blending===z7&&b.transparent===!1?z0(d9):z0(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),Y.setFunc(b.depthFunc),Y.setTest(b.depthTest),Y.setMask(b.depthWrite),U.setMask(b.colorWrite);let K0=b.stencilWrite;if(N.setTest(K0),K0)N.setMask(b.stencilWriteMask),N.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),N.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass);$0(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?N0(J.SAMPLE_ALPHA_TO_COVERAGE):D0(J.SAMPLE_ALPHA_TO_COVERAGE)}function u(b){if(M!==b){if(b)J.frontFace(J.CW);else J.frontFace(J.CCW);M=b}}function p(b){if(b!==yK){if(N0(J.CULL_FACE),b!==A)if(b===TQ)J.cullFace(J.BACK);else if(b===vK)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else D0(J.CULL_FACE);A=b}function I0(b){if(b!==v){if(d)J.lineWidth(b);v=b}}function $0(b,O0,J0){if(b){if(N0(J.POLYGON_OFFSET_FILL),f!==O0||m!==J0)J.polygonOffset(O0,J0),f=O0,m=J0}else D0(J.POLYGON_OFFSET_FILL)}function k0(b){if(b)N0(J.SCISSOR_TEST);else D0(J.SCISSOR_TEST)}function S(b){if(b===void 0)b=J.TEXTURE0+i-1;if(e!==b)J.activeTexture(b),e=b}function z(b,O0,J0){if(J0===void 0)if(e===null)J0=J.TEXTURE0+i-1;else J0=e;let K0=q0[J0];if(K0===void 0)K0={type:void 0,texture:void 0},q0[J0]=K0;if(K0.type!==b||K0.texture!==O0){if(e!==J0)J.activeTexture(J0),e=J0;J.bindTexture(b,O0||F0[b]),K0.type=b,K0.texture=O0}}function g(){let b=q0[e];if(b!==void 0&&b.type!==void 0)J.bindTexture(b.type,null),b.type=void 0,b.texture=void 0}function Z0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function U0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function a(){try{J.texSubImage2D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function f0(){try{J.texSubImage3D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function _0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function P0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function d0(){try{J.texStorage2D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function R0(){try{J.texStorage3D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function A0(){try{J.texImage2D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function i0(){try{J.texImage3D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function h0(b){if(s.equals(b)===!1)J.scissor(b.x,b.y,b.z,b.w),s.copy(b)}function j0(b){if(Y0.equals(b)===!1)J.viewport(b.x,b.y,b.z,b.w),Y0.copy(b)}function c0(b,O0){let J0=X.get(O0);if(J0===void 0)J0=new WeakMap,X.set(O0,J0);let K0=J0.get(b);if(K0===void 0)K0=J.getUniformBlockIndex(O0,b.name),J0.set(b,K0)}function n0(b,O0){let K0=X.get(O0).get(b);if(q.get(O0)!==K0)J.uniformBlockBinding(O0,K0,b.__bindingPointIndex),q.set(O0,K0)}function R8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),E={},e=null,q0={},W={},O=new WeakMap,D=[],R=null,V=!1,F=null,H=null,_=null,G=null,L=null,j=null,I=null,P=new J8(0,0,0),y=0,k=!1,M=null,A=null,v=null,f=null,m=null,s.set(0,0,J.canvas.width,J.canvas.height),Y0.set(0,0,J.canvas.width,J.canvas.height),U.reset(),Y.reset(),N.reset()}return{buffers:{color:U,depth:Y,stencil:N},enable:N0,disable:D0,bindFramebuffer:b0,drawBuffers:v0,useProgram:r,setBlending:z0,setMaterial:Q0,setFlipSided:u,setCullFace:p,setLineWidth:I0,setPolygonOffset:$0,setScissorTest:k0,activeTexture:S,bindTexture:z,unbindTexture:g,compressedTexImage2D:Z0,compressedTexImage3D:U0,texImage2D:A0,texImage3D:i0,updateUBOMapping:c0,uniformBlockBinding:n0,texStorage2D:d0,texStorage3D:R0,texSubImage2D:a,texSubImage3D:f0,compressedTexSubImage2D:_0,compressedTexSubImage3D:P0,scissor:h0,viewport:j0,reset:R8}}function uq(J,Q,$,K,Z,U,Y){let N=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,q=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),X=new H0,E=new WeakMap,W,O=new WeakMap,D=!1;try{D=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function R(S,z){return D?new OffscreenCanvas(S,z):V7("canvas")}function V(S,z,g){let Z0=1,U0=k0(S);if(U0.width>g||U0.height>g)Z0=g/Math.max(U0.width,U0.height);if(Z0<1)if(typeof HTMLImageElement!=="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&S instanceof VideoFrame){let a=Math.floor(Z0*U0.width),f0=Math.floor(Z0*U0.height);if(W===void 0)W=R(a,f0);let _0=z?R(a,f0):W;return _0.width=a,_0.height=f0,_0.getContext("2d").drawImage(S,0,0,a,f0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U0.width+"x"+U0.height+") to ("+a+"x"+f0+")."),_0}else{if("data"in S)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U0.width+"x"+U0.height+").");return S}return S}function F(S){return S.generateMipmaps}function H(S){J.generateMipmap(S)}function _(S){if(S.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(S.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function G(S,z,g,Z0,U0=!1){if(S!==null){if(J[S]!==void 0)return J[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let a=z;if(z===J.RED){if(g===J.FLOAT)a=J.R32F;if(g===J.HALF_FLOAT)a=J.R16F;if(g===J.UNSIGNED_BYTE)a=J.R8}if(z===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)a=J.R8UI;if(g===J.UNSIGNED_SHORT)a=J.R16UI;if(g===J.UNSIGNED_INT)a=J.R32UI;if(g===J.BYTE)a=J.R8I;if(g===J.SHORT)a=J.R16I;if(g===J.INT)a=J.R32I}if(z===J.RG){if(g===J.FLOAT)a=J.RG32F;if(g===J.HALF_FLOAT)a=J.RG16F;if(g===J.UNSIGNED_BYTE)a=J.RG8}if(z===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)a=J.RG8UI;if(g===J.UNSIGNED_SHORT)a=J.RG16UI;if(g===J.UNSIGNED_INT)a=J.RG32UI;if(g===J.BYTE)a=J.RG8I;if(g===J.SHORT)a=J.RG16I;if(g===J.INT)a=J.RG32I}if(z===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)a=J.RGB8UI;if(g===J.UNSIGNED_SHORT)a=J.RGB16UI;if(g===J.UNSIGNED_INT)a=J.RGB32UI;if(g===J.BYTE)a=J.RGB8I;if(g===J.SHORT)a=J.RGB16I;if(g===J.INT)a=J.RGB32I}if(z===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)a=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)a=J.RGBA16UI;if(g===J.UNSIGNED_INT)a=J.RGBA32UI;if(g===J.BYTE)a=J.RGBA8I;if(g===J.SHORT)a=J.RGBA16I;if(g===J.INT)a=J.RGBA32I}if(z===J.RGB){if(g===J.UNSIGNED_INT_5_9_9_9_REV)a=J.RGB9_E5}if(z===J.RGBA){let f0=U0?D$:Z8.getTransfer(Z0);if(g===J.FLOAT)a=J.RGBA32F;if(g===J.HALF_FLOAT)a=J.RGBA16F;if(g===J.UNSIGNED_BYTE)a=f0===F8?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT_4_4_4_4)a=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)a=J.RGB5_A1}if(a===J.R16F||a===J.R32F||a===J.RG16F||a===J.RG32F||a===J.RGBA16F||a===J.RGBA32F)Q.get("EXT_color_buffer_float");return a}function L(S,z){let g;if(S){if(z===null||z===l6||z===c6)g=J.DEPTH24_STENCIL8;else if(z===l9)g=J.DEPTH32F_STENCIL8;else if(z===w7)g=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(z===null||z===l6||z===c6)g=J.DEPTH_COMPONENT24;else if(z===l9)g=J.DEPTH_COMPONENT32F;else if(z===w7)g=J.DEPTH_COMPONENT16;return g}function j(S,z){if(F(S)===!0||S.isFramebufferTexture&&S.minFilter!==d6&&S.minFilter!==U6)return Math.log2(Math.max(z.width,z.height))+1;else if(S.mipmaps!==void 0&&S.mipmaps.length>0)return S.mipmaps.length;else if(S.isCompressedTexture&&Array.isArray(S.image))return z.mipmaps.length;else return 1}function I(S){let z=S.target;if(z.removeEventListener("dispose",I),y(z),z.isVideoTexture)E.delete(z)}function P(S){let z=S.target;z.removeEventListener("dispose",P),M(z)}function y(S){let z=K.get(S);if(z.__webglInit===void 0)return;let g=S.source,Z0=O.get(g);if(Z0){let U0=Z0[z.__cacheKey];if(U0.usedTimes--,U0.usedTimes===0)k(S);if(Object.keys(Z0).length===0)O.delete(g)}K.remove(S)}function k(S){let z=K.get(S);J.deleteTexture(z.__webglTexture);let g=S.source,Z0=O.get(g);delete Z0[z.__cacheKey],Y.memory.textures--}function M(S){let z=K.get(S);if(S.depthTexture)S.depthTexture.dispose(),K.remove(S.depthTexture);if(S.isWebGLCubeRenderTarget)for(let Z0=0;Z0<6;Z0++){if(Array.isArray(z.__webglFramebuffer[Z0]))for(let U0=0;U0<z.__webglFramebuffer[Z0].length;U0++)J.deleteFramebuffer(z.__webglFramebuffer[Z0][U0]);else J.deleteFramebuffer(z.__webglFramebuffer[Z0]);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer[Z0])}else{if(Array.isArray(z.__webglFramebuffer))for(let Z0=0;Z0<z.__webglFramebuffer.length;Z0++)J.deleteFramebuffer(z.__webglFramebuffer[Z0]);else J.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer);if(z.__webglMultisampledFramebuffer)J.deleteFramebuffer(z.__webglMultisampledFramebuffer);if(z.__webglColorRenderbuffer){for(let Z0=0;Z0<z.__webglColorRenderbuffer.length;Z0++)if(z.__webglColorRenderbuffer[Z0])J.deleteRenderbuffer(z.__webglColorRenderbuffer[Z0])}if(z.__webglDepthRenderbuffer)J.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let g=S.textures;for(let Z0=0,U0=g.length;Z0<U0;Z0++){let a=K.get(g[Z0]);if(a.__webglTexture)J.deleteTexture(a.__webglTexture),Y.memory.textures--;K.remove(g[Z0])}K.remove(S)}let A=0;function v(){A=0}function f(){let S=A;if(S>=Z.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+Z.maxTextures);return A+=1,S}function m(S){let z=[];return z.push(S.wrapS),z.push(S.wrapT),z.push(S.wrapR||0),z.push(S.magFilter),z.push(S.minFilter),z.push(S.anisotropy),z.push(S.internalFormat),z.push(S.format),z.push(S.type),z.push(S.generateMipmaps),z.push(S.premultiplyAlpha),z.push(S.flipY),z.push(S.unpackAlignment),z.push(S.colorSpace),z.join()}function i(S,z){let g=K.get(S);if(S.isVideoTexture)I0(S);if(S.isRenderTargetTexture===!1&&S.version>0&&g.__version!==S.version){let Z0=S.image;if(Z0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y0(g,S,z);return}}$.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+z)}function d(S,z){let g=K.get(S);if(S.version>0&&g.__version!==S.version){Y0(g,S,z);return}$.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+z)}function t(S,z){let g=K.get(S);if(S.version>0&&g.__version!==S.version){Y0(g,S,z);return}$.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+z)}function l(S,z){let g=K.get(S);if(S.version>0&&g.__version!==S.version){M0(g,S,z);return}$.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+z)}let e={[B7]:J.REPEAT,[L7]:J.CLAMP_TO_EDGE,[EZ]:J.MIRRORED_REPEAT},q0={[d6]:J.NEAREST,[WZ]:J.NEAREST_MIPMAP_NEAREST,[C7]:J.NEAREST_MIPMAP_LINEAR,[U6]:J.LINEAR,[_J]:J.LINEAR_MIPMAP_NEAREST,[u6]:J.LINEAR_MIPMAP_LINEAR},G0={[LZ]:J.NEVER,[SZ]:J.ALWAYS,[CZ]:J.LESS,[H$]:J.LEQUAL,[wZ]:J.EQUAL,[TZ]:J.GEQUAL,[PZ]:J.GREATER,[AZ]:J.NOTEQUAL};function S0(S,z){if(z.type===l9&&Q.has("OES_texture_float_linear")===!1&&(z.magFilter===U6||z.magFilter===_J||z.magFilter===C7||z.magFilter===u6||z.minFilter===U6||z.minFilter===_J||z.minFilter===C7||z.minFilter===u6))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(S,J.TEXTURE_WRAP_S,e[z.wrapS]),J.texParameteri(S,J.TEXTURE_WRAP_T,e[z.wrapT]),S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texParameteri(S,J.TEXTURE_WRAP_R,e[z.wrapR]);if(J.texParameteri(S,J.TEXTURE_MAG_FILTER,q0[z.magFilter]),J.texParameteri(S,J.TEXTURE_MIN_FILTER,q0[z.minFilter]),z.compareFunction)J.texParameteri(S,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(S,J.TEXTURE_COMPARE_FUNC,G0[z.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===d6)return;if(z.minFilter!==C7&&z.minFilter!==u6)return;if(z.type===l9&&Q.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||K.get(z).__currentAnisotropy){let g=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(S,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,Z.getMaxAnisotropy())),K.get(z).__currentAnisotropy=z.anisotropy}}}function s(S,z){let g=!1;if(S.__webglInit===void 0)S.__webglInit=!0,z.addEventListener("dispose",I);let Z0=z.source,U0=O.get(Z0);if(U0===void 0)U0={},O.set(Z0,U0);let a=m(z);if(a!==S.__cacheKey){if(U0[a]===void 0)U0[a]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,g=!0;U0[a].usedTimes++;let f0=U0[S.__cacheKey];if(f0!==void 0){if(U0[S.__cacheKey].usedTimes--,f0.usedTimes===0)k(z)}S.__cacheKey=a,S.__webglTexture=U0[a].texture}return g}function Y0(S,z,g){let Z0=J.TEXTURE_2D;if(z.isDataArrayTexture||z.isCompressedArrayTexture)Z0=J.TEXTURE_2D_ARRAY;if(z.isData3DTexture)Z0=J.TEXTURE_3D;let U0=s(S,z),a=z.source;$.bindTexture(Z0,S.__webglTexture,J.TEXTURE0+g);let f0=K.get(a);if(a.version!==f0.__version||U0===!0){$.activeTexture(J.TEXTURE0+g);let _0=Z8.getPrimaries(Z8.workingColorSpace),P0=z.colorSpace===Y6?null:Z8.getPrimaries(z.colorSpace),d0=z.colorSpace===Y6||_0===P0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,d0);let R0=V(z.image,!1,Z.maxTextureSize);R0=$0(z,R0);let A0=U.convert(z.format,z.colorSpace),i0=U.convert(z.type),h0=G(z.internalFormat,A0,i0,z.colorSpace,z.isVideoTexture);S0(Z0,z);let j0,c0=z.mipmaps,n0=z.isVideoTexture!==!0,R8=f0.__version===void 0||U0===!0,b=a.dataReady,O0=j(z,R0);if(z.isDepthTexture){if(h0=L(z.format===A7,z.type),R8)if(n0)$.texStorage2D(J.TEXTURE_2D,1,h0,R0.width,R0.height);else $.texImage2D(J.TEXTURE_2D,0,h0,R0.width,R0.height,0,A0,i0,null)}else if(z.isDataTexture)if(c0.length>0){if(n0&&R8)$.texStorage2D(J.TEXTURE_2D,O0,h0,c0[0].width,c0[0].height);for(let J0=0,K0=c0.length;J0<K0;J0++)if(j0=c0[J0],n0){if(b)$.texSubImage2D(J.TEXTURE_2D,J0,0,0,j0.width,j0.height,A0,i0,j0.data)}else $.texImage2D(J.TEXTURE_2D,J0,h0,j0.width,j0.height,0,A0,i0,j0.data);z.generateMipmaps=!1}else if(n0){if(R8)$.texStorage2D(J.TEXTURE_2D,O0,h0,R0.width,R0.height);if(b)$.texSubImage2D(J.TEXTURE_2D,0,0,0,R0.width,R0.height,A0,i0,R0.data)}else $.texImage2D(J.TEXTURE_2D,0,h0,R0.width,R0.height,0,A0,i0,R0.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){if(n0&&R8)$.texStorage3D(J.TEXTURE_2D_ARRAY,O0,h0,c0[0].width,c0[0].height,R0.depth);for(let J0=0,K0=c0.length;J0<K0;J0++)if(j0=c0[J0],z.format!==F9)if(A0!==null)if(n0){if(b)if(z.layerUpdates.size>0){let w0=l$(j0.width,j0.height,z.format,z.type);for(let B0 of z.layerUpdates){let s0=j0.data.subarray(B0*w0/j0.data.BYTES_PER_ELEMENT,(B0+1)*w0/j0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,J0,0,0,B0,j0.width,j0.height,1,A0,s0)}z.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,J0,0,0,0,j0.width,j0.height,R0.depth,A0,j0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,J0,h0,j0.width,j0.height,R0.depth,0,j0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(n0){if(b)$.texSubImage3D(J.TEXTURE_2D_ARRAY,J0,0,0,0,j0.width,j0.height,R0.depth,A0,i0,j0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,J0,h0,j0.width,j0.height,R0.depth,0,A0,i0,j0.data)}else{if(n0&&R8)$.texStorage2D(J.TEXTURE_2D,O0,h0,c0[0].width,c0[0].height);for(let J0=0,K0=c0.length;J0<K0;J0++)if(j0=c0[J0],z.format!==F9)if(A0!==null)if(n0){if(b)$.compressedTexSubImage2D(J.TEXTURE_2D,J0,0,0,j0.width,j0.height,A0,j0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,J0,h0,j0.width,j0.height,0,j0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(n0){if(b)$.texSubImage2D(J.TEXTURE_2D,J0,0,0,j0.width,j0.height,A0,i0,j0.data)}else $.texImage2D(J.TEXTURE_2D,J0,h0,j0.width,j0.height,0,A0,i0,j0.data)}else if(z.isDataArrayTexture)if(n0){if(R8)$.texStorage3D(J.TEXTURE_2D_ARRAY,O0,h0,R0.width,R0.height,R0.depth);if(b)if(z.layerUpdates.size>0){let J0=l$(R0.width,R0.height,z.format,z.type);for(let K0 of z.layerUpdates){let w0=R0.data.subarray(K0*J0/R0.data.BYTES_PER_ELEMENT,(K0+1)*J0/R0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,K0,R0.width,R0.height,1,A0,i0,w0)}z.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,R0.width,R0.height,R0.depth,A0,i0,R0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,h0,R0.width,R0.height,R0.depth,0,A0,i0,R0.data);else if(z.isData3DTexture)if(n0){if(R8)$.texStorage3D(J.TEXTURE_3D,O0,h0,R0.width,R0.height,R0.depth);if(b)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,R0.width,R0.height,R0.depth,A0,i0,R0.data)}else $.texImage3D(J.TEXTURE_3D,0,h0,R0.width,R0.height,R0.depth,0,A0,i0,R0.data);else if(z.isFramebufferTexture){if(R8)if(n0)$.texStorage2D(J.TEXTURE_2D,O0,h0,R0.width,R0.height);else{let{width:J0,height:K0}=R0;for(let w0=0;w0<O0;w0++)$.texImage2D(J.TEXTURE_2D,w0,h0,J0,K0,0,A0,i0,null),J0>>=1,K0>>=1}}else if(c0.length>0){if(n0&&R8){let J0=k0(c0[0]);$.texStorage2D(J.TEXTURE_2D,O0,h0,J0.width,J0.height)}for(let J0=0,K0=c0.length;J0<K0;J0++)if(j0=c0[J0],n0){if(b)$.texSubImage2D(J.TEXTURE_2D,J0,0,0,A0,i0,j0)}else $.texImage2D(J.TEXTURE_2D,J0,h0,A0,i0,j0);z.generateMipmaps=!1}else if(n0){if(R8){let J0=k0(R0);$.texStorage2D(J.TEXTURE_2D,O0,h0,J0.width,J0.height)}if(b)$.texSubImage2D(J.TEXTURE_2D,0,0,0,A0,i0,R0)}else $.texImage2D(J.TEXTURE_2D,0,h0,A0,i0,R0);if(F(z))H(Z0);if(f0.__version=a.version,z.onUpdate)z.onUpdate(z)}S.__version=z.version}function M0(S,z,g){if(z.image.length!==6)return;let Z0=s(S,z),U0=z.source;$.bindTexture(J.TEXTURE_CUBE_MAP,S.__webglTexture,J.TEXTURE0+g);let a=K.get(U0);if(U0.version!==a.__version||Z0===!0){$.activeTexture(J.TEXTURE0+g);let f0=Z8.getPrimaries(Z8.workingColorSpace),_0=z.colorSpace===Y6?null:Z8.getPrimaries(z.colorSpace),P0=z.colorSpace===Y6||f0===_0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,P0);let d0=z.isCompressedTexture||z.image[0].isCompressedTexture,R0=z.image[0]&&z.image[0].isDataTexture,A0=[];for(let K0=0;K0<6;K0++){if(!d0&&!R0)A0[K0]=V(z.image[K0],!0,Z.maxCubemapSize);else A0[K0]=R0?z.image[K0].image:z.image[K0];A0[K0]=$0(z,A0[K0])}let i0=A0[0],h0=U.convert(z.format,z.colorSpace),j0=U.convert(z.type),c0=G(z.internalFormat,h0,j0,z.colorSpace),n0=z.isVideoTexture!==!0,R8=a.__version===void 0||Z0===!0,b=U0.dataReady,O0=j(z,i0);S0(J.TEXTURE_CUBE_MAP,z);let J0;if(d0){if(n0&&R8)$.texStorage2D(J.TEXTURE_CUBE_MAP,O0,c0,i0.width,i0.height);for(let K0=0;K0<6;K0++){J0=A0[K0].mipmaps;for(let w0=0;w0<J0.length;w0++){let B0=J0[w0];if(z.format!==F9)if(h0!==null)if(n0){if(b)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,w0,0,0,B0.width,B0.height,h0,B0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,w0,c0,B0.width,B0.height,0,B0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(n0){if(b)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,w0,0,0,B0.width,B0.height,h0,j0,B0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,w0,c0,B0.width,B0.height,0,h0,j0,B0.data)}}}else{if(J0=z.mipmaps,n0&&R8){if(J0.length>0)O0++;let K0=k0(A0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,O0,c0,K0.width,K0.height)}for(let K0=0;K0<6;K0++)if(R0){if(n0){if(b)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,0,0,A0[K0].width,A0[K0].height,h0,j0,A0[K0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,c0,A0[K0].width,A0[K0].height,0,h0,j0,A0[K0].data);for(let w0=0;w0<J0.length;w0++){let s0=J0[w0].image[K0].image;if(n0){if(b)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,w0+1,0,0,s0.width,s0.height,h0,j0,s0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,w0+1,c0,s0.width,s0.height,0,h0,j0,s0.data)}}else{if(n0){if(b)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,0,0,h0,j0,A0[K0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,c0,h0,j0,A0[K0]);for(let w0=0;w0<J0.length;w0++){let B0=J0[w0];if(n0){if(b)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,w0+1,0,0,h0,j0,B0.image[K0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,w0+1,c0,h0,j0,B0.image[K0])}}}if(F(z))H(J.TEXTURE_CUBE_MAP);if(a.__version=U0.version,z.onUpdate)z.onUpdate(z)}S.__version=z.version}function F0(S,z,g,Z0,U0,a){let f0=U.convert(g.format,g.colorSpace),_0=U.convert(g.type),P0=G(g.internalFormat,f0,_0,g.colorSpace),d0=K.get(z),R0=K.get(g);if(R0.__renderTarget=z,!d0.__hasExternalTextures){let A0=Math.max(1,z.width>>a),i0=Math.max(1,z.height>>a);if(U0===J.TEXTURE_3D||U0===J.TEXTURE_2D_ARRAY)$.texImage3D(U0,a,P0,A0,i0,z.depth,0,f0,_0,null);else $.texImage2D(U0,a,P0,A0,i0,0,f0,_0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,S),p(z))N.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Z0,U0,R0.__webglTexture,0,u(z));else if(U0===J.TEXTURE_2D||U0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&U0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Z0,U0,R0.__webglTexture,a);$.bindFramebuffer(J.FRAMEBUFFER,null)}function N0(S,z,g){if(J.bindRenderbuffer(J.RENDERBUFFER,S),z.depthBuffer){let Z0=z.depthTexture,U0=Z0&&Z0.isDepthTexture?Z0.type:null,a=L(z.stencilBuffer,U0),f0=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,_0=u(z);if(p(z))N.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,_0,a,z.width,z.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,_0,a,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,a,z.width,z.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,f0,J.RENDERBUFFER,S)}else{let Z0=z.textures;for(let U0=0;U0<Z0.length;U0++){let a=Z0[U0],f0=U.convert(a.format,a.colorSpace),_0=U.convert(a.type),P0=G(a.internalFormat,f0,_0,a.colorSpace),d0=u(z);if(g&&p(z)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,d0,P0,z.width,z.height);else if(p(z))N.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,d0,P0,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,P0,z.width,z.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function D0(S,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,S),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z0=K.get(z.depthTexture);if(Z0.__renderTarget=z,!Z0.__webglTexture||z.depthTexture.image.width!==z.width||z.depthTexture.image.height!==z.height)z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0;i(z.depthTexture,0);let U0=Z0.__webglTexture,a=u(z);if(z.depthTexture.format===IJ)if(p(z))N.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,U0,0,a);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,U0,0);else if(z.depthTexture.format===A7)if(p(z))N.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,U0,0,a);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,U0,0);else throw new Error("Unknown depthTexture format")}function b0(S){let z=K.get(S),g=S.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==S.depthTexture){let Z0=S.depthTexture;if(z.__depthDisposeCallback)z.__depthDisposeCallback();if(Z0){let U0=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,Z0.removeEventListener("dispose",U0)};Z0.addEventListener("dispose",U0),z.__depthDisposeCallback=U0}z.__boundDepthTexture=Z0}if(S.depthTexture&&!z.__autoAllocateDepthBuffer){if(g)throw new Error("target.depthTexture not supported in Cube render targets");D0(z.__webglFramebuffer,S)}else if(g){z.__webglDepthbuffer=[];for(let Z0=0;Z0<6;Z0++)if($.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer[Z0]),z.__webglDepthbuffer[Z0]===void 0)z.__webglDepthbuffer[Z0]=J.createRenderbuffer(),N0(z.__webglDepthbuffer[Z0],S,!1);else{let U0=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,a=z.__webglDepthbuffer[Z0];J.bindRenderbuffer(J.RENDERBUFFER,a),J.framebufferRenderbuffer(J.FRAMEBUFFER,U0,J.RENDERBUFFER,a)}}else if($.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=J.createRenderbuffer(),N0(z.__webglDepthbuffer,S,!1);else{let Z0=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=z.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,U0),J.framebufferRenderbuffer(J.FRAMEBUFFER,Z0,J.RENDERBUFFER,U0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function v0(S,z,g){let Z0=K.get(S);if(z!==void 0)F0(Z0.__webglFramebuffer,S,S.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)b0(S)}function r(S){let z=S.texture,g=K.get(S),Z0=K.get(z);S.addEventListener("dispose",P);let U0=S.textures,a=S.isWebGLCubeRenderTarget===!0,f0=U0.length>1;if(!f0){if(Z0.__webglTexture===void 0)Z0.__webglTexture=J.createTexture();Z0.__version=z.version,Y.memory.textures++}if(a){g.__webglFramebuffer=[];for(let _0=0;_0<6;_0++)if(z.mipmaps&&z.mipmaps.length>0){g.__webglFramebuffer[_0]=[];for(let P0=0;P0<z.mipmaps.length;P0++)g.__webglFramebuffer[_0][P0]=J.createFramebuffer()}else g.__webglFramebuffer[_0]=J.createFramebuffer()}else{if(z.mipmaps&&z.mipmaps.length>0){g.__webglFramebuffer=[];for(let _0=0;_0<z.mipmaps.length;_0++)g.__webglFramebuffer[_0]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(f0)for(let _0=0,P0=U0.length;_0<P0;_0++){let d0=K.get(U0[_0]);if(d0.__webglTexture===void 0)d0.__webglTexture=J.createTexture(),Y.memory.textures++}if(S.samples>0&&p(S)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let _0=0;_0<U0.length;_0++){let P0=U0[_0];g.__webglColorRenderbuffer[_0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[_0]);let d0=U.convert(P0.format,P0.colorSpace),R0=U.convert(P0.type),A0=G(P0.internalFormat,d0,R0,P0.colorSpace,S.isXRRenderTarget===!0),i0=u(S);J.renderbufferStorageMultisample(J.RENDERBUFFER,i0,A0,S.width,S.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+_0,J.RENDERBUFFER,g.__webglColorRenderbuffer[_0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),S.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),N0(g.__webglDepthRenderbuffer,S,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(a){$.bindTexture(J.TEXTURE_CUBE_MAP,Z0.__webglTexture),S0(J.TEXTURE_CUBE_MAP,z);for(let _0=0;_0<6;_0++)if(z.mipmaps&&z.mipmaps.length>0)for(let P0=0;P0<z.mipmaps.length;P0++)F0(g.__webglFramebuffer[_0][P0],S,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,P0);else F0(g.__webglFramebuffer[_0],S,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0);if(F(z))H(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(f0){for(let _0=0,P0=U0.length;_0<P0;_0++){let d0=U0[_0],R0=K.get(d0);if($.bindTexture(J.TEXTURE_2D,R0.__webglTexture),S0(J.TEXTURE_2D,d0),F0(g.__webglFramebuffer,S,d0,J.COLOR_ATTACHMENT0+_0,J.TEXTURE_2D,0),F(d0))H(J.TEXTURE_2D)}$.unbindTexture()}else{let _0=J.TEXTURE_2D;if(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)_0=S.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(_0,Z0.__webglTexture),S0(_0,z),z.mipmaps&&z.mipmaps.length>0)for(let P0=0;P0<z.mipmaps.length;P0++)F0(g.__webglFramebuffer[P0],S,z,J.COLOR_ATTACHMENT0,_0,P0);else F0(g.__webglFramebuffer,S,z,J.COLOR_ATTACHMENT0,_0,0);if(F(z))H(_0);$.unbindTexture()}if(S.depthBuffer)b0(S)}function X0(S){let z=S.textures;for(let g=0,Z0=z.length;g<Z0;g++){let U0=z[g];if(F(U0)){let a=_(S),f0=K.get(U0).__webglTexture;$.bindTexture(a,f0),H(a),$.unbindTexture()}}}let w=[],z0=[];function Q0(S){if(S.samples>0){if(p(S)===!1){let{textures:z,width:g,height:Z0}=S,U0=J.COLOR_BUFFER_BIT,a=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,f0=K.get(S),_0=z.length>1;if(_0)for(let P0=0;P0<z.length;P0++)$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,f0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,f0.__webglFramebuffer);for(let P0=0;P0<z.length;P0++){if(S.resolveDepthBuffer){if(S.depthBuffer)U0|=J.DEPTH_BUFFER_BIT;if(S.stencilBuffer&&S.resolveStencilBuffer)U0|=J.STENCIL_BUFFER_BIT}if(_0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,f0.__webglColorRenderbuffer[P0]);let d0=K.get(z[P0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,d0,0)}if(J.blitFramebuffer(0,0,g,Z0,0,0,g,Z0,U0,J.NEAREST),q===!0){if(w.length=0,z0.length=0,w.push(J.COLOR_ATTACHMENT0+P0),S.depthBuffer&&S.resolveDepthBuffer===!1)w.push(a),z0.push(a),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,z0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,w)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),_0)for(let P0=0;P0<z.length;P0++){$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.RENDERBUFFER,f0.__webglColorRenderbuffer[P0]);let d0=K.get(z[P0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.TEXTURE_2D,d0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,f0.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&q){let z=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[z])}}}function u(S){return Math.min(Z.maxSamples,S.samples)}function p(S){let z=K.get(S);return S.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function I0(S){let z=Y.render.frame;if(E.get(S)!==z)E.set(S,z),S.update()}function $0(S,z){let{colorSpace:g,format:Z0,type:U0}=S;if(S.isCompressedTexture===!0||S.isVideoTexture===!0)return z;if(g!==T7&&g!==Y6)if(Z8.getTransfer(g)===F8){if(Z0!==F9||U0!==u9)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",g);return z}function k0(S){if(typeof HTMLImageElement!=="undefined"&&S instanceof HTMLImageElement)X.width=S.naturalWidth||S.width,X.height=S.naturalHeight||S.height;else if(typeof VideoFrame!=="undefined"&&S instanceof VideoFrame)X.width=S.displayWidth,X.height=S.displayHeight;else X.width=S.width,X.height=S.height;return X}this.allocateTextureUnit=f,this.resetTextureUnits=v,this.setTexture2D=i,this.setTexture2DArray=d,this.setTexture3D=t,this.setTextureCube=l,this.rebindTextures=v0,this.setupRenderTarget=r,this.updateRenderTargetMipmap=X0,this.updateMultisampleRenderTarget=Q0,this.setupDepthRenderbuffer=b0,this.setupFrameBufferTexture=F0,this.useMultisampledRTT=p}function lq(J,Q){function $(K,Z=Y6){let U,Y=Z8.getTransfer(Z);if(K===u9)return J.UNSIGNED_BYTE;if(K===bQ)return J.UNSIGNED_SHORT_4_4_4_4;if(K===xQ)return J.UNSIGNED_SHORT_5_5_5_1;if(K===HZ)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===OZ)return J.BYTE;if(K===DZ)return J.SHORT;if(K===w7)return J.UNSIGNED_SHORT;if(K===fQ)return J.INT;if(K===l6)return J.UNSIGNED_INT;if(K===l9)return J.FLOAT;if(K===P7)return J.HALF_FLOAT;if(K===FZ)return J.ALPHA;if(K===RZ)return J.RGB;if(K===F9)return J.RGBA;if(K===VZ)return J.LUMINANCE;if(K===GZ)return J.LUMINANCE_ALPHA;if(K===IJ)return J.DEPTH_COMPONENT;if(K===A7)return J.DEPTH_STENCIL;if(K===MZ)return J.RED;if(K===hQ)return J.RED_INTEGER;if(K===kZ)return J.RG;if(K===gQ)return J.RG_INTEGER;if(K===pQ)return J.RGBA_INTEGER;if(K===BJ||K===LJ||K===CJ||K===wJ)if(Y===F8)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(K===BJ)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===LJ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===CJ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===wJ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(K===BJ)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===LJ)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===CJ)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===wJ)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===mQ||K===dQ||K===uQ||K===lQ)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(K===mQ)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===dQ)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===uQ)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===lQ)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===cQ||K===nQ||K===sQ)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(K===cQ||K===nQ)return Y===F8?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(K===sQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(K===iQ||K===oQ||K===aQ||K===rQ||K===tQ||K===eQ||K===J$||K===Q$||K===$$||K===K$||K===Z$||K===U$||K===Y$||K===N$)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(K===iQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===oQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===aQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===rQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===tQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===eQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===J$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===Q$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===$$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===K$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===Z$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===U$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===Y$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===N$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===PJ||K===X$||K===q$)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(K===PJ)return Y===F8?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===X$)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===q$)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===zZ||K===E$||K===W$||K===O$)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(K===PJ)return U.COMPRESSED_RED_RGTC1_EXT;if(K===E$)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===W$)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===O$)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===c6)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var cq={type:"move"};class rJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new p0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new p0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new p0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,U=null,Y=this._targetRay,N=this._grip,q=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(q&&J.hand){U=!0;for(let R of J.hand.values()){let V=Q.getJointPose(R,$),F=this._getHandJoint(q,R);if(V!==null)F.matrix.fromArray(V.transform.matrix),F.matrix.decompose(F.position,F.rotation,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=V.radius;F.visible=V!==null}let X=q.joints["index-finger-tip"],E=q.joints["thumb-tip"],W=X.position.distanceTo(E.position),O=0.02,D=0.005;if(q.inputState.pinching&&W>O+D)q.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!q.inputState.pinching&&W<=O-D)q.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(N!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(N.matrix.fromArray(Z.transform.matrix),N.matrix.decompose(N.position,N.rotation,N.scale),N.matrixWorldNeedsUpdate=!0,Z.linearVelocity)N.hasLinearVelocity=!0,N.linearVelocity.copy(Z.linearVelocity);else N.hasLinearVelocity=!1;if(Z.angularVelocity)N.hasAngularVelocity=!0,N.angularVelocity.copy(Z.angularVelocity);else N.hasAngularVelocity=!1}}if(Y!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(Y.matrix.fromArray(K.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,K.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(K.linearVelocity);else Y.hasLinearVelocity=!1;if(K.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(K.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(cq)}}}if(Y!==null)Y.visible=K!==null;if(N!==null)N.visible=Z!==null;if(q!==null)q.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new p0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var nq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sq=`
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

}`;class CU{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let K=new h8,Z=J.properties.get(K);if(Z.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=K}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new R9({vertexShader:nq,fragmentShader:sq,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new T(new H8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wU extends A9{constructor(J,Q){super();let $=this,K=null,Z=1,U=null,Y="local-floor",N=1,q=null,X=null,E=null,W=null,O=null,D=null,R=new CU,V=Q.getContextAttributes(),F=null,H=null,_=[],G=[],L=new H0,j=null,I=new y8;I.viewport=new Y8;let P=new y8;P.viewport=new Y8;let y=[I,P],k=new m$,M=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(s){let Y0=_[s];if(Y0===void 0)Y0=new rJ,_[s]=Y0;return Y0.getTargetRaySpace()},this.getControllerGrip=function(s){let Y0=_[s];if(Y0===void 0)Y0=new rJ,_[s]=Y0;return Y0.getGripSpace()},this.getHand=function(s){let Y0=_[s];if(Y0===void 0)Y0=new rJ,_[s]=Y0;return Y0.getHandSpace()};function v(s){let Y0=G.indexOf(s.inputSource);if(Y0===-1)return;let M0=_[Y0];if(M0!==void 0)M0.update(s.inputSource,s.frame,q||U),M0.dispatchEvent({type:s.type,data:s.inputSource})}function f(){K.removeEventListener("select",v),K.removeEventListener("selectstart",v),K.removeEventListener("selectend",v),K.removeEventListener("squeeze",v),K.removeEventListener("squeezestart",v),K.removeEventListener("squeezeend",v),K.removeEventListener("end",f),K.removeEventListener("inputsourceschange",m);for(let s=0;s<_.length;s++){let Y0=G[s];if(Y0===null)continue;G[s]=null,_[s].disconnect(Y0)}M=null,A=null,R.reset(),J.setRenderTarget(F),O=null,W=null,E=null,K=null,H=null,S0.stop(),$.isPresenting=!1,J.setPixelRatio(j),J.setSize(L.width,L.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(s){if(Z=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(s){if(Y=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return q||U},this.setReferenceSpace=function(s){q=s},this.getBaseLayer=function(){return W!==null?W:O},this.getBinding=function(){return E},this.getFrame=function(){return D},this.getSession=function(){return K},this.setSession=async function(s){if(K=s,K!==null){if(F=J.getRenderTarget(),K.addEventListener("select",v),K.addEventListener("selectstart",v),K.addEventListener("selectend",v),K.addEventListener("squeeze",v),K.addEventListener("squeezestart",v),K.addEventListener("squeezeend",v),K.addEventListener("end",f),K.addEventListener("inputsourceschange",m),V.xrCompatible!==!0)await Q.makeXRCompatible();if(j=J.getPixelRatio(),J.getSize(L),!(K.enabledFeatures!==void 0&&K.enabledFeatures.includes("layers"))){let M0={antialias:V.antialias,alpha:!0,depth:V.depth,stencil:V.stencil,framebufferScaleFactor:Z};O=new XRWebGLLayer(K,Q,M0),K.updateRenderState({baseLayer:O}),J.setPixelRatio(1),J.setSize(O.framebufferWidth,O.framebufferHeight,!1),H=new T9(O.framebufferWidth,O.framebufferHeight,{format:F9,type:u9,colorSpace:J.outputColorSpace,stencilBuffer:V.stencil})}else{let M0=null,F0=null,N0=null;if(V.depth)N0=V.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,M0=V.stencil?A7:IJ,F0=V.stencil?c6:l6;let D0={colorFormat:Q.RGBA8,depthFormat:N0,scaleFactor:Z};E=new XRWebGLBinding(K,Q),W=E.createProjectionLayer(D0),K.updateRenderState({layers:[W]}),J.setPixelRatio(1),J.setSize(W.textureWidth,W.textureHeight,!1),H=new T9(W.textureWidth,W.textureHeight,{format:F9,type:u9,depthTexture:new xJ(W.textureWidth,W.textureHeight,F0,void 0,void 0,void 0,void 0,void 0,void 0,M0),stencilBuffer:V.stencil,colorSpace:J.outputColorSpace,samples:V.antialias?4:0,resolveDepthBuffer:W.ignoreDepthValues===!1})}H.isXRRenderTarget=!0,this.setFoveation(N),q=null,U=await K.requestReferenceSpace(Y),S0.setContext(K),S0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function m(s){for(let Y0=0;Y0<s.removed.length;Y0++){let M0=s.removed[Y0],F0=G.indexOf(M0);if(F0>=0)G[F0]=null,_[F0].disconnect(M0)}for(let Y0=0;Y0<s.added.length;Y0++){let M0=s.added[Y0],F0=G.indexOf(M0);if(F0===-1){for(let D0=0;D0<_.length;D0++)if(D0>=G.length){G.push(M0),F0=D0;break}else if(G[D0]===null){G[D0]=M0,F0=D0;break}if(F0===-1)break}let N0=_[F0];if(N0)N0.connect(M0)}}let i=new C,d=new C;function t(s,Y0,M0){i.setFromMatrixPosition(Y0.matrixWorld),d.setFromMatrixPosition(M0.matrixWorld);let F0=i.distanceTo(d),N0=Y0.projectionMatrix.elements,D0=M0.projectionMatrix.elements,b0=N0[14]/(N0[10]-1),v0=N0[14]/(N0[10]+1),r=(N0[9]+1)/N0[5],X0=(N0[9]-1)/N0[5],w=(N0[8]-1)/N0[0],z0=(D0[8]+1)/D0[0],Q0=b0*w,u=b0*z0,p=F0/(-w+z0),I0=p*-w;if(Y0.matrixWorld.decompose(s.position,s.quaternion,s.scale),s.translateX(I0),s.translateZ(p),s.matrixWorld.compose(s.position,s.quaternion,s.scale),s.matrixWorldInverse.copy(s.matrixWorld).invert(),N0[10]===-1)s.projectionMatrix.copy(Y0.projectionMatrix),s.projectionMatrixInverse.copy(Y0.projectionMatrixInverse);else{let $0=b0+p,k0=v0+p,S=Q0-I0,z=u+(F0-I0),g=r*v0/k0*$0,Z0=X0*v0/k0*$0;s.projectionMatrix.makePerspective(S,z,g,Z0,$0,k0),s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}}function l(s,Y0){if(Y0===null)s.matrixWorld.copy(s.matrix);else s.matrixWorld.multiplyMatrices(Y0.matrixWorld,s.matrix);s.matrixWorldInverse.copy(s.matrixWorld).invert()}this.updateCamera=function(s){if(K===null)return;let{near:Y0,far:M0}=s;if(R.texture!==null){if(R.depthNear>0)Y0=R.depthNear;if(R.depthFar>0)M0=R.depthFar}if(k.near=P.near=I.near=Y0,k.far=P.far=I.far=M0,M!==k.near||A!==k.far)K.updateRenderState({depthNear:k.near,depthFar:k.far}),M=k.near,A=k.far;I.layers.mask=s.layers.mask|2,P.layers.mask=s.layers.mask|4,k.layers.mask=I.layers.mask|P.layers.mask;let F0=s.parent,N0=k.cameras;l(k,F0);for(let D0=0;D0<N0.length;D0++)l(N0[D0],F0);if(N0.length===2)t(k,I,P);else k.projectionMatrix.copy(I.projectionMatrix);e(s,k,F0)};function e(s,Y0,M0){if(M0===null)s.matrix.copy(Y0.matrixWorld);else s.matrix.copy(M0.matrixWorld),s.matrix.invert(),s.matrix.multiply(Y0.matrixWorld);if(s.matrix.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0),s.projectionMatrix.copy(Y0.projectionMatrix),s.projectionMatrixInverse.copy(Y0.projectionMatrixInverse),s.isPerspectiveCamera)s.fov=$6*2*Math.atan(1/s.projectionMatrix.elements[5]),s.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(W===null&&O===null)return;return N},this.setFoveation=function(s){if(N=s,W!==null)W.fixedFoveation=s;if(O!==null&&O.fixedFoveation!==void 0)O.fixedFoveation=s},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(k)};let q0=null;function G0(s,Y0){if(X=Y0.getViewerPose(q||U),D=Y0,X!==null){let M0=X.views;if(O!==null)J.setRenderTargetFramebuffer(H,O.framebuffer),J.setRenderTarget(H);let F0=!1;if(M0.length!==k.cameras.length)k.cameras.length=0,F0=!0;for(let D0=0;D0<M0.length;D0++){let b0=M0[D0],v0=null;if(O!==null)v0=O.getViewport(b0);else{let X0=E.getViewSubImage(W,b0);if(v0=X0.viewport,D0===0)J.setRenderTargetTextures(H,X0.colorTexture,W.ignoreDepthValues?void 0:X0.depthStencilTexture),J.setRenderTarget(H)}let r=y[D0];if(r===void 0)r=new y8,r.layers.enable(D0),r.viewport=new Y8,y[D0]=r;if(r.matrix.fromArray(b0.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.projectionMatrix.fromArray(b0.projectionMatrix),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.viewport.set(v0.x,v0.y,v0.width,v0.height),D0===0)k.matrix.copy(r.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(F0===!0)k.cameras.push(r)}let N0=K.enabledFeatures;if(N0&&N0.includes("depth-sensing")){let D0=E.getDepthInformation(M0[0]);if(D0&&D0.isValid&&D0.texture)R.init(J,D0,K.renderState)}}for(let M0=0;M0<_.length;M0++){let F0=G[M0],N0=_[M0];if(F0!==null&&N0!==void 0)N0.update(F0,Y0,q||U)}if(q0)q0(s,Y0);if(Y0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Y0});D=null}let S0=new RU;S0.setAnimationLoop(G0),this.setAnimationLoop=function(s){q0=s},this.dispose=function(){}}}var F6=new X9,iq=new D8;function oq(J,Q){function $(F,H){if(F.matrixAutoUpdate===!0)F.updateMatrix();H.value.copy(F.matrix)}function K(F,H){if(H.color.getRGB(F.fogColor.value,_$(J)),H.isFog)F.fogNear.value=H.near,F.fogFar.value=H.far;else if(H.isFogExp2)F.fogDensity.value=H.density}function Z(F,H,_,G,L){if(H.isMeshBasicMaterial)U(F,H);else if(H.isMeshLambertMaterial)U(F,H);else if(H.isMeshToonMaterial)U(F,H),W(F,H);else if(H.isMeshPhongMaterial)U(F,H),E(F,H);else if(H.isMeshStandardMaterial){if(U(F,H),O(F,H),H.isMeshPhysicalMaterial)D(F,H,L)}else if(H.isMeshMatcapMaterial)U(F,H),R(F,H);else if(H.isMeshDepthMaterial)U(F,H);else if(H.isMeshDistanceMaterial)U(F,H),V(F,H);else if(H.isMeshNormalMaterial)U(F,H);else if(H.isLineBasicMaterial){if(Y(F,H),H.isLineDashedMaterial)N(F,H)}else if(H.isPointsMaterial)q(F,H,_,G);else if(H.isSpriteMaterial)X(F,H);else if(H.isShadowMaterial)F.color.value.copy(H.color),F.opacity.value=H.opacity;else if(H.isShaderMaterial)H.uniformsNeedUpdate=!1}function U(F,H){if(F.opacity.value=H.opacity,H.color)F.diffuse.value.copy(H.color);if(H.emissive)F.emissive.value.copy(H.emissive).multiplyScalar(H.emissiveIntensity);if(H.map)F.map.value=H.map,$(H.map,F.mapTransform);if(H.alphaMap)F.alphaMap.value=H.alphaMap,$(H.alphaMap,F.alphaMapTransform);if(H.bumpMap){if(F.bumpMap.value=H.bumpMap,$(H.bumpMap,F.bumpMapTransform),F.bumpScale.value=H.bumpScale,H.side===l8)F.bumpScale.value*=-1}if(H.normalMap){if(F.normalMap.value=H.normalMap,$(H.normalMap,F.normalMapTransform),F.normalScale.value.copy(H.normalScale),H.side===l8)F.normalScale.value.negate()}if(H.displacementMap)F.displacementMap.value=H.displacementMap,$(H.displacementMap,F.displacementMapTransform),F.displacementScale.value=H.displacementScale,F.displacementBias.value=H.displacementBias;if(H.emissiveMap)F.emissiveMap.value=H.emissiveMap,$(H.emissiveMap,F.emissiveMapTransform);if(H.specularMap)F.specularMap.value=H.specularMap,$(H.specularMap,F.specularMapTransform);if(H.alphaTest>0)F.alphaTest.value=H.alphaTest;let _=Q.get(H),G=_.envMap,L=_.envMapRotation;if(G){if(F.envMap.value=G,F6.copy(L),F6.x*=-1,F6.y*=-1,F6.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1)F6.y*=-1,F6.z*=-1;F.envMapRotation.value.setFromMatrix4(iq.makeRotationFromEuler(F6)),F.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,F.reflectivity.value=H.reflectivity,F.ior.value=H.ior,F.refractionRatio.value=H.refractionRatio}if(H.lightMap)F.lightMap.value=H.lightMap,F.lightMapIntensity.value=H.lightMapIntensity,$(H.lightMap,F.lightMapTransform);if(H.aoMap)F.aoMap.value=H.aoMap,F.aoMapIntensity.value=H.aoMapIntensity,$(H.aoMap,F.aoMapTransform)}function Y(F,H){if(F.diffuse.value.copy(H.color),F.opacity.value=H.opacity,H.map)F.map.value=H.map,$(H.map,F.mapTransform)}function N(F,H){F.dashSize.value=H.dashSize,F.totalSize.value=H.dashSize+H.gapSize,F.scale.value=H.scale}function q(F,H,_,G){if(F.diffuse.value.copy(H.color),F.opacity.value=H.opacity,F.size.value=H.size*_,F.scale.value=G*0.5,H.map)F.map.value=H.map,$(H.map,F.uvTransform);if(H.alphaMap)F.alphaMap.value=H.alphaMap,$(H.alphaMap,F.alphaMapTransform);if(H.alphaTest>0)F.alphaTest.value=H.alphaTest}function X(F,H){if(F.diffuse.value.copy(H.color),F.opacity.value=H.opacity,F.rotation.value=H.rotation,H.map)F.map.value=H.map,$(H.map,F.mapTransform);if(H.alphaMap)F.alphaMap.value=H.alphaMap,$(H.alphaMap,F.alphaMapTransform);if(H.alphaTest>0)F.alphaTest.value=H.alphaTest}function E(F,H){F.specular.value.copy(H.specular),F.shininess.value=Math.max(H.shininess,0.0001)}function W(F,H){if(H.gradientMap)F.gradientMap.value=H.gradientMap}function O(F,H){if(F.metalness.value=H.metalness,H.metalnessMap)F.metalnessMap.value=H.metalnessMap,$(H.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=H.roughness,H.roughnessMap)F.roughnessMap.value=H.roughnessMap,$(H.roughnessMap,F.roughnessMapTransform);if(H.envMap)F.envMapIntensity.value=H.envMapIntensity}function D(F,H,_){if(F.ior.value=H.ior,H.sheen>0){if(F.sheenColor.value.copy(H.sheenColor).multiplyScalar(H.sheen),F.sheenRoughness.value=H.sheenRoughness,H.sheenColorMap)F.sheenColorMap.value=H.sheenColorMap,$(H.sheenColorMap,F.sheenColorMapTransform);if(H.sheenRoughnessMap)F.sheenRoughnessMap.value=H.sheenRoughnessMap,$(H.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(H.clearcoat>0){if(F.clearcoat.value=H.clearcoat,F.clearcoatRoughness.value=H.clearcoatRoughness,H.clearcoatMap)F.clearcoatMap.value=H.clearcoatMap,$(H.clearcoatMap,F.clearcoatMapTransform);if(H.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=H.clearcoatRoughnessMap,$(H.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(H.clearcoatNormalMap){if(F.clearcoatNormalMap.value=H.clearcoatNormalMap,$(H.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(H.clearcoatNormalScale),H.side===l8)F.clearcoatNormalScale.value.negate()}}if(H.dispersion>0)F.dispersion.value=H.dispersion;if(H.iridescence>0){if(F.iridescence.value=H.iridescence,F.iridescenceIOR.value=H.iridescenceIOR,F.iridescenceThicknessMinimum.value=H.iridescenceThicknessRange[0],F.iridescenceThicknessMaximum.value=H.iridescenceThicknessRange[1],H.iridescenceMap)F.iridescenceMap.value=H.iridescenceMap,$(H.iridescenceMap,F.iridescenceMapTransform);if(H.iridescenceThicknessMap)F.iridescenceThicknessMap.value=H.iridescenceThicknessMap,$(H.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(H.transmission>0){if(F.transmission.value=H.transmission,F.transmissionSamplerMap.value=_.texture,F.transmissionSamplerSize.value.set(_.width,_.height),H.transmissionMap)F.transmissionMap.value=H.transmissionMap,$(H.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=H.thickness,H.thicknessMap)F.thicknessMap.value=H.thicknessMap,$(H.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=H.attenuationDistance,F.attenuationColor.value.copy(H.attenuationColor)}if(H.anisotropy>0){if(F.anisotropyVector.value.set(H.anisotropy*Math.cos(H.anisotropyRotation),H.anisotropy*Math.sin(H.anisotropyRotation)),H.anisotropyMap)F.anisotropyMap.value=H.anisotropyMap,$(H.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=H.specularIntensity,F.specularColor.value.copy(H.specularColor),H.specularColorMap)F.specularColorMap.value=H.specularColorMap,$(H.specularColorMap,F.specularColorMapTransform);if(H.specularIntensityMap)F.specularIntensityMap.value=H.specularIntensityMap,$(H.specularIntensityMap,F.specularIntensityMapTransform)}function R(F,H){if(H.matcap)F.matcap.value=H.matcap}function V(F,H){let _=Q.get(H).light;F.referencePosition.value.setFromMatrixPosition(_.matrixWorld),F.nearDistance.value=_.shadow.camera.near,F.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function aq(J,Q,$,K){let Z={},U={},Y=[],N=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function q(_,G){let L=G.program;K.uniformBlockBinding(_,L)}function X(_,G){let L=Z[_.id];if(L===void 0)R(_),L=E(_),Z[_.id]=L,_.addEventListener("dispose",F);let j=G.program;K.updateUBOMapping(_,j);let I=Q.render.frame;if(U[_.id]!==I)O(_),U[_.id]=I}function E(_){let G=W();_.__bindingPointIndex=G;let L=J.createBuffer(),j=_.__size,I=_.usage;return J.bindBuffer(J.UNIFORM_BUFFER,L),J.bufferData(J.UNIFORM_BUFFER,j,I),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,G,L),L}function W(){for(let _=0;_<N;_++)if(Y.indexOf(_)===-1)return Y.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function O(_){let G=Z[_.id],L=_.uniforms,j=_.__cache;J.bindBuffer(J.UNIFORM_BUFFER,G);for(let I=0,P=L.length;I<P;I++){let y=Array.isArray(L[I])?L[I]:[L[I]];for(let k=0,M=y.length;k<M;k++){let A=y[k];if(D(A,I,k,j)===!0){let v=A.__offset,f=Array.isArray(A.value)?A.value:[A.value],m=0;for(let i=0;i<f.length;i++){let d=f[i],t=V(d);if(typeof d==="number"||typeof d==="boolean")A.__data[0]=d,J.bufferSubData(J.UNIFORM_BUFFER,v+m,A.__data);else if(d.isMatrix3)A.__data[0]=d.elements[0],A.__data[1]=d.elements[1],A.__data[2]=d.elements[2],A.__data[3]=0,A.__data[4]=d.elements[3],A.__data[5]=d.elements[4],A.__data[6]=d.elements[5],A.__data[7]=0,A.__data[8]=d.elements[6],A.__data[9]=d.elements[7],A.__data[10]=d.elements[8],A.__data[11]=0;else d.toArray(A.__data,m),m+=t.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,v,A.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function D(_,G,L,j){let I=_.value,P=G+"_"+L;if(j[P]===void 0){if(typeof I==="number"||typeof I==="boolean")j[P]=I;else j[P]=I.clone();return!0}else{let y=j[P];if(typeof I==="number"||typeof I==="boolean"){if(y!==I)return j[P]=I,!0}else if(y.equals(I)===!1)return y.copy(I),!0}return!1}function R(_){let G=_.uniforms,L=0,j=16;for(let P=0,y=G.length;P<y;P++){let k=Array.isArray(G[P])?G[P]:[G[P]];for(let M=0,A=k.length;M<A;M++){let v=k[M],f=Array.isArray(v.value)?v.value:[v.value];for(let m=0,i=f.length;m<i;m++){let d=f[m],t=V(d),l=L%j,e=l%t.boundary,q0=l+e;if(L+=e,q0!==0&&j-q0<t.storage)L+=j-q0;v.__data=new Float32Array(t.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=L,L+=t.storage}}}let I=L%j;if(I>0)L+=j-I;return _.__size=L,_.__cache={},this}function V(_){let G={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")G.boundary=4,G.storage=4;else if(_.isVector2)G.boundary=8,G.storage=8;else if(_.isVector3||_.isColor)G.boundary=16,G.storage=12;else if(_.isVector4)G.boundary=16,G.storage=16;else if(_.isMatrix3)G.boundary=48,G.storage=48;else if(_.isMatrix4)G.boundary=64,G.storage=64;else if(_.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_);return G}function F(_){let G=_.target;G.removeEventListener("dispose",F);let L=Y.indexOf(G.__bindingPointIndex);Y.splice(L,1),J.deleteBuffer(Z[G.id]),delete Z[G.id],delete U[G.id]}function H(){for(let _ in Z)J.deleteBuffer(Z[_]);Y=[],Z={},U={}}return{bind:q,update:X,dispose:H}}class e${constructor(J={}){let{canvas:Q=yZ(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:U=!1,antialias:Y=!1,premultipliedAlpha:N=!0,preserveDrawingBuffer:q=!1,powerPreference:X="default",failIfMajorPerformanceCaveat:E=!1,reverseDepthBuffer:W=!1}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=U;let D=new Uint32Array(4),R=new Int32Array(4),V=null,F=null,H=[],_=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=n6,this.toneMapping=P9,this.toneMappingExposure=1;let G=this,L=!1,j=0,I=0,P=null,y=-1,k=null,M=new Y8,A=new Y8,v=null,f=new J8(0),m=0,i=Q.width,d=Q.height,t=1,l=null,e=null,q0=new Y8(0,0,i,d),G0=new Y8(0,0,i,d),S0=!1,s=new v7,Y0=!1,M0=!1;this.transmissionResolutionScale=1;let F0=new D8,N0=new D8,D0=new C,b0=new Y8,v0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},r=!1;function X0(){return P===null?t:1}let w=$;function z0(B,x){return Q.getContext(B,x)}try{let B={alpha:!0,depth:K,stencil:Z,antialias:Y,premultipliedAlpha:N,preserveDrawingBuffer:q,powerPreference:X,failIfMajorPerformanceCaveat:E};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${jK}`);if(Q.addEventListener("webglcontextlost",J0,!1),Q.addEventListener("webglcontextrestored",K0,!1),Q.addEventListener("webglcontextcreationerror",w0,!1),w===null){if(w=z0("webgl2",B),w===null)if(z0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let Q0,u,p,I0,$0,k0,S,z,g,Z0,U0,a,f0,_0,P0,d0,R0,A0,i0,h0,j0,c0,n0,R8;function b(){if(Q0=new DX(w),Q0.init(),c0=new lq(w,Q0),u=new NX(w,Q0,J,c0),p=new dq(w,Q0),u.reverseDepthBuffer&&W)p.buffers.depth.setReversed(!0);I0=new RX(w),$0=new Aq,k0=new uq(w,Q0,p,$0,u,c0,I0),S=new qX(G),z=new OX(G),g=new I1(w),n0=new UX(w,g),Z0=new HX(w,g,I0,n0),U0=new GX(w,Z0,g,I0),i0=new VX(w,u,k0),d0=new XX($0),a=new Pq(G,S,z,Q0,u,n0,d0),f0=new oq(G,$0),_0=new Sq,P0=new xq(Q0),A0=new ZX(G,S,z,p,U0,O,N),R0=new pq(G,U0,u),R8=new aq(w,I0,u,p),h0=new YX(w,Q0,I0),j0=new FX(w,Q0,I0),I0.programs=a.programs,G.capabilities=u,G.extensions=Q0,G.properties=$0,G.renderLists=_0,G.shadowMap=R0,G.state=p,G.info=I0}b();let O0=new wU(G,w);this.xr=O0,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let B=Q0.get("WEBGL_lose_context");if(B)B.loseContext()},this.forceContextRestore=function(){let B=Q0.get("WEBGL_lose_context");if(B)B.restoreContext()},this.getPixelRatio=function(){return t},this.setPixelRatio=function(B){if(B===void 0)return;t=B,this.setSize(i,d,!1)},this.getSize=function(B){return B.set(i,d)},this.setSize=function(B,x,c=!0){if(O0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(i=B,d=x,Q.width=Math.floor(B*t),Q.height=Math.floor(x*t),c===!0)Q.style.width=B+"px",Q.style.height=x+"px";this.setViewport(0,0,B,x)},this.getDrawingBufferSize=function(B){return B.set(i*t,d*t).floor()},this.setDrawingBufferSize=function(B,x,c){i=B,d=x,t=c,Q.width=Math.floor(B*c),Q.height=Math.floor(x*c),this.setViewport(0,0,B,x)},this.getCurrentViewport=function(B){return B.copy(M)},this.getViewport=function(B){return B.copy(q0)},this.setViewport=function(B,x,c,n){if(B.isVector4)q0.set(B.x,B.y,B.z,B.w);else q0.set(B,x,c,n);p.viewport(M.copy(q0).multiplyScalar(t).round())},this.getScissor=function(B){return B.copy(G0)},this.setScissor=function(B,x,c,n){if(B.isVector4)G0.set(B.x,B.y,B.z,B.w);else G0.set(B,x,c,n);p.scissor(A.copy(G0).multiplyScalar(t).round())},this.getScissorTest=function(){return S0},this.setScissorTest=function(B){p.setScissorTest(S0=B)},this.setOpaqueSort=function(B){l=B},this.setTransparentSort=function(B){e=B},this.getClearColor=function(B){return B.copy(A0.getClearColor())},this.setClearColor=function(){A0.setClearColor.apply(A0,arguments)},this.getClearAlpha=function(){return A0.getClearAlpha()},this.setClearAlpha=function(){A0.setClearAlpha.apply(A0,arguments)},this.clear=function(B=!0,x=!0,c=!0){let n=0;if(B){let h=!1;if(P!==null){let E0=P.texture.format;h=E0===pQ||E0===gQ||E0===hQ}if(h){let E0=P.texture.type,L0=E0===u9||E0===l6||E0===w7||E0===c6||E0===bQ||E0===xQ,T0=A0.getClearColor(),y0=A0.getClearAlpha(),W0=T0.r,V0=T0.g,x0=T0.b;if(L0)D[0]=W0,D[1]=V0,D[2]=x0,D[3]=y0,w.clearBufferuiv(w.COLOR,0,D);else R[0]=W0,R[1]=V0,R[2]=x0,R[3]=y0,w.clearBufferiv(w.COLOR,0,R)}else n|=w.COLOR_BUFFER_BIT}if(x)n|=w.DEPTH_BUFFER_BIT;if(c)n|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(n)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",J0,!1),Q.removeEventListener("webglcontextrestored",K0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),A0.dispose(),_0.dispose(),P0.dispose(),$0.dispose(),S.dispose(),z.dispose(),U0.dispose(),n0.dispose(),R8.dispose(),a.dispose(),O0.dispose(),O0.removeEventListener("sessionstart",c8),O0.removeEventListener("sessionend",M6),w8.stop()};function J0(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function K0(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let B=I0.autoReset,x=R0.enabled,c=R0.autoUpdate,n=R0.needsUpdate,h=R0.type;b(),I0.autoReset=B,R0.enabled=x,R0.autoUpdate=c,R0.needsUpdate=n,R0.type=h}function w0(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function B0(B){let x=B.target;x.removeEventListener("dispose",B0),s0(x)}function s0(B){q8(B),$0.remove(B)}function q8(B){let x=$0.get(B).programs;if(x!==void 0){if(x.forEach(function(c){a.releaseProgram(c)}),B.isShaderMaterial)a.releaseShaderCache(B)}}this.renderBufferDirect=function(B,x,c,n,h,E0){if(x===null)x=v0;let L0=h.isMesh&&h.matrixWorld.determinant()<0,T0=d7(B,x,c,n,h);p.setMaterial(n,L0);let y0=c.index,W0=1;if(n.wireframe===!0){if(y0=Z0.getWireframeAttribute(c),y0===void 0)return;W0=2}let V0=c.drawRange,x0=c.attributes.position,a0=V0.start*W0,Q8=(V0.start+V0.count)*W0;if(E0!==null)a0=Math.max(a0,E0.start*W0),Q8=Math.min(Q8,(E0.start+E0.count)*W0);if(y0!==null)a0=Math.max(a0,0),Q8=Math.min(Q8,y0.count);else if(x0!==void 0&&x0!==null)a0=Math.max(a0,0),Q8=Math.min(Q8,x0.count);let E8=Q8-a0;if(E8<0||E8===1/0)return;n0.setup(h,n,T0,c,y0);let W8,$8=h0;if(y0!==null)W8=g.get(y0),$8=j0,$8.setIndex(W8);if(h.isMesh)if(n.wireframe===!0)p.setLineWidth(n.wireframeLinewidth*X0()),$8.setMode(w.LINES);else $8.setMode(w.TRIANGLES);else if(h.isLine){let m0=n.linewidth;if(m0===void 0)m0=1;if(p.setLineWidth(m0*X0()),h.isLineSegments)$8.setMode(w.LINES);else if(h.isLineLoop)$8.setMode(w.LINE_LOOP);else $8.setMode(w.LINE_STRIP)}else if(h.isPoints)$8.setMode(w.POINTS);else if(h.isSprite)$8.setMode(w.TRIANGLES);if(h.isBatchedMesh)if(h._multiDrawInstances!==null)$8.renderMultiDrawInstances(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount,h._multiDrawInstances);else if(!Q0.get("WEBGL_multi_draw")){let{_multiDrawStarts:m0,_multiDrawCounts:M8,_multiDrawCount:e0}=h,P8=y0?g.get(y0).bytesPerElement:1,k9=$0.get(n).currentProgram.getUniforms();for(let f8=0;f8<e0;f8++)k9.setValue(w,"_gl_DrawID",f8),$8.render(m0[f8]/P8,M8[f8])}else $8.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)$8.renderInstances(a0,E8,h.count);else if(c.isInstancedBufferGeometry){let m0=c._maxInstanceCount!==void 0?c._maxInstanceCount:1/0,M8=Math.min(c.instanceCount,m0);$8.renderInstances(a0,E8,M8)}else $8.render(a0,E8)};function G8(B,x,c){if(B.transparent===!0&&B.side===g8&&B.forceSinglePass===!1)B.side=l8,B.needsUpdate=!0,a9(B,x,c),B.side=g6,B.needsUpdate=!0,a9(B,x,c),B.side=g8;else a9(B,x,c)}this.compile=function(B,x,c=null){if(c===null)c=B;if(F=P0.get(c),F.init(x),_.push(F),c.traverseVisible(function(h){if(h.isLight&&h.layers.test(x.layers)){if(F.pushLight(h),h.castShadow)F.pushShadow(h)}}),B!==c)B.traverseVisible(function(h){if(h.isLight&&h.layers.test(x.layers)){if(F.pushLight(h),h.castShadow)F.pushShadow(h)}});F.setupLights();let n=new Set;return B.traverse(function(h){if(!(h.isMesh||h.isPoints||h.isLine||h.isSprite))return;let E0=h.material;if(E0)if(Array.isArray(E0))for(let L0=0;L0<E0.length;L0++){let T0=E0[L0];G8(T0,c,h),n.add(T0)}else G8(E0,c,h),n.add(E0)}),_.pop(),F=null,n},this.compileAsync=function(B,x,c=null){let n=this.compile(B,x,c);return new Promise((h)=>{function E0(){if(n.forEach(function(L0){if($0.get(L0).currentProgram.isReady())n.delete(L0)}),n.size===0){h(B);return}setTimeout(E0,10)}if(Q0.get("KHR_parallel_shader_compile")!==null)E0();else setTimeout(E0,10)})};let l0=null;function j8(B){if(l0)l0(B)}function c8(){w8.stop()}function M6(){w8.start()}let w8=new RU;if(w8.setAnimationLoop(j8),typeof self!=="undefined")w8.setContext(self);this.setAnimationLoop=function(B){l0=B,O0.setAnimationLoop(B),B===null?w8.stop():w8.start()},O0.addEventListener("sessionstart",c8),O0.addEventListener("sessionend",M6),this.render=function(B,x){if(x!==void 0&&x.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(x.parent===null&&x.matrixWorldAutoUpdate===!0)x.updateMatrixWorld();if(O0.enabled===!0&&O0.isPresenting===!0){if(O0.cameraAutoUpdate===!0)O0.updateCamera(x);x=O0.getCamera()}if(B.isScene===!0)B.onBeforeRender(G,B,x,P);if(F=P0.get(B,_.length),F.init(x),_.push(F),N0.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),s.setFromProjectionMatrix(N0),M0=this.localClippingEnabled,Y0=d0.init(this.clippingPlanes,M0),V=_0.get(B,H.length),V.init(),H.push(V),O0.enabled===!0&&O0.isPresenting===!0){let E0=G.xr.getDepthSensingMesh();if(E0!==null)o9(E0,x,-1/0,G.sortObjects)}if(o9(B,x,0,G.sortObjects),V.finish(),G.sortObjects===!0)V.sort(l,e);if(r=O0.enabled===!1||O0.isPresenting===!1||O0.hasDepthSensing()===!1,r)A0.addToRenderList(V,B);if(this.info.render.frame++,Y0===!0)d0.beginShadows();let c=F.state.shadowsArray;if(R0.render(c,B,x),Y0===!0)d0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:n,transmissive:h}=V;if(F.setupLights(),x.isArrayCamera){let E0=x.cameras;if(h.length>0)for(let L0=0,T0=E0.length;L0<T0;L0++){let y0=E0[L0];K7(n,h,B,y0)}if(r)A0.render(B);for(let L0=0,T0=E0.length;L0<T0;L0++){let y0=E0[L0];k6(V,B,y0,y0.viewport)}}else{if(h.length>0)K7(n,h,B,x);if(r)A0.render(B);k6(V,B,x)}if(P!==null&&I===0)k0.updateMultisampleRenderTarget(P),k0.updateRenderTargetMipmap(P);if(B.isScene===!0)B.onAfterRender(G,B,x);if(n0.resetDefaultState(),y=-1,k=null,_.pop(),_.length>0){if(F=_[_.length-1],Y0===!0)d0.setGlobalState(G.clippingPlanes,F.state.camera)}else F=null;if(H.pop(),H.length>0)V=H[H.length-1];else V=null};function o9(B,x,c,n){if(B.visible===!1)return;if(B.layers.test(x.layers)){if(B.isGroup)c=B.renderOrder;else if(B.isLOD){if(B.autoUpdate===!0)B.update(x)}else if(B.isLight){if(F.pushLight(B),B.castShadow)F.pushShadow(B)}else if(B.isSprite){if(!B.frustumCulled||s.intersectsSprite(B)){if(n)b0.setFromMatrixPosition(B.matrixWorld).applyMatrix4(N0);let L0=U0.update(B),T0=B.material;if(T0.visible)V.push(B,L0,T0,c,b0.z,null)}}else if(B.isMesh||B.isLine||B.isPoints){if(!B.frustumCulled||s.intersectsObject(B)){let L0=U0.update(B),T0=B.material;if(n){if(B.boundingSphere!==void 0){if(B.boundingSphere===null)B.computeBoundingSphere();b0.copy(B.boundingSphere.center)}else{if(L0.boundingSphere===null)L0.computeBoundingSphere();b0.copy(L0.boundingSphere.center)}b0.applyMatrix4(B.matrixWorld).applyMatrix4(N0)}if(Array.isArray(T0)){let y0=L0.groups;for(let W0=0,V0=y0.length;W0<V0;W0++){let x0=y0[W0],a0=T0[x0.materialIndex];if(a0&&a0.visible)V.push(B,L0,a0,c,b0.z,x0)}}else if(T0.visible)V.push(B,L0,T0,c,b0.z,null)}}}let E0=B.children;for(let L0=0,T0=E0.length;L0<T0;L0++)o9(E0[L0],x,c,n)}function k6(B,x,c,n){let{opaque:h,transmissive:E0,transparent:L0}=B;if(F.setupLightsView(c),Y0===!0)d0.setGlobalState(G.clippingPlanes,c);if(n)p.viewport(M.copy(n));if(h.length>0)D9(h,x,c);if(E0.length>0)D9(E0,x,c);if(L0.length>0)D9(L0,x,c);p.buffers.depth.setTest(!0),p.buffers.depth.setMask(!0),p.buffers.color.setMask(!0),p.setPolygonOffset(!1)}function K7(B,x,c,n){if((c.isScene===!0?c.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[n.id]===void 0)F.state.transmissionRenderTarget[n.id]=new T9(1,1,{generateMipmaps:!0,type:Q0.has("EXT_color_buffer_half_float")||Q0.has("EXT_color_buffer_float")?P7:u9,minFilter:u6,samples:4,stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Z8.workingColorSpace});let E0=F.state.transmissionRenderTarget[n.id],L0=n.viewport||M;E0.setSize(L0.z*G.transmissionResolutionScale,L0.w*G.transmissionResolutionScale);let T0=G.getRenderTarget();if(G.setRenderTarget(E0),G.getClearColor(f),m=G.getClearAlpha(),m<1)G.setClearColor(16777215,0.5);if(G.clear(),r)A0.render(c);let y0=G.toneMapping;G.toneMapping=P9;let W0=n.viewport;if(n.viewport!==void 0)n.viewport=void 0;if(F.setupLightsView(n),Y0===!0)d0.setGlobalState(G.clippingPlanes,n);if(D9(B,c,n),k0.updateMultisampleRenderTarget(E0),k0.updateRenderTargetMipmap(E0),Q0.has("WEBGL_multisampled_render_to_texture")===!1){let V0=!1;for(let x0=0,a0=x.length;x0<a0;x0++){let Q8=x[x0],E8=Q8.object,W8=Q8.geometry,$8=Q8.material,m0=Q8.group;if($8.side===g8&&E8.layers.test(n.layers)){let M8=$8.side;$8.side=l8,$8.needsUpdate=!0,Z7(E8,c,n,W8,$8,m0),$8.side=M8,$8.needsUpdate=!0,V0=!0}}if(V0===!0)k0.updateMultisampleRenderTarget(E0),k0.updateRenderTargetMipmap(E0)}if(G.setRenderTarget(T0),G.setClearColor(f,m),W0!==void 0)n.viewport=W0;G.toneMapping=y0}function D9(B,x,c){let n=x.isScene===!0?x.overrideMaterial:null;for(let h=0,E0=B.length;h<E0;h++){let L0=B[h],T0=L0.object,y0=L0.geometry,W0=n===null?L0.material:n,V0=L0.group;if(T0.layers.test(c.layers))Z7(T0,x,c,y0,W0,V0)}}function Z7(B,x,c,n,h,E0){if(B.onBeforeRender(G,x,c,n,h,E0),B.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),h.onBeforeRender(G,x,c,n,B,E0),h.transparent===!0&&h.side===g8&&h.forceSinglePass===!1)h.side=l8,h.needsUpdate=!0,G.renderBufferDirect(c,x,n,h,B,E0),h.side=g6,h.needsUpdate=!0,G.renderBufferDirect(c,x,n,h,B,E0),h.side=g8;else G.renderBufferDirect(c,x,n,h,B,E0);B.onAfterRender(G,x,c,n,h,E0)}function a9(B,x,c){if(x.isScene!==!0)x=v0;let n=$0.get(B),h=F.state.lights,E0=F.state.shadowsArray,L0=h.state.version,T0=a.getParameters(B,h.state,E0,x,c),y0=a.getProgramCacheKey(T0),W0=n.programs;if(n.environment=B.isMeshStandardMaterial?x.environment:null,n.fog=x.fog,n.envMap=(B.isMeshStandardMaterial?z:S).get(B.envMap||n.environment),n.envMapRotation=n.environment!==null&&B.envMap===null?x.environmentRotation:B.envMapRotation,W0===void 0)B.addEventListener("dispose",B0),W0=new Map,n.programs=W0;let V0=W0.get(y0);if(V0!==void 0){if(n.currentProgram===V0&&n.lightsStateVersion===L0)return z6(B,T0),V0}else T0.uniforms=a.getUniforms(B),B.onBeforeCompile(T0,G),V0=a.acquireProgram(T0,y0),W0.set(y0,V0),n.uniforms=T0.uniforms;let x0=n.uniforms;if(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)x0.clippingPlanes=d0.uniform;if(z6(B,T0),n.needsLights=e8(B),n.lightsStateVersion=L0,n.needsLights)x0.ambientLightColor.value=h.state.ambient,x0.lightProbe.value=h.state.probe,x0.directionalLights.value=h.state.directional,x0.directionalLightShadows.value=h.state.directionalShadow,x0.spotLights.value=h.state.spot,x0.spotLightShadows.value=h.state.spotShadow,x0.rectAreaLights.value=h.state.rectArea,x0.ltc_1.value=h.state.rectAreaLTC1,x0.ltc_2.value=h.state.rectAreaLTC2,x0.pointLights.value=h.state.point,x0.pointLightShadows.value=h.state.pointShadow,x0.hemisphereLights.value=h.state.hemi,x0.directionalShadowMap.value=h.state.directionalShadowMap,x0.directionalShadowMatrix.value=h.state.directionalShadowMatrix,x0.spotShadowMap.value=h.state.spotShadowMap,x0.spotLightMatrix.value=h.state.spotLightMatrix,x0.spotLightMap.value=h.state.spotLightMap,x0.pointShadowMap.value=h.state.pointShadowMap,x0.pointShadowMatrix.value=h.state.pointShadowMatrix;return n.currentProgram=V0,n.uniformsList=null,V0}function U7(B){if(B.uniformsList===null){let x=B.currentProgram.getUniforms();B.uniformsList=h7.seqWithValue(x.seq,B.uniforms)}return B.uniformsList}function z6(B,x){let c=$0.get(B);c.outputColorSpace=x.outputColorSpace,c.batching=x.batching,c.batchingColor=x.batchingColor,c.instancing=x.instancing,c.instancingColor=x.instancingColor,c.instancingMorph=x.instancingMorph,c.skinning=x.skinning,c.morphTargets=x.morphTargets,c.morphNormals=x.morphNormals,c.morphColors=x.morphColors,c.morphTargetsCount=x.morphTargetsCount,c.numClippingPlanes=x.numClippingPlanes,c.numIntersection=x.numClipIntersection,c.vertexAlphas=x.vertexAlphas,c.vertexTangents=x.vertexTangents,c.toneMapping=x.toneMapping}function d7(B,x,c,n,h){if(x.isScene!==!0)x=v0;k0.resetTextureUnits();let E0=x.fog,L0=n.isMeshStandardMaterial?x.environment:null,T0=P===null?G.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:T7,y0=(n.isMeshStandardMaterial?z:S).get(n.envMap||L0),W0=n.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,V0=!!c.attributes.tangent&&(!!n.normalMap||n.anisotropy>0),x0=!!c.morphAttributes.position,a0=!!c.morphAttributes.normal,Q8=!!c.morphAttributes.color,E8=P9;if(n.toneMapped){if(P===null||P.isXRRenderTarget===!0)E8=G.toneMapping}let W8=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,$8=W8!==void 0?W8.length:0,m0=$0.get(n),M8=F.state.lights;if(Y0===!0){if(M0===!0||B!==k){let A8=B===k&&n.id===y;d0.setState(n,B,A8)}}let e0=!1;if(n.version===m0.__version){if(m0.needsLights&&m0.lightsStateVersion!==M8.state.version)e0=!0;else if(m0.outputColorSpace!==T0)e0=!0;else if(h.isBatchedMesh&&m0.batching===!1)e0=!0;else if(!h.isBatchedMesh&&m0.batching===!0)e0=!0;else if(h.isBatchedMesh&&m0.batchingColor===!0&&h.colorTexture===null)e0=!0;else if(h.isBatchedMesh&&m0.batchingColor===!1&&h.colorTexture!==null)e0=!0;else if(h.isInstancedMesh&&m0.instancing===!1)e0=!0;else if(!h.isInstancedMesh&&m0.instancing===!0)e0=!0;else if(h.isSkinnedMesh&&m0.skinning===!1)e0=!0;else if(!h.isSkinnedMesh&&m0.skinning===!0)e0=!0;else if(h.isInstancedMesh&&m0.instancingColor===!0&&h.instanceColor===null)e0=!0;else if(h.isInstancedMesh&&m0.instancingColor===!1&&h.instanceColor!==null)e0=!0;else if(h.isInstancedMesh&&m0.instancingMorph===!0&&h.morphTexture===null)e0=!0;else if(h.isInstancedMesh&&m0.instancingMorph===!1&&h.morphTexture!==null)e0=!0;else if(m0.envMap!==y0)e0=!0;else if(n.fog===!0&&m0.fog!==E0)e0=!0;else if(m0.numClippingPlanes!==void 0&&(m0.numClippingPlanes!==d0.numPlanes||m0.numIntersection!==d0.numIntersection))e0=!0;else if(m0.vertexAlphas!==W0)e0=!0;else if(m0.vertexTangents!==V0)e0=!0;else if(m0.morphTargets!==x0)e0=!0;else if(m0.morphNormals!==a0)e0=!0;else if(m0.morphColors!==Q8)e0=!0;else if(m0.toneMapping!==E8)e0=!0;else if(m0.morphTargetsCount!==$8)e0=!0}else e0=!0,m0.__version=n.version;let P8=m0.currentProgram;if(e0===!0)P8=a9(n,x,h);let k9=!1,f8=!1,y9=!1,O8=P8.getUniforms(),m8=m0.uniforms;if(p.useProgram(P8.program))k9=!0,f8=!0,y9=!0;if(n.id!==y)y=n.id,f8=!0;if(k9||k!==B){if(p.buffers.depth.getReversed())F0.copy(B.projectionMatrix),fZ(F0),bZ(F0),O8.setValue(w,"projectionMatrix",F0);else O8.setValue(w,"projectionMatrix",B.projectionMatrix);O8.setValue(w,"viewMatrix",B.matrixWorldInverse);let T8=O8.map.cameraPosition;if(T8!==void 0)T8.setValue(w,D0.setFromMatrixPosition(B.matrixWorld));if(u.logarithmicDepthBuffer)O8.setValue(w,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2));if(n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshLambertMaterial||n.isMeshBasicMaterial||n.isMeshStandardMaterial||n.isShaderMaterial)O8.setValue(w,"isOrthographic",B.isOrthographicCamera===!0);if(k!==B)k=B,f8=!0,y9=!0}if(h.isSkinnedMesh){O8.setOptional(w,h,"bindMatrix"),O8.setOptional(w,h,"bindMatrixInverse");let A8=h.skeleton;if(A8){if(A8.boneTexture===null)A8.computeBoneTexture();O8.setValue(w,"boneTexture",A8.boneTexture,k0)}}if(h.isBatchedMesh){if(O8.setOptional(w,h,"batchingTexture"),O8.setValue(w,"batchingTexture",h._matricesTexture,k0),O8.setOptional(w,h,"batchingIdTexture"),O8.setValue(w,"batchingIdTexture",h._indirectTexture,k0),O8.setOptional(w,h,"batchingColorTexture"),h._colorsTexture!==null)O8.setValue(w,"batchingColorTexture",h._colorsTexture,k0)}let d8=c.morphAttributes;if(d8.position!==void 0||d8.normal!==void 0||d8.color!==void 0)i0.update(h,c,P8);if(f8||m0.receiveShadow!==h.receiveShadow)m0.receiveShadow=h.receiveShadow,O8.setValue(w,"receiveShadow",h.receiveShadow);if(n.isMeshGouraudMaterial&&n.envMap!==null)m8.envMap.value=y0,m8.flipEnvMap.value=y0.isCubeTexture&&y0.isRenderTargetTexture===!1?-1:1;if(n.isMeshStandardMaterial&&n.envMap===null&&x.environment!==null)m8.envMapIntensity.value=x.environmentIntensity;if(f8){if(O8.setValue(w,"toneMappingExposure",G.toneMappingExposure),m0.needsLights)n8(m8,y9);if(E0&&n.fog===!0)f0.refreshFogUniforms(m8,E0);f0.refreshMaterialUniforms(m8,n,t,d,F.state.transmissionRenderTarget[B.id]),h7.upload(w,U7(m0),m8,k0)}if(n.isShaderMaterial&&n.uniformsNeedUpdate===!0)h7.upload(w,U7(m0),m8,k0),n.uniformsNeedUpdate=!1;if(n.isSpriteMaterial)O8.setValue(w,"center",h.center);if(O8.setValue(w,"modelViewMatrix",h.modelViewMatrix),O8.setValue(w,"normalMatrix",h.normalMatrix),O8.setValue(w,"modelMatrix",h.matrixWorld),n.isShaderMaterial||n.isRawShaderMaterial){let A8=n.uniformsGroups;for(let T8=0,r9=A8.length;T8<r9;T8++){let s8=A8[T8];R8.update(s8,P8),R8.bind(s8,P8)}}return P8}function n8(B,x){B.ambientLightColor.needsUpdate=x,B.lightProbe.needsUpdate=x,B.directionalLights.needsUpdate=x,B.directionalLightShadows.needsUpdate=x,B.pointLights.needsUpdate=x,B.pointLightShadows.needsUpdate=x,B.spotLights.needsUpdate=x,B.spotLightShadows.needsUpdate=x,B.rectAreaLights.needsUpdate=x,B.hemisphereLights.needsUpdate=x}function e8(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(B,x,c){$0.get(B.texture).__webglTexture=x,$0.get(B.depthTexture).__webglTexture=c;let n=$0.get(B);if(n.__hasExternalTextures=!0,n.__autoAllocateDepthBuffer=c===void 0,!n.__autoAllocateDepthBuffer){if(Q0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),n.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(B,x){let c=$0.get(B);c.__webglFramebuffer=x,c.__useDefaultFramebuffer=x===void 0};let Y7=w.createFramebuffer();this.setRenderTarget=function(B,x=0,c=0){P=B,j=x,I=c;let n=!0,h=null,E0=!1,L0=!1;if(B){let y0=$0.get(B);if(y0.__useDefaultFramebuffer!==void 0)p.bindFramebuffer(w.FRAMEBUFFER,null),n=!1;else if(y0.__webglFramebuffer===void 0)k0.setupRenderTarget(B);else if(y0.__hasExternalTextures)k0.rebindTextures(B,$0.get(B.texture).__webglTexture,$0.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let x0=B.depthTexture;if(y0.__boundDepthTexture!==x0){if(x0!==null&&$0.has(x0)&&(B.width!==x0.image.width||B.height!==x0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k0.setupDepthRenderbuffer(B)}}let W0=B.texture;if(W0.isData3DTexture||W0.isDataArrayTexture||W0.isCompressedArrayTexture)L0=!0;let V0=$0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget){if(Array.isArray(V0[x]))h=V0[x][c];else h=V0[x];E0=!0}else if(B.samples>0&&k0.useMultisampledRTT(B)===!1)h=$0.get(B).__webglMultisampledFramebuffer;else if(Array.isArray(V0))h=V0[c];else h=V0;M.copy(B.viewport),A.copy(B.scissor),v=B.scissorTest}else M.copy(q0).multiplyScalar(t).floor(),A.copy(G0).multiplyScalar(t).floor(),v=S0;if(c!==0)h=Y7;if(p.bindFramebuffer(w.FRAMEBUFFER,h)&&n)p.drawBuffers(B,h);if(p.viewport(M),p.scissor(A),p.setScissorTest(v),E0){let y0=$0.get(B.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+x,y0.__webglTexture,c)}else if(L0){let y0=$0.get(B.texture),W0=x;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,y0.__webglTexture,c,W0)}else if(B!==null&&c!==0){let y0=$0.get(B.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,y0.__webglTexture,c)}y=-1},this.readRenderTargetPixels=function(B,x,c,n,h,E0,L0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let T0=$0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&L0!==void 0)T0=T0[L0];if(T0){p.bindFramebuffer(w.FRAMEBUFFER,T0);try{let y0=B.texture,W0=y0.format,V0=y0.type;if(!u.textureFormatReadable(W0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!u.textureTypeReadable(V0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(x>=0&&x<=B.width-n&&(c>=0&&c<=B.height-h))w.readPixels(x,c,n,h,c0.convert(W0),c0.convert(V0),E0)}finally{let y0=P!==null?$0.get(P).__webglFramebuffer:null;p.bindFramebuffer(w.FRAMEBUFFER,y0)}}},this.readRenderTargetPixelsAsync=async function(B,x,c,n,h,E0,L0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let T0=$0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&L0!==void 0)T0=T0[L0];if(T0){let y0=B.texture,W0=y0.format,V0=y0.type;if(!u.textureFormatReadable(W0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!u.textureTypeReadable(V0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(x>=0&&x<=B.width-n&&(c>=0&&c<=B.height-h)){p.bindFramebuffer(w.FRAMEBUFFER,T0);let x0=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,x0),w.bufferData(w.PIXEL_PACK_BUFFER,E0.byteLength,w.STREAM_READ),w.readPixels(x,c,n,h,c0.convert(W0),c0.convert(V0),0);let a0=P!==null?$0.get(P).__webglFramebuffer:null;p.bindFramebuffer(w.FRAMEBUFFER,a0);let Q8=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await vZ(w,Q8,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,x0),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,E0),w.deleteBuffer(x0),w.deleteSync(Q8),E0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,x=null,c=0){if(B.isTexture!==!0)X6("WebGLRenderer: copyFramebufferToTexture function signature has changed."),x=arguments[0]||null,B=arguments[1];let n=Math.pow(2,-c),h=Math.floor(B.image.width*n),E0=Math.floor(B.image.height*n),L0=x!==null?x.x:0,T0=x!==null?x.y:0;k0.setTexture2D(B,0),w.copyTexSubImage2D(w.TEXTURE_2D,c,0,0,L0,T0,h,E0),p.unbindTexture()};let N7=w.createFramebuffer(),_6=w.createFramebuffer();if(this.copyTextureToTexture=function(B,x,c=null,n=null,h=0,E0=null){if(B.isTexture!==!0)X6("WebGLRenderer: copyTextureToTexture function signature has changed."),n=arguments[0]||null,B=arguments[1],x=arguments[2],E0=arguments[3]||0,c=null;if(E0===null)if(h!==0)X6("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),E0=h,h=0;else E0=0;let L0,T0,y0,W0,V0,x0,a0,Q8,E8,W8=B.isCompressedTexture?B.mipmaps[E0]:B.image;if(c!==null)L0=c.max.x-c.min.x,T0=c.max.y-c.min.y,y0=c.isBox3?c.max.z-c.min.z:1,W0=c.min.x,V0=c.min.y,x0=c.isBox3?c.min.z:0;else{let d8=Math.pow(2,-h);if(L0=Math.floor(W8.width*d8),T0=Math.floor(W8.height*d8),B.isDataArrayTexture)y0=W8.depth;else if(B.isData3DTexture)y0=Math.floor(W8.depth*d8);else y0=1;W0=0,V0=0,x0=0}if(n!==null)a0=n.x,Q8=n.y,E8=n.z;else a0=0,Q8=0,E8=0;let $8=c0.convert(x.format),m0=c0.convert(x.type),M8;if(x.isData3DTexture)k0.setTexture3D(x,0),M8=w.TEXTURE_3D;else if(x.isDataArrayTexture||x.isCompressedArrayTexture)k0.setTexture2DArray(x,0),M8=w.TEXTURE_2D_ARRAY;else k0.setTexture2D(x,0),M8=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,x.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,x.unpackAlignment);let e0=w.getParameter(w.UNPACK_ROW_LENGTH),P8=w.getParameter(w.UNPACK_IMAGE_HEIGHT),k9=w.getParameter(w.UNPACK_SKIP_PIXELS),f8=w.getParameter(w.UNPACK_SKIP_ROWS),y9=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,W8.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,W8.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,W0),w.pixelStorei(w.UNPACK_SKIP_ROWS,V0),w.pixelStorei(w.UNPACK_SKIP_IMAGES,x0);let O8=B.isDataArrayTexture||B.isData3DTexture,m8=x.isDataArrayTexture||x.isData3DTexture;if(B.isDepthTexture){let d8=$0.get(B),A8=$0.get(x),T8=$0.get(d8.__renderTarget),r9=$0.get(A8.__renderTarget);p.bindFramebuffer(w.READ_FRAMEBUFFER,T8.__webglFramebuffer),p.bindFramebuffer(w.DRAW_FRAMEBUFFER,r9.__webglFramebuffer);for(let s8=0;s8<y0;s8++){if(O8)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$0.get(B).__webglTexture,h,x0+s8),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$0.get(x).__webglTexture,E0,E8+s8);w.blitFramebuffer(W0,V0,L0,T0,a0,Q8,L0,T0,w.DEPTH_BUFFER_BIT,w.NEAREST)}p.bindFramebuffer(w.READ_FRAMEBUFFER,null),p.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(h!==0||B.isRenderTargetTexture||$0.has(B)){let d8=$0.get(B),A8=$0.get(x);p.bindFramebuffer(w.READ_FRAMEBUFFER,N7),p.bindFramebuffer(w.DRAW_FRAMEBUFFER,_6);for(let T8=0;T8<y0;T8++){if(O8)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,d8.__webglTexture,h,x0+T8);else w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,d8.__webglTexture,h);if(m8)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,A8.__webglTexture,E0,E8+T8);else w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,A8.__webglTexture,E0);if(h!==0)w.blitFramebuffer(W0,V0,L0,T0,a0,Q8,L0,T0,w.COLOR_BUFFER_BIT,w.NEAREST);else if(m8)w.copyTexSubImage3D(M8,E0,a0,Q8,E8+T8,W0,V0,L0,T0);else w.copyTexSubImage2D(M8,E0,a0,Q8,W0,V0,L0,T0)}p.bindFramebuffer(w.READ_FRAMEBUFFER,null),p.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(m8)if(B.isDataTexture||B.isData3DTexture)w.texSubImage3D(M8,E0,a0,Q8,E8,L0,T0,y0,$8,m0,W8.data);else if(x.isCompressedArrayTexture)w.compressedTexSubImage3D(M8,E0,a0,Q8,E8,L0,T0,y0,$8,W8.data);else w.texSubImage3D(M8,E0,a0,Q8,E8,L0,T0,y0,$8,m0,W8);else if(B.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,E0,a0,Q8,L0,T0,$8,m0,W8.data);else if(B.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,E0,a0,Q8,W8.width,W8.height,$8,W8.data);else w.texSubImage2D(w.TEXTURE_2D,E0,a0,Q8,L0,T0,$8,m0,W8);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,e0),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,P8),w.pixelStorei(w.UNPACK_SKIP_PIXELS,k9),w.pixelStorei(w.UNPACK_SKIP_ROWS,f8),w.pixelStorei(w.UNPACK_SKIP_IMAGES,y9),E0===0&&x.generateMipmaps)w.generateMipmap(M8);p.unbindTexture()},this.copyTextureToTexture3D=function(B,x,c=null,n=null,h=0){if(B.isTexture!==!0)X6("WebGLRenderer: copyTextureToTexture3D function signature has changed."),c=arguments[0]||null,n=arguments[1]||null,B=arguments[2],x=arguments[3],h=arguments[4]||0;return X6('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,x,c,n,h)},this.initRenderTarget=function(B){if($0.get(B).__webglFramebuffer===void 0)k0.setupRenderTarget(B)},this.initTexture=function(B){if(B.isCubeTexture)k0.setTextureCube(B,0);else if(B.isData3DTexture)k0.setTexture3D(B,0);else if(B.isDataArrayTexture||B.isCompressedArrayTexture)k0.setTexture2DArray(B,0);else k0.setTexture2D(B,0);p.unbindTexture()},this.resetState=function(){j=0,I=0,P=null,p.reset(),n0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jZ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=Z8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=Z8._getUnpackColorSpace()}}var PU={type:"change"},QK={type:"start"},TU={type:"end"},eJ=new j7,AU=new N9,rq=Math.cos(70*V$.DEG2RAD),C8=new C,o8=2*Math.PI,X8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},JK=0.000001;class $K extends sJ{constructor(J,Q=null){super(J,Q);if(this.state=X8.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:p9.ROTATE,MIDDLE:p9.DOLLY,RIGHT:p9.PAN},this.touches={ONE:m9.ROTATE,TWO:m9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new q9,this._lastTargetPosition=new C,this._quat=new q9().setFromUnitVectors(J.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new b7,this._sphericalDelta=new b7,this._scale=1,this._panOffset=new C,this._rotateStart=new H0,this._rotateEnd=new H0,this._rotateDelta=new H0,this._panStart=new H0,this._panEnd=new H0,this._panDelta=new H0,this._dollyStart=new H0,this._dollyEnd=new H0,this._dollyDelta=new H0,this._dollyDirection=new C,this._mouse=new H0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=eq.bind(this),this._onPointerDown=tq.bind(this),this._onPointerUp=JE.bind(this),this._onContextMenu=NE.bind(this),this._onMouseWheel=KE.bind(this),this._onKeyDown=ZE.bind(this),this._onTouchStart=UE.bind(this),this._onTouchMove=YE.bind(this),this._onMouseDown=QE.bind(this),this._onMouseMove=$E.bind(this),this._interceptControlDown=XE.bind(this),this._interceptControlUp=qE.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(PU),this.update(),this.state=X8.NONE}update(J=null){let Q=this.object.position;if(C8.copy(Q).sub(this.target),C8.applyQuaternion(this._quat),this._spherical.setFromVector3(C8),this.autoRotate&&this.state===X8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,K=this.maxAzimuthAngle;if(isFinite($)&&isFinite(K)){if($<-Math.PI)$+=o8;else if($>Math.PI)$-=o8;if(K<-Math.PI)K+=o8;else if(K>Math.PI)K-=o8;if($<=K)this._spherical.theta=Math.max($,Math.min(K,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+K)/2?Math.max($,this._spherical.theta):Math.min(K,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let Z=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let U=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),Z=U!=this._spherical.radius}if(C8.setFromSpherical(this._spherical),C8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(C8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let U=null;if(this.object.isPerspectiveCamera){let Y=C8.length();U=this._clampDistance(Y*this._scale);let N=Y-U;this.object.position.addScaledVector(this._dollyDirection,N),this.object.updateMatrixWorld(),Z=!!N}else if(this.object.isOrthographicCamera){let Y=new C(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let N=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),Z=N!==this.object.zoom;let q=new C(this._mouse.x,this._mouse.y,0);q.unproject(this.object),this.object.position.sub(q).add(Y),this.object.updateMatrixWorld(),U=C8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(U!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(U).add(this.object.position);else if(eJ.origin.copy(this.object.position),eJ.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(eJ.direction))<rq)this.object.lookAt(this.target);else AU.setFromNormalAndCoplanarPoint(this.object.up,this.target),eJ.intersectPlane(AU,this.target)}else if(this.object.isOrthographicCamera){let U=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),U!==this.object.zoom)this.object.updateProjectionMatrix(),Z=!0}if(this._scale=1,this._performCursorZoom=!1,Z||this._lastPosition.distanceToSquared(this.object.position)>JK||8*(1-this._lastQuaternion.dot(this.object.quaternion))>JK||this._lastTargetPosition.distanceToSquared(this.target)>JK)return this.dispatchEvent(PU),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return o8/60*this.autoRotateSpeed*J;else return o8/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){C8.setFromMatrixColumn(Q,0),C8.multiplyScalar(-J),this._panOffset.add(C8)}_panUp(J,Q){if(this.screenSpacePanning===!0)C8.setFromMatrixColumn(Q,1);else C8.setFromMatrixColumn(Q,0),C8.crossVectors(this.object.up,C8);C8.multiplyScalar(J),this._panOffset.add(C8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let K=this.object.position;C8.copy(K).sub(this.target);let Z=C8.length();Z*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*Z/$.clientHeight,this.object.matrix),this._panUp(2*Q*Z/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),K=J-$.left,Z=Q-$.top,U=$.width,Y=$.height;this._mouse.x=K/U*2-1,this._mouse.y=-(Z/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(o8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(o8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(o8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-o8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(o8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-o8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._rotateStart.set($,K)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panStart.set($,K)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,Z=Math.sqrt($*$+K*K);this._dollyStart.set(0,Z)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),K=0.5*(J.pageX+$.x),Z=0.5*(J.pageY+$.y);this._rotateEnd.set(K,Z)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(o8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(o8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panEnd.set($,K)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,Z=Math.sqrt($*$+K*K);this._dollyEnd.set(0,Z),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let U=(J.pageX+Q.x)*0.5,Y=(J.pageY+Q.y)*0.5;this._updateZoomParameters(U,Y)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new H0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function tq(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function eq(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function JE(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(TU),this.state=X8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function QE(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case p9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=X8.DOLLY;break;case p9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=X8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=X8.ROTATE}break;case p9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=X8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=X8.PAN}break;default:this.state=X8.NONE}if(this.state!==X8.NONE)this.dispatchEvent(QK)}function $E(J){switch(this.state){case X8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case X8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case X8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function KE(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==X8.NONE)return;J.preventDefault(),this.dispatchEvent(QK),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(TU)}function ZE(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function UE(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case m9.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=X8.TOUCH_ROTATE;break;case m9.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=X8.TOUCH_PAN;break;default:this.state=X8.NONE}break;case 2:switch(this.touches.TWO){case m9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=X8.TOUCH_DOLLY_PAN;break;case m9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=X8.TOUCH_DOLLY_ROTATE;break;default:this.state=X8.NONE}break;default:this.state=X8.NONE}if(this.state!==X8.NONE)this.dispatchEvent(QK)}function YE(J){switch(this._trackPointer(J),this.state){case X8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case X8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case X8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case X8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=X8.NONE}}function NE(J){if(this.enabled===!1)return;J.preventDefault()}function XE(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function qE(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class KK extends i6{constructor(){super();let J=new o;J.deleteAttribute("uv");let Q=new g0({side:l8}),$=new g0,K=new V9(16777215,900,28,2);K.position.set(0.418,16.199,0.3),this.add(K);let Z=new T(J,Q);Z.position.set(-0.757,13.219,0.717),Z.scale.set(31.713,28.305,28.591),this.add(Z);let U=new T(J,$);U.position.set(-10.906,2.009,1.846),U.rotation.set(0,-0.195,0),U.scale.set(2.328,7.905,4.651),this.add(U);let Y=new T(J,$);Y.position.set(-5.607,-0.754,-0.758),Y.rotation.set(0,0.994,0),Y.scale.set(1.97,1.534,3.955),this.add(Y);let N=new T(J,$);N.position.set(6.167,0.857,7.803),N.rotation.set(0,0.561,0),N.scale.set(3.927,6.285,3.687),this.add(N);let q=new T(J,$);q.position.set(-2.017,0.018,6.124),q.rotation.set(0,0.333,0),q.scale.set(2.002,4.566,2.064),this.add(q);let X=new T(J,$);X.position.set(2.291,-0.756,-2.621),X.rotation.set(0,-0.286,0),X.scale.set(1.546,1.552,1.496),this.add(X);let E=new T(J,$);E.position.set(-2.193,-0.369,-5.547),E.rotation.set(0,0.516,0),E.scale.set(3.875,3.487,2.986),this.add(E);let W=new T(J,$7(50));W.position.set(-16.116,14.37,8.208),W.scale.set(0.1,2.428,2.739),this.add(W);let O=new T(J,$7(50));O.position.set(-16.109,18.021,-8.207),O.scale.set(0.1,2.425,2.751),this.add(O);let D=new T(J,$7(17));D.position.set(14.904,12.198,-1.832),D.scale.set(0.15,4.265,6.331),this.add(D);let R=new T(J,$7(43));R.position.set(-0.462,8.89,14.52),R.scale.set(4.38,5.441,0.088),this.add(R);let V=new T(J,$7(20));V.position.set(3.235,11.486,-12.541),V.scale.set(2.5,2,0.1),this.add(V);let F=new T(J,$7(100));F.position.set(0,20,0),F.scale.set(1,0.1,1),this.add(F)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function $7(J){let Q=new s6;return Q.color.setScalar(J),Q}function jU(J,Q=!1){let $=J[0].index!==null,K=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),U={},Y={},N=J[0].morphTargetsRelative,q=new I8,X=0;for(let E=0;E<J.length;++E){let W=J[E],O=0;if($!==(W.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let D in W.attributes){if(!K.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have compatible attributes; make sure "'+D+'" attribute exists among all geometries, or in none of them.'),null;if(U[D]===void 0)U[D]=[];U[D].push(W.attributes[D]),O++}if(O!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of attributes."),null;if(N!==W.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let D in W.morphAttributes){if(!Z.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+".  .morphAttributes must be consistent throughout all geometries."),null;if(Y[D]===void 0)Y[D]=[];Y[D].push(W.morphAttributes[D])}if(Q){let D;if($)D=W.index.count;else if(W.attributes.position!==void 0)D=W.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". The geometry must have either an index or a position attribute"),null;q.addGroup(X,D,E),X+=D}}if($){let E=0,W=[];for(let O=0;O<J.length;++O){let D=J[O].index;for(let R=0;R<D.count;++R)W.push(D.getX(R)+E);E+=J[O].attributes.position.count}q.setIndex(W)}for(let E in U){let W=SU(U[E]);if(!W)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" attribute."),null;q.setAttribute(E,W)}for(let E in Y){let W=Y[E][0].length;if(W===0)break;q.morphAttributes=q.morphAttributes||{},q.morphAttributes[E]=[];for(let O=0;O<W;++O){let D=[];for(let V=0;V<Y[E].length;++V)D.push(Y[E][V][O]);let R=SU(D);if(!R)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" morphAttribute."),null;q.morphAttributes[E].push(R)}}return q}function SU(J){let Q,$,K,Z=-1,U=0;for(let X=0;X<J.length;++X){let E=J[X];if(Q===void 0)Q=E.array.constructor;if(Q!==E.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=E.itemSize;if($!==E.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(K===void 0)K=E.normalized;if(K!==E.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(Z===-1)Z=E.gpuType;if(Z!==E.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;U+=E.count*$}let Y=new Q(U),N=new i8(Y,$,K),q=0;for(let X=0;X<J.length;++X){let E=J[X];if(E.isInterleavedBufferAttribute){let W=q/$;for(let O=0,D=E.count;O<D;O++)for(let R=0;R<$;R++){let V=E.getComponent(O,R);N.setComponent(O+W,R,V)}}else Y.set(E.array,q);q+=E.count*$}if(Z!==void 0)N.gpuType=Z;return N}function m7(J,Q=[]){J.updateMatrixWorld(!0);let $=J.matrixWorld.clone().invert(),K=new Set;for(let E of Q){if(!E)continue;E.traverse((W)=>K.add(W))}let Z=new Map;J.traverse((E)=>{if(!E.isMesh||K.has(E))return;if(Array.isArray(E.material))return;if(E.matrixWorld.determinant()<0)return;let W=`${E.material.uuid}|${E.castShadow?1:0}|${E.receiveShadow?1:0}`,O=Z.get(W);if(!O)O={material:E.material,castShadow:E.castShadow,receiveShadow:E.receiveShadow,meshes:[]},Z.set(W,O);O.meshes.push(E)});let U=new p0;U.name="MergedStaticGeometry",J.add(U);let Y=new Set,N=new D8;for(let E of Z.values()){if(E.meshes.length<2)continue;let W=[],O=!0;for(let V of E.meshes){if(!V.geometry||!V.geometry.attributes?.position){O=!1;break}let F=V.geometry.index?V.geometry.toNonIndexed():V.geometry.clone();if(!F.attributes.normal)F.computeVertexNormals();if(!F.attributes.uv)F.setAttribute("uv",new K8(new Float32Array(F.attributes.position.count*2),2));for(let H of Object.keys(F.attributes))if(H!=="position"&&H!=="normal"&&H!=="uv")F.deleteAttribute(H);F.morphAttributes={},N.multiplyMatrices($,V.matrixWorld),F.applyMatrix4(N),W.push(F)}if(!O||W.length<2){for(let V of W)V.dispose();continue}let D=jU(W,!1);for(let V of W)V.dispose();if(!D)continue;let R=new T(D,E.material);R.castShadow=E.castShadow,R.receiveShadow=E.receiveShadow,U.add(R);for(let V of E.meshes)V.parent?.remove(V),Y.add(V.geometry)}let q=new Set;J.traverse((E)=>{if(E.isMesh&&E.geometry)q.add(E.geometry)});for(let E of Y)if(!q.has(E))E.dispose();function X(E){if(!E.children||E.children.length===0)return;for(let W=E.children.length-1;W>=0;W--){let O=E.children[W];if(X(O),O.isGroup&&O!==U&&!K.has(O)&&O.children.length===0)E.remove(O)}}X(J),J.updateMatrixWorld(!0),J.traverse((E)=>{if(E.isMesh||E.isGroup)E.matrixAutoUpdate=!1})}var EE=["map","bumpMap","roughnessMap","normalMap","emissiveMap","alphaMap"];function JQ(J){if(!J)return;let Q=new Set,$=new Set,K=new Set;J.traverse((Z)=>{if(Z.geometry)Q.add(Z.geometry);if(Z.material){let U=Array.isArray(Z.material)?Z.material:[Z.material];for(let Y of U){if(!Y)continue;$.add(Y);for(let N of EE)if(Y[N]&&typeof Y[N].dispose==="function")K.add(Y[N])}}if(Z.isLight&&Z.shadow&&Z.shadow.map)Z.shadow.map.dispose(),Z.shadow.map=null}),J.parent?.remove(J);for(let Z of K)Z.dispose();for(let Z of $)Z.dispose();for(let Z of Q)Z.dispose()}function M9(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function v8(J,Q=1,$=1,K=!0){let Z=new bJ(J);if(Z.wrapS=B7,Z.wrapT=B7,Z.repeat.set(Q,$),Z.anisotropy=8,K)Z.colorSpace=n6;return Z.needsUpdate=!0,Z}function yU(){let $=document.createElement("canvas");$.width=1024,$.height=512;let K=$.getContext("2d"),Z=document.createElement("canvas");Z.width=1024,Z.height=512;let U=Z.getContext("2d"),Y=M9(4021),N=K.createLinearGradient(0,0,1024,512);N.addColorStop(0,"#9c5227"),N.addColorStop(0.28,"#be6b35"),N.addColorStop(0.55,"#8e451e"),N.addColorStop(0.82,"#c57239"),N.addColorStop(1,"#984d23"),K.fillStyle=N,K.fillRect(0,0,1024,512),U.fillStyle="#4c4c4c",U.fillRect(0,0,1024,512);for(let q=0;q<4;q++){let X=q*512/4,E=128,W=(Y()-0.5)*26;K.fillStyle=W>0?`rgba(255,180,105,${W/255})`:`rgba(38,14,4,${-W/255})`,K.fillRect(0,X,1024,128)}for(let q=0;q<512;q+=2){let X=0.005+Y()*0.004,E=2+Y()*6,W=Y()*Math.PI*2,O=Y()>0.42,D=0.05+Y()*0.16;K.strokeStyle=O?`rgba(42, 16, 6, ${D})`:`rgba(240, 158, 86, ${D*0.85})`,K.lineWidth=1+Y()*2.2,K.beginPath();for(let R=0;R<=1024;R+=24){let V=q+Math.sin(R*X+W)*E;if(R===0)K.moveTo(R,V);else K.lineTo(R,V)}K.stroke(),U.strokeStyle=O?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",U.lineWidth=1.5,U.beginPath();for(let R=0;R<=1024;R+=32){let V=q+Math.sin(R*X+W)*E;if(R===0)U.moveTo(R,V);else U.lineTo(R,V)}U.stroke()}for(let q=0;q<7;q++){let X=80+Y()*864,E=40+Y()*432,W=18+Y()*34,O=7+Y()*13,D=K.createRadialGradient(X,E,1,X,E,W);D.addColorStop(0,"rgba(34, 12, 4, 0.72)"),D.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),D.addColorStop(1,"rgba(66, 26, 9, 0)"),K.save(),K.translate(X,E),K.scale(1,O/W),K.fillStyle=D,K.beginPath(),K.arc(0,0,W,0,Math.PI*2),K.fill(),K.restore()}return{map:v8($,1,1,!0),roughnessMap:v8(Z,1,1,!1)}}function QQ(){let $=document.createElement("canvas");$.width=512,$.height=512;let K=$.getContext("2d"),Z=M9(8842),U=K.createLinearGradient(0,0,512,512);U.addColorStop(0,"#c8b6a2"),U.addColorStop(0.5,"#d5c4b0"),U.addColorStop(1,"#bda893"),K.fillStyle=U,K.fillRect(0,0,512,512);for(let q=0;q<240;q++){let X=Z()*512,E=0.04+Z()*0.1;K.strokeStyle=Z()>0.45?`rgba(115, 92, 70, ${E})`:`rgba(248, 238, 224, ${E})`,K.lineWidth=0.8+Z()*2.5,K.beginPath(),K.moveTo(0,X),K.bezierCurveTo(168.96,X+(Z()-0.5)*14,337.92,X+(Z()-0.5)*14,512,X+(Z()-0.5)*6),K.stroke()}let Y=K.getImageData(0,0,512,512),N=Y.data;for(let q=0;q<2800;q++){let X=Math.floor(Z()*511),E=Math.floor(Z()*511),W=Z()>0.5,O=W?255:95,D=W?248:78,R=W?238:62,V=W?0.05:0.06,F=1-V;for(let H=0;H<2;H++)for(let _=0;_<2;_++){let G=((E+H)*512+(X+_))*4;N[G]=N[G]*F+O*V,N[G+1]=N[G+1]*F+D*V,N[G+2]=N[G+2]*F+R*V}}return K.putImageData(Y,0,0),{map:v8($,2,2,!0)}}function vU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let Z=K.getContext("2d"),U=M9(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let E=0;E<60;E++){let W=U()*512,O=U()*512,D=36+U()*90,R=$.createRadialGradient(W,O,2,W,O,D),V=U()>0.45;R.addColorStop(0,V?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),R.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=R,$.beginPath(),$.arc(W,O,D,0,Math.PI*2),$.fill()}Z.fillStyle="#808080",Z.fillRect(0,0,512,512);let Y=$.getImageData(0,0,512,512),N=Z.getImageData(0,0,512,512),q=Y.data,X=N.data;for(let E=0;E<24000;E++){let W=Math.floor(U()*511),O=Math.floor(U()*511),D=U(),R=D>0.52,V=R?116:16,F=R?148:28,H=R?126:20,_=R?0.12:0.16,G=1-_,L=Math.floor(95+D*75);for(let j=0;j<2;j++)for(let I=0;I<2;I++){let P=((O+j)*512+(W+I))*4;q[P]=q[P]*G+V*_,q[P+1]=q[P+1]*G+F*_,q[P+2]=q[P+2]*G+H*_,X[P]=L,X[P+1]=L,X[P+2]=L}}return $.putImageData(Y,0,0),Z.putImageData(N,0,0),{map:v8(Q,4,3,!0),bumpMap:v8(K,6,4,!1)}}function fU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=M9(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let Y=0;Y<90;Y++){let N=K()*512,q=K()*512,X=45+K()*120,E=K(),W=E<0.42?"rgba(38, 46, 36, 0.19)":E<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let O of[-512,0,512])for(let D of[-512,0,512]){let R=N+O,V=q+D;if(R+X<0||R-X>512||V+X<0||V-X>512)continue;let F=$.createRadialGradient(R,V,4,R,V,X);F.addColorStop(0,W),F.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=F,$.beginPath(),$.arc(R,V,X,0,Math.PI*2),$.fill()}}let Z=$.getImageData(0,0,512,512),U=Z.data;for(let Y=0;Y<14000;Y++){let N=Math.floor(K()*511),q=Math.floor(K()*511),X=K()>0.5,E=X?255:0,W=X?255:0,O=X?245:0,D=X?0.022:0.05,R=1-D;for(let V=0;V<2;V++)for(let F=0;F<2;F++){let H=((q+V)*512+(N+F))*4;U[H]=U[H]*R+E*D,U[H+1]=U[H+1]*R+W*D,U[H+2]=U[H+2]*R+O*D}}return $.putImageData(Z,0,0),v8(Q,1,1,!0)}function bU(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let K=8;for(let Z=0;Z<256;Z+=K){let U=Z/K%2===0?0:K/2;for(let Y=0;Y<256;Y+=K)$.fillStyle="#070809",$.beginPath(),$.arc(Y+U,Z,2.3,0,Math.PI*2),$.fill()}return v8(Q,3,2,!0)}function $Q(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),K=M9(9921),Z=$.createRadialGradient(512,512,40,512,512,512);Z.addColorStop(0,"#222526"),Z.addColorStop(0.45,"#151718"),Z.addColorStop(0.85,"#0d0e10"),Z.addColorStop(1,"#090a0b"),$.fillStyle=Z,$.fillRect(0,0,1024,1024);for(let U=0;U<90;U++){let Y=K()*1024,N=K()*1024,q=40+K()*140,X=$.createRadialGradient(Y,N,2,Y,N,q);X.addColorStop(0,K()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),X.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=X,$.beginPath(),$.arc(Y,N,q,0,Math.PI*2),$.fill()}return v8(Q,1,1,!0)}function xU(){let $=document.createElement("canvas");$.width=512,$.height=256;let K=$.getContext("2d");K.fillStyle="#141618",K.fillRect(0,0,512,256),K.strokeStyle="rgba(255,255,255,0.03)",K.lineWidth=1;for(let Z=0;Z<512;Z+=8)K.beginPath(),K.moveTo(Z,0),K.lineTo(Z,256),K.stroke();for(let Z=0;Z<256;Z+=8)K.beginPath(),K.moveTo(0,Z),K.lineTo(512,Z),K.stroke();return K.fillStyle="rgba(210, 214, 218, 0.55)",K.font="bold 20px sans-serif",K.textAlign="center",K.fillText("STUDIO PRO",256,222),K.fillStyle="rgba(180, 184, 188, 0.35)",K.font="11px sans-serif",K.fillText("SOFTBOX 90×60",256,238),v8($,1,1,!0)}function hU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=M9(12041);$.fillStyle="#8ec3a6",$.fillRect(0,0,512,512);for(let Y=0;Y<110;Y++){let N=K()*512,q=K()*512,X=34+K()*110,E=K(),W=E<0.36?"rgba(164, 206, 180, 0.22)":E<0.68?"rgba(104, 152, 128, 0.20)":E<0.88?"rgba(196, 198, 176, 0.16)":"rgba(128, 124, 108, 0.14)";for(let O of[-512,0,512])for(let D of[-512,0,512]){let R=N+O,V=q+D;if(R+X<0||R-X>512||V+X<0||V-X>512)continue;let F=$.createRadialGradient(R,V,4,R,V,X);F.addColorStop(0,W),F.addColorStop(1,"rgba(142, 195, 166, 0)"),$.fillStyle=F,$.beginPath(),$.arc(R,V,X,0,Math.PI*2),$.fill()}}for(let Y=128;Y<512;Y+=128)$.fillStyle="rgba(72, 106, 86, 0.08)",$.fillRect(0,Y,512,2);let Z=$.getImageData(0,0,512,512),U=Z.data;for(let Y=0;Y<16000;Y++){let N=Math.floor(K()*511),q=Math.floor(K()*511),X=K()>0.48,E=X?236:58,W=X?242:76,O=X?228:64,D=X?0.045:0.055,R=1-D;for(let V=0;V<2;V++)for(let F=0;F<2;F++){let H=((q+V)*512+(N+F))*4;U[H]=U[H]*R+E*D,U[H+1]=U[H+1]*R+W*D,U[H+2]=U[H+2]*R+O*D}}return $.putImageData(Z,0,0),v8(Q,1,1,!0)}function gU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=M9(22317);$.fillStyle="#8c8982",$.fillRect(0,0,512,512);for(let Y=0;Y<120;Y++){let N=K()*512,q=K()*512,X=30+K()*120,E=K(),W=E<0.35?"rgba(176, 170, 158, 0.22)":E<0.68?"rgba(84, 80, 72, 0.24)":E<0.88?"rgba(136, 122, 102, 0.18)":"rgba(54, 52, 48, 0.22)";for(let O of[-512,0,512])for(let D of[-512,0,512]){let R=N+O,V=q+D;if(R+X<0||R-X>512||V+X<0||V-X>512)continue;let F=$.createRadialGradient(R,V,4,R,V,X);F.addColorStop(0,W),F.addColorStop(1,"rgba(140, 137, 130, 0)"),$.fillStyle=F,$.beginPath(),$.arc(R,V,X,0,Math.PI*2),$.fill()}}{let Y=185+K()*140,N=K()*70;$.strokeStyle="rgba(54, 50, 46, 0.24)",$.lineWidth=0.9,$.beginPath(),$.moveTo(Y,N);while(N<452)N+=16+K()*22,Y+=(K()-0.5)*14,$.lineTo(Y,N);$.stroke()}for(let Y=0;Y<18;Y++){let N=K()*512,q=K()*512,X=1.2+K()*2.6;$.fillStyle=K()>0.35?"rgba(58, 54, 48, 0.28)":"rgba(168, 160, 144, 0.22)",$.beginPath(),$.arc(N,q,X,0,Math.PI*2),$.fill()}let Z=$.getImageData(0,0,512,512),U=Z.data;for(let Y=0;Y<20000;Y++){let N=Math.floor(K()*511),q=Math.floor(K()*511),X=K()>0.5,E=X?218:42,W=X?214:40,O=X?204:36,D=X?0.055:0.075,R=1-D;for(let V=0;V<2;V++)for(let F=0;F<2;F++){let H=((q+V)*512+(N+F))*4;U[H]=U[H]*R+E*D,U[H+1]=U[H+1]*R+W*D,U[H+2]=U[H+2]*R+O*D}}return $.putImageData(Z,0,0),v8(Q,1,1,!0)}function pU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=M9(33109);$.fillStyle="#dcdad2",$.fillRect(0,0,512,512),$.strokeStyle="rgba(130, 124, 112, 0.22)",$.lineWidth=1.5;for(let Y=1;Y<4;Y++){let N=Y*512/4;$.beginPath(),$.moveTo(N,0),$.lineTo(N,512),$.stroke(),$.beginPath(),$.moveTo(0,N),$.lineTo(512,N),$.stroke()}for(let Y=0;Y<42;Y++){let N=K()*512,q=K()*512,X=24+K()*88,E=K(),W=E<0.45?"rgba(176, 154, 122, 0.16)":E<0.78?"rgba(154, 146, 134, 0.12)":"rgba(242, 240, 232, 0.18)",O=$.createRadialGradient(N,q,4,N,q,X);O.addColorStop(0,W),O.addColorStop(1,"rgba(220, 218, 210, 0)"),$.fillStyle=O,$.beginPath(),$.arc(N,q,X,0,Math.PI*2),$.fill()}let Z=$.getImageData(0,0,512,512),U=Z.data;for(let Y=0;Y<12000;Y++){let N=Math.floor(K()*511),q=Math.floor(K()*511),X=K()>0.5,E=X?250:140,W=X?248:134,O=X?240:124,D=X?0.04:0.05,R=1-D;for(let V=0;V<2;V++)for(let F=0;F<2;F++){let H=((q+V)*512+(N+F))*4;U[H]=U[H]*R+E*D,U[H+1]=U[H+1]*R+W*D,U[H+2]=U[H+2]*R+O*D}}return $.putImageData(Z,0,0),v8(Q,2,2,!0)}function mU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=M9(44921);$.fillStyle="#1d453b",$.fillRect(0,0,512,512);let Z=24;for(let U=0;U<512;U+=Z){let Y=(K()-0.5)*18,N=Math.max(12,Math.min(48,Math.round(29+Y*0.6))),q=Math.max(38,Math.min(92,Math.round(69+Y))),X=Math.max(32,Math.min(82,Math.round(59+Y*0.85)));$.fillStyle=`rgb(${N},${q},${X})`,$.fillRect(0,U,512,Z-2);for(let E=0;E<5;E++){let W=U+2+K()*(Z-6);$.strokeStyle=K()>0.5?"rgba(10, 26, 22, 0.28)":"rgba(64, 118, 102, 0.16)",$.lineWidth=0.8+K()*1.1,$.beginPath(),$.moveTo(0,W),$.lineTo(512,W+(K()-0.5)*2),$.stroke()}$.fillStyle="rgba(8, 18, 15, 0.78)",$.fillRect(0,U+Z-2,512,2),$.fillStyle="rgba(82, 134, 118, 0.16)",$.fillRect(0,U,512,1)}return v8(Q,3,2,!0)}function ZK(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=M9(55081);$.fillStyle="#7b6a56",$.fillRect(0,0,512,512);let Z=16,U=512/Z;for(let Y=0;Y<Z;Y++){let N=Y*U,q=(K()-0.5)*28,X=Math.max(76,Math.min(162,Math.round(123+q))),E=Math.max(66,Math.min(144,Math.round(106+q*0.88))),W=Math.max(52,Math.min(122,Math.round(86+q*0.72)));$.fillStyle=`rgb(${X},${E},${W})`,$.fillRect(N,0,U-1.5,512);let O=Math.floor(K()*512);$.fillStyle="rgba(34, 26, 20, 0.5)",$.fillRect(N,O,U,1.5);for(let D=0;D<10;D++){let R=N+2+K()*(U-5);$.strokeStyle=K()>0.45?"rgba(48, 38, 28, 0.2)":"rgba(182, 162, 134, 0.14)",$.lineWidth=0.8+K()*1.4,$.beginPath(),$.moveTo(R,0),$.bezierCurveTo(R+(K()-0.5)*4,168.96,R+(K()-0.5)*4,337.92,R+(K()-0.5)*3,512),$.stroke()}$.fillStyle="rgba(30, 24, 18, 0.65)",$.fillRect(N+U-1.5,0,1.5,512)}return v8(Q,4,3,!0)}function dU(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=128,Z=128;$.fillStyle="#111315",$.fillRect(0,0,256,256);let U=$.createRadialGradient(K,Z,104.96,K,Z,125.44);U.addColorStop(0,"#181a1d"),U.addColorStop(0.7,"#262a2e"),U.addColorStop(1,"#0c0d0e"),$.fillStyle=U,$.beginPath(),$.arc(K,Z,125.44,0,Math.PI*2),$.fill(),$.fillStyle="#121417",$.beginPath(),$.arc(K,Z,112.64,0,Math.PI*2),$.fill();let Y=[{x:K,y:Z,tint:"rgba(130, 210, 255, 0.92)"}],N=["rgba(100, 235, 185, 0.92)","rgba(110, 185, 255, 0.92)","rgba(145, 240, 210, 0.9)"];for(let q=0;q<6;q++){let X=q*Math.PI*2/6;Y.push({x:K+Math.cos(X)*44,y:Z+Math.sin(X)*44,tint:N[q%N.length]})}for(let q=0;q<11;q++){let X=q*Math.PI*2/11+0.14;Y.push({x:K+Math.cos(X)*84,y:Z+Math.sin(X)*84,tint:q%3===0?"rgba(120, 230, 200, 0.9)":"rgba(115, 180, 255, 0.92)"})}for(let q of Y){$.fillStyle="#7b8794",$.beginPath(),$.arc(q.x,q.y,17,0,Math.PI*2),$.fill(),$.fillStyle="#20262c",$.beginPath(),$.arc(q.x,q.y,15,0,Math.PI*2),$.fill();let X=$.createRadialGradient(q.x,q.y,1.5,q.x,q.y,14.5);X.addColorStop(0,"#f4fbff"),X.addColorStop(0.28,q.tint),X.addColorStop(0.72,"rgba(38, 72, 92, 0.92)"),X.addColorStop(1,"#18242e"),$.fillStyle=X,$.beginPath(),$.arc(q.x,q.y,14.2,0,Math.PI*2),$.fill(),$.strokeStyle="rgba(220, 245, 255, 0.42)",$.lineWidth=1,$.beginPath(),$.arc(q.x,q.y,8.5,0,Math.PI*2),$.stroke()}$.fillStyle="#4f5458";for(let q=0;q<4;q++){let X=Math.PI/4+q*Math.PI/2;$.beginPath(),$.arc(K+Math.cos(X)*104,Z+Math.sin(X)*104,3,0,Math.PI*2),$.fill()}return v8(Q,1,1,!0)}function uU(){let $=document.createElement("canvas");$.width=128,$.height=64;let K=$.getContext("2d");K.fillStyle="#f2f4f7",K.fillRect(0,0,128,64);let Z=28,U=32;K.fillStyle="#2563c9";for(let Y=0;Y<8;Y++){let N=Y*Math.PI/4;K.save(),K.translate(Z+Math.cos(N)*11,U+Math.sin(N)*11),K.rotate(N),K.fillRect(-3,-2.5,6,5),K.restore()}return K.beginPath(),K.arc(Z,U,10,0,Math.PI*2),K.fill(),K.fillStyle="#f2f4f7",K.beginPath(),K.arc(Z,U,5,0,Math.PI*2),K.fill(),K.fillStyle="#181a1d",K.font="bold 15px sans-serif",K.textBaseline="middle",K.fillText("Free",48,22),K.font="bold 18px sans-serif",K.fillText("COLOR",48,42),v8($,1,1,!0)}function lU(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),Z=K.createLinearGradient(0,0,0,576);Z.addColorStop(0,"#0a1526"),Z.addColorStop(0.55,"#132844"),Z.addColorStop(0.84,"#1f3b5c"),Z.addColorStop(1,"#2b323b"),K.fillStyle=Z,K.fillRect(0,0,1024,576);let U=K.createRadialGradient(512,357.12,24,512,357.12,471.04);U.addColorStop(0,"rgba(130, 178, 224, 0.34)"),U.addColorStop(0.55,"rgba(72, 122, 176, 0.16)"),U.addColorStop(1,"rgba(10, 21, 38, 0)"),K.fillStyle=U,K.fillRect(0,0,1024,576);let Y=K.createRadialGradient(512,552.96,12,512,552.96,389.12);Y.addColorStop(0,"rgba(232, 168, 108, 0.32)"),Y.addColorStop(0.5,"rgba(200, 130, 76, 0.1)"),Y.addColorStop(1,"rgba(200, 130, 76, 0)"),K.fillStyle=Y,K.fillRect(0,0,1024,576),K.fillStyle="rgba(0, 0, 0, 0.14)";for(let W=0;W<576;W+=6)K.fillRect(0,W,1024,1.5);K.fillStyle="rgba(0, 0, 0, 0.08)";for(let W=0;W<1024;W+=6)K.fillRect(W,0,1,576);let N=8,q=5;K.strokeStyle="rgba(6, 10, 16, 0.42)",K.lineWidth=2;for(let W=1;W<N;W++){let O=Math.round(W*1024/N);K.beginPath(),K.moveTo(O,0),K.lineTo(O,576),K.stroke()}for(let W=1;W<q;W++){let O=Math.round(W*576/q);K.beginPath(),K.moveTo(0,O),K.lineTo(1024,O),K.stroke()}let X=K.createRadialGradient(512,288,184.32,512,288,634.88);X.addColorStop(0,"rgba(0, 0, 0, 0)"),X.addColorStop(1,"rgba(4, 8, 14, 0.45)"),K.fillStyle=X,K.fillRect(0,0,1024,576);let E=v8($,1,1,!0);return E.wrapS=L7,E.wrapT=L7,E}var N8={length:10.8,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function WE(J){let Q=new p0;Q.name="WorshipHallDiorama",J.add(Q);let $=yU(),K=QQ(),Z=vU(),U=fU(),Y=bU(),N=$Q(),q=xU(),X={birch:new g0({map:K.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new g0({map:K.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new g0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new g0({map:U,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new g0({map:U,color:13159878,roughness:0.95,metalness:0.02}),carpet:new g0({map:Z.map,bumpMap:Z.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new g0({map:Z.map,bumpMap:Z.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new g0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new g0({color:855822,roughness:0.96,metalness:0}),pewWood:new g0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new g0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new g0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new g0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new g0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new g0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new g0({map:Y,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new g0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new g0({map:Y,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new g0({map:q,color:16777215,roughness:0.82,metalness:0.05,side:g8}),softboxPlain:new g0({color:1316376,roughness:0.84,metalness:0.05,side:g8}),softboxDiffuser:new g0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:g8}),ledTube:new g0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new g0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new g0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new g0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new g0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new g0({map:N,color:16777215,roughness:0.9,metalness:0.04})},E=new T(new S9(46,64),X.studioFloor);E.rotation.x=-Math.PI/2,E.position.y=-(N8.plinthHeight+0.08),E.receiveShadow=!0,Q.add(E);let W=OE(Q,X);DE(Q,X),HE(Q,X);let O=FE(Q,X),D=VE(Q,X);GE(Q,X,D),ME(Q,X);let R=kE(Q,X);_E(Q,X),m7(Q,[W]);let V=IE(J,Q,D,R,O);return{root:Q,lights:V,materials:X,softboxParts:D,ceilingParts:R,crossGlowParts:O,leftWallGroup:W}}function OE(J,Q){let{length:$,width:K,height:Z,eaveHeight:U,bevelStartZ:Y,wallThick:N,plinthHeight:q,plinthOverhang:X}=N8,E=$/2,W=K/2,O=new p0;O.name="DioramaShell",J.add(O);let D=new T(new o($+2*(N+X),q,K+2*(N+X)),Q.birch);D.position.set(0,-q/2-0.08,0),D.castShadow=!0,D.receiveShadow=!0,O.add(D);let R=new T(new o($+2*N,0.1,K+2*N),Q.birchDarker);R.position.set(0,-0.05,0),R.castShadow=!0,R.receiveShadow=!0,O.add(R);let V=new T(new H8($,K),Q.carpet);V.rotation.x=-Math.PI/2,V.position.set(0,0.002,0),V.receiveShadow=!0,O.add(V);let F=new T(new o($+N,0.075,N),Q.birch);F.position.set(-N/2,0.0375,W+N/2),F.castShadow=!0,F.receiveShadow=!0,O.add(F);let H=new T(new o(N,0.075,K+2*N),Q.birch);H.position.set(E+N/2,0.0375,0),H.castShadow=!0,H.receiveShadow=!0,O.add(H);let _=new _8;_.moveTo(-(W+N),0),_.lineTo(W+N,0),_.lineTo(W+N,U+0.06),_.lineTo(-(Y-0.05),Z+N),_.lineTo(-(W+N),Z+N),_.closePath();let G=new K9(_,{depth:N,bevelEnabled:!1});G.rotateY(Math.PI/2);let L=new T(G,Q.exteriorShell);L.position.set(-E-N,0,0),L.castShadow=!0,L.receiveShadow=!0,O.add(L);let j=new _8;j.moveTo(-W,0),j.lineTo(W,0),j.lineTo(W,U),j.lineTo(-Y,Z),j.lineTo(-W,Z),j.closePath();let I=new t8(j);I.rotateY(Math.PI/2);let P=I.attributes.position,y=I.attributes.uv;for(let u=0;u<P.count;u++)y.setXY(u,(P.getZ(u)+W)/K,P.getY(u)/Z);y.needsUpdate=!0;let k=new T(I,Q.interiorWall);k.position.set(-E+0.005,0,0),k.receiveShadow=!0,O.add(k);let M=new T(new o(N+0.008,Z+N,0.03),Q.birch);M.position.set(-E-N/2,(Z+N)/2,W+N-0.01),M.castShadow=!0,M.receiveShadow=!0,O.add(M);let A=new T(new o(0.03,Z+N,N+0.008),Q.birch);A.position.set(-E-0.01,(Z+N)/2,W+N/2),A.castShadow=!0,A.receiveShadow=!0,O.add(A);let v=new T(new o($+N,U+0.06,N),Q.exteriorShell);v.position.set(-N/2,(U+0.06)/2,-W-N/2),v.castShadow=!0,v.receiveShadow=!0,O.add(v);let f=new T(new H8($,U),Q.interiorWall);f.position.set(0,U/2,-W+0.004),f.receiveShadow=!0,O.add(f);let m=Y- -W,i=Z-U,d=Math.hypot(m,i),t=Math.atan2(i,m),l=(-W+Y)/2,e=(U+Z)/2,q0=new p0;q0.position.set(0,e,l),q0.rotation.x=-t;let G0=new T(new o($+N,N,d+0.14),Q.exteriorShell);G0.position.set(-N/2,N/2,0),G0.castShadow=!0,G0.receiveShadow=!0,q0.add(G0);let S0=new T(new H8($,d+0.02),Q.ceilingDark);S0.rotation.x=Math.PI/2,S0.position.set(0,-0.003,0),S0.receiveShadow=!0,q0.add(S0),O.add(q0);let s=W+N-Y,Y0=(Y+W+N)/2,M0=new T(new o($+N,N,s),Q.exteriorShell);M0.position.set(-N/2,Z+N/2,Y0-0.028),M0.castShadow=!0,M0.receiveShadow=!0,O.add(M0);let F0=new T(new H8($,W-Y+0.02),Q.ceilingDark);F0.rotation.x=Math.PI/2,F0.position.set(0,Z-0.003,(Y+W)/2),F0.receiveShadow=!0,O.add(F0);let N0=new T(new o($+N+0.012,N+0.006,0.036),Q.birch);N0.position.set(-N/2,Z+N/2,W+N-0.008),N0.castShadow=!0,N0.receiveShadow=!0,O.add(N0);let D0=new _8;D0.moveTo(-(W+N),Z),D0.lineTo(-Y,Z),D0.lineTo(W,U),D0.lineTo(W,0),D0.lineTo(W+N,0),D0.lineTo(W+N,U+0.08),D0.lineTo(-(Y-0.06),Z+N),D0.lineTo(-(W+N),Z+N),D0.closePath();let b0=new K9(D0,{depth:0.032,bevelEnabled:!1});b0.rotateY(Math.PI/2);let v0=new T(b0,Q.birch);v0.position.set(E-0.004,0,0),v0.castShadow=!0,v0.receiveShadow=!0,O.add(v0);let r=new T(new o($+N,0.025,N),Q.birchDarker);r.position.set(-N/2,Z+0.004,W+N/2),O.add(r);let X0=new p0;X0.name="SymmetricLeftWall",X0.visible=!1,O.add(X0);let w=new T(new H8($+0.04,U),Q.interiorWall);w.rotation.y=Math.PI,w.position.set(0,U/2,W-0.008),w.castShadow=!1,w.receiveShadow=!0,X0.add(w);let z0=new p0;z0.position.set(0,e,-l),z0.rotation.x=t;let Q0=new T(new H8($+0.04,d+0.04),Q.ceilingDark);return Q0.rotation.x=Math.PI/2,Q0.position.set(0,-0.003,0),Q0.castShadow=!1,Q0.receiveShadow=!0,z0.add(Q0),X0.add(z0),X0}function DE(J,Q){let{length:$,width:K}=N8,Z=$/2,U=K/2,Y=new p0;Y.name="CurvedStage",J.add(Y);function N(W,O,D,R,V){let F=new _8,H=40;F.moveTo(-Z,-U),F.lineTo(-Z,U);for(let I=0;I<=40;I++){let P=I/40,y=U-P*K,k=y/U,M=W+O*Math.cos(k*(Math.PI/2));F.lineTo(M,y)}F.closePath();let _=new K9(F,{depth:D,bevelEnabled:!1,curveSegments:32});_.rotateX(-Math.PI/2);let G=_.attributes.position,L=_.attributes.uv;for(let I=0;I<G.count;I++)L.setXY(I,(G.getX(I)+Z)*0.18,(G.getZ(I)+U)*0.18);L.needsUpdate=!0;let j=new T(_,[V,Q.stepTrim]);return j.position.y=R,j.castShadow=!0,j.receiveShadow=!0,j}let q=N(-2.42,0.42,0.2,0.001,Q.carpet);Y.add(q);let X=N(-2.82,0.4,0.21,0.201,Q.stageCarpet);Y.add(X);function E(W,O,D){let R=[],V=36;for(let _=0;_<=36;_++){let G=_/36,L=-U+G*K,j=L/U,I=W+O*Math.cos(j*(Math.PI/2))+0.008;R.push(new C(I,D,L))}let F=new c9(R),H=new T(new n9(F,44,0.014,8,!1),Q.stepTrim);H.castShadow=!0,Y.add(H)}E(-2.42,0.42,0.198),E(-2.82,0.4,0.408)}function cU(J){let Q=new p0,$=new _8;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let K=new K9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});K.translate(-0.21,0,-0.31);let Z=new T(K,J.speakerBox);Z.castShadow=!0,Z.receiveShadow=!0,Q.add(Z);let U=Math.atan2(0.23000000000000004,0.27999999999999997),Y=Math.hypot(0.27999999999999997,0.23000000000000004),N=new T(new o(Y*0.88,0.014,0.54),J.speakerGrille);N.position.set(0.075,0.228,0),N.rotation.z=-U,N.castShadow=!0,Q.add(N);let q=new o(0.12,0.06,0.018);for(let X of[-1,1]){let E=new T(q,J.darkMetal);E.position.set(-0.02,0.13,X*0.315),Q.add(E)}return Q}function HE(J,Q){let K=cU(Q);K.position.set(-3.12,0.412,2.02),K.rotation.y=Math.PI-0.32,J.add(K);let Z=cU(Q);Z.position.set(-3.08,0.412,-1.68),Z.rotation.y=Math.PI+0.36,J.add(Z)}function FE(J,Q){let $=-N8.length/2,K=N8.width/2,Z=0.41,U=new p0;U.name="StageCurtains";let Y=-K+0.03,q=K-0.03-Y,X=44,E=X*4,O=new H8(q,1,E,6),D=O.attributes.position;for(let G0=0;G0<D.count;G0++){let S0=D.getX(G0),s=D.getY(G0)+0.5,Y0=-S0,M0=N8.height-0.025;if(Y0<N8.bevelStartZ){let b0=(N8.bevelStartZ-Y0)/(N8.bevelStartZ- -K);M0=N8.height-0.025-b0*(N8.height-N8.eaveHeight)}let F0=0.41+s*(M0-0.41),N0=0.048*(0.72+0.28*(1-s)),D0=Math.sin(S0/q*X*Math.PI*2)*N0+Math.sin(S0/q*(X*0.37)*Math.PI*2)*0.012;D.setY(G0,F0),D.setZ(G0,D0)}O.computeVertexNormals();let R=new T(O,Q.curtain);R.rotation.y=Math.PI/2,R.position.set($+0.09,0,0),R.castShadow=!0,R.receiveShadow=!0,U.add(R),J.add(U);let V=new p0;V.position.set($+0.21,2.02,0);let F=new T(new o(0.055,1.32,0.068),Q.crossMetal);F.castShadow=!0,V.add(F);let H=new T(new o(0.055,0.068,0.78),Q.crossMetal);H.position.set(0,0.24,0),H.castShadow=!0,V.add(H);let _=new T(new o(0.018,1.34,0.088),Q.crossGlow);_.position.set(-0.032,0,0),V.add(_);let G=new T(new o(0.018,0.088,0.8),Q.crossGlow);G.position.set(-0.032,0.24,0),V.add(G);for(let G0 of[-0.42,0.24]){let S0=new T(new u0(0.012,0.012,0.16,8),Q.darkMetal);S0.rotation.z=Math.PI/2,S0.position.set(-0.1,G0,0),V.add(S0)}J.add(V);let L=-2.45,j=0,I=3.08,P=new p0;P.name="CeilingSuspendedTV",P.position.set(L,I,j);let y=N8.height-I,k=new T(new o(0.24,0.024,0.24),Q.darkMetal);k.position.set(-0.08,y-0.014,0),P.add(k);let M=new u0(0.008,0.008,0.018,8);for(let G0 of[-0.08,0.08])for(let S0 of[-0.08,0.08]){let s=new T(M,Q.aluminum);s.position.set(-0.08+G0,y-0.026,S0),P.add(s)}let A=y*0.55,v=y-A+0.04,f=new T(new u0(0.026,0.026,A,14),Q.darkMetal);f.position.set(-0.08,y-A/2,0),f.castShadow=!0,P.add(f);let m=new T(new u0(0.034,0.034,0.05,14),Q.aluminum);m.position.set(-0.08,y-A,0),P.add(m);let i=new T(new u0(0.02,0.02,v,14),Q.darkMetal);i.position.set(-0.08,v/2-0.02,0),i.castShadow=!0,P.add(i);let d=new p0;d.rotation.z=-0.09,P.add(d);let t=new T(new o(0.07,0.16,0.14),Q.darkMetal);t.position.set(-0.055,0,0),d.add(t);let l=new T(new o(0.025,0.06,0.58),Q.darkMetal);l.position.set(-0.035,0,0),d.add(l);for(let G0 of[-0.24,0.24]){let S0=new T(new o(0.022,0.42,0.035),Q.darkMetal);S0.position.set(-0.025,0,G0),d.add(S0)}let e=new T(new o(0.048,0.78,1.36),Q.tvBezel);e.castShadow=!0,e.receiveShadow=!0,d.add(e);let q0=new T(new H8(1.31,0.73),Q.tvScreen);return q0.rotation.y=Math.PI/2,q0.position.set(0.026,0,0),d.add(q0),J.add(P),{glowMeshes:[_,G],crossPosition:V.position.clone()}}function RE(J,Q=0.018){let $=new p0;$.name="HalfCouplerClamp";let K=Q+0.017,Z=0.046,U=new T(new E9(Q+0.009,0.011,10,22),J.aluminum);U.scale.set(1,1,1.85),U.castShadow=!0,$.add(U);let Y=new T(new o(0.026,0.024,Z),J.aluminum);Y.position.set(-K-0.004,0,0),$.add(Y);let N=new T(new u0(0.0055,0.0055,Z+0.01,8),J.darkMetal);N.rotation.x=Math.PI/2,N.position.set(-K-0.008,0,0),$.add(N);let q=new T(new o(0.032,0.028,Z*0.85),J.aluminum);q.position.set(K+0.006,0.004,0),$.add(q);let X=new T(new u0(0.0055,0.0055,0.075,8),J.aluminum);X.rotation.z=Math.PI/2,X.position.set(K+0.026,0.006,0),$.add(X);let E=new T(new u0(0.013,0.013,0.02,12),J.darkMetal);E.rotation.z=Math.PI/2,E.position.set(K+0.056,0.006,0),$.add(E);let W=new T(new o(0.014,0.068,0.018),J.darkMetal);W.position.set(K+0.062,0.006,0),W.rotation.x=0.35,$.add(W);let O=new T(new o(0.034,0.026,0.042),J.aluminum);O.position.set(0,-K-0.004,0),$.add(O);let D=0.11,R=new T(new u0(0.0095,0.0095,D,12),J.aluminum);R.position.set(0,-K-0.014-D/2,0),R.castShadow=!0,$.add(R);let V=new T(new u0(0.013,0.013,0.012,12),J.darkMetal);return V.position.set(0,-K-0.022,0),$.add(V),{group:$,pinTipY:-K-0.014-D}}function nU(J,Q,$,K,Z){let U=J/2,Y=Q/2,N=$/2,q=K/2,X=-Z/2,E=Z/2,W=[],O=[];function D(P,y,k,M,A=!1){if(W.push(...P,...y,...k,...P,...k,...M),A)O.push(1,0,0,0,0,1,1,0,0,1,1,1);else O.push(0,0,1,0,1,1,0,0,1,1,0,1)}let R=[-U,Y,X],V=[U,Y,X],F=[U,-Y,X],H=[-U,-Y,X],_=[-N,q,E],G=[N,q,E],L=[N,-q,E],j=[-N,-q,E];D(R,V,G,_),D(H,R,_,j),D(V,F,L,G),D(L,j,H,F,!1);let I=new I8;return I.setAttribute("position",new K8(W,3)),I.setAttribute("uv",new K8(O,2)),I.addGroup(0,18,0),I.addGroup(18,6,1),I.computeVertexNormals(),I}function VE(J,Q){let $=new p0;$.name="LightingTruss",J.add($);let K=-0.42,Z=3.36,U=-1.68,Y=1.68,N=Y-U,q=(U+Y)/2,X=0.125,E=0.018,W=new u0(E,E,N,10);W.rotateX(Math.PI/2);let O=[[-X,-X],[X,-X],[-X,X],[X,X]];for(let[y,k]of O){let M=new T(W,Q.aluminum);M.position.set(K+y,Z+k,q),M.castShadow=!0,$.add(M)}let D=new C(0,1,0);function R(y,k,M=0.009){let A=new C().subVectors(k,y),v=A.length(),f=new T(new u0(M,M,v,6),Q.aluminum);f.position.copy(y).add(k).multiplyScalar(0.5),f.quaternion.setFromUnitVectors(D,A.normalize()),$.add(f)}let V=15,F=N/V;for(let y=0;y<=V;y++){let k=U+y*F;if(y===0||y===V||y%2===0){let M=new C(K-X,Z-X,k),A=new C(K+X,Z-X,k),v=new C(K+X,Z+X,k),f=new C(K-X,Z+X,k);R(M,A,0.011),R(A,v,0.011),R(v,f,0.011),R(f,M,0.011)}if(y<V){let M=k+F,A=y%2===0;R(new C(K+X,Z+(A?-X:X),k),new C(K+X,Z+(A?X:-X),M)),R(new C(K-X,Z+(A?X:-X),k),new C(K-X,Z+(A?-X:X),M)),R(new C(K+(A?-X:X),Z+X,k),new C(K+(A?X:-X),Z+X,M)),R(new C(K+(A?X:-X),Z-X,k),new C(K+(A?-X:X),Z-X,M))}}let H=[-1.46,0,1.46];for(let y of H){let k=N8.height-(Z+X),M=new T(new u0(0.014,0.014,k,8),Q.darkMetal);M.position.set(K,Z+X+k/2,y),$.add(M);let A=new T(new o(0.18,0.025,0.18),Q.darkMetal);A.position.set(K,N8.height-0.014,y),$.add(A)}let _=nU(0.24,0.22,0.94,0.48,0.44),G=[Q.softboxPlain,Q.softboxHood],L=new C(-4.05,1.32,0),j=[],I=[];function P(y,k=1){let M=K+k*X,A=Z-X,v=new p0;v.position.set(M,A,y),$.add(v);let{group:f,pinTipY:m}=RE(Q,E);if(k<0)f.rotation.y=Math.PI;v.add(f);let i=A+m-0.16,d=new C(M,i,y),t=new C().subVectors(L,d),l=Math.hypot(t.x,t.z),e=Math.atan2(t.x,t.z),q0=Math.atan2(-t.y,l),G0=new p0;G0.position.set(0,m,0),G0.rotation.y=e,v.add(G0);let S0=new T(new u0(0.019,0.022,0.072,14),Q.darkMetal);S0.position.set(0,0.018,0),G0.add(S0);let s=new T(new u0(0.005,0.005,0.045,8),Q.aluminum);s.rotation.z=Math.PI/2,s.position.set(0.024,0.022,0),G0.add(s);let Y0=new T(new o(0.012,0.036,0.014),Q.darkMetal);Y0.position.set(0.046,0.022,0),G0.add(Y0);let M0=new T(new o(0.31,0.026,0.034),Q.darkMetal);M0.position.set(0,-0.022,0),M0.castShadow=!0,G0.add(M0);for(let u of[-1,1]){let p=new T(new o(0.024,0.165,0.034),Q.darkMetal);p.position.set(u*0.145,-0.095,0),p.castShadow=!0,G0.add(p);let I0=new T(new u0(0.024,0.024,0.02,14),Q.aluminum);if(I0.rotation.z=Math.PI/2,I0.position.set(u*0.164,-0.16,0),G0.add(I0),u===1){let $0=new T(new o(0.014,0.068,0.018),Q.darkMetal);$0.position.set(0.18,-0.175,-0.018),$0.rotation.x=0.5,G0.add($0)}}let F0=new p0;F0.position.set(0,-0.16,0),F0.rotation.x=q0,G0.add(F0);let N0=new T(new u0(0.11,0.118,0.28,18),Q.darkMetal);N0.rotation.x=Math.PI/2,N0.position.set(0,0,-0.02),N0.castShadow=!0,F0.add(N0);let D0=new T(new u0(0.125,0.125,0.04,18),Q.aluminum);D0.rotation.x=Math.PI/2,D0.position.set(0,0,0.11),F0.add(D0);let b0=new T(new u0(0.082,0.102,0.055,16),Q.aluminum);b0.rotation.x=Math.PI/2,b0.position.set(0,0,-0.175),F0.add(b0);let v0=new T(new E9(0.052,0.008,8,16,Math.PI),Q.darkMetal);v0.position.set(0,0.095,-0.11),v0.rotation.y=Math.PI/2,F0.add(v0);let r=new T(_,G);r.position.set(0,0,0.34),r.castShadow=!0,F0.add(r);let X0=new T(new H8(0.88,0.43),Q.softboxDiffuser);X0.position.set(0,0,0.545),F0.add(X0),j.push(X0);let w=new c9([new C(-k*X*0.2,2*X,0.08),new C(0.06*k,X,0.11),new C(0.08*k,-0.06,0.05),new C(0,m-0.03,0)]),z0=new T(new n9(w,18,0.0038,6,!1),Q.aluminum);v.add(z0);let Q0=t.clone().normalize();I.push(d.clone().addScaledVector(Q0,0.56))}return P(1.32,1),P(-1.32,-1),{diffuserMeshes:j,lampPositions:I,stageAimCenter:L}}function GE(J,Q,$){let K=new p0;K.name="WallMountedSquareSoftbox",J.add(K);let Z=N8.width/2,U=N8.bevelStartZ- -Z,Y=N8.height-N8.eaveHeight,N=Math.atan2(Y,U),q=0.78,X=2.45,E=-Z+q*U,W=N8.eaveHeight+q*Y,O=-Math.cos(N),D=Math.sin(N),R=0.14,V=new p0;V.position.set(X,W,E),V.rotation.x=-N,K.add(V);let F=new T(new o(0.16,0.016,0.26),Q.darkMetal);F.position.set(0,-0.01,0),F.castShadow=!0,F.receiveShadow=!0,V.add(F);let H=new u0(0.007,0.007,0.014,6);for(let p of[-0.055,0.055])for(let I0 of[-0.095,0.095]){let $0=new T(H,Q.aluminum);$0.position.set(p,-0.02,I0),V.add($0)}let _=new T(new o(0.036,R,0.036),Q.darkMetal);_.position.set(0,-0.01-R/2,0),_.castShadow=!0,V.add(_);let G=new C(0,-0.012,0.095),L=new C(0,-0.1,0),j=new C().subVectors(L,G),I=new T(new o(0.024,j.length(),0.024),Q.darkMetal);I.position.copy(G).add(L).multiplyScalar(0.5),I.quaternion.setFromUnitVectors(new C(0,1,0),j.clone().normalize()),I.castShadow=!0,V.add(I);let P=W+O*R,y=E+D*R,k=new T(new o(0.044,0.044,0.044),Q.darkMetal);k.position.set(X,P,y),K.add(k);let M=0.065,A=P-0.022,v=A-M,f=new T(new u0(0.0095,0.0095,M,12),Q.aluminum);f.position.set(X,A-M/2,y),f.castShadow=!0,K.add(f);let m=new T(new u0(0.013,0.013,0.012,12),Q.darkMetal);m.position.set(X,A-0.016,y),K.add(m);let i=y,d=v-0.14,t=new C(X,d,i),l=new C(-1.05,1.1,0.15),e=new C().subVectors(l,t),q0=Math.hypot(e.x,e.z),G0=Math.atan2(e.x,e.z),S0=Math.atan2(-e.y,q0),s=new p0;s.position.set(X,v,i),s.rotation.y=G0,K.add(s);let Y0=new T(new u0(0.019,0.022,0.072,14),Q.darkMetal);Y0.position.set(0,0.018,0),s.add(Y0);let M0=new T(new u0(0.005,0.005,0.045,8),Q.aluminum);M0.rotation.z=Math.PI/2,M0.position.set(0.024,0.022,0),s.add(M0);let F0=new T(new o(0.012,0.036,0.014),Q.darkMetal);F0.position.set(0.046,0.022,0),s.add(F0);let N0=new T(new o(0.31,0.026,0.034),Q.darkMetal);N0.position.set(0,-0.022,0),N0.castShadow=!0,s.add(N0);for(let p of[-1,1]){let I0=new T(new o(0.024,0.145,0.034),Q.darkMetal);I0.position.set(p*0.145,-0.088,0),I0.castShadow=!0,s.add(I0);let $0=new T(new u0(0.024,0.024,0.02,14),Q.aluminum);if($0.rotation.z=Math.PI/2,$0.position.set(p*0.164,-0.14,0),s.add($0),p===1){let k0=new T(new o(0.014,0.068,0.018),Q.darkMetal);k0.position.set(0.18,-0.155,-0.018),k0.rotation.x=0.5,s.add(k0)}}let D0=new p0;D0.position.set(0,-0.14,0),D0.rotation.x=S0,s.add(D0);let b0=new T(new u0(0.11,0.118,0.28,18),Q.darkMetal);b0.rotation.x=Math.PI/2,b0.position.set(0,0,-0.02),b0.castShadow=!0,D0.add(b0);let v0=new T(new u0(0.125,0.125,0.04,18),Q.aluminum);v0.rotation.x=Math.PI/2,v0.position.set(0,0,0.11),D0.add(v0);let r=new T(new u0(0.082,0.102,0.055,16),Q.aluminum);r.rotation.x=Math.PI/2,r.position.set(0,0,-0.175),D0.add(r);let X0=new T(new E9(0.052,0.008,8,16,Math.PI),Q.darkMetal);X0.position.set(0,0.095,-0.11),X0.rotation.y=Math.PI/2,D0.add(X0);let w=nU(0.22,0.22,0.62,0.62,0.42),z0=new T(w,[Q.softboxPlain,Q.softboxHood]);z0.position.set(0,0,0.33),z0.castShadow=!0,D0.add(z0);let Q0=new T(new H8(0.57,0.57),Q.softboxDiffuser);Q0.position.set(0,0,0.525),D0.add(Q0),$.diffuserMeshes.push(Q0);let u=e.clone().normalize();$.wallSpotInfo={pos:t.clone().addScaledVector(u,0.54),target:new C(-1.05,0.55,0.15)}}function ME(J,Q){let $=new p0;$.name="SuspendedPASpeakers",J.add($);let K=new _8;K.moveTo(-0.17,-0.13),K.lineTo(0.17,-0.175),K.lineTo(0.17,0.175),K.lineTo(-0.17,0.13),K.closePath();let Z=0.56,U=new K9(K,{depth:Z,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});U.translate(0,0,-Z/2);function Y(){let X=new p0,E=N8.height-3.28,W=0.23,O=Math.max(0.05,E-0.23-0.015),D=new T(new u0(0.017,0.017,O,10),Q.darkMetal);D.position.set(0,0.23+O/2,0),X.add(D);let R=new T(new o(0.16,0.022,0.16),Q.darkMetal);R.position.set(0,E-0.014,0),X.add(R);let V=new T(new o(0.032,0.022,Z+0.09),Q.darkMetal);V.position.set(0,0.23,0),X.add(V);for(let G of[-1,1]){let L=new T(new o(0.032,0.25,0.02),Q.darkMetal);L.position.set(0,0.10500000000000001,G*(Z/2+0.038)),X.add(L);let j=new T(new u0(0.015,0.015,0.028,10),Q.darkMetal);j.rotation.x=Math.PI/2,j.position.set(0,0,G*(Z/2+0.032)),X.add(j)}let F=new p0;F.rotation.z=-0.22,X.add(F);let H=new T(U,Q.paCabinet);H.castShadow=!0,H.receiveShadow=!0,F.add(H);let _=new T(new o(0.014,0.325,Z-0.025),Q.paGrille);return _.position.set(0.18,0,0),F.add(_),X}let N=Y();N.position.set(-2.45,3.28,1.38),N.rotation.y=-0.16,$.add(N);let q=Y();q.position.set(-2.45,3.28,-1.38),q.rotation.y=0.16,$.add(q)}function kE(J,Q){let $=new p0;$.name="CeilingLEDs",J.add($);let K=[],Z=[{x:-3.95,z:0,len:1.15},{x:-1.45,z:0,len:1.05},{x:1.45,z:0,len:1.18},{x:3.75,z:0,len:1.18}];for(let U of Z){let Y=new p0;Y.position.set(U.x,N8.height-0.032,U.z);let N=new T(new o(U.len+0.08,0.028,0.09),Q.darkMetal);N.position.y=0.014,Y.add(N);let q=new T(new o(U.len,0.028,0.068),Q.ledTube);q.position.y=-0.008,Y.add(q),K.push(q);for(let X of[-1,1]){let E=new T(new o(0.03,0.04,0.094),Q.aluminum);E.position.set(X*(U.len/2+0.02),0.004,0),Y.add(E)}$.add(Y)}return{tubeMeshes:K,fixturePositions:Z}}function zE(J,Q=0){let $=new p0,K=2.28,Z=0.45,U=0.42,Y=0.032,N=new T(new o(0.42,0.055,2.28),J.pewSeat);N.position.set(0,0.45,0),N.castShadow=!0,N.receiveShadow=!0,$.add(N);let q=new T(new o(0.39,0.016,2.25),J.pewSeat);q.position.set(0,0.481,0),$.add(q);let X=-0.17,E=new p0;E.position.set(0.245,0.72,0),E.rotation.z=X;let W=J.pewWood,O=new o(0.036,0.165,2.2399999999999998),D=new o(0.036,0.155,2.2399999999999998);for(let _ of[O,D]){let G=_.attributes.uv;for(let L=0;L<G.count;L++)G.setXY(L,G.getX(L)+Q*0.17,G.getY(L)+Q*0.23);G.needsUpdate=!0}let R=new T(O,W);R.position.set(0,0.095,0),R.castShadow=!0,R.receiveShadow=!0,E.add(R);let V=new T(D,W);V.position.set(0,-0.085,0),V.castShadow=!0,V.receiveShadow=!0,E.add(V);for(let _ of[-1.1219999999999999,1.1219999999999999]){let G=new T(new o(0.044,0.44,0.03),J.pewMetal);G.position.set(0.004,-0.02,_),G.castShadow=!0,E.add(G)}$.add(E);let F=[-1.0799999999999998,0,1.0799999999999998];for(let _ of F){let G=new T(new o(0.032,0.45,0.032),J.pewMetal);G.position.set(-0.16999999999999998,0.225,_),G.castShadow=!0,$.add(G);let L=new T(new o(0.032,0.47000000000000003,0.032),J.pewMetal);L.position.set(0.19,0.225,_),L.rotation.z=-0.08,L.castShadow=!0,$.add(L);let j=new T(new o(0.39999999999999997,0.032,0.032),J.pewMetal);j.position.set(0.01,0.41200000000000003,_),$.add(j);let I=new T(new o(0.39999999999999997,0.022,0.022),J.pewMetal);I.position.set(0.01,0.14,_),$.add(I)}let H=new T(new o(0.024,0.024,2.1599999999999997),J.pewMetal);return H.position.set(0.04,0.14,0),$.add(H),$}function _E(J,Q){let $=new p0;$.name="SeatingPews",J.add($);let K=5,Z=0.5,U=0.96,Y=[1.58,-1.58],N=0;for(let q=0;q<K;q++){let X=Z+q*U;for(let E=0;E<Y.length;E++){let W=zE(Q,N++);W.position.set(X,0.002,Y[E]),$.add(W)}}}function IE(J,Q,$,K,Z){let U=new t6(14477024,1975840,0.42);Q.add(U);let Y=new s9(16774374,1.35);Y.position.set(9.5,11.5,10.5),Y.castShadow=!0,Y.shadow.mapSize.set(2048,2048),Y.shadow.camera.near=2,Y.shadow.camera.far=34,Y.shadow.camera.left=-9.5,Y.shadow.camera.right=9.5,Y.shadow.camera.top=9.5,Y.shadow.camera.bottom=-9.5,Y.shadow.bias=-0.0004,Y.shadow.normalBias=0.025,Q.add(Y);let N=new s9(13359332,0.36);N.position.set(-8,6.5,-9),Q.add(N);let q=[],X=$.stageAimCenter||new C(-4.05,1,0);if($.lampPositions.forEach((D)=>{let R=new j9(16773596,44,16,Math.PI/3.1,0.65,1.45);R.position.copy(D),R.target.position.set(X.x,0.72,X.z),R.castShadow=!0,R.shadow.mapSize.set(1024,1024),R.shadow.bias=-0.0006,R.shadow.normalBias=0.02,R.userData.baseIntensity=44,Q.add(R),Q.add(R.target),q.push(R)}),$.wallSpotInfo){let D=new j9(16773596,38,16,Math.PI/3.1,0.65,1.45);D.position.copy($.wallSpotInfo.pos),D.target.position.copy($.wallSpotInfo.target),D.castShadow=!0,D.shadow.mapSize.set(1024,1024),D.shadow.bias=-0.0006,D.shadow.normalBias=0.02,D.userData.baseIntensity=38,Q.add(D),Q.add(D.target),q.push(D)}let E=[],W=[{x:-3.95,y:N8.height-0.22,z:0,intensity:9},{x:-1.45,y:N8.height-0.22,z:0,intensity:11.5},{x:1.45,y:N8.height-0.22,z:0,intensity:12.5},{x:3.75,y:N8.height-0.22,z:0,intensity:11.5}];for(let D of W){let R=new V9(16185596,D.intensity,13.5,1.6);R.position.set(D.x,D.y,D.z),R.userData.baseIntensity=D.intensity,Q.add(R),E.push(R)}let O=new V9(14477536,2.8,3.6,1.8);return O.position.set(Z.crossPosition.x+0.35,Z.crossPosition.y+0.15,Z.crossPosition.z),Q.add(O),{hemiLight:U,studioKey:Y,studioRim:N,softboxLights:q,ceilingLights:E,crossLight:O}}var sU={id:"hall-1",name:"Камерный зал",shortName:"Зал 1",subtitle:"Архитектурный разрез · масштаб 1:1",meta:"10.8×6.5×3.6 м · сцена, ферма, скамьи",badge:"01",iconType:"chamber",fogDensity:0.022,controls:{minDistance:1.6,maxDistance:28},defaultPreset:"hero",cameraPresets:{hero:{label:"Как на фото",pos:new C(12.2,3.05,11.9),target:new C(-0.2,1.38,-0.25),fov:33},wide_rear:{label:"Камера сзади",pos:new C(4.85,1.86,0),target:new C(-3.4,1.82,0),fov:38},right_wall:{label:"Правая стена",pos:new C(2.45,1.98,-2.94),target:new C(-3.65,1.78,0.12),fov:45},stage:{label:"Сцена",pos:new C(2.8,1.88,2.55),target:new C(-4.1,1.65,0),fov:35},truss:{label:"Ферма и свет",pos:new C(2.65,2.88,1.55),target:new C(-1.15,3.08,0),fov:38},top:{label:"Вид сверху",pos:new C(1.5,13,5.4),target:new C(-0.3,0.5,0),fov:33},side_cutaway:{label:"Разрез сбоку",fullWidth:!0,pos:new C(0,1.82,18),target:new C(0,1.66,0),fov:28}},moods:{studio:{exposure:1.08,envIntensity:0.34,hemi:0.44,studioKey:1.38,studioRim:0.38,softboxMult:1,ceilingMult:1,crossMult:1},worship:{exposure:0.98,envIntensity:0.18,hemi:0.2,studioKey:0.58,studioRim:0.24,softboxMult:1.45,ceilingMult:0.28,crossMult:1.8},inspect:{exposure:1.28,envIntensity:0.62,hemi:0.82,studioKey:1.95,studioRim:0.72,softboxMult:1.15,ceilingMult:1.35,crossMult:1.1}},toggles:[{key:"ceiling",label:"Потолочные LED-лампы",defaultValue:!1},{key:"softboxes",label:"Софтбоксы сцены",defaultValue:!0},{key:"crossGlow",label:"Подсветка креста",defaultValue:!0}],build(J){let Q=WE(J),{root:$,lights:K,materials:Z,leftWallGroup:U}=Q;return{root:$,lights:K,materials:Z,applyLighting(Y,N){let q=Boolean(N.ceiling),X=Boolean(N.softboxes),E=Boolean(N.crossGlow);K.hemiLight.intensity=Y.hemi,K.studioKey.intensity=Y.studioKey,K.studioRim.intensity=Y.studioRim,K.softboxLights.forEach((W)=>{let O=W.userData.baseIntensity||44;W.visible=X,W.intensity=X?O*Y.softboxMult:0}),Z.softboxDiffuser.emissiveIntensity=X?2.2*Y.softboxMult:0.04,K.ceilingLights.forEach((W)=>{W.visible=q,W.intensity=q?W.userData.baseIntensity*Y.ceilingMult:0}),Z.ledTube.emissiveIntensity=q?3.4*Math.max(0.45,Y.ceilingMult):0.06,K.crossLight.visible=E,K.crossLight.intensity=E?2.8*Y.crossMult:0,Z.crossGlow.emissiveIntensity=E?0.9*Y.crossMult:0},updateVisibility(Y){if(U)U.visible=Y.z<N8.width/2-0.02&&Y.x<N8.length/2+0.15&&Y.y<N8.height+0.1},dispose(){JQ($)}}}};var O9={length:19.2,width:9,backstageEndX:-3.4,prosceniumFrontX:-2.85,stageApronEndX:-0.85,auditoriumHeight:5.2,backstageHeight:6.7,stageHeight:1.05,wallThick:0.36,plinthHeight:0.32,plinthOverhang:0.32};function UK(J,Q,$,K){let Z=K/2,U=new h6;return U.moveTo(J-Z,Q),U.lineTo(J-Z,$),U.lineTo(J+Z,$),U.lineTo(J+Z,Q),U.closePath(),U}function G6(J,Q,$,K,Z){let U=J.attributes.position,Y=J.attributes.uv;for(let N=0;N<U.count;N++)Y.setXY(N,(U.getX(N)-Q)/$,(U.getY(N)-K)/Z);Y.needsUpdate=!0}function iU(J,Q,$,K,Z=28,U=!1){let Y=K-$,N=(Q*Q+Y*Y)/(2*Y),q=K-N;for(let X=0;X<=Z;X++){let E=U?1-X/Z:X/Z,W=-Q+E*(2*Q),O=q+Math.sqrt(Math.max(0,N*N-W*W));J.lineTo(W,O)}}function BE(){let J=new p0;J.name="AuditoriumHallDiorama";let Q=QQ(),$=$Q(),K=hU(),Z=gU(),U=pU(),Y=mU(),N=ZK(),q=dU(),X=uU(),E=lU(),W=ZK();W.repeat.set(3,2);let O={birch:new g0({map:Q.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new g0({map:Q.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new g0({color:1447961,roughness:0.88,metalness:0.05}),mintWall:new g0({map:K,color:15398124,roughness:0.92,metalness:0.02}),creamPlaster:new g0({map:U,color:15460054,roughness:0.94,metalness:0.01}),archWhite:new g0({map:U,color:16184817,roughness:0.9,metalness:0.01}),rawConcrete:new g0({map:Z,color:14670802,roughness:0.95,metalness:0.02}),agedCeiling:new g0({map:U,color:16777215,roughness:0.95,metalness:0.01}),greenTimberCeiling:new g0({map:Y,color:16777215,roughness:0.82,metalness:0.04}),floorboards:new g0({map:N,color:16051941,roughness:0.78,metalness:0.03}),stageWood:new g0({map:W,color:14077890,roughness:0.86,metalness:0.02}),stageFrontWood:new g0({map:W,color:12761256,roughness:0.88,metalness:0.02}),stageEdgeTrim:new g0({color:7496786,roughness:0.72,metalness:0.05}),windowFrame:new g0({color:6443070,roughness:0.82,metalness:0.04}),creamDoor:new g0({map:Q.map,color:14208440,roughness:0.74,metalness:0.03}),windowLight:new g0({color:16775402,emissive:16773076,emissiveIntensity:2.35,roughness:0.2,side:g8}),darkMetal:new g0({color:1777185,roughness:0.46,metalness:0.72}),aluminum:new g0({color:13685976,roughness:0.28,metalness:0.88}),par64Lens:new g0({color:16774104,emissive:16768936,emissiveIntensity:2.2,roughness:0.18,metalness:0.1}),freeColorFace:new g0({map:q,emissiveMap:q,color:16777215,emissive:9619199,emissiveIntensity:1.35,roughness:0.24,metalness:0.25}),freeColorBadge:new g0({map:X,color:16777215,roughness:0.45,metalness:0.05}),ledScreenMat:new g0({map:E,emissiveMap:E,color:4937832,emissive:16777215,emissiveIntensity:0.95,roughness:0.78,metalness:0.02}),whitePlastic:new g0({color:15461094,roughness:0.55,metalness:0.05}),festoonBulb:new g0({color:16776694,emissive:16771266,emissiveIntensity:2.6,roughness:0.2}),studioFloor:new g0({map:$,color:16777215,roughness:0.9,metalness:0.04})},D=new T(new S9(65,64),O.studioFloor);D.rotation.x=-Math.PI/2,D.position.y=-(O9.plinthHeight+0.1),D.receiveShadow=!0,J.add(D);let{leftWallGroup:R,rearWallGroup:V,roofGroup:F,ceilingAttachments:H}=LE(J,O);CE(J,O);let _=wE(H,O),G=TE(H,O),L=SE(J,O,G);m7(F,[]),m7(J,[R,V,F]);let j=jE(J,_,G,L);return{root:J,lights:j,materials:O,leftWallGroup:R,rearWallGroup:V,roofGroup:F}}function LE(J,Q){let{length:$,width:K,backstageEndX:Z,prosceniumFrontX:U,auditoriumHeight:Y,backstageHeight:N,stageHeight:q,wallThick:X,plinthHeight:E,plinthOverhang:W}=O9,O=$/2,D=K/2,R=new p0;R.name="Hall2Shell",J.add(R);let V=new T(new o($+2*(X+W),E,K+2*(X+W)),Q.birch);V.position.set(0,-E/2-0.1,0),V.castShadow=!0,V.receiveShadow=!0,R.add(V);let F=new T(new o($+2*X,0.12,K+2*X),Q.birchDarker);F.position.set(0,-0.06,0),F.castShadow=!0,F.receiveShadow=!0,R.add(F);let H=O-U,_=new T(new H8(H,K),Q.floorboards);_.rotation.x=-Math.PI/2,_.position.set((U+O)/2,0.003,0),_.receiveShadow=!0,R.add(_);let G=new T(new o($+X,0.09,X),Q.birch);G.position.set(-X/2,0.045,D+X/2),G.castShadow=!0,G.receiveShadow=!0,R.add(G);let L=new T(new o(X,0.09,K+2*X),Q.birch);L.position.set(O+X/2,0.045,0),L.castShadow=!0,L.receiveShadow=!0,R.add(L);let j=new T(new o(X,N+X,K+2*X),Q.exteriorShell);j.position.set(-O-X/2,(N+X)/2,0),j.castShadow=!0,j.receiveShadow=!0,R.add(j);let I=new T(new H8(K,N-q),Q.rawConcrete);I.rotation.y=Math.PI/2,I.position.set(-O+0.006,q+(N-q)/2,0),I.receiveShadow=!0,R.add(I);let P=new T(new o(X+0.01,N+X,0.04),Q.birch);P.position.set(-O-X/2,(N+X)/2,D+X-0.015),P.castShadow=!0,P.receiveShadow=!0,R.add(P);let y=new T(new o(0.04,N+X,X+0.01),Q.birch);y.position.set(-O-0.015,(N+X)/2,D+X/2),y.castShadow=!0,y.receiveShadow=!0,R.add(y);let k=[-8.25,-6.5,-4.75],M=0.98,A=2.05,v=4.2,f=new _8;f.moveTo(-O-X,0),f.lineTo(0.8,0),f.lineTo(0.8,3.95),f.lineTo(2.9,3.95),f.lineTo(2.9,0),f.lineTo(O,0),f.lineTo(O,Y+X),f.lineTo(U,Y+X),f.lineTo(U,N+X),f.lineTo(-O-X,N+X),f.closePath();for(let W0 of k)f.holes.push(UK(W0,A,v,M));let m=new K9(f,{depth:X,bevelEnabled:!1}),i=new T(m,Q.exteriorShell);i.position.set(0,0,-D-X),i.castShadow=!0,i.receiveShadow=!0,R.add(i);let d=new _8;d.moveTo(-O,q),d.lineTo(Z,q),d.lineTo(Z,N),d.lineTo(-O,N),d.closePath();for(let W0 of k)d.holes.push(UK(W0,A,v,M));let t=new t8(d);G6(t,-O,Z- -O,q,N-q);let l=new T(t,Q.rawConcrete);l.position.set(0,0,-D+0.006),l.receiveShadow=!0,R.add(l);let e=new _8;e.moveTo(U,0),e.lineTo(0.8,0),e.lineTo(0.8,3.95),e.lineTo(2.9,3.95),e.lineTo(2.9,0),e.lineTo(O,0),e.lineTo(O,Y),e.lineTo(U,Y),e.closePath();let q0=new t8(e);G6(q0,U,H,0,Y);let G0=new T(q0,Q.mintWall);G0.position.set(0,0,-D+0.006),G0.receiveShadow=!0,R.add(G0);function S0(W0,V0,x0,a0){let Q8=v-A,E8=(A+v)/2,W8=X-0.02,$8=x0+a0*(W8/2),m0=new T(new o(M+0.02,0.04,W8),Q.rawConcrete);m0.position.set(V0,A+0.015,$8),m0.receiveShadow=!0,W0.add(m0);let M8=new T(new o(M+0.02,0.04,W8),Q.rawConcrete);M8.position.set(V0,v-0.015,$8),W0.add(M8);for(let r9 of[-1,1]){let s8=new T(new o(0.04,Q8,W8),Q.rawConcrete);s8.position.set(V0+r9*(M/2-0.015),E8,$8),s8.receiveShadow=!0,W0.add(s8)}let e0=x0+a0*(X-0.1),P8=0.055,k9=new T(new o(M,P8,0.07),Q.windowFrame);k9.position.set(V0,v-P8/2,e0),W0.add(k9);let f8=new T(new o(M,P8,0.07),Q.windowFrame);f8.position.set(V0,A+P8/2,e0),W0.add(f8);for(let r9 of[-1,1]){let s8=new T(new o(P8,Q8,0.07),Q.windowFrame);s8.position.set(V0+r9*(M/2-P8/2),E8,e0),W0.add(s8)}let y9=3.55,O8=new T(new o(M-0.08,0.05,0.06),Q.windowFrame);O8.position.set(V0,y9,e0),W0.add(O8);let m8=y9-A,d8=new T(new o(0.045,m8,0.055),Q.windowFrame);d8.position.set(V0,A+m8/2,e0),W0.add(d8);let A8=new T(new o(M-0.08,0.032,0.045),Q.windowFrame);A8.position.set(V0,2.8,e0),W0.add(A8);let T8=new T(new H8(M-0.02,Q8-0.02),Q.windowLight);if(T8.position.set(V0,E8,x0+a0*(X-0.03)),a0>0)T8.rotation.y=Math.PI;W0.add(T8)}for(let W0 of k)S0(R,W0,-D,-1);let s=0.8,Y0=2.9,M0=Y0-s,F0=(s+Y0)/2,N0=3.95,D0=2.45,b0=X-0.08;for(let W0 of[s+0.015,Y0-0.015]){let V0=new T(new o(0.03,N0,b0),Q.mintWall);V0.position.set(W0,N0/2,-D-b0/2),V0.receiveShadow=!0,R.add(V0)}let v0=new T(new o(M0,0.03,b0),Q.mintWall);v0.position.set(F0,N0-0.015,-D-b0/2),R.add(v0);let r=new T(new o(M0+0.12,N0+0.06,0.08),Q.exteriorShell);r.position.set(F0,N0/2,-D-X+0.042),r.castShadow=!0,r.receiveShadow=!0,R.add(r);let X0=new T(new H8(M0,N0-D0),Q.mintWall);X0.position.set(F0,D0+(N0-D0)/2,-D-0.275),X0.receiveShadow=!0,R.add(X0);let w=-D-0.28,z0=new T(new o(M0,0.07,0.09),Q.windowFrame);z0.position.set(F0,D0,w),R.add(z0);for(let W0 of[s+0.04,Y0-0.04]){let V0=new T(new o(0.06,D0,0.09),Q.windowFrame);V0.position.set(W0,D0/2,w),R.add(V0)}let Q0=(M0-0.14)/2,u=new T(new o(Q0,D0-0.05,0.05),Q.creamDoor);u.position.set(s+0.07+Q0/2,(D0-0.05)/2,w+0.01),u.castShadow=!0,u.receiveShadow=!0,R.add(u);for(let W0 of[0.55,1.35,2.05]){let V0=new T(new o(Q0-0.14,0.09,0.025),Q.birchDarker);V0.position.set(s+0.07+Q0/2,W0,w+0.036),R.add(V0)}let p=new T(new o(Q0,D0-0.05,0.05),Q.creamDoor);p.position.set(Y0-0.07-Q0/2,(D0-0.05)/2,w+0.01),p.castShadow=!0,p.receiveShadow=!0,R.add(p);for(let W0 of[0.55,1.35,2.05]){let V0=new T(new o(Q0-0.14,0.09,0.025),Q.birchDarker);V0.position.set(Y0-0.07-Q0/2,W0,w+0.036),R.add(V0)}for(let W0 of[F0-0.07,F0+0.07]){let V0=new T(new o(0.022,0.22,0.04),Q.darkMetal);V0.position.set(W0,1.08,w+0.05),R.add(V0)}let I0=U-Z,$0=2.95,k0=4.02,S=4.58,z=new _8;z.moveTo(-D,q),z.lineTo(-$0,q),z.lineTo(-$0,k0),iU(z,$0,k0,S,28,!1),z.lineTo($0,q),z.lineTo(D,q),z.lineTo(D,N),z.lineTo(-D,N),z.closePath();let g=new K9(z,{depth:I0,bevelEnabled:!1});g.rotateY(Math.PI/2);let Z0=g.attributes.position,U0=g.attributes.uv;for(let W0=0;W0<Z0.count;W0++)U0.setXY(W0,(Z0.getZ(W0)+D)/K,(Z0.getY(W0)-q)/(N-q));U0.needsUpdate=!0;let a=new T(g,Q.archWhite);a.position.set(Z,0,0),a.castShadow=!0,a.receiveShadow=!0,R.add(a);let f0=new _8;f0.moveTo(-D,q),f0.lineTo(-$0,q),f0.lineTo(-$0,k0),iU(f0,$0,k0,S,28,!1),f0.lineTo($0,q),f0.lineTo(D,q),f0.lineTo(D,Y),f0.lineTo(-D,Y),f0.closePath();let _0=new t8(f0);G6(_0,-D,K,q,Y-q),_0.rotateY(Math.PI/2);let P0=new T(_0,Q.archWhite);P0.position.set(U+0.006,0,0),P0.receiveShadow=!0,R.add(P0);let d0=new t8(z);G6(d0,-D,K,q,N-q),d0.rotateY(-Math.PI/2);let R0=new T(d0,Q.rawConcrete);R0.position.set(Z-0.006,0,0),R0.receiveShadow=!0,R.add(R0);let A0=new T(new o(0.04,N+X-Y,K+2*X),Q.exteriorShell);A0.position.set(U-0.016,Y+(N+X-Y)/2,0),A0.castShadow=!0,A0.receiveShadow=!0,R.add(A0);let i0=new T(new o(I0,N-q+X,X),Q.birch);i0.position.set((Z+U)/2,q+(N-q+X)/2,D+X/2),i0.castShadow=!0,i0.receiveShadow=!0,R.add(i0);let h0=new p0;h0.name="Hall2RoofCutaway",R.add(h0);let j0=new p0;j0.name="Hall2CeilingAttachments",h0.add(j0);let c0=U-(-O-X),n0=new T(new o(c0,X,K+2*X),Q.exteriorShell);n0.position.set((-O-X+U)/2,N+X/2,0),n0.castShadow=!0,n0.receiveShadow=!0,h0.add(n0);let R8=Z- -O,b=new T(new H8(R8,K),Q.greenTimberCeiling);b.rotation.x=Math.PI/2,b.position.set((-O+Z)/2,N-0.005,0),b.receiveShadow=!0,h0.add(b);let O0=new T(new o(H,X,K+2*X),Q.exteriorShell);O0.position.set((U+O)/2,Y+X/2,0),O0.castShadow=!0,O0.receiveShadow=!0,h0.add(O0);let J0=new T(new H8(H,K),Q.agedCeiling);J0.rotation.x=Math.PI/2,J0.position.set((U+O)/2,Y-0.005,0),J0.receiveShadow=!0,h0.add(J0);let K0=new T(new o(c0+0.012,X+0.008,0.04),Q.birch);K0.position.set((-O-X+U)/2,N+X/2,D+X-0.014),K0.castShadow=!0,K0.receiveShadow=!0,h0.add(K0);let w0=new T(new o(0.04,N-Y+X+0.008,0.04),Q.birch);w0.position.set(U-0.014,Y+(N-Y+X)/2,D+X-0.014),w0.castShadow=!0,w0.receiveShadow=!0,h0.add(w0);let B0=new T(new o(H+0.012,X+0.008,0.04),Q.birch);B0.position.set((U+O)/2,Y+X/2,D+X-0.014),B0.castShadow=!0,B0.receiveShadow=!0,h0.add(B0);let s0=new T(new o(H,0.03,X),Q.birchDarker);s0.position.set((U+O)/2,Y+0.005,D+X/2),h0.add(s0);let q8=new T(new o(0.04,X+0.008,K+2*X+0.012),Q.birch);q8.position.set(O-0.012,Y+X/2,0),q8.castShadow=!0,q8.receiveShadow=!0,h0.add(q8);let G8=new T(new o(0.04,Y+X,X+0.008),Q.birch);G8.position.set(O-0.012,(Y+X)/2,-D-X/2),G8.castShadow=!0,G8.receiveShadow=!0,R.add(G8);let l0=new p0;l0.name="Hall2SymmetricLeftWall",l0.visible=!1,R.add(l0);let j8=new _8;j8.moveTo(-Z,q),j8.lineTo(O,q),j8.lineTo(O,N),j8.lineTo(-Z,N),j8.closePath();for(let W0 of k)j8.holes.push(UK(-W0,A,v,M));let c8=new t8(j8);G6(c8,-Z,O- -Z,q,N-q),c8.rotateY(Math.PI);let M6=new T(c8,Q.rawConcrete);M6.position.set(0,0,D-0.008),M6.receiveShadow=!0,l0.add(M6);for(let W0 of k)S0(l0,W0,D-0.008,1);let w8=new _8;w8.moveTo(-O,0),w8.lineTo(-4.75,0),w8.lineTo(-4.75,2.15),w8.lineTo(-3.65,2.15),w8.lineTo(-3.65,0),w8.lineTo(-U,0),w8.lineTo(-U,Y),w8.lineTo(-O,Y),w8.closePath();let o9=new t8(w8);G6(o9,-O,H,0,Y),o9.rotateY(Math.PI);let k6=new T(o9,Q.mintWall);k6.position.set(0,0,D-0.008),k6.receiveShadow=!0,l0.add(k6);for(let W0 of[3.65,4.75]){let V0=new T(new o(0.04,2.15,0.2),Q.creamPlaster);V0.position.set(W0,1.075,D+0.08),l0.add(V0)}let K7=new T(new o(1.14,0.04,0.2),Q.creamPlaster);K7.position.set(4.2,2.15,D+0.08),l0.add(K7);let D9=D+0.1,Z7=new T(new o(1.1,0.06,0.08),Q.windowFrame);Z7.position.set(4.2,2.12,D9),l0.add(Z7);for(let W0 of[3.69,4.71]){let V0=new T(new o(0.06,2.12,0.08),Q.windowFrame);V0.position.set(W0,1.06,D9),l0.add(V0)}let a9=0.96,U7=2.09,z6=new T(new o(a9,U7,0.05),Q.creamDoor);z6.position.set(4.2,U7/2,D9),z6.receiveShadow=!0,l0.add(z6);for(let W0 of[0.48,1.18,1.78]){let V0=new T(new o(a9-0.14,0.08,0.024),Q.birchDarker);V0.position.set(4.2,W0,D9-0.028),l0.add(V0)}let d7=new T(new o(0.022,0.2,0.04),Q.darkMetal);d7.position.set(3.84,1.02,D9-0.04),l0.add(d7);let n8=new p0;n8.name="Hall2SymmetricRearWall",n8.visible=!1,R.add(n8);let e8=new _8;e8.moveTo(-D,0),e8.lineTo(-0.85,0),e8.lineTo(-0.85,2.25),e8.lineTo(0.65,2.25),e8.lineTo(0.65,0),e8.lineTo(D,0),e8.lineTo(D,Y),e8.lineTo(-D,Y),e8.closePath();let Y7=new t8(e8);G6(Y7,-D,K,0,Y),Y7.rotateY(-Math.PI/2);let N7=new T(Y7,Q.mintWall);N7.position.set(O-0.008,0,0),N7.receiveShadow=!0,n8.add(N7);let _6=-0.85,B=0.65,x=(_6+B)/2,c=B-_6,n=2.25;for(let W0 of[_6,B]){let V0=new T(new o(0.15,n,0.04),Q.creamPlaster);V0.position.set(O+0.065,n/2,W0),n8.add(V0)}let h=new T(new o(0.15,0.04,c+0.04),Q.creamPlaster);h.position.set(O+0.065,n,x),n8.add(h);let E0=O+0.08,L0=new T(new o(0.08,0.06,c),Q.windowFrame);L0.position.set(E0,n-0.03,x),n8.add(L0);for(let W0 of[_6+0.04,B-0.04]){let V0=new T(new o(0.08,n,0.06),Q.windowFrame);V0.position.set(E0,n/2,W0),n8.add(V0)}let T0=(c-0.14)/2,y0=n-0.06;for(let W0 of[-1,1]){let V0=x+W0*(T0/2+0.005),x0=new T(new o(0.05,y0,T0),Q.creamDoor);x0.position.set(E0,y0/2,V0),x0.receiveShadow=!0,n8.add(x0);for(let Q8 of[0.5,1.24,1.88]){let E8=new T(new o(0.024,0.08,T0-0.12),Q.birchDarker);E8.position.set(E0-0.028,Q8,V0),n8.add(E8)}let a0=new T(new o(0.04,0.2,0.022),Q.darkMetal);a0.position.set(E0-0.042,1.04,x+W0*0.065),n8.add(a0)}return{leftWallGroup:l0,rearWallGroup:n8,roofGroup:h0,ceilingAttachments:j0}}function CE(J,Q){let{length:$,width:K,prosceniumFrontX:Z,stageApronEndX:U,stageHeight:Y,wallThick:N}=O9,q=$/2,X=K/2,E=new p0;E.name="Hall2Stage",J.add(E);let W=Z- -q,O=new T(new o(W,Y,K),Q.exteriorShell);O.position.set((-q+Z)/2,Y/2,0),O.castShadow=!0,O.receiveShadow=!0,E.add(O);let D=new T(new H8(W,K),Q.stageWood);D.rotation.x=-Math.PI/2,D.position.set((-q+Z)/2,Y+0.003,0),D.receiveShadow=!0,E.add(D);function R(k,M,A,v,f){let m=new H8(k,M);m.rotateX(-Math.PI/2);let i=m.attributes.position,d=m.attributes.uv;for(let l=0;l<i.count;l++){let e=A+i.getX(l),q0=v+i.getZ(l);d.setXY(l,(e+q)/W,(q0+X)/K)}d.needsUpdate=!0;let t=new T(m,Q.stageWood);return t.position.set(A,f+0.003,v),t.receiveShadow=!0,t}let V=new T(new o(W,Y,N),Q.birchDarker);V.position.set((-q+Z)/2,Y/2,X+N/2),V.castShadow=!0,V.receiveShadow=!0,E.add(V);let F=U-Z,H=6.04,_=(Z+U)/2,G=new T(new o(F,Y,H),Q.stageFrontWood);G.position.set(_,Y/2,0),G.castShadow=!0,G.receiveShadow=!0,E.add(G),E.add(R(F,H,_,0,Y));let L=new T(new o(0.032,0.032,H+0.01),Q.stageEdgeTrim);L.position.set(U-0.005,Y-0.012,0),E.add(L);let j=6,I=Y/j,P=0.28,y=X-3.02;for(let k of[-1,1]){let M=k*(3.02+y/2);for(let A=0;A<j;A++){let v=(A+1)*I,f=U-A*P,m=f-Z,i=new T(new o(m,v,y),Q.stageFrontWood);i.position.set(Z+m/2,v/2,M),i.castShadow=!0,i.receiveShadow=!0,E.add(i),E.add(R(m,y,Z+m/2,M,v));let d=new T(new o(0.024,0.02,y),Q.stageEdgeTrim);d.position.set(f-0.008,v-0.008,M),E.add(d)}}}function wE(J,Q){let{width:$,auditoriumHeight:K}=O9,Z=$/2,U=new p0;U.name="Hall2CeilingFixtures",J.add(U);let Y=[-2.1,1.2,4.5,7.8],N=[-3.4,-1.7,0,1.7,3.4],q=K-0.28,X=0.08,E=new o6(0.055,10,8),W=new u0(0.028,0.032,0.075,10),O=new u0(0.004,0.004,0.14,6);for(let D of Y){let R=[];for(let H=0;H<=16;H++){let _=H/16,G=-Z+_*$,L=q-X*Math.sin(_*Math.PI);R.push(new C(D,L,G))}let V=new c9(R),F=new T(new n9(V,24,0.008,6,!1),Q.darkMetal);U.add(F);for(let H of N){let _=(H+Z)/$,G=q-X*Math.sin(_*Math.PI),L=new T(O,Q.darkMetal);L.position.set(D,G-0.07,H),U.add(L);let j=new T(W,Q.whitePlastic);j.position.set(D,G-0.155,H),U.add(j);let I=new T(E,Q.festoonBulb);I.position.set(D,G-0.23,H),I.scale.set(0.92,1.15,0.92),U.add(I)}}return{wireXs:Y,bulbY:q-0.34}}function oU(J,Q=0.018){let $=new p0,K=Q+0.016,Z=new T(new E9(Q+0.008,0.01,8,18),J.aluminum);Z.scale.set(1,1,1.75),$.add(Z);let U=new T(new o(0.026,0.024,0.036),J.aluminum);U.position.set(K+0.004,0.004,0),$.add(U);let Y=new T(new o(0.014,0.056,0.016),J.darkMetal);Y.position.set(K+0.028,0.004,0),Y.rotation.x=0.35,$.add(Y);let N=0.075,q=new T(new u0(0.009,0.009,N,10),J.aluminum);return q.position.set(0,-K-N/2,0),$.add(q),{group:$,pinTipY:-K-N}}function aU(J,Q,$,K,Z,U,Y=18){let N=new p0;J.add(N);let q=-K/2,X=0.13,E=0.018,W=new u0(E,E,K,10);W.rotateX(Math.PI/2);for(let[H,_]of[[-X,-X],[X,-X],[-X,X],[X,X]]){let G=new T(W,U.aluminum);G.position.set(Q+H,$+_,0),G.castShadow=!0,N.add(G)}let O=new C(0,1,0);function D(H,_,G=0.009){let L=new C().subVectors(_,H),j=L.length(),I=new T(new u0(G,G,j,6),U.aluminum);I.position.copy(H).add(_).multiplyScalar(0.5),I.quaternion.setFromUnitVectors(O,L.normalize()),N.add(I)}let R=K/Y;for(let H=0;H<=Y;H++){let _=q+H*R;if(H===0||H===Y||H%2===0){let G=new C(Q-X,$-X,_),L=new C(Q+X,$-X,_),j=new C(Q+X,$+X,_),I=new C(Q-X,$+X,_);D(G,L,0.011),D(L,j,0.011),D(j,I,0.011),D(I,G,0.011)}if(H<Y){let G=_+R,L=H%2===0;D(new C(Q+X,$+(L?-X:X),_),new C(Q+X,$+(L?X:-X),G)),D(new C(Q-X,$+(L?X:-X),_),new C(Q-X,$+(L?-X:X),G)),D(new C(Q+(L?-X:X),$+X,_),new C(Q+(L?X:-X),$+X,G)),D(new C(Q+(L?X:-X),$-X,_),new C(Q+(L?-X:X),$-X,G))}}let V=Math.max(0.08,Z-($+X)),F=Math.min(K*0.42,K/2-0.35);for(let H of[-F,0,F]){let _=new T(new u0(0.015,0.015,V,8),U.darkMetal);_.position.set(Q,$+X+V/2,H),N.add(_);let G=new T(new o(0.18,0.025,0.18),U.darkMetal);G.position.set(Q,Z-0.014,H),N.add(G)}return{group:N,halfBox:X,chordRadius:E}}function PE(J){let Q=new p0,$=new T(new u0(0.105,0.105,0.34,18),J.darkMetal);$.rotation.x=Math.PI/2,$.position.set(0,0,0.04),$.castShadow=!0,Q.add($);let K=new T(new u0(0.112,0.112,0.045,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,-0.09),Q.add(K);let Z=new T(new o6(0.105,16,10,0,Math.PI*2,0,Math.PI/2),J.darkMetal);Z.rotation.x=-Math.PI/2,Z.position.set(0,0,-0.13),Z.castShadow=!0,Q.add(Z);let U=new T(new E9(0.104,0.008,8,20),J.darkMetal);U.position.set(0,0,0.21),Q.add(U);let Y=new T(new S9(0.094,16),J.par64Lens);Y.position.set(0,0,0.195),Q.add(Y);let N=0.218,q=0.25,X=0.022;for(let E of[-1,1]){let W=new T(new o(q,X,0.006),J.darkMetal);W.position.set(0,E*(q/2-X/2),N),Q.add(W);let O=new T(new o(X,q,0.006),J.darkMetal);O.position.set(E*(q/2-X/2),0,N),Q.add(O);let D=new T(new o(0.036,0.018,0.02),J.aluminum);D.position.set(0,E*(q/2+0.004),N-0.004),Q.add(D)}return Q}function AE(J){let Q=new p0,$=new T(new u0(0.12,0.118,0.125,18),J.darkMetal);$.rotation.x=Math.PI/2,$.position.set(0,0,0),$.castShadow=!0,Q.add($);for(let N=0;N<12;N++){let q=N*Math.PI*2/12,X=new T(new o(0.012,0.016,0.11),J.darkMetal);X.position.set(Math.cos(q)*0.122,Math.sin(q)*0.122,-0.004),X.rotation.z=q,Q.add(X)}let K=new T(new u0(0.116,0.095,0.04,16),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,-0.08),K.castShadow=!0,Q.add(K);let Z=new H8(0.078,0.04);for(let N of[-1,1]){let q=new T(Z,J.freeColorBadge);q.position.set(N*0.128,0.018,0.004),q.rotation.y=N>0?Math.PI/2:-Math.PI/2,Q.add(q)}let U=new T(new E9(0.116,0.01,8,22),J.darkMetal);U.position.set(0,0,0.062),Q.add(U);let Y=new T(new S9(0.11,20),J.freeColorFace);return Y.position.set(0,0,0.065),Q.add(Y),Q}function TE(J,Q){let $=new p0;$.name="Hall2TrussesAndLights",J.add($);let K=2.35,Z=4.58,U=aU($,K,Z,6.4,O9.auditoriumHeight,Q,18),Y=[-2.4,-0.8,0.8,2.4],N=K-U.halfBox,q=Z-U.halfBox;for(let V of Y){let F=new p0;F.position.set(N,q,V),$.add(F);let{group:H,pinTipY:_}=oU(Q,U.chordRadius);H.rotation.y=Math.PI,F.add(H);let G=-0.175,L=new C(N,q+_+G,V),j=new C(-2.4,2.15,V*0.72),I=new C().subVectors(j,L),P=Math.hypot(I.x,I.z),y=new p0;y.position.set(0,_,0),y.rotation.y=Math.atan2(I.x,I.z),F.add(y);let k=new T(new o(0.285,0.022,0.03),Q.darkMetal);k.position.set(0,-0.014,0),y.add(k);for(let A of[-1,1]){let v=new T(new o(0.022,0.175,0.03),Q.darkMetal);v.position.set(A*0.132,-0.095,0),y.add(v);let f=new T(new u0(0.026,0.026,0.026,10),Q.darkMetal);f.rotation.z=Math.PI/2,f.position.set(A*0.154,G,0),y.add(f)}let M=PE(Q);M.position.set(0,G,0),M.rotation.x=Math.atan2(-I.y,P),y.add(M)}let X=-6.1,E=4.62,W=aU($,X,E,6,O9.backstageHeight,Q,18),O=[-2.5,-1.5,-0.5,0.5,1.5,2.5],D=X+W.halfBox,R=E-W.halfBox;for(let V of O){let F=new p0;F.position.set(D,R,V),$.add(F);let{group:H,pinTipY:_}=oU(Q,W.chordRadius);F.add(H);let G=-0.175,L=new C(D,R+_+G,V),j=new C(-2.2,1.85,V*0.85),I=new C().subVectors(j,L),P=Math.hypot(I.x,I.z),y=new p0;y.position.set(0,_,0),y.rotation.y=Math.atan2(I.x,I.z),F.add(y);let k=new T(new o(0.325,0.02,0.026),Q.darkMetal);k.position.set(0,-0.012,0),y.add(k);let M=new T(new o(0.3,0.018,0.024),Q.darkMetal);M.position.set(0,-0.036,-0.058),M.rotation.x=0.25,y.add(M);for(let v of[-1,1]){let f=new T(new o(0.018,0.175,0.026),Q.darkMetal);f.position.set(v*0.154,-0.095,0),y.add(f);let m=new T(new o(0.016,0.155,0.024),Q.darkMetal);m.position.set(v*0.142,-0.105,-0.028),m.rotation.x=-0.3,y.add(m);let i=new T(new u0(0.028,0.028,0.026,10),Q.darkMetal);i.rotation.z=Math.PI/2,i.position.set(v*0.172,G,0),y.add(i)}let A=AE(Q);A.position.set(0,G,0),A.rotation.x=Math.atan2(-I.y,P),y.add(A)}return{frontTrussX:K,frontTrussY:Z,backTrussX:X,backTrussY:E}}function SE(J,Q,$){let K=new p0;K.name="Hall2LedScreen16x9",J.add(K);let Z=O9.stageHeight,U=$.backTrussX,Y=4.8,N=2.7,q=Z+0.032,X=q+N/2,E=new T(new o(0.11,N+0.06,Y+0.06),Q.darkMetal);E.position.set(U,X,0),E.castShadow=!0,E.receiveShadow=!0,K.add(E);let W=new T(new H8(Y,N),Q.ledScreenMat);W.rotation.y=Math.PI/2,W.position.set(U+0.058,X,0),K.add(W);let O=U-0.062;for(let H=0;H<=8;H++){let _=-Y/2+H*Y/8,G=new T(new o(0.025,N,0.024),Q.exteriorShell);G.position.set(O,X,_),K.add(G)}for(let H=0;H<=5;H++){let _=q+H*N/5,G=new T(new o(0.025,0.024,Y),Q.exteriorShell);G.position.set(O,_,0),K.add(G)}let D=new T(new o(0.09,0.42,0.64),Q.exteriorShell);D.position.set(U-0.1,q+0.55,0),K.add(D);let R=U-0.17,F=q+N-0.22-Z;for(let H of[-1.85,0,1.85]){let _=new T(new o(0.065,F,0.065),Q.darkMetal);_.position.set(R,Z+F/2,H),_.castShadow=!0,K.add(_);let G=new T(new o(0.62,0.045,0.12),Q.darkMetal);G.position.set(U-0.35,Z+0.0225,H),G.castShadow=!0,K.add(G);for(let y of[Z+0.55,Z+2.15]){let k=new T(new o(0.11,0.04,0.04),Q.darkMetal);k.position.set(U-0.115,y,H),k.castShadow=!0,K.add(k)}let L=new C(R,Z+1.05,H),j=new C(U-0.61,Z+0.04,H),I=new C().subVectors(j,L),P=new T(new o(0.036,I.length(),0.036),Q.darkMetal);P.position.copy(L).add(j).multiplyScalar(0.5),P.quaternion.setFromUnitVectors(new C(0,1,0),I.clone().normalize()),P.castShadow=!0,K.add(P)}return{screenX:U,screenCenterY:X}}function jE(J,Q,$,K){let Z=new t6(15002856,2499616,0.5);J.add(Z);let U=new s9(16774632,1.35);U.position.set(16,19,17.5),U.castShadow=!0,U.shadow.mapSize.set(2048,2048),U.shadow.camera.near=2,U.shadow.camera.far=56,U.shadow.camera.left=-14,U.shadow.camera.right=14,U.shadow.camera.top=14,U.shadow.camera.bottom=-14,U.shadow.bias=-0.0005,U.shadow.normalBias=0.03,J.add(U);let Y=new s9(13162726,0.42);Y.position.set(-14,11,-15),J.add(Y);let N=[],q=new j9(16773332,145,22,Math.PI/2.6,0.55,1.3);q.position.set(-6.5,4.1,-4.35),q.target.position.set(-6.6,1.05,0.6),q.castShadow=!0,q.shadow.mapSize.set(1024,1024),q.shadow.bias=-0.0006,q.shadow.normalBias=0.025,q.userData.baseIntensity=145,J.add(q),J.add(q.target),N.push(q);let X=[];for(let D of Q.wireXs){let R=new V9(16772040,22,16,1.55);R.position.set(D,Q.bulbY-0.15,0),R.userData.baseIntensity=22,J.add(R),X.push(R)}let E=[];for(let D of[-1.6,1.6]){let R=new j9(16768168,68,18,Math.PI/4,0.62,1.4);R.position.set(2.1,4.25,D),R.target.position.set(-2.9,1.9,D*0.55),R.castShadow=!0,R.shadow.mapSize.set(1024,1024),R.shadow.bias=-0.0006,R.shadow.normalBias=0.025,R.userData.baseIntensity=68,J.add(R),J.add(R.target),E.push(R)}let W=[];for(let D of[-1.5,1.5]){let R=new j9(9751807,78,16,Math.PI/2.8,0.68,1.35);R.position.set($.backTrussX+0.25,$.backTrussY-0.3,D),R.target.position.set(-2.2,1.3,D*0.55),R.userData.baseIntensity=78,J.add(R),J.add(R.target),W.push(R)}let O=new V9(5999556,12,9.5,1.6);return O.position.set(K.screenX+1.85,K.screenCenterY-0.65,0),O.userData.baseIntensity=12,J.add(O),{hemiLight:Z,studioKey:U,studioRim:Y,daylightLights:N,festoonLights:X,frontParLights:E,backLedLights:W,ledScreenLight:O}}var rU={id:"hall-2",name:"Актовый зал",shortName:"Зал 2",subtitle:"Архитектурный разрез · по видеообзору",meta:"19.2×9.0×6.7 м · арка, фермы, LED-экран",badge:"02",iconType:"auditorium",fogDensity:0.012,controls:{minDistance:2.2,maxDistance:52},defaultPreset:"hero",cameraPresets:{hero:{label:"Общий разрез",pos:new C(22.5,7.8,21.8),target:new C(1.1,2.35,-0.4),fov:35},entrance:{label:"Вход в зал",pos:new C(7.6,2.05,0.35),target:new C(-5.5,2.45,-0.1),fov:46},from_stage:{label:"Вид со сцены",pos:new C(-2.2,2.75,0),target:new C(8.8,2.25,-0.4),fov:48},stage_front:{label:"Сцена и арка",pos:new C(3.6,2.15,0),target:new C(-5.6,2.55,0),fov:44},truss:{label:"Фермы и свет",pos:new C(5.2,3.9,2.7),target:new C(-4.8,3.65,-0.2),fov:46},backstage:{label:"Закулисье",pos:new C(-3.8,2.7,3.4),target:new C(-6.2,2.55,-0.4),fov:48},top:{label:"Вид сверху",pos:new C(2.2,27.5,9.2),target:new C(1.4,0.8,0),fov:35},side_cutaway:{label:"Разрез сбоку",pos:new C(2.1,3.1,32.5),target:new C(2.1,2.85,0),fov:30}},moods:{studio:{exposure:1.05,envIntensity:0.36,hemi:0.5,studioKey:1.35,studioRim:0.42,festoonMult:0.92,daylightMult:0.92,parMult:0.58,backLedMult:0.95,screenMult:0.95},worship:{exposure:0.92,envIntensity:0.08,hemi:0.1,studioKey:0.18,studioRim:0.12,festoonMult:0.08,daylightMult:0.04,parMult:1.15,backLedMult:2.35,screenMult:1.25},inspect:{exposure:1.24,envIntensity:0.62,hemi:0.88,studioKey:1.85,studioRim:0.72,festoonMult:1.25,daylightMult:1.2,parMult:1.05,backLedMult:1.1,screenMult:0.95}},toggles:[{key:"festoon",label:"Гирлянды ламп",defaultValue:!0},{key:"daylight",label:"Дневной свет (окна)",defaultValue:!0},{key:"stageRig",label:"Фермы и PAR-свет",defaultValue:!0},{key:"ledScreen",label:"LED-экран 16:9",defaultValue:!0}],build(){let J=BE(),{root:Q,lights:$,materials:K,leftWallGroup:Z,rearWallGroup:U,roofGroup:Y}=J;return{root:Q,lights:$,materials:K,applyLighting(N,q){let X=Boolean(q.festoon),E=Boolean(q.daylight),W=Boolean(q.stageRig),O=Boolean(q.ledScreen);$.hemiLight.intensity=N.hemi,$.studioKey.intensity=N.studioKey,$.studioRim.intensity=N.studioRim,$.festoonLights.forEach((D)=>{D.visible=X,D.intensity=X?D.userData.baseIntensity*N.festoonMult:0}),K.festoonBulb.emissiveIntensity=X?2.6*Math.max(0.28,N.festoonMult):0.05,$.daylightLights.forEach((D)=>{D.visible=E,D.intensity=E?D.userData.baseIntensity*N.daylightMult:0}),K.windowLight.emissiveIntensity=E?2.35*Math.max(0.18,N.daylightMult):0.08,$.frontParLights.forEach((D)=>{D.visible=W,D.intensity=W?D.userData.baseIntensity*N.parMult:0}),K.par64Lens.emissiveIntensity=W?2.2*Math.max(0.45,N.parMult):0.04,$.backLedLights.forEach((D)=>{D.visible=W,D.intensity=W?D.userData.baseIntensity*N.backLedMult:0}),K.freeColorFace.emissiveIntensity=W?1.35*Math.max(0.45,N.backLedMult):0.05,$.ledScreenLight.visible=O,$.ledScreenLight.intensity=O?$.ledScreenLight.userData.baseIntensity*N.screenMult:0,K.ledScreenMat.emissiveIntensity=O?N.screenMult:0,K.ledScreenMat.color.setHex(O?4937832:2237995)},updateVisibility(N){let q=O9.length/2,X=O9.width/2;if(Z)Z.visible=N.z<X-0.05&&N.x<q+0.25&&N.y<O9.backstageHeight+0.05;if(U)U.visible=N.x<q-0.15&&N.z<X-0.05&&N.z>-X+0.05&&N.y<O9.auditoriumHeight+0.05;if(Y)Y.visible=N.y<10.5},dispose(){JQ(Q)}}}};var i9=[sU,rU];function tU(J){return i9.find((Q)=>Q.id===J)||i9[0]}function yE(J){if(J==="auditorium")return`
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
  `}function YK(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function eU(){let J=document.getElementById("scene-canvas");if(!J){YK("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let Q;try{Q=new e$({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1})}catch(u){YK(`Ваш браузер не поддерживает WebGL: ${u?.message||u}`);return}Q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Q.setSize(window.innerWidth,window.innerHeight),Q.outputColorSpace=n6,Q.toneMapping=MJ,Q.shadowMap.enabled=!0,Q.shadowMap.type=WJ,Q.shadowMap.autoUpdate=!1,Q.shadowMap.needsUpdate=!0;let $=new i6;$.background=new J8(723981),$.fog=new y7(723981,0.022);let K=new g7(Q),Z=K.fromScene(new KK,0.04).texture;$.environment=Z,K.dispose();let U=new y8(33,window.innerWidth/window.innerHeight,0.1,180),Y=new $K(U,J);Y.enableDamping=!0,Y.dampingFactor=0.08,Y.rotateSpeed=0.72,Y.zoomSpeed=0.85,Y.panSpeed=0.7,Y.maxPolarAngle=Math.PI*0.495,Y.autoRotate=!1,Y.autoRotateSpeed=0.55;let N=document.getElementById("hall-title"),q=document.getElementById("hall-subtitle"),X=document.getElementById("hall-count-label"),E=document.getElementById("hall-menu-count"),W=document.getElementById("btn-hall-menu"),O=document.getElementById("hall-menu"),D=document.getElementById("hall-menu-list"),R=document.getElementById("hall-switcher"),V=document.getElementById("camera-preset-grid"),F=document.getElementById("hall-toggle-list"),H=document.querySelectorAll("[data-mood]"),_=document.getElementById("toggle-autorotate"),G=document.getElementById("btn-reset"),L=document.getElementById("btn-toggle-panel"),j=document.getElementById("control-panel"),I=null,P=null,y="studio",k={},M=null,A=null,v=!1,f=0,m=0,i=!1,d=14,t=new C,l=new C;function e(u=2){if(f=Math.max(f,u),A===null)A=requestAnimationFrame(Q0)}function q0(u){if(!O||!W)return;O.classList.toggle("is-closed",!u),W.setAttribute("aria-expanded",String(u))}function G0(u){if(!I)return;let p=I.cameraPresets[u]||I.cameraPresets[I.defaultPreset];if(!p)return;if(M=null,U.position.copy(p.pos),Y.target.copy(p.target),U.fov=p.fov??33,U.updateProjectionMatrix(),Y.update(),P)P.updateVisibility(U.position);e(3)}function S0(u){if(!I)return;let p=I.cameraPresets[u];if(!p)return;M={startTime:performance.now(),duration:750,fromPos:U.position.clone(),toPos:p.pos.clone(),fromTarget:Y.target.clone(),toTarget:p.target.clone(),fromFov:U.fov,toFov:p.fov??33},e(4)}function s(){if(!I||!P)return;let u=I.moods[y]||I.moods.studio;Q.toneMappingExposure=u.exposure,$.environmentIntensity=u.envIntensity,P.applyLighting(u,k),Q.shadowMap.needsUpdate=!0,e(2)}function Y0(){H.forEach((u)=>{u.classList.toggle("active",u.getAttribute("data-mood")===y)})}function M0(){if(X)X.textContent=`Залы · ${i9.length}`;if(E)E.textContent=String(i9.length);if(!D)return;D.innerHTML="";for(let u of i9){let p=document.createElement("button");p.type="button",p.className="hall-option",p.setAttribute("role","menuitemradio"),p.setAttribute("data-hall-id",u.id),p.innerHTML=`
        <span class="hall-option-icon">${yE(u.iconType)}</span>
        <span class="hall-option-body">
          <span class="hall-option-title-row">
            <span class="hall-option-badge">${u.badge}</span>
            <span class="hall-option-name">${u.name}</span>
          </span>
          <span class="hall-option-meta">${u.meta}</span>
        </span>
        <span class="hall-option-check" aria-hidden="true">✓</span>
      `,p.addEventListener("click",()=>{if(q0(!1),!I||I.id!==u.id)D0(u.id,{updateUrl:!0})}),D.appendChild(p)}}function F0(u){if(!V||!I)return;V.innerHTML="";for(let[p,I0]of Object.entries(I.cameraPresets)){let $0=document.createElement("button");if($0.type="button",$0.className=p===u?"chip active":"chip",$0.setAttribute("data-camera",p),I0.fullWidth)$0.style.gridColumn="1 / -1";$0.textContent=I0.label,$0.addEventListener("click",()=>{V.querySelectorAll("[data-camera]").forEach((k0)=>{k0.classList.toggle("active",k0===$0)}),S0(p)}),V.appendChild($0)}}function N0(){if(!F||!I)return;F.innerHTML="",k={};for(let u of I.toggles){k[u.key]=Boolean(u.defaultValue);let p=document.createElement("label");p.className="toggle-row";let I0=document.createElement("span");I0.textContent=u.label;let $0=document.createElement("input");$0.type="checkbox",$0.id=`toggle-${u.key}`,$0.checked=k[u.key],$0.addEventListener("change",(S)=>{k[u.key]=S.target.checked,s()});let k0=document.createElement("span");k0.className="switch",k0.setAttribute("aria-hidden","true"),p.appendChild(I0),p.appendChild($0),p.appendChild(k0),F.appendChild(p)}}function D0(u,{camKey:p=null,moodKey:I0=null,updateUrl:$0=!1}={}){let k0=tU(u);if(M=null,P)P.dispose(),P=null;if(I=k0,P=I.build($),$.add(P.root),$.fog.density=I.fogDensity??0.02,Y.minDistance=I.controls?.minDistance??1.6,Y.maxDistance=I.controls?.maxDistance??32,N)N.textContent=I.name;if(q)q.textContent=I.subtitle;if(document.title=`${I.name} — 3D-макет`,D)D.querySelectorAll("[data-hall-id]").forEach((z)=>{let g=z.getAttribute("data-hall-id")===I.id;z.classList.toggle("active",g),z.setAttribute("aria-checked",String(g))});let S=p&&I.cameraPresets[p]?p:I.defaultPreset;if(y=I0&&I.moods[I0]?I0:"studio",F0(S),N0(),Y0(),s(),G0(S),$0){let z=new URL(window.location.href);z.searchParams.set("hall",I.id),z.searchParams.delete("cam"),window.history.replaceState({},"",z.toString())}}window.__HALL_STATS__=()=>({hallId:I?I.id:null,calls:Q.info.render.calls,triangles:Q.info.render.triangles,geometries:Q.info.memory.geometries,textures:Q.info.memory.textures,programs:Q.info.programs?Q.info.programs.length:0,pixelRatio:Q.getPixelRatio()}),window.__LIST_HALLS__=()=>i9.map((u)=>({id:u.id,name:u.name,shortName:u.shortName})),window.__SWITCH_HALL__=(u,p={})=>D0(u,{updateUrl:!1,...p}),window.__SET_CAMERA__=(u,p,I0=35)=>{if(M=null,U.position.set(u[0],u[1],u[2]),Y.target.set(p[0],p[1],p[2]),U.fov=I0,U.updateProjectionMatrix(),Y.update(),P)P.updateVisibility(U.position);e(3)},M0();let b0=new URLSearchParams(window.location.search),v0=b0.get("hall")||i9[0].id,r=b0.get("cam"),X0=b0.get("mood");if(D0(v0,{camKey:r,moodKey:X0,updateUrl:!1}),b0.get("clean")==="1")for(let u of["hud-header","control-panel","hud-footer"]){let p=document.getElementById(u);if(p)p.style.display="none"}if(W)W.addEventListener("click",(u)=>{u.stopPropagation();let p=O?.classList.contains("is-closed");q0(Boolean(p))});if(document.addEventListener("click",(u)=>{if(!R||!O||O.classList.contains("is-closed"))return;if(!R.contains(u.target))q0(!1)}),document.addEventListener("keydown",(u)=>{if(u.key==="Escape")q0(!1)}),Y.addEventListener("start",()=>{M=null,v=!0,e(1)}),Y.addEventListener("end",()=>{v=!1,e(1)}),Y.addEventListener("change",()=>{e(2)}),J.addEventListener("pointermove",()=>{if(v)e(1)},{passive:!0}),J.addEventListener("wheel",()=>e(1),{passive:!0}),H.forEach((u)=>{u.addEventListener("click",()=>{y=u.getAttribute("data-mood")||"studio",Y0(),s()})}),_)_.addEventListener("change",(u)=>{if(Y.autoRotate=u.target.checked,Y.autoRotate)e(2)});if(G)G.addEventListener("click",()=>{if(!I)return;let u=I.defaultPreset;if(V)V.querySelectorAll("[data-camera]").forEach((p)=>{p.classList.toggle("active",p.getAttribute("data-camera")===u)});S0(u)});if(L&&j)L.addEventListener("click",()=>{let u=j.classList.toggle("is-collapsed");L.setAttribute("aria-expanded",String(!u))});J.addEventListener("webglcontextlost",(u)=>{if(u.preventDefault(),A!==null)cancelAnimationFrame(A),A=null;YK("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function w(){let{innerWidth:u,innerHeight:p}=window;U.aspect=u/p,U.updateProjectionMatrix(),Q.setSize(u,p),e(2)}window.addEventListener("resize",w);function z0(u){return 1-Math.pow(1-u,3)}function Q0(u){if(A=null,i&&u-m<d){A=requestAnimationFrame(Q0);return}if(m=u,M){let I0=Math.min(1,(u-M.startTime)/M.duration),$0=z0(I0);U.position.lerpVectors(M.fromPos,M.toPos,$0),Y.target.lerpVectors(M.fromTarget,M.toTarget,$0);let k0=M.fromFov+(M.toFov-M.fromFov)*$0;if(Math.abs(k0-U.fov)>0.0001)U.fov=k0,U.updateProjectionMatrix();if(I0>=1)M=null}if(t.copy(U.position),l.copy(Y.target),Y.update(),P)P.updateVisibility(U.position);if(Q.render($,U),!i){i=!0;let I0=document.getElementById("loading-overlay");if(I0)I0.classList.add("is-hidden")}let p=t.distanceToSquared(U.position)>0.0000001||l.distanceToSquared(Y.target)>0.0000001;if(f>0)f-=1;if(M||Y.autoRotate||p||f>0)A=requestAnimationFrame(Q0)}e(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",eU);else eU();

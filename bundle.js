var n5="172",yJ={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vJ={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},s5=0,RU=1,i5=2;var zU=1,b$=2,u6=3,b6=0,U6=1,R9=2,B6=0,SQ=1,MU=2,_U=3,LU=4,o5=5,p7=100,r5=101,a5=102,t5=103,e5=104,J1=200,Q1=201,$1=202,K1=203,U1=204,Z1=205,q1=206,Y1=207,N1=208,X1=209,W1=210,E1=211,F1=212,V1=213,O1=214,x$=0,g$=1,h$=2,yQ=3,p$=4,u$=5,m$=6,d$=7,G1=0,H1=1,D1=2,HJ=0,R1=1,z1=2,M1=3,l$=4,_1=5,L1=6,k1=7;var u7=301,aJ=302,m7=303,c$=304,vQ=306,fQ=1000,k9=1001,I1=1002,d7=1003,B1=1004;var bQ=1005;var m6=1006,n$=1007;var l7=1008;var fJ=1009,P1=1010,A1=1011,xQ=1012,kU=1013,c7=1014,P6=1015,d6=1016,IU=1017,BU=1018,n7=1020,C1=35902,T1=1021,w1=1022,l6=1023,j1=1024,S1=1025,s$=1026,gQ=1027,y1=1028,PU=1029,v1=1030,AU=1031;var CU=1033,i$=33776,o$=33777,r$=33778,a$=33779,TU=35840,wU=35841,jU=35842,SU=35843,yU=36196,vU=37492,fU=37496,bU=37808,xU=37809,gU=37810,hU=37811,pU=37812,uU=37813,mU=37814,dU=37815,lU=37816,cU=37817,nU=37818,sU=37819,iU=37820,oU=37821,t$=36492,rU=36494,aU=36495,f1=36283,tU=36284,eU=36285,JZ=36286;var b1=3201;var x1=0,g1=1,tJ="",Z6="srgb",eJ="srgb-linear",QZ="linear",Q9="srgb";var A9=7680,$Z=7681;var J7=514;var KZ=519,h1=512,p1=513,u1=514,UZ=515,m1=516,d1=517,l1=518,c1=519;var ZZ="300 es",n1=2000;class DJ{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let K=this._listeners[J];if(K!==void 0){let U=K.indexOf(Q);if(U!==-1)K.splice(U,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let U=0,Z=K.length;U<Z;U++)K[U].call(this,J);J.target=null}}}var c9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],z5=1234567,IQ=Math.PI/180,oJ=180/Math.PI;function Q7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(c9[J&255]+c9[J>>8&255]+c9[J>>16&255]+c9[J>>24&255]+"-"+c9[Q&255]+c9[Q>>8&255]+"-"+c9[Q>>16&15|64]+c9[Q>>24&255]+"-"+c9[$&63|128]+c9[$>>8&255]+"-"+c9[$>>16&255]+c9[$>>24&255]+c9[K&255]+c9[K>>8&255]+c9[K>>16&255]+c9[K>>24&255]).toLowerCase()}function O8(J,Q,$){return Math.max(Q,Math.min($,J))}function qZ(J,Q){return(J%Q+Q)%Q}function KN(J,Q,$,K,U){return K+(J-Q)*(U-K)/($-Q)}function UN(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function BQ(J,Q,$){return(1-$)*J+$*Q}function ZN(J,Q,$,K){return BQ(J,Q,1-Math.exp(-$*K))}function qN(J,Q=1){return Q-Math.abs(qZ(J,Q*2)-Q)}function YN(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function NN(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function XN(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function WN(J,Q){return J+Math.random()*(Q-J)}function EN(J){return J*(0.5-Math.random())}function FN(J){if(J!==void 0)z5=J;let Q=z5+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function VN(J){return J*IQ}function ON(J){return J*oJ}function GN(J){return(J&J-1)===0&&J!==0}function HN(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function DN(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function RN(J,Q,$,K,U){let{cos:Z,sin:N}=Math,Y=Z($/2),q=N($/2),X=Z((Q+K)/2),W=N((Q+K)/2),V=Z((Q-K)/2),E=N((Q-K)/2),F=Z((K-Q)/2),G=N((K-Q)/2);switch(U){case"XYX":J.set(Y*W,q*V,q*E,Y*X);break;case"YZY":J.set(q*E,Y*W,q*V,Y*X);break;case"ZXZ":J.set(q*V,q*E,Y*W,Y*X);break;case"XZX":J.set(Y*W,q*G,q*F,Y*X);break;case"YXY":J.set(q*F,Y*W,q*G,Y*X);break;case"ZYZ":J.set(q*G,q*F,Y*W,Y*X);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+U)}}function b7(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function K6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var M8={DEG2RAD:IQ,RAD2DEG:oJ,generateUUID:Q7,clamp:O8,euclideanModulo:qZ,mapLinear:KN,inverseLerp:UN,lerp:BQ,damp:ZN,pingpong:qN,smoothstep:YN,smootherstep:NN,randInt:XN,randFloat:WN,randFloatSpread:EN,seededRandom:FN,degToRad:VN,radToDeg:ON,isPowerOfTwo:GN,ceilPowerOfTwo:HN,floorPowerOfTwo:DN,setQuaternionFromProperEuler:RN,normalize:K6,denormalize:b7};class A0{constructor(J=0,Q=0){A0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=O8(this.x,J.x,Q.x),this.y=O8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=O8(this.x,J,Q),this.y=O8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(O8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(O8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),U=this.x-J.x,Z=this.y-J.y;return this.x=U*$-Z*K+J.x,this.y=U*K+Z*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class G8{constructor(J,Q,$,K,U,Z,N,Y,q){if(G8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,U,Z,N,Y,q)}set(J,Q,$,K,U,Z,N,Y,q){let X=this.elements;return X[0]=J,X[1]=K,X[2]=N,X[3]=Q,X[4]=U,X[5]=Y,X[6]=$,X[7]=Z,X[8]=q,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,U=this.elements,Z=$[0],N=$[3],Y=$[6],q=$[1],X=$[4],W=$[7],V=$[2],E=$[5],F=$[8],G=K[0],D=K[3],O=K[6],H=K[1],I=K[4],R=K[7],_=K[2],T=K[5],B=K[8];return U[0]=Z*G+N*H+Y*_,U[3]=Z*D+N*I+Y*T,U[6]=Z*O+N*R+Y*B,U[1]=q*G+X*H+W*_,U[4]=q*D+X*I+W*T,U[7]=q*O+X*R+W*B,U[2]=V*G+E*H+F*_,U[5]=V*D+E*I+F*T,U[8]=V*O+E*R+F*B,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],U=J[3],Z=J[4],N=J[5],Y=J[6],q=J[7],X=J[8];return Q*Z*X-Q*N*q-$*U*X+$*N*Y+K*U*q-K*Z*Y}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],U=J[3],Z=J[4],N=J[5],Y=J[6],q=J[7],X=J[8],W=X*Z-N*q,V=N*Y-X*U,E=q*U-Z*Y,F=Q*W+$*V+K*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let G=1/F;return J[0]=W*G,J[1]=(K*q-X*$)*G,J[2]=(N*$-K*Z)*G,J[3]=V*G,J[4]=(X*Q-K*Y)*G,J[5]=(K*U-N*Q)*G,J[6]=E*G,J[7]=($*Y-q*Q)*G,J[8]=(Z*Q-$*U)*G,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,U,Z,N){let Y=Math.cos(U),q=Math.sin(U);return this.set($*Y,$*q,-$*(Y*Z+q*N)+Z+J,-K*q,K*Y,-K*(-q*Z+Y*N)+N+Q,0,0,1),this}scale(J,Q){return this.premultiply(dK.makeScale(J,Q)),this}rotate(J){return this.premultiply(dK.makeRotation(-J)),this}translate(J,Q){return this.premultiply(dK.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var dK=new G8;function YZ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function CQ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function s1(){let J=CQ("canvas");return J.style.display="block",J}var M5={};function $7(J){if(J in M5)return;M5[J]=!0,console.warn(J)}function i1(J,Q,$){return new Promise(function(K,U){function Z(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:U();break;case J.TIMEOUT_EXPIRED:setTimeout(Z,$);break;default:K()}}setTimeout(Z,$)})}function o1(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function r1(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var _5=new G8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),L5=new G8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function zN(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(U,Z,N){if(this.enabled===!1||Z===N||!Z||!N)return U;if(this.spaces[Z].transfer==="srgb")U.r=OJ(U.r),U.g=OJ(U.g),U.b=OJ(U.b);if(this.spaces[Z].primaries!==this.spaces[N].primaries)U.applyMatrix3(this.spaces[Z].toXYZ),U.applyMatrix3(this.spaces[N].fromXYZ);if(this.spaces[N].transfer==="srgb")U.r=g7(U.r),U.g=g7(U.g),U.b=g7(U.b);return U},fromWorkingColorSpace:function(U,Z){return this.convert(U,this.workingColorSpace,Z)},toWorkingColorSpace:function(U,Z){return this.convert(U,Z,this.workingColorSpace)},getPrimaries:function(U){return this.spaces[U].primaries},getTransfer:function(U){if(U==="")return"linear";return this.spaces[U].transfer},getLuminanceCoefficients:function(U,Z=this.workingColorSpace){return U.fromArray(this.spaces[Z].luminanceCoefficients)},define:function(U){Object.assign(this.spaces,U)},_getMatrix:function(U,Z,N){return U.copy(this.spaces[Z].toXYZ).multiply(this.spaces[N].fromXYZ)},_getDrawingBufferColorSpace:function(U){return this.spaces[U].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(U=this.workingColorSpace){return this.spaces[U].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:_5,fromXYZ:L5,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:_5,fromXYZ:L5,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var S8=zN();function OJ(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function g7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var I7;class NZ{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(I7===void 0)I7=CQ("canvas");I7.width=J.width,I7.height=J.height;let $=I7.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=I7}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=CQ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),U=K.data;for(let Z=0;Z<U.length;Z++)U[Z]=OJ(U[Z]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(OJ(Q[$]/255)*255);else Q[$]=OJ(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var MN=0;class e${constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:MN++}),this.uuid=Q7(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let U;if(Array.isArray(K)){U=[];for(let Z=0,N=K.length;Z<N;Z++)if(K[Z].isDataTexture)U.push(lK(K[Z].image));else U.push(lK(K[Z]))}else U=lK(K);$.url=U}if(!Q)J.images[this.uuid]=$;return $}}function lK(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return NZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var _N=0;class h9 extends DJ{constructor(J=h9.DEFAULT_IMAGE,Q=h9.DEFAULT_MAPPING,$=1001,K=1001,U=1006,Z=1008,N=1023,Y=1009,q=h9.DEFAULT_ANISOTROPY,X=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:_N++}),this.uuid=Q7(),this.name="",this.source=new e$(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=U,this.minFilter=Z,this.anisotropy=q,this.format=N,this.internalFormat=null,this.type=Y,this.offset=new A0(0,0),this.repeat=new A0(1,1),this.center=new A0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=X,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}h9.DEFAULT_IMAGE=null;h9.DEFAULT_MAPPING=300;h9.DEFAULT_ANISOTROPY=1;class c8{constructor(J=0,Q=0,$=0,K=1){c8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,U=this.w,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K+Z[12]*U,this.y=Z[1]*Q+Z[5]*$+Z[9]*K+Z[13]*U,this.z=Z[2]*Q+Z[6]*$+Z[10]*K+Z[14]*U,this.w=Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]*U,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,U,Z=0.01,N=0.1,Y=J.elements,q=Y[0],X=Y[4],W=Y[8],V=Y[1],E=Y[5],F=Y[9],G=Y[2],D=Y[6],O=Y[10];if(Math.abs(X-V)<0.01&&Math.abs(W-G)<0.01&&Math.abs(F-D)<0.01){if(Math.abs(X+V)<0.1&&Math.abs(W+G)<0.1&&Math.abs(F+D)<0.1&&Math.abs(q+E+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let I=(q+1)/2,R=(E+1)/2,_=(O+1)/2,T=(X+V)/4,B=(W+G)/4,k=(F+D)/4;if(I>R&&I>_)if(I<0.01)$=0,K=0.707106781,U=0.707106781;else $=Math.sqrt(I),K=T/$,U=B/$;else if(R>_)if(R<0.01)$=0.707106781,K=0,U=0.707106781;else K=Math.sqrt(R),$=T/K,U=k/K;else if(_<0.01)$=0.707106781,K=0.707106781,U=0;else U=Math.sqrt(_),$=B/U,K=k/U;return this.set($,K,U,Q),this}let H=Math.sqrt((D-F)*(D-F)+(W-G)*(W-G)+(V-X)*(V-X));if(Math.abs(H)<0.001)H=1;return this.x=(D-F)/H,this.y=(W-G)/H,this.z=(V-X)/H,this.w=Math.acos((q+E+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=O8(this.x,J.x,Q.x),this.y=O8(this.y,J.y,Q.y),this.z=O8(this.z,J.z,Q.z),this.w=O8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=O8(this.x,J,Q),this.y=O8(this.y,J,Q),this.z=O8(this.z,J,Q),this.w=O8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(O8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class XZ extends DJ{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new c8(0,0,J,Q),this.scissorTest=!1,this.viewport=new c8(0,0,J,Q);let K={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let U=new h9(K,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);U.flipY=!1,U.generateMipmaps=$.generateMipmaps,U.internalFormat=$.internalFormat,this.textures=[];let Z=$.count;for(let N=0;N<Z;N++)this.textures[N]=U.clone(),this.textures[N].isRenderTargetTexture=!0,this.textures[N].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,U=this.textures.length;K<U;K++)this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,K=J.textures.length;$<K;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new e$(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class RJ extends XZ{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class JK extends h9{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class WZ extends h9{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class q6{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,U,Z,N){let Y=$[K+0],q=$[K+1],X=$[K+2],W=$[K+3],V=U[Z+0],E=U[Z+1],F=U[Z+2],G=U[Z+3];if(N===0){J[Q+0]=Y,J[Q+1]=q,J[Q+2]=X,J[Q+3]=W;return}if(N===1){J[Q+0]=V,J[Q+1]=E,J[Q+2]=F,J[Q+3]=G;return}if(W!==G||Y!==V||q!==E||X!==F){let D=1-N,O=Y*V+q*E+X*F+W*G,H=O>=0?1:-1,I=1-O*O;if(I>Number.EPSILON){let _=Math.sqrt(I),T=Math.atan2(_,O*H);D=Math.sin(D*T)/_,N=Math.sin(N*T)/_}let R=N*H;if(Y=Y*D+V*R,q=q*D+E*R,X=X*D+F*R,W=W*D+G*R,D===1-N){let _=1/Math.sqrt(Y*Y+q*q+X*X+W*W);Y*=_,q*=_,X*=_,W*=_}}J[Q]=Y,J[Q+1]=q,J[Q+2]=X,J[Q+3]=W}static multiplyQuaternionsFlat(J,Q,$,K,U,Z){let N=$[K],Y=$[K+1],q=$[K+2],X=$[K+3],W=U[Z],V=U[Z+1],E=U[Z+2],F=U[Z+3];return J[Q]=N*F+X*W+Y*E-q*V,J[Q+1]=Y*F+X*V+q*W-N*E,J[Q+2]=q*F+X*E+N*V-Y*W,J[Q+3]=X*F-N*W-Y*V-q*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:U,_order:Z}=J,N=Math.cos,Y=Math.sin,q=N($/2),X=N(K/2),W=N(U/2),V=Y($/2),E=Y(K/2),F=Y(U/2);switch(Z){case"XYZ":this._x=V*X*W+q*E*F,this._y=q*E*W-V*X*F,this._z=q*X*F+V*E*W,this._w=q*X*W-V*E*F;break;case"YXZ":this._x=V*X*W+q*E*F,this._y=q*E*W-V*X*F,this._z=q*X*F-V*E*W,this._w=q*X*W+V*E*F;break;case"ZXY":this._x=V*X*W-q*E*F,this._y=q*E*W+V*X*F,this._z=q*X*F+V*E*W,this._w=q*X*W-V*E*F;break;case"ZYX":this._x=V*X*W-q*E*F,this._y=q*E*W+V*X*F,this._z=q*X*F-V*E*W,this._w=q*X*W+V*E*F;break;case"YZX":this._x=V*X*W+q*E*F,this._y=q*E*W+V*X*F,this._z=q*X*F-V*E*W,this._w=q*X*W-V*E*F;break;case"XZY":this._x=V*X*W-q*E*F,this._y=q*E*W-V*X*F,this._z=q*X*F+V*E*W,this._w=q*X*W+V*E*F;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Z)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],U=Q[8],Z=Q[1],N=Q[5],Y=Q[9],q=Q[2],X=Q[6],W=Q[10],V=$+N+W;if(V>0){let E=0.5/Math.sqrt(V+1);this._w=0.25/E,this._x=(X-Y)*E,this._y=(U-q)*E,this._z=(Z-K)*E}else if($>N&&$>W){let E=2*Math.sqrt(1+$-N-W);this._w=(X-Y)/E,this._x=0.25*E,this._y=(K+Z)/E,this._z=(U+q)/E}else if(N>W){let E=2*Math.sqrt(1+N-$-W);this._w=(U-q)/E,this._x=(K+Z)/E,this._y=0.25*E,this._z=(Y+X)/E}else{let E=2*Math.sqrt(1+W-$-N);this._w=(Z-K)/E,this._x=(U+q)/E,this._y=(Y+X)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(O8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:U,_w:Z}=J,N=Q._x,Y=Q._y,q=Q._z,X=Q._w;return this._x=$*X+Z*N+K*q-U*Y,this._y=K*X+Z*Y+U*N-$*q,this._z=U*X+Z*q+$*Y-K*N,this._w=Z*X-$*N-K*Y-U*q,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,K=this._y,U=this._z,Z=this._w,N=Z*J._w+$*J._x+K*J._y+U*J._z;if(N<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,N=-N;else this.copy(J);if(N>=1)return this._w=Z,this._x=$,this._y=K,this._z=U,this;let Y=1-N*N;if(Y<=Number.EPSILON){let E=1-Q;return this._w=E*Z+Q*this._w,this._x=E*$+Q*this._x,this._y=E*K+Q*this._y,this._z=E*U+Q*this._z,this.normalize(),this}let q=Math.sqrt(Y),X=Math.atan2(q,N),W=Math.sin((1-Q)*X)/q,V=Math.sin(Q*X)/q;return this._w=Z*W+this._w*V,this._x=$*W+this._x*V,this._y=K*W+this._y*V,this._z=U*W+this._z*V,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),U=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),U*Math.sin(Q),U*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class f{constructor(J=0,Q=0,$=0){f.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(k5.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(k5.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,U=J.elements;return this.x=U[0]*Q+U[3]*$+U[6]*K,this.y=U[1]*Q+U[4]*$+U[7]*K,this.z=U[2]*Q+U[5]*$+U[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,U=J.elements,Z=1/(U[3]*Q+U[7]*$+U[11]*K+U[15]);return this.x=(U[0]*Q+U[4]*$+U[8]*K+U[12])*Z,this.y=(U[1]*Q+U[5]*$+U[9]*K+U[13])*Z,this.z=(U[2]*Q+U[6]*$+U[10]*K+U[14])*Z,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,U=J.x,Z=J.y,N=J.z,Y=J.w,q=2*(Z*K-N*$),X=2*(N*Q-U*K),W=2*(U*$-Z*Q);return this.x=Q+Y*q+Z*W-N*X,this.y=$+Y*X+N*q-U*W,this.z=K+Y*W+U*X-Z*q,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K,this.y=U[1]*Q+U[5]*$+U[9]*K,this.z=U[2]*Q+U[6]*$+U[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=O8(this.x,J.x,Q.x),this.y=O8(this.y,J.y,Q.y),this.z=O8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=O8(this.x,J,Q),this.y=O8(this.y,J,Q),this.z=O8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(O8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:U}=J,Z=Q.x,N=Q.y,Y=Q.z;return this.x=K*Y-U*N,this.y=U*Z-$*Y,this.z=$*N-K*Z,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return cK.copy(this).projectOnVector(J),this.sub(cK)}reflect(J){return this.sub(cK.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(O8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var cK=new f,k5=new q6;class K7{constructor(J=new f(1/0,1/0,1/0),Q=new f(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(j6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(j6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=j6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let U=$.getAttribute("position");if(Q===!0&&U!==void 0&&J.isInstancedMesh!==!0)for(let Z=0,N=U.count;Z<N;Z++){if(J.isMesh===!0)J.getVertexPosition(Z,j6);else j6.fromBufferAttribute(U,Z);j6.applyMatrix4(J.matrixWorld),this.expandByPoint(j6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();O$.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();O$.copy($.boundingBox)}O$.applyMatrix4(J.matrixWorld),this.union(O$)}}let K=J.children;for(let U=0,Z=K.length;U<Z;U++)this.expandByObject(K[U],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,j6),j6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(zQ),G$.subVectors(this.max,zQ),B7.subVectors(J.a,zQ),P7.subVectors(J.b,zQ),A7.subVectors(J.c,zQ),AJ.subVectors(P7,B7),CJ.subVectors(A7,P7),cJ.subVectors(B7,A7);let Q=[0,-AJ.z,AJ.y,0,-CJ.z,CJ.y,0,-cJ.z,cJ.y,AJ.z,0,-AJ.x,CJ.z,0,-CJ.x,cJ.z,0,-cJ.x,-AJ.y,AJ.x,0,-CJ.y,CJ.x,0,-cJ.y,cJ.x,0];if(!nK(Q,B7,P7,A7,G$))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!nK(Q,B7,P7,A7,G$))return!1;return H$.crossVectors(AJ,CJ),Q=[H$.x,H$.y,H$.z],nK(Q,B7,P7,A7,G$)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,j6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(j6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return YJ[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),YJ[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),YJ[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),YJ[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),YJ[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),YJ[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),YJ[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),YJ[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(YJ),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var YJ=[new f,new f,new f,new f,new f,new f,new f,new f],j6=new f,O$=new K7,B7=new f,P7=new f,A7=new f,AJ=new f,CJ=new f,cJ=new f,zQ=new f,G$=new f,H$=new f,nJ=new f;function nK(J,Q,$,K,U){for(let Z=0,N=J.length-3;Z<=N;Z+=3){nJ.fromArray(J,Z);let Y=U.x*Math.abs(nJ.x)+U.y*Math.abs(nJ.y)+U.z*Math.abs(nJ.z),q=Q.dot(nJ),X=$.dot(nJ),W=K.dot(nJ);if(Math.max(-Math.max(q,X,W),Math.min(q,X,W))>Y)return!1}return!0}var LN=new K7,MQ=new f,sK=new f;class hQ{constructor(J=new f,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else LN.setFromPoints(J).getCenter($);let K=0;for(let U=0,Z=J.length;U<Z;U++)K=Math.max(K,$.distanceToSquared(J[U]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;MQ.subVectors(J,this.center);let Q=MQ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(MQ,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else sK.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(MQ.copy(J.center).add(sK)),this.expandByPoint(MQ.copy(J.center).sub(sK));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var NJ=new f,iK=new f,D$=new f,TJ=new f,oK=new f,R$=new f,rK=new f;class s7{constructor(J=new f,Q=new f(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,NJ)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=NJ.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return NJ.copy(this.origin).addScaledVector(this.direction,Q),NJ.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){iK.copy(J).add(Q).multiplyScalar(0.5),D$.copy(Q).sub(J).normalize(),TJ.copy(this.origin).sub(iK);let U=J.distanceTo(Q)*0.5,Z=-this.direction.dot(D$),N=TJ.dot(this.direction),Y=-TJ.dot(D$),q=TJ.lengthSq(),X=Math.abs(1-Z*Z),W,V,E,F;if(X>0)if(W=Z*Y-N,V=Z*N-Y,F=U*X,W>=0)if(V>=-F)if(V<=F){let G=1/X;W*=G,V*=G,E=W*(W+Z*V+2*N)+V*(Z*W+V+2*Y)+q}else V=U,W=Math.max(0,-(Z*V+N)),E=-W*W+V*(V+2*Y)+q;else V=-U,W=Math.max(0,-(Z*V+N)),E=-W*W+V*(V+2*Y)+q;else if(V<=-F)W=Math.max(0,-(-Z*U+N)),V=W>0?-U:Math.min(Math.max(-U,-Y),U),E=-W*W+V*(V+2*Y)+q;else if(V<=F)W=0,V=Math.min(Math.max(-U,-Y),U),E=V*(V+2*Y)+q;else W=Math.max(0,-(Z*U+N)),V=W>0?U:Math.min(Math.max(-U,-Y),U),E=-W*W+V*(V+2*Y)+q;else V=Z>0?-U:U,W=Math.max(0,-(Z*V+N)),E=-W*W+V*(V+2*Y)+q;if($)$.copy(this.origin).addScaledVector(this.direction,W);if(K)K.copy(iK).addScaledVector(D$,V);return E}intersectSphere(J,Q){NJ.subVectors(J.center,this.origin);let $=NJ.dot(this.direction),K=NJ.dot(NJ)-$*$,U=J.radius*J.radius;if(K>U)return null;let Z=Math.sqrt(U-K),N=$-Z,Y=$+Z;if(Y<0)return null;if(N<0)return this.at(Y,Q);return this.at(N,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,U,Z,N,Y,q=1/this.direction.x,X=1/this.direction.y,W=1/this.direction.z,V=this.origin;if(q>=0)$=(J.min.x-V.x)*q,K=(J.max.x-V.x)*q;else $=(J.max.x-V.x)*q,K=(J.min.x-V.x)*q;if(X>=0)U=(J.min.y-V.y)*X,Z=(J.max.y-V.y)*X;else U=(J.max.y-V.y)*X,Z=(J.min.y-V.y)*X;if($>Z||U>K)return null;if(U>$||isNaN($))$=U;if(Z<K||isNaN(K))K=Z;if(W>=0)N=(J.min.z-V.z)*W,Y=(J.max.z-V.z)*W;else N=(J.max.z-V.z)*W,Y=(J.min.z-V.z)*W;if($>Y||N>K)return null;if(N>$||$!==$)$=N;if(Y<K||K!==K)K=Y;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,NJ)!==null}intersectTriangle(J,Q,$,K,U){oK.subVectors(Q,J),R$.subVectors($,J),rK.crossVectors(oK,R$);let Z=this.direction.dot(rK),N;if(Z>0){if(K)return null;N=1}else if(Z<0)N=-1,Z=-Z;else return null;TJ.subVectors(this.origin,J);let Y=N*this.direction.dot(R$.crossVectors(TJ,R$));if(Y<0)return null;let q=N*this.direction.dot(oK.cross(TJ));if(q<0)return null;if(Y+q>Z)return null;let X=-N*TJ.dot(rK);if(X<0)return null;return this.at(X/Z,U)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class f8{constructor(J,Q,$,K,U,Z,N,Y,q,X,W,V,E,F,G,D){if(f8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,U,Z,N,Y,q,X,W,V,E,F,G,D)}set(J,Q,$,K,U,Z,N,Y,q,X,W,V,E,F,G,D){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=K,O[1]=U,O[5]=Z,O[9]=N,O[13]=Y,O[2]=q,O[6]=X,O[10]=W,O[14]=V,O[3]=E,O[7]=F,O[11]=G,O[15]=D,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new f8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,K=1/C7.setFromMatrixColumn(J,0).length(),U=1/C7.setFromMatrixColumn(J,1).length(),Z=1/C7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*U,Q[5]=$[5]*U,Q[6]=$[6]*U,Q[7]=0,Q[8]=$[8]*Z,Q[9]=$[9]*Z,Q[10]=$[10]*Z,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,U=J.z,Z=Math.cos($),N=Math.sin($),Y=Math.cos(K),q=Math.sin(K),X=Math.cos(U),W=Math.sin(U);if(J.order==="XYZ"){let V=Z*X,E=Z*W,F=N*X,G=N*W;Q[0]=Y*X,Q[4]=-Y*W,Q[8]=q,Q[1]=E+F*q,Q[5]=V-G*q,Q[9]=-N*Y,Q[2]=G-V*q,Q[6]=F+E*q,Q[10]=Z*Y}else if(J.order==="YXZ"){let V=Y*X,E=Y*W,F=q*X,G=q*W;Q[0]=V+G*N,Q[4]=F*N-E,Q[8]=Z*q,Q[1]=Z*W,Q[5]=Z*X,Q[9]=-N,Q[2]=E*N-F,Q[6]=G+V*N,Q[10]=Z*Y}else if(J.order==="ZXY"){let V=Y*X,E=Y*W,F=q*X,G=q*W;Q[0]=V-G*N,Q[4]=-Z*W,Q[8]=F+E*N,Q[1]=E+F*N,Q[5]=Z*X,Q[9]=G-V*N,Q[2]=-Z*q,Q[6]=N,Q[10]=Z*Y}else if(J.order==="ZYX"){let V=Z*X,E=Z*W,F=N*X,G=N*W;Q[0]=Y*X,Q[4]=F*q-E,Q[8]=V*q+G,Q[1]=Y*W,Q[5]=G*q+V,Q[9]=E*q-F,Q[2]=-q,Q[6]=N*Y,Q[10]=Z*Y}else if(J.order==="YZX"){let V=Z*Y,E=Z*q,F=N*Y,G=N*q;Q[0]=Y*X,Q[4]=G-V*W,Q[8]=F*W+E,Q[1]=W,Q[5]=Z*X,Q[9]=-N*X,Q[2]=-q*X,Q[6]=E*W+F,Q[10]=V-G*W}else if(J.order==="XZY"){let V=Z*Y,E=Z*q,F=N*Y,G=N*q;Q[0]=Y*X,Q[4]=-W,Q[8]=q*X,Q[1]=V*W+G,Q[5]=Z*X,Q[9]=E*W-F,Q[2]=F*W-E,Q[6]=N*X,Q[10]=G*W+V}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(kN,J,IN)}lookAt(J,Q,$){let K=this.elements;if(V6.subVectors(J,Q),V6.lengthSq()===0)V6.z=1;if(V6.normalize(),wJ.crossVectors($,V6),wJ.lengthSq()===0){if(Math.abs($.z)===1)V6.x+=0.0001;else V6.z+=0.0001;V6.normalize(),wJ.crossVectors($,V6)}return wJ.normalize(),z$.crossVectors(V6,wJ),K[0]=wJ.x,K[4]=z$.x,K[8]=V6.x,K[1]=wJ.y,K[5]=z$.y,K[9]=V6.y,K[2]=wJ.z,K[6]=z$.z,K[10]=V6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,U=this.elements,Z=$[0],N=$[4],Y=$[8],q=$[12],X=$[1],W=$[5],V=$[9],E=$[13],F=$[2],G=$[6],D=$[10],O=$[14],H=$[3],I=$[7],R=$[11],_=$[15],T=K[0],B=K[4],k=K[8],C=K[12],z=K[1],M=K[5],y=K[9],p=K[13],h=K[2],d=K[6],l=K[10],s=K[14],Q0=K[3],r=K[7],F0=K[11],O0=K[15];return U[0]=Z*T+N*z+Y*h+q*Q0,U[4]=Z*B+N*M+Y*d+q*r,U[8]=Z*k+N*y+Y*l+q*F0,U[12]=Z*C+N*p+Y*s+q*O0,U[1]=X*T+W*z+V*h+E*Q0,U[5]=X*B+W*M+V*d+E*r,U[9]=X*k+W*y+V*l+E*F0,U[13]=X*C+W*p+V*s+E*O0,U[2]=F*T+G*z+D*h+O*Q0,U[6]=F*B+G*M+D*d+O*r,U[10]=F*k+G*y+D*l+O*F0,U[14]=F*C+G*p+D*s+O*O0,U[3]=H*T+I*z+R*h+_*Q0,U[7]=H*B+I*M+R*d+_*r,U[11]=H*k+I*y+R*l+_*F0,U[15]=H*C+I*p+R*s+_*O0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],U=J[12],Z=J[1],N=J[5],Y=J[9],q=J[13],X=J[2],W=J[6],V=J[10],E=J[14],F=J[3],G=J[7],D=J[11],O=J[15];return F*(+U*Y*W-K*q*W-U*N*V+$*q*V+K*N*E-$*Y*E)+G*(+Q*Y*E-Q*q*V+U*Z*V-K*Z*E+K*q*X-U*Y*X)+D*(+Q*q*W-Q*N*E-U*Z*W+$*Z*E+U*N*X-$*q*X)+O*(-K*N*X-Q*Y*W+Q*N*V+K*Z*W-$*Z*V+$*Y*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],U=J[3],Z=J[4],N=J[5],Y=J[6],q=J[7],X=J[8],W=J[9],V=J[10],E=J[11],F=J[12],G=J[13],D=J[14],O=J[15],H=W*D*q-G*V*q+G*Y*E-N*D*E-W*Y*O+N*V*O,I=F*V*q-X*D*q-F*Y*E+Z*D*E+X*Y*O-Z*V*O,R=X*G*q-F*W*q+F*N*E-Z*G*E-X*N*O+Z*W*O,_=F*W*Y-X*G*Y-F*N*V+Z*G*V+X*N*D-Z*W*D,T=Q*H+$*I+K*R+U*_;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/T;return J[0]=H*B,J[1]=(G*V*U-W*D*U-G*K*E+$*D*E+W*K*O-$*V*O)*B,J[2]=(N*D*U-G*Y*U+G*K*q-$*D*q-N*K*O+$*Y*O)*B,J[3]=(W*Y*U-N*V*U-W*K*q+$*V*q+N*K*E-$*Y*E)*B,J[4]=I*B,J[5]=(X*D*U-F*V*U+F*K*E-Q*D*E-X*K*O+Q*V*O)*B,J[6]=(F*Y*U-Z*D*U-F*K*q+Q*D*q+Z*K*O-Q*Y*O)*B,J[7]=(Z*V*U-X*Y*U+X*K*q-Q*V*q-Z*K*E+Q*Y*E)*B,J[8]=R*B,J[9]=(F*W*U-X*G*U-F*$*E+Q*G*E+X*$*O-Q*W*O)*B,J[10]=(Z*G*U-F*N*U+F*$*q-Q*G*q-Z*$*O+Q*N*O)*B,J[11]=(X*N*U-Z*W*U-X*$*q+Q*W*q+Z*$*E-Q*N*E)*B,J[12]=_*B,J[13]=(X*G*K-F*W*K+F*$*V-Q*G*V-X*$*D+Q*W*D)*B,J[14]=(F*N*K-Z*G*K-F*$*Y+Q*G*Y+Z*$*D-Q*N*D)*B,J[15]=(Z*W*K-X*N*K+X*$*Y-Q*W*Y-Z*$*V+Q*N*V)*B,this}scale(J){let Q=this.elements,$=J.x,K=J.y,U=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=U,Q[1]*=$,Q[5]*=K,Q[9]*=U,Q[2]*=$,Q[6]*=K,Q[10]*=U,Q[3]*=$,Q[7]*=K,Q[11]*=U,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),U=1-$,Z=J.x,N=J.y,Y=J.z,q=U*Z,X=U*N;return this.set(q*Z+$,q*N-K*Y,q*Y+K*N,0,q*N+K*Y,X*N+$,X*Y-K*Z,0,q*Y-K*N,X*Y+K*Z,U*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,U,Z){return this.set(1,$,U,0,J,1,Z,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,U=Q._x,Z=Q._y,N=Q._z,Y=Q._w,q=U+U,X=Z+Z,W=N+N,V=U*q,E=U*X,F=U*W,G=Z*X,D=Z*W,O=N*W,H=Y*q,I=Y*X,R=Y*W,_=$.x,T=$.y,B=$.z;return K[0]=(1-(G+O))*_,K[1]=(E+R)*_,K[2]=(F-I)*_,K[3]=0,K[4]=(E-R)*T,K[5]=(1-(V+O))*T,K[6]=(D+H)*T,K[7]=0,K[8]=(F+I)*B,K[9]=(D-H)*B,K[10]=(1-(V+G))*B,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements,U=C7.set(K[0],K[1],K[2]).length(),Z=C7.set(K[4],K[5],K[6]).length(),N=C7.set(K[8],K[9],K[10]).length();if(this.determinant()<0)U=-U;J.x=K[12],J.y=K[13],J.z=K[14],S6.copy(this);let q=1/U,X=1/Z,W=1/N;return S6.elements[0]*=q,S6.elements[1]*=q,S6.elements[2]*=q,S6.elements[4]*=X,S6.elements[5]*=X,S6.elements[6]*=X,S6.elements[8]*=W,S6.elements[9]*=W,S6.elements[10]*=W,Q.setFromRotationMatrix(S6),$.x=U,$.y=Z,$.z=N,this}makePerspective(J,Q,$,K,U,Z,N=2000){let Y=this.elements,q=2*U/(Q-J),X=2*U/($-K),W=(Q+J)/(Q-J),V=($+K)/($-K),E,F;if(N===2000)E=-(Z+U)/(Z-U),F=-2*Z*U/(Z-U);else if(N===2001)E=-Z/(Z-U),F=-Z*U/(Z-U);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+N);return Y[0]=q,Y[4]=0,Y[8]=W,Y[12]=0,Y[1]=0,Y[5]=X,Y[9]=V,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=E,Y[14]=F,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,K,U,Z,N=2000){let Y=this.elements,q=1/(Q-J),X=1/($-K),W=1/(Z-U),V=(Q+J)*q,E=($+K)*X,F,G;if(N===2000)F=(Z+U)*W,G=-2*W;else if(N===2001)F=U*W,G=-1*W;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+N);return Y[0]=2*q,Y[4]=0,Y[8]=0,Y[12]=-V,Y[1]=0,Y[5]=2*X,Y[9]=0,Y[13]=-E,Y[2]=0,Y[6]=0,Y[10]=G,Y[14]=-F,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var C7=new f,S6=new f8,kN=new f(0,0,0),IN=new f(1,1,1),wJ=new f,z$=new f,V6=new f,I5=new f8,B5=new q6;class f6{constructor(J=0,Q=0,$=0,K=f6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,U=K[0],Z=K[4],N=K[8],Y=K[1],q=K[5],X=K[9],W=K[2],V=K[6],E=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(O8(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(-X,E),this._z=Math.atan2(-Z,U);else this._x=Math.atan2(V,q),this._z=0;break;case"YXZ":if(this._x=Math.asin(-O8(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(N,E),this._z=Math.atan2(Y,q);else this._y=Math.atan2(-W,U),this._z=0;break;case"ZXY":if(this._x=Math.asin(O8(V,-1,1)),Math.abs(V)<0.9999999)this._y=Math.atan2(-W,E),this._z=Math.atan2(-Z,q);else this._y=0,this._z=Math.atan2(Y,U);break;case"ZYX":if(this._y=Math.asin(-O8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(V,E),this._z=Math.atan2(Y,U);else this._x=0,this._z=Math.atan2(-Z,q);break;case"YZX":if(this._z=Math.asin(O8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-X,q),this._y=Math.atan2(-W,U);else this._x=0,this._y=Math.atan2(N,E);break;case"XZY":if(this._z=Math.asin(-O8(Z,-1,1)),Math.abs(Z)<0.9999999)this._x=Math.atan2(V,q),this._y=Math.atan2(N,U);else this._x=Math.atan2(-X,E),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return I5.makeRotationFromQuaternion(J),this.setFromRotationMatrix(I5,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return B5.setFromEuler(this),this.setFromQuaternion(B5,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}f6.DEFAULT_ORDER="XYZ";class pQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var BN=0,P5=new f,T7=new q6,XJ=new f8,M$=new f,_Q=new f,PN=new f,AN=new q6,A5=new f(1,0,0),C5=new f(0,1,0),T5=new f(0,0,1),w5={type:"added"},CN={type:"removed"},w7={type:"childadded",child:null},aK={type:"childremoved",child:null};class G9 extends DJ{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:BN++}),this.uuid=Q7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=G9.DEFAULT_UP.clone();let J=new f,Q=new f6,$=new q6,K=new f(1,1,1);function U(){$.setFromEuler(Q,!1)}function Z(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(U),$._onChange(Z),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new f8},normalMatrix:{value:new G8}}),this.matrix=new f8,this.matrixWorld=new f8,this.matrixAutoUpdate=G9.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=G9.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return T7.setFromAxisAngle(J,Q),this.quaternion.multiply(T7),this}rotateOnWorldAxis(J,Q){return T7.setFromAxisAngle(J,Q),this.quaternion.premultiply(T7),this}rotateX(J){return this.rotateOnAxis(A5,J)}rotateY(J){return this.rotateOnAxis(C5,J)}rotateZ(J){return this.rotateOnAxis(T5,J)}translateOnAxis(J,Q){return P5.copy(J).applyQuaternion(this.quaternion),this.position.add(P5.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(A5,J)}translateY(J){return this.translateOnAxis(C5,J)}translateZ(J){return this.translateOnAxis(T5,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(XJ.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)M$.copy(J);else M$.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),_Q.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)XJ.lookAt(_Q,M$,this.up);else XJ.lookAt(M$,_Q,this.up);if(this.quaternion.setFromRotationMatrix(XJ),K)XJ.extractRotation(K.matrixWorld),T7.setFromRotationMatrix(XJ),this.quaternion.premultiply(T7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(w5),w7.child=J,this.dispatchEvent(w7),w7.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(CN),aK.child=J,this.dispatchEvent(aK),aK.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),XJ.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),XJ.multiply(J.parent.matrixWorld);return J.applyMatrix4(XJ),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(w5),w7.child=J,this.dispatchEvent(w7),w7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let Z=this.children[$].getObjectByProperty(J,Q);if(Z!==void 0)return Z}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let U=0,Z=K.length;U<Z;U++)K[U].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_Q,J,PN),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_Q,AN,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let K=this.children;for(let U=0,Z=K.length;U<Z;U++)K[U].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,this.name!=="")K.name=this.name;if(this.castShadow===!0)K.castShadow=!0;if(this.receiveShadow===!0)K.receiveShadow=!0;if(this.visible===!1)K.visible=!1;if(this.frustumCulled===!1)K.frustumCulled=!1;if(this.renderOrder!==0)K.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.matrixAutoUpdate===!1)K.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.visibility=this._visibility,K.active=this._active,K.bounds=this._bounds.map((N)=>({boxInitialized:N.boxInitialized,boxMin:N.box.min.toArray(),boxMax:N.box.max.toArray(),sphereInitialized:N.sphereInitialized,sphereRadius:N.sphere.radius,sphereCenter:N.sphere.center.toArray()})),K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.geometryCount=this._geometryCount,K.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere={center:K.boundingSphere.center.toArray(),radius:K.boundingSphere.radius};if(this.boundingBox!==null)K.boundingBox={min:K.boundingBox.min.toArray(),max:K.boundingBox.max.toArray()}}function U(N,Y){if(N[Y.uuid]===void 0)N[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=U(J.geometries,this.geometry);let N=this.geometry.parameters;if(N!==void 0&&N.shapes!==void 0){let Y=N.shapes;if(Array.isArray(Y))for(let q=0,X=Y.length;q<X;q++){let W=Y[q];U(J.shapes,W)}else U(J.shapes,Y)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)U(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let N=[];for(let Y=0,q=this.material.length;Y<q;Y++)N.push(U(J.materials,this.material[Y]));K.material=N}else K.material=U(J.materials,this.material);if(this.children.length>0){K.children=[];for(let N=0;N<this.children.length;N++)K.children.push(this.children[N].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let N=0;N<this.animations.length;N++){let Y=this.animations[N];K.animations.push(U(J.animations,Y))}}if(Q){let N=Z(J.geometries),Y=Z(J.materials),q=Z(J.textures),X=Z(J.images),W=Z(J.shapes),V=Z(J.skeletons),E=Z(J.animations),F=Z(J.nodes);if(N.length>0)$.geometries=N;if(Y.length>0)$.materials=Y;if(q.length>0)$.textures=q;if(X.length>0)$.images=X;if(W.length>0)$.shapes=W;if(V.length>0)$.skeletons=V;if(E.length>0)$.animations=E;if(F.length>0)$.nodes=F}return $.object=K,$;function Z(N){let Y=[];for(let q in N){let X=N[q];delete X.metadata,Y.push(X)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}}G9.DEFAULT_UP=new f(0,1,0);G9.DEFAULT_MATRIX_AUTO_UPDATE=!0;G9.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var y6=new f,WJ=new f,tK=new f,EJ=new f,j7=new f,S7=new f,j5=new f,eK=new f,JU=new f,QU=new f,$U=new c8,KU=new c8,UU=new c8;class I6{constructor(J=new f,Q=new f,$=new f){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),y6.subVectors(J,Q),K.cross(y6);let U=K.lengthSq();if(U>0)return K.multiplyScalar(1/Math.sqrt(U));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,U){y6.subVectors(K,Q),WJ.subVectors($,Q),tK.subVectors(J,Q);let Z=y6.dot(y6),N=y6.dot(WJ),Y=y6.dot(tK),q=WJ.dot(WJ),X=WJ.dot(tK),W=Z*q-N*N;if(W===0)return U.set(0,0,0),null;let V=1/W,E=(q*Y-N*X)*V,F=(Z*X-N*Y)*V;return U.set(1-E-F,F,E)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,EJ)===null)return!1;return EJ.x>=0&&EJ.y>=0&&EJ.x+EJ.y<=1}static getInterpolation(J,Q,$,K,U,Z,N,Y){if(this.getBarycoord(J,Q,$,K,EJ)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(U,EJ.x),Y.addScaledVector(Z,EJ.y),Y.addScaledVector(N,EJ.z),Y}static getInterpolatedAttribute(J,Q,$,K,U,Z){return $U.setScalar(0),KU.setScalar(0),UU.setScalar(0),$U.fromBufferAttribute(J,Q),KU.fromBufferAttribute(J,$),UU.fromBufferAttribute(J,K),Z.setScalar(0),Z.addScaledVector($U,U.x),Z.addScaledVector(KU,U.y),Z.addScaledVector(UU,U.z),Z}static isFrontFacing(J,Q,$,K){return y6.subVectors($,Q),WJ.subVectors(J,Q),y6.cross(WJ).dot(K)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return y6.subVectors(this.c,this.b),WJ.subVectors(this.a,this.b),y6.cross(WJ).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return I6.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return I6.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,U){return I6.getInterpolation(J,this.a,this.b,this.c,Q,$,K,U)}containsPoint(J){return I6.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return I6.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,U=this.c,Z,N;j7.subVectors(K,$),S7.subVectors(U,$),eK.subVectors(J,$);let Y=j7.dot(eK),q=S7.dot(eK);if(Y<=0&&q<=0)return Q.copy($);JU.subVectors(J,K);let X=j7.dot(JU),W=S7.dot(JU);if(X>=0&&W<=X)return Q.copy(K);let V=Y*W-X*q;if(V<=0&&Y>=0&&X<=0)return Z=Y/(Y-X),Q.copy($).addScaledVector(j7,Z);QU.subVectors(J,U);let E=j7.dot(QU),F=S7.dot(QU);if(F>=0&&E<=F)return Q.copy(U);let G=E*q-Y*F;if(G<=0&&q>=0&&F<=0)return N=q/(q-F),Q.copy($).addScaledVector(S7,N);let D=X*F-E*W;if(D<=0&&W-X>=0&&E-F>=0)return j5.subVectors(U,K),N=(W-X)/(W-X+(E-F)),Q.copy(K).addScaledVector(j5,N);let O=1/(D+G+V);return Z=G*O,N=V*O,Q.copy($).addScaledVector(j7,Z).addScaledVector(S7,N)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var a1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jJ={h:0,s:0,l:0},_$={h:0,s:0,l:0};function ZU(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class N8{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,S8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,K=S8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,S8.toWorkingColorSpace(this,K),this}setHSL(J,Q,$,K=S8.workingColorSpace){if(J=qZ(J,1),Q=O8(Q,0,1),$=O8($,0,1),Q===0)this.r=this.g=this.b=$;else{let U=$<=0.5?$*(1+Q):$+Q-$*Q,Z=2*$-U;this.r=ZU(Z,U,J+0.3333333333333333),this.g=ZU(Z,U,J),this.b=ZU(Z,U,J-0.3333333333333333)}return S8.toWorkingColorSpace(this,K),this}setStyle(J,Q="srgb"){function $(U){if(U===void 0)return;if(parseFloat(U)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let U,Z=K[1],N=K[2];switch(Z){case"rgb":case"rgba":if(U=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(N))return $(U[4]),this.setRGB(Math.min(255,parseInt(U[1],10))/255,Math.min(255,parseInt(U[2],10))/255,Math.min(255,parseInt(U[3],10))/255,Q);if(U=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(N))return $(U[4]),this.setRGB(Math.min(100,parseInt(U[1],10))/100,Math.min(100,parseInt(U[2],10))/100,Math.min(100,parseInt(U[3],10))/100,Q);break;case"hsl":case"hsla":if(U=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(N))return $(U[4]),this.setHSL(parseFloat(U[1])/360,parseFloat(U[2])/100,parseFloat(U[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let U=K[1],Z=U.length;if(Z===3)return this.setRGB(parseInt(U.charAt(0),16)/15,parseInt(U.charAt(1),16)/15,parseInt(U.charAt(2),16)/15,Q);else if(Z===6)return this.setHex(parseInt(U,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=a1[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=OJ(J.r),this.g=OJ(J.g),this.b=OJ(J.b),this}copyLinearToSRGB(J){return this.r=g7(J.r),this.g=g7(J.g),this.b=g7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return S8.fromWorkingColorSpace(n9.copy(this),J),Math.round(O8(n9.r*255,0,255))*65536+Math.round(O8(n9.g*255,0,255))*256+Math.round(O8(n9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=S8.workingColorSpace){S8.fromWorkingColorSpace(n9.copy(this),Q);let{r:$,g:K,b:U}=n9,Z=Math.max($,K,U),N=Math.min($,K,U),Y,q,X=(N+Z)/2;if(N===Z)Y=0,q=0;else{let W=Z-N;switch(q=X<=0.5?W/(Z+N):W/(2-Z-N),Z){case $:Y=(K-U)/W+(K<U?6:0);break;case K:Y=(U-$)/W+2;break;case U:Y=($-K)/W+4;break}Y/=6}return J.h=Y,J.s=q,J.l=X,J}getRGB(J,Q=S8.workingColorSpace){return S8.fromWorkingColorSpace(n9.copy(this),Q),J.r=n9.r,J.g=n9.g,J.b=n9.b,J}getStyle(J="srgb"){S8.fromWorkingColorSpace(n9.copy(this),J);let{r:Q,g:$,b:K}=n9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(jJ),this.setHSL(jJ.h+J,jJ.s+Q,jJ.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(jJ),J.getHSL(_$);let $=BQ(jJ.h,_$.h,Q),K=BQ(jJ.s,_$.s,Q),U=BQ(jJ.l,_$.l,Q);return this.setHSL($,K,U),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,U=J.elements;return this.r=U[0]*Q+U[3]*$+U[6]*K,this.g=U[1]*Q+U[4]*$+U[7]*K,this.b=U[2]*Q+U[5]*$+U[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var n9=new N8;N8.NAMES=a1;var TN=0;class U7 extends DJ{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:TN++}),this.uuid=Q7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new N8(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(U){let Z=[];for(let N in U){let Y=U[N];delete Y.metadata,Z.push(Y)}return Z}if(Q){let U=K(J.textures),Z=K(J.images);if(U.length>0)$.textures=U;if(Z.length>0)$.images=Z}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=new Array(K);for(let U=0;U!==K;++U)$[U]=Q[U].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class C9 extends U7{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new N8(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new f6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var VJ=wN();function wN(){let J=new ArrayBuffer(4),Q=new Float32Array(J),$=new Uint32Array(J),K=new Uint32Array(512),U=new Uint32Array(512);for(let q=0;q<256;++q){let X=q-127;if(X<-27)K[q]=0,K[q|256]=32768,U[q]=24,U[q|256]=24;else if(X<-14)K[q]=1024>>-X-14,K[q|256]=1024>>-X-14|32768,U[q]=-X-1,U[q|256]=-X-1;else if(X<=15)K[q]=X+15<<10,K[q|256]=X+15<<10|32768,U[q]=13,U[q|256]=13;else if(X<128)K[q]=31744,K[q|256]=64512,U[q]=24,U[q|256]=24;else K[q]=31744,K[q|256]=64512,U[q]=13,U[q|256]=13}let Z=new Uint32Array(2048),N=new Uint32Array(64),Y=new Uint32Array(64);for(let q=1;q<1024;++q){let X=q<<13,W=0;while((X&8388608)===0)X<<=1,W-=8388608;X&=-8388609,W+=947912704,Z[q]=X|W}for(let q=1024;q<2048;++q)Z[q]=939524096+(q-1024<<13);for(let q=1;q<31;++q)N[q]=q<<23;N[31]=1199570944,N[32]=2147483648;for(let q=33;q<63;++q)N[q]=2147483648+(q-32<<23);N[63]=3347054592;for(let q=1;q<64;++q)if(q!==32)Y[q]=1024;return{floatView:Q,uint32View:$,baseTable:K,shiftTable:U,mantissaTable:Z,exponentTable:N,offsetTable:Y}}function jN(J){if(Math.abs(J)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");J=O8(J,-65504,65504),VJ.floatView[0]=J;let Q=VJ.uint32View[0],$=Q>>23&511;return VJ.baseTable[$]+((Q&8388607)>>VJ.shiftTable[$])}function SN(J){let Q=J>>10;return VJ.uint32View[0]=VJ.mantissaTable[VJ.offsetTable[Q]+(J&1023)]+VJ.exponentTable[Q],VJ.floatView[0]}var i7={toHalfFloat:jN,fromHalfFloat:SN},L9=new f,L$=new A0;class s9{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,U=this.itemSize;K<U;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)L$.fromBufferAttribute(this,Q),L$.applyMatrix3(J),this.setXY(Q,L$.x,L$.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)L9.fromBufferAttribute(this,Q),L9.applyMatrix3(J),this.setXYZ(Q,L9.x,L9.y,L9.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)L9.fromBufferAttribute(this,Q),L9.applyMatrix4(J),this.setXYZ(Q,L9.x,L9.y,L9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)L9.fromBufferAttribute(this,Q),L9.applyNormalMatrix(J),this.setXYZ(Q,L9.x,L9.y,L9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)L9.fromBufferAttribute(this,Q),L9.transformDirection(J),this.setXYZ(Q,L9.x,L9.y,L9.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=b7($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=K6($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=b7(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=K6(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=b7(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=K6(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=b7(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=K6(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=b7(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=K6(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=K6(Q,this.array),$=K6($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=K6(Q,this.array),$=K6($,this.array),K=K6(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,U){if(J*=this.itemSize,this.normalized)Q=K6(Q,this.array),$=K6($,this.array),K=K6(K,this.array),U=K6(U,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=U,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class QK extends s9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class $K extends s9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class P8 extends s9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var yN=0,k6=new f8,qU=new G9,y7=new f,O6=new K7,LQ=new K7,y9=new f;class I9 extends DJ{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yN++}),this.uuid=Q7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((YZ(J))?$K:QK)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let U=new G8().getNormalMatrix(J);$.applyNormalMatrix(U),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return k6.makeRotationFromQuaternion(J),this.applyMatrix4(k6),this}rotateX(J){return k6.makeRotationX(J),this.applyMatrix4(k6),this}rotateY(J){return k6.makeRotationY(J),this.applyMatrix4(k6),this}rotateZ(J){return k6.makeRotationZ(J),this.applyMatrix4(k6),this}translate(J,Q,$){return k6.makeTranslation(J,Q,$),this.applyMatrix4(k6),this}scale(J,Q,$){return k6.makeScale(J,Q,$),this.applyMatrix4(k6),this}lookAt(J){return qU.lookAt(J),qU.updateMatrix(),this.applyMatrix4(qU.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(y7).negate(),this.translate(y7.x,y7.y,y7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,U=J.length;K<U;K++){let Z=J[K];$.push(Z.x,Z.y,Z.z||0)}this.setAttribute("position",new P8($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let U=J[K];Q.setXYZ(K,U.x,U.y,U.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new K7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new f(-1/0,-1/0,-1/0),new f(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let U=Q[$];if(O6.setFromBufferAttribute(U),this.morphTargetsRelative)y9.addVectors(this.boundingBox.min,O6.min),this.boundingBox.expandByPoint(y9),y9.addVectors(this.boundingBox.max,O6.max),this.boundingBox.expandByPoint(y9);else this.boundingBox.expandByPoint(O6.min),this.boundingBox.expandByPoint(O6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new hQ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new f,1/0);return}if(J){let $=this.boundingSphere.center;if(O6.setFromBufferAttribute(J),Q)for(let U=0,Z=Q.length;U<Z;U++){let N=Q[U];if(LQ.setFromBufferAttribute(N),this.morphTargetsRelative)y9.addVectors(O6.min,LQ.min),O6.expandByPoint(y9),y9.addVectors(O6.max,LQ.max),O6.expandByPoint(y9);else O6.expandByPoint(LQ.min),O6.expandByPoint(LQ.max)}O6.getCenter($);let K=0;for(let U=0,Z=J.count;U<Z;U++)y9.fromBufferAttribute(J,U),K=Math.max(K,$.distanceToSquared(y9));if(Q)for(let U=0,Z=Q.length;U<Z;U++){let N=Q[U],Y=this.morphTargetsRelative;for(let q=0,X=N.count;q<X;q++){if(y9.fromBufferAttribute(N,q),Y)y7.fromBufferAttribute(J,q),y9.add(y7);K=Math.max(K,$.distanceToSquared(y9))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:U}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new s9(new Float32Array(4*$.count),4));let Z=this.getAttribute("tangent"),N=[],Y=[];for(let k=0;k<$.count;k++)N[k]=new f,Y[k]=new f;let q=new f,X=new f,W=new f,V=new A0,E=new A0,F=new A0,G=new f,D=new f;function O(k,C,z){q.fromBufferAttribute($,k),X.fromBufferAttribute($,C),W.fromBufferAttribute($,z),V.fromBufferAttribute(U,k),E.fromBufferAttribute(U,C),F.fromBufferAttribute(U,z),X.sub(q),W.sub(q),E.sub(V),F.sub(V);let M=1/(E.x*F.y-F.x*E.y);if(!isFinite(M))return;G.copy(X).multiplyScalar(F.y).addScaledVector(W,-E.y).multiplyScalar(M),D.copy(W).multiplyScalar(E.x).addScaledVector(X,-F.x).multiplyScalar(M),N[k].add(G),N[C].add(G),N[z].add(G),Y[k].add(D),Y[C].add(D),Y[z].add(D)}let H=this.groups;if(H.length===0)H=[{start:0,count:J.count}];for(let k=0,C=H.length;k<C;++k){let z=H[k],M=z.start,y=z.count;for(let p=M,h=M+y;p<h;p+=3)O(J.getX(p+0),J.getX(p+1),J.getX(p+2))}let I=new f,R=new f,_=new f,T=new f;function B(k){_.fromBufferAttribute(K,k),T.copy(_);let C=N[k];I.copy(C),I.sub(_.multiplyScalar(_.dot(C))).normalize(),R.crossVectors(T,C);let M=R.dot(Y[k])<0?-1:1;Z.setXYZW(k,I.x,I.y,I.z,M)}for(let k=0,C=H.length;k<C;++k){let z=H[k],M=z.start,y=z.count;for(let p=M,h=M+y;p<h;p+=3)B(J.getX(p+0)),B(J.getX(p+1)),B(J.getX(p+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new s9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let V=0,E=$.count;V<E;V++)$.setXYZ(V,0,0,0);let K=new f,U=new f,Z=new f,N=new f,Y=new f,q=new f,X=new f,W=new f;if(J)for(let V=0,E=J.count;V<E;V+=3){let F=J.getX(V+0),G=J.getX(V+1),D=J.getX(V+2);K.fromBufferAttribute(Q,F),U.fromBufferAttribute(Q,G),Z.fromBufferAttribute(Q,D),X.subVectors(Z,U),W.subVectors(K,U),X.cross(W),N.fromBufferAttribute($,F),Y.fromBufferAttribute($,G),q.fromBufferAttribute($,D),N.add(X),Y.add(X),q.add(X),$.setXYZ(F,N.x,N.y,N.z),$.setXYZ(G,Y.x,Y.y,Y.z),$.setXYZ(D,q.x,q.y,q.z)}else for(let V=0,E=Q.count;V<E;V+=3)K.fromBufferAttribute(Q,V+0),U.fromBufferAttribute(Q,V+1),Z.fromBufferAttribute(Q,V+2),X.subVectors(Z,U),W.subVectors(K,U),X.cross(W),$.setXYZ(V+0,X.x,X.y,X.z),$.setXYZ(V+1,X.x,X.y,X.z),$.setXYZ(V+2,X.x,X.y,X.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)y9.fromBufferAttribute(J,Q),y9.normalize(),J.setXYZ(Q,y9.x,y9.y,y9.z)}toNonIndexed(){function J(N,Y){let{array:q,itemSize:X,normalized:W}=N,V=new q.constructor(Y.length*X),E=0,F=0;for(let G=0,D=Y.length;G<D;G++){if(N.isInterleavedBufferAttribute)E=Y[G]*N.data.stride+N.offset;else E=Y[G]*X;for(let O=0;O<X;O++)V[F++]=q[E++]}return new s9(V,X,W)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new I9,$=this.index.array,K=this.attributes;for(let N in K){let Y=K[N],q=J(Y,$);Q.setAttribute(N,q)}let U=this.morphAttributes;for(let N in U){let Y=[],q=U[N];for(let X=0,W=q.length;X<W;X++){let V=q[X],E=J(V,$);Y.push(E)}Q.morphAttributes[N]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let Z=this.groups;for(let N=0,Y=Z.length;N<Y;N++){let q=Z[N];Q.addGroup(q.start,q.count,q.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let Y=this.parameters;for(let q in Y)if(Y[q]!==void 0)J[q]=Y[q];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let q=$[Y];J.data.attributes[Y]=q.toJSON(J.data)}let K={},U=!1;for(let Y in this.morphAttributes){let q=this.morphAttributes[Y],X=[];for(let W=0,V=q.length;W<V;W++){let E=q[W];X.push(E.toJSON(J.data))}if(X.length>0)K[Y]=X,U=!0}if(U)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let Z=this.groups;if(Z.length>0)J.data.groups=JSON.parse(JSON.stringify(Z));let N=this.boundingSphere;if(N!==null)J.data.boundingSphere={center:N.center.toArray(),radius:N.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let K=J.attributes;for(let q in K){let X=K[q];this.setAttribute(q,X.clone(Q))}let U=J.morphAttributes;for(let q in U){let X=[],W=U[q];for(let V=0,E=W.length;V<E;V++)X.push(W[V].clone(Q));this.morphAttributes[q]=X}this.morphTargetsRelative=J.morphTargetsRelative;let Z=J.groups;for(let q=0,X=Z.length;q<X;q++){let W=Z[q];this.addGroup(W.start,W.count,W.materialIndex)}let N=J.boundingBox;if(N!==null)this.boundingBox=N.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var S5=new f8,sJ=new s7,k$=new hQ,y5=new f,I$=new f,B$=new f,P$=new f,YU=new f,A$=new f,v5=new f,C$=new f;class w extends G9{constructor(J=new I9,Q=new C9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let U=0,Z=K.length;U<Z;U++){let N=K[U].name||String(U);this.morphTargetInfluences.push(0),this.morphTargetDictionary[N]=U}}}}getVertexPosition(J,Q){let $=this.geometry,K=$.attributes.position,U=$.morphAttributes.position,Z=$.morphTargetsRelative;Q.fromBufferAttribute(K,J);let N=this.morphTargetInfluences;if(U&&N){A$.set(0,0,0);for(let Y=0,q=U.length;Y<q;Y++){let X=N[Y],W=U[Y];if(X===0)continue;if(YU.fromBufferAttribute(W,J),Z)A$.addScaledVector(YU,X);else A$.addScaledVector(YU.sub(Q),X)}Q.add(A$)}return Q}raycast(J,Q){let $=this.geometry,K=this.material,U=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(k$.copy($.boundingSphere),k$.applyMatrix4(U),sJ.copy(J.ray).recast(J.near),k$.containsPoint(sJ.origin)===!1){if(sJ.intersectSphere(k$,y5)===null)return;if(sJ.origin.distanceToSquared(y5)>(J.far-J.near)**2)return}if(S5.copy(U).invert(),sJ.copy(J.ray).applyMatrix4(S5),$.boundingBox!==null){if(sJ.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,sJ)}_computeIntersections(J,Q,$){let K,U=this.geometry,Z=this.material,N=U.index,Y=U.attributes.position,q=U.attributes.uv,X=U.attributes.uv1,W=U.attributes.normal,V=U.groups,E=U.drawRange;if(N!==null)if(Array.isArray(Z))for(let F=0,G=V.length;F<G;F++){let D=V[F],O=Z[D.materialIndex],H=Math.max(D.start,E.start),I=Math.min(N.count,Math.min(D.start+D.count,E.start+E.count));for(let R=H,_=I;R<_;R+=3){let T=N.getX(R),B=N.getX(R+1),k=N.getX(R+2);if(K=T$(this,O,J,$,q,X,W,T,B,k),K)K.faceIndex=Math.floor(R/3),K.face.materialIndex=D.materialIndex,Q.push(K)}}else{let F=Math.max(0,E.start),G=Math.min(N.count,E.start+E.count);for(let D=F,O=G;D<O;D+=3){let H=N.getX(D),I=N.getX(D+1),R=N.getX(D+2);if(K=T$(this,Z,J,$,q,X,W,H,I,R),K)K.faceIndex=Math.floor(D/3),Q.push(K)}}else if(Y!==void 0)if(Array.isArray(Z))for(let F=0,G=V.length;F<G;F++){let D=V[F],O=Z[D.materialIndex],H=Math.max(D.start,E.start),I=Math.min(Y.count,Math.min(D.start+D.count,E.start+E.count));for(let R=H,_=I;R<_;R+=3){let T=R,B=R+1,k=R+2;if(K=T$(this,O,J,$,q,X,W,T,B,k),K)K.faceIndex=Math.floor(R/3),K.face.materialIndex=D.materialIndex,Q.push(K)}}else{let F=Math.max(0,E.start),G=Math.min(Y.count,E.start+E.count);for(let D=F,O=G;D<O;D+=3){let H=D,I=D+1,R=D+2;if(K=T$(this,Z,J,$,q,X,W,H,I,R),K)K.faceIndex=Math.floor(D/3),Q.push(K)}}}}function vN(J,Q,$,K,U,Z,N,Y){let q;if(Q.side===1)q=K.intersectTriangle(N,Z,U,!0,Y);else q=K.intersectTriangle(U,Z,N,Q.side===0,Y);if(q===null)return null;C$.copy(Y),C$.applyMatrix4(J.matrixWorld);let X=$.ray.origin.distanceTo(C$);if(X<$.near||X>$.far)return null;return{distance:X,point:C$.clone(),object:J}}function T$(J,Q,$,K,U,Z,N,Y,q,X){J.getVertexPosition(Y,I$),J.getVertexPosition(q,B$),J.getVertexPosition(X,P$);let W=vN(J,Q,$,K,I$,B$,P$,v5);if(W){let V=new f;if(I6.getBarycoord(v5,I$,B$,P$,V),U)W.uv=I6.getInterpolatedAttribute(U,Y,q,X,V,new A0);if(Z)W.uv1=I6.getInterpolatedAttribute(Z,Y,q,X,V,new A0);if(N){if(W.normal=I6.getInterpolatedAttribute(N,Y,q,X,V,new f),W.normal.dot(K.direction)>0)W.normal.multiplyScalar(-1)}let E={a:Y,b:q,c:X,normal:new f,materialIndex:0};I6.getNormal(I$,B$,P$,E.normal),W.face=E,W.barycoord=V}return W}class n extends I9{constructor(J=1,Q=1,$=1,K=1,U=1,Z=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:U,depthSegments:Z};let N=this;K=Math.floor(K),U=Math.floor(U),Z=Math.floor(Z);let Y=[],q=[],X=[],W=[],V=0,E=0;F("z","y","x",-1,-1,$,Q,J,Z,U,0),F("z","y","x",1,-1,$,Q,-J,Z,U,1),F("x","z","y",1,1,J,$,Q,K,Z,2),F("x","z","y",1,-1,J,$,-Q,K,Z,3),F("x","y","z",1,-1,J,Q,$,K,U,4),F("x","y","z",-1,-1,J,Q,-$,K,U,5),this.setIndex(Y),this.setAttribute("position",new P8(q,3)),this.setAttribute("normal",new P8(X,3)),this.setAttribute("uv",new P8(W,2));function F(G,D,O,H,I,R,_,T,B,k,C){let z=R/B,M=_/k,y=R/2,p=_/2,h=T/2,d=B+1,l=k+1,s=0,Q0=0,r=new f;for(let F0=0;F0<l;F0++){let O0=F0*M-p;for(let R0=0;R0<d;R0++){let P0=R0*z-y;r[G]=P0*H,r[D]=O0*I,r[O]=h,q.push(r.x,r.y,r.z),r[G]=0,r[D]=0,r[O]=T>0?1:-1,X.push(r.x,r.y,r.z),W.push(R0/B),W.push(1-F0/k),s+=1}}for(let F0=0;F0<k;F0++)for(let O0=0;O0<B;O0++){let R0=V+O0+d*F0,P0=V+O0+d*(F0+1),K0=V+(O0+1)+d*(F0+1),N0=V+(O0+1)+d*F0;Y.push(R0,P0,N0),Y.push(P0,K0,N0),Q0+=6}N.addGroup(E,Q0,C),E+=Q0,V+=s}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new n(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function Z7(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let U=J[$][K];if(U&&(U.isColor||U.isMatrix3||U.isMatrix4||U.isVector2||U.isVector3||U.isVector4||U.isTexture||U.isQuaternion))if(U.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=U.clone();else if(Array.isArray(U))Q[$][K]=U.slice();else Q[$][K]=U}}return Q}function i9(J){let Q={};for(let $=0;$<J.length;$++){let K=Z7(J[$]);for(let U in K)Q[U]=K[U]}return Q}function fN(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function EZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return S8.workingColorSpace}var t1={clone:Z7,merge:i9},bN=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xN=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class c6 extends U7{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bN,this.fragmentShader=xN,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=Z7(J.uniforms),this.uniformsGroups=fN(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let Z=this.uniforms[K].value;if(Z&&Z.isTexture)Q.uniforms[K]={type:"t",value:Z.toJSON(J).uuid};else if(Z&&Z.isColor)Q.uniforms[K]={type:"c",value:Z.getHex()};else if(Z&&Z.isVector2)Q.uniforms[K]={type:"v2",value:Z.toArray()};else if(Z&&Z.isVector3)Q.uniforms[K]={type:"v3",value:Z.toArray()};else if(Z&&Z.isVector4)Q.uniforms[K]={type:"v4",value:Z.toArray()};else if(Z&&Z.isMatrix3)Q.uniforms[K]={type:"m3",value:Z.toArray()};else if(Z&&Z.isMatrix4)Q.uniforms[K]={type:"m4",value:Z.toArray()};else Q.uniforms[K]={value:Z}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class KK extends G9{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new f8,this.projectionMatrix=new f8,this.projectionMatrixInverse=new f8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var SJ=new f,f5=new A0,b5=new A0;class v9 extends KK{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=oJ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(IQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return oJ*2*Math.atan(Math.tan(IQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){SJ.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(SJ.x,SJ.y).multiplyScalar(-J/SJ.z),SJ.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(SJ.x,SJ.y).multiplyScalar(-J/SJ.z)}getViewSize(J,Q){return this.getViewBounds(J,f5,b5),Q.subVectors(b5,f5)}setViewOffset(J,Q,$,K,U,Z){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=U,this.view.height=Z,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(IQ*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,U=-0.5*K,Z=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:q}=Z;U+=Z.offsetX*K/Y,Q-=Z.offsetY*$/q,K*=Z.width/Y,$*=Z.height/q}let N=this.filmOffset;if(N!==0)U+=J*N/this.getFilmWidth();this.projectionMatrix.makePerspective(U,U+K,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var v7=-90,f7=1;class FZ extends G9{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new v9(v7,f7,J,Q);K.layers=this.layers,this.add(K);let U=new v9(v7,f7,J,Q);U.layers=this.layers,this.add(U);let Z=new v9(v7,f7,J,Q);Z.layers=this.layers,this.add(Z);let N=new v9(v7,f7,J,Q);N.layers=this.layers,this.add(N);let Y=new v9(v7,f7,J,Q);Y.layers=this.layers,this.add(Y);let q=new v9(v7,f7,J,Q);q.layers=this.layers,this.add(q)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,U,Z,N,Y]=Q;for(let q of Q)this.remove(q);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),U.up.set(0,0,-1),U.lookAt(0,1,0),Z.up.set(0,0,1),Z.lookAt(0,-1,0),N.up.set(0,1,0),N.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),U.up.set(0,0,1),U.lookAt(0,1,0),Z.up.set(0,0,-1),Z.lookAt(0,-1,0),N.up.set(0,-1,0),N.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let q of Q)this.add(q),q.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[U,Z,N,Y,q,X]=this.children,W=J.getRenderTarget(),V=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let G=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,K),J.render(Q,U),J.setRenderTarget($,1,K),J.render(Q,Z),J.setRenderTarget($,2,K),J.render(Q,N),J.setRenderTarget($,3,K),J.render(Q,Y),J.setRenderTarget($,4,K),J.render(Q,q),$.texture.generateMipmaps=G,J.setRenderTarget($,5,K),J.render(Q,X),J.setRenderTarget(W,V,E),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class UK extends h9{constructor(J,Q,$,K,U,Z,N,Y,q,X){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,K,U,Z,N,Y,q,X);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class VZ extends RJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new UK(K,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new n(5,5,5),U=new c6({name:"CubemapFromEquirect",uniforms:Z7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});U.uniforms.tEquirect.value=Q;let Z=new w(K,U),N=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new FZ(1,10,this).update(J,Z),Q.minFilter=N,Z.geometry.dispose(),Z.material.dispose(),this}clear(J,Q,$,K){let U=J.getRenderTarget();for(let Z=0;Z<6;Z++)J.setRenderTarget(this,Z),J.clear(Q,$,K);J.setRenderTarget(U)}}class uQ{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new N8(J),this.density=Q}clone(){return new uQ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class q7 extends G9{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new f6,this.environmentIntensity=1,this.environmentRotation=new f6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class OZ extends h9{constructor(J=null,Q=1,$=1,K,U,Z,N,Y,q=1003,X=1003,W,V){super(null,Z,N,Y,q,X,K,U,W,V);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var NU=new f,gN=new f,hN=new G8;class v6{constructor(J=new f(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=NU.subVectors($,Q).cross(gN.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(NU),K=this.normal.dot($);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let U=-(J.start.dot(this.normal)+this.constant)/K;if(U<0||U>1)return null;return Q.copy(J.start).addScaledVector($,U)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||hN.getNormalMatrix(J),K=this.coplanarPoint(NU).applyMatrix4(J),U=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(U),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var iJ=new hQ,w$=new f;class mQ{constructor(J=new v6,Q=new v6,$=new v6,K=new v6,U=new v6,Z=new v6){this.planes=[J,Q,$,K,U,Z]}set(J,Q,$,K,U,Z){let N=this.planes;return N[0].copy(J),N[1].copy(Q),N[2].copy($),N[3].copy(K),N[4].copy(U),N[5].copy(Z),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,K=J.elements,U=K[0],Z=K[1],N=K[2],Y=K[3],q=K[4],X=K[5],W=K[6],V=K[7],E=K[8],F=K[9],G=K[10],D=K[11],O=K[12],H=K[13],I=K[14],R=K[15];if($[0].setComponents(Y-U,V-q,D-E,R-O).normalize(),$[1].setComponents(Y+U,V+q,D+E,R+O).normalize(),$[2].setComponents(Y+Z,V+X,D+F,R+H).normalize(),$[3].setComponents(Y-Z,V-X,D-F,R-H).normalize(),$[4].setComponents(Y-N,V-W,D-G,R-I).normalize(),Q===2000)$[5].setComponents(Y+N,V+W,D+G,R+I).normalize();else if(Q===2001)$[5].setComponents(N,W,G,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();iJ.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();iJ.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(iJ)}intersectsSprite(J){return iJ.center.set(0,0,0),iJ.radius=0.7071067811865476,iJ.applyMatrix4(J.matrixWorld),this.intersectsSphere(iJ)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let U=0;U<6;U++)if(Q[U].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(w$.x=K.normal.x>0?J.max.x:J.min.x,w$.y=K.normal.y>0?J.max.y:J.min.y,w$.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(w$)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class x0 extends G9{constructor(){super();this.isGroup=!0,this.type="Group"}}class Y7 extends h9{constructor(J,Q,$,K,U,Z,N,Y,q){super(J,Q,$,K,U,Z,N,Y,q);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ZK extends h9{constructor(J,Q,$,K,U,Z,N,Y,q,X=1026){if(X!==1026&&X!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&X===1026)$=1014;if($===void 0&&X===1027)$=1020;super(null,K,U,Z,N,Y,X,$,q);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=N!==void 0?N:1003,this.minFilter=Y!==void 0?Y:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class A6{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),U=0;Q.push(0);for(let Z=1;Z<=J;Z++)$=this.getPoint(Z/J),U+=$.distanceTo(K),Q.push(U),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),K=0,U=$.length,Z;if(Q)Z=Q;else Z=J*$[U-1];let N=0,Y=U-1,q;while(N<=Y)if(K=Math.floor(N+(Y-N)/2),q=$[K]-Z,q<0)N=K+1;else if(q>0)Y=K-1;else{Y=K;break}if(K=Y,$[K]===Z)return K/(U-1);let X=$[K],V=$[K+1]-X,E=(Z-X)/V;return(K+E)/(U-1)}getTangent(J,Q){let K=J-0.0001,U=J+0.0001;if(K<0)K=0;if(U>1)U=1;let Z=this.getPoint(K),N=this.getPoint(U),Y=Q||(Z.isVector2?new A0:new f);return Y.copy(N).sub(Z).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new f,K=[],U=[],Z=[],N=new f,Y=new f8;for(let E=0;E<=J;E++){let F=E/J;K[E]=this.getTangentAt(F,new f)}U[0]=new f,Z[0]=new f;let q=Number.MAX_VALUE,X=Math.abs(K[0].x),W=Math.abs(K[0].y),V=Math.abs(K[0].z);if(X<=q)q=X,$.set(1,0,0);if(W<=q)q=W,$.set(0,1,0);if(V<=q)$.set(0,0,1);N.crossVectors(K[0],$).normalize(),U[0].crossVectors(K[0],N),Z[0].crossVectors(K[0],U[0]);for(let E=1;E<=J;E++){if(U[E]=U[E-1].clone(),Z[E]=Z[E-1].clone(),N.crossVectors(K[E-1],K[E]),N.length()>Number.EPSILON){N.normalize();let F=Math.acos(O8(K[E-1].dot(K[E]),-1,1));U[E].applyMatrix4(Y.makeRotationAxis(N,F))}Z[E].crossVectors(K[E],U[E])}if(Q===!0){let E=Math.acos(O8(U[0].dot(U[J]),-1,1));if(E/=J,K[0].dot(N.crossVectors(U[0],U[J]))>0)E=-E;for(let F=1;F<=J;F++)U[F].applyMatrix4(Y.makeRotationAxis(K[F],E*F)),Z[F].crossVectors(K[F],U[F])}return{tangents:K,normals:U,binormals:Z}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class dQ extends A6{constructor(J=0,Q=0,$=1,K=1,U=0,Z=Math.PI*2,N=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=U,this.aEndAngle=Z,this.aClockwise=N,this.aRotation=Y}getPoint(J,Q=new A0){let $=Q,K=Math.PI*2,U=this.aEndAngle-this.aStartAngle,Z=Math.abs(U)<Number.EPSILON;while(U<0)U+=K;while(U>K)U-=K;if(U<Number.EPSILON)if(Z)U=0;else U=K;if(this.aClockwise===!0&&!Z)if(U===K)U=-K;else U=U-K;let N=this.aStartAngle+J*U,Y=this.aX+this.xRadius*Math.cos(N),q=this.aY+this.yRadius*Math.sin(N);if(this.aRotation!==0){let X=Math.cos(this.aRotation),W=Math.sin(this.aRotation),V=Y-this.aX,E=q-this.aY;Y=V*X-E*W+this.aX,q=V*W+E*X+this.aY}return $.set(Y,q)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class GZ extends dQ{constructor(J,Q,$,K,U,Z){super(J,Q,$,$,K,U,Z);this.isArcCurve=!0,this.type="ArcCurve"}}function HZ(){let J=0,Q=0,$=0,K=0;function U(Z,N,Y,q){J=Z,Q=Y,$=-3*Z+3*N-2*Y-q,K=2*Z-2*N+Y+q}return{initCatmullRom:function(Z,N,Y,q,X){U(N,Y,X*(Y-Z),X*(q-N))},initNonuniformCatmullRom:function(Z,N,Y,q,X,W,V){let E=(N-Z)/X-(Y-Z)/(X+W)+(Y-N)/W,F=(Y-N)/W-(q-N)/(W+V)+(q-Y)/V;E*=W,F*=W,U(N,Y,E,F)},calc:function(Z){let N=Z*Z,Y=N*Z;return J+Q*Z+$*N+K*Y}}}var j$=new f,XU=new HZ,WU=new HZ,EU=new HZ;class o7 extends A6{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new f){let $=Q,K=this.points,U=K.length,Z=(U-(this.closed?0:1))*J,N=Math.floor(Z),Y=Z-N;if(this.closed)N+=N>0?0:(Math.floor(Math.abs(N)/U)+1)*U;else if(Y===0&&N===U-1)N=U-2,Y=1;let q,X;if(this.closed||N>0)q=K[(N-1)%U];else j$.subVectors(K[0],K[1]).add(K[0]),q=j$;let W=K[N%U],V=K[(N+1)%U];if(this.closed||N+2<U)X=K[(N+2)%U];else j$.subVectors(K[U-1],K[U-2]).add(K[U-1]),X=j$;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,F=Math.pow(q.distanceToSquared(W),E),G=Math.pow(W.distanceToSquared(V),E),D=Math.pow(V.distanceToSquared(X),E);if(G<0.0001)G=1;if(F<0.0001)F=G;if(D<0.0001)D=G;XU.initNonuniformCatmullRom(q.x,W.x,V.x,X.x,F,G,D),WU.initNonuniformCatmullRom(q.y,W.y,V.y,X.y,F,G,D),EU.initNonuniformCatmullRom(q.z,W.z,V.z,X.z,F,G,D)}else if(this.curveType==="catmullrom")XU.initCatmullRom(q.x,W.x,V.x,X.x,this.tension),WU.initCatmullRom(q.y,W.y,V.y,X.y,this.tension),EU.initCatmullRom(q.z,W.z,V.z,X.z,this.tension);return $.set(XU.calc(Y),WU.calc(Y),EU.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new f().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function x5(J,Q,$,K,U){let Z=(K-Q)*0.5,N=(U-$)*0.5,Y=J*J,q=J*Y;return(2*$-2*K+Z+N)*q+(-3*$+3*K-2*Z-N)*Y+Z*J+$}function pN(J,Q){let $=1-J;return $*$*Q}function uN(J,Q){return 2*(1-J)*J*Q}function mN(J,Q){return J*J*Q}function PQ(J,Q,$,K){return pN(J,Q)+uN(J,$)+mN(J,K)}function dN(J,Q){let $=1-J;return $*$*$*Q}function lN(J,Q){let $=1-J;return 3*$*$*J*Q}function cN(J,Q){return 3*(1-J)*J*J*Q}function nN(J,Q){return J*J*J*Q}function AQ(J,Q,$,K,U){return dN(J,Q)+lN(J,$)+cN(J,K)+nN(J,U)}class qK extends A6{constructor(J=new A0,Q=new A0,$=new A0,K=new A0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new A0){let $=Q,K=this.v0,U=this.v1,Z=this.v2,N=this.v3;return $.set(AQ(J,K.x,U.x,Z.x,N.x),AQ(J,K.y,U.y,Z.y,N.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class DZ extends A6{constructor(J=new f,Q=new f,$=new f,K=new f){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new f){let $=Q,K=this.v0,U=this.v1,Z=this.v2,N=this.v3;return $.set(AQ(J,K.x,U.x,Z.x,N.x),AQ(J,K.y,U.y,Z.y,N.y),AQ(J,K.z,U.z,Z.z,N.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class YK extends A6{constructor(J=new A0,Q=new A0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new A0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class RZ extends A6{constructor(J=new f,Q=new f){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new f){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new f){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class NK extends A6{constructor(J=new A0,Q=new A0,$=new A0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new A0){let $=Q,K=this.v0,U=this.v1,Z=this.v2;return $.set(PQ(J,K.x,U.x,Z.x),PQ(J,K.y,U.y,Z.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class XK extends A6{constructor(J=new f,Q=new f,$=new f){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new f){let $=Q,K=this.v0,U=this.v1,Z=this.v2;return $.set(PQ(J,K.x,U.x,Z.x),PQ(J,K.y,U.y,Z.y),PQ(J,K.z,U.z,Z.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class WK extends A6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new A0){let $=Q,K=this.points,U=(K.length-1)*J,Z=Math.floor(U),N=U-Z,Y=K[Z===0?Z:Z-1],q=K[Z],X=K[Z>K.length-2?K.length-1:Z+1],W=K[Z>K.length-3?K.length-1:Z+2];return $.set(x5(N,Y.x,q.x,X.x,W.x),x5(N,Y.y,q.y,X.y,W.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new A0().fromArray(K))}return this}}var f$=Object.freeze({__proto__:null,ArcCurve:GZ,CatmullRomCurve3:o7,CubicBezierCurve:qK,CubicBezierCurve3:DZ,EllipseCurve:dQ,LineCurve:YK,LineCurve3:RZ,QuadraticBezierCurve:NK,QuadraticBezierCurve3:XK,SplineCurve:WK});class zZ extends A6{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new f$[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),K=this.getCurveLengths(),U=0;while(U<K.length){if(K[U]>=$){let Z=K[U]-$,N=this.curves[U],Y=N.getLength(),q=Y===0?0:1-Z/Y;return N.getPointAt(q,Q)}U++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,K=this.curves.length;$<K;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let K=0,U=this.curves;K<U.length;K++){let Z=U[K],N=Z.isEllipseCurve?J*2:Z.isLineCurve||Z.isLineCurve3?1:Z.isSplineCurve?J*Z.points.length:J,Y=Z.getPoints(N);for(let q=0;q<Y.length;q++){let X=Y[q];if($&&$.equals(X))continue;Q.push(X),$=X}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(K.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let K=this.curves[Q];J.curves.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(new f$[K.type]().fromJSON(K))}return this}}class h7 extends zZ{constructor(J){super();if(this.type="Path",this.currentPoint=new A0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new YK(this.currentPoint.clone(),new A0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,K){let U=new NK(this.currentPoint.clone(),new A0(J,Q),new A0($,K));return this.curves.push(U),this.currentPoint.set($,K),this}bezierCurveTo(J,Q,$,K,U,Z){let N=new qK(this.currentPoint.clone(),new A0(J,Q),new A0($,K),new A0(U,Z));return this.curves.push(N),this.currentPoint.set(U,Z),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new WK(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,K,U,Z){let N=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+N,Q+Y,$,K,U,Z),this}absarc(J,Q,$,K,U,Z){return this.absellipse(J,Q,$,$,K,U,Z),this}ellipse(J,Q,$,K,U,Z,N,Y){let q=this.currentPoint.x,X=this.currentPoint.y;return this.absellipse(J+q,Q+X,$,K,U,Z,N,Y),this}absellipse(J,Q,$,K,U,Z,N,Y){let q=new dQ(J,Q,$,K,U,Z,N,Y);if(this.curves.length>0){let W=q.getPoint(0);if(!W.equals(this.currentPoint))this.lineTo(W.x,W.y)}this.curves.push(q);let X=q.getPoint(1);return this.currentPoint.copy(X),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class n6 extends I9{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let U=[],Z=[],N=[],Y=[],q=new f,X=new A0;Z.push(0,0,0),N.push(0,0,1),Y.push(0.5,0.5);for(let W=0,V=3;W<=Q;W++,V+=3){let E=$+W/Q*K;q.x=J*Math.cos(E),q.y=J*Math.sin(E),Z.push(q.x,q.y,q.z),N.push(0,0,1),X.x=(Z[V]/J+1)/2,X.y=(Z[V+1]/J+1)/2,Y.push(X.x,X.y)}for(let W=1;W<=Q;W++)U.push(W,W+1,0);this.setIndex(U),this.setAttribute("position",new P8(Z,3)),this.setAttribute("normal",new P8(N,3)),this.setAttribute("uv",new P8(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new n6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class i0 extends I9{constructor(J=1,Q=1,$=1,K=32,U=1,Z=!1,N=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:U,openEnded:Z,thetaStart:N,thetaLength:Y};let q=this;K=Math.floor(K),U=Math.floor(U);let X=[],W=[],V=[],E=[],F=0,G=[],D=$/2,O=0;if(H(),Z===!1){if(J>0)I(!0);if(Q>0)I(!1)}this.setIndex(X),this.setAttribute("position",new P8(W,3)),this.setAttribute("normal",new P8(V,3)),this.setAttribute("uv",new P8(E,2));function H(){let R=new f,_=new f,T=0,B=(Q-J)/$;for(let k=0;k<=U;k++){let C=[],z=k/U,M=z*(Q-J)+J;for(let y=0;y<=K;y++){let p=y/K,h=p*Y+N,d=Math.sin(h),l=Math.cos(h);_.x=M*d,_.y=-z*$+D,_.z=M*l,W.push(_.x,_.y,_.z),R.set(d,B,l).normalize(),V.push(R.x,R.y,R.z),E.push(p,1-z),C.push(F++)}G.push(C)}for(let k=0;k<K;k++)for(let C=0;C<U;C++){let z=G[C][k],M=G[C+1][k],y=G[C+1][k+1],p=G[C][k+1];if(J>0||C!==0)X.push(z,M,p),T+=3;if(Q>0||C!==U-1)X.push(M,y,p),T+=3}q.addGroup(O,T,0),O+=T}function I(R){let _=F,T=new A0,B=new f,k=0,C=R===!0?J:Q,z=R===!0?1:-1;for(let y=1;y<=K;y++)W.push(0,D*z,0),V.push(0,z,0),E.push(0.5,0.5),F++;let M=F;for(let y=0;y<=K;y++){let h=y/K*Y+N,d=Math.cos(h),l=Math.sin(h);B.x=C*l,B.y=D*z,B.z=C*d,W.push(B.x,B.y,B.z),V.push(0,z,0),T.x=d*0.5+0.5,T.y=l*0.5*z+0.5,E.push(T.x,T.y),F++}for(let y=0;y<K;y++){let p=_+y,h=M+y;if(R===!0)X.push(h,h+1,p);else X.push(h+1,h,p);k+=3}q.addGroup(O,k,R===!0?1:2),O+=k}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new i0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class t8 extends h7{constructor(J){super(J);this.uuid=Q7(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,K=this.holes.length;$<K;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let K=this.holes[Q];J.holes.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(new h7().fromJSON(K))}return this}}var sN={triangulate:function(J,Q,$=2){let K=Q&&Q.length,U=K?Q[0]*$:J.length,Z=e1(J,0,U,$,!0),N=[];if(!Z||Z.next===Z.prev)return N;let Y,q,X,W,V,E,F;if(K)Z=tN(J,Q,Z,$);if(J.length>80*$){Y=X=J[0],q=W=J[1];for(let G=$;G<U;G+=$){if(V=J[G],E=J[G+1],V<Y)Y=V;if(E<q)q=E;if(V>X)X=V;if(E>W)W=E}F=Math.max(X-Y,W-q),F=F!==0?32767/F:0}return TQ(Z,N,$,Y,q,F,0),N}};function e1(J,Q,$,K,U){let Z,N;if(U===XX(J,Q,$,K)>0)for(Z=Q;Z<$;Z+=K)N=g5(Z,J[Z],J[Z+1],N);else for(Z=$-K;Z>=Q;Z-=K)N=g5(Z,J[Z],J[Z+1],N);if(N&&EK(N,N.next))jQ(N),N=N.next;return N}function rJ(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,K;do if(K=!1,!$.steiner&&(EK($,$.next)||W9($.prev,$,$.next)===0)){if(jQ($),$=Q=$.prev,$===$.next)break;K=!0}else $=$.next;while(K||$!==Q);return Q}function TQ(J,Q,$,K,U,Z,N){if(!J)return;if(!N&&Z)KX(J,K,U,Z);let Y=J,q,X;while(J.prev!==J.next){if(q=J.prev,X=J.next,Z?oN(J,K,U,Z):iN(J)){Q.push(q.i/$|0),Q.push(J.i/$|0),Q.push(X.i/$|0),jQ(J),J=X.next,Y=X.next;continue}if(J=X,J===Y){if(!N)TQ(rJ(J),Q,$,K,U,Z,1);else if(N===1)J=rN(rJ(J),Q,$),TQ(J,Q,$,K,U,Z,2);else if(N===2)aN(J,Q,$,K,U,Z);break}}}function iN(J){let Q=J.prev,$=J,K=J.next;if(W9(Q,$,K)>=0)return!1;let U=Q.x,Z=$.x,N=K.x,Y=Q.y,q=$.y,X=K.y,W=U<Z?U<N?U:N:Z<N?Z:N,V=Y<q?Y<X?Y:X:q<X?q:X,E=U>Z?U>N?U:N:Z>N?Z:N,F=Y>q?Y>X?Y:X:q>X?q:X,G=K.next;while(G!==Q){if(G.x>=W&&G.x<=E&&G.y>=V&&G.y<=F&&x7(U,Y,Z,q,N,X,G.x,G.y)&&W9(G.prev,G,G.next)>=0)return!1;G=G.next}return!0}function oN(J,Q,$,K){let U=J.prev,Z=J,N=J.next;if(W9(U,Z,N)>=0)return!1;let Y=U.x,q=Z.x,X=N.x,W=U.y,V=Z.y,E=N.y,F=Y<q?Y<X?Y:X:q<X?q:X,G=W<V?W<E?W:E:V<E?V:E,D=Y>q?Y>X?Y:X:q>X?q:X,O=W>V?W>E?W:E:V>E?V:E,H=OU(F,G,Q,$,K),I=OU(D,O,Q,$,K),R=J.prevZ,_=J.nextZ;while(R&&R.z>=H&&_&&_.z<=I){if(R.x>=F&&R.x<=D&&R.y>=G&&R.y<=O&&R!==U&&R!==N&&x7(Y,W,q,V,X,E,R.x,R.y)&&W9(R.prev,R,R.next)>=0)return!1;if(R=R.prevZ,_.x>=F&&_.x<=D&&_.y>=G&&_.y<=O&&_!==U&&_!==N&&x7(Y,W,q,V,X,E,_.x,_.y)&&W9(_.prev,_,_.next)>=0)return!1;_=_.nextZ}while(R&&R.z>=H){if(R.x>=F&&R.x<=D&&R.y>=G&&R.y<=O&&R!==U&&R!==N&&x7(Y,W,q,V,X,E,R.x,R.y)&&W9(R.prev,R,R.next)>=0)return!1;R=R.prevZ}while(_&&_.z<=I){if(_.x>=F&&_.x<=D&&_.y>=G&&_.y<=O&&_!==U&&_!==N&&x7(Y,W,q,V,X,E,_.x,_.y)&&W9(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function rN(J,Q,$){let K=J;do{let U=K.prev,Z=K.next.next;if(!EK(U,Z)&&Jq(U,K,K.next,Z)&&wQ(U,Z)&&wQ(Z,U))Q.push(U.i/$|0),Q.push(K.i/$|0),Q.push(Z.i/$|0),jQ(K),jQ(K.next),K=J=Z;K=K.next}while(K!==J);return rJ(K)}function aN(J,Q,$,K,U,Z){let N=J;do{let Y=N.next.next;while(Y!==N.prev){if(N.i!==Y.i&&qX(N,Y)){let q=Qq(N,Y);N=rJ(N,N.next),q=rJ(q,q.next),TQ(N,Q,$,K,U,Z,0),TQ(q,Q,$,K,U,Z,0);return}Y=Y.next}N=N.next}while(N!==J)}function tN(J,Q,$,K){let U=[],Z,N,Y,q,X;for(Z=0,N=Q.length;Z<N;Z++){if(Y=Q[Z]*K,q=Z<N-1?Q[Z+1]*K:J.length,X=e1(J,Y,q,K,!1),X===X.next)X.steiner=!0;U.push(ZX(X))}U.sort(eN);for(Z=0;Z<U.length;Z++)$=JX(U[Z],$);return $}function eN(J,Q){return J.x-Q.x}function JX(J,Q){let $=QX(J,Q);if(!$)return Q;let K=Qq($,J);return rJ(K,K.next),rJ($,$.next)}function QX(J,Q){let $=Q,K=-1/0,U,Z=J.x,N=J.y;do{if(N<=$.y&&N>=$.next.y&&$.next.y!==$.y){let E=$.x+(N-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=Z&&E>K){if(K=E,U=$.x<$.next.x?$:$.next,E===Z)return U}}$=$.next}while($!==Q);if(!U)return null;let Y=U,q=U.x,X=U.y,W=1/0,V;$=U;do{if(Z>=$.x&&$.x>=q&&Z!==$.x&&x7(N<X?Z:K,N,q,X,N<X?K:Z,N,$.x,$.y)){if(V=Math.abs(N-$.y)/(Z-$.x),wQ($,J)&&(V<W||V===W&&($.x>U.x||$.x===U.x&&$X(U,$))))U=$,W=V}$=$.next}while($!==Y);return U}function $X(J,Q){return W9(J.prev,J,Q.prev)<0&&W9(Q.next,J,J.next)<0}function KX(J,Q,$,K){let U=J;do{if(U.z===0)U.z=OU(U.x,U.y,Q,$,K);U.prevZ=U.prev,U.nextZ=U.next,U=U.next}while(U!==J);U.prevZ.nextZ=null,U.prevZ=null,UX(U)}function UX(J){let Q,$,K,U,Z,N,Y,q,X=1;do{$=J,J=null,Z=null,N=0;while($){N++,K=$,Y=0;for(Q=0;Q<X;Q++)if(Y++,K=K.nextZ,!K)break;q=X;while(Y>0||q>0&&K){if(Y!==0&&(q===0||!K||$.z<=K.z))U=$,$=$.nextZ,Y--;else U=K,K=K.nextZ,q--;if(Z)Z.nextZ=U;else J=U;U.prevZ=Z,Z=U}$=K}Z.nextZ=null,X*=2}while(N>1);return J}function OU(J,Q,$,K,U){return J=(J-$)*U|0,Q=(Q-K)*U|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function ZX(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function x7(J,Q,$,K,U,Z,N,Y){return(U-N)*(Q-Y)>=(J-N)*(Z-Y)&&(J-N)*(K-Y)>=($-N)*(Q-Y)&&($-N)*(Z-Y)>=(U-N)*(K-Y)}function qX(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!YX(J,Q)&&(wQ(J,Q)&&wQ(Q,J)&&NX(J,Q)&&(W9(J.prev,J,Q.prev)||W9(J,Q.prev,Q))||EK(J,Q)&&W9(J.prev,J,J.next)>0&&W9(Q.prev,Q,Q.next)>0)}function W9(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function EK(J,Q){return J.x===Q.x&&J.y===Q.y}function Jq(J,Q,$,K){let U=y$(W9(J,Q,$)),Z=y$(W9(J,Q,K)),N=y$(W9($,K,J)),Y=y$(W9($,K,Q));if(U!==Z&&N!==Y)return!0;if(U===0&&S$(J,$,Q))return!0;if(Z===0&&S$(J,K,Q))return!0;if(N===0&&S$($,J,K))return!0;if(Y===0&&S$($,Q,K))return!0;return!1}function S$(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function y$(J){return J>0?1:J<0?-1:0}function YX(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&Jq($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function wQ(J,Q){return W9(J.prev,J,J.next)<0?W9(J,Q,J.next)>=0&&W9(J,J.prev,Q)>=0:W9(J,Q,J.prev)<0||W9(J,J.next,Q)<0}function NX(J,Q){let $=J,K=!1,U=(J.x+Q.x)/2,Z=(J.y+Q.y)/2;do{if($.y>Z!==$.next.y>Z&&$.next.y!==$.y&&U<($.next.x-$.x)*(Z-$.y)/($.next.y-$.y)+$.x)K=!K;$=$.next}while($!==J);return K}function Qq(J,Q){let $=new GU(J.i,J.x,J.y),K=new GU(Q.i,Q.x,Q.y),U=J.next,Z=Q.prev;return J.next=Q,Q.prev=J,$.next=U,U.prev=$,K.next=$,$.prev=K,Z.next=K,K.prev=Z,K}function g5(J,Q,$,K){let U=new GU(J,Q,$);if(!K)U.prev=U,U.next=U;else U.next=K.next,U.prev=K,K.next.prev=U,K.next=U;return U}function jQ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function GU(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function XX(J,Q,$,K){let U=0;for(let Z=Q,N=$-K;Z<$;Z+=K)U+=(J[N]-J[Z])*(J[Z+1]+J[N+1]),N=Z;return U}class GJ{static area(J){let Q=J.length,$=0;for(let K=Q-1,U=0;U<Q;K=U++)$+=J[K].x*J[U].y-J[U].x*J[K].y;return $*0.5}static isClockWise(J){return GJ.area(J)<0}static triangulateShape(J,Q){let $=[],K=[],U=[];h5(J),p5($,J);let Z=J.length;Q.forEach(h5);for(let Y=0;Y<Q.length;Y++)K.push(Z),Z+=Q[Y].length,p5($,Q[Y]);let N=sN.triangulate($,K);for(let Y=0;Y<N.length;Y+=3)U.push(N.slice(Y,Y+3));return U}}function h5(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function p5(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class p9 extends I9{constructor(J=new t8([new A0(0.5,0.5),new A0(-0.5,0.5),new A0(-0.5,-0.5),new A0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,K=[],U=[];for(let N=0,Y=J.length;N<Y;N++){let q=J[N];Z(q)}this.setAttribute("position",new P8(K,3)),this.setAttribute("uv",new P8(U,2)),this.computeVertexNormals();function Z(N){let Y=[],q=Q.curveSegments!==void 0?Q.curveSegments:12,X=Q.steps!==void 0?Q.steps:1,W=Q.depth!==void 0?Q.depth:1,V=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,E=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,F=Q.bevelSize!==void 0?Q.bevelSize:E-0.1,G=Q.bevelOffset!==void 0?Q.bevelOffset:0,D=Q.bevelSegments!==void 0?Q.bevelSegments:3,O=Q.extrudePath,H=Q.UVGenerator!==void 0?Q.UVGenerator:WX,I,R=!1,_,T,B,k;if(O)I=O.getSpacedPoints(X),R=!0,V=!1,_=O.computeFrenetFrames(X,!1),T=new f,B=new f,k=new f;if(!V)D=0,E=0,F=0,G=0;let C=N.extractPoints(q),z=C.shape,M=C.holes;if(!GJ.isClockWise(z)){z=z.reverse();for(let b=0,S=M.length;b<S;b++){let L=M[b];if(GJ.isClockWise(L))M[b]=L.reverse()}}let p=GJ.triangulateShape(z,M),h=z;for(let b=0,S=M.length;b<S;b++){let L=M[b];z=z.concat(L)}function d(b,S,L){if(!S)console.error("THREE.ExtrudeGeometry: vec does not exist");return b.clone().addScaledVector(S,L)}let l=z.length,s=p.length;function Q0(b,S,L){let m,c,e,a=b.x-S.x,E0=b.y-S.y,G0=L.x-b.x,Y0=L.y-b.y,j=a*a+E0*E0,A=a*Y0-E0*G0;if(Math.abs(A)>Number.EPSILON){let o=Math.sqrt(j),U0=Math.sqrt(G0*G0+Y0*Y0),W0=S.x-E0/o,X0=S.y+a/o,g0=L.x-Y0/U0,T0=L.y+G0/U0,j0=((g0-W0)*Y0-(T0-X0)*G0)/(a*Y0-E0*G0);m=W0+a*j0-b.x,c=X0+E0*j0-b.y;let Q8=m*m+c*c;if(Q8<=2)return new A0(m,c);else e=Math.sqrt(Q8/2)}else{let o=!1;if(a>Number.EPSILON){if(G0>Number.EPSILON)o=!0}else if(a<-Number.EPSILON){if(G0<-Number.EPSILON)o=!0}else if(Math.sign(E0)===Math.sign(Y0))o=!0;if(o)m=-E0,c=a,e=Math.sqrt(j);else m=a,c=E0,e=Math.sqrt(j/2)}return new A0(m/e,c/e)}let r=[];for(let b=0,S=h.length,L=S-1,m=b+1;b<S;b++,L++,m++){if(L===S)L=0;if(m===S)m=0;r[b]=Q0(h[b],h[L],h[m])}let F0=[],O0,R0=r.concat();for(let b=0,S=M.length;b<S;b++){let L=M[b];O0=[];for(let m=0,c=L.length,e=c-1,a=m+1;m<c;m++,e++,a++){if(e===c)e=0;if(a===c)a=0;O0[m]=Q0(L[m],L[e],L[a])}F0.push(O0),R0=R0.concat(O0)}for(let b=0;b<D;b++){let S=b/D,L=E*Math.cos(S*Math.PI/2),m=F*Math.sin(S*Math.PI/2)+G;for(let c=0,e=h.length;c<e;c++){let a=d(h[c],r[c],m);M0(a.x,a.y,-L)}for(let c=0,e=M.length;c<e;c++){let a=M[c];O0=F0[c];for(let E0=0,G0=a.length;E0<G0;E0++){let Y0=d(a[E0],O0[E0],m);M0(Y0.x,Y0.y,-L)}}}let P0=F+G;for(let b=0;b<l;b++){let S=V?d(z[b],R0[b],P0):z[b];if(!R)M0(S.x,S.y,0);else B.copy(_.normals[0]).multiplyScalar(S.x),T.copy(_.binormals[0]).multiplyScalar(S.y),k.copy(I[0]).add(B).add(T),M0(k.x,k.y,k.z)}for(let b=1;b<=X;b++)for(let S=0;S<l;S++){let L=V?d(z[S],R0[S],P0):z[S];if(!R)M0(L.x,L.y,W/X*b);else B.copy(_.normals[b]).multiplyScalar(L.x),T.copy(_.binormals[b]).multiplyScalar(L.y),k.copy(I[b]).add(B).add(T),M0(k.x,k.y,k.z)}for(let b=D-1;b>=0;b--){let S=b/D,L=E*Math.cos(S*Math.PI/2),m=F*Math.sin(S*Math.PI/2)+G;for(let c=0,e=h.length;c<e;c++){let a=d(h[c],r[c],m);M0(a.x,a.y,W+L)}for(let c=0,e=M.length;c<e;c++){let a=M[c];O0=F0[c];for(let E0=0,G0=a.length;E0<G0;E0++){let Y0=d(a[E0],O0[E0],m);if(!R)M0(Y0.x,Y0.y,W+L);else M0(Y0.x,Y0.y+I[X-1].y,I[X-1].x+L)}}}K0(),N0();function K0(){let b=K.length/3;if(V){let S=0,L=l*S;for(let m=0;m<s;m++){let c=p[m];V0(c[2]+L,c[1]+L,c[0]+L)}S=X+D*2,L=l*S;for(let m=0;m<s;m++){let c=p[m];V0(c[0]+L,c[1]+L,c[2]+L)}}else{for(let S=0;S<s;S++){let L=p[S];V0(L[2],L[1],L[0])}for(let S=0;S<s;S++){let L=p[S];V0(L[0]+l*X,L[1]+l*X,L[2]+l*X)}}$.addGroup(b,K.length/3-b,0)}function N0(){let b=K.length/3,S=0;C0(h,S),S+=h.length;for(let L=0,m=M.length;L<m;L++){let c=M[L];C0(c,S),S+=c.length}$.addGroup(b,K.length/3-b,1)}function C0(b,S){let L=b.length;while(--L>=0){let m=L,c=L-1;if(c<0)c=b.length-1;for(let e=0,a=X+D*2;e<a;e++){let E0=l*e,G0=l*(e+1),Y0=S+m+E0,j=S+c+E0,A=S+c+G0,o=S+m+G0;z0(Y0,j,A,o)}}}function M0(b,S,L){Y.push(b),Y.push(S),Y.push(L)}function V0(b,S,L){y0(b),y0(S),y0(L);let m=K.length/3,c=H.generateTopUV($,K,m-3,m-2,m-1);g(c[0]),g(c[1]),g(c[2])}function z0(b,S,L,m){y0(b),y0(S),y0(m),y0(S),y0(L),y0(m);let c=K.length/3,e=H.generateSideWallUV($,K,c-6,c-3,c-2,c-1);g(e[0]),g(e[1]),g(e[3]),g(e[1]),g(e[2]),g(e[3])}function y0(b){K.push(Y[b*3+0]),K.push(Y[b*3+1]),K.push(Y[b*3+2])}function g(b){U.push(b.x),U.push(b.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return EX(Q,$,J)}static fromJSON(J,Q){let $=[];for(let U=0,Z=J.shapes.length;U<Z;U++){let N=Q[J.shapes[U]];$.push(N)}let K=J.options.extrudePath;if(K!==void 0)J.options.extrudePath=new f$[K.type]().fromJSON(K);return new p9($,J.options)}}var WX={generateTopUV:function(J,Q,$,K,U){let Z=Q[$*3],N=Q[$*3+1],Y=Q[K*3],q=Q[K*3+1],X=Q[U*3],W=Q[U*3+1];return[new A0(Z,N),new A0(Y,q),new A0(X,W)]},generateSideWallUV:function(J,Q,$,K,U,Z){let N=Q[$*3],Y=Q[$*3+1],q=Q[$*3+2],X=Q[K*3],W=Q[K*3+1],V=Q[K*3+2],E=Q[U*3],F=Q[U*3+1],G=Q[U*3+2],D=Q[Z*3],O=Q[Z*3+1],H=Q[Z*3+2];if(Math.abs(Y-W)<Math.abs(N-X))return[new A0(N,1-q),new A0(X,1-V),new A0(E,1-G),new A0(D,1-H)];else return[new A0(Y,1-q),new A0(W,1-V),new A0(F,1-G),new A0(O,1-H)]}};function EX(J,Q,$){if($.shapes=[],Array.isArray(J))for(let K=0,U=J.length;K<U;K++){let Z=J[K];$.shapes.push(Z.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class A8 extends I9{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let U=J/2,Z=Q/2,N=Math.floor($),Y=Math.floor(K),q=N+1,X=Y+1,W=J/N,V=Q/Y,E=[],F=[],G=[],D=[];for(let O=0;O<X;O++){let H=O*V-Z;for(let I=0;I<q;I++){let R=I*W-U;F.push(R,-H,0),G.push(0,0,1),D.push(I/N),D.push(1-O/Y)}}for(let O=0;O<Y;O++)for(let H=0;H<N;H++){let I=H+q*O,R=H+q*(O+1),_=H+1+q*(O+1),T=H+1+q*O;E.push(I,R,T),E.push(R,_,T)}this.setIndex(E),this.setAttribute("position",new P8(F,3)),this.setAttribute("normal",new P8(G,3)),this.setAttribute("uv",new P8(D,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new A8(J.width,J.height,J.widthSegments,J.heightSegments)}}class lQ extends I9{constructor(J=0.5,Q=1,$=32,K=1,U=0,Z=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:K,thetaStart:U,thetaLength:Z},$=Math.max(3,$),K=Math.max(1,K);let N=[],Y=[],q=[],X=[],W=J,V=(Q-J)/K,E=new f,F=new A0;for(let G=0;G<=K;G++){for(let D=0;D<=$;D++){let O=U+D/$*Z;E.x=W*Math.cos(O),E.y=W*Math.sin(O),Y.push(E.x,E.y,E.z),q.push(0,0,1),F.x=(E.x/Q+1)/2,F.y=(E.y/Q+1)/2,X.push(F.x,F.y)}W+=V}for(let G=0;G<K;G++){let D=G*($+1);for(let O=0;O<$;O++){let H=O+D,I=H,R=H+$+1,_=H+$+2,T=H+1;N.push(I,R,T),N.push(R,_,T)}}this.setIndex(N),this.setAttribute("position",new P8(Y,3)),this.setAttribute("normal",new P8(q,3)),this.setAttribute("uv",new P8(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new lQ(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class o9 extends I9{constructor(J=new t8([new A0(0,0.5),new A0(-0.5,-0.5),new A0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],K=[],U=[],Z=[],N=0,Y=0;if(Array.isArray(J)===!1)q(J);else for(let X=0;X<J.length;X++)q(J[X]),this.addGroup(N,Y,X),N+=Y,Y=0;this.setIndex($),this.setAttribute("position",new P8(K,3)),this.setAttribute("normal",new P8(U,3)),this.setAttribute("uv",new P8(Z,2));function q(X){let W=K.length/3,V=X.extractPoints(Q),E=V.shape,F=V.holes;if(GJ.isClockWise(E)===!1)E=E.reverse();for(let D=0,O=F.length;D<O;D++){let H=F[D];if(GJ.isClockWise(H)===!0)F[D]=H.reverse()}let G=GJ.triangulateShape(E,F);for(let D=0,O=F.length;D<O;D++){let H=F[D];E=E.concat(H)}for(let D=0,O=E.length;D<O;D++){let H=E[D];K.push(H.x,H.y,0),U.push(0,0,1),Z.push(H.x,H.y)}for(let D=0,O=G.length;D<O;D++){let H=G[D],I=H[0]+W,R=H[1]+W,_=H[2]+W;$.push(I,R,_),Y+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return FX(Q,J)}static fromJSON(J,Q){let $=[];for(let K=0,U=J.shapes.length;K<U;K++){let Z=Q[J.shapes[K]];$.push(Z)}return new o9($,J.curveSegments)}}function FX(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,K=J.length;$<K;$++){let U=J[$];Q.shapes.push(U.uuid)}else Q.shapes.push(J.uuid);return Q}class r7 extends I9{constructor(J=1,Q=32,$=16,K=0,U=Math.PI*2,Z=0,N=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:U,thetaStart:Z,thetaLength:N},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(Z+N,Math.PI),q=0,X=[],W=new f,V=new f,E=[],F=[],G=[],D=[];for(let O=0;O<=$;O++){let H=[],I=O/$,R=0;if(O===0&&Z===0)R=0.5/Q;else if(O===$&&Y===Math.PI)R=-0.5/Q;for(let _=0;_<=Q;_++){let T=_/Q;W.x=-J*Math.cos(K+T*U)*Math.sin(Z+I*N),W.y=J*Math.cos(Z+I*N),W.z=J*Math.sin(K+T*U)*Math.sin(Z+I*N),F.push(W.x,W.y,W.z),V.copy(W).normalize(),G.push(V.x,V.y,V.z),D.push(T+R,1-I),H.push(q++)}X.push(H)}for(let O=0;O<$;O++)for(let H=0;H<Q;H++){let I=X[O][H+1],R=X[O][H],_=X[O+1][H],T=X[O+1][H+1];if(O!==0||Z>0)E.push(I,R,T);if(O!==$-1||Y<Math.PI)E.push(R,_,T)}this.setIndex(E),this.setAttribute("position",new P8(F,3)),this.setAttribute("normal",new P8(G,3)),this.setAttribute("uv",new P8(D,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class C6 extends I9{constructor(J=1,Q=0.4,$=12,K=48,U=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:U},$=Math.floor($),K=Math.floor(K);let Z=[],N=[],Y=[],q=[],X=new f,W=new f,V=new f;for(let E=0;E<=$;E++)for(let F=0;F<=K;F++){let G=F/K*U,D=E/$*Math.PI*2;W.x=(J+Q*Math.cos(D))*Math.cos(G),W.y=(J+Q*Math.cos(D))*Math.sin(G),W.z=Q*Math.sin(D),N.push(W.x,W.y,W.z),X.x=J*Math.cos(G),X.y=J*Math.sin(G),V.subVectors(W,X).normalize(),Y.push(V.x,V.y,V.z),q.push(F/K),q.push(E/$)}for(let E=1;E<=$;E++)for(let F=1;F<=K;F++){let G=(K+1)*E+F-1,D=(K+1)*(E-1)+F-1,O=(K+1)*(E-1)+F,H=(K+1)*E+F;Z.push(G,D,H),Z.push(D,O,H)}this.setIndex(Z),this.setAttribute("position",new P8(N,3)),this.setAttribute("normal",new P8(Y,3)),this.setAttribute("uv",new P8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new C6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class a7 extends I9{constructor(J=new XK(new f(-1,-1,0),new f(-1,1,0),new f(1,1,0)),Q=64,$=1,K=8,U=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:K,closed:U};let Z=J.computeFrenetFrames(Q,U);this.tangents=Z.tangents,this.normals=Z.normals,this.binormals=Z.binormals;let N=new f,Y=new f,q=new A0,X=new f,W=[],V=[],E=[],F=[];G(),this.setIndex(F),this.setAttribute("position",new P8(W,3)),this.setAttribute("normal",new P8(V,3)),this.setAttribute("uv",new P8(E,2));function G(){for(let I=0;I<Q;I++)D(I);D(U===!1?Q:0),H(),O()}function D(I){X=J.getPointAt(I/Q,X);let R=Z.normals[I],_=Z.binormals[I];for(let T=0;T<=K;T++){let B=T/K*Math.PI*2,k=Math.sin(B),C=-Math.cos(B);Y.x=C*R.x+k*_.x,Y.y=C*R.y+k*_.y,Y.z=C*R.z+k*_.z,Y.normalize(),V.push(Y.x,Y.y,Y.z),N.x=X.x+$*Y.x,N.y=X.y+$*Y.y,N.z=X.z+$*Y.z,W.push(N.x,N.y,N.z)}}function O(){for(let I=1;I<=Q;I++)for(let R=1;R<=K;R++){let _=(K+1)*(I-1)+(R-1),T=(K+1)*I+(R-1),B=(K+1)*I+R,k=(K+1)*(I-1)+R;F.push(_,T,k),F.push(T,B,k)}}function H(){for(let I=0;I<=Q;I++)for(let R=0;R<=K;R++)q.x=I/Q,q.y=R/K,E.push(q.x,q.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new a7(new f$[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class u0 extends U7{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new N8(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N8(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new A0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new f6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class FK extends u0{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new A0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return O8(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new N8(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new N8(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new N8(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessRange=[...J.iridescenceThicknessRange],this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class MZ extends U7{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class _Z extends U7{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function v$(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function VX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class t7{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],U=Q[$-1];$:{J:{let Z;Q:{K:if(!(J<K)){for(let N=$+2;;){if(K===void 0){if(J<U)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===N)break;if(U=K,K=Q[++$],J<K)break J}Z=Q.length;break Q}if(!(J>=U)){let N=Q[1];if(J<N)$=2,U=N;for(let Y=$-2;;){if(U===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(K=U,U=Q[--$-1],J>=U)break J}Z=$,$=0;break Q}break $}while($<Z){let N=$+Z>>>1;if(J<Q[N])Z=N;else $=N+1}if(K=Q[$],U=Q[$-1],U===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,U,K)}return this.interpolate_($,U,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,U=J*K;for(let Z=0;Z!==K;++Z)Q[Z]=$[U+Z];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class LZ extends t7{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,U=J-2,Z=J+1,N=K[U],Y=K[Z];if(N===void 0)switch(this.getSettings_().endingStart){case 2401:U=J,N=2*Q-$;break;case 2402:U=K.length-2,N=Q+K[U]-K[U+1];break;default:U=J,N=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:Z=J,Y=2*$-Q;break;case 2402:Z=1,Y=$+K[1]-K[0];break;default:Z=J-1,Y=Q}let q=($-Q)*0.5,X=this.valueSize;this._weightPrev=q/(Q-N),this._weightNext=q/(Y-$),this._offsetPrev=U*X,this._offsetNext=Z*X}interpolate_(J,Q,$,K){let U=this.resultBuffer,Z=this.sampleValues,N=this.valueSize,Y=J*N,q=Y-N,X=this._offsetPrev,W=this._offsetNext,V=this._weightPrev,E=this._weightNext,F=($-Q)/(K-Q),G=F*F,D=G*F,O=-V*D+2*V*G-V*F,H=(1+V)*D+(-1.5-2*V)*G+(-0.5+V)*F+1,I=(-1-E)*D+(1.5+E)*G+0.5*F,R=E*D-E*G;for(let _=0;_!==N;++_)U[_]=O*Z[X+_]+H*Z[q+_]+I*Z[Y+_]+R*Z[W+_];return U}}class kZ extends t7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let U=this.resultBuffer,Z=this.sampleValues,N=this.valueSize,Y=J*N,q=Y-N,X=($-Q)/(K-Q),W=1-X;for(let V=0;V!==N;++V)U[V]=Z[q+V]*W+Z[Y+V]*X;return U}}class IZ extends t7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class x6{constructor(J,Q,$,K){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=v$(Q,this.TimeBufferType),this.values=v$($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:v$(J.times,Array),values:v$(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new IZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new kZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new LZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,K=$.length,U=0,Z=K-1;while(U!==K&&$[U]<J)++U;while(Z!==-1&&$[Z]>Q)--Z;if(++Z,U!==0||Z!==K){if(U>=Z)Z=Math.max(Z,1),U=Z-1;let N=this.getValueSize();this.times=$.slice(U,Z),this.values=this.values.slice(U*N,Z*N)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,U=$.length;if(U===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Z=null;for(let N=0;N!==U;N++){let Y=$[N];if(typeof Y==="number"&&isNaN(Y)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,N,Y),J=!1;break}if(Z!==null&&Z>Y){console.error("THREE.KeyframeTrack: Out of order keys.",this,N,Y,Z),J=!1;break}Z=Y}if(K!==void 0){if(VX(K))for(let N=0,Y=K.length;N!==Y;++N){let q=K[N];if(isNaN(q)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,N,q),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,U=J.length-1,Z=1;for(let N=1;N<U;++N){let Y=!1,q=J[N],X=J[N+1];if(q!==X&&(N!==1||q!==J[0]))if(!K){let W=N*$,V=W-$,E=W+$;for(let F=0;F!==$;++F){let G=Q[W+F];if(G!==Q[V+F]||G!==Q[E+F]){Y=!0;break}}}else Y=!0;if(Y){if(N!==Z){J[Z]=J[N];let W=N*$,V=Z*$;for(let E=0;E!==$;++E)Q[V+E]=Q[W+E]}++Z}}if(U>0){J[Z]=J[U];for(let N=U*$,Y=Z*$,q=0;q!==$;++q)Q[Y+q]=Q[N+q];++Z}if(Z!==J.length)this.times=J.slice(0,Z),this.values=Q.slice(0,Z*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);return K.createInterpolant=this.createInterpolant,K}}x6.prototype.TimeBufferType=Float32Array;x6.prototype.ValueBufferType=Float32Array;x6.prototype.DefaultInterpolation=2301;class N7 extends x6{constructor(J,Q,$){super(J,Q,$)}}N7.prototype.ValueTypeName="bool";N7.prototype.ValueBufferType=Array;N7.prototype.DefaultInterpolation=2300;N7.prototype.InterpolantFactoryMethodLinear=void 0;N7.prototype.InterpolantFactoryMethodSmooth=void 0;class BZ extends x6{}BZ.prototype.ValueTypeName="color";class PZ extends x6{}PZ.prototype.ValueTypeName="number";class AZ extends t7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let U=this.resultBuffer,Z=this.sampleValues,N=this.valueSize,Y=($-Q)/(K-Q),q=J*N;for(let X=q+N;q!==X;q+=4)q6.slerpFlat(U,0,Z,q-N,Z,q,Y);return U}}class VK extends x6{InterpolantFactoryMethodLinear(J){return new AZ(this.times,this.values,this.getValueSize(),J)}}VK.prototype.ValueTypeName="quaternion";VK.prototype.InterpolantFactoryMethodSmooth=void 0;class X7 extends x6{constructor(J,Q,$){super(J,Q,$)}}X7.prototype.ValueTypeName="string";X7.prototype.ValueBufferType=Array;X7.prototype.DefaultInterpolation=2300;X7.prototype.InterpolantFactoryMethodLinear=void 0;X7.prototype.InterpolantFactoryMethodSmooth=void 0;class CZ extends x6{}CZ.prototype.ValueTypeName="vector";var HU={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};class TZ{constructor(J,Q,$){let K=this,U=!1,Z=0,N=0,Y=void 0,q=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(X){if(N++,U===!1){if(K.onStart!==void 0)K.onStart(X,Z,N)}U=!0},this.itemEnd=function(X){if(Z++,K.onProgress!==void 0)K.onProgress(X,Z,N);if(Z===N){if(U=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(X){if(K.onError!==void 0)K.onError(X)},this.resolveURL=function(X){if(Y)return Y(X);return X},this.setURLModifier=function(X){return Y=X,this},this.addHandler=function(X,W){return q.push(X,W),this},this.removeHandler=function(X){let W=q.indexOf(X);if(W!==-1)q.splice(W,2);return this},this.getHandler=function(X){for(let W=0,V=q.length;W<V;W+=2){let E=q[W],F=q[W+1];if(E.global)E.lastIndex=0;if(E.test(X))return F}return null}}}var $q=new TZ;class cQ{constructor(J){this.manager=J!==void 0?J:$q,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,U){$.load(J,K,Q,U)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}cQ.DEFAULT_MATERIAL_NAME="__DEFAULT";var FJ={};class Kq extends Error{constructor(J,Q){super(J);this.response=Q}}class wZ extends cQ{constructor(J){super(J)}load(J,Q,$,K){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let U=HU.get(J);if(U!==void 0)return this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(U);this.manager.itemEnd(J)},0),U;if(FJ[J]!==void 0){FJ[J].push({onLoad:Q,onProgress:$,onError:K});return}FJ[J]=[],FJ[J].push({onLoad:Q,onProgress:$,onError:K});let Z=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),N=this.mimeType,Y=this.responseType;fetch(Z).then((q)=>{if(q.status===200||q.status===0){if(q.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream==="undefined"||q.body===void 0||q.body.getReader===void 0)return q;let X=FJ[J],W=q.body.getReader(),V=q.headers.get("X-File-Size")||q.headers.get("Content-Length"),E=V?parseInt(V):0,F=E!==0,G=0,D=new ReadableStream({start(O){H();function H(){W.read().then(({done:I,value:R})=>{if(I)O.close();else{G+=R.byteLength;let _=new ProgressEvent("progress",{lengthComputable:F,loaded:G,total:E});for(let T=0,B=X.length;T<B;T++){let k=X[T];if(k.onProgress)k.onProgress(_)}O.enqueue(R),H()}},(I)=>{O.error(I)})}}});return new Response(D)}else throw new Kq(`fetch for "${q.url}" responded with ${q.status}: ${q.statusText}`,q)}).then((q)=>{switch(Y){case"arraybuffer":return q.arrayBuffer();case"blob":return q.blob();case"document":return q.text().then((X)=>{return new DOMParser().parseFromString(X,N)});case"json":return q.json();default:if(N===void 0)return q.text();else{let W=/charset="?([^;"\s]*)"?/i.exec(N),V=W&&W[1]?W[1].toLowerCase():void 0,E=new TextDecoder(V);return q.arrayBuffer().then((F)=>E.decode(F))}}}).then((q)=>{HU.add(J,q);let X=FJ[J];delete FJ[J];for(let W=0,V=X.length;W<V;W++){let E=X[W];if(E.onLoad)E.onLoad(q)}}).catch((q)=>{let X=FJ[J];if(X===void 0)throw this.manager.itemError(J),q;delete FJ[J];for(let W=0,V=X.length;W<V;W++){let E=X[W];if(E.onError)E.onError(q)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}}class OK extends cQ{constructor(J){super(J)}load(J,Q,$,K){let U=this,Z=new OZ,N=new wZ(this.manager);return N.setResponseType("arraybuffer"),N.setRequestHeader(this.requestHeader),N.setPath(this.path),N.setWithCredentials(U.withCredentials),N.load(J,function(Y){let q;try{q=U.parse(Y)}catch(X){if(K!==void 0)K(X);else{console.error(X);return}}if(q.image!==void 0)Z.image=q.image;else if(q.data!==void 0)Z.image.width=q.width,Z.image.height=q.height,Z.image.data=q.data;if(Z.wrapS=q.wrapS!==void 0?q.wrapS:1001,Z.wrapT=q.wrapT!==void 0?q.wrapT:1001,Z.magFilter=q.magFilter!==void 0?q.magFilter:1006,Z.minFilter=q.minFilter!==void 0?q.minFilter:1006,Z.anisotropy=q.anisotropy!==void 0?q.anisotropy:1,q.colorSpace!==void 0)Z.colorSpace=q.colorSpace;if(q.flipY!==void 0)Z.flipY=q.flipY;if(q.format!==void 0)Z.format=q.format;if(q.type!==void 0)Z.type=q.type;if(q.mipmaps!==void 0)Z.mipmaps=q.mipmaps,Z.minFilter=1008;if(q.mipmapCount===1)Z.minFilter=1006;if(q.generateMipmaps!==void 0)Z.generateMipmaps=q.generateMipmaps;if(Z.needsUpdate=!0,Q)Q(Z,q)},$,K),Z}}class e7 extends G9{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new N8(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class JQ extends e7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(G9.DEFAULT_UP),this.updateMatrix(),this.groundColor=new N8(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var FU=new f8,u5=new f,m5=new f;class GK{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new A0(512,512),this.map=null,this.mapPass=null,this.matrix=new f8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mQ,this._frameExtents=new A0(1,1),this._viewportCount=1,this._viewports=[new c8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;u5.setFromMatrixPosition(J.matrixWorld),Q.position.copy(u5),m5.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(m5),Q.updateMatrixWorld(),FU.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(FU),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(FU)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class Uq extends GK{constructor(){super(new v9(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=oJ*2*J.angle*this.focus,K=this.mapSize.width/this.mapSize.height,U=J.distance||Q.far;if($!==Q.fov||K!==Q.aspect||U!==Q.far)Q.fov=$,Q.aspect=K,Q.far=U,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class g6 extends e7{constructor(J,Q,$=0,K=Math.PI/3,U=0,Z=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(G9.DEFAULT_UP),this.updateMatrix(),this.target=new G9,this.distance=$,this.angle=K,this.penumbra=U,this.decay=Z,this.map=null,this.shadow=new Uq}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var d5=new f8,kQ=new f,VU=new f;class Zq extends GK{constructor(){super(new v9(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new A0(4,2),this._viewportCount=6,this._viewports=[new c8(2,1,1,1),new c8(0,1,1,1),new c8(3,1,1,1),new c8(1,1,1,1),new c8(3,0,1,1),new c8(1,0,1,1)],this._cubeDirections=[new f(1,0,0),new f(-1,0,0),new f(0,0,1),new f(0,0,-1),new f(0,1,0),new f(0,-1,0)],this._cubeUps=[new f(0,1,0),new f(0,1,0),new f(0,1,0),new f(0,1,0),new f(0,0,1),new f(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,K=this.matrix,U=J.distance||$.far;if(U!==$.far)$.far=U,$.updateProjectionMatrix();kQ.setFromMatrixPosition(J.matrixWorld),$.position.copy(kQ),VU.copy($.position),VU.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(VU),$.updateMatrixWorld(),K.makeTranslation(-kQ.x,-kQ.y,-kQ.z),d5.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(d5)}}class s6 extends e7{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new Zq}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class HK extends KK{constructor(J=-1,Q=1,$=1,K=-1,U=0.1,Z=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=U,this.far=Z,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,U,Z){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=U,this.view.height=Z,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,U=$-J,Z=$+J,N=K+Q,Y=K-Q;if(this.view!==null&&this.view.enabled){let q=(this.right-this.left)/this.view.fullWidth/this.zoom,X=(this.top-this.bottom)/this.view.fullHeight/this.zoom;U+=q*this.view.offsetX,Z=U+q*this.view.width,N-=X*this.view.offsetY,Y=N-X*this.view.height}this.projectionMatrix.makeOrthographic(U,Z,N,Y,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class qq extends GK{constructor(){super(new HK(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class bJ extends e7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(G9.DEFAULT_UP),this.updateMatrix(),this.target=new G9,this.shadow=new qq}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class jZ extends v9{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var SZ="\\[\\]\\.:\\/",OX=new RegExp("["+SZ+"]","g"),yZ="[^"+SZ+"]",GX="[^"+SZ.replace("\\.","")+"]",HX=/((?:WC+[\/:])*)/.source.replace("WC",yZ),DX=/(WCOD+)?/.source.replace("WCOD",GX),RX=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yZ),zX=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yZ),MX=new RegExp("^"+HX+DX+RX+zX+"$"),_X=["material","materials","bones","map"];class Yq{constructor(J,Q,$){let K=$||l8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,U=$.length;K!==U;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class l8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||l8.parseTrackName(Q),this.node=l8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new l8(J,Q,$);else return new l8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(OX,"")}static parseTrackName(J){let Q=MX.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let U=$.nodeName.substring(K+1);if(_X.indexOf(U)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=U}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(U){for(let Z=0;Z<U.length;Z++){let N=U[Z];if(N.name===Q||N.uuid===Q)return N;let Y=$(N.children);if(Y)return Y}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,U=Q.propertyIndex;if(!J)J=l8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let q=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let X=0;X<J.length;X++)if(J[X].name===q){q=X;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(q!==void 0){if(J[q]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[q]}}let Z=J[K];if(Z===void 0){let q=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+q+"."+K+" but it wasn't found.",J);return}let N=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)N=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)N=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(U!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[U]!==void 0)U=J.morphTargetDictionary[U]}Y=this.BindingType.ArrayElement,this.resolvedProperty=Z,this.propertyIndex=U}else if(Z.fromArray!==void 0&&Z.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=Z;else if(Array.isArray(Z))Y=this.BindingType.EntireArray,this.resolvedProperty=Z;else this.propertyName=K;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][N]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}l8.Composite=Yq;l8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};l8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};l8.prototype.GetterByBindingType=[l8.prototype._getValue_direct,l8.prototype._getValue_array,l8.prototype._getValue_arrayElement,l8.prototype._getValue_toArray];l8.prototype.SetterByBindingTypeAndVersioning=[[l8.prototype._setValue_direct,l8.prototype._setValue_direct_setNeedsUpdate,l8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[l8.prototype._setValue_array,l8.prototype._setValue_array_setNeedsUpdate,l8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[l8.prototype._setValue_arrayElement,l8.prototype._setValue_arrayElement_setNeedsUpdate,l8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[l8.prototype._setValue_fromArray,l8.prototype._setValue_fromArray_setNeedsUpdate,l8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $G=new Float32Array(1);var l5=new f8;class DK{constructor(J,Q,$=0,K=1/0){this.ray=new s7(J,Q),this.near=$,this.far=K,this.camera=null,this.layers=new pQ,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,(Q.near+Q.far)/(Q.near-Q.far)).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else console.error("THREE.Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return l5.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(l5),this}intersectObject(J,Q=!0,$=[]){return DU(J,this,$,Q),$.sort(c5),$}intersectObjects(J,Q=!0,$=[]){for(let K=0,U=J.length;K<U;K++)DU(J[K],this,$,Q);return $.sort(c5),$}}function c5(J,Q){return J.distance-Q.distance}function DU(J,Q,$,K){let U=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)U=!1}if(U===!0&&K===!0){let Z=J.children;for(let N=0,Y=Z.length;N<Y;N++)DU(Z[N],Q,$,!0)}}class nQ{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=O8(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(O8(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class RK extends DJ{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function vZ(J,Q,$,K){let U=LX(K);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/U.components*U.byteLength;case 1029:return J*Q/U.components*U.byteLength;case 1030:return J*Q*2/U.components*U.byteLength;case 1031:return J*Q*2/U.components*U.byteLength;case 1022:return J*Q*3/U.components*U.byteLength;case 1023:return J*Q*4/U.components*U.byteLength;case 1033:return J*Q*4/U.components*U.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function LX(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function jq(){let J=null,Q=!1,$=null,K=null;function U(Z,N){$(Z,N),K=J.requestAnimationFrame(U)}return{start:function(){if(Q===!0)return;if($===null)return;K=J.requestAnimationFrame(U),Q=!0},stop:function(){J.cancelAnimationFrame(K),Q=!1},setAnimationLoop:function(Z){$=Z},setContext:function(Z){J=Z}}}function TX(J){let Q=new WeakMap;function $(Y,q){let{array:X,usage:W}=Y,V=X.byteLength,E=J.createBuffer();J.bindBuffer(q,E),J.bufferData(q,X,W),Y.onUploadCallback();let F;if(X instanceof Float32Array)F=J.FLOAT;else if(X instanceof Uint16Array)if(Y.isFloat16BufferAttribute)F=J.HALF_FLOAT;else F=J.UNSIGNED_SHORT;else if(X instanceof Int16Array)F=J.SHORT;else if(X instanceof Uint32Array)F=J.UNSIGNED_INT;else if(X instanceof Int32Array)F=J.INT;else if(X instanceof Int8Array)F=J.BYTE;else if(X instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(X instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+X);return{buffer:E,type:F,bytesPerElement:X.BYTES_PER_ELEMENT,version:Y.version,size:V}}function K(Y,q,X){let{array:W,updateRanges:V}=q;if(J.bindBuffer(X,Y),V.length===0)J.bufferSubData(X,0,W);else{V.sort((F,G)=>F.start-G.start);let E=0;for(let F=1;F<V.length;F++){let G=V[E],D=V[F];if(D.start<=G.start+G.count+1)G.count=Math.max(G.count,D.start+D.count-G.start);else++E,V[E]=D}V.length=E+1;for(let F=0,G=V.length;F<G;F++){let D=V[F];J.bufferSubData(X,D.start*W.BYTES_PER_ELEMENT,W,D.start,D.count)}q.clearUpdateRanges()}q.onUploadCallback()}function U(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let q=Q.get(Y);if(q)J.deleteBuffer(q.buffer),Q.delete(Y)}function N(Y,q){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let W=Q.get(Y);if(!W||W.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let X=Q.get(Y);if(X===void 0)Q.set(Y,$(Y,q));else if(X.version<Y.version){if(X.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(X.buffer,Y,q),X.version=Y.version}}return{get:U,remove:Z,update:N}}var wX=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jX=`#ifdef USE_ALPHAHASH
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
#endif`,SX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bX=`#ifdef USE_AOMAP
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
#endif`,xX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gX=`#ifdef USE_BATCHING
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
#endif`,hX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dX=`#ifdef USE_IRIDESCENCE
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
#endif`,lX=`#ifdef USE_BUMPMAP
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
#endif`,cX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,aX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tX=`#if defined( USE_COLOR_ALPHA )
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
#endif`,eX=`#define PI 3.141592653589793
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
} // validated`,JW=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,QW=`vec3 transformedNormal = objectNormal;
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
#endif`,$W=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,KW=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,UW=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZW=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qW="gl_FragColor = linearToOutputTexel( gl_FragColor );",YW=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,NW=`#ifdef USE_ENVMAP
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
#endif`,XW=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,WW=`#ifdef USE_ENVMAP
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
#endif`,EW=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FW=`#ifdef USE_ENVMAP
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
#endif`,VW=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,OW=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,GW=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HW=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DW=`#ifdef USE_GRADIENTMAP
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
}`,RW=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zW=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,MW=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_W=`uniform bool receiveShadow;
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
#endif`,LW=`#ifdef USE_ENVMAP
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
#endif`,kW=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,IW=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,BW=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,PW=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AW=`PhysicalMaterial material;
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
#endif`,CW=`struct PhysicalMaterial {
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
}`,TW=`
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
#endif`,wW=`#if defined( RE_IndirectDiffuse )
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
#endif`,jW=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SW=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yW=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vW=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fW=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bW=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xW=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gW=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hW=`#if defined( USE_POINTS_UV )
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
#endif`,pW=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uW=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mW=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dW=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lW=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cW=`#ifdef USE_MORPHTARGETS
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
#endif`,nW=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sW=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iW=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oW=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rW=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aW=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tW=`#ifdef USE_NORMALMAP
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
#endif`,eW=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$E=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,UE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ZE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,NE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,EE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,OE=`float getShadowMask() {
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
}`,GE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HE=`#ifdef USE_SKINNING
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
#endif`,DE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RE=`#ifdef USE_SKINNING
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
#endif`,zE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ME=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_E=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kE=`#ifdef USE_TRANSMISSION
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
#endif`,IE=`#ifdef USE_TRANSMISSION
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
#endif`,BE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,TE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wE=`uniform sampler2D t2D;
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
}`,jE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fE=`#include <common>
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
}`,bE=`#if DEPTH_PACKING == 3200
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
}`,xE=`#define DISTANCE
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
}`,gE=`#define DISTANCE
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
}`,hE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uE=`uniform float scale;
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
}`,mE=`uniform vec3 diffuse;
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
}`,dE=`#include <common>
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
}`,lE=`uniform vec3 diffuse;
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
}`,cE=`#define LAMBERT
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
}`,nE=`#define LAMBERT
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
}`,sE=`#define MATCAP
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
}`,iE=`#define MATCAP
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
}`,oE=`#define NORMAL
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
}`,rE=`#define NORMAL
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
}`,aE=`#define PHONG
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
}`,tE=`#define PHONG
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
}`,eE=`#define STANDARD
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
}`,JF=`#define STANDARD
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
}`,QF=`#define TOON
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
}`,$F=`#define TOON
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
}`,KF=`uniform float size;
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
}`,UF=`uniform vec3 diffuse;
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
}`,ZF=`#include <common>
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
}`,qF=`uniform vec3 color;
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
}`,YF=`uniform float rotation;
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
}`,NF=`uniform vec3 diffuse;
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
}`,_8={alphahash_fragment:wX,alphahash_pars_fragment:jX,alphamap_fragment:SX,alphamap_pars_fragment:yX,alphatest_fragment:vX,alphatest_pars_fragment:fX,aomap_fragment:bX,aomap_pars_fragment:xX,batching_pars_vertex:gX,batching_vertex:hX,begin_vertex:pX,beginnormal_vertex:uX,bsdfs:mX,iridescence_fragment:dX,bumpmap_pars_fragment:lX,clipping_planes_fragment:cX,clipping_planes_pars_fragment:nX,clipping_planes_pars_vertex:sX,clipping_planes_vertex:iX,color_fragment:oX,color_pars_fragment:rX,color_pars_vertex:aX,color_vertex:tX,common:eX,cube_uv_reflection_fragment:JW,defaultnormal_vertex:QW,displacementmap_pars_vertex:$W,displacementmap_vertex:KW,emissivemap_fragment:UW,emissivemap_pars_fragment:ZW,colorspace_fragment:qW,colorspace_pars_fragment:YW,envmap_fragment:NW,envmap_common_pars_fragment:XW,envmap_pars_fragment:WW,envmap_pars_vertex:EW,envmap_physical_pars_fragment:LW,envmap_vertex:FW,fog_vertex:VW,fog_pars_vertex:OW,fog_fragment:GW,fog_pars_fragment:HW,gradientmap_pars_fragment:DW,lightmap_pars_fragment:RW,lights_lambert_fragment:zW,lights_lambert_pars_fragment:MW,lights_pars_begin:_W,lights_toon_fragment:kW,lights_toon_pars_fragment:IW,lights_phong_fragment:BW,lights_phong_pars_fragment:PW,lights_physical_fragment:AW,lights_physical_pars_fragment:CW,lights_fragment_begin:TW,lights_fragment_maps:wW,lights_fragment_end:jW,logdepthbuf_fragment:SW,logdepthbuf_pars_fragment:yW,logdepthbuf_pars_vertex:vW,logdepthbuf_vertex:fW,map_fragment:bW,map_pars_fragment:xW,map_particle_fragment:gW,map_particle_pars_fragment:hW,metalnessmap_fragment:pW,metalnessmap_pars_fragment:uW,morphinstance_vertex:mW,morphcolor_vertex:dW,morphnormal_vertex:lW,morphtarget_pars_vertex:cW,morphtarget_vertex:nW,normal_fragment_begin:sW,normal_fragment_maps:iW,normal_pars_fragment:oW,normal_pars_vertex:rW,normal_vertex:aW,normalmap_pars_fragment:tW,clearcoat_normal_fragment_begin:eW,clearcoat_normal_fragment_maps:JE,clearcoat_pars_fragment:QE,iridescence_pars_fragment:$E,opaque_fragment:KE,packing:UE,premultiplied_alpha_fragment:ZE,project_vertex:qE,dithering_fragment:YE,dithering_pars_fragment:NE,roughnessmap_fragment:XE,roughnessmap_pars_fragment:WE,shadowmap_pars_fragment:EE,shadowmap_pars_vertex:FE,shadowmap_vertex:VE,shadowmask_pars_fragment:OE,skinbase_vertex:GE,skinning_pars_vertex:HE,skinning_vertex:DE,skinnormal_vertex:RE,specularmap_fragment:zE,specularmap_pars_fragment:ME,tonemapping_fragment:_E,tonemapping_pars_fragment:LE,transmission_fragment:kE,transmission_pars_fragment:IE,uv_pars_fragment:BE,uv_pars_vertex:PE,uv_vertex:AE,worldpos_vertex:CE,background_vert:TE,background_frag:wE,backgroundCube_vert:jE,backgroundCube_frag:SE,cube_vert:yE,cube_frag:vE,depth_vert:fE,depth_frag:bE,distanceRGBA_vert:xE,distanceRGBA_frag:gE,equirect_vert:hE,equirect_frag:pE,linedashed_vert:uE,linedashed_frag:mE,meshbasic_vert:dE,meshbasic_frag:lE,meshlambert_vert:cE,meshlambert_frag:nE,meshmatcap_vert:sE,meshmatcap_frag:iE,meshnormal_vert:oE,meshnormal_frag:rE,meshphong_vert:aE,meshphong_frag:tE,meshphysical_vert:eE,meshphysical_frag:JF,meshtoon_vert:QF,meshtoon_frag:$F,points_vert:KF,points_frag:UF,shadow_vert:ZF,shadow_frag:qF,sprite_vert:YF,sprite_frag:NF},m0={common:{diffuse:{value:new N8(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new G8},alphaMap:{value:null},alphaMapTransform:{value:new G8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G8}},envmap:{envMap:{value:null},envMapRotation:{value:new G8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G8},normalScale:{value:new A0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new N8(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new N8(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G8},alphaTest:{value:0},uvTransform:{value:new G8}},sprite:{diffuse:{value:new N8(16777215)},opacity:{value:1},center:{value:new A0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G8},alphaMap:{value:null},alphaMapTransform:{value:new G8},alphaTest:{value:0}}},i6={basic:{uniforms:i9([m0.common,m0.specularmap,m0.envmap,m0.aomap,m0.lightmap,m0.fog]),vertexShader:_8.meshbasic_vert,fragmentShader:_8.meshbasic_frag},lambert:{uniforms:i9([m0.common,m0.specularmap,m0.envmap,m0.aomap,m0.lightmap,m0.emissivemap,m0.bumpmap,m0.normalmap,m0.displacementmap,m0.fog,m0.lights,{emissive:{value:new N8(0)}}]),vertexShader:_8.meshlambert_vert,fragmentShader:_8.meshlambert_frag},phong:{uniforms:i9([m0.common,m0.specularmap,m0.envmap,m0.aomap,m0.lightmap,m0.emissivemap,m0.bumpmap,m0.normalmap,m0.displacementmap,m0.fog,m0.lights,{emissive:{value:new N8(0)},specular:{value:new N8(1118481)},shininess:{value:30}}]),vertexShader:_8.meshphong_vert,fragmentShader:_8.meshphong_frag},standard:{uniforms:i9([m0.common,m0.envmap,m0.aomap,m0.lightmap,m0.emissivemap,m0.bumpmap,m0.normalmap,m0.displacementmap,m0.roughnessmap,m0.metalnessmap,m0.fog,m0.lights,{emissive:{value:new N8(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_8.meshphysical_vert,fragmentShader:_8.meshphysical_frag},toon:{uniforms:i9([m0.common,m0.aomap,m0.lightmap,m0.emissivemap,m0.bumpmap,m0.normalmap,m0.displacementmap,m0.gradientmap,m0.fog,m0.lights,{emissive:{value:new N8(0)}}]),vertexShader:_8.meshtoon_vert,fragmentShader:_8.meshtoon_frag},matcap:{uniforms:i9([m0.common,m0.bumpmap,m0.normalmap,m0.displacementmap,m0.fog,{matcap:{value:null}}]),vertexShader:_8.meshmatcap_vert,fragmentShader:_8.meshmatcap_frag},points:{uniforms:i9([m0.points,m0.fog]),vertexShader:_8.points_vert,fragmentShader:_8.points_frag},dashed:{uniforms:i9([m0.common,m0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_8.linedashed_vert,fragmentShader:_8.linedashed_frag},depth:{uniforms:i9([m0.common,m0.displacementmap]),vertexShader:_8.depth_vert,fragmentShader:_8.depth_frag},normal:{uniforms:i9([m0.common,m0.bumpmap,m0.normalmap,m0.displacementmap,{opacity:{value:1}}]),vertexShader:_8.meshnormal_vert,fragmentShader:_8.meshnormal_frag},sprite:{uniforms:i9([m0.sprite,m0.fog]),vertexShader:_8.sprite_vert,fragmentShader:_8.sprite_frag},background:{uniforms:{uvTransform:{value:new G8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_8.background_vert,fragmentShader:_8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G8}},vertexShader:_8.backgroundCube_vert,fragmentShader:_8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_8.cube_vert,fragmentShader:_8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_8.equirect_vert,fragmentShader:_8.equirect_frag},distanceRGBA:{uniforms:i9([m0.common,m0.displacementmap,{referencePosition:{value:new f},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:_8.distanceRGBA_vert,fragmentShader:_8.distanceRGBA_frag},shadow:{uniforms:i9([m0.lights,m0.fog,{color:{value:new N8(0)},opacity:{value:1}}]),vertexShader:_8.shadow_vert,fragmentShader:_8.shadow_frag}};i6.physical={uniforms:i9([i6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G8},clearcoatNormalScale:{value:new A0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G8},sheen:{value:0},sheenColor:{value:new N8(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G8},transmissionSamplerSize:{value:new A0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G8},attenuationDistance:{value:0},attenuationColor:{value:new N8(0)},specularColor:{value:new N8(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G8},anisotropyVector:{value:new A0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G8}}]),vertexShader:_8.meshphysical_vert,fragmentShader:_8.meshphysical_frag};var zK={r:0,b:0,g:0},W7=new f6,XF=new f8;function WF(J,Q,$,K,U,Z,N){let Y=new N8(0),q=Z===!0?0:1,X,W,V=null,E=0,F=null;function G(R){let _=R.isScene===!0?R.background:null;if(_&&_.isTexture)_=(R.backgroundBlurriness>0?$:Q).get(_);return _}function D(R){let _=!1,T=G(R);if(T===null)H(Y,q);else if(T&&T.isColor)H(T,1),_=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")K.buffers.color.setClear(0,0,0,1,N);else if(B==="alpha-blend")K.buffers.color.setClear(0,0,0,0,N);if(J.autoClear||_)K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function O(R,_){let T=G(_);if(T&&(T.isCubeTexture||T.mapping===vQ)){if(W===void 0)W=new w(new n(1,1,1),new c6({name:"BackgroundCubeMaterial",uniforms:Z7(i6.backgroundCube.uniforms),vertexShader:i6.backgroundCube.vertexShader,fragmentShader:i6.backgroundCube.fragmentShader,side:U6,depthTest:!1,depthWrite:!1,fog:!1})),W.geometry.deleteAttribute("normal"),W.geometry.deleteAttribute("uv"),W.onBeforeRender=function(B,k,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(W.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),U.update(W);if(W7.copy(_.backgroundRotation),W7.x*=-1,W7.y*=-1,W7.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1)W7.y*=-1,W7.z*=-1;if(W.material.uniforms.envMap.value=T,W.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,W.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,W.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,W.material.uniforms.backgroundRotation.value.setFromMatrix4(XF.makeRotationFromEuler(W7)),W.material.toneMapped=S8.getTransfer(T.colorSpace)!==Q9,V!==T||E!==T.version||F!==J.toneMapping)W.material.needsUpdate=!0,V=T,E=T.version,F=J.toneMapping;W.layers.enableAll(),R.unshift(W,W.geometry,W.material,0,0,null)}else if(T&&T.isTexture){if(X===void 0)X=new w(new A8(2,2),new c6({name:"BackgroundMaterial",uniforms:Z7(i6.background.uniforms),vertexShader:i6.background.vertexShader,fragmentShader:i6.background.fragmentShader,side:b6,depthTest:!1,depthWrite:!1,fog:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),U.update(X);if(X.material.uniforms.t2D.value=T,X.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,X.material.toneMapped=S8.getTransfer(T.colorSpace)!==Q9,T.matrixAutoUpdate===!0)T.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(T.matrix),V!==T||E!==T.version||F!==J.toneMapping)X.material.needsUpdate=!0,V=T,E=T.version,F=J.toneMapping;X.layers.enableAll(),R.unshift(X,X.geometry,X.material,0,0,null)}}function H(R,_){R.getRGB(zK,EZ(J)),K.buffers.color.setClear(zK.r,zK.g,zK.b,_,N)}function I(){if(W!==void 0)W.geometry.dispose(),W.material.dispose();if(X!==void 0)X.geometry.dispose(),X.material.dispose()}return{getClearColor:function(){return Y},setClearColor:function(R,_=1){Y.set(R),q=_,H(Y,q)},getClearAlpha:function(){return q},setClearAlpha:function(R){q=R,H(Y,q)},render:D,addToRenderList:O,dispose:I}}function EF(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},U=E(null),Z=U,N=!1;function Y(M,y,p,h,d){let l=!1,s=V(h,p,y);if(Z!==s)Z=s,X(Z.object);if(l=F(M,h,p,d),l)G(M,h,p,d);if(d!==null)Q.update(d,J.ELEMENT_ARRAY_BUFFER);if(l||N){if(N=!1,_(M,y,p,h),d!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(d).buffer)}}function q(){return J.createVertexArray()}function X(M){return J.bindVertexArray(M)}function W(M){return J.deleteVertexArray(M)}function V(M,y,p){let h=p.wireframe===!0,d=K[M.id];if(d===void 0)d={},K[M.id]=d;let l=d[y.id];if(l===void 0)l={},d[y.id]=l;let s=l[h];if(s===void 0)s=E(q()),l[h]=s;return s}function E(M){let y=[],p=[],h=[];for(let d=0;d<$;d++)y[d]=0,p[d]=0,h[d]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:p,attributeDivisors:h,object:M,attributes:{},index:null}}function F(M,y,p,h){let d=Z.attributes,l=y.attributes,s=0,Q0=p.getAttributes();for(let r in Q0)if(Q0[r].location>=0){let O0=d[r],R0=l[r];if(R0===void 0){if(r==="instanceMatrix"&&M.instanceMatrix)R0=M.instanceMatrix;if(r==="instanceColor"&&M.instanceColor)R0=M.instanceColor}if(O0===void 0)return!0;if(O0.attribute!==R0)return!0;if(R0&&O0.data!==R0.data)return!0;s++}if(Z.attributesNum!==s)return!0;if(Z.index!==h)return!0;return!1}function G(M,y,p,h){let d={},l=y.attributes,s=0,Q0=p.getAttributes();for(let r in Q0)if(Q0[r].location>=0){let O0=l[r];if(O0===void 0){if(r==="instanceMatrix"&&M.instanceMatrix)O0=M.instanceMatrix;if(r==="instanceColor"&&M.instanceColor)O0=M.instanceColor}let R0={};if(R0.attribute=O0,O0&&O0.data)R0.data=O0.data;d[r]=R0,s++}Z.attributes=d,Z.attributesNum=s,Z.index=h}function D(){let M=Z.newAttributes;for(let y=0,p=M.length;y<p;y++)M[y]=0}function O(M){H(M,0)}function H(M,y){let{newAttributes:p,enabledAttributes:h,attributeDivisors:d}=Z;if(p[M]=1,h[M]===0)J.enableVertexAttribArray(M),h[M]=1;if(d[M]!==y)J.vertexAttribDivisor(M,y),d[M]=y}function I(){let{newAttributes:M,enabledAttributes:y}=Z;for(let p=0,h=y.length;p<h;p++)if(y[p]!==M[p])J.disableVertexAttribArray(p),y[p]=0}function R(M,y,p,h,d,l,s){if(s===!0)J.vertexAttribIPointer(M,y,p,d,l);else J.vertexAttribPointer(M,y,p,h,d,l)}function _(M,y,p,h){D();let d=h.attributes,l=p.getAttributes(),s=y.defaultAttributeValues;for(let Q0 in l){let r=l[Q0];if(r.location>=0){let F0=d[Q0];if(F0===void 0){if(Q0==="instanceMatrix"&&M.instanceMatrix)F0=M.instanceMatrix;if(Q0==="instanceColor"&&M.instanceColor)F0=M.instanceColor}if(F0!==void 0){let{normalized:O0,itemSize:R0}=F0,P0=Q.get(F0);if(P0===void 0)continue;let{buffer:K0,type:N0,bytesPerElement:C0}=P0,M0=N0===J.INT||N0===J.UNSIGNED_INT||F0.gpuType===kU;if(F0.isInterleavedBufferAttribute){let V0=F0.data,z0=V0.stride,y0=F0.offset;if(V0.isInstancedInterleavedBuffer){for(let g=0;g<r.locationSize;g++)H(r.location+g,V0.meshPerAttribute);if(M.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=V0.meshPerAttribute*V0.count}else for(let g=0;g<r.locationSize;g++)O(r.location+g);J.bindBuffer(J.ARRAY_BUFFER,K0);for(let g=0;g<r.locationSize;g++)R(r.location+g,R0/r.locationSize,N0,O0,z0*C0,(y0+R0/r.locationSize*g)*C0,M0)}else{if(F0.isInstancedBufferAttribute){for(let V0=0;V0<r.locationSize;V0++)H(r.location+V0,F0.meshPerAttribute);if(M.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=F0.meshPerAttribute*F0.count}else for(let V0=0;V0<r.locationSize;V0++)O(r.location+V0);J.bindBuffer(J.ARRAY_BUFFER,K0);for(let V0=0;V0<r.locationSize;V0++)R(r.location+V0,R0/r.locationSize,N0,O0,R0*C0,R0/r.locationSize*V0*C0,M0)}}else if(s!==void 0){let O0=s[Q0];if(O0!==void 0)switch(O0.length){case 2:J.vertexAttrib2fv(r.location,O0);break;case 3:J.vertexAttrib3fv(r.location,O0);break;case 4:J.vertexAttrib4fv(r.location,O0);break;default:J.vertexAttrib1fv(r.location,O0)}}}}I()}function T(){C();for(let M in K){let y=K[M];for(let p in y){let h=y[p];for(let d in h)W(h[d].object),delete h[d];delete y[p]}delete K[M]}}function B(M){if(K[M.id]===void 0)return;let y=K[M.id];for(let p in y){let h=y[p];for(let d in h)W(h[d].object),delete h[d];delete y[p]}delete K[M.id]}function k(M){for(let y in K){let p=K[y];if(p[M.id]===void 0)continue;let h=p[M.id];for(let d in h)W(h[d].object),delete h[d];delete p[M.id]}}function C(){if(z(),N=!0,Z===U)return;Z=U,X(Z.object)}function z(){U.geometry=null,U.program=null,U.wireframe=!1}return{setup:Y,reset:C,resetDefaultState:z,dispose:T,releaseStatesOfGeometry:B,releaseStatesOfProgram:k,initAttributes:D,enableAttribute:O,disableUnusedAttributes:I}}function FF(J,Q,$){let K;function U(X){K=X}function Z(X,W){J.drawArrays(K,X,W),$.update(W,K,1)}function N(X,W,V){if(V===0)return;J.drawArraysInstanced(K,X,W,V),$.update(W,K,V)}function Y(X,W,V){if(V===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,X,0,W,0,V);let F=0;for(let G=0;G<V;G++)F+=W[G];$.update(F,K,1)}function q(X,W,V,E){if(V===0)return;let F=Q.get("WEBGL_multi_draw");if(F===null)for(let G=0;G<X.length;G++)N(X[G],W[G],E[G]);else{F.multiDrawArraysInstancedWEBGL(K,X,0,W,0,E,0,V);let G=0;for(let D=0;D<V;D++)G+=W[D]*E[D];$.update(G,K,1)}}this.setMode=U,this.render=Z,this.renderInstances=N,this.renderMultiDraw=Y,this.renderMultiDrawInstances=q}function VF(J,Q,$,K){let U;function Z(){if(U!==void 0)return U;if(Q.has("EXT_texture_filter_anisotropic")===!0){let k=Q.get("EXT_texture_filter_anisotropic");U=J.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else U=0;return U}function N(k){if(k!==l6&&K.convert(k)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(k){let C=k===d6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(k!==fJ&&K.convert(k)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==P6&&!C)return!1;return!0}function q(k){if(k==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";k="mediump"}if(k==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let X=$.precision!==void 0?$.precision:"highp",W=q(X);if(W!==X)console.warn("THREE.WebGLRenderer:",X,"not supported, using",W,"instead."),X=W;let V=$.logarithmicDepthBuffer===!0,E=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),G=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),H=J.getParameter(J.MAX_VERTEX_ATTRIBS),I=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),R=J.getParameter(J.MAX_VARYING_VECTORS),_=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),T=G>0,B=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Z,getMaxPrecision:q,textureFormatReadable:N,textureTypeReadable:Y,precision:X,logarithmicDepthBuffer:V,reverseDepthBuffer:E,maxTextures:F,maxVertexTextures:G,maxTextureSize:D,maxCubemapSize:O,maxAttributes:H,maxVertexUniforms:I,maxVaryings:R,maxFragmentUniforms:_,vertexTextures:T,maxSamples:B}}function OF(J){let Q=this,$=null,K=0,U=!1,Z=!1,N=new v6,Y=new G8,q={value:null,needsUpdate:!1};this.uniform=q,this.numPlanes=0,this.numIntersection=0,this.init=function(V,E){let F=V.length!==0||E||K!==0||U;return U=E,K=V.length,F},this.beginShadows=function(){Z=!0,W(null)},this.endShadows=function(){Z=!1},this.setGlobalState=function(V,E){$=W(V,E,0)},this.setState=function(V,E,F){let{clippingPlanes:G,clipIntersection:D,clipShadows:O}=V,H=J.get(V);if(!U||G===null||G.length===0||Z&&!O)if(Z)W(null);else X();else{let I=Z?0:K,R=I*4,_=H.clippingState||null;q.value=_,_=W(G,E,R,F);for(let T=0;T!==R;++T)_[T]=$[T];H.clippingState=_,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=I}};function X(){if(q.value!==$)q.value=$,q.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function W(V,E,F,G){let D=V!==null?V.length:0,O=null;if(D!==0){if(O=q.value,G!==!0||O===null){let H=F+D*4,I=E.matrixWorldInverse;if(Y.getNormalMatrix(I),O===null||O.length<H)O=new Float32Array(H);for(let R=0,_=F;R!==D;++R,_+=4)N.copy(V[R]).applyMatrix4(I,Y),N.normal.toArray(O,_),O[_+3]=N.constant}q.value=O,q.needsUpdate=!0}return Q.numPlanes=D,Q.numIntersection=0,O}}function GF(J){let Q=new WeakMap;function $(N,Y){if(Y===m7)N.mapping=u7;else if(Y===c$)N.mapping=aJ;return N}function K(N){if(N&&N.isTexture){let Y=N.mapping;if(Y===m7||Y===c$)if(Q.has(N)){let q=Q.get(N).texture;return $(q,N.mapping)}else{let q=N.image;if(q&&q.height>0){let X=new VZ(q.height);return X.fromEquirectangularTexture(J,N),Q.set(N,X),N.addEventListener("dispose",U),$(X.texture,N.mapping)}else return null}}return N}function U(N){let Y=N.target;Y.removeEventListener("dispose",U);let q=Q.get(Y);if(q!==void 0)Q.delete(Y),q.dispose()}function Z(){Q=new WeakMap}return{get:K,dispose:Z}}var $Q=4,Nq=[0.125,0.215,0.35,0.446,0.526,0.582],V7=20,fZ=new HK,Xq=new N8,bZ=null,xZ=0,gZ=0,hZ=!1,F7=(1+Math.sqrt(5))/2,QQ=1/F7,Wq=[new f(-F7,QQ,0),new f(F7,QQ,0),new f(-QQ,0,F7),new f(QQ,0,F7),new f(0,F7,-QQ),new f(0,F7,QQ),new f(-1,1,-1),new f(1,1,-1),new f(-1,1,1),new f(1,1,1)];class oQ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,K=100){bZ=this._renderer.getRenderTarget(),xZ=this._renderer.getActiveCubeFace(),gZ=this._renderer.getActiveMipmapLevel(),hZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let U=this._allocateTargets();if(U.depthBuffer=!0,this._sceneToCubeUV(J,$,K,U),Q>0)this._blur(U,0,0,Q);return this._applyPMREM(U),this._cleanup(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Vq(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Fq(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(bZ,xZ,gZ),this._renderer.xr.enabled=hZ,J.scissorTest=!1,MK(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===u7||J.mapping===aJ)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);bZ=this._renderer.getRenderTarget(),xZ=this._renderer.getActiveCubeFace(),gZ=this._renderer.getActiveMipmapLevel(),hZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:m6,minFilter:m6,generateMipmaps:!1,type:d6,format:l6,colorSpace:eJ,depthBuffer:!1},K=Eq(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Eq(J,Q,$);let{_lodMax:U}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=HF(U)),this._blurMaterial=DF(U,J,Q)}return K}_compileMaterial(J){let Q=new w(this._lodPlanes[0],J);this._renderer.compile(Q,fZ)}_sceneToCubeUV(J,Q,$,K){let N=new v9(90,1,Q,$),Y=[1,-1,1,1,1,1],q=[1,1,1,-1,-1,-1],X=this._renderer,W=X.autoClear,V=X.toneMapping;X.getClearColor(Xq),X.toneMapping=HJ,X.autoClear=!1;let E=new C9({name:"PMREM.Background",side:U6,depthWrite:!1,depthTest:!1}),F=new w(new n,E),G=!1,D=J.background;if(D){if(D.isColor)E.color.copy(D),J.background=null,G=!0}else E.color.copy(Xq),G=!0;for(let O=0;O<6;O++){let H=O%3;if(H===0)N.up.set(0,Y[O],0),N.lookAt(q[O],0,0);else if(H===1)N.up.set(0,0,Y[O]),N.lookAt(0,q[O],0);else N.up.set(0,Y[O],0),N.lookAt(0,0,q[O]);let I=this._cubeSize;if(MK(K,H*I,O>2?I:0,I,I),X.setRenderTarget(K),G)X.render(F,N);X.render(J,N)}F.geometry.dispose(),F.material.dispose(),X.toneMapping=V,X.autoClear=W,J.background=D}_textureToCubeUV(J,Q){let $=this._renderer,K=J.mapping===u7||J.mapping===aJ;if(K){if(this._cubemapMaterial===null)this._cubemapMaterial=Vq();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Fq();let U=K?this._cubemapMaterial:this._equirectMaterial,Z=new w(this._lodPlanes[0],U),N=U.uniforms;N.envMap.value=J;let Y=this._cubeSize;MK(Q,0,0,3*Y,2*Y),$.setRenderTarget(Q),$.render(Z,fZ)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let K=this._lodPlanes.length;for(let U=1;U<K;U++){let Z=Math.sqrt(this._sigmas[U]*this._sigmas[U]-this._sigmas[U-1]*this._sigmas[U-1]),N=Wq[(K-U-1)%Wq.length];this._blur(J,U-1,U,Z,N)}Q.autoClear=$}_blur(J,Q,$,K,U){let Z=this._pingPongRenderTarget;this._halfBlur(J,Z,Q,$,K,"latitudinal",U),this._halfBlur(Z,J,$,$,K,"longitudinal",U)}_halfBlur(J,Q,$,K,U,Z,N){let Y=this._renderer,q=this._blurMaterial;if(Z!=="latitudinal"&&Z!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let X=3,W=new w(this._lodPlanes[K],q),V=q.uniforms,E=this._sizeLods[$]-1,F=isFinite(U)?Math.PI/(2*E):2*Math.PI/(2*V7-1),G=U/F,D=isFinite(U)?1+Math.floor(X*G):V7;if(D>V7)console.warn(`sigmaRadians, ${U}, is too large and will clip, as it requested ${D} samples when the maximum is set to ${V7}`);let O=[],H=0;for(let B=0;B<V7;++B){let k=B/G,C=Math.exp(-k*k/2);if(O.push(C),B===0)H+=C;else if(B<D)H+=2*C}for(let B=0;B<O.length;B++)O[B]=O[B]/H;if(V.envMap.value=J.texture,V.samples.value=D,V.weights.value=O,V.latitudinal.value=Z==="latitudinal",N)V.poleAxis.value=N;let{_lodMax:I}=this;V.dTheta.value=F,V.mipInt.value=I-$;let R=this._sizeLods[K],_=3*R*(K>I-$Q?K-I+$Q:0),T=4*(this._cubeSize-R);MK(Q,_,T,3*R,2*R),Y.setRenderTarget(Q),Y.render(W,fZ)}}function HF(J){let Q=[],$=[],K=[],U=J,Z=J-$Q+1+Nq.length;for(let N=0;N<Z;N++){let Y=Math.pow(2,U);$.push(Y);let q=1/Y;if(N>J-$Q)q=Nq[N-J+$Q-1];else if(N===0)q=0;K.push(q);let X=1/(Y-2),W=-X,V=1+X,E=[W,W,V,W,V,V,W,W,V,V,W,V],F=6,G=6,D=3,O=2,H=1,I=new Float32Array(D*G*F),R=new Float32Array(O*G*F),_=new Float32Array(H*G*F);for(let B=0;B<F;B++){let k=B%3*2/3-1,C=B>2?0:-1,z=[k,C,0,k+0.6666666666666666,C,0,k+0.6666666666666666,C+1,0,k,C,0,k+0.6666666666666666,C+1,0,k,C+1,0];I.set(z,D*G*B),R.set(E,O*G*B);let M=[B,B,B,B,B,B];_.set(M,H*G*B)}let T=new I9;if(T.setAttribute("position",new s9(I,D)),T.setAttribute("uv",new s9(R,O)),T.setAttribute("faceIndex",new s9(_,H)),Q.push(T),U>$Q)U--}return{lodPlanes:Q,sizeLods:$,sigmas:K}}function Eq(J,Q,$){let K=new RJ(J,Q,$);return K.texture.mapping=vQ,K.texture.name="PMREM.cubeUv",K.scissorTest=!0,K}function MK(J,Q,$,K,U){J.viewport.set(Q,$,K,U),J.scissor.set(Q,$,K,U)}function DF(J,Q,$){let K=new Float32Array(V7),U=new f(0,1,0);return new c6({name:"SphericalGaussianBlur",defines:{n:V7,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:K},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:U}},vertexShader:mZ(),fragmentShader:`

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
		`,blending:B6,depthTest:!1,depthWrite:!1})}function Fq(){return new c6({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mZ(),fragmentShader:`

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
		`,blending:B6,depthTest:!1,depthWrite:!1})}function Vq(){return new c6({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:B6,depthTest:!1,depthWrite:!1})}function mZ(){return`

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
	`}function RF(J){let Q=new WeakMap,$=null;function K(Y){if(Y&&Y.isTexture){let q=Y.mapping,X=q===m7||q===c$,W=q===u7||q===aJ;if(X||W){let V=Q.get(Y),E=V!==void 0?V.texture.pmremVersion:0;if(Y.isRenderTargetTexture&&Y.pmremVersion!==E){if($===null)$=new oQ(J);return V=X?$.fromEquirectangular(Y,V):$.fromCubemap(Y,V),V.texture.pmremVersion=Y.pmremVersion,Q.set(Y,V),V.texture}else if(V!==void 0)return V.texture;else{let F=Y.image;if(X&&F&&F.height>0||W&&F&&U(F)){if($===null)$=new oQ(J);return V=X?$.fromEquirectangular(Y):$.fromCubemap(Y),V.texture.pmremVersion=Y.pmremVersion,Q.set(Y,V),Y.addEventListener("dispose",Z),V.texture}else return null}}}return Y}function U(Y){let q=0,X=6;for(let W=0;W<X;W++)if(Y[W]!==void 0)q++;return q===X}function Z(Y){let q=Y.target;q.removeEventListener("dispose",Z);let X=Q.get(q);if(X!==void 0)Q.delete(q),X.dispose()}function N(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:K,dispose:N}}function zF(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let U;switch(K){case"WEBGL_depth_texture":U=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":U=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":U=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":U=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:U=J.getExtension(K)}return Q[K]=U,U}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let U=$(K);if(U===null)$7("THREE.WebGLRenderer: "+K+" extension not supported.");return U}}}function MF(J,Q,$,K){let U={},Z=new WeakMap;function N(V){let E=V.target;if(E.index!==null)Q.remove(E.index);for(let G in E.attributes)Q.remove(E.attributes[G]);E.removeEventListener("dispose",N),delete U[E.id];let F=Z.get(E);if(F)Q.remove(F),Z.delete(E);if(K.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;$.memory.geometries--}function Y(V,E){if(U[E.id]===!0)return E;return E.addEventListener("dispose",N),U[E.id]=!0,$.memory.geometries++,E}function q(V){let E=V.attributes;for(let F in E)Q.update(E[F],J.ARRAY_BUFFER)}function X(V){let E=[],F=V.index,G=V.attributes.position,D=0;if(F!==null){let I=F.array;D=F.version;for(let R=0,_=I.length;R<_;R+=3){let T=I[R+0],B=I[R+1],k=I[R+2];E.push(T,B,B,k,k,T)}}else if(G!==void 0){let I=G.array;D=G.version;for(let R=0,_=I.length/3-1;R<_;R+=3){let T=R+0,B=R+1,k=R+2;E.push(T,B,B,k,k,T)}}else return;let O=new((YZ(E))?$K:QK)(E,1);O.version=D;let H=Z.get(V);if(H)Q.remove(H);Z.set(V,O)}function W(V){let E=Z.get(V);if(E){let F=V.index;if(F!==null){if(E.version<F.version)X(V)}}else X(V);return Z.get(V)}return{get:Y,update:q,getWireframeAttribute:W}}function _F(J,Q,$){let K;function U(E){K=E}let Z,N;function Y(E){Z=E.type,N=E.bytesPerElement}function q(E,F){J.drawElements(K,F,Z,E*N),$.update(F,K,1)}function X(E,F,G){if(G===0)return;J.drawElementsInstanced(K,F,Z,E*N,G),$.update(F,K,G)}function W(E,F,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,F,0,Z,E,0,G);let O=0;for(let H=0;H<G;H++)O+=F[H];$.update(O,K,1)}function V(E,F,G,D){if(G===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let H=0;H<E.length;H++)X(E[H]/N,F[H],D[H]);else{O.multiDrawElementsInstancedWEBGL(K,F,0,Z,E,0,D,0,G);let H=0;for(let I=0;I<G;I++)H+=F[I]*D[I];$.update(H,K,1)}}this.setMode=U,this.setIndex=Y,this.render=q,this.renderInstances=X,this.renderMultiDraw=W,this.renderMultiDrawInstances=V}function LF(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(Z,N,Y){switch($.calls++,N){case J.TRIANGLES:$.triangles+=Y*(Z/3);break;case J.LINES:$.lines+=Y*(Z/2);break;case J.LINE_STRIP:$.lines+=Y*(Z-1);break;case J.LINE_LOOP:$.lines+=Y*Z;break;case J.POINTS:$.points+=Y*Z;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",N);break}}function U(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:U,update:K}}function kF(J,Q,$){let K=new WeakMap,U=new c8;function Z(N,Y,q){let X=N.morphTargetInfluences,W=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,V=W!==void 0?W.length:0,E=K.get(Y);if(E===void 0||E.count!==V){let z=function(){k.dispose(),K.delete(Y),Y.removeEventListener("dispose",z)};if(E!==void 0)E.texture.dispose();let F=Y.morphAttributes.position!==void 0,G=Y.morphAttributes.normal!==void 0,D=Y.morphAttributes.color!==void 0,O=Y.morphAttributes.position||[],H=Y.morphAttributes.normal||[],I=Y.morphAttributes.color||[],R=0;if(F===!0)R=1;if(G===!0)R=2;if(D===!0)R=3;let _=Y.attributes.position.count*R,T=1;if(_>Q.maxTextureSize)T=Math.ceil(_/Q.maxTextureSize),_=Q.maxTextureSize;let B=new Float32Array(_*T*4*V),k=new JK(B,_,T,V);k.type=P6,k.needsUpdate=!0;let C=R*4;for(let M=0;M<V;M++){let y=O[M],p=H[M],h=I[M],d=_*T*4*M;for(let l=0;l<y.count;l++){let s=l*C;if(F===!0)U.fromBufferAttribute(y,l),B[d+s+0]=U.x,B[d+s+1]=U.y,B[d+s+2]=U.z,B[d+s+3]=0;if(G===!0)U.fromBufferAttribute(p,l),B[d+s+4]=U.x,B[d+s+5]=U.y,B[d+s+6]=U.z,B[d+s+7]=0;if(D===!0)U.fromBufferAttribute(h,l),B[d+s+8]=U.x,B[d+s+9]=U.y,B[d+s+10]=U.z,B[d+s+11]=h.itemSize===4?U.w:1}}E={count:V,texture:k,size:new A0(_,T)},K.set(Y,E),Y.addEventListener("dispose",z)}if(N.isInstancedMesh===!0&&N.morphTexture!==null)q.getUniforms().setValue(J,"morphTexture",N.morphTexture,$);else{let F=0;for(let D=0;D<X.length;D++)F+=X[D];let G=Y.morphTargetsRelative?1:1-F;q.getUniforms().setValue(J,"morphTargetBaseInfluence",G),q.getUniforms().setValue(J,"morphTargetInfluences",X)}q.getUniforms().setValue(J,"morphTargetsTexture",E.texture,$),q.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:Z}}function IF(J,Q,$,K){let U=new WeakMap;function Z(q){let X=K.render.frame,W=q.geometry,V=Q.get(q,W);if(U.get(V)!==X)Q.update(V),U.set(V,X);if(q.isInstancedMesh){if(q.hasEventListener("dispose",Y)===!1)q.addEventListener("dispose",Y);if(U.get(q)!==X){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);U.set(q,X)}}if(q.isSkinnedMesh){let E=q.skeleton;if(U.get(E)!==X)E.update(),U.set(E,X)}return V}function N(){U=new WeakMap}function Y(q){let X=q.target;if(X.removeEventListener("dispose",Y),$.remove(X.instanceMatrix),X.instanceColor!==null)$.remove(X.instanceColor)}return{update:Z,dispose:N}}var Sq=new h9,Oq=new ZK(1,1),yq=new JK,vq=new WZ,fq=new UK,Gq=[],Hq=[],Dq=new Float32Array(16),Rq=new Float32Array(9),zq=new Float32Array(4);function KQ(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let U=Q*$,Z=Gq[U];if(Z===void 0)Z=new Float32Array(U),Gq[U]=Z;if(Q!==0){K.toArray(Z,0);for(let N=1,Y=0;N!==Q;++N)Y+=$,J[N].toArray(Z,Y)}return Z}function T9(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function w9(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function kK(J,Q){let $=Hq[Q];if($===void 0)$=new Int32Array(Q),Hq[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function BF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function PF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(T9($,Q))return;J.uniform2fv(this.addr,Q),w9($,Q)}}function AF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(T9($,Q))return;J.uniform3fv(this.addr,Q),w9($,Q)}}function CF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(T9($,Q))return;J.uniform4fv(this.addr,Q),w9($,Q)}}function TF(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(T9($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),w9($,Q)}else{if(T9($,K))return;zq.set(K),J.uniformMatrix2fv(this.addr,!1,zq),w9($,K)}}function wF(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(T9($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),w9($,Q)}else{if(T9($,K))return;Rq.set(K),J.uniformMatrix3fv(this.addr,!1,Rq),w9($,K)}}function jF(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(T9($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),w9($,Q)}else{if(T9($,K))return;Dq.set(K),J.uniformMatrix4fv(this.addr,!1,Dq),w9($,K)}}function SF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function yF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(T9($,Q))return;J.uniform2iv(this.addr,Q),w9($,Q)}}function vF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(T9($,Q))return;J.uniform3iv(this.addr,Q),w9($,Q)}}function fF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(T9($,Q))return;J.uniform4iv(this.addr,Q),w9($,Q)}}function bF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function xF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(T9($,Q))return;J.uniform2uiv(this.addr,Q),w9($,Q)}}function gF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(T9($,Q))return;J.uniform3uiv(this.addr,Q),w9($,Q)}}function hF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(T9($,Q))return;J.uniform4uiv(this.addr,Q),w9($,Q)}}function pF(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;let Z;if(this.type===J.SAMPLER_2D_SHADOW)Oq.compareFunction=UZ,Z=Oq;else Z=Sq;$.setTexture2D(Q||Z,U)}function uF(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;$.setTexture3D(Q||vq,U)}function mF(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;$.setTextureCube(Q||fq,U)}function dF(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;$.setTexture2DArray(Q||yq,U)}function lF(J){switch(J){case 5126:return BF;case 35664:return PF;case 35665:return AF;case 35666:return CF;case 35674:return TF;case 35675:return wF;case 35676:return jF;case 5124:case 35670:return SF;case 35667:case 35671:return yF;case 35668:case 35672:return vF;case 35669:case 35673:return fF;case 5125:return bF;case 36294:return xF;case 36295:return gF;case 36296:return hF;case 35678:case 36198:case 36298:case 36306:case 35682:return pF;case 35679:case 36299:case 36307:return uF;case 35680:case 36300:case 36308:case 36293:return mF;case 36289:case 36303:case 36311:case 36292:return dF}}function cF(J,Q){J.uniform1fv(this.addr,Q)}function nF(J,Q){let $=KQ(Q,this.size,2);J.uniform2fv(this.addr,$)}function sF(J,Q){let $=KQ(Q,this.size,3);J.uniform3fv(this.addr,$)}function iF(J,Q){let $=KQ(Q,this.size,4);J.uniform4fv(this.addr,$)}function oF(J,Q){let $=KQ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function rF(J,Q){let $=KQ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function aF(J,Q){let $=KQ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function tF(J,Q){J.uniform1iv(this.addr,Q)}function eF(J,Q){J.uniform2iv(this.addr,Q)}function JV(J,Q){J.uniform3iv(this.addr,Q)}function QV(J,Q){J.uniform4iv(this.addr,Q)}function $V(J,Q){J.uniform1uiv(this.addr,Q)}function KV(J,Q){J.uniform2uiv(this.addr,Q)}function UV(J,Q){J.uniform3uiv(this.addr,Q)}function ZV(J,Q){J.uniform4uiv(this.addr,Q)}function qV(J,Q,$){let K=this.cache,U=Q.length,Z=kK($,U);if(!T9(K,Z))J.uniform1iv(this.addr,Z),w9(K,Z);for(let N=0;N!==U;++N)$.setTexture2D(Q[N]||Sq,Z[N])}function YV(J,Q,$){let K=this.cache,U=Q.length,Z=kK($,U);if(!T9(K,Z))J.uniform1iv(this.addr,Z),w9(K,Z);for(let N=0;N!==U;++N)$.setTexture3D(Q[N]||vq,Z[N])}function NV(J,Q,$){let K=this.cache,U=Q.length,Z=kK($,U);if(!T9(K,Z))J.uniform1iv(this.addr,Z),w9(K,Z);for(let N=0;N!==U;++N)$.setTextureCube(Q[N]||fq,Z[N])}function XV(J,Q,$){let K=this.cache,U=Q.length,Z=kK($,U);if(!T9(K,Z))J.uniform1iv(this.addr,Z),w9(K,Z);for(let N=0;N!==U;++N)$.setTexture2DArray(Q[N]||yq,Z[N])}function WV(J){switch(J){case 5126:return cF;case 35664:return nF;case 35665:return sF;case 35666:return iF;case 35674:return oF;case 35675:return rF;case 35676:return aF;case 5124:case 35670:return tF;case 35667:case 35671:return eF;case 35668:case 35672:return JV;case 35669:case 35673:return QV;case 5125:return $V;case 36294:return KV;case 36295:return UV;case 36296:return ZV;case 35678:case 36198:case 36298:case 36306:case 35682:return qV;case 35679:case 36299:case 36307:return YV;case 35680:case 36300:case 36308:case 36293:return NV;case 36289:case 36303:case 36311:case 36292:return XV}}class bq{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=lF(Q.type)}}class xq{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=WV(Q.type)}}class gq{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let U=0,Z=K.length;U!==Z;++U){let N=K[U];N.setValue(J,Q[N.id],$)}}}var pZ=/(\w+)(\])?(\[|\.)?/g;function Mq(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function EV(J,Q,$){let K=J.name,U=K.length;pZ.lastIndex=0;while(!0){let Z=pZ.exec(K),N=pZ.lastIndex,Y=Z[1],q=Z[2]==="]",X=Z[3];if(q)Y=Y|0;if(X===void 0||X==="["&&N+2===U){Mq($,X===void 0?new bq(Y,J,Q):new xq(Y,J,Q));break}else{let V=$.map[Y];if(V===void 0)V=new gq(Y),Mq($,V);$=V}}}class iQ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let U=J.getActiveUniform(Q,K),Z=J.getUniformLocation(Q,U.name);EV(U,Z,this)}}setValue(J,Q,$,K){let U=this.map[Q];if(U!==void 0)U.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let U=0,Z=Q.length;U!==Z;++U){let N=Q[U],Y=$[N.id];if(Y.needsUpdate!==!1)N.setValue(J,Y.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,U=J.length;K!==U;++K){let Z=J[K];if(Z.id in Q)$.push(Z)}return $}}function _q(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var FV=37297,VV=0;function OV(J,Q){let $=J.split(`
`),K=[],U=Math.max(Q-6,0),Z=Math.min(Q+6,$.length);for(let N=U;N<Z;N++){let Y=N+1;K.push(`${Y===Q?">":" "} ${Y}: ${$[N]}`)}return K.join(`
`)}var Lq=new G8;function GV(J){S8._getMatrix(Lq,S8.workingColorSpace,J);let Q=`mat3( ${Lq.elements.map(($)=>$.toFixed(4))} )`;switch(S8.getTransfer(J)){case QZ:return[Q,"LinearTransferOETF"];case Q9:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function kq(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),U=J.getShaderInfoLog(Q).trim();if(K&&U==="")return"";let Z=/ERROR: 0:(\d+)/.exec(U);if(Z){let N=parseInt(Z[1]);return $.toUpperCase()+`

`+U+`

`+OV(J.getShaderSource(Q),N)}else return U}function HV(J,Q){let $=GV(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function DV(J,Q){let $;switch(Q){case R1:$="Linear";break;case z1:$="Reinhard";break;case M1:$="Cineon";break;case l$:$="ACESFilmic";break;case L1:$="AgX";break;case k1:$="Neutral";break;case _1:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var _K=new f;function RV(){S8.getLuminanceCoefficients(_K);let J=_K.x.toFixed(4),Q=_K.y.toFixed(4),$=_K.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function zV(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sQ).join(`
`)}function MV(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function _V(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let U=0;U<K;U++){let Z=J.getActiveAttrib(Q,U),N=Z.name,Y=1;if(Z.type===J.FLOAT_MAT2)Y=2;if(Z.type===J.FLOAT_MAT3)Y=3;if(Z.type===J.FLOAT_MAT4)Y=4;$[N]={type:Z.type,location:J.getAttribLocation(Q,N),locationSize:Y}}return $}function sQ(J){return J!==""}function Iq(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function Bq(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var LV=/^[ \t]*#include +<([\w\d./]+)>/gm;function uZ(J){return J.replace(LV,IV)}var kV=new Map;function IV(J,Q){let $=_8[Q];if($===void 0){let K=kV.get(Q);if(K!==void 0)$=_8[K],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,K);else throw new Error("Can not resolve #include <"+Q+">")}return uZ($)}var BV=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pq(J){return J.replace(BV,PV)}function PV(J,Q,$,K){let U="";for(let Z=parseInt(Q);Z<parseInt($);Z++)U+=K.replace(/\[\s*i\s*\]/g,"[ "+Z+" ]").replace(/UNROLLED_LOOP_INDEX/g,Z);return U}function Aq(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function AV(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===zU)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===b$)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===u6)Q="SHADOWMAP_TYPE_VSM";return Q}function CV(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case u7:case aJ:Q="ENVMAP_TYPE_CUBE";break;case vQ:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function TV(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case aJ:Q="ENVMAP_MODE_REFRACTION";break}return Q}function wV(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case G1:Q="ENVMAP_BLENDING_MULTIPLY";break;case H1:Q="ENVMAP_BLENDING_MIX";break;case D1:Q="ENVMAP_BLENDING_ADD";break}return Q}function jV(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,K=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:K,maxMip:$}}function SV(J,Q,$,K){let U=J.getContext(),Z=$.defines,N=$.vertexShader,Y=$.fragmentShader,q=AV($),X=CV($),W=TV($),V=wV($),E=jV($),F=zV($),G=MV(Z),D=U.createProgram(),O,H,I=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G].filter(sQ).join(`
`),O.length>0)O+=`
`;if(H=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G].filter(sQ).join(`
`),H.length>0)H+=`
`}else O=[Aq($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+W:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+q:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(sQ).join(`
`),H=[Aq($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+X:"",$.envMap?"#define "+W:"",$.envMap?"#define "+V:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+q:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==HJ?"#define TONE_MAPPING":"",$.toneMapping!==HJ?_8.tonemapping_pars_fragment:"",$.toneMapping!==HJ?DV("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",_8.colorspace_pars_fragment,HV("linearToOutputTexel",$.outputColorSpace),RV(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(sQ).join(`
`);if(N=uZ(N),N=Iq(N,$),N=Bq(N,$),Y=uZ(Y),Y=Iq(Y,$),Y=Bq(Y,$),N=Pq(N),Y=Pq(Y),$.isRawShaderMaterial!==!0)I=`#version 300 es
`,O=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,H=["#define varying in",$.glslVersion===ZZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===ZZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+H;let R=I+O+N,_=I+H+Y,T=_q(U,U.VERTEX_SHADER,R),B=_q(U,U.FRAGMENT_SHADER,_);if(U.attachShader(D,T),U.attachShader(D,B),$.index0AttributeName!==void 0)U.bindAttribLocation(D,0,$.index0AttributeName);else if($.morphTargets===!0)U.bindAttribLocation(D,0,"position");U.linkProgram(D);function k(y){if(J.debug.checkShaderErrors){let p=U.getProgramInfoLog(D).trim(),h=U.getShaderInfoLog(T).trim(),d=U.getShaderInfoLog(B).trim(),l=!0,s=!0;if(U.getProgramParameter(D,U.LINK_STATUS)===!1)if(l=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(U,D,T,B);else{let Q0=kq(U,T,"vertex"),r=kq(U,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+U.getError()+" - VALIDATE_STATUS "+U.getProgramParameter(D,U.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+p+`
`+Q0+`
`+r)}else if(p!=="")console.warn("THREE.WebGLProgram: Program Info Log:",p);else if(h===""||d==="")s=!1;if(s)y.diagnostics={runnable:l,programLog:p,vertexShader:{log:h,prefix:O},fragmentShader:{log:d,prefix:H}}}U.deleteShader(T),U.deleteShader(B),C=new iQ(U,D),z=_V(U,D)}let C;this.getUniforms=function(){if(C===void 0)k(this);return C};let z;this.getAttributes=function(){if(z===void 0)k(this);return z};let M=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=U.getProgramParameter(D,FV);return M},this.destroy=function(){K.releaseStatesOfProgram(this),U.deleteProgram(D),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=VV++,this.cacheKey=Q,this.usedTimes=1,this.program=D,this.vertexShader=T,this.fragmentShader=B,this}var yV=0;class hq{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,K=this._getShaderStage(Q),U=this._getShaderStage($),Z=this._getShaderCacheForMaterial(J);if(Z.has(K)===!1)Z.add(K),K.usedTimes++;if(Z.has(U)===!1)Z.add(U),U.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new pq(J),Q.set(J,$);return $}}class pq{constructor(J){this.id=yV++,this.code=J,this.usedTimes=0}}function vV(J,Q,$,K,U,Z,N){let Y=new pQ,q=new hq,X=new Set,W=[],V=U.logarithmicDepthBuffer,E=U.vertexTextures,F=U.precision,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(z){if(X.add(z),z===0)return"uv";return`uv${z}`}function O(z,M,y,p,h){let d=p.fog,l=h.geometry,s=z.isMeshStandardMaterial?p.environment:null,Q0=(z.isMeshStandardMaterial?$:Q).get(z.envMap||s),r=!!Q0&&Q0.mapping===vQ?Q0.image.height:null,F0=G[z.type];if(z.precision!==null){if(F=U.getMaxPrecision(z.precision),F!==z.precision)console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",F,"instead.")}let O0=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,R0=O0!==void 0?O0.length:0,P0=0;if(l.morphAttributes.position!==void 0)P0=1;if(l.morphAttributes.normal!==void 0)P0=2;if(l.morphAttributes.color!==void 0)P0=3;let K0,N0,C0,M0;if(F0){let Y8=i6[F0];K0=Y8.vertexShader,N0=Y8.fragmentShader}else K0=z.vertexShader,N0=z.fragmentShader,q.update(z),C0=q.getVertexShaderID(z),M0=q.getFragmentShaderID(z);let V0=J.getRenderTarget(),z0=J.state.buffers.depth.getReversed(),y0=h.isInstancedMesh===!0,g=h.isBatchedMesh===!0,b=!!z.map,S=!!z.matcap,L=!!Q0,m=!!z.aoMap,c=!!z.lightMap,e=!!z.bumpMap,a=!!z.normalMap,E0=!!z.displacementMap,G0=!!z.emissiveMap,Y0=!!z.metalnessMap,j=!!z.roughnessMap,A=z.anisotropy>0,o=z.clearcoat>0,U0=z.dispersion>0,W0=z.iridescence>0,X0=z.sheen>0,g0=z.transmission>0,T0=A&&!!z.anisotropyMap,j0=o&&!!z.clearcoatMap,Q8=o&&!!z.clearcoatNormalMap,_0=o&&!!z.clearcoatRoughnessMap,S0=W0&&!!z.iridescenceMap,K8=W0&&!!z.iridescenceThicknessMap,J8=X0&&!!z.sheenColorMap,B0=X0&&!!z.sheenRoughnessMap,n0=!!z.specularMap,o0=!!z.specularColorMap,s0=!!z.specularIntensityMap,i=g0&&!!z.transmissionMap,L0=g0&&!!z.thicknessMap,H0=!!z.gradientMap,D0=!!z.alphaMap,f0=z.alphaTest>0,b0=!!z.alphaHash,t0=!!z.extensions,H8=HJ;if(z.toneMapped){if(V0===null||V0.isXRRenderTarget===!0)H8=J.toneMapping}let T8={shaderID:F0,shaderType:z.type,shaderName:z.name,vertexShader:K0,fragmentShader:N0,defines:z.defines,customVertexShaderID:C0,customFragmentShaderID:M0,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:F,batching:g,batchingColor:g&&h._colorsTexture!==null,instancing:y0,instancingColor:y0&&h.instanceColor!==null,instancingMorph:y0&&h.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:V0===null?J.outputColorSpace:V0.isXRRenderTarget===!0?V0.texture.colorSpace:eJ,alphaToCoverage:!!z.alphaToCoverage,map:b,matcap:S,envMap:L,envMapMode:L&&Q0.mapping,envMapCubeUVHeight:r,aoMap:m,lightMap:c,bumpMap:e,normalMap:a,displacementMap:E&&E0,emissiveMap:G0,normalMapObjectSpace:a&&z.normalMapType===g1,normalMapTangentSpace:a&&z.normalMapType===x1,metalnessMap:Y0,roughnessMap:j,anisotropy:A,anisotropyMap:T0,clearcoat:o,clearcoatMap:j0,clearcoatNormalMap:Q8,clearcoatRoughnessMap:_0,dispersion:U0,iridescence:W0,iridescenceMap:S0,iridescenceThicknessMap:K8,sheen:X0,sheenColorMap:J8,sheenRoughnessMap:B0,specularMap:n0,specularColorMap:o0,specularIntensityMap:s0,transmission:g0,transmissionMap:i,thicknessMap:L0,gradientMap:H0,opaque:z.transparent===!1&&z.blending===SQ&&z.alphaToCoverage===!1,alphaMap:D0,alphaTest:f0,alphaHash:b0,combine:z.combine,mapUv:b&&D(z.map.channel),aoMapUv:m&&D(z.aoMap.channel),lightMapUv:c&&D(z.lightMap.channel),bumpMapUv:e&&D(z.bumpMap.channel),normalMapUv:a&&D(z.normalMap.channel),displacementMapUv:E0&&D(z.displacementMap.channel),emissiveMapUv:G0&&D(z.emissiveMap.channel),metalnessMapUv:Y0&&D(z.metalnessMap.channel),roughnessMapUv:j&&D(z.roughnessMap.channel),anisotropyMapUv:T0&&D(z.anisotropyMap.channel),clearcoatMapUv:j0&&D(z.clearcoatMap.channel),clearcoatNormalMapUv:Q8&&D(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_0&&D(z.clearcoatRoughnessMap.channel),iridescenceMapUv:S0&&D(z.iridescenceMap.channel),iridescenceThicknessMapUv:K8&&D(z.iridescenceThicknessMap.channel),sheenColorMapUv:J8&&D(z.sheenColorMap.channel),sheenRoughnessMapUv:B0&&D(z.sheenRoughnessMap.channel),specularMapUv:n0&&D(z.specularMap.channel),specularColorMapUv:o0&&D(z.specularColorMap.channel),specularIntensityMapUv:s0&&D(z.specularIntensityMap.channel),transmissionMapUv:i&&D(z.transmissionMap.channel),thicknessMapUv:L0&&D(z.thicknessMap.channel),alphaMapUv:D0&&D(z.alphaMap.channel),vertexTangents:!!l.attributes.tangent&&(a||A),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!l.attributes.uv&&(b||D0),fog:!!d,useFog:z.fog===!0,fogExp2:!!d&&d.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:V,reverseDepthBuffer:z0,skinning:h.isSkinnedMesh===!0,morphTargets:l.morphAttributes.position!==void 0,morphNormals:l.morphAttributes.normal!==void 0,morphColors:l.morphAttributes.color!==void 0,morphTargetsCount:R0,morphTextureStride:P0,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:N.numPlanes,numClipIntersection:N.numIntersection,dithering:z.dithering,shadowMapEnabled:J.shadowMap.enabled&&y.length>0,shadowMapType:J.shadowMap.type,toneMapping:H8,decodeVideoTexture:b&&z.map.isVideoTexture===!0&&S8.getTransfer(z.map.colorSpace)===Q9,decodeVideoTextureEmissive:G0&&z.emissiveMap.isVideoTexture===!0&&S8.getTransfer(z.emissiveMap.colorSpace)===Q9,premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===R9,flipSided:z.side===U6,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:t0&&z.extensions.clipCullDistance===!0&&K.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(t0&&z.extensions.multiDraw===!0||g)&&K.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:K.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return T8.vertexUv1s=X.has(1),T8.vertexUv2s=X.has(2),T8.vertexUv3s=X.has(3),X.clear(),T8}function H(z){let M=[];if(z.shaderID)M.push(z.shaderID);else M.push(z.customVertexShaderID),M.push(z.customFragmentShaderID);if(z.defines!==void 0)for(let y in z.defines)M.push(y),M.push(z.defines[y]);if(z.isRawShaderMaterial===!1)I(M,z),R(M,z),M.push(J.outputColorSpace);return M.push(z.customProgramCacheKey),M.join()}function I(z,M){z.push(M.precision),z.push(M.outputColorSpace),z.push(M.envMapMode),z.push(M.envMapCubeUVHeight),z.push(M.mapUv),z.push(M.alphaMapUv),z.push(M.lightMapUv),z.push(M.aoMapUv),z.push(M.bumpMapUv),z.push(M.normalMapUv),z.push(M.displacementMapUv),z.push(M.emissiveMapUv),z.push(M.metalnessMapUv),z.push(M.roughnessMapUv),z.push(M.anisotropyMapUv),z.push(M.clearcoatMapUv),z.push(M.clearcoatNormalMapUv),z.push(M.clearcoatRoughnessMapUv),z.push(M.iridescenceMapUv),z.push(M.iridescenceThicknessMapUv),z.push(M.sheenColorMapUv),z.push(M.sheenRoughnessMapUv),z.push(M.specularMapUv),z.push(M.specularColorMapUv),z.push(M.specularIntensityMapUv),z.push(M.transmissionMapUv),z.push(M.thicknessMapUv),z.push(M.combine),z.push(M.fogExp2),z.push(M.sizeAttenuation),z.push(M.morphTargetsCount),z.push(M.morphAttributeCount),z.push(M.numDirLights),z.push(M.numPointLights),z.push(M.numSpotLights),z.push(M.numSpotLightMaps),z.push(M.numHemiLights),z.push(M.numRectAreaLights),z.push(M.numDirLightShadows),z.push(M.numPointLightShadows),z.push(M.numSpotLightShadows),z.push(M.numSpotLightShadowsWithMaps),z.push(M.numLightProbes),z.push(M.shadowMapType),z.push(M.toneMapping),z.push(M.numClippingPlanes),z.push(M.numClipIntersection),z.push(M.depthPacking)}function R(z,M){if(Y.disableAll(),M.supportsVertexTextures)Y.enable(0);if(M.instancing)Y.enable(1);if(M.instancingColor)Y.enable(2);if(M.instancingMorph)Y.enable(3);if(M.matcap)Y.enable(4);if(M.envMap)Y.enable(5);if(M.normalMapObjectSpace)Y.enable(6);if(M.normalMapTangentSpace)Y.enable(7);if(M.clearcoat)Y.enable(8);if(M.iridescence)Y.enable(9);if(M.alphaTest)Y.enable(10);if(M.vertexColors)Y.enable(11);if(M.vertexAlphas)Y.enable(12);if(M.vertexUv1s)Y.enable(13);if(M.vertexUv2s)Y.enable(14);if(M.vertexUv3s)Y.enable(15);if(M.vertexTangents)Y.enable(16);if(M.anisotropy)Y.enable(17);if(M.alphaHash)Y.enable(18);if(M.batching)Y.enable(19);if(M.dispersion)Y.enable(20);if(M.batchingColor)Y.enable(21);if(z.push(Y.mask),Y.disableAll(),M.fog)Y.enable(0);if(M.useFog)Y.enable(1);if(M.flatShading)Y.enable(2);if(M.logarithmicDepthBuffer)Y.enable(3);if(M.reverseDepthBuffer)Y.enable(4);if(M.skinning)Y.enable(5);if(M.morphTargets)Y.enable(6);if(M.morphNormals)Y.enable(7);if(M.morphColors)Y.enable(8);if(M.premultipliedAlpha)Y.enable(9);if(M.shadowMapEnabled)Y.enable(10);if(M.doubleSided)Y.enable(11);if(M.flipSided)Y.enable(12);if(M.useDepthPacking)Y.enable(13);if(M.dithering)Y.enable(14);if(M.transmission)Y.enable(15);if(M.sheen)Y.enable(16);if(M.opaque)Y.enable(17);if(M.pointsUvs)Y.enable(18);if(M.decodeVideoTexture)Y.enable(19);if(M.decodeVideoTextureEmissive)Y.enable(20);if(M.alphaToCoverage)Y.enable(21);z.push(Y.mask)}function _(z){let M=G[z.type],y;if(M){let p=i6[M];y=t1.clone(p.uniforms)}else y=z.uniforms;return y}function T(z,M){let y;for(let p=0,h=W.length;p<h;p++){let d=W[p];if(d.cacheKey===M){y=d,++y.usedTimes;break}}if(y===void 0)y=new SV(J,M,z,Z),W.push(y);return y}function B(z){if(--z.usedTimes===0){let M=W.indexOf(z);W[M]=W[W.length-1],W.pop(),z.destroy()}}function k(z){q.remove(z)}function C(){q.dispose()}return{getParameters:O,getProgramCacheKey:H,getUniforms:_,acquireProgram:T,releaseProgram:B,releaseShaderCache:k,programs:W,dispose:C}}function fV(){let J=new WeakMap;function Q(N){return J.has(N)}function $(N){let Y=J.get(N);if(Y===void 0)Y={},J.set(N,Y);return Y}function K(N){J.delete(N)}function U(N,Y,q){J.get(N)[Y]=q}function Z(){J=new WeakMap}return{has:Q,get:$,remove:K,update:U,dispose:Z}}function bV(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function Cq(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function Tq(){let J=[],Q=0,$=[],K=[],U=[];function Z(){Q=0,$.length=0,K.length=0,U.length=0}function N(V,E,F,G,D,O){let H=J[Q];if(H===void 0)H={id:V.id,object:V,geometry:E,material:F,groupOrder:G,renderOrder:V.renderOrder,z:D,group:O},J[Q]=H;else H.id=V.id,H.object=V,H.geometry=E,H.material=F,H.groupOrder=G,H.renderOrder=V.renderOrder,H.z=D,H.group=O;return Q++,H}function Y(V,E,F,G,D,O){let H=N(V,E,F,G,D,O);if(F.transmission>0)K.push(H);else if(F.transparent===!0)U.push(H);else $.push(H)}function q(V,E,F,G,D,O){let H=N(V,E,F,G,D,O);if(F.transmission>0)K.unshift(H);else if(F.transparent===!0)U.unshift(H);else $.unshift(H)}function X(V,E){if($.length>1)$.sort(V||bV);if(K.length>1)K.sort(E||Cq);if(U.length>1)U.sort(E||Cq)}function W(){for(let V=Q,E=J.length;V<E;V++){let F=J[V];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:$,transmissive:K,transparent:U,init:Z,push:Y,unshift:q,finish:W,sort:X}}function xV(){let J=new WeakMap;function Q(K,U){let Z=J.get(K),N;if(Z===void 0)N=new Tq,J.set(K,[N]);else if(U>=Z.length)N=new Tq,Z.push(N);else N=Z[U];return N}function $(){J=new WeakMap}return{get:Q,dispose:$}}function gV(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new f,color:new N8};break;case"SpotLight":$={position:new f,direction:new f,color:new N8,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new f,color:new N8,distance:0,decay:0};break;case"HemisphereLight":$={direction:new f,skyColor:new N8,groundColor:new N8};break;case"RectAreaLight":$={color:new N8,position:new f,halfWidth:new f,halfHeight:new f};break}return J[Q.id]=$,$}}}function hV(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var pV=0;function uV(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function mV(J){let Q=new gV,$=hV(),K={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let X=0;X<9;X++)K.probe.push(new f);let U=new f,Z=new f8,N=new f8;function Y(X){let W=0,V=0,E=0;for(let z=0;z<9;z++)K.probe[z].set(0,0,0);let F=0,G=0,D=0,O=0,H=0,I=0,R=0,_=0,T=0,B=0,k=0;X.sort(uV);for(let z=0,M=X.length;z<M;z++){let y=X[z],p=y.color,h=y.intensity,d=y.distance,l=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)W+=p.r*h,V+=p.g*h,E+=p.b*h;else if(y.isLightProbe){for(let s=0;s<9;s++)K.probe[s].addScaledVector(y.sh.coefficients[s],h);k++}else if(y.isDirectionalLight){let s=Q.get(y);if(s.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let Q0=y.shadow,r=$.get(y);r.shadowIntensity=Q0.intensity,r.shadowBias=Q0.bias,r.shadowNormalBias=Q0.normalBias,r.shadowRadius=Q0.radius,r.shadowMapSize=Q0.mapSize,K.directionalShadow[F]=r,K.directionalShadowMap[F]=l,K.directionalShadowMatrix[F]=y.shadow.matrix,I++}K.directional[F]=s,F++}else if(y.isSpotLight){let s=Q.get(y);s.position.setFromMatrixPosition(y.matrixWorld),s.color.copy(p).multiplyScalar(h),s.distance=d,s.coneCos=Math.cos(y.angle),s.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),s.decay=y.decay,K.spot[D]=s;let Q0=y.shadow;if(y.map){if(K.spotLightMap[T]=y.map,T++,Q0.updateMatrices(y),y.castShadow)B++}if(K.spotLightMatrix[D]=Q0.matrix,y.castShadow){let r=$.get(y);r.shadowIntensity=Q0.intensity,r.shadowBias=Q0.bias,r.shadowNormalBias=Q0.normalBias,r.shadowRadius=Q0.radius,r.shadowMapSize=Q0.mapSize,K.spotShadow[D]=r,K.spotShadowMap[D]=l,_++}D++}else if(y.isRectAreaLight){let s=Q.get(y);s.color.copy(p).multiplyScalar(h),s.halfWidth.set(y.width*0.5,0,0),s.halfHeight.set(0,y.height*0.5,0),K.rectArea[O]=s,O++}else if(y.isPointLight){let s=Q.get(y);if(s.color.copy(y.color).multiplyScalar(y.intensity),s.distance=y.distance,s.decay=y.decay,y.castShadow){let Q0=y.shadow,r=$.get(y);r.shadowIntensity=Q0.intensity,r.shadowBias=Q0.bias,r.shadowNormalBias=Q0.normalBias,r.shadowRadius=Q0.radius,r.shadowMapSize=Q0.mapSize,r.shadowCameraNear=Q0.camera.near,r.shadowCameraFar=Q0.camera.far,K.pointShadow[G]=r,K.pointShadowMap[G]=l,K.pointShadowMatrix[G]=y.shadow.matrix,R++}K.point[G]=s,G++}else if(y.isHemisphereLight){let s=Q.get(y);s.skyColor.copy(y.color).multiplyScalar(h),s.groundColor.copy(y.groundColor).multiplyScalar(h),K.hemi[H]=s,H++}}if(O>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=m0.LTC_FLOAT_1,K.rectAreaLTC2=m0.LTC_FLOAT_2;else K.rectAreaLTC1=m0.LTC_HALF_1,K.rectAreaLTC2=m0.LTC_HALF_2;K.ambient[0]=W,K.ambient[1]=V,K.ambient[2]=E;let C=K.hash;if(C.directionalLength!==F||C.pointLength!==G||C.spotLength!==D||C.rectAreaLength!==O||C.hemiLength!==H||C.numDirectionalShadows!==I||C.numPointShadows!==R||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==k)K.directional.length=F,K.spot.length=D,K.rectArea.length=O,K.point.length=G,K.hemi.length=H,K.directionalShadow.length=I,K.directionalShadowMap.length=I,K.pointShadow.length=R,K.pointShadowMap.length=R,K.spotShadow.length=_,K.spotShadowMap.length=_,K.directionalShadowMatrix.length=I,K.pointShadowMatrix.length=R,K.spotLightMatrix.length=_+T-B,K.spotLightMap.length=T,K.numSpotLightShadowsWithMaps=B,K.numLightProbes=k,C.directionalLength=F,C.pointLength=G,C.spotLength=D,C.rectAreaLength=O,C.hemiLength=H,C.numDirectionalShadows=I,C.numPointShadows=R,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=k,K.version=pV++}function q(X,W){let V=0,E=0,F=0,G=0,D=0,O=W.matrixWorldInverse;for(let H=0,I=X.length;H<I;H++){let R=X[H];if(R.isDirectionalLight){let _=K.directional[V];_.direction.setFromMatrixPosition(R.matrixWorld),U.setFromMatrixPosition(R.target.matrixWorld),_.direction.sub(U),_.direction.transformDirection(O),V++}else if(R.isSpotLight){let _=K.spot[F];_.position.setFromMatrixPosition(R.matrixWorld),_.position.applyMatrix4(O),_.direction.setFromMatrixPosition(R.matrixWorld),U.setFromMatrixPosition(R.target.matrixWorld),_.direction.sub(U),_.direction.transformDirection(O),F++}else if(R.isRectAreaLight){let _=K.rectArea[G];_.position.setFromMatrixPosition(R.matrixWorld),_.position.applyMatrix4(O),N.identity(),Z.copy(R.matrixWorld),Z.premultiply(O),N.extractRotation(Z),_.halfWidth.set(R.width*0.5,0,0),_.halfHeight.set(0,R.height*0.5,0),_.halfWidth.applyMatrix4(N),_.halfHeight.applyMatrix4(N),G++}else if(R.isPointLight){let _=K.point[E];_.position.setFromMatrixPosition(R.matrixWorld),_.position.applyMatrix4(O),E++}else if(R.isHemisphereLight){let _=K.hemi[D];_.direction.setFromMatrixPosition(R.matrixWorld),_.direction.transformDirection(O),D++}}}return{setup:Y,setupView:q,state:K}}function wq(J){let Q=new mV(J),$=[],K=[];function U(W){X.camera=W,$.length=0,K.length=0}function Z(W){$.push(W)}function N(W){K.push(W)}function Y(){Q.setup($)}function q(W){Q.setupView($,W)}let X={lightsArray:$,shadowsArray:K,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:U,state:X,setupLights:Y,setupLightsView:q,pushLight:Z,pushShadow:N}}function dV(J){let Q=new WeakMap;function $(U,Z=0){let N=Q.get(U),Y;if(N===void 0)Y=new wq(J),Q.set(U,[Y]);else if(Z>=N.length)Y=new wq(J),N.push(Y);else Y=N[Z];return Y}function K(){Q=new WeakMap}return{get:$,dispose:K}}var lV=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cV=`uniform sampler2D shadow_pass;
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
}`;function nV(J,Q,$){let K=new mQ,U=new A0,Z=new A0,N=new c8,Y=new MZ({depthPacking:b1}),q=new _Z,X={},W=$.maxTextureSize,V={[b6]:U6,[U6]:b6,[R9]:R9},E=new c6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new A0},radius:{value:4}},vertexShader:lV,fragmentShader:cV}),F=E.clone();F.defines.HORIZONTAL_PASS=1;let G=new I9;G.setAttribute("position",new s9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let D=new w(G,E),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zU;let H=this.type;this.render=function(B,k,C){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(B.length===0)return;let z=J.getRenderTarget(),M=J.getActiveCubeFace(),y=J.getActiveMipmapLevel(),p=J.state;p.setBlending(B6),p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=H!==u6&&this.type===u6,d=H===u6&&this.type!==u6;for(let l=0,s=B.length;l<s;l++){let Q0=B[l],r=Q0.shadow;if(r===void 0){console.warn("THREE.WebGLShadowMap:",Q0,"has no shadow.");continue}if(r.autoUpdate===!1&&r.needsUpdate===!1)continue;U.copy(r.mapSize);let F0=r.getFrameExtents();if(U.multiply(F0),Z.copy(r.mapSize),U.x>W||U.y>W){if(U.x>W)Z.x=Math.floor(W/F0.x),U.x=Z.x*F0.x,r.mapSize.x=Z.x;if(U.y>W)Z.y=Math.floor(W/F0.y),U.y=Z.y*F0.y,r.mapSize.y=Z.y}if(r.map===null||h===!0||d===!0){let R0=this.type!==u6?{minFilter:d7,magFilter:d7}:{};if(r.map!==null)r.map.dispose();r.map=new RJ(U.x,U.y,R0),r.map.texture.name=Q0.name+".shadowMap",r.camera.updateProjectionMatrix()}J.setRenderTarget(r.map),J.clear();let O0=r.getViewportCount();for(let R0=0;R0<O0;R0++){let P0=r.getViewport(R0);N.set(Z.x*P0.x,Z.y*P0.y,Z.x*P0.z,Z.y*P0.w),p.viewport(N),r.updateMatrices(Q0,R0),K=r.getFrustum(),_(k,C,r.camera,Q0,this.type)}if(r.isPointLightShadow!==!0&&this.type===u6)I(r,C);r.needsUpdate=!1}H=this.type,O.needsUpdate=!1,J.setRenderTarget(z,M,y)};function I(B,k){let C=Q.update(D);if(E.defines.VSM_SAMPLES!==B.blurSamples)E.defines.VSM_SAMPLES=B.blurSamples,F.defines.VSM_SAMPLES=B.blurSamples,E.needsUpdate=!0,F.needsUpdate=!0;if(B.mapPass===null)B.mapPass=new RJ(U.x,U.y);E.uniforms.shadow_pass.value=B.map.texture,E.uniforms.resolution.value=B.mapSize,E.uniforms.radius.value=B.radius,J.setRenderTarget(B.mapPass),J.clear(),J.renderBufferDirect(k,null,C,E,D,null),F.uniforms.shadow_pass.value=B.mapPass.texture,F.uniforms.resolution.value=B.mapSize,F.uniforms.radius.value=B.radius,J.setRenderTarget(B.map),J.clear(),J.renderBufferDirect(k,null,C,F,D,null)}function R(B,k,C,z){let M=null,y=C.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(y!==void 0)M=y;else if(M=C.isPointLight===!0?q:Y,J.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){let p=M.uuid,h=k.uuid,d=X[p];if(d===void 0)d={},X[p]=d;let l=d[h];if(l===void 0)l=M.clone(),d[h]=l,k.addEventListener("dispose",T);M=l}if(M.visible=k.visible,M.wireframe=k.wireframe,z===u6)M.side=k.shadowSide!==null?k.shadowSide:k.side;else M.side=k.shadowSide!==null?k.shadowSide:V[k.side];if(M.alphaMap=k.alphaMap,M.alphaTest=k.alphaTest,M.map=k.map,M.clipShadows=k.clipShadows,M.clippingPlanes=k.clippingPlanes,M.clipIntersection=k.clipIntersection,M.displacementMap=k.displacementMap,M.displacementScale=k.displacementScale,M.displacementBias=k.displacementBias,M.wireframeLinewidth=k.wireframeLinewidth,M.linewidth=k.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let p=J.properties.get(M);p.light=C}return M}function _(B,k,C,z,M){if(B.visible===!1)return;if(B.layers.test(k.layers)&&(B.isMesh||B.isLine||B.isPoints)){if((B.castShadow||B.receiveShadow&&M===u6)&&(!B.frustumCulled||K.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,B.matrixWorld);let h=Q.update(B),d=B.material;if(Array.isArray(d)){let l=h.groups;for(let s=0,Q0=l.length;s<Q0;s++){let r=l[s],F0=d[r.materialIndex];if(F0&&F0.visible){let O0=R(B,F0,z,M);B.onBeforeShadow(J,B,k,C,h,O0,r),J.renderBufferDirect(C,null,h,O0,B,r),B.onAfterShadow(J,B,k,C,h,O0,r)}}}else if(d.visible){let l=R(B,d,z,M);B.onBeforeShadow(J,B,k,C,h,l,null),J.renderBufferDirect(C,null,h,l,B,null),B.onAfterShadow(J,B,k,C,h,l,null)}}}let p=B.children;for(let h=0,d=p.length;h<d;h++)_(p[h],k,C,z,M)}function T(B){B.target.removeEventListener("dispose",T);for(let C in X){let z=X[C],M=B.target.uuid;if(M in z)z[M].dispose(),delete z[M]}}}var sV={[x$]:g$,[h$]:m$,[p$]:d$,[yQ]:u$,[g$]:x$,[m$]:h$,[d$]:p$,[u$]:yQ};function iV(J,Q){function $(){let i=!1,L0=new c8,H0=null,D0=new c8(0,0,0,0);return{setMask:function(f0){if(H0!==f0&&!i)J.colorMask(f0,f0,f0,f0),H0=f0},setLocked:function(f0){i=f0},setClear:function(f0,b0,t0,H8,T8){if(T8===!0)f0*=H8,b0*=H8,t0*=H8;if(L0.set(f0,b0,t0,H8),D0.equals(L0)===!1)J.clearColor(f0,b0,t0,H8),D0.copy(L0)},reset:function(){i=!1,H0=null,D0.set(-1,0,0,0)}}}function K(){let i=!1,L0=!1,H0=null,D0=null,f0=null;return{setReversed:function(b0){if(L0!==b0){let t0=Q.get("EXT_clip_control");if(L0)t0.clipControlEXT(t0.LOWER_LEFT_EXT,t0.ZERO_TO_ONE_EXT);else t0.clipControlEXT(t0.LOWER_LEFT_EXT,t0.NEGATIVE_ONE_TO_ONE_EXT);let H8=f0;f0=null,this.setClear(H8)}L0=b0},getReversed:function(){return L0},setTest:function(b0){if(b0)V0(J.DEPTH_TEST);else z0(J.DEPTH_TEST)},setMask:function(b0){if(H0!==b0&&!i)J.depthMask(b0),H0=b0},setFunc:function(b0){if(L0)b0=sV[b0];if(D0!==b0){switch(b0){case x$:J.depthFunc(J.NEVER);break;case g$:J.depthFunc(J.ALWAYS);break;case h$:J.depthFunc(J.LESS);break;case yQ:J.depthFunc(J.LEQUAL);break;case p$:J.depthFunc(J.EQUAL);break;case u$:J.depthFunc(J.GEQUAL);break;case m$:J.depthFunc(J.GREATER);break;case d$:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}D0=b0}},setLocked:function(b0){i=b0},setClear:function(b0){if(f0!==b0){if(L0)b0=1-b0;J.clearDepth(b0),f0=b0}},reset:function(){i=!1,H0=null,D0=null,f0=null,L0=!1}}}function U(){let i=!1,L0=null,H0=null,D0=null,f0=null,b0=null,t0=null,H8=null,T8=null;return{setTest:function(Y8){if(!i)if(Y8)V0(J.STENCIL_TEST);else z0(J.STENCIL_TEST)},setMask:function(Y8){if(L0!==Y8&&!i)J.stencilMask(Y8),L0=Y8},setFunc:function(Y8,x8,E9){if(H0!==Y8||D0!==x8||f0!==E9)J.stencilFunc(Y8,x8,E9),H0=Y8,D0=x8,f0=E9},setOp:function(Y8,x8,E9){if(b0!==Y8||t0!==x8||H8!==E9)J.stencilOp(Y8,x8,E9),b0=Y8,t0=x8,H8=E9},setLocked:function(Y8){i=Y8},setClear:function(Y8){if(T8!==Y8)J.clearStencil(Y8),T8=Y8},reset:function(){i=!1,L0=null,H0=null,D0=null,f0=null,b0=null,t0=null,H8=null,T8=null}}}let Z=new $,N=new K,Y=new U,q=new WeakMap,X=new WeakMap,W={},V={},E=new WeakMap,F=[],G=null,D=!1,O=null,H=null,I=null,R=null,_=null,T=null,B=null,k=new N8(0,0,0),C=0,z=!1,M=null,y=null,p=null,h=null,d=null,l=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),s=!1,Q0=0,r=J.getParameter(J.VERSION);if(r.indexOf("WebGL")!==-1)Q0=parseFloat(/^WebGL (\d)/.exec(r)[1]),s=Q0>=1;else if(r.indexOf("OpenGL ES")!==-1)Q0=parseFloat(/^OpenGL ES (\d)/.exec(r)[1]),s=Q0>=2;let F0=null,O0={},R0=J.getParameter(J.SCISSOR_BOX),P0=J.getParameter(J.VIEWPORT),K0=new c8().fromArray(R0),N0=new c8().fromArray(P0);function C0(i,L0,H0,D0){let f0=new Uint8Array(4),b0=J.createTexture();J.bindTexture(i,b0),J.texParameteri(i,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(i,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let t0=0;t0<H0;t0++)if(i===J.TEXTURE_3D||i===J.TEXTURE_2D_ARRAY)J.texImage3D(L0,0,J.RGBA,1,1,D0,0,J.RGBA,J.UNSIGNED_BYTE,f0);else J.texImage2D(L0+t0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,f0);return b0}let M0={};M0[J.TEXTURE_2D]=C0(J.TEXTURE_2D,J.TEXTURE_2D,1),M0[J.TEXTURE_CUBE_MAP]=C0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),M0[J.TEXTURE_2D_ARRAY]=C0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),M0[J.TEXTURE_3D]=C0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Z.setClear(0,0,0,1),N.setClear(1),Y.setClear(0),V0(J.DEPTH_TEST),N.setFunc(yQ),e(!1),a(RU),V0(J.CULL_FACE),m(B6);function V0(i){if(W[i]!==!0)J.enable(i),W[i]=!0}function z0(i){if(W[i]!==!1)J.disable(i),W[i]=!1}function y0(i,L0){if(V[i]!==L0){if(J.bindFramebuffer(i,L0),V[i]=L0,i===J.DRAW_FRAMEBUFFER)V[J.FRAMEBUFFER]=L0;if(i===J.FRAMEBUFFER)V[J.DRAW_FRAMEBUFFER]=L0;return!0}return!1}function g(i,L0){let H0=F,D0=!1;if(i){if(H0=E.get(L0),H0===void 0)H0=[],E.set(L0,H0);let f0=i.textures;if(H0.length!==f0.length||H0[0]!==J.COLOR_ATTACHMENT0){for(let b0=0,t0=f0.length;b0<t0;b0++)H0[b0]=J.COLOR_ATTACHMENT0+b0;H0.length=f0.length,D0=!0}}else if(H0[0]!==J.BACK)H0[0]=J.BACK,D0=!0;if(D0)J.drawBuffers(H0)}function b(i){if(G!==i)return J.useProgram(i),G=i,!0;return!1}let S={[p7]:J.FUNC_ADD,[r5]:J.FUNC_SUBTRACT,[a5]:J.FUNC_REVERSE_SUBTRACT};S[t5]=J.MIN,S[e5]=J.MAX;let L={[J1]:J.ZERO,[Q1]:J.ONE,[$1]:J.SRC_COLOR,[U1]:J.SRC_ALPHA,[W1]:J.SRC_ALPHA_SATURATE,[N1]:J.DST_COLOR,[q1]:J.DST_ALPHA,[K1]:J.ONE_MINUS_SRC_COLOR,[Z1]:J.ONE_MINUS_SRC_ALPHA,[X1]:J.ONE_MINUS_DST_COLOR,[Y1]:J.ONE_MINUS_DST_ALPHA,[E1]:J.CONSTANT_COLOR,[F1]:J.ONE_MINUS_CONSTANT_COLOR,[V1]:J.CONSTANT_ALPHA,[O1]:J.ONE_MINUS_CONSTANT_ALPHA};function m(i,L0,H0,D0,f0,b0,t0,H8,T8,Y8){if(i===B6){if(D===!0)z0(J.BLEND),D=!1;return}if(D===!1)V0(J.BLEND),D=!0;if(i!==o5){if(i!==O||Y8!==z){if(H!==p7||_!==p7)J.blendEquation(J.FUNC_ADD),H=p7,_=p7;if(Y8)switch(i){case SQ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case MU:J.blendFunc(J.ONE,J.ONE);break;case _U:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case LU:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",i);break}else switch(i){case SQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case MU:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case _U:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case LU:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",i);break}I=null,R=null,T=null,B=null,k.set(0,0,0),C=0,O=i,z=Y8}return}if(f0=f0||L0,b0=b0||H0,t0=t0||D0,L0!==H||f0!==_)J.blendEquationSeparate(S[L0],S[f0]),H=L0,_=f0;if(H0!==I||D0!==R||b0!==T||t0!==B)J.blendFuncSeparate(L[H0],L[D0],L[b0],L[t0]),I=H0,R=D0,T=b0,B=t0;if(H8.equals(k)===!1||T8!==C)J.blendColor(H8.r,H8.g,H8.b,T8),k.copy(H8),C=T8;O=i,z=!1}function c(i,L0){i.side===R9?z0(J.CULL_FACE):V0(J.CULL_FACE);let H0=i.side===U6;if(L0)H0=!H0;e(H0),i.blending===SQ&&i.transparent===!1?m(B6):m(i.blending,i.blendEquation,i.blendSrc,i.blendDst,i.blendEquationAlpha,i.blendSrcAlpha,i.blendDstAlpha,i.blendColor,i.blendAlpha,i.premultipliedAlpha),N.setFunc(i.depthFunc),N.setTest(i.depthTest),N.setMask(i.depthWrite),Z.setMask(i.colorWrite);let D0=i.stencilWrite;if(Y.setTest(D0),D0)Y.setMask(i.stencilWriteMask),Y.setFunc(i.stencilFunc,i.stencilRef,i.stencilFuncMask),Y.setOp(i.stencilFail,i.stencilZFail,i.stencilZPass);G0(i.polygonOffset,i.polygonOffsetFactor,i.polygonOffsetUnits),i.alphaToCoverage===!0?V0(J.SAMPLE_ALPHA_TO_COVERAGE):z0(J.SAMPLE_ALPHA_TO_COVERAGE)}function e(i){if(M!==i){if(i)J.frontFace(J.CW);else J.frontFace(J.CCW);M=i}}function a(i){if(i!==s5){if(V0(J.CULL_FACE),i!==y)if(i===RU)J.cullFace(J.BACK);else if(i===i5)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else z0(J.CULL_FACE);y=i}function E0(i){if(i!==p){if(s)J.lineWidth(i);p=i}}function G0(i,L0,H0){if(i){if(V0(J.POLYGON_OFFSET_FILL),h!==L0||d!==H0)J.polygonOffset(L0,H0),h=L0,d=H0}else z0(J.POLYGON_OFFSET_FILL)}function Y0(i){if(i)V0(J.SCISSOR_TEST);else z0(J.SCISSOR_TEST)}function j(i){if(i===void 0)i=J.TEXTURE0+l-1;if(F0!==i)J.activeTexture(i),F0=i}function A(i,L0,H0){if(H0===void 0)if(F0===null)H0=J.TEXTURE0+l-1;else H0=F0;let D0=O0[H0];if(D0===void 0)D0={type:void 0,texture:void 0},O0[H0]=D0;if(D0.type!==i||D0.texture!==L0){if(F0!==H0)J.activeTexture(H0),F0=H0;J.bindTexture(i,L0||M0[i]),D0.type=i,D0.texture=L0}}function o(){let i=O0[F0];if(i!==void 0&&i.type!==void 0)J.bindTexture(i.type,null),i.type=void 0,i.texture=void 0}function U0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(i){console.error("THREE.WebGLState:",i)}}function W0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(i){console.error("THREE.WebGLState:",i)}}function X0(){try{J.texSubImage2D.apply(J,arguments)}catch(i){console.error("THREE.WebGLState:",i)}}function g0(){try{J.texSubImage3D.apply(J,arguments)}catch(i){console.error("THREE.WebGLState:",i)}}function T0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(i){console.error("THREE.WebGLState:",i)}}function j0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(i){console.error("THREE.WebGLState:",i)}}function Q8(){try{J.texStorage2D.apply(J,arguments)}catch(i){console.error("THREE.WebGLState:",i)}}function _0(){try{J.texStorage3D.apply(J,arguments)}catch(i){console.error("THREE.WebGLState:",i)}}function S0(){try{J.texImage2D.apply(J,arguments)}catch(i){console.error("THREE.WebGLState:",i)}}function K8(){try{J.texImage3D.apply(J,arguments)}catch(i){console.error("THREE.WebGLState:",i)}}function J8(i){if(K0.equals(i)===!1)J.scissor(i.x,i.y,i.z,i.w),K0.copy(i)}function B0(i){if(N0.equals(i)===!1)J.viewport(i.x,i.y,i.z,i.w),N0.copy(i)}function n0(i,L0){let H0=X.get(L0);if(H0===void 0)H0=new WeakMap,X.set(L0,H0);let D0=H0.get(i);if(D0===void 0)D0=J.getUniformBlockIndex(L0,i.name),H0.set(i,D0)}function o0(i,L0){let D0=X.get(L0).get(i);if(q.get(L0)!==D0)J.uniformBlockBinding(L0,D0,i.__bindingPointIndex),q.set(L0,D0)}function s0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),N.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),W={},F0=null,O0={},V={},E=new WeakMap,F=[],G=null,D=!1,O=null,H=null,I=null,R=null,_=null,T=null,B=null,k=new N8(0,0,0),C=0,z=!1,M=null,y=null,p=null,h=null,d=null,K0.set(0,0,J.canvas.width,J.canvas.height),N0.set(0,0,J.canvas.width,J.canvas.height),Z.reset(),N.reset(),Y.reset()}return{buffers:{color:Z,depth:N,stencil:Y},enable:V0,disable:z0,bindFramebuffer:y0,drawBuffers:g,useProgram:b,setBlending:m,setMaterial:c,setFlipSided:e,setCullFace:a,setLineWidth:E0,setPolygonOffset:G0,setScissorTest:Y0,activeTexture:j,bindTexture:A,unbindTexture:o,compressedTexImage2D:U0,compressedTexImage3D:W0,texImage2D:S0,texImage3D:K8,updateUBOMapping:n0,uniformBlockBinding:o0,texStorage2D:Q8,texStorage3D:_0,texSubImage2D:X0,texSubImage3D:g0,compressedTexSubImage2D:T0,compressedTexSubImage3D:j0,scissor:J8,viewport:B0,reset:s0}}function oV(J,Q,$,K,U,Z,N){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,q=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),X=new A0,W=new WeakMap,V,E=new WeakMap,F=!1;try{F=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(j){}function G(j,A){return F?new OffscreenCanvas(j,A):CQ("canvas")}function D(j,A,o){let U0=1,W0=Y0(j);if(W0.width>o||W0.height>o)U0=o/Math.max(W0.width,W0.height);if(U0<1)if(typeof HTMLImageElement!=="undefined"&&j instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&j instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&j instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&j instanceof VideoFrame){let X0=Math.floor(U0*W0.width),g0=Math.floor(U0*W0.height);if(V===void 0)V=G(X0,g0);let T0=A?G(X0,g0):V;return T0.width=X0,T0.height=g0,T0.getContext("2d").drawImage(j,0,0,X0,g0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W0.width+"x"+W0.height+") to ("+X0+"x"+g0+")."),T0}else{if("data"in j)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W0.width+"x"+W0.height+").");return j}return j}function O(j){return j.generateMipmaps}function H(j){J.generateMipmap(j)}function I(j){if(j.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(j.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(j.isWebGLArrayRenderTarget||j.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function R(j,A,o,U0,W0=!1){if(j!==null){if(J[j]!==void 0)return J[j];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+j+"'")}let X0=A;if(A===J.RED){if(o===J.FLOAT)X0=J.R32F;if(o===J.HALF_FLOAT)X0=J.R16F;if(o===J.UNSIGNED_BYTE)X0=J.R8}if(A===J.RED_INTEGER){if(o===J.UNSIGNED_BYTE)X0=J.R8UI;if(o===J.UNSIGNED_SHORT)X0=J.R16UI;if(o===J.UNSIGNED_INT)X0=J.R32UI;if(o===J.BYTE)X0=J.R8I;if(o===J.SHORT)X0=J.R16I;if(o===J.INT)X0=J.R32I}if(A===J.RG){if(o===J.FLOAT)X0=J.RG32F;if(o===J.HALF_FLOAT)X0=J.RG16F;if(o===J.UNSIGNED_BYTE)X0=J.RG8}if(A===J.RG_INTEGER){if(o===J.UNSIGNED_BYTE)X0=J.RG8UI;if(o===J.UNSIGNED_SHORT)X0=J.RG16UI;if(o===J.UNSIGNED_INT)X0=J.RG32UI;if(o===J.BYTE)X0=J.RG8I;if(o===J.SHORT)X0=J.RG16I;if(o===J.INT)X0=J.RG32I}if(A===J.RGB_INTEGER){if(o===J.UNSIGNED_BYTE)X0=J.RGB8UI;if(o===J.UNSIGNED_SHORT)X0=J.RGB16UI;if(o===J.UNSIGNED_INT)X0=J.RGB32UI;if(o===J.BYTE)X0=J.RGB8I;if(o===J.SHORT)X0=J.RGB16I;if(o===J.INT)X0=J.RGB32I}if(A===J.RGBA_INTEGER){if(o===J.UNSIGNED_BYTE)X0=J.RGBA8UI;if(o===J.UNSIGNED_SHORT)X0=J.RGBA16UI;if(o===J.UNSIGNED_INT)X0=J.RGBA32UI;if(o===J.BYTE)X0=J.RGBA8I;if(o===J.SHORT)X0=J.RGBA16I;if(o===J.INT)X0=J.RGBA32I}if(A===J.RGB){if(o===J.UNSIGNED_INT_5_9_9_9_REV)X0=J.RGB9_E5}if(A===J.RGBA){let g0=W0?QZ:S8.getTransfer(U0);if(o===J.FLOAT)X0=J.RGBA32F;if(o===J.HALF_FLOAT)X0=J.RGBA16F;if(o===J.UNSIGNED_BYTE)X0=g0===Q9?J.SRGB8_ALPHA8:J.RGBA8;if(o===J.UNSIGNED_SHORT_4_4_4_4)X0=J.RGBA4;if(o===J.UNSIGNED_SHORT_5_5_5_1)X0=J.RGB5_A1}if(X0===J.R16F||X0===J.R32F||X0===J.RG16F||X0===J.RG32F||X0===J.RGBA16F||X0===J.RGBA32F)Q.get("EXT_color_buffer_float");return X0}function _(j,A){let o;if(j){if(A===null||A===c7||A===n7)o=J.DEPTH24_STENCIL8;else if(A===P6)o=J.DEPTH32F_STENCIL8;else if(A===xQ)o=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(A===null||A===c7||A===n7)o=J.DEPTH_COMPONENT24;else if(A===P6)o=J.DEPTH_COMPONENT32F;else if(A===xQ)o=J.DEPTH_COMPONENT16;return o}function T(j,A){if(O(j)===!0||j.isFramebufferTexture&&j.minFilter!==d7&&j.minFilter!==m6)return Math.log2(Math.max(A.width,A.height))+1;else if(j.mipmaps!==void 0&&j.mipmaps.length>0)return j.mipmaps.length;else if(j.isCompressedTexture&&Array.isArray(j.image))return A.mipmaps.length;else return 1}function B(j){let A=j.target;if(A.removeEventListener("dispose",B),C(A),A.isVideoTexture)W.delete(A)}function k(j){let A=j.target;A.removeEventListener("dispose",k),M(A)}function C(j){let A=K.get(j);if(A.__webglInit===void 0)return;let o=j.source,U0=E.get(o);if(U0){let W0=U0[A.__cacheKey];if(W0.usedTimes--,W0.usedTimes===0)z(j);if(Object.keys(U0).length===0)E.delete(o)}K.remove(j)}function z(j){let A=K.get(j);J.deleteTexture(A.__webglTexture);let o=j.source,U0=E.get(o);delete U0[A.__cacheKey],N.memory.textures--}function M(j){let A=K.get(j);if(j.depthTexture)j.depthTexture.dispose(),K.remove(j.depthTexture);if(j.isWebGLCubeRenderTarget)for(let U0=0;U0<6;U0++){if(Array.isArray(A.__webglFramebuffer[U0]))for(let W0=0;W0<A.__webglFramebuffer[U0].length;W0++)J.deleteFramebuffer(A.__webglFramebuffer[U0][W0]);else J.deleteFramebuffer(A.__webglFramebuffer[U0]);if(A.__webglDepthbuffer)J.deleteRenderbuffer(A.__webglDepthbuffer[U0])}else{if(Array.isArray(A.__webglFramebuffer))for(let U0=0;U0<A.__webglFramebuffer.length;U0++)J.deleteFramebuffer(A.__webglFramebuffer[U0]);else J.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer)J.deleteRenderbuffer(A.__webglDepthbuffer);if(A.__webglMultisampledFramebuffer)J.deleteFramebuffer(A.__webglMultisampledFramebuffer);if(A.__webglColorRenderbuffer){for(let U0=0;U0<A.__webglColorRenderbuffer.length;U0++)if(A.__webglColorRenderbuffer[U0])J.deleteRenderbuffer(A.__webglColorRenderbuffer[U0])}if(A.__webglDepthRenderbuffer)J.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let o=j.textures;for(let U0=0,W0=o.length;U0<W0;U0++){let X0=K.get(o[U0]);if(X0.__webglTexture)J.deleteTexture(X0.__webglTexture),N.memory.textures--;K.remove(o[U0])}K.remove(j)}let y=0;function p(){y=0}function h(){let j=y;if(j>=U.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+j+" texture units while this GPU supports only "+U.maxTextures);return y+=1,j}function d(j){let A=[];return A.push(j.wrapS),A.push(j.wrapT),A.push(j.wrapR||0),A.push(j.magFilter),A.push(j.minFilter),A.push(j.anisotropy),A.push(j.internalFormat),A.push(j.format),A.push(j.type),A.push(j.generateMipmaps),A.push(j.premultiplyAlpha),A.push(j.flipY),A.push(j.unpackAlignment),A.push(j.colorSpace),A.join()}function l(j,A){let o=K.get(j);if(j.isVideoTexture)E0(j);if(j.isRenderTargetTexture===!1&&j.version>0&&o.__version!==j.version){let U0=j.image;if(U0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N0(o,j,A);return}}$.bindTexture(J.TEXTURE_2D,o.__webglTexture,J.TEXTURE0+A)}function s(j,A){let o=K.get(j);if(j.version>0&&o.__version!==j.version){N0(o,j,A);return}$.bindTexture(J.TEXTURE_2D_ARRAY,o.__webglTexture,J.TEXTURE0+A)}function Q0(j,A){let o=K.get(j);if(j.version>0&&o.__version!==j.version){N0(o,j,A);return}$.bindTexture(J.TEXTURE_3D,o.__webglTexture,J.TEXTURE0+A)}function r(j,A){let o=K.get(j);if(j.version>0&&o.__version!==j.version){C0(o,j,A);return}$.bindTexture(J.TEXTURE_CUBE_MAP,o.__webglTexture,J.TEXTURE0+A)}let F0={[fQ]:J.REPEAT,[k9]:J.CLAMP_TO_EDGE,[I1]:J.MIRRORED_REPEAT},O0={[d7]:J.NEAREST,[B1]:J.NEAREST_MIPMAP_NEAREST,[bQ]:J.NEAREST_MIPMAP_LINEAR,[m6]:J.LINEAR,[n$]:J.LINEAR_MIPMAP_NEAREST,[l7]:J.LINEAR_MIPMAP_LINEAR},R0={[h1]:J.NEVER,[c1]:J.ALWAYS,[p1]:J.LESS,[UZ]:J.LEQUAL,[u1]:J.EQUAL,[l1]:J.GEQUAL,[m1]:J.GREATER,[d1]:J.NOTEQUAL};function P0(j,A){if(A.type===P6&&Q.has("OES_texture_float_linear")===!1&&(A.magFilter===m6||A.magFilter===n$||A.magFilter===bQ||A.magFilter===l7||A.minFilter===m6||A.minFilter===n$||A.minFilter===bQ||A.minFilter===l7))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(j,J.TEXTURE_WRAP_S,F0[A.wrapS]),J.texParameteri(j,J.TEXTURE_WRAP_T,F0[A.wrapT]),j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texParameteri(j,J.TEXTURE_WRAP_R,F0[A.wrapR]);if(J.texParameteri(j,J.TEXTURE_MAG_FILTER,O0[A.magFilter]),J.texParameteri(j,J.TEXTURE_MIN_FILTER,O0[A.minFilter]),A.compareFunction)J.texParameteri(j,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(j,J.TEXTURE_COMPARE_FUNC,R0[A.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===d7)return;if(A.minFilter!==bQ&&A.minFilter!==l7)return;if(A.type===P6&&Q.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||K.get(A).__currentAnisotropy){let o=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(j,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,U.getMaxAnisotropy())),K.get(A).__currentAnisotropy=A.anisotropy}}}function K0(j,A){let o=!1;if(j.__webglInit===void 0)j.__webglInit=!0,A.addEventListener("dispose",B);let U0=A.source,W0=E.get(U0);if(W0===void 0)W0={},E.set(U0,W0);let X0=d(A);if(X0!==j.__cacheKey){if(W0[X0]===void 0)W0[X0]={texture:J.createTexture(),usedTimes:0},N.memory.textures++,o=!0;W0[X0].usedTimes++;let g0=W0[j.__cacheKey];if(g0!==void 0){if(W0[j.__cacheKey].usedTimes--,g0.usedTimes===0)z(A)}j.__cacheKey=X0,j.__webglTexture=W0[X0].texture}return o}function N0(j,A,o){let U0=J.TEXTURE_2D;if(A.isDataArrayTexture||A.isCompressedArrayTexture)U0=J.TEXTURE_2D_ARRAY;if(A.isData3DTexture)U0=J.TEXTURE_3D;let W0=K0(j,A),X0=A.source;$.bindTexture(U0,j.__webglTexture,J.TEXTURE0+o);let g0=K.get(X0);if(X0.version!==g0.__version||W0===!0){$.activeTexture(J.TEXTURE0+o);let T0=S8.getPrimaries(S8.workingColorSpace),j0=A.colorSpace===tJ?null:S8.getPrimaries(A.colorSpace),Q8=A.colorSpace===tJ||T0===j0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,A.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,A.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q8);let _0=D(A.image,!1,U.maxTextureSize);_0=G0(A,_0);let S0=Z.convert(A.format,A.colorSpace),K8=Z.convert(A.type),J8=R(A.internalFormat,S0,K8,A.colorSpace,A.isVideoTexture);P0(U0,A);let B0,n0=A.mipmaps,o0=A.isVideoTexture!==!0,s0=g0.__version===void 0||W0===!0,i=X0.dataReady,L0=T(A,_0);if(A.isDepthTexture){if(J8=_(A.format===gQ,A.type),s0)if(o0)$.texStorage2D(J.TEXTURE_2D,1,J8,_0.width,_0.height);else $.texImage2D(J.TEXTURE_2D,0,J8,_0.width,_0.height,0,S0,K8,null)}else if(A.isDataTexture)if(n0.length>0){if(o0&&s0)$.texStorage2D(J.TEXTURE_2D,L0,J8,n0[0].width,n0[0].height);for(let H0=0,D0=n0.length;H0<D0;H0++)if(B0=n0[H0],o0){if(i)$.texSubImage2D(J.TEXTURE_2D,H0,0,0,B0.width,B0.height,S0,K8,B0.data)}else $.texImage2D(J.TEXTURE_2D,H0,J8,B0.width,B0.height,0,S0,K8,B0.data);A.generateMipmaps=!1}else if(o0){if(s0)$.texStorage2D(J.TEXTURE_2D,L0,J8,_0.width,_0.height);if(i)$.texSubImage2D(J.TEXTURE_2D,0,0,0,_0.width,_0.height,S0,K8,_0.data)}else $.texImage2D(J.TEXTURE_2D,0,J8,_0.width,_0.height,0,S0,K8,_0.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){if(o0&&s0)$.texStorage3D(J.TEXTURE_2D_ARRAY,L0,J8,n0[0].width,n0[0].height,_0.depth);for(let H0=0,D0=n0.length;H0<D0;H0++)if(B0=n0[H0],A.format!==l6)if(S0!==null)if(o0){if(i)if(A.layerUpdates.size>0){let f0=vZ(B0.width,B0.height,A.format,A.type);for(let b0 of A.layerUpdates){let t0=B0.data.subarray(b0*f0/B0.data.BYTES_PER_ELEMENT,(b0+1)*f0/B0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,b0,B0.width,B0.height,1,S0,t0)}A.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,0,B0.width,B0.height,_0.depth,S0,B0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,H0,J8,B0.width,B0.height,_0.depth,0,B0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(o0){if(i)$.texSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,0,B0.width,B0.height,_0.depth,S0,K8,B0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,H0,J8,B0.width,B0.height,_0.depth,0,S0,K8,B0.data)}else{if(o0&&s0)$.texStorage2D(J.TEXTURE_2D,L0,J8,n0[0].width,n0[0].height);for(let H0=0,D0=n0.length;H0<D0;H0++)if(B0=n0[H0],A.format!==l6)if(S0!==null)if(o0){if(i)$.compressedTexSubImage2D(J.TEXTURE_2D,H0,0,0,B0.width,B0.height,S0,B0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,H0,J8,B0.width,B0.height,0,B0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(o0){if(i)$.texSubImage2D(J.TEXTURE_2D,H0,0,0,B0.width,B0.height,S0,K8,B0.data)}else $.texImage2D(J.TEXTURE_2D,H0,J8,B0.width,B0.height,0,S0,K8,B0.data)}else if(A.isDataArrayTexture)if(o0){if(s0)$.texStorage3D(J.TEXTURE_2D_ARRAY,L0,J8,_0.width,_0.height,_0.depth);if(i)if(A.layerUpdates.size>0){let H0=vZ(_0.width,_0.height,A.format,A.type);for(let D0 of A.layerUpdates){let f0=_0.data.subarray(D0*H0/_0.data.BYTES_PER_ELEMENT,(D0+1)*H0/_0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,D0,_0.width,_0.height,1,S0,K8,f0)}A.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,_0.width,_0.height,_0.depth,S0,K8,_0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,J8,_0.width,_0.height,_0.depth,0,S0,K8,_0.data);else if(A.isData3DTexture)if(o0){if(s0)$.texStorage3D(J.TEXTURE_3D,L0,J8,_0.width,_0.height,_0.depth);if(i)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,_0.width,_0.height,_0.depth,S0,K8,_0.data)}else $.texImage3D(J.TEXTURE_3D,0,J8,_0.width,_0.height,_0.depth,0,S0,K8,_0.data);else if(A.isFramebufferTexture){if(s0)if(o0)$.texStorage2D(J.TEXTURE_2D,L0,J8,_0.width,_0.height);else{let{width:H0,height:D0}=_0;for(let f0=0;f0<L0;f0++)$.texImage2D(J.TEXTURE_2D,f0,J8,H0,D0,0,S0,K8,null),H0>>=1,D0>>=1}}else if(n0.length>0){if(o0&&s0){let H0=Y0(n0[0]);$.texStorage2D(J.TEXTURE_2D,L0,J8,H0.width,H0.height)}for(let H0=0,D0=n0.length;H0<D0;H0++)if(B0=n0[H0],o0){if(i)$.texSubImage2D(J.TEXTURE_2D,H0,0,0,S0,K8,B0)}else $.texImage2D(J.TEXTURE_2D,H0,J8,S0,K8,B0);A.generateMipmaps=!1}else if(o0){if(s0){let H0=Y0(_0);$.texStorage2D(J.TEXTURE_2D,L0,J8,H0.width,H0.height)}if(i)$.texSubImage2D(J.TEXTURE_2D,0,0,0,S0,K8,_0)}else $.texImage2D(J.TEXTURE_2D,0,J8,S0,K8,_0);if(O(A))H(U0);if(g0.__version=X0.version,A.onUpdate)A.onUpdate(A)}j.__version=A.version}function C0(j,A,o){if(A.image.length!==6)return;let U0=K0(j,A),W0=A.source;$.bindTexture(J.TEXTURE_CUBE_MAP,j.__webglTexture,J.TEXTURE0+o);let X0=K.get(W0);if(W0.version!==X0.__version||U0===!0){$.activeTexture(J.TEXTURE0+o);let g0=S8.getPrimaries(S8.workingColorSpace),T0=A.colorSpace===tJ?null:S8.getPrimaries(A.colorSpace),j0=A.colorSpace===tJ||g0===T0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,A.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,A.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,j0);let Q8=A.isCompressedTexture||A.image[0].isCompressedTexture,_0=A.image[0]&&A.image[0].isDataTexture,S0=[];for(let D0=0;D0<6;D0++){if(!Q8&&!_0)S0[D0]=D(A.image[D0],!0,U.maxCubemapSize);else S0[D0]=_0?A.image[D0].image:A.image[D0];S0[D0]=G0(A,S0[D0])}let K8=S0[0],J8=Z.convert(A.format,A.colorSpace),B0=Z.convert(A.type),n0=R(A.internalFormat,J8,B0,A.colorSpace),o0=A.isVideoTexture!==!0,s0=X0.__version===void 0||U0===!0,i=W0.dataReady,L0=T(A,K8);P0(J.TEXTURE_CUBE_MAP,A);let H0;if(Q8){if(o0&&s0)$.texStorage2D(J.TEXTURE_CUBE_MAP,L0,n0,K8.width,K8.height);for(let D0=0;D0<6;D0++){H0=S0[D0].mipmaps;for(let f0=0;f0<H0.length;f0++){let b0=H0[f0];if(A.format!==l6)if(J8!==null)if(o0){if(i)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,f0,0,0,b0.width,b0.height,J8,b0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,f0,n0,b0.width,b0.height,0,b0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(o0){if(i)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,f0,0,0,b0.width,b0.height,J8,B0,b0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,f0,n0,b0.width,b0.height,0,J8,B0,b0.data)}}}else{if(H0=A.mipmaps,o0&&s0){if(H0.length>0)L0++;let D0=Y0(S0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,L0,n0,D0.width,D0.height)}for(let D0=0;D0<6;D0++)if(_0){if(o0){if(i)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,0,0,S0[D0].width,S0[D0].height,J8,B0,S0[D0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,n0,S0[D0].width,S0[D0].height,0,J8,B0,S0[D0].data);for(let f0=0;f0<H0.length;f0++){let t0=H0[f0].image[D0].image;if(o0){if(i)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,f0+1,0,0,t0.width,t0.height,J8,B0,t0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,f0+1,n0,t0.width,t0.height,0,J8,B0,t0.data)}}else{if(o0){if(i)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,0,0,J8,B0,S0[D0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,n0,J8,B0,S0[D0]);for(let f0=0;f0<H0.length;f0++){let b0=H0[f0];if(o0){if(i)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,f0+1,0,0,J8,B0,b0.image[D0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,f0+1,n0,J8,B0,b0.image[D0])}}}if(O(A))H(J.TEXTURE_CUBE_MAP);if(X0.__version=W0.version,A.onUpdate)A.onUpdate(A)}j.__version=A.version}function M0(j,A,o,U0,W0,X0){let g0=Z.convert(o.format,o.colorSpace),T0=Z.convert(o.type),j0=R(o.internalFormat,g0,T0,o.colorSpace),Q8=K.get(A),_0=K.get(o);if(_0.__renderTarget=A,!Q8.__hasExternalTextures){let S0=Math.max(1,A.width>>X0),K8=Math.max(1,A.height>>X0);if(W0===J.TEXTURE_3D||W0===J.TEXTURE_2D_ARRAY)$.texImage3D(W0,X0,j0,S0,K8,A.depth,0,g0,T0,null);else $.texImage2D(W0,X0,j0,S0,K8,0,g0,T0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,j),a(A))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,W0,_0.__webglTexture,0,e(A));else if(W0===J.TEXTURE_2D||W0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&W0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,U0,W0,_0.__webglTexture,X0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function V0(j,A,o){if(J.bindRenderbuffer(J.RENDERBUFFER,j),A.depthBuffer){let U0=A.depthTexture,W0=U0&&U0.isDepthTexture?U0.type:null,X0=_(A.stencilBuffer,W0),g0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,T0=e(A);if(a(A))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,T0,X0,A.width,A.height);else if(o)J.renderbufferStorageMultisample(J.RENDERBUFFER,T0,X0,A.width,A.height);else J.renderbufferStorage(J.RENDERBUFFER,X0,A.width,A.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,g0,J.RENDERBUFFER,j)}else{let U0=A.textures;for(let W0=0;W0<U0.length;W0++){let X0=U0[W0],g0=Z.convert(X0.format,X0.colorSpace),T0=Z.convert(X0.type),j0=R(X0.internalFormat,g0,T0,X0.colorSpace),Q8=e(A);if(o&&a(A)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,Q8,j0,A.width,A.height);else if(a(A))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,Q8,j0,A.width,A.height);else J.renderbufferStorage(J.RENDERBUFFER,j0,A.width,A.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function z0(j,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,j),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U0=K.get(A.depthTexture);if(U0.__renderTarget=A,!U0.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0;l(A.depthTexture,0);let W0=U0.__webglTexture,X0=e(A);if(A.depthTexture.format===s$)if(a(A))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,W0,0,X0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,W0,0);else if(A.depthTexture.format===gQ)if(a(A))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,W0,0,X0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,W0,0);else throw new Error("Unknown depthTexture format")}function y0(j){let A=K.get(j),o=j.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==j.depthTexture){let U0=j.depthTexture;if(A.__depthDisposeCallback)A.__depthDisposeCallback();if(U0){let W0=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,U0.removeEventListener("dispose",W0)};U0.addEventListener("dispose",W0),A.__depthDisposeCallback=W0}A.__boundDepthTexture=U0}if(j.depthTexture&&!A.__autoAllocateDepthBuffer){if(o)throw new Error("target.depthTexture not supported in Cube render targets");z0(A.__webglFramebuffer,j)}else if(o){A.__webglDepthbuffer=[];for(let U0=0;U0<6;U0++)if($.bindFramebuffer(J.FRAMEBUFFER,A.__webglFramebuffer[U0]),A.__webglDepthbuffer[U0]===void 0)A.__webglDepthbuffer[U0]=J.createRenderbuffer(),V0(A.__webglDepthbuffer[U0],j,!1);else{let W0=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=A.__webglDepthbuffer[U0];J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,W0,J.RENDERBUFFER,X0)}}else if($.bindFramebuffer(J.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=J.createRenderbuffer(),V0(A.__webglDepthbuffer,j,!1);else{let U0=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,W0=A.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,W0),J.framebufferRenderbuffer(J.FRAMEBUFFER,U0,J.RENDERBUFFER,W0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function g(j,A,o){let U0=K.get(j);if(A!==void 0)M0(U0.__webglFramebuffer,j,j.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(o!==void 0)y0(j)}function b(j){let A=j.texture,o=K.get(j),U0=K.get(A);j.addEventListener("dispose",k);let W0=j.textures,X0=j.isWebGLCubeRenderTarget===!0,g0=W0.length>1;if(!g0){if(U0.__webglTexture===void 0)U0.__webglTexture=J.createTexture();U0.__version=A.version,N.memory.textures++}if(X0){o.__webglFramebuffer=[];for(let T0=0;T0<6;T0++)if(A.mipmaps&&A.mipmaps.length>0){o.__webglFramebuffer[T0]=[];for(let j0=0;j0<A.mipmaps.length;j0++)o.__webglFramebuffer[T0][j0]=J.createFramebuffer()}else o.__webglFramebuffer[T0]=J.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){o.__webglFramebuffer=[];for(let T0=0;T0<A.mipmaps.length;T0++)o.__webglFramebuffer[T0]=J.createFramebuffer()}else o.__webglFramebuffer=J.createFramebuffer();if(g0)for(let T0=0,j0=W0.length;T0<j0;T0++){let Q8=K.get(W0[T0]);if(Q8.__webglTexture===void 0)Q8.__webglTexture=J.createTexture(),N.memory.textures++}if(j.samples>0&&a(j)===!1){o.__webglMultisampledFramebuffer=J.createFramebuffer(),o.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let T0=0;T0<W0.length;T0++){let j0=W0[T0];o.__webglColorRenderbuffer[T0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,o.__webglColorRenderbuffer[T0]);let Q8=Z.convert(j0.format,j0.colorSpace),_0=Z.convert(j0.type),S0=R(j0.internalFormat,Q8,_0,j0.colorSpace,j.isXRRenderTarget===!0),K8=e(j);J.renderbufferStorageMultisample(J.RENDERBUFFER,K8,S0,j.width,j.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+T0,J.RENDERBUFFER,o.__webglColorRenderbuffer[T0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),j.depthBuffer)o.__webglDepthRenderbuffer=J.createRenderbuffer(),V0(o.__webglDepthRenderbuffer,j,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(X0){$.bindTexture(J.TEXTURE_CUBE_MAP,U0.__webglTexture),P0(J.TEXTURE_CUBE_MAP,A);for(let T0=0;T0<6;T0++)if(A.mipmaps&&A.mipmaps.length>0)for(let j0=0;j0<A.mipmaps.length;j0++)M0(o.__webglFramebuffer[T0][j0],j,A,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+T0,j0);else M0(o.__webglFramebuffer[T0],j,A,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+T0,0);if(O(A))H(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(g0){for(let T0=0,j0=W0.length;T0<j0;T0++){let Q8=W0[T0],_0=K.get(Q8);if($.bindTexture(J.TEXTURE_2D,_0.__webglTexture),P0(J.TEXTURE_2D,Q8),M0(o.__webglFramebuffer,j,Q8,J.COLOR_ATTACHMENT0+T0,J.TEXTURE_2D,0),O(Q8))H(J.TEXTURE_2D)}$.unbindTexture()}else{let T0=J.TEXTURE_2D;if(j.isWebGL3DRenderTarget||j.isWebGLArrayRenderTarget)T0=j.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(T0,U0.__webglTexture),P0(T0,A),A.mipmaps&&A.mipmaps.length>0)for(let j0=0;j0<A.mipmaps.length;j0++)M0(o.__webglFramebuffer[j0],j,A,J.COLOR_ATTACHMENT0,T0,j0);else M0(o.__webglFramebuffer,j,A,J.COLOR_ATTACHMENT0,T0,0);if(O(A))H(T0);$.unbindTexture()}if(j.depthBuffer)y0(j)}function S(j){let A=j.textures;for(let o=0,U0=A.length;o<U0;o++){let W0=A[o];if(O(W0)){let X0=I(j),g0=K.get(W0).__webglTexture;$.bindTexture(X0,g0),H(X0),$.unbindTexture()}}}let L=[],m=[];function c(j){if(j.samples>0){if(a(j)===!1){let{textures:A,width:o,height:U0}=j,W0=J.COLOR_BUFFER_BIT,X0=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,g0=K.get(j),T0=A.length>1;if(T0)for(let j0=0;j0<A.length;j0++)$.bindFramebuffer(J.FRAMEBUFFER,g0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+j0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,g0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+j0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,g0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,g0.__webglFramebuffer);for(let j0=0;j0<A.length;j0++){if(j.resolveDepthBuffer){if(j.depthBuffer)W0|=J.DEPTH_BUFFER_BIT;if(j.stencilBuffer&&j.resolveStencilBuffer)W0|=J.STENCIL_BUFFER_BIT}if(T0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,g0.__webglColorRenderbuffer[j0]);let Q8=K.get(A[j0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Q8,0)}if(J.blitFramebuffer(0,0,o,U0,0,0,o,U0,W0,J.NEAREST),q===!0){if(L.length=0,m.length=0,L.push(J.COLOR_ATTACHMENT0+j0),j.depthBuffer&&j.resolveDepthBuffer===!1)L.push(X0),m.push(X0),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,m);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,L)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),T0)for(let j0=0;j0<A.length;j0++){$.bindFramebuffer(J.FRAMEBUFFER,g0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+j0,J.RENDERBUFFER,g0.__webglColorRenderbuffer[j0]);let Q8=K.get(A[j0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,g0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+j0,J.TEXTURE_2D,Q8,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,g0.__webglMultisampledFramebuffer)}else if(j.depthBuffer&&j.resolveDepthBuffer===!1&&q){let A=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[A])}}}function e(j){return Math.min(U.maxSamples,j.samples)}function a(j){let A=K.get(j);return j.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function E0(j){let A=N.render.frame;if(W.get(j)!==A)W.set(j,A),j.update()}function G0(j,A){let{colorSpace:o,format:U0,type:W0}=j;if(j.isCompressedTexture===!0||j.isVideoTexture===!0)return A;if(o!==eJ&&o!==tJ)if(S8.getTransfer(o)===Q9){if(U0!==l6||W0!==fJ)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",o);return A}function Y0(j){if(typeof HTMLImageElement!=="undefined"&&j instanceof HTMLImageElement)X.width=j.naturalWidth||j.width,X.height=j.naturalHeight||j.height;else if(typeof VideoFrame!=="undefined"&&j instanceof VideoFrame)X.width=j.displayWidth,X.height=j.displayHeight;else X.width=j.width,X.height=j.height;return X}this.allocateTextureUnit=h,this.resetTextureUnits=p,this.setTexture2D=l,this.setTexture2DArray=s,this.setTexture3D=Q0,this.setTextureCube=r,this.rebindTextures=g,this.setupRenderTarget=b,this.updateRenderTargetMipmap=S,this.updateMultisampleRenderTarget=c,this.setupDepthRenderbuffer=y0,this.setupFrameBufferTexture=M0,this.useMultisampledRTT=a}function rV(J,Q){function $(K,U=tJ){let Z,N=S8.getTransfer(U);if(K===fJ)return J.UNSIGNED_BYTE;if(K===IU)return J.UNSIGNED_SHORT_4_4_4_4;if(K===BU)return J.UNSIGNED_SHORT_5_5_5_1;if(K===C1)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===P1)return J.BYTE;if(K===A1)return J.SHORT;if(K===xQ)return J.UNSIGNED_SHORT;if(K===kU)return J.INT;if(K===c7)return J.UNSIGNED_INT;if(K===P6)return J.FLOAT;if(K===d6)return J.HALF_FLOAT;if(K===T1)return J.ALPHA;if(K===w1)return J.RGB;if(K===l6)return J.RGBA;if(K===j1)return J.LUMINANCE;if(K===S1)return J.LUMINANCE_ALPHA;if(K===s$)return J.DEPTH_COMPONENT;if(K===gQ)return J.DEPTH_STENCIL;if(K===y1)return J.RED;if(K===PU)return J.RED_INTEGER;if(K===v1)return J.RG;if(K===AU)return J.RG_INTEGER;if(K===CU)return J.RGBA_INTEGER;if(K===i$||K===o$||K===r$||K===a$)if(N===Q9)if(Z=Q.get("WEBGL_compressed_texture_s3tc_srgb"),Z!==null){if(K===i$)return Z.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===o$)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===r$)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===a$)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Z=Q.get("WEBGL_compressed_texture_s3tc"),Z!==null){if(K===i$)return Z.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===o$)return Z.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===r$)return Z.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===a$)return Z.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===TU||K===wU||K===jU||K===SU)if(Z=Q.get("WEBGL_compressed_texture_pvrtc"),Z!==null){if(K===TU)return Z.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===wU)return Z.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===jU)return Z.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===SU)return Z.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===yU||K===vU||K===fU)if(Z=Q.get("WEBGL_compressed_texture_etc"),Z!==null){if(K===yU||K===vU)return N===Q9?Z.COMPRESSED_SRGB8_ETC2:Z.COMPRESSED_RGB8_ETC2;if(K===fU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Z.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(K===bU||K===xU||K===gU||K===hU||K===pU||K===uU||K===mU||K===dU||K===lU||K===cU||K===nU||K===sU||K===iU||K===oU)if(Z=Q.get("WEBGL_compressed_texture_astc"),Z!==null){if(K===bU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Z.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===xU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Z.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===gU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Z.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===hU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Z.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===pU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Z.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===uU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Z.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===mU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Z.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===dU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Z.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===lU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Z.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===cU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Z.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===nU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Z.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===sU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Z.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===iU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Z.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===oU)return N===Q9?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Z.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===t$||K===rU||K===aU)if(Z=Q.get("EXT_texture_compression_bptc"),Z!==null){if(K===t$)return N===Q9?Z.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Z.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===rU)return Z.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===aU)return Z.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===f1||K===tU||K===eU||K===JZ)if(Z=Q.get("EXT_texture_compression_rgtc"),Z!==null){if(K===t$)return Z.COMPRESSED_RED_RGTC1_EXT;if(K===tU)return Z.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===eU)return Z.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===JZ)return Z.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===n7)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var aV={type:"move"};class LK{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new x0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new x0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new f,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new f;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new x0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new f,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new f;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,U=null,Z=null,N=this._targetRay,Y=this._grip,q=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(q&&J.hand){Z=!0;for(let G of J.hand.values()){let D=Q.getJointPose(G,$),O=this._getHandJoint(q,G);if(D!==null)O.matrix.fromArray(D.transform.matrix),O.matrix.decompose(O.position,O.rotation,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=D.radius;O.visible=D!==null}let X=q.joints["index-finger-tip"],W=q.joints["thumb-tip"],V=X.position.distanceTo(W.position),E=0.02,F=0.005;if(q.inputState.pinching&&V>E+F)q.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!q.inputState.pinching&&V<=E-F)q.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(U=Q.getPose(J.gripSpace,$),U!==null){if(Y.matrix.fromArray(U.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,U.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(U.linearVelocity);else Y.hasLinearVelocity=!1;if(U.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(U.angularVelocity);else Y.hasAngularVelocity=!1}}if(N!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&U!==null)K=U;if(K!==null){if(N.matrix.fromArray(K.transform.matrix),N.matrix.decompose(N.position,N.rotation,N.scale),N.matrixWorldNeedsUpdate=!0,K.linearVelocity)N.hasLinearVelocity=!0,N.linearVelocity.copy(K.linearVelocity);else N.hasLinearVelocity=!1;if(K.angularVelocity)N.hasAngularVelocity=!0,N.angularVelocity.copy(K.angularVelocity);else N.hasAngularVelocity=!1;this.dispatchEvent(aV)}}}if(N!==null)N.visible=K!==null;if(Y!==null)Y.visible=U!==null;if(q!==null)q.visible=Z!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new x0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var tV=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eV=`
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

}`;class uq{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let K=new h9,U=J.properties.get(K);if(U.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=K}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new c6({vertexShader:tV,fragmentShader:eV,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new w(new A8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mq extends DJ{constructor(J,Q){super();let $=this,K=null,U=1,Z=null,N="local-floor",Y=1,q=null,X=null,W=null,V=null,E=null,F=null,G=new uq,D=Q.getContextAttributes(),O=null,H=null,I=[],R=[],_=new A0,T=null,B=new v9;B.viewport=new c8;let k=new v9;k.viewport=new c8;let C=[B,k],z=new jZ,M=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K0){let N0=I[K0];if(N0===void 0)N0=new LK,I[K0]=N0;return N0.getTargetRaySpace()},this.getControllerGrip=function(K0){let N0=I[K0];if(N0===void 0)N0=new LK,I[K0]=N0;return N0.getGripSpace()},this.getHand=function(K0){let N0=I[K0];if(N0===void 0)N0=new LK,I[K0]=N0;return N0.getHandSpace()};function p(K0){let N0=R.indexOf(K0.inputSource);if(N0===-1)return;let C0=I[N0];if(C0!==void 0)C0.update(K0.inputSource,K0.frame,q||Z),C0.dispatchEvent({type:K0.type,data:K0.inputSource})}function h(){K.removeEventListener("select",p),K.removeEventListener("selectstart",p),K.removeEventListener("selectend",p),K.removeEventListener("squeeze",p),K.removeEventListener("squeezestart",p),K.removeEventListener("squeezeend",p),K.removeEventListener("end",h),K.removeEventListener("inputsourceschange",d);for(let K0=0;K0<I.length;K0++){let N0=R[K0];if(N0===null)continue;R[K0]=null,I[K0].disconnect(N0)}M=null,y=null,G.reset(),J.setRenderTarget(O),E=null,V=null,W=null,K=null,H=null,P0.stop(),$.isPresenting=!1,J.setPixelRatio(T),J.setSize(_.width,_.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K0){if(U=K0,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K0){if(N=K0,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return q||Z},this.setReferenceSpace=function(K0){q=K0},this.getBaseLayer=function(){return V!==null?V:E},this.getBinding=function(){return W},this.getFrame=function(){return F},this.getSession=function(){return K},this.setSession=async function(K0){if(K=K0,K!==null){if(O=J.getRenderTarget(),K.addEventListener("select",p),K.addEventListener("selectstart",p),K.addEventListener("selectend",p),K.addEventListener("squeeze",p),K.addEventListener("squeezestart",p),K.addEventListener("squeezeend",p),K.addEventListener("end",h),K.addEventListener("inputsourceschange",d),D.xrCompatible!==!0)await Q.makeXRCompatible();if(T=J.getPixelRatio(),J.getSize(_),!(K.enabledFeatures!==void 0&&K.enabledFeatures.includes("layers"))){let C0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:U};E=new XRWebGLLayer(K,Q,C0),K.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),H=new RJ(E.framebufferWidth,E.framebufferHeight,{format:l6,type:fJ,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil})}else{let C0=null,M0=null,V0=null;if(D.depth)V0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,C0=D.stencil?gQ:s$,M0=D.stencil?n7:c7;let z0={colorFormat:Q.RGBA8,depthFormat:V0,scaleFactor:U};W=new XRWebGLBinding(K,Q),V=W.createProjectionLayer(z0),K.updateRenderState({layers:[V]}),J.setPixelRatio(1),J.setSize(V.textureWidth,V.textureHeight,!1),H=new RJ(V.textureWidth,V.textureHeight,{format:l6,type:fJ,depthTexture:new ZK(V.textureWidth,V.textureHeight,M0,void 0,void 0,void 0,void 0,void 0,void 0,C0),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:V.ignoreDepthValues===!1})}H.isXRRenderTarget=!0,this.setFoveation(Y),q=null,Z=await K.requestReferenceSpace(N),P0.setContext(K),P0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return G.getDepthTexture()};function d(K0){for(let N0=0;N0<K0.removed.length;N0++){let C0=K0.removed[N0],M0=R.indexOf(C0);if(M0>=0)R[M0]=null,I[M0].disconnect(C0)}for(let N0=0;N0<K0.added.length;N0++){let C0=K0.added[N0],M0=R.indexOf(C0);if(M0===-1){for(let z0=0;z0<I.length;z0++)if(z0>=R.length){R.push(C0),M0=z0;break}else if(R[z0]===null){R[z0]=C0,M0=z0;break}if(M0===-1)break}let V0=I[M0];if(V0)V0.connect(C0)}}let l=new f,s=new f;function Q0(K0,N0,C0){l.setFromMatrixPosition(N0.matrixWorld),s.setFromMatrixPosition(C0.matrixWorld);let M0=l.distanceTo(s),V0=N0.projectionMatrix.elements,z0=C0.projectionMatrix.elements,y0=V0[14]/(V0[10]-1),g=V0[14]/(V0[10]+1),b=(V0[9]+1)/V0[5],S=(V0[9]-1)/V0[5],L=(V0[8]-1)/V0[0],m=(z0[8]+1)/z0[0],c=y0*L,e=y0*m,a=M0/(-L+m),E0=a*-L;if(N0.matrixWorld.decompose(K0.position,K0.quaternion,K0.scale),K0.translateX(E0),K0.translateZ(a),K0.matrixWorld.compose(K0.position,K0.quaternion,K0.scale),K0.matrixWorldInverse.copy(K0.matrixWorld).invert(),V0[10]===-1)K0.projectionMatrix.copy(N0.projectionMatrix),K0.projectionMatrixInverse.copy(N0.projectionMatrixInverse);else{let G0=y0+a,Y0=g+a,j=c-E0,A=e+(M0-E0),o=b*g/Y0*G0,U0=S*g/Y0*G0;K0.projectionMatrix.makePerspective(j,A,o,U0,G0,Y0),K0.projectionMatrixInverse.copy(K0.projectionMatrix).invert()}}function r(K0,N0){if(N0===null)K0.matrixWorld.copy(K0.matrix);else K0.matrixWorld.multiplyMatrices(N0.matrixWorld,K0.matrix);K0.matrixWorldInverse.copy(K0.matrixWorld).invert()}this.updateCamera=function(K0){if(K===null)return;let{near:N0,far:C0}=K0;if(G.texture!==null){if(G.depthNear>0)N0=G.depthNear;if(G.depthFar>0)C0=G.depthFar}if(z.near=k.near=B.near=N0,z.far=k.far=B.far=C0,M!==z.near||y!==z.far)K.updateRenderState({depthNear:z.near,depthFar:z.far}),M=z.near,y=z.far;B.layers.mask=K0.layers.mask|2,k.layers.mask=K0.layers.mask|4,z.layers.mask=B.layers.mask|k.layers.mask;let M0=K0.parent,V0=z.cameras;r(z,M0);for(let z0=0;z0<V0.length;z0++)r(V0[z0],M0);if(V0.length===2)Q0(z,B,k);else z.projectionMatrix.copy(B.projectionMatrix);F0(K0,z,M0)};function F0(K0,N0,C0){if(C0===null)K0.matrix.copy(N0.matrixWorld);else K0.matrix.copy(C0.matrixWorld),K0.matrix.invert(),K0.matrix.multiply(N0.matrixWorld);if(K0.matrix.decompose(K0.position,K0.quaternion,K0.scale),K0.updateMatrixWorld(!0),K0.projectionMatrix.copy(N0.projectionMatrix),K0.projectionMatrixInverse.copy(N0.projectionMatrixInverse),K0.isPerspectiveCamera)K0.fov=oJ*2*Math.atan(1/K0.projectionMatrix.elements[5]),K0.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(V===null&&E===null)return;return Y},this.setFoveation=function(K0){if(Y=K0,V!==null)V.fixedFoveation=K0;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=K0},this.hasDepthSensing=function(){return G.texture!==null},this.getDepthSensingMesh=function(){return G.getMesh(z)};let O0=null;function R0(K0,N0){if(X=N0.getViewerPose(q||Z),F=N0,X!==null){let C0=X.views;if(E!==null)J.setRenderTargetFramebuffer(H,E.framebuffer),J.setRenderTarget(H);let M0=!1;if(C0.length!==z.cameras.length)z.cameras.length=0,M0=!0;for(let z0=0;z0<C0.length;z0++){let y0=C0[z0],g=null;if(E!==null)g=E.getViewport(y0);else{let S=W.getViewSubImage(V,y0);if(g=S.viewport,z0===0)J.setRenderTargetTextures(H,S.colorTexture,V.ignoreDepthValues?void 0:S.depthStencilTexture),J.setRenderTarget(H)}let b=C[z0];if(b===void 0)b=new v9,b.layers.enable(z0),b.viewport=new c8,C[z0]=b;if(b.matrix.fromArray(y0.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.projectionMatrix.fromArray(y0.projectionMatrix),b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),b.viewport.set(g.x,g.y,g.width,g.height),z0===0)z.matrix.copy(b.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if(M0===!0)z.cameras.push(b)}let V0=K.enabledFeatures;if(V0&&V0.includes("depth-sensing")){let z0=W.getDepthInformation(C0[0]);if(z0&&z0.isValid&&z0.texture)G.init(J,z0,K.renderState)}}for(let C0=0;C0<I.length;C0++){let M0=R[C0],V0=I[C0];if(M0!==null&&V0!==void 0)V0.update(M0,N0,q||Z)}if(O0)O0(K0,N0);if(N0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:N0});F=null}let P0=new jq;P0.setAnimationLoop(R0),this.setAnimationLoop=function(K0){O0=K0},this.dispose=function(){}}}var E7=new f6,JO=new f8;function QO(J,Q){function $(O,H){if(O.matrixAutoUpdate===!0)O.updateMatrix();H.value.copy(O.matrix)}function K(O,H){if(H.color.getRGB(O.fogColor.value,EZ(J)),H.isFog)O.fogNear.value=H.near,O.fogFar.value=H.far;else if(H.isFogExp2)O.fogDensity.value=H.density}function U(O,H,I,R,_){if(H.isMeshBasicMaterial)Z(O,H);else if(H.isMeshLambertMaterial)Z(O,H);else if(H.isMeshToonMaterial)Z(O,H),V(O,H);else if(H.isMeshPhongMaterial)Z(O,H),W(O,H);else if(H.isMeshStandardMaterial){if(Z(O,H),E(O,H),H.isMeshPhysicalMaterial)F(O,H,_)}else if(H.isMeshMatcapMaterial)Z(O,H),G(O,H);else if(H.isMeshDepthMaterial)Z(O,H);else if(H.isMeshDistanceMaterial)Z(O,H),D(O,H);else if(H.isMeshNormalMaterial)Z(O,H);else if(H.isLineBasicMaterial){if(N(O,H),H.isLineDashedMaterial)Y(O,H)}else if(H.isPointsMaterial)q(O,H,I,R);else if(H.isSpriteMaterial)X(O,H);else if(H.isShadowMaterial)O.color.value.copy(H.color),O.opacity.value=H.opacity;else if(H.isShaderMaterial)H.uniformsNeedUpdate=!1}function Z(O,H){if(O.opacity.value=H.opacity,H.color)O.diffuse.value.copy(H.color);if(H.emissive)O.emissive.value.copy(H.emissive).multiplyScalar(H.emissiveIntensity);if(H.map)O.map.value=H.map,$(H.map,O.mapTransform);if(H.alphaMap)O.alphaMap.value=H.alphaMap,$(H.alphaMap,O.alphaMapTransform);if(H.bumpMap){if(O.bumpMap.value=H.bumpMap,$(H.bumpMap,O.bumpMapTransform),O.bumpScale.value=H.bumpScale,H.side===U6)O.bumpScale.value*=-1}if(H.normalMap){if(O.normalMap.value=H.normalMap,$(H.normalMap,O.normalMapTransform),O.normalScale.value.copy(H.normalScale),H.side===U6)O.normalScale.value.negate()}if(H.displacementMap)O.displacementMap.value=H.displacementMap,$(H.displacementMap,O.displacementMapTransform),O.displacementScale.value=H.displacementScale,O.displacementBias.value=H.displacementBias;if(H.emissiveMap)O.emissiveMap.value=H.emissiveMap,$(H.emissiveMap,O.emissiveMapTransform);if(H.specularMap)O.specularMap.value=H.specularMap,$(H.specularMap,O.specularMapTransform);if(H.alphaTest>0)O.alphaTest.value=H.alphaTest;let I=Q.get(H),R=I.envMap,_=I.envMapRotation;if(R){if(O.envMap.value=R,E7.copy(_),E7.x*=-1,E7.y*=-1,E7.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)E7.y*=-1,E7.z*=-1;O.envMapRotation.value.setFromMatrix4(JO.makeRotationFromEuler(E7)),O.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,O.reflectivity.value=H.reflectivity,O.ior.value=H.ior,O.refractionRatio.value=H.refractionRatio}if(H.lightMap)O.lightMap.value=H.lightMap,O.lightMapIntensity.value=H.lightMapIntensity,$(H.lightMap,O.lightMapTransform);if(H.aoMap)O.aoMap.value=H.aoMap,O.aoMapIntensity.value=H.aoMapIntensity,$(H.aoMap,O.aoMapTransform)}function N(O,H){if(O.diffuse.value.copy(H.color),O.opacity.value=H.opacity,H.map)O.map.value=H.map,$(H.map,O.mapTransform)}function Y(O,H){O.dashSize.value=H.dashSize,O.totalSize.value=H.dashSize+H.gapSize,O.scale.value=H.scale}function q(O,H,I,R){if(O.diffuse.value.copy(H.color),O.opacity.value=H.opacity,O.size.value=H.size*I,O.scale.value=R*0.5,H.map)O.map.value=H.map,$(H.map,O.uvTransform);if(H.alphaMap)O.alphaMap.value=H.alphaMap,$(H.alphaMap,O.alphaMapTransform);if(H.alphaTest>0)O.alphaTest.value=H.alphaTest}function X(O,H){if(O.diffuse.value.copy(H.color),O.opacity.value=H.opacity,O.rotation.value=H.rotation,H.map)O.map.value=H.map,$(H.map,O.mapTransform);if(H.alphaMap)O.alphaMap.value=H.alphaMap,$(H.alphaMap,O.alphaMapTransform);if(H.alphaTest>0)O.alphaTest.value=H.alphaTest}function W(O,H){O.specular.value.copy(H.specular),O.shininess.value=Math.max(H.shininess,0.0001)}function V(O,H){if(H.gradientMap)O.gradientMap.value=H.gradientMap}function E(O,H){if(O.metalness.value=H.metalness,H.metalnessMap)O.metalnessMap.value=H.metalnessMap,$(H.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=H.roughness,H.roughnessMap)O.roughnessMap.value=H.roughnessMap,$(H.roughnessMap,O.roughnessMapTransform);if(H.envMap)O.envMapIntensity.value=H.envMapIntensity}function F(O,H,I){if(O.ior.value=H.ior,H.sheen>0){if(O.sheenColor.value.copy(H.sheenColor).multiplyScalar(H.sheen),O.sheenRoughness.value=H.sheenRoughness,H.sheenColorMap)O.sheenColorMap.value=H.sheenColorMap,$(H.sheenColorMap,O.sheenColorMapTransform);if(H.sheenRoughnessMap)O.sheenRoughnessMap.value=H.sheenRoughnessMap,$(H.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(H.clearcoat>0){if(O.clearcoat.value=H.clearcoat,O.clearcoatRoughness.value=H.clearcoatRoughness,H.clearcoatMap)O.clearcoatMap.value=H.clearcoatMap,$(H.clearcoatMap,O.clearcoatMapTransform);if(H.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=H.clearcoatRoughnessMap,$(H.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(H.clearcoatNormalMap){if(O.clearcoatNormalMap.value=H.clearcoatNormalMap,$(H.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(H.clearcoatNormalScale),H.side===U6)O.clearcoatNormalScale.value.negate()}}if(H.dispersion>0)O.dispersion.value=H.dispersion;if(H.iridescence>0){if(O.iridescence.value=H.iridescence,O.iridescenceIOR.value=H.iridescenceIOR,O.iridescenceThicknessMinimum.value=H.iridescenceThicknessRange[0],O.iridescenceThicknessMaximum.value=H.iridescenceThicknessRange[1],H.iridescenceMap)O.iridescenceMap.value=H.iridescenceMap,$(H.iridescenceMap,O.iridescenceMapTransform);if(H.iridescenceThicknessMap)O.iridescenceThicknessMap.value=H.iridescenceThicknessMap,$(H.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(H.transmission>0){if(O.transmission.value=H.transmission,O.transmissionSamplerMap.value=I.texture,O.transmissionSamplerSize.value.set(I.width,I.height),H.transmissionMap)O.transmissionMap.value=H.transmissionMap,$(H.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=H.thickness,H.thicknessMap)O.thicknessMap.value=H.thicknessMap,$(H.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=H.attenuationDistance,O.attenuationColor.value.copy(H.attenuationColor)}if(H.anisotropy>0){if(O.anisotropyVector.value.set(H.anisotropy*Math.cos(H.anisotropyRotation),H.anisotropy*Math.sin(H.anisotropyRotation)),H.anisotropyMap)O.anisotropyMap.value=H.anisotropyMap,$(H.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=H.specularIntensity,O.specularColor.value.copy(H.specularColor),H.specularColorMap)O.specularColorMap.value=H.specularColorMap,$(H.specularColorMap,O.specularColorMapTransform);if(H.specularIntensityMap)O.specularIntensityMap.value=H.specularIntensityMap,$(H.specularIntensityMap,O.specularIntensityMapTransform)}function G(O,H){if(H.matcap)O.matcap.value=H.matcap}function D(O,H){let I=Q.get(H).light;O.referencePosition.value.setFromMatrixPosition(I.matrixWorld),O.nearDistance.value=I.shadow.camera.near,O.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:U}}function $O(J,Q,$,K){let U={},Z={},N=[],Y=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function q(I,R){let _=R.program;K.uniformBlockBinding(I,_)}function X(I,R){let _=U[I.id];if(_===void 0)G(I),_=W(I),U[I.id]=_,I.addEventListener("dispose",O);let T=R.program;K.updateUBOMapping(I,T);let B=Q.render.frame;if(Z[I.id]!==B)E(I),Z[I.id]=B}function W(I){let R=V();I.__bindingPointIndex=R;let _=J.createBuffer(),T=I.__size,B=I.usage;return J.bindBuffer(J.UNIFORM_BUFFER,_),J.bufferData(J.UNIFORM_BUFFER,T,B),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,R,_),_}function V(){for(let I=0;I<Y;I++)if(N.indexOf(I)===-1)return N.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(I){let R=U[I.id],_=I.uniforms,T=I.__cache;J.bindBuffer(J.UNIFORM_BUFFER,R);for(let B=0,k=_.length;B<k;B++){let C=Array.isArray(_[B])?_[B]:[_[B]];for(let z=0,M=C.length;z<M;z++){let y=C[z];if(F(y,B,z,T)===!0){let p=y.__offset,h=Array.isArray(y.value)?y.value:[y.value],d=0;for(let l=0;l<h.length;l++){let s=h[l],Q0=D(s);if(typeof s==="number"||typeof s==="boolean")y.__data[0]=s,J.bufferSubData(J.UNIFORM_BUFFER,p+d,y.__data);else if(s.isMatrix3)y.__data[0]=s.elements[0],y.__data[1]=s.elements[1],y.__data[2]=s.elements[2],y.__data[3]=0,y.__data[4]=s.elements[3],y.__data[5]=s.elements[4],y.__data[6]=s.elements[5],y.__data[7]=0,y.__data[8]=s.elements[6],y.__data[9]=s.elements[7],y.__data[10]=s.elements[8],y.__data[11]=0;else s.toArray(y.__data,d),d+=Q0.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,p,y.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function F(I,R,_,T){let B=I.value,k=R+"_"+_;if(T[k]===void 0){if(typeof B==="number"||typeof B==="boolean")T[k]=B;else T[k]=B.clone();return!0}else{let C=T[k];if(typeof B==="number"||typeof B==="boolean"){if(C!==B)return T[k]=B,!0}else if(C.equals(B)===!1)return C.copy(B),!0}return!1}function G(I){let R=I.uniforms,_=0,T=16;for(let k=0,C=R.length;k<C;k++){let z=Array.isArray(R[k])?R[k]:[R[k]];for(let M=0,y=z.length;M<y;M++){let p=z[M],h=Array.isArray(p.value)?p.value:[p.value];for(let d=0,l=h.length;d<l;d++){let s=h[d],Q0=D(s),r=_%T,F0=r%Q0.boundary,O0=r+F0;if(_+=F0,O0!==0&&T-O0<Q0.storage)_+=T-O0;p.__data=new Float32Array(Q0.storage/Float32Array.BYTES_PER_ELEMENT),p.__offset=_,_+=Q0.storage}}}let B=_%T;if(B>0)_+=T-B;return I.__size=_,I.__cache={},this}function D(I){let R={boundary:0,storage:0};if(typeof I==="number"||typeof I==="boolean")R.boundary=4,R.storage=4;else if(I.isVector2)R.boundary=8,R.storage=8;else if(I.isVector3||I.isColor)R.boundary=16,R.storage=12;else if(I.isVector4)R.boundary=16,R.storage=16;else if(I.isMatrix3)R.boundary=48,R.storage=48;else if(I.isMatrix4)R.boundary=64,R.storage=64;else if(I.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I);return R}function O(I){let R=I.target;R.removeEventListener("dispose",O);let _=N.indexOf(R.__bindingPointIndex);N.splice(_,1),J.deleteBuffer(U[R.id]),delete U[R.id],delete Z[R.id]}function H(){for(let I in U)J.deleteBuffer(U[I]);N=[],U={},Z={}}return{bind:q,update:X,dispose:H}}class dZ{constructor(J={}){let{canvas:Q=s1(),context:$=null,depth:K=!0,stencil:U=!1,alpha:Z=!1,antialias:N=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:q=!1,powerPreference:X="default",failIfMajorPerformanceCaveat:W=!1,reverseDepthBuffer:V=!1}=J;this.isWebGLRenderer=!0;let E;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=$.getContextAttributes().alpha}else E=Z;let F=new Uint32Array(4),G=new Int32Array(4),D=null,O=null,H=[],I=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Z6,this.toneMapping=HJ,this.toneMappingExposure=1;let R=this,_=!1,T=0,B=0,k=null,C=-1,z=null,M=new c8,y=new c8,p=null,h=new N8(0),d=0,l=Q.width,s=Q.height,Q0=1,r=null,F0=null,O0=new c8(0,0,l,s),R0=new c8(0,0,l,s),P0=!1,K0=new mQ,N0=!1,C0=!1;this.transmissionResolutionScale=1;let M0=new f8,V0=new f8,z0=new f,y0=new c8,g={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},b=!1;function S(){return k===null?Q0:1}let L=$;function m(v,t){return Q.getContext(v,t)}try{let v={alpha:!0,depth:K,stencil:U,antialias:N,premultipliedAlpha:Y,preserveDrawingBuffer:q,powerPreference:X,failIfMajorPerformanceCaveat:W};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${n5}`);if(Q.addEventListener("webglcontextlost",H0,!1),Q.addEventListener("webglcontextrestored",D0,!1),Q.addEventListener("webglcontextcreationerror",f0,!1),L===null){if(L=m("webgl2",v),L===null)if(m("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let c,e,a,E0,G0,Y0,j,A,o,U0,W0,X0,g0,T0,j0,Q8,_0,S0,K8,J8,B0,n0,o0,s0;function i(){if(c=new zF(L),c.init(),n0=new rV(L,c),e=new VF(L,c,J,n0),a=new iV(L,c),e.reverseDepthBuffer&&V)a.buffers.depth.setReversed(!0);E0=new LF(L),G0=new fV,Y0=new oV(L,c,a,G0,e,n0,E0),j=new GF(R),A=new RF(R),o=new TX(L),o0=new EF(L,o),U0=new MF(L,o,E0,o0),W0=new IF(L,U0,o,E0),K8=new kF(L,e,Y0),Q8=new OF(G0),X0=new vV(R,j,A,c,e,o0,Q8),g0=new QO(R,G0),T0=new xV,j0=new dV(c),S0=new WF(R,j,A,a,W0,E,Y),_0=new nV(R,W0,e),s0=new $O(L,E0,e,a),J8=new FF(L,c,E0),B0=new _F(L,c,E0),E0.programs=X0.programs,R.capabilities=e,R.extensions=c,R.properties=G0,R.renderLists=T0,R.shadowMap=_0,R.state=a,R.info=E0}i();let L0=new mq(R,L);this.xr=L0,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=c.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=c.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return Q0},this.setPixelRatio=function(v){if(v===void 0)return;Q0=v,this.setSize(l,s,!1)},this.getSize=function(v){return v.set(l,s)},this.setSize=function(v,t,q0=!0){if(L0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(l=v,s=t,Q.width=Math.floor(v*Q0),Q.height=Math.floor(t*Q0),q0===!0)Q.style.width=v+"px",Q.style.height=t+"px";this.setViewport(0,0,v,t)},this.getDrawingBufferSize=function(v){return v.set(l*Q0,s*Q0).floor()},this.setDrawingBufferSize=function(v,t,q0){l=v,s=t,Q0=q0,Q.width=Math.floor(v*q0),Q.height=Math.floor(t*q0),this.setViewport(0,0,v,t)},this.getCurrentViewport=function(v){return v.copy(M)},this.getViewport=function(v){return v.copy(O0)},this.setViewport=function(v,t,q0,Z0){if(v.isVector4)O0.set(v.x,v.y,v.z,v.w);else O0.set(v,t,q0,Z0);a.viewport(M.copy(O0).multiplyScalar(Q0).round())},this.getScissor=function(v){return v.copy(R0)},this.setScissor=function(v,t,q0,Z0){if(v.isVector4)R0.set(v.x,v.y,v.z,v.w);else R0.set(v,t,q0,Z0);a.scissor(y.copy(R0).multiplyScalar(Q0).round())},this.getScissorTest=function(){return P0},this.setScissorTest=function(v){a.setScissorTest(P0=v)},this.setOpaqueSort=function(v){r=v},this.setTransparentSort=function(v){F0=v},this.getClearColor=function(v){return v.copy(S0.getClearColor())},this.setClearColor=function(){S0.setClearColor.apply(S0,arguments)},this.getClearAlpha=function(){return S0.getClearAlpha()},this.setClearAlpha=function(){S0.setClearAlpha.apply(S0,arguments)},this.clear=function(v=!0,t=!0,q0=!0){let Z0=0;if(v){let J0=!1;if(k!==null){let I0=k.texture.format;J0=I0===CU||I0===AU||I0===PU}if(J0){let I0=k.texture.type,w0=I0===fJ||I0===c7||I0===xQ||I0===n7||I0===IU||I0===BU,l0=S0.getClearColor(),d0=S0.getClearAlpha(),r0=l0.r,U8=l0.g,a0=l0.b;if(w0)F[0]=r0,F[1]=U8,F[2]=a0,F[3]=d0,L.clearBufferuiv(L.COLOR,0,F);else G[0]=r0,G[1]=U8,G[2]=a0,G[3]=d0,L.clearBufferiv(L.COLOR,0,G)}else Z0|=L.COLOR_BUFFER_BIT}if(t)Z0|=L.DEPTH_BUFFER_BIT;if(q0)Z0|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);L.clear(Z0)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",H0,!1),Q.removeEventListener("webglcontextrestored",D0,!1),Q.removeEventListener("webglcontextcreationerror",f0,!1),S0.dispose(),T0.dispose(),j0.dispose(),G0.dispose(),j.dispose(),A.dispose(),W0.dispose(),o0.dispose(),s0.dispose(),X0.dispose(),L0.dispose(),L0.removeEventListener("sessionstart",E9),L0.removeEventListener("sessionend",e8),X8.stop()};function H0(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function D0(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let v=E0.autoReset,t=_0.enabled,q0=_0.autoUpdate,Z0=_0.needsUpdate,J0=_0.type;i(),E0.autoReset=v,_0.enabled=t,_0.autoUpdate=q0,_0.needsUpdate=Z0,_0.type=J0}function f0(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function b0(v){let t=v.target;t.removeEventListener("dispose",b0),t0(t)}function t0(v){H8(v),G0.remove(v)}function H8(v){let t=G0.get(v).programs;if(t!==void 0){if(t.forEach(function(q0){X0.releaseProgram(q0)}),v.isShaderMaterial)X0.releaseShaderCache(v)}}this.renderBufferDirect=function(v,t,q0,Z0,J0,I0){if(t===null)t=g;let w0=J0.isMesh&&J0.matrixWorld.determinant()<0,l0=f9(v,t,q0,Z0,J0);a.setMaterial(Z0,w0);let d0=q0.index,r0=1;if(Z0.wireframe===!0){if(d0=U0.getWireframeAttribute(q0),d0===void 0)return;r0=2}let U8=q0.drawRange,a0=q0.attributes.position,W8=U8.start*r0,R8=(U8.start+U8.count)*r0;if(I0!==null)W8=Math.max(W8,I0.start*r0),R8=Math.min(R8,(I0.start+I0.count)*r0);if(d0!==null)W8=Math.max(W8,0),R8=Math.min(R8,d0.count);else if(a0!==void 0&&a0!==null)W8=Math.max(W8,0),R8=Math.min(R8,a0.count);let m8=R8-W8;if(m8<0||m8===1/0)return;o0.setup(J0,Z0,l0,q0,d0);let v8,F8=J8;if(d0!==null)v8=o.get(d0),F8=B0,F8.setIndex(v8);if(J0.isMesh)if(Z0.wireframe===!0)a.setLineWidth(Z0.wireframeLinewidth*S()),F8.setMode(L.LINES);else F8.setMode(L.TRIANGLES);else if(J0.isLine){let e0=Z0.linewidth;if(e0===void 0)e0=1;if(a.setLineWidth(e0*S()),J0.isLineSegments)F8.setMode(L.LINES);else if(J0.isLineLoop)F8.setMode(L.LINE_LOOP);else F8.setMode(L.LINE_STRIP)}else if(J0.isPoints)F8.setMode(L.POINTS);else if(J0.isSprite)F8.setMode(L.TRIANGLES);if(J0.isBatchedMesh)if(J0._multiDrawInstances!==null)F8.renderMultiDrawInstances(J0._multiDrawStarts,J0._multiDrawCounts,J0._multiDrawCount,J0._multiDrawInstances);else if(!c.get("WEBGL_multi_draw")){let{_multiDrawStarts:e0,_multiDrawCounts:K9,_multiDrawCount:L8}=J0,H9=d0?o.get(d0).bytesPerElement:1,b9=G0.get(Z0).currentProgram.getUniforms();for(let M9=0;M9<L8;M9++)b9.setValue(L,"_gl_DrawID",M9),F8.render(e0[M9]/H9,K9[M9])}else F8.renderMultiDraw(J0._multiDrawStarts,J0._multiDrawCounts,J0._multiDrawCount);else if(J0.isInstancedMesh)F8.renderInstances(W8,m8,J0.count);else if(q0.isInstancedBufferGeometry){let e0=q0._maxInstanceCount!==void 0?q0._maxInstanceCount:1/0,K9=Math.min(q0.instanceCount,e0);F8.renderInstances(W8,m8,K9)}else F8.render(W8,m8)};function T8(v,t,q0){if(v.transparent===!0&&v.side===R9&&v.forceSinglePass===!1)v.side=U6,v.needsUpdate=!0,g8(v,t,q0),v.side=b6,v.needsUpdate=!0,g8(v,t,q0),v.side=R9;else g8(v,t,q0)}this.compile=function(v,t,q0=null){if(q0===null)q0=v;if(O=j0.get(q0),O.init(t),I.push(O),q0.traverseVisible(function(J0){if(J0.isLight&&J0.layers.test(t.layers)){if(O.pushLight(J0),J0.castShadow)O.pushShadow(J0)}}),v!==q0)v.traverseVisible(function(J0){if(J0.isLight&&J0.layers.test(t.layers)){if(O.pushLight(J0),J0.castShadow)O.pushShadow(J0)}});O.setupLights();let Z0=new Set;return v.traverse(function(J0){if(!(J0.isMesh||J0.isPoints||J0.isLine||J0.isSprite))return;let I0=J0.material;if(I0)if(Array.isArray(I0))for(let w0=0;w0<I0.length;w0++){let l0=I0[w0];T8(l0,q0,J0),Z0.add(l0)}else T8(I0,q0,J0),Z0.add(I0)}),I.pop(),O=null,Z0},this.compileAsync=function(v,t,q0=null){let Z0=this.compile(v,t,q0);return new Promise((J0)=>{function I0(){if(Z0.forEach(function(w0){if(G0.get(w0).currentProgram.isReady())Z0.delete(w0)}),Z0.size===0){J0(v);return}setTimeout(I0,10)}if(c.get("KHR_parallel_shader_compile")!==null)I0();else setTimeout(I0,10)})};let Y8=null;function x8(v){if(Y8)Y8(v)}function E9(){X8.stop()}function e8(){X8.start()}let X8=new jq;if(X8.setAnimationLoop(x8),typeof self!=="undefined")X8.setContext(self);this.setAnimationLoop=function(v){Y8=v,L0.setAnimationLoop(v),v===null?X8.stop():X8.start()},L0.addEventListener("sessionstart",E9),L0.addEventListener("sessionend",e8),this.render=function(v,t){if(t!==void 0&&t.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(t.parent===null&&t.matrixWorldAutoUpdate===!0)t.updateMatrixWorld();if(L0.enabled===!0&&L0.isPresenting===!0){if(L0.cameraAutoUpdate===!0)L0.updateCamera(t);t=L0.getCamera()}if(v.isScene===!0)v.onBeforeRender(R,v,t,k);if(O=j0.get(v,I.length),O.init(t),I.push(O),V0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),K0.setFromProjectionMatrix(V0),C0=this.localClippingEnabled,N0=Q8.init(this.clippingPlanes,C0),D=T0.get(v,H.length),D.init(),H.push(D),L0.enabled===!0&&L0.isPresenting===!0){let I0=R.xr.getDepthSensingMesh();if(I0!==null)u8(I0,t,-1/0,R.sortObjects)}if(u8(v,t,0,R.sortObjects),D.finish(),R.sortObjects===!0)D.sort(r,F0);if(b=L0.enabled===!1||L0.isPresenting===!1||L0.hasDepthSensing()===!1,b)S0.addToRenderList(D,v);if(this.info.render.frame++,N0===!0)Q8.beginShadows();let q0=O.state.shadowsArray;if(_0.render(q0,v,t),N0===!0)Q8.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:Z0,transmissive:J0}=D;if(O.setupLights(),t.isArrayCamera){let I0=t.cameras;if(J0.length>0)for(let w0=0,l0=I0.length;w0<l0;w0++){let d0=I0[w0];n8(Z0,J0,v,d0)}if(b)S0.render(v);for(let w0=0,l0=I0.length;w0<l0;w0++){let d0=I0[w0];$9(D,v,d0,d0.viewport)}}else{if(J0.length>0)n8(Z0,J0,v,t);if(b)S0.render(v);$9(D,v,t)}if(k!==null&&B===0)Y0.updateMultisampleRenderTarget(k),Y0.updateRenderTargetMipmap(k);if(v.isScene===!0)v.onAfterRender(R,v,t);if(o0.resetDefaultState(),C=-1,z=null,I.pop(),I.length>0){if(O=I[I.length-1],N0===!0)Q8.setGlobalState(R.clippingPlanes,O.state.camera)}else O=null;if(H.pop(),H.length>0)D=H[H.length-1];else D=null};function u8(v,t,q0,Z0){if(v.visible===!1)return;if(v.layers.test(t.layers)){if(v.isGroup)q0=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(t)}else if(v.isLight){if(O.pushLight(v),v.castShadow)O.pushShadow(v)}else if(v.isSprite){if(!v.frustumCulled||K0.intersectsSprite(v)){if(Z0)y0.setFromMatrixPosition(v.matrixWorld).applyMatrix4(V0);let w0=W0.update(v),l0=v.material;if(l0.visible)D.push(v,w0,l0,q0,y0.z,null)}}else if(v.isMesh||v.isLine||v.isPoints){if(!v.frustumCulled||K0.intersectsObject(v)){let w0=W0.update(v),l0=v.material;if(Z0){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();y0.copy(v.boundingSphere.center)}else{if(w0.boundingSphere===null)w0.computeBoundingSphere();y0.copy(w0.boundingSphere.center)}y0.applyMatrix4(v.matrixWorld).applyMatrix4(V0)}if(Array.isArray(l0)){let d0=w0.groups;for(let r0=0,U8=d0.length;r0<U8;r0++){let a0=d0[r0],W8=l0[a0.materialIndex];if(W8&&W8.visible)D.push(v,w0,W8,q0,y0.z,a0)}}else if(l0.visible)D.push(v,w0,l0,q0,y0.z,null)}}}let I0=v.children;for(let w0=0,l0=I0.length;w0<l0;w0++)u8(I0[w0],t,q0,Z0)}function $9(v,t,q0,Z0){let{opaque:J0,transmissive:I0,transparent:w0}=v;if(O.setupLightsView(q0),N0===!0)Q8.setGlobalState(R.clippingPlanes,q0);if(Z0)a.viewport(M.copy(Z0));if(J0.length>0)E8(J0,t,q0);if(I0.length>0)E8(I0,t,q0);if(w0.length>0)E8(w0,t,q0);a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),a.setPolygonOffset(!1)}function n8(v,t,q0,Z0){if((q0.isScene===!0?q0.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[Z0.id]===void 0)O.state.transmissionRenderTarget[Z0.id]=new RJ(1,1,{generateMipmaps:!0,type:c.has("EXT_color_buffer_half_float")||c.has("EXT_color_buffer_float")?d6:fJ,minFilter:l7,samples:4,stencilBuffer:U,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:S8.workingColorSpace});let I0=O.state.transmissionRenderTarget[Z0.id],w0=Z0.viewport||M;I0.setSize(w0.z*R.transmissionResolutionScale,w0.w*R.transmissionResolutionScale);let l0=R.getRenderTarget();if(R.setRenderTarget(I0),R.getClearColor(h),d=R.getClearAlpha(),d<1)R.setClearColor(16777215,0.5);if(R.clear(),b)S0.render(q0);let d0=R.toneMapping;R.toneMapping=HJ;let r0=Z0.viewport;if(Z0.viewport!==void 0)Z0.viewport=void 0;if(O.setupLightsView(Z0),N0===!0)Q8.setGlobalState(R.clippingPlanes,Z0);if(E8(v,q0,Z0),Y0.updateMultisampleRenderTarget(I0),Y0.updateRenderTargetMipmap(I0),c.has("WEBGL_multisampled_render_to_texture")===!1){let U8=!1;for(let a0=0,W8=t.length;a0<W8;a0++){let R8=t[a0],m8=R8.object,v8=R8.geometry,F8=R8.material,e0=R8.group;if(F8.side===R9&&m8.layers.test(Z0.layers)){let K9=F8.side;F8.side=U6,F8.needsUpdate=!0,C8(m8,q0,Z0,v8,F8,e0),F8.side=K9,F8.needsUpdate=!0,U8=!0}}if(U8===!0)Y0.updateMultisampleRenderTarget(I0),Y0.updateRenderTargetMipmap(I0)}if(R.setRenderTarget(l0),R.setClearColor(h,d),r0!==void 0)Z0.viewport=r0;R.toneMapping=d0}function E8(v,t,q0){let Z0=t.isScene===!0?t.overrideMaterial:null;for(let J0=0,I0=v.length;J0<I0;J0++){let w0=v[J0],l0=w0.object,d0=w0.geometry,r0=Z0===null?w0.material:Z0,U8=w0.group;if(l0.layers.test(q0.layers))C8(l0,t,q0,d0,r0,U8)}}function C8(v,t,q0,Z0,J0,I0){if(v.onBeforeRender(R,t,q0,Z0,J0,I0),v.modelViewMatrix.multiplyMatrices(q0.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),J0.onBeforeRender(R,t,q0,Z0,v,I0),J0.transparent===!0&&J0.side===R9&&J0.forceSinglePass===!1)J0.side=U6,J0.needsUpdate=!0,R.renderBufferDirect(q0,t,Z0,J0,v,I0),J0.side=b6,J0.needsUpdate=!0,R.renderBufferDirect(q0,t,Z0,J0,v,I0),J0.side=R9;else R.renderBufferDirect(q0,t,Z0,J0,v,I0);v.onAfterRender(R,t,q0,Z0,J0,I0)}function g8(v,t,q0){if(t.isScene!==!0)t=g;let Z0=G0.get(v),J0=O.state.lights,I0=O.state.shadowsArray,w0=J0.state.version,l0=X0.getParameters(v,J0.state,I0,t,q0),d0=X0.getProgramCacheKey(l0),r0=Z0.programs;if(Z0.environment=v.isMeshStandardMaterial?t.environment:null,Z0.fog=t.fog,Z0.envMap=(v.isMeshStandardMaterial?A:j).get(v.envMap||Z0.environment),Z0.envMapRotation=Z0.environment!==null&&v.envMap===null?t.environmentRotation:v.envMapRotation,r0===void 0)v.addEventListener("dispose",b0),r0=new Map,Z0.programs=r0;let U8=r0.get(d0);if(U8!==void 0){if(Z0.currentProgram===U8&&Z0.lightsStateVersion===w0)return s8(v,l0),U8}else l0.uniforms=X0.getUniforms(v),v.onBeforeCompile(l0,R),U8=X0.acquireProgram(l0,d0),r0.set(d0,U8),Z0.uniforms=l0.uniforms;let a0=Z0.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)a0.clippingPlanes=Q8.uniform;if(s8(v,l0),Z0.needsLights=z9(v),Z0.lightsStateVersion=w0,Z0.needsLights)a0.ambientLightColor.value=J0.state.ambient,a0.lightProbe.value=J0.state.probe,a0.directionalLights.value=J0.state.directional,a0.directionalLightShadows.value=J0.state.directionalShadow,a0.spotLights.value=J0.state.spot,a0.spotLightShadows.value=J0.state.spotShadow,a0.rectAreaLights.value=J0.state.rectArea,a0.ltc_1.value=J0.state.rectAreaLTC1,a0.ltc_2.value=J0.state.rectAreaLTC2,a0.pointLights.value=J0.state.point,a0.pointLightShadows.value=J0.state.pointShadow,a0.hemisphereLights.value=J0.state.hemi,a0.directionalShadowMap.value=J0.state.directionalShadowMap,a0.directionalShadowMatrix.value=J0.state.directionalShadowMatrix,a0.spotShadowMap.value=J0.state.spotShadowMap,a0.spotLightMatrix.value=J0.state.spotLightMatrix,a0.spotLightMap.value=J0.state.spotLightMap,a0.pointShadowMap.value=J0.state.pointShadowMap,a0.pointShadowMatrix.value=J0.state.pointShadowMatrix;return Z0.currentProgram=U8,Z0.uniformsList=null,U8}function j8(v){if(v.uniformsList===null){let t=v.currentProgram.getUniforms();v.uniformsList=iQ.seqWithValue(t.seq,v.uniforms)}return v.uniformsList}function s8(v,t){let q0=G0.get(v);q0.outputColorSpace=t.outputColorSpace,q0.batching=t.batching,q0.batchingColor=t.batchingColor,q0.instancing=t.instancing,q0.instancingColor=t.instancingColor,q0.instancingMorph=t.instancingMorph,q0.skinning=t.skinning,q0.morphTargets=t.morphTargets,q0.morphNormals=t.morphNormals,q0.morphColors=t.morphColors,q0.morphTargetsCount=t.morphTargetsCount,q0.numClippingPlanes=t.numClippingPlanes,q0.numIntersection=t.numClipIntersection,q0.vertexAlphas=t.vertexAlphas,q0.vertexTangents=t.vertexTangents,q0.toneMapping=t.toneMapping}function f9(v,t,q0,Z0,J0){if(t.isScene!==!0)t=g;Y0.resetTextureUnits();let I0=t.fog,w0=Z0.isMeshStandardMaterial?t.environment:null,l0=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:eJ,d0=(Z0.isMeshStandardMaterial?A:j).get(Z0.envMap||w0),r0=Z0.vertexColors===!0&&!!q0.attributes.color&&q0.attributes.color.itemSize===4,U8=!!q0.attributes.tangent&&(!!Z0.normalMap||Z0.anisotropy>0),a0=!!q0.morphAttributes.position,W8=!!q0.morphAttributes.normal,R8=!!q0.morphAttributes.color,m8=HJ;if(Z0.toneMapped){if(k===null||k.isXRRenderTarget===!0)m8=R.toneMapping}let v8=q0.morphAttributes.position||q0.morphAttributes.normal||q0.morphAttributes.color,F8=v8!==void 0?v8.length:0,e0=G0.get(Z0),K9=O.state.lights;if(N0===!0){if(C0===!0||v!==z){let Z8=v===z&&Z0.id===C;Q8.setState(Z0,v,Z8)}}let L8=!1;if(Z0.version===e0.__version){if(e0.needsLights&&e0.lightsStateVersion!==K9.state.version)L8=!0;else if(e0.outputColorSpace!==l0)L8=!0;else if(J0.isBatchedMesh&&e0.batching===!1)L8=!0;else if(!J0.isBatchedMesh&&e0.batching===!0)L8=!0;else if(J0.isBatchedMesh&&e0.batchingColor===!0&&J0.colorTexture===null)L8=!0;else if(J0.isBatchedMesh&&e0.batchingColor===!1&&J0.colorTexture!==null)L8=!0;else if(J0.isInstancedMesh&&e0.instancing===!1)L8=!0;else if(!J0.isInstancedMesh&&e0.instancing===!0)L8=!0;else if(J0.isSkinnedMesh&&e0.skinning===!1)L8=!0;else if(!J0.isSkinnedMesh&&e0.skinning===!0)L8=!0;else if(J0.isInstancedMesh&&e0.instancingColor===!0&&J0.instanceColor===null)L8=!0;else if(J0.isInstancedMesh&&e0.instancingColor===!1&&J0.instanceColor!==null)L8=!0;else if(J0.isInstancedMesh&&e0.instancingMorph===!0&&J0.morphTexture===null)L8=!0;else if(J0.isInstancedMesh&&e0.instancingMorph===!1&&J0.morphTexture!==null)L8=!0;else if(e0.envMap!==d0)L8=!0;else if(Z0.fog===!0&&e0.fog!==I0)L8=!0;else if(e0.numClippingPlanes!==void 0&&(e0.numClippingPlanes!==Q8.numPlanes||e0.numIntersection!==Q8.numIntersection))L8=!0;else if(e0.vertexAlphas!==r0)L8=!0;else if(e0.vertexTangents!==U8)L8=!0;else if(e0.morphTargets!==a0)L8=!0;else if(e0.morphNormals!==W8)L8=!0;else if(e0.morphColors!==R8)L8=!0;else if(e0.toneMapping!==m8)L8=!0;else if(e0.morphTargetsCount!==F8)L8=!0}else L8=!0,e0.__version=Z0.version;let H9=e0.currentProgram;if(L8===!0)H9=g8(Z0,t,J0);let b9=!1,M9=!1,D6=!1,k8=H9.getUniforms(),h8=e0.uniforms;if(a.useProgram(H9.program))b9=!0,M9=!0,D6=!0;if(Z0.id!==C)C=Z0.id,M9=!0;if(b9||z!==v){if(a.buffers.depth.getReversed())M0.copy(v.projectionMatrix),o1(M0),r1(M0),k8.setValue(L,"projectionMatrix",M0);else k8.setValue(L,"projectionMatrix",v.projectionMatrix);k8.setValue(L,"viewMatrix",v.matrixWorldInverse);let r8=k8.map.cameraPosition;if(r8!==void 0)r8.setValue(L,z0.setFromMatrixPosition(v.matrixWorld));if(e.logarithmicDepthBuffer)k8.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(Z0.isMeshPhongMaterial||Z0.isMeshToonMaterial||Z0.isMeshLambertMaterial||Z0.isMeshBasicMaterial||Z0.isMeshStandardMaterial||Z0.isShaderMaterial)k8.setValue(L,"isOrthographic",v.isOrthographicCamera===!0);if(z!==v)z=v,M9=!0,D6=!0}if(J0.isSkinnedMesh){k8.setOptional(L,J0,"bindMatrix"),k8.setOptional(L,J0,"bindMatrixInverse");let Z8=J0.skeleton;if(Z8){if(Z8.boneTexture===null)Z8.computeBoneTexture();k8.setValue(L,"boneTexture",Z8.boneTexture,Y0)}}if(J0.isBatchedMesh){if(k8.setOptional(L,J0,"batchingTexture"),k8.setValue(L,"batchingTexture",J0._matricesTexture,Y0),k8.setOptional(L,J0,"batchingIdTexture"),k8.setValue(L,"batchingIdTexture",J0._indirectTexture,Y0),k8.setOptional(L,J0,"batchingColorTexture"),J0._colorsTexture!==null)k8.setValue(L,"batchingColorTexture",J0._colorsTexture,Y0)}let k0=q0.morphAttributes;if(k0.position!==void 0||k0.normal!==void 0||k0.color!==void 0)K8.update(J0,q0,H9);if(M9||e0.receiveShadow!==J0.receiveShadow)e0.receiveShadow=J0.receiveShadow,k8.setValue(L,"receiveShadow",J0.receiveShadow);if(Z0.isMeshGouraudMaterial&&Z0.envMap!==null)h8.envMap.value=d0,h8.flipEnvMap.value=d0.isCubeTexture&&d0.isRenderTargetTexture===!1?-1:1;if(Z0.isMeshStandardMaterial&&Z0.envMap===null&&t.environment!==null)h8.envMapIntensity.value=t.environmentIntensity;if(M9){if(k8.setValue(L,"toneMappingExposure",R.toneMappingExposure),e0.needsLights)r9(h8,D6);if(I0&&Z0.fog===!0)g0.refreshFogUniforms(h8,I0);g0.refreshMaterialUniforms(h8,Z0,Q0,s,O.state.transmissionRenderTarget[v.id]),iQ.upload(L,j8(e0),h8,Y0)}if(Z0.isShaderMaterial&&Z0.uniformsNeedUpdate===!0)iQ.upload(L,j8(e0),h8,Y0),Z0.uniformsNeedUpdate=!1;if(Z0.isSpriteMaterial)k8.setValue(L,"center",J0.center);if(k8.setValue(L,"modelViewMatrix",J0.modelViewMatrix),k8.setValue(L,"normalMatrix",J0.normalMatrix),k8.setValue(L,"modelMatrix",J0.matrixWorld),Z0.isShaderMaterial||Z0.isRawShaderMaterial){let Z8=Z0.uniformsGroups;for(let r8=0,a8=Z8.length;r8<a8;r8++){let U9=Z8[r8];s0.update(U9,H9),s0.bind(U9,H9)}}return H9}function r9(v,t){v.ambientLightColor.needsUpdate=t,v.lightProbe.needsUpdate=t,v.directionalLights.needsUpdate=t,v.directionalLightShadows.needsUpdate=t,v.pointLights.needsUpdate=t,v.pointLightShadows.needsUpdate=t,v.spotLights.needsUpdate=t,v.spotLightShadows.needsUpdate=t,v.rectAreaLights.needsUpdate=t,v.hemisphereLights.needsUpdate=t}function z9(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(v,t,q0){G0.get(v.texture).__webglTexture=t,G0.get(v.depthTexture).__webglTexture=q0;let Z0=G0.get(v);if(Z0.__hasExternalTextures=!0,Z0.__autoAllocateDepthBuffer=q0===void 0,!Z0.__autoAllocateDepthBuffer){if(c.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z0.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(v,t){let q0=G0.get(v);q0.__webglFramebuffer=t,q0.__useDefaultFramebuffer=t===void 0};let zJ=L.createFramebuffer();this.setRenderTarget=function(v,t=0,q0=0){k=v,T=t,B=q0;let Z0=!0,J0=null,I0=!1,w0=!1;if(v){let d0=G0.get(v);if(d0.__useDefaultFramebuffer!==void 0)a.bindFramebuffer(L.FRAMEBUFFER,null),Z0=!1;else if(d0.__webglFramebuffer===void 0)Y0.setupRenderTarget(v);else if(d0.__hasExternalTextures)Y0.rebindTextures(v,G0.get(v.texture).__webglTexture,G0.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let a0=v.depthTexture;if(d0.__boundDepthTexture!==a0){if(a0!==null&&G0.has(a0)&&(v.width!==a0.image.width||v.height!==a0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y0.setupDepthRenderbuffer(v)}}let r0=v.texture;if(r0.isData3DTexture||r0.isDataArrayTexture||r0.isCompressedArrayTexture)w0=!0;let U8=G0.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(U8[t]))J0=U8[t][q0];else J0=U8[t];I0=!0}else if(v.samples>0&&Y0.useMultisampledRTT(v)===!1)J0=G0.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(U8))J0=U8[q0];else J0=U8;M.copy(v.viewport),y.copy(v.scissor),p=v.scissorTest}else M.copy(O0).multiplyScalar(Q0).floor(),y.copy(R0).multiplyScalar(Q0).floor(),p=P0;if(q0!==0)J0=zJ;if(a.bindFramebuffer(L.FRAMEBUFFER,J0)&&Z0)a.drawBuffers(v,J0);if(a.viewport(M),a.scissor(y),a.setScissorTest(p),I0){let d0=G0.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,d0.__webglTexture,q0)}else if(w0){let d0=G0.get(v.texture),r0=t;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,d0.__webglTexture,q0,r0)}else if(v!==null&&q0!==0){let d0=G0.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,d0.__webglTexture,q0)}C=-1},this.readRenderTargetPixels=function(v,t,q0,Z0,J0,I0,w0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let l0=G0.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&w0!==void 0)l0=l0[w0];if(l0){a.bindFramebuffer(L.FRAMEBUFFER,l0);try{let d0=v.texture,r0=d0.format,U8=d0.type;if(!e.textureFormatReadable(r0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!e.textureTypeReadable(U8)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(t>=0&&t<=v.width-Z0&&(q0>=0&&q0<=v.height-J0))L.readPixels(t,q0,Z0,J0,n0.convert(r0),n0.convert(U8),I0)}finally{let d0=k!==null?G0.get(k).__webglFramebuffer:null;a.bindFramebuffer(L.FRAMEBUFFER,d0)}}},this.readRenderTargetPixelsAsync=async function(v,t,q0,Z0,J0,I0,w0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let l0=G0.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&w0!==void 0)l0=l0[w0];if(l0){let d0=v.texture,r0=d0.format,U8=d0.type;if(!e.textureFormatReadable(r0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!e.textureTypeReadable(U8))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(t>=0&&t<=v.width-Z0&&(q0>=0&&q0<=v.height-J0)){a.bindFramebuffer(L.FRAMEBUFFER,l0);let a0=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,a0),L.bufferData(L.PIXEL_PACK_BUFFER,I0.byteLength,L.STREAM_READ),L.readPixels(t,q0,Z0,J0,n0.convert(r0),n0.convert(U8),0);let W8=k!==null?G0.get(k).__webglFramebuffer:null;a.bindFramebuffer(L.FRAMEBUFFER,W8);let R8=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await i1(L,R8,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,a0),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,I0),L.deleteBuffer(a0),L.deleteSync(R8),I0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,t=null,q0=0){if(v.isTexture!==!0)$7("WebGLRenderer: copyFramebufferToTexture function signature has changed."),t=arguments[0]||null,v=arguments[1];let Z0=Math.pow(2,-q0),J0=Math.floor(v.image.width*Z0),I0=Math.floor(v.image.height*Z0),w0=t!==null?t.x:0,l0=t!==null?t.y:0;Y0.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,q0,0,0,w0,l0,J0,I0),a.unbindTexture()};let h6=L.createFramebuffer(),e6=L.createFramebuffer();if(this.copyTextureToTexture=function(v,t,q0=null,Z0=null,J0=0,I0=null){if(v.isTexture!==!0)$7("WebGLRenderer: copyTextureToTexture function signature has changed."),Z0=arguments[0]||null,v=arguments[1],t=arguments[2],I0=arguments[3]||0,q0=null;if(I0===null)if(J0!==0)$7("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),I0=J0,J0=0;else I0=0;let w0,l0,d0,r0,U8,a0,W8,R8,m8,v8=v.isCompressedTexture?v.mipmaps[I0]:v.image;if(q0!==null)w0=q0.max.x-q0.min.x,l0=q0.max.y-q0.min.y,d0=q0.isBox3?q0.max.z-q0.min.z:1,r0=q0.min.x,U8=q0.min.y,a0=q0.isBox3?q0.min.z:0;else{let k0=Math.pow(2,-J0);if(w0=Math.floor(v8.width*k0),l0=Math.floor(v8.height*k0),v.isDataArrayTexture)d0=v8.depth;else if(v.isData3DTexture)d0=Math.floor(v8.depth*k0);else d0=1;r0=0,U8=0,a0=0}if(Z0!==null)W8=Z0.x,R8=Z0.y,m8=Z0.z;else W8=0,R8=0,m8=0;let F8=n0.convert(t.format),e0=n0.convert(t.type),K9;if(t.isData3DTexture)Y0.setTexture3D(t,0),K9=L.TEXTURE_3D;else if(t.isDataArrayTexture||t.isCompressedArrayTexture)Y0.setTexture2DArray(t,0),K9=L.TEXTURE_2D_ARRAY;else Y0.setTexture2D(t,0),K9=L.TEXTURE_2D;L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let L8=L.getParameter(L.UNPACK_ROW_LENGTH),H9=L.getParameter(L.UNPACK_IMAGE_HEIGHT),b9=L.getParameter(L.UNPACK_SKIP_PIXELS),M9=L.getParameter(L.UNPACK_SKIP_ROWS),D6=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,v8.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,v8.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,r0),L.pixelStorei(L.UNPACK_SKIP_ROWS,U8),L.pixelStorei(L.UNPACK_SKIP_IMAGES,a0);let k8=v.isDataArrayTexture||v.isData3DTexture,h8=t.isDataArrayTexture||t.isData3DTexture;if(v.isDepthTexture){let k0=G0.get(v),Z8=G0.get(t),r8=G0.get(k0.__renderTarget),a8=G0.get(Z8.__renderTarget);a.bindFramebuffer(L.READ_FRAMEBUFFER,r8.__webglFramebuffer),a.bindFramebuffer(L.DRAW_FRAMEBUFFER,a8.__webglFramebuffer);for(let U9=0;U9<d0;U9++){if(k8)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,G0.get(v).__webglTexture,J0,a0+U9),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,G0.get(t).__webglTexture,I0,m8+U9);L.blitFramebuffer(r0,U8,w0,l0,W8,R8,w0,l0,L.DEPTH_BUFFER_BIT,L.NEAREST)}a.bindFramebuffer(L.READ_FRAMEBUFFER,null),a.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(J0!==0||v.isRenderTargetTexture||G0.has(v)){let k0=G0.get(v),Z8=G0.get(t);a.bindFramebuffer(L.READ_FRAMEBUFFER,h6),a.bindFramebuffer(L.DRAW_FRAMEBUFFER,e6);for(let r8=0;r8<d0;r8++){if(k8)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,k0.__webglTexture,J0,a0+r8);else L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,k0.__webglTexture,J0);if(h8)L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Z8.__webglTexture,I0,m8+r8);else L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Z8.__webglTexture,I0);if(J0!==0)L.blitFramebuffer(r0,U8,w0,l0,W8,R8,w0,l0,L.COLOR_BUFFER_BIT,L.NEAREST);else if(h8)L.copyTexSubImage3D(K9,I0,W8,R8,m8+r8,r0,U8,w0,l0);else L.copyTexSubImage2D(K9,I0,W8,R8,r0,U8,w0,l0)}a.bindFramebuffer(L.READ_FRAMEBUFFER,null),a.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(h8)if(v.isDataTexture||v.isData3DTexture)L.texSubImage3D(K9,I0,W8,R8,m8,w0,l0,d0,F8,e0,v8.data);else if(t.isCompressedArrayTexture)L.compressedTexSubImage3D(K9,I0,W8,R8,m8,w0,l0,d0,F8,v8.data);else L.texSubImage3D(K9,I0,W8,R8,m8,w0,l0,d0,F8,e0,v8);else if(v.isDataTexture)L.texSubImage2D(L.TEXTURE_2D,I0,W8,R8,w0,l0,F8,e0,v8.data);else if(v.isCompressedTexture)L.compressedTexSubImage2D(L.TEXTURE_2D,I0,W8,R8,v8.width,v8.height,F8,v8.data);else L.texSubImage2D(L.TEXTURE_2D,I0,W8,R8,w0,l0,F8,e0,v8);if(L.pixelStorei(L.UNPACK_ROW_LENGTH,L8),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,H9),L.pixelStorei(L.UNPACK_SKIP_PIXELS,b9),L.pixelStorei(L.UNPACK_SKIP_ROWS,M9),L.pixelStorei(L.UNPACK_SKIP_IMAGES,D6),I0===0&&t.generateMipmaps)L.generateMipmap(K9);a.unbindTexture()},this.copyTextureToTexture3D=function(v,t,q0=null,Z0=null,J0=0){if(v.isTexture!==!0)$7("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q0=arguments[0]||null,Z0=arguments[1]||null,v=arguments[2],t=arguments[3],J0=arguments[4]||0;return $7('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,t,q0,Z0,J0)},this.initRenderTarget=function(v){if(G0.get(v).__webglFramebuffer===void 0)Y0.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)Y0.setTextureCube(v,0);else if(v.isData3DTexture)Y0.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)Y0.setTexture2DArray(v,0);else Y0.setTexture2D(v,0);a.unbindTexture()},this.resetState=function(){T=0,B=0,k=null,a.reset(),o0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return n1}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=S8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=S8._getUnpackColorSpace()}}var dq={type:"change"},cZ={type:"start"},cq={type:"end"},IK=new s7,lq=new v6,KO=Math.cos(70*M8.DEG2RAD),j9=new f,W6=2*Math.PI,o8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lZ=0.000001;class nZ extends RK{constructor(J,Q=null){super(J,Q);if(this.state=o8.NONE,this.enabled=!0,this.target=new f,this.cursor=new f,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yJ.ROTATE,MIDDLE:yJ.DOLLY,RIGHT:yJ.PAN},this.touches={ONE:vJ.ROTATE,TWO:vJ.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new f,this._lastQuaternion=new q6,this._lastTargetPosition=new f,this._quat=new q6().setFromUnitVectors(J.up,new f(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new nQ,this._sphericalDelta=new nQ,this._scale=1,this._panOffset=new f,this._rotateStart=new A0,this._rotateEnd=new A0,this._rotateDelta=new A0,this._panStart=new A0,this._panEnd=new A0,this._panDelta=new A0,this._dollyStart=new A0,this._dollyEnd=new A0,this._dollyDelta=new A0,this._dollyDirection=new f,this._mouse=new A0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ZO.bind(this),this._onPointerDown=UO.bind(this),this._onPointerUp=qO.bind(this),this._onContextMenu=VO.bind(this),this._onMouseWheel=XO.bind(this),this._onKeyDown=WO.bind(this),this._onTouchStart=EO.bind(this),this._onTouchMove=FO.bind(this),this._onMouseDown=YO.bind(this),this._onMouseMove=NO.bind(this),this._interceptControlDown=OO.bind(this),this._interceptControlUp=GO.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dq),this.update(),this.state=o8.NONE}update(J=null){let Q=this.object.position;if(j9.copy(Q).sub(this.target),j9.applyQuaternion(this._quat),this._spherical.setFromVector3(j9),this.autoRotate&&this.state===o8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,K=this.maxAzimuthAngle;if(isFinite($)&&isFinite(K)){if($<-Math.PI)$+=W6;else if($>Math.PI)$-=W6;if(K<-Math.PI)K+=W6;else if(K>Math.PI)K-=W6;if($<=K)this._spherical.theta=Math.max($,Math.min(K,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+K)/2?Math.max($,this._spherical.theta):Math.min(K,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let U=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Z=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),U=Z!=this._spherical.radius}if(j9.setFromSpherical(this._spherical),j9.applyQuaternion(this._quatInverse),Q.copy(this.target).add(j9),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Z=null;if(this.object.isPerspectiveCamera){let N=j9.length();Z=this._clampDistance(N*this._scale);let Y=N-Z;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),U=!!Y}else if(this.object.isOrthographicCamera){let N=new f(this._mouse.x,this._mouse.y,0);N.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),U=Y!==this.object.zoom;let q=new f(this._mouse.x,this._mouse.y,0);q.unproject(this.object),this.object.position.sub(q).add(N),this.object.updateMatrixWorld(),Z=j9.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Z!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Z).add(this.object.position);else if(IK.origin.copy(this.object.position),IK.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(IK.direction))<KO)this.object.lookAt(this.target);else lq.setFromNormalAndCoplanarPoint(this.object.up,this.target),IK.intersectPlane(lq,this.target)}else if(this.object.isOrthographicCamera){let Z=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Z!==this.object.zoom)this.object.updateProjectionMatrix(),U=!0}if(this._scale=1,this._performCursorZoom=!1,U||this._lastPosition.distanceToSquared(this.object.position)>lZ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lZ||this._lastTargetPosition.distanceToSquared(this.target)>lZ)return this.dispatchEvent(dq),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return W6/60*this.autoRotateSpeed*J;else return W6/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){j9.setFromMatrixColumn(Q,0),j9.multiplyScalar(-J),this._panOffset.add(j9)}_panUp(J,Q){if(this.screenSpacePanning===!0)j9.setFromMatrixColumn(Q,1);else j9.setFromMatrixColumn(Q,0),j9.crossVectors(this.object.up,j9);j9.multiplyScalar(J),this._panOffset.add(j9)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let K=this.object.position;j9.copy(K).sub(this.target);let U=j9.length();U*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*U/$.clientHeight,this.object.matrix),this._panUp(2*Q*U/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),K=J-$.left,U=Q-$.top,Z=$.width,N=$.height;this._mouse.x=K/Z*2-1,this._mouse.y=-(U/N)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(W6*this._rotateDelta.x/Q.clientHeight),this._rotateUp(W6*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(W6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-W6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(W6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-W6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._rotateStart.set($,K)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panStart.set($,K)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,U=Math.sqrt($*$+K*K);this._dollyStart.set(0,U)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),K=0.5*(J.pageX+$.x),U=0.5*(J.pageY+$.y);this._rotateEnd.set(K,U)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(W6*this._rotateDelta.x/Q.clientHeight),this._rotateUp(W6*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panEnd.set($,K)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,U=Math.sqrt($*$+K*K);this._dollyEnd.set(0,U),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Z=(J.pageX+Q.x)*0.5,N=(J.pageY+Q.y)*0.5;this._updateZoomParameters(Z,N)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new A0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function UO(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function ZO(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function qO(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cq),this.state=o8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function YO(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case yJ.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=o8.DOLLY;break;case yJ.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=o8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=o8.ROTATE}break;case yJ.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=o8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=o8.PAN}break;default:this.state=o8.NONE}if(this.state!==o8.NONE)this.dispatchEvent(cZ)}function NO(J){switch(this.state){case o8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case o8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case o8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function XO(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==o8.NONE)return;J.preventDefault(),this.dispatchEvent(cZ),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(cq)}function WO(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function EO(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case vJ.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=o8.TOUCH_ROTATE;break;case vJ.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=o8.TOUCH_PAN;break;default:this.state=o8.NONE}break;case 2:switch(this.touches.TWO){case vJ.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=o8.TOUCH_DOLLY_PAN;break;case vJ.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=o8.TOUCH_DOLLY_ROTATE;break;default:this.state=o8.NONE}break;default:this.state=o8.NONE}if(this.state!==o8.NONE)this.dispatchEvent(cZ)}function FO(J){switch(this._trackPointer(J),this.state){case o8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case o8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case o8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case o8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=o8.NONE}}function VO(J){if(this.enabled===!1)return;J.preventDefault()}function OO(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function GO(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class sZ extends q7{constructor(){super();let J=new n;J.deleteAttribute("uv");let Q=new u0({side:U6}),$=new u0,K=new s6(16777215,900,28,2);K.position.set(0.418,16.199,0.3),this.add(K);let U=new w(J,Q);U.position.set(-0.757,13.219,0.717),U.scale.set(31.713,28.305,28.591),this.add(U);let Z=new w(J,$);Z.position.set(-10.906,2.009,1.846),Z.rotation.set(0,-0.195,0),Z.scale.set(2.328,7.905,4.651),this.add(Z);let N=new w(J,$);N.position.set(-5.607,-0.754,-0.758),N.rotation.set(0,0.994,0),N.scale.set(1.97,1.534,3.955),this.add(N);let Y=new w(J,$);Y.position.set(6.167,0.857,7.803),Y.rotation.set(0,0.561,0),Y.scale.set(3.927,6.285,3.687),this.add(Y);let q=new w(J,$);q.position.set(-2.017,0.018,6.124),q.rotation.set(0,0.333,0),q.scale.set(2.002,4.566,2.064),this.add(q);let X=new w(J,$);X.position.set(2.291,-0.756,-2.621),X.rotation.set(0,-0.286,0),X.scale.set(1.546,1.552,1.496),this.add(X);let W=new w(J,$);W.position.set(-2.193,-0.369,-5.547),W.rotation.set(0,0.516,0),W.scale.set(3.875,3.487,2.986),this.add(W);let V=new w(J,ZQ(50));V.position.set(-16.116,14.37,8.208),V.scale.set(0.1,2.428,2.739),this.add(V);let E=new w(J,ZQ(50));E.position.set(-16.109,18.021,-8.207),E.scale.set(0.1,2.425,2.751),this.add(E);let F=new w(J,ZQ(17));F.position.set(14.904,12.198,-1.832),F.scale.set(0.15,4.265,6.331),this.add(F);let G=new w(J,ZQ(43));G.position.set(-0.462,8.89,14.52),G.scale.set(4.38,5.441,0.088),this.add(G);let D=new w(J,ZQ(20));D.position.set(3.235,11.486,-12.541),D.scale.set(2.5,2,0.1),this.add(D);let O=new w(J,ZQ(100));O.position.set(0,20,0),O.scale.set(1,0.1,1),this.add(O)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function ZQ(J){let Q=new C9;return Q.color.setScalar(J),Q}class iZ extends OK{constructor(J){super(J);this.type=d6}parse(J){let Z=function(k,C){switch(k){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(C||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(C||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(C||""))}},W=function(k,C,z){C=!C?1024:C;let y=k.pos,p=-1,h=0,d="",l=String.fromCharCode.apply(null,new Uint16Array(k.subarray(y,y+128)));while(0>(p=l.indexOf(`
`))&&h<C&&y<k.byteLength)d+=l,h+=l.length,y+=128,l+=String.fromCharCode.apply(null,new Uint16Array(k.subarray(y,y+128)));if(-1<p){if(z!==!1)k.pos+=h+p+1;return d+l.slice(0,p)}return!1},V=function(k){let C=/^#\?(\S+)/,z=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,M=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,y=/^\s*FORMAT=(\S+)\s*$/,p=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,h={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},d,l;if(k.pos>=k.byteLength||!(d=W(k)))Z(1,"no header found");if(!(l=d.match(C)))Z(3,"bad initial token");h.valid|=1,h.programtype=l[1],h.string+=d+`
`;while(!0){if(d=W(k),d===!1)break;if(h.string+=d+`
`,d.charAt(0)==="#"){h.comments+=d+`
`;continue}if(l=d.match(z))h.gamma=parseFloat(l[1]);if(l=d.match(M))h.exposure=parseFloat(l[1]);if(l=d.match(y))h.valid|=2,h.format=l[1];if(l=d.match(p))h.valid|=4,h.height=parseInt(l[1],10),h.width=parseInt(l[2],10);if(h.valid&2&&h.valid&4)break}if(!(h.valid&2))Z(3,"missing format specifier");if(!(h.valid&4))Z(3,"missing image size specifier");return h},E=function(k,C,z){let M=C;if(M<8||M>32767||(k[0]!==2||k[1]!==2||k[2]&128))return new Uint8Array(k);if(M!==(k[2]<<8|k[3]))Z(3,"wrong scanline width");let y=new Uint8Array(4*C*z);if(!y.length)Z(4,"unable to allocate buffer space");let p=0,h=0,d=4*M,l=new Uint8Array(4),s=new Uint8Array(d),Q0=z;while(Q0>0&&h<k.byteLength){if(h+4>k.byteLength)Z(1);if(l[0]=k[h++],l[1]=k[h++],l[2]=k[h++],l[3]=k[h++],l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=M)Z(3,"bad rgbe scanline format");let r=0,F0;while(r<d&&h<k.byteLength){F0=k[h++];let R0=F0>128;if(R0)F0-=128;if(F0===0||r+F0>d)Z(3,"bad scanline data");if(R0){let P0=k[h++];for(let K0=0;K0<F0;K0++)s[r++]=P0}else s.set(k.subarray(h,h+F0),r),r+=F0,h+=F0}let O0=M;for(let R0=0;R0<O0;R0++){let P0=0;y[p]=s[R0+P0],P0+=M,y[p+1]=s[R0+P0],P0+=M,y[p+2]=s[R0+P0],P0+=M,y[p+3]=s[R0+P0],p+=4}Q0--}return y},F=function(k,C,z,M){let y=k[C+3],p=Math.pow(2,y-128)/255;z[M+0]=k[C+0]*p,z[M+1]=k[C+1]*p,z[M+2]=k[C+2]*p,z[M+3]=1},G=function(k,C,z,M){let y=k[C+3],p=Math.pow(2,y-128)/255;z[M+0]=i7.toHalfFloat(Math.min(k[C+0]*p,65504)),z[M+1]=i7.toHalfFloat(Math.min(k[C+1]*p,65504)),z[M+2]=i7.toHalfFloat(Math.min(k[C+2]*p,65504)),z[M+3]=i7.toHalfFloat(1)},D=new Uint8Array(J);D.pos=0;let O=V(D),H=O.width,I=O.height,R=E(D.subarray(D.pos),H,I),_,T,B;switch(this.type){case P6:B=R.length/4;let k=new Float32Array(B*4);for(let z=0;z<B;z++)F(R,z*4,k,z*4);_=k,T=P6;break;case d6:B=R.length/4;let C=new Uint16Array(B*4);for(let z=0;z<B;z++)G(R,z*4,C,z*4);_=C,T=d6;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:H,height:I,data:_,header:O.string,gamma:O.gamma,exposure:O.exposure,type:T}}setDataType(J){return this.type=J,this}load(J,Q,$,K){function U(Z,N){switch(Z.type){case P6:case d6:Z.colorSpace=eJ,Z.minFilter=m6,Z.magFilter=m6,Z.generateMipmaps=!1,Z.flipY=!0;break}if(Q)Q(Z,N)}return super.load(J,U,$,K)}}var nq=new f,HO=new q6,sq=new f;class oZ extends G9{constructor(J=document.createElement("div")){super();this.isCSS3DObject=!0,this.element=J,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(Q){if(Q.element instanceof Q.element.ownerDocument.defaultView.Element&&Q.element.parentNode!==null)Q.element.remove()})})}copy(J,Q){return super.copy(J,Q),this.element=J.element.cloneNode(!0),this}}var o6=new f8,DO=new f8;class rZ{constructor(J={}){let Q=this,$,K,U,Z,N={camera:{style:""},objects:new WeakMap},Y=J.element!==void 0?J.element:document.createElement("div");Y.style.overflow="hidden",this.domElement=Y;let q=document.createElement("div");q.style.transformOrigin="0 0",q.style.pointerEvents="none",Y.appendChild(q);let X=document.createElement("div");X.style.transformStyle="preserve-3d",q.appendChild(X),this.getSize=function(){return{width:$,height:K}},this.render=function(D,O){let H=O.projectionMatrix.elements[5]*Z;if(O.view&&O.view.enabled)q.style.transform=`translate( ${-O.view.offsetX*($/O.view.width)}px, ${-O.view.offsetY*(K/O.view.height)}px )`,q.style.transform+=`scale( ${O.view.fullWidth/O.view.width}, ${O.view.fullHeight/O.view.height} )`;else q.style.transform="";if(D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();let I,R;if(O.isOrthographicCamera)I=-(O.right+O.left)/2,R=(O.top+O.bottom)/2;let _=O.view&&O.view.enabled?O.view.height/O.view.fullHeight:1,T=O.isOrthographicCamera?`scale( ${_} )scale(`+H+")translate("+W(I)+"px,"+W(R)+"px)"+V(O.matrixWorldInverse):`scale( ${_} )translateZ(`+H+"px)"+V(O.matrixWorldInverse),k=(O.isPerspectiveCamera?"perspective("+H+"px) ":"")+T+"translate("+U+"px,"+Z+"px)";if(N.camera.style!==k)X.style.transform=k,N.camera.style=k;G(D,D,O,T)},this.setSize=function(D,O){$=D,K=O,U=$/2,Z=K/2,Y.style.width=D+"px",Y.style.height=O+"px",q.style.width=D+"px",q.style.height=O+"px",X.style.width=D+"px",X.style.height=O+"px"};function W(D){return Math.abs(D)<0.0000000001?0:D}function V(D){let O=D.elements;return"matrix3d("+W(O[0])+","+W(-O[1])+","+W(O[2])+","+W(O[3])+","+W(O[4])+","+W(-O[5])+","+W(O[6])+","+W(O[7])+","+W(O[8])+","+W(-O[9])+","+W(O[10])+","+W(O[11])+","+W(O[12])+","+W(-O[13])+","+W(O[14])+","+W(O[15])+")"}function E(D){let O=D.elements;return"translate(-50%,-50%)"+("matrix3d("+W(O[0])+","+W(O[1])+","+W(O[2])+","+W(O[3])+","+W(-O[4])+","+W(-O[5])+","+W(-O[6])+","+W(-O[7])+","+W(O[8])+","+W(O[9])+","+W(O[10])+","+W(O[11])+","+W(O[12])+","+W(O[13])+","+W(O[14])+","+W(O[15])+")")}function F(D){if(D.isCSS3DObject)D.element.style.display="none";for(let O=0,H=D.children.length;O<H;O++)F(D.children[O])}function G(D,O,H,I){if(D.visible===!1){F(D);return}if(D.isCSS3DObject){let R=D.layers.test(H.layers)===!0,_=D.element;if(_.style.display=R===!0?"":"none",R===!0){D.onBeforeRender(Q,O,H);let T;if(D.isCSS3DSprite){if(o6.copy(H.matrixWorldInverse),o6.transpose(),D.rotation2D!==0)o6.multiply(DO.makeRotationZ(D.rotation2D));D.matrixWorld.decompose(nq,HO,sq),o6.setPosition(nq),o6.scale(sq),o6.elements[3]=0,o6.elements[7]=0,o6.elements[11]=0,o6.elements[15]=1,T=E(o6)}else T=E(D.matrixWorld);let B=N.objects.get(D);if(B===void 0||B.style!==T){_.style.transform=T;let k={style:T};N.objects.set(D,k)}if(_.parentNode!==X)X.appendChild(_);D.onAfterRender(Q,O,H)}}for(let R=0,_=D.children.length;R<_;R++)G(D.children[R],O,H,I)}}}function BK(J,Q,$=!0){let{halfL:K,halfW:U,wallThick:Z=0.2,audHeight:N,bsHeight:Y=N,prosceniumX:q=-1/0,centerY:X=N*0.5}=Q,W=J.x<q?Y:N,V=J.x>=-K-0.04&&J.x<=K+0.04,E=J.z>=-U-0.04&&J.z<=U+0.04,F=J.y>=-0.25&&J.y<=W+0.04,G=V&&E&&F,D=J.x,O=J.y-X,H=J.z,I=Math.hypot(D,H),R=Math.max(0.001,I),_=D/R,T=H/R;if(!$)return{inside:G,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,nx:G?0:_,nz:G?0:T,enabled:!1};if(G)return{inside:!0,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,nx:0,nz:0,enabled:!0};let B=Math.atan2(O,R),k=0.375,C=0.46,z=1.18,M=J.x>=-K-Z&&J.x<=K+Z&&J.z>=-U-Z&&J.z<=U+Z&&J.y>W,y=M||J.y>Y+0.35&&B>C;if(M||B>z)return{inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!1,nx:_,nz:T,enabled:!0};let p=J.x>K+0.04&&_>k,h=J.x<-K-0.04&&_<-k,d=J.z>U+0.04&&T>k,l=J.z<-U-0.04&&T<-k;if(!p&&!h&&!d&&!l){if(J.z>U+0.04)d=!0;else if(J.z<-U-0.04)l=!0;else if(J.x>K+0.04)p=!0;else if(J.x<-K-0.04)h=!0}return{inside:!1,posX:!p,negX:!h,posZ:!d,negZ:!l,roof:!y,nx:_,nz:T,enabled:!0}}function rQ(J,Q){let $=new x0,K=new w(new i0(0.12,0.118,0.125,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,0),K.castShadow=!0,$.add(K);for(let q=0;q<12;q++){let X=q*Math.PI*2/12,W=new w(new n(0.012,0.016,0.11),J.darkMetal);W.position.set(Math.cos(X)*0.122,Math.sin(X)*0.122,-0.004),W.rotation.z=X,$.add(W)}let U=new w(new i0(0.116,0.095,0.04,16),J.darkMetal);U.rotation.x=Math.PI/2,U.position.set(0,0,-0.08),U.castShadow=!0,$.add(U);let Z=new A8(0.078,0.04);for(let q of[-1,1]){let X=new w(Z,J.freeColorBadge);X.position.set(q*0.128,0.018,0.004),X.rotation.y=q>0?Math.PI/2:-Math.PI/2,$.add(X)}let N=new w(new C6(0.116,0.01,8,22),J.darkMetal);N.position.set(0,0,0.062),$.add(N);let Y=new w(new n6(0.11,20),Q);return Y.position.set(0,0,0.065),$.add(Y),$}function PK(J,Q,$,K,U){let Z=Math.max(0,Q)+Math.max(0,U),N=Math.max(0,$)+Math.max(0,U)*0.985,Y=Math.max(0,K)+Math.max(0,U)*0.95,q=Math.max(Z,N,Y);if(q<=0.0001)return J.setRGB(0,0,0,Z6),0;let X=q>1?1/q:1;return J.setRGB(Z*X,N*X,Y*X,Z6),Math.min(1.45,Math.min(1,q)+Math.max(0,q-1)*0.22)}var xJ=[{k:2700,r:1,g:0.72,b:0.44},{k:3200,r:1,g:0.8,b:0.57},{k:4500,r:1,g:0.93,b:0.84},{k:5600,r:0.99,g:0.99,b:1},{k:6500,r:0.84,g:0.92,b:1}];function iq(J,Q){let $=Math.max(2700,Math.min(6500,Number.isFinite(J)?J:4500)),K=xJ[0],U=xJ[xJ.length-1];for(let W=0;W<xJ.length-1;W++)if($>=xJ[W].k&&$<=xJ[W+1].k){K=xJ[W],U=xJ[W+1];break}let Z=Math.max(1,U.k-K.k),N=($-K.k)/Z,Y=K.r+(U.r-K.r)*N,q=K.g+(U.g-K.g)*N,X=K.b+(U.b-K.b)*N;return Q.setRGB(Y,q,X,Z6),Q}function rq(J,Q=!1){let $=J[0].index!==null,K=new Set(Object.keys(J[0].attributes)),U=new Set(Object.keys(J[0].morphAttributes)),Z={},N={},Y=J[0].morphTargetsRelative,q=new I9,X=0;for(let W=0;W<J.length;++W){let V=J[W],E=0;if($!==(V.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let F in V.attributes){if(!K.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+'. All geometries must have compatible attributes; make sure "'+F+'" attribute exists among all geometries, or in none of them.'),null;if(Z[F]===void 0)Z[F]=[];Z[F].push(V.attributes[F]),E++}if(E!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". Make sure all geometries have the same number of attributes."),null;if(Y!==V.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let F in V.morphAttributes){if(!U.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+".  .morphAttributes must be consistent throughout all geometries."),null;if(N[F]===void 0)N[F]=[];N[F].push(V.morphAttributes[F])}if(Q){let F;if($)F=V.index.count;else if(V.attributes.position!==void 0)F=V.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". The geometry must have either an index or a position attribute"),null;q.addGroup(X,F,W),X+=F}}if($){let W=0,V=[];for(let E=0;E<J.length;++E){let F=J[E].index;for(let G=0;G<F.count;++G)V.push(F.getX(G)+W);W+=J[E].attributes.position.count}q.setIndex(V)}for(let W in Z){let V=oq(Z[W]);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+W+" attribute."),null;q.setAttribute(W,V)}for(let W in N){let V=N[W][0].length;if(V===0)break;q.morphAttributes=q.morphAttributes||{},q.morphAttributes[W]=[];for(let E=0;E<V;++E){let F=[];for(let D=0;D<N[W].length;++D)F.push(N[W][D][E]);let G=oq(F);if(!G)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+W+" morphAttribute."),null;q.morphAttributes[W].push(G)}}return q}function oq(J){let Q,$,K,U=-1,Z=0;for(let X=0;X<J.length;++X){let W=J[X];if(Q===void 0)Q=W.array.constructor;if(Q!==W.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=W.itemSize;if($!==W.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(K===void 0)K=W.normalized;if(K!==W.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(U===-1)U=W.gpuType;if(U!==W.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Z+=W.count*$}let N=new Q(Z),Y=new s9(N,$,K),q=0;for(let X=0;X<J.length;++X){let W=J[X];if(W.isInterleavedBufferAttribute){let V=q/$;for(let E=0,F=W.count;E<F;E++)for(let G=0;G<$;G++){let D=W.getComponent(E,G);Y.setComponent(E+V,G,D)}}else N.set(W.array,q);q+=W.count*$}if(U!==void 0)Y.gpuType=U;return Y}function E6(J,Q=[]){J.updateMatrixWorld(!0);let $=J.matrixWorld.clone().invert(),K=new Set;for(let W of Q){if(!W)continue;W.traverse((V)=>K.add(V))}let U=new Map;J.traverse((W)=>{if(!W.isMesh||K.has(W))return;if(Array.isArray(W.material))return;if(W.matrixWorld.determinant()<0)return;let V=`${W.material.uuid}|${W.castShadow?1:0}|${W.receiveShadow?1:0}`,E=U.get(V);if(!E)E={material:W.material,castShadow:W.castShadow,receiveShadow:W.receiveShadow,meshes:[]},U.set(V,E);E.meshes.push(W)});let Z=new x0;Z.name="MergedStaticGeometry",J.add(Z);let N=new Set,Y=new f8;for(let W of U.values()){if(W.meshes.length<2)continue;let V=[],E=!0;for(let D of W.meshes){if(!D.geometry||!D.geometry.attributes?.position){E=!1;break}let O=D.geometry.index?D.geometry.toNonIndexed():D.geometry.clone();if(!O.attributes.normal)O.computeVertexNormals();if(!O.attributes.uv)O.setAttribute("uv",new P8(new Float32Array(O.attributes.position.count*2),2));for(let H of Object.keys(O.attributes))if(H!=="position"&&H!=="normal"&&H!=="uv")O.deleteAttribute(H);O.morphAttributes={},Y.multiplyMatrices($,D.matrixWorld),O.applyMatrix4(Y),V.push(O)}if(!E||V.length<2){for(let D of V)D.dispose();continue}let F=rq(V,!1);for(let D of V)D.dispose();if(!F)continue;let G=new w(F,W.material);G.castShadow=W.castShadow,G.receiveShadow=W.receiveShadow,Z.add(G);for(let D of W.meshes)D.parent?.remove(D),N.add(D.geometry)}let q=new Set;J.traverse((W)=>{if(W.isMesh&&W.geometry)q.add(W.geometry)});for(let W of N)if(!q.has(W))W.dispose();function X(W){if(!W.children||W.children.length===0)return;for(let V=W.children.length-1;V>=0;V--){let E=W.children[V];if(X(E),E.isGroup&&E!==Z&&!K.has(E)&&E.children.length===0)W.remove(E)}}X(J),J.updateMatrixWorld(!0),J.traverse((W)=>{if(W.isMesh||W.isGroup)W.matrixAutoUpdate=!1})}var RO=["map","bumpMap","roughnessMap","normalMap","emissiveMap","alphaMap"];function AK(J){if(!J)return;let Q=new Set,$=new Set,K=new Set;J.traverse((U)=>{if(U.geometry)Q.add(U.geometry);if(U.material){let Z=Array.isArray(U.material)?U.material:[U.material];for(let N of Z){if(!N)continue;$.add(N);for(let Y of RO)if(N[Y]&&typeof N[Y].dispose==="function")K.add(N[Y])}}if(U.isLight&&U.shadow&&U.shadow.map)U.shadow.map.dispose(),U.shadow.map=null}),J.parent?.remove(J);for(let U of K)U.dispose();for(let U of $)U.dispose();for(let U of Q)U.dispose()}function Y6(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function b8(J,Q=1,$=1,K=!0){let U=new Y7(J);if(U.wrapS=fQ,U.wrapT=fQ,U.repeat.set(Q,$),U.anisotropy=8,K)U.colorSpace=Z6;return U.needsUpdate=!0,U}function aq(){let $=document.createElement("canvas");$.width=1024,$.height=512;let K=$.getContext("2d"),U=document.createElement("canvas");U.width=1024,U.height=512;let Z=U.getContext("2d"),N=Y6(4021),Y=K.createLinearGradient(0,0,1024,512);Y.addColorStop(0,"#9c5227"),Y.addColorStop(0.28,"#be6b35"),Y.addColorStop(0.55,"#8e451e"),Y.addColorStop(0.82,"#c57239"),Y.addColorStop(1,"#984d23"),K.fillStyle=Y,K.fillRect(0,0,1024,512),Z.fillStyle="#4c4c4c",Z.fillRect(0,0,1024,512);for(let q=0;q<4;q++){let X=q*512/4,W=128,V=(N()-0.5)*26;K.fillStyle=V>0?`rgba(255,180,105,${V/255})`:`rgba(38,14,4,${-V/255})`,K.fillRect(0,X,1024,128)}for(let q=0;q<512;q+=2){let X=0.005+N()*0.004,W=2+N()*6,V=N()*Math.PI*2,E=N()>0.42,F=0.05+N()*0.16;K.strokeStyle=E?`rgba(42, 16, 6, ${F})`:`rgba(240, 158, 86, ${F*0.85})`,K.lineWidth=1+N()*2.2,K.beginPath();for(let G=0;G<=1024;G+=24){let D=q+Math.sin(G*X+V)*W;if(G===0)K.moveTo(G,D);else K.lineTo(G,D)}K.stroke(),Z.strokeStyle=E?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",Z.lineWidth=1.5,Z.beginPath();for(let G=0;G<=1024;G+=32){let D=q+Math.sin(G*X+V)*W;if(G===0)Z.moveTo(G,D);else Z.lineTo(G,D)}Z.stroke()}for(let q=0;q<7;q++){let X=80+N()*864,W=40+N()*432,V=18+N()*34,E=7+N()*13,F=K.createRadialGradient(X,W,1,X,W,V);F.addColorStop(0,"rgba(34, 12, 4, 0.72)"),F.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),F.addColorStop(1,"rgba(66, 26, 9, 0)"),K.save(),K.translate(X,W),K.scale(1,E/V),K.fillStyle=F,K.beginPath(),K.arc(0,0,V,0,Math.PI*2),K.fill(),K.restore()}return{map:b8($,1,1,!0),roughnessMap:b8(U,1,1,!1)}}function CK(){let $=document.createElement("canvas");$.width=512,$.height=512;let K=$.getContext("2d"),U=Y6(8842),Z=K.createLinearGradient(0,0,512,512);Z.addColorStop(0,"#c8b6a2"),Z.addColorStop(0.5,"#d5c4b0"),Z.addColorStop(1,"#bda893"),K.fillStyle=Z,K.fillRect(0,0,512,512);for(let q=0;q<240;q++){let X=U()*512,W=0.04+U()*0.1;K.strokeStyle=U()>0.45?`rgba(115, 92, 70, ${W})`:`rgba(248, 238, 224, ${W})`,K.lineWidth=0.8+U()*2.5,K.beginPath(),K.moveTo(0,X),K.bezierCurveTo(168.96,X+(U()-0.5)*14,337.92,X+(U()-0.5)*14,512,X+(U()-0.5)*6),K.stroke()}let N=K.getImageData(0,0,512,512),Y=N.data;for(let q=0;q<2800;q++){let X=Math.floor(U()*511),W=Math.floor(U()*511),V=U()>0.5,E=V?255:95,F=V?248:78,G=V?238:62,D=V?0.05:0.06,O=1-D;for(let H=0;H<2;H++)for(let I=0;I<2;I++){let R=((W+H)*512+(X+I))*4;Y[R]=Y[R]*O+E*D,Y[R+1]=Y[R+1]*O+F*D,Y[R+2]=Y[R+2]*O+G*D}}return K.putImageData(N,0,0),{map:b8($,2,2,!0)}}function tq(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=Y6(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let W=0;W<60;W++){let V=Z()*512,E=Z()*512,F=36+Z()*90,G=$.createRadialGradient(V,E,2,V,E,F),D=Z()>0.45;G.addColorStop(0,D?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),G.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=G,$.beginPath(),$.arc(V,E,F,0,Math.PI*2),$.fill()}U.fillStyle="#808080",U.fillRect(0,0,512,512);let N=$.getImageData(0,0,512,512),Y=U.getImageData(0,0,512,512),q=N.data,X=Y.data;for(let W=0;W<24000;W++){let V=Math.floor(Z()*511),E=Math.floor(Z()*511),F=Z(),G=F>0.52,D=G?116:16,O=G?148:28,H=G?126:20,I=G?0.12:0.16,R=1-I,_=Math.floor(95+F*75);for(let T=0;T<2;T++)for(let B=0;B<2;B++){let k=((E+T)*512+(V+B))*4;q[k]=q[k]*R+D*I,q[k+1]=q[k+1]*R+O*I,q[k+2]=q[k+2]*R+H*I,X[k]=_,X[k+1]=_,X[k+2]=_}}return $.putImageData(N,0,0),U.putImageData(Y,0,0),{map:b8(Q,4,3,!0),bumpMap:b8(K,6,4,!1)}}function eq(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=Y6(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let N=0;N<90;N++){let Y=K()*512,q=K()*512,X=45+K()*120,W=K(),V=W<0.42?"rgba(38, 46, 36, 0.19)":W<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let E of[-512,0,512])for(let F of[-512,0,512]){let G=Y+E,D=q+F;if(G+X<0||G-X>512||D+X<0||D-X>512)continue;let O=$.createRadialGradient(G,D,4,G,D,X);O.addColorStop(0,V),O.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=O,$.beginPath(),$.arc(G,D,X,0,Math.PI*2),$.fill()}}let U=$.getImageData(0,0,512,512),Z=U.data;for(let N=0;N<14000;N++){let Y=Math.floor(K()*511),q=Math.floor(K()*511),X=K()>0.5,W=X?255:0,V=X?255:0,E=X?245:0,F=X?0.022:0.05,G=1-F;for(let D=0;D<2;D++)for(let O=0;O<2;O++){let H=((q+D)*512+(Y+O))*4;Z[H]=Z[H]*G+W*F,Z[H+1]=Z[H+1]*G+V*F,Z[H+2]=Z[H+2]*G+E*F}}return $.putImageData(U,0,0),b8(Q,1,1,!0)}function JY(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let K=8;for(let U=0;U<256;U+=K){let Z=U/K%2===0?0:K/2;for(let N=0;N<256;N+=K)$.fillStyle="#070809",$.beginPath(),$.arc(N+Z,U,2.3,0,Math.PI*2),$.fill()}return b8(Q,3,2,!0)}function QY(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),K=Y6(9921),U=$.createRadialGradient(512,512,40,512,512,512);U.addColorStop(0,"#222526"),U.addColorStop(0.45,"#151718"),U.addColorStop(0.85,"#0d0e10"),U.addColorStop(1,"#090a0b"),$.fillStyle=U,$.fillRect(0,0,1024,1024);for(let Z=0;Z<90;Z++){let N=K()*1024,Y=K()*1024,q=40+K()*140,X=$.createRadialGradient(N,Y,2,N,Y,q);X.addColorStop(0,K()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),X.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=X,$.beginPath(),$.arc(N,Y,q,0,Math.PI*2),$.fill()}return b8(Q,1,1,!0)}function $Y(){let $=document.createElement("canvas");$.width=512,$.height=256;let K=$.getContext("2d");K.fillStyle="#141618",K.fillRect(0,0,512,256),K.strokeStyle="rgba(255,255,255,0.03)",K.lineWidth=1;for(let U=0;U<512;U+=8)K.beginPath(),K.moveTo(U,0),K.lineTo(U,256),K.stroke();for(let U=0;U<256;U+=8)K.beginPath(),K.moveTo(0,U),K.lineTo(512,U),K.stroke();return K.fillStyle="rgba(210, 214, 218, 0.55)",K.font="bold 20px sans-serif",K.textAlign="center",K.fillText("STUDIO PRO",256,222),K.fillStyle="rgba(180, 184, 188, 0.35)",K.font="11px sans-serif",K.fillText("SOFTBOX 90×60",256,238),b8($,1,1,!0)}function TK(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=128,U=128;$.fillStyle="#111315",$.fillRect(0,0,256,256);let Z=$.createRadialGradient(K,U,104.96,K,U,125.44);Z.addColorStop(0,"#181a1d"),Z.addColorStop(0.7,"#262a2e"),Z.addColorStop(1,"#0c0d0e"),$.fillStyle=Z,$.beginPath(),$.arc(K,U,125.44,0,Math.PI*2),$.fill(),$.fillStyle="#121417",$.beginPath(),$.arc(K,U,112.64,0,Math.PI*2),$.fill();let N=[{x:K,y:U,tint:"rgba(255, 253, 247, 0.96)"}],Y=["rgba(255, 252, 244, 0.95)","rgba(248, 250, 255, 0.95)","rgba(255, 253, 247, 0.96)"];for(let q=0;q<6;q++){let X=q*Math.PI*2/6;N.push({x:K+Math.cos(X)*44,y:U+Math.sin(X)*44,tint:Y[q%Y.length]})}for(let q=0;q<11;q++){let X=q*Math.PI*2/11+0.14;N.push({x:K+Math.cos(X)*84,y:U+Math.sin(X)*84,tint:q%3===0?"rgba(255, 252, 244, 0.95)":"rgba(248, 250, 255, 0.95)"})}for(let q of N){$.fillStyle="#9aa0a6",$.beginPath(),$.arc(q.x,q.y,17,0,Math.PI*2),$.fill(),$.fillStyle="#242629",$.beginPath(),$.arc(q.x,q.y,15,0,Math.PI*2),$.fill();let X=$.createRadialGradient(q.x,q.y,1.5,q.x,q.y,14.5);X.addColorStop(0,"#ffffff"),X.addColorStop(0.32,q.tint),X.addColorStop(0.72,"rgba(148, 150, 154, 0.85)"),X.addColorStop(1,"#242629"),$.fillStyle=X,$.beginPath(),$.arc(q.x,q.y,14.2,0,Math.PI*2),$.fill(),$.strokeStyle="rgba(255, 255, 255, 0.52)",$.lineWidth=1,$.beginPath(),$.arc(q.x,q.y,8.5,0,Math.PI*2),$.stroke()}$.fillStyle="#4f5458";for(let q=0;q<4;q++){let X=Math.PI/4+q*Math.PI/2;$.beginPath(),$.arc(K+Math.cos(X)*104,U+Math.sin(X)*104,3,0,Math.PI*2),$.fill()}return b8(Q,1,1,!0)}function wK(){let $=document.createElement("canvas");$.width=128,$.height=64;let K=$.getContext("2d");K.fillStyle="#f2f4f7",K.fillRect(0,0,128,64);let U=28,Z=32;K.fillStyle="#2563c9";for(let N=0;N<8;N++){let Y=N*Math.PI/4;K.save(),K.translate(U+Math.cos(Y)*11,Z+Math.sin(Y)*11),K.rotate(Y),K.fillRect(-3,-2.5,6,5),K.restore()}return K.beginPath(),K.arc(U,Z,10,0,Math.PI*2),K.fill(),K.fillStyle="#f2f4f7",K.beginPath(),K.arc(U,Z,5,0,Math.PI*2),K.fill(),K.fillStyle="#181a1d",K.font="bold 15px sans-serif",K.textBaseline="middle",K.fillText("Free",48,22),K.font="bold 18px sans-serif",K.fillText("COLOR",48,42),b8($,1,1,!0)}function KY(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),U=K.createLinearGradient(0,0,0,576);U.addColorStop(0,"#0a1526"),U.addColorStop(0.55,"#132844"),U.addColorStop(0.84,"#1f3b5c"),U.addColorStop(1,"#2b323b"),K.fillStyle=U,K.fillRect(0,0,1024,576);let Z=K.createRadialGradient(512,357.12,24,512,357.12,471.04);Z.addColorStop(0,"rgba(130, 178, 224, 0.34)"),Z.addColorStop(0.55,"rgba(72, 122, 176, 0.16)"),Z.addColorStop(1,"rgba(10, 21, 38, 0)"),K.fillStyle=Z,K.fillRect(0,0,1024,576);let N=K.createRadialGradient(512,552.96,12,512,552.96,389.12);N.addColorStop(0,"rgba(232, 168, 108, 0.32)"),N.addColorStop(0.5,"rgba(200, 130, 76, 0.1)"),N.addColorStop(1,"rgba(200, 130, 76, 0)"),K.fillStyle=N,K.fillRect(0,0,1024,576),K.fillStyle="rgba(0, 0, 0, 0.14)";for(let V=0;V<576;V+=6)K.fillRect(0,V,1024,1.5);K.fillStyle="rgba(0, 0, 0, 0.08)";for(let V=0;V<1024;V+=6)K.fillRect(V,0,1,576);let Y=8,q=5;K.strokeStyle="rgba(6, 10, 16, 0.42)",K.lineWidth=2;for(let V=1;V<Y;V++){let E=Math.round(V*1024/Y);K.beginPath(),K.moveTo(E,0),K.lineTo(E,576),K.stroke()}for(let V=1;V<q;V++){let E=Math.round(V*576/q);K.beginPath(),K.moveTo(0,E),K.lineTo(1024,E),K.stroke()}let X=K.createRadialGradient(512,288,184.32,512,288,634.88);X.addColorStop(0,"rgba(0, 0, 0, 0)"),X.addColorStop(1,"rgba(4, 8, 14, 0.45)"),K.fillStyle=X,K.fillRect(0,0,1024,576);let W=b8($,1,1,!0);return W.wrapS=k9,W.wrapT=k9,W}function UY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=Y6(91427);$.fillStyle="#8b867e",$.fillRect(0,0,512,512),U.fillStyle="#808080",U.fillRect(0,0,512,512);for(let W=0;W<64;W++){let V=Z()*512,E=Z()*512,F=36+Z()*96,G=Z(),D=G<0.36?"rgba(156, 150, 141, 0.14)":G<0.72?"rgba(120, 115, 107, 0.14)":"rgba(163, 157, 147, 0.12)";for(let O of[-512,0,512])for(let H of[-512,0,512]){let I=V+O,R=E+H;if(I+F<0||I-F>512||R+F<0||R-F>512)continue;let _=$.createRadialGradient(I,R,4,I,R,F);_.addColorStop(0,D),_.addColorStop(1,"rgba(139, 134, 126, 0)"),$.fillStyle=_,$.beginPath(),$.arc(I,R,F,0,Math.PI*2),$.fill()}}let N=$.getImageData(0,0,512,512),Y=U.getImageData(0,0,512,512),q=N.data,X=Y.data;for(let W=0;W<512;W++){let V=W%4===0?-5:W%2===0?3:0;for(let E=0;E<512;E++){let F=(W*512+E)*4,G=E%3===0?-4:2,O=(Z()-0.5)*18+V+G;q[F]=Math.max(85,Math.min(182,q[F]+O)),q[F+1]=Math.max(82,Math.min(176,q[F+1]+O*0.98)),q[F+2]=Math.max(76,Math.min(168,q[F+2]+O*0.94));let H=Math.max(60,Math.min(200,Math.round(128+O*2.2)));X[F]=H,X[F+1]=H,X[F+2]=H}}return $.putImageData(N,0,0),U.putImageData(Y,0,0),{map:b8(Q,5,4,!0),bumpMap:b8(K,8,6,!1)}}function ZY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=Y6(73519);$.fillStyle="#67452a",$.fillRect(0,0,512,512),U.fillStyle="#888888",U.fillRect(0,0,512,512);let N=12,Y=512/N;for(let q=0;q<N;q++){let X=q*Y,W=(Z()-0.5)*34,V=Math.max(82,Math.min(128,Math.round(103+W))),E=Math.max(52,Math.min(90,Math.round(69+W*0.72))),F=Math.max(28,Math.min(60,Math.round(42+W*0.52)));$.fillStyle=`rgb(${V},${E},${F})`,$.fillRect(X,0,Y-1.2,512);let G=Math.round(126+(Z()-0.5)*20);U.fillStyle=`rgb(${G},${G},${G})`,U.fillRect(X,0,Y-1.2,512);for(let O=0;O<16;O++){let H=X+2+Z()*(Y-5),I=Z()>0.42,R=I?0.12+Z()*0.16:0.08+Z()*0.12;$.strokeStyle=I?`rgba(34, 19, 10, ${R})`:`rgba(164, 118, 72, ${R})`,$.lineWidth=0.7+Z()*1.6;let _=(Z()-0.5)*7,T=(Z()-0.5)*7,B=H+(Z()-0.5)*3;$.beginPath(),$.moveTo(H,0),$.bezierCurveTo(H+_,174.08,H+T,348.16,B,512),$.stroke(),U.strokeStyle=I?"rgba(92, 92, 92, 0.38)":"rgba(154, 154, 154, 0.25)",U.lineWidth=0.8+Z()*1.1,U.beginPath(),U.moveTo(H,0),U.bezierCurveTo(H+_,174.08,H+T,348.16,B,512),U.stroke()}let D=Math.floor((q*0.37+Z()*0.25)%1*512);$.fillStyle="rgba(24, 14, 8, 0.62)",$.fillRect(X,D,Y,1.3),U.fillStyle="#383838",U.fillRect(X,D,Y,1.5),$.fillStyle="rgba(24, 14, 8, 0.65)",$.fillRect(X+Y-1.2,0,1.2,512),U.fillStyle="#303030",U.fillRect(X+Y-1.2,0,1.4,512)}return{map:b8(Q,3,3,!0),bumpMap:b8(K,3,3,!1)}}function qY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=Y6(82163);$.fillStyle="#54361f",$.fillRect(0,0,512,512);let U=8,Z=512/U;for(let N=0;N<U;N++){let Y=N*Z,q=(K()-0.5)*20,X=Math.max(66,Math.min(104,Math.round(84+q))),W=Math.max(42,Math.min(72,Math.round(54+q*0.72))),V=Math.max(22,Math.min(44,Math.round(31+q*0.5)));$.fillStyle=`rgb(${X},${W},${V})`,$.fillRect(Y,0,Z,512);for(let E=0;E<18;E++){let F=Y+K()*Z,G=K()>0.44,D=0.08+K()*0.14;$.strokeStyle=G?`rgba(26, 15, 8, ${D})`:`rgba(138, 96, 58, ${D*0.85})`,$.lineWidth=0.8+K()*1.6,$.beginPath(),$.moveTo(F,0),$.bezierCurveTo(F+(K()-0.5)*6,168.96,F+(K()-0.5)*6,343.04,F+(K()-0.5)*3,512),$.stroke()}$.fillStyle="rgba(22, 12, 6, 0.25)",$.fillRect(Y+Z-1,0,1,512)}return b8(Q,2,1,!0)}function YY(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=Y6(92319);$.fillStyle="#2d3138",$.fillRect(0,0,256,256);for(let U=0;U<256;U+=2){let Z=(K()-0.5)*6,N=U%4===0?5:-4,Y=Math.round(45+N+Z),q=Math.round(49+N+Z),X=Math.round(56+N+Z);$.fillStyle=`rgb(${Y},${q},${X})`,$.fillRect(0,U,256,1.5)}for(let U=0;U<256;U+=6){let Z=0.04+K()*0.05;$.fillStyle=K()>0.5?`rgba(255,255,255,${Z})`:`rgba(0,0,0,${Z*1.3})`,$.fillRect(U,0,1,256)}return b8(Q,2,4,!0)}function NY(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),U=K.createRadialGradient(512,288,40,512,288,634.88);U.addColorStop(0,"#181e28"),U.addColorStop(1,"#0f1319"),K.fillStyle=U,K.fillRect(0,0,1024,576);let Z=8,N=5;K.strokeStyle="rgba(255, 255, 255, 0.055)",K.lineWidth=1.5;for(let Y=1;Y<Z;Y++){let q=Y*1024/Z;K.beginPath(),K.moveTo(q,0),K.lineTo(q,576),K.stroke()}for(let Y=1;Y<N;Y++){let q=Y*576/N;K.beginPath(),K.moveTo(0,q),K.lineTo(1024,q),K.stroke()}return K.strokeStyle="rgba(214, 152, 92, 0.55)",K.lineWidth=2.5,K.strokeRect(470,212,84,52),K.fillStyle="rgba(232, 186, 138, 0.85)",K.beginPath(),K.moveTo(502,227),K.lineTo(527,238),K.lineTo(502,249),K.closePath(),K.fill(),K.fillStyle="rgba(235, 232, 226, 0.88)",K.font='600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.textAlign="center",K.textBaseline="middle",K.fillText("LED 16:9 · Вставьте ссылку YouTube",512,306),K.fillStyle="rgba(167, 161, 150, 0.65)",K.font='400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.fillText("Управление в панели справа",512,342),b8($,1,1,!0)}function XY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=Y6(91207);$.fillStyle="#4b5c34",$.fillRect(0,0,512,512),U.fillStyle="#808080",U.fillRect(0,0,512,512);let N=[[62,77,44,0.24],[90,103,60,0.22],[72,86,48,0.2],[82,78,52,0.14]];for(let V=0;V<85;V++){let E=Z()*512,F=Z()*512,G=28+Z()*88,[D,O,H,I]=N[Math.floor(Z()*N.length)];for(let R of[-512,0,512])for(let _ of[-512,0,512]){let T=E+R,B=F+_;if(T<-G||T>512+G||B<-G||B>512+G)continue;let k=$.createRadialGradient(T,B,4,T,B,G);k.addColorStop(0,`rgba(${D},${O},${H},${I})`),k.addColorStop(1,`rgba(${D},${O},${H},0)`),$.fillStyle=k,$.beginPath(),$.arc(T,B,G,0,Math.PI*2),$.fill()}}let Y=$.getImageData(0,0,512,512),q=U.getImageData(0,0,512,512),X=Y.data,W=q.data;for(let V=0;V<24000;V++){let E=Math.floor(Z()*511),F=Math.floor(Z()*511),G=Z()>0.48,D=G?116:44,O=G?132:52,H=G?74:28,I=0.08+Z()*0.12,R=1-I,_=Math.floor(G?140+Z()*85:55+Z()*65),T=(F*512+E)*4;X[T]=X[T]*R+D*I,X[T+1]=X[T+1]*R+O*I,X[T+2]=X[T+2]*R+H*I,W[T]=_,W[T+1]=_,W[T+2]=_;let B=T+4;X[B]=X[B]*R+D*I*0.6,X[B+1]=X[B+1]*R+O*I*0.6,X[B+2]=X[B+2]*R+H*I*0.6}return $.putImageData(Y,0,0),U.putImageData(q,0,0),{map:b8(Q,26,26,!0),bumpMap:b8(K,26,26,!1)}}function WY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=Y6(73411);$.fillStyle="#a8a49b",$.fillRect(0,0,512,512),U.fillStyle="#929292",U.fillRect(0,0,512,512);let N=4,Y=4,q=512/N,X=512/Y,W=3;for(let D=0;D<Y;D++){let O=D%2===1?q*0.5:0;for(let H=-1;H<=N;H++){let I=H*q+O,R=D*X,_=(Z()-0.5)*18,T=Math.round(168+_),B=Math.round(164+_*0.96),k=Math.round(155+_*0.92);$.fillStyle=`rgb(${T},${B},${k})`,$.fillRect(I+W*0.5,R+W*0.5,q-W,X-W);let C=Math.round(146+(Z()-0.5)*18);U.fillStyle=`rgb(${C},${C},${C})`,U.fillRect(I+W*0.5,R+W*0.5,q-W,X-W)}}$.fillStyle="rgba(72, 68, 62, 0.52)",U.fillStyle="#2e2e2e";for(let D=0;D<Y;D++){let O=D*X;$.fillRect(0,O-1,512,2.5),U.fillRect(0,O-1,512,3);let H=D%2===1?q*0.5:0;for(let I=0;I<=N;I++){let R=(I*q+H)%512;$.fillRect(R-1,O,2.5,X),U.fillRect(R-1,O,3,X)}}let V=$.getImageData(0,0,512,512),E=U.getImageData(0,0,512,512),F=V.data,G=E.data;for(let D=0;D<16000;D++){let O=Math.floor(Z()*511),H=Math.floor(Z()*511),I=Z()>0.5,R=I?212:98,_=0.06,T=0.94,B=(H*512+O)*4;F[B]=F[B]*0.94+R*0.06,F[B+1]=F[B+1]*0.94+R*0.06,F[B+2]=F[B+2]*0.94+(R-4)*0.06,G[B]=I?168:112,G[B+1]=G[B],G[B+2]=G[B]}return $.putImageData(V,0,0),U.putImageData(E,0,0),{map:b8(Q,7,5,!0),bumpMap:b8(K,7,5,!1)}}function EY(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=$.createImageData(256,256),U=K.data,Z=128;for(let Y=0;Y<256;Y++)for(let q=0;q<256;q++){let X=(q+0.5-Z)/Z,W=(Y+0.5-Z)/Z,V=Math.hypot(X,W),E=1;if(V>=0.98)E=0;else if(V>0.48){let D=(V-0.48)/0.5;E=0.5*(1+Math.cos(Math.PI*D))}let F=Math.round(E*255),G=(Y*256+q)*4;U[G]=F,U[G+1]=F,U[G+2]=F,U[G+3]=255}$.putImageData(K,0,0);let N=new Y7(Q);return N.wrapS=k9,N.wrapT=k9,N.needsUpdate=!0,N}function FY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=Y6(61423),U=$.createLinearGradient(0,0,0,512);U.addColorStop(0,"#d8d5ce"),U.addColorStop(0.16,"#f2f0eb"),U.addColorStop(0.62,"#ebe8e1"),U.addColorStop(0.92,"#d5d0c7"),U.addColorStop(1,"#b9b3a8"),$.fillStyle=U,$.fillRect(0,0,512,512);let Z=$.createRadialGradient(256,122.88,14,256,143.36,286.72);Z.addColorStop(0,"rgba(255, 251, 240, 0.34)"),Z.addColorStop(0.55,"rgba(255, 248, 232, 0.10)"),Z.addColorStop(1,"rgba(255, 248, 232, 0.0)"),$.fillStyle=Z,$.fillRect(0,0,512,512);let N=$.createLinearGradient(0,0,112.64,0);N.addColorStop(0,"rgba(54, 48, 42, 0.28)"),N.addColorStop(1,"rgba(54, 48, 42, 0.0)"),$.fillStyle=N,$.fillRect(0,0,112.64,512);let Y=$.createLinearGradient(512,0,399.36,0);Y.addColorStop(0,"rgba(54, 48, 42, 0.28)"),Y.addColorStop(1,"rgba(54, 48, 42, 0.0)"),$.fillStyle=Y,$.fillRect(399.36,0,112.64,512);let q=$.createLinearGradient(0,0,0,71.68);q.addColorStop(0,"rgba(58, 52, 46, 0.24)"),q.addColorStop(1,"rgba(58, 52, 46, 0.0)"),$.fillStyle=q,$.fillRect(0,0,512,71.68);let X=$.getImageData(0,0,512,512),W=X.data;for(let F=0;F<1e4;F++){let G=Math.floor(K()*511),D=Math.floor(K()*511),H=K()>0.5?250:168,I=0.04,R=0.96,_=(D*512+G)*4;W[_]=W[_]*0.96+H*0.04,W[_+1]=W[_+1]*0.96+H*0.04,W[_+2]=W[_+2]*0.96+(H-4)*0.04}$.putImageData(X,0,0);let V=Math.round(20.48);$.fillStyle="#8b857c",$.fillRect(0,512-V,512,V),$.fillStyle="rgba(255, 252, 245, 0.22)",$.fillRect(0,512-V,512,2);let E=b8(Q,1,1,!0);return E.wrapS=k9,E.wrapT=k9,E}function VY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=Y6(62819);$.fillStyle="#a8a196",$.fillRect(0,0,512,512);let U=4,Z=4,N=512/U,Y=512/Z,q=4;for(let F=0;F<Z;F++)for(let G=0;G<U;G++){let D=G*N,O=F*Y,H=(K()-0.5)*18,I=Math.round(203+H),R=Math.round(197+H*0.96),_=Math.round(188+H*0.92);$.fillStyle=`rgb(${I},${R},${_})`,$.fillRect(D+q*0.5,O+q*0.5,N-q,Y-q);let T=$.createLinearGradient(D,O,D+N,O+Y);T.addColorStop(0,"rgba(255, 252, 245, 0.08)"),T.addColorStop(1,"rgba(72, 66, 58, 0.06)"),$.fillStyle=T,$.fillRect(D+q*0.5,O+q*0.5,N-q,Y-q)}for(let F=0;F<4200;F++){let G=K()*512,D=K()*512,O=K()>0.52,H=0.7+K()*1.6;$.fillStyle=O?`rgba(242, 238, 230, ${0.14+K()*0.16})`:`rgba(116, 108, 98, ${0.12+K()*0.16})`,$.fillRect(G,D,H,H)}$.fillStyle="rgba(92, 86, 78, 0.55)";for(let F=1;F<U;F++)$.fillRect(F*N-1.5,0,3,512);for(let F=1;F<Z;F++)$.fillRect(0,F*Y-1.5,512,3);let X=$.createRadialGradient(256,256,18,256,256,266.24);X.addColorStop(0,"rgba(255, 250, 238, 0.24)"),X.addColorStop(1,"rgba(255, 250, 238, 0.0)"),$.fillStyle=X,$.fillRect(0,0,512,512);let W=92.16,V=[$.createLinearGradient(0,0,W,0),$.createLinearGradient(512,0,512-W,0),$.createLinearGradient(0,0,0,W),$.createLinearGradient(0,512,0,512-W)];for(let F of V)F.addColorStop(0,"rgba(42, 38, 32, 0.34)"),F.addColorStop(1,"rgba(42, 38, 32, 0.0)");$.fillStyle=V[0],$.fillRect(0,0,W,512),$.fillStyle=V[1],$.fillRect(512-W,0,W,512),$.fillStyle=V[2],$.fillRect(0,0,512,W),$.fillStyle=V[3],$.fillRect(0,512-W,512,W);let E=b8(Q,1,1,!0);return E.wrapS=k9,E.wrapT=k9,E}function OY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=Y6(63907);$.fillStyle="#eceae4",$.fillRect(0,0,512,512);let U=$.createRadialGradient(256,256,92.16,256,256,368.64);U.addColorStop(0,"rgba(255, 251, 242, 0.34)"),U.addColorStop(0.55,"rgba(232, 228, 220, 0.05)"),U.addColorStop(1,"rgba(92, 86, 78, 0.28)"),$.fillStyle=U,$.fillRect(0,0,512,512);let Z=$.getImageData(0,0,512,512),N=Z.data;for(let q=0;q<6000;q++){let X=Math.floor(K()*511),W=Math.floor(K()*511),E=K()>0.5?250:184,F=0.035,G=0.965,D=(W*512+X)*4;N[D]=N[D]*0.965+E*0.035,N[D+1]=N[D+1]*0.965+E*0.035,N[D+2]=N[D+2]*0.965+(E-2)*0.035}$.putImageData(Z,0,0);let Y=b8(Q,1,1,!0);return Y.wrapS=k9,Y.wrapT=k9,Y}function GY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let N=Z.getContext("2d"),Y=Y6(91823);$.fillStyle="#1d2023",$.fillRect(0,0,512,512),U.fillStyle="#808080",U.fillRect(0,0,512,512),N.fillStyle="rgb(224,224,224)",N.fillRect(0,0,512,512);for(let G=0;G<85;G++){let D=Y()*512,O=Y()*512,H=36+Y()*96,I=Y()>0.48,R=I?"rgba(38, 42, 47, 0.22)":"rgba(20, 23, 26, 0.24)",_=I?"rgba(204, 204, 204, 0.16)":"rgba(242, 242, 242, 0.18)";for(let T of[-512,0,512])for(let B of[-512,0,512]){let k=D+T,C=O+B;if(k+H<0||k-H>512||C+H<0||C-H>512)continue;let z=$.createRadialGradient(k,C,2,k,C,H);z.addColorStop(0,R),z.addColorStop(1,"rgba(29, 32, 35, 0)"),$.fillStyle=z,$.beginPath(),$.arc(k,C,H,0,Math.PI*2),$.fill();let M=N.createRadialGradient(k,C,2,k,C,H);M.addColorStop(0,_),M.addColorStop(1,"rgba(224, 224, 224, 0)"),N.fillStyle=M,N.beginPath(),N.arc(k,C,H,0,Math.PI*2),N.fill()}}for(let G=0;G<512;G+=2){let D=Math.sin(G*0.14)*0.35+(Y()-0.5)*0.85,O=D>0;$.fillStyle=O?`rgba(48, 53, 59, ${(0.04+Math.abs(D)*0.08).toFixed(3)})`:`rgba(14, 16, 19, ${(0.05+Math.abs(D)*0.09).toFixed(3)})`,$.fillRect(G,0,1.5,512);let H=Math.round(128+D*28);U.fillStyle=`rgb(${H},${H},${H})`,U.fillRect(G,0,1.5,512)}let q=$.getImageData(0,0,512,512),X=U.getImageData(0,0,512,512),W=N.getImageData(0,0,512,512),V=q.data,E=X.data,F=W.data;for(let G=0;G<512;G++){let D=(G%4===0?1:-0.6)*0.5;for(let O=0;O<512;O++){let H=(G*512+O)*4,I=(O%4===0?1:-0.5)*0.5,R=Math.sin((O+G)*Math.PI*2/8)*0.45,_=(Y()-0.5)*0.9,T=I+D+R*0.65+_*0.45;V[H]=Math.max(12,Math.min(54,V[H]+T*5.2)),V[H+1]=Math.max(14,Math.min(58,V[H+1]+T*5.5)),V[H+2]=Math.max(16,Math.min(62,V[H+2]+T*5.8));let B=Math.max(20,Math.min(240,E[H]+T*34));E[H]=B,E[H+1]=B,E[H+2]=B;let k=Math.max(200,Math.min(245,F[H]-T*14+_*8));F[H]=k,F[H+1]=k,F[H+2]=k}}return $.putImageData(q,0,0),U.putImageData(X,0,0),N.putImageData(W,0,0),{map:b8(Q,6,3,!0),bumpMap:b8(K,6,3,!1),roughnessMap:b8(Z,6,3,!1)}}function HY(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),U=K.createRadialGradient(512,276.48,36,512,288,655.36);U.addColorStop(0,"#1a2029"),U.addColorStop(0.65,"#11151b"),U.addColorStop(1,"#090b0f"),K.fillStyle=U,K.fillRect(0,0,1024,576);let Z=K.createRadialGradient(512,241.92,10,512,241.92,220);Z.addColorStop(0,"rgba(214, 152, 92, 0.14)"),Z.addColorStop(1,"rgba(214, 152, 92, 0)"),K.fillStyle=Z,K.fillRect(0,0,1024,576);let N=466,Y=206,q=92,X=58,W=12;K.strokeStyle="rgba(214, 152, 92, 0.72)",K.lineWidth=3,K.beginPath(),K.moveTo(N+W,Y),K.lineTo(N+q-W,Y),K.quadraticCurveTo(N+q,Y,N+q,Y+W),K.lineTo(N+q,Y+X-W),K.quadraticCurveTo(N+q,Y+X,N+q-W,Y+X),K.lineTo(N+W,Y+X),K.quadraticCurveTo(N,Y+X,N,Y+X-W),K.lineTo(N,Y+W),K.quadraticCurveTo(N,Y,N+W,Y),K.closePath(),K.stroke(),K.fillStyle="rgba(232, 186, 138, 0.9)",K.beginPath(),K.moveTo(501,Y+16),K.lineTo(528,Y+X/2),K.lineTo(501,Y+X-16),K.closePath(),K.fill(),K.fillStyle="rgba(240, 236, 230, 0.92)",K.font='600 29px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.textAlign="center",K.textBaseline="middle",K.fillText("ТВ 16:9 · Вставьте ссылку YouTube",512,308),K.fillStyle="rgba(170, 164, 154, 0.72)",K.font='400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.fillText("Управление в панели справа",512,344);let V=b8($,1,1,!0);return V.wrapS=k9,V.wrapT=k9,V}function DY(){function J(q,X,W){let V=document.createElement("canvas");V.width=q,V.height=X;let E=V.getContext("2d");W(E,q,X);let F=b8(V,1,1,!0);return F.wrapS=k9,F.wrapT=k9,F}function Q(q,X,W,V,E,F){q.beginPath(),q.moveTo(X+F,W),q.lineTo(X+V-F,W),q.quadraticCurveTo(X+V,W,X+V,W+F),q.lineTo(X+V,W+E-F),q.quadraticCurveTo(X+V,W+E,X+V-F,W+E),q.lineTo(X+F,W+E),q.quadraticCurveTo(X,W+E,X,W+E-F),q.lineTo(X,W+F),q.quadraticCurveTo(X,W,X+F,W),q.closePath()}let $=J(512,288,(q,X,W)=>{q.fillStyle="#191923",q.fillRect(0,0,X,W),q.fillStyle="#12121a",q.fillRect(0,0,X,24),q.fillStyle="#f0008c",q.font="bold 11px sans-serif",q.fillText("FreeShow",10,16),["Проект","Песни","Фоны","Вывод"].forEach((D,O)=>{q.fillStyle=O===1?"#ffffff":"#8a8aa0",q.font="10px sans-serif",q.fillText(D,86+O*48,15)}),q.fillStyle="#20202d",q.fillRect(0,24,108,W-24),["Добро пожаловать","Ты — наш Господь","Благодать Твоя","Псалом 22","Фоны"].forEach((D,O)=>{if(q.fillStyle=O===1?"#362140":"transparent",q.fillRect(4,34+O*28,100,22),O===1)q.fillStyle="#f0008c",q.fillRect(4,34+O*28,3,22);q.fillStyle=O===1?"#fff":"#b4b4c8",q.font="9px sans-serif",q.fillText(D,12,48+O*28)});let E=["#2b3b55","#4b2545","#2a4a43","#493622","#263052","#3d2554"],F=["ТИТУЛ","КУПЛЕТ 1","ПРИПЕВ","КУПЛЕТ 2","БРИДЖ","ФИНАЛ"];for(let D=0;D<6;D++){let O=D%2,H=Math.floor(D/2),I=120+O*116,R=36+H*78;if(q.fillStyle=E[D],Q(q,I,R,108,66,5),q.fill(),D===2)q.strokeStyle="#f0008c",q.lineWidth=3,Q(q,I,R,108,66,5),q.stroke();q.fillStyle="rgba(0,0,0,0.45)",q.fillRect(I,R,108,14),q.fillStyle="#ffd1ea",q.font="bold 8px sans-serif",q.fillText(F[D],I+6,R+10),q.fillStyle="rgba(255,255,255,0.88)",q.font="9px sans-serif",q.fillText("Ты достоин славы",I+10,R+36),q.fillText("и хвалы вовек",I+10,R+49)}q.fillStyle="#12121a",q.fillRect(356,24,156,W-24),q.fillStyle="#ff4eb3",q.font="bold 9px sans-serif",q.fillText("LIVE OUTPUT",368,42);let G=q.createLinearGradient(366,50,502,128);G.addColorStop(0,"#301438"),G.addColorStop(1,"#123047"),q.fillStyle=G,Q(q,366,50,136,78,4),q.fill(),q.strokeStyle="#f0008c",q.lineWidth=2,q.stroke(),q.fillStyle="#ffffff",q.font="bold 11px sans-serif",q.textAlign="center",q.fillText("ТЫ ДОСТОИН",434,86),q.fillText("СЛАВЫ И ХВАЛЫ",434,101),q.textAlign="left",["ВСЁ","ФОН","ТЕКСТ"].forEach((D,O)=>{q.fillStyle=O===0?"#7c2348":"#2a2a3b",Q(q,366+O*47,140,42,22,4),q.fill(),q.fillStyle="#f5d7e8",q.font="bold 8px sans-serif",q.fillText(D,376+O*47,154)})}),K=J(512,288,(q,X,W)=>{q.fillStyle="#13161c",q.fillRect(0,0,X,W),q.fillStyle="#1c202a",q.fillRect(0,0,X,24),q.fillStyle="#ffb870",q.font="bold 11px sans-serif",q.fillText("LIGHTKEY · DMX CONSOLE",10,16),[["ЗАЛ","#6b7280"],["ПОКЛОН.","#6d28d9"],["ПРОПОВ.","#d97706"],["ЗАКАТ","#c2410c"],["ВОЛНА","#0284c7"],["BLACKOUT","#991b1b"]].forEach(([G,D],O)=>{let H=12+O*54;q.fillStyle=D,Q(q,H,34,48,34,5),q.fill(),q.fillStyle="#fff",q.font="bold 7.5px sans-serif",q.fillText(G,H+5,54)}),q.fillStyle="#0d1016",Q(q,346,34,154,74,5),q.fill(),q.strokeStyle="#2d3545",q.stroke(),q.fillStyle="#f59e0b",[372,412,452,482].forEach((G)=>{q.beginPath(),q.arc(G,54,5,0,Math.PI*2),q.fill()});let E=["#3b82f6","#a855f7","#a855f7","#3b82f6"];[368,396,444,472].forEach((G,D)=>{q.fillStyle=E[D],q.beginPath(),q.arc(G,84,7,0,Math.PI*2),q.fill()}),q.fillStyle="#ffd166",q.fillRect(417,74,6,20),q.fillRect(411,80,18,5),[{lbl:"ДЕЖ",lvl:0.9,col:"#f8fafc"},{lbl:"СЦЕН",lvl:0.72,col:"#ffcf91"},{lbl:"СТЕН",lvl:0.55,col:"#bfe0ff"},{lbl:"КРЕСТ",lvl:0.8,col:"#ffb870"},{lbl:"ВЛ",lvl:0.88,col:"#3b82f6"},{lbl:"ВП",lvl:0.88,col:"#a855f7"},{lbl:"НЛ",lvl:0.76,col:"#a855f7"},{lbl:"НП",lvl:0.76,col:"#3b82f6"}].forEach((G,D)=>{let O=22+D*58;q.fillStyle="#1b202b",Q(q,O,118,48,154,5),q.fill(),q.fillStyle="#0c0f14",q.fillRect(O+21,132,6,108);let H=Math.round(G.lvl*108);q.fillStyle=G.col,q.fillRect(O+21,240-H,6,H),q.fillStyle="#e5e7eb",q.fillRect(O+11,234-H,26,12),q.fillStyle="#cbd5e1",q.font="bold 8.5px sans-serif",q.textAlign="center",q.fillText(G.lbl,O+24,260),q.textAlign="left"})}),U=J(512,288,(q,X,W)=>{q.fillStyle="#1a1c20",q.fillRect(0,0,X,W),q.fillStyle="#25282e",q.fillRect(0,0,262,W),q.fillStyle="#121417",q.fillRect(0,0,262,22),q.fillStyle="#e5e7eb",q.font="bold 10px sans-serif",q.fillText("ATEM Software Control",8,15),q.fillStyle="#ef4444",q.font="bold 8.5px sans-serif",q.fillText("PROGRAM",10,42);for(let V=0;V<6;V++)q.fillStyle=V===0?"#dc2626":"#3a3e46",Q(q,10+V*32,50,28,30,3),q.fill(),q.fillStyle="#fff",q.font="bold 9px sans-serif",q.fillText(String(V+1),21+V*32,68);q.fillStyle="#22c55e",q.font="bold 8.5px sans-serif",q.fillText("PREVIEW",10,104);for(let V=0;V<6;V++)q.fillStyle=V===1?"#16a34a":"#3a3e46",Q(q,10+V*32,112,28,30,3),q.fill(),q.fillStyle="#fff",q.font="bold 9px sans-serif",q.fillText(String(V+1),21+V*32,130);q.fillStyle="#52525b",Q(q,10,168,72,36,4),q.fill(),Q(q,90,168,72,36,4),q.fill(),q.fillStyle="#fff",q.font="bold 11px sans-serif",q.fillText("CUT",33,190),q.fillText("AUTO",108,190),q.fillStyle="#111216",Q(q,212,46,28,174,4),q.fill(),q.fillStyle="#d4d4d8",Q(q,206,152,40,18,3),q.fill(),q.fillStyle="#1c1f26",q.fillRect(264,0,248,W),q.fillStyle="#111318",q.fillRect(264,0,248,22),q.fillStyle="#93c5fd",q.font="bold 10px sans-serif",q.fillText("OBS Studio · Stream / Rec",274,15),q.fillStyle="#0c0d10",q.fillRect(274,30,226,114),q.fillStyle="#334155",q.fillRect(298,52,178,70),q.fillStyle="#fbbf24",q.fillRect(383,62,8,42),q.fillRect(374,72,26,7),q.fillStyle="#252932",q.fillRect(274,154,128,122),[0.72,0.45,0.6].forEach((V,E)=>{let F=172+E*32;q.fillStyle="#cbd5e1",q.font="8px sans-serif",q.fillText(["X32 Main","YT Music","Mic Hall"][E],282,F),q.fillStyle="#0f172a",q.fillRect(282,F+6,108,8),q.fillStyle=E===0?"#22c55e":"#10b981",q.fillRect(282,F+6,Math.round(V*108),8)}),q.fillStyle="#dc2626",Q(q,412,158,90,28,4),q.fill(),q.fillStyle="#991b1b",Q(q,412,194,90,28,4),q.fill(),q.fillStyle="#fff",q.font="bold 9px sans-serif",q.fillText("● LIVE 00:42",420,175),q.fillText("● REC  00:42",420,211),q.fillStyle="#94a3b8",q.font="8px sans-serif",q.fillText("6000 kbps · 60fps",414,240)}),Z=J(512,288,(q,X,W)=>{q.fillStyle="#0b0c0e",q.fillRect(0,0,X,W);let V=(F,G,D,O,H,I,R,_,T=!0)=>{let B=q.createLinearGradient(F,G,F+D,G+O);if(B.addColorStop(0,R),B.addColorStop(1,_),q.fillStyle=B,q.fillRect(F,G,D,O),q.strokeStyle=I,q.lineWidth=I==="#3f3f46"?1.5:3,q.strokeRect(F+1,G+1,D-2,O-2),q.fillStyle="rgba(0,0,0,0.68)",q.fillRect(F+D*0.25,G+O-20,D*0.5,16),q.fillStyle="#fff",q.font=`bold ${O>90?11:8}px sans-serif`,q.textAlign="center",q.fillText(H,F+D/2,G+O-8),q.textAlign="left",T)q.fillStyle="#22c55e",q.fillRect(F+6,G+O*0.45,4,O*0.35),q.fillStyle="#eab308",q.fillRect(F+6,G+O*0.32,4,O*0.13)};V(6,6,246,134,"PREVIEW · CAM 2","#22c55e","#1e293b","#0f172a"),V(260,6,246,134,"PROGRAM · CAM 1","#ef4444","#2e241b","#14171a"),[["CAM 1","#ef4444","#2e241b","#14171a"],["CAM 2","#22c55e","#1e293b","#0f172a"],["CAM 3","#3f3f46","#1f2933","#111827"],["CAM 4","#3f3f46","#281f2d","#14101a"],["FREESHOW","#3f3f46","#3d153e","#162447"],["YT MUSIC","#3f3f46","#3d1212","#171717"],["BARS","#3f3f46","#1d4ed8","#be185d"],["BLACK","#3f3f46","#050505","#000000"]].forEach(([F,G,D,O],H)=>{let I=H%4,R=Math.floor(H/4),_=6+I*126,T=148+R*68;V(_,T,122,62,F,G,D,O,H<6)})}),N=J(512,288,(q,X,W)=>{q.fillStyle="#070707",q.fillRect(0,0,X,W),q.fillStyle="#ff0000",q.beginPath(),q.arc(20,18,8,0,Math.PI*2),q.fill(),q.fillStyle="#fff",q.font="bold 11px sans-serif",q.fillText("Music",34,22),q.fillStyle="#1f1f1f",Q(q,130,8,220,20,10),q.fill(),q.fillStyle="#737373",q.font="9px sans-serif",q.fillText("Поиск треков и плейлистов…",144,21);let V=q.createLinearGradient(28,46,226,226);V.addColorStop(0,"#991b1b"),V.addColorStop(0.5,"#7e22ce"),V.addColorStop(1,"#1d4ed8"),q.fillStyle=V,Q(q,28,46,186,182,8),q.fill(),q.fillStyle="rgba(255,255,255,0.9)",q.font="bold 16px sans-serif",q.textAlign="center",q.fillText("WORSHIP",121,130),q.fillStyle="rgba(255,255,255,0.72)",q.font="11px sans-serif",q.fillText("AMBIENT PAD",121,150),q.textAlign="left",q.fillStyle="#fff",q.font="bold 10px sans-serif",q.fillText("ДАЛЕЕ В ОЧЕРЕДИ",240,58),["01 · Warm Pad (Key C)","02 · Свет Твоей Любви","03 · Тихий Вечер · Piano","04 · Благодать (Acoustic)","05 · Молитва · Ambient"].forEach((F,G)=>{q.fillStyle=G===0?"#1f1f1f":"transparent",Q(q,236,68+G*32,254,26,4),q.fill(),q.fillStyle=G===0?"#ffffff":"#a3a3a3",q.font="10px sans-serif",q.fillText(F,246,85+G*32)}),q.fillStyle="#181818",q.fillRect(0,242,X,46),q.fillStyle="#ff0000",q.fillRect(0,242,184,3),q.fillStyle="#ffffff",q.beginPath(),q.arc(256,266,11,0,Math.PI*2),q.fill(),q.fillStyle="#000",q.fillRect(252,260,3,12),q.fillRect(257,260,3,12),q.fillStyle="#d4d4d4",q.font="10px sans-serif",q.fillText("Warm Pad (Key C) · Worship Instrumental",16,268)}),Y=J(768,512,(q,X,W)=>{q.fillStyle="#252930",q.fillRect(0,0,X,W),q.fillStyle="#1d2026",q.fillRect(10,10,X-20,210),q.fillStyle="#0a0f18",Q(q,290,24,188,134,6),q.fill(),q.strokeStyle="#475569",q.lineWidth=3,q.stroke(),q.fillStyle="#0284c7",q.fillRect(298,32,172,16),q.fillStyle="#fff",q.font="bold 9px sans-serif",q.fillText("BEHRINGER X32 · CH 01 LEAD",304,43),q.strokeStyle="rgba(148,163,184,0.22)",q.lineWidth=1;for(let E=304;E<=464;E+=32)q.beginPath(),q.moveTo(E,56),q.lineTo(E,142),q.stroke();q.strokeStyle="#38bdf8",q.lineWidth=2.5,q.beginPath(),q.moveTo(302,118),q.quadraticCurveTo(335,110,368,92),q.quadraticCurveTo(405,76,438,100),q.quadraticCurveTo(454,108,468,86),q.stroke();for(let E=0;E<3;E++)for(let F=0;F<6;F++)q.fillStyle="#3f4550",q.beginPath(),q.arc(38+F*40,48+E*48,11,0,Math.PI*2),q.fill(),q.fillStyle="#fbbf24",q.beginPath(),q.arc(38+F*40,48+E*48,3,0,Math.PI*2),q.fill();for(let E=0;E<8;E++){q.fillStyle="#0f172a",q.fillRect(500+E*30,36,10,96);let F=26+E*17%58;if(q.fillStyle="#22c55e",q.fillRect(500+E*30,132-F,10,F),F>60)q.fillStyle="#eab308",q.fillRect(500+E*30,132-F,10,F-56)}let V=["#0284c7","#0284c7","#0891b2","#059669","#d97706","#d97706","#ca8a04","#dc2626"];for(let E=0;E<16;E++){let F=14+E*28;q.fillStyle=V[E%V.length],Q(q,F,240,24,24,3),q.fill(),q.fillStyle=E%5===0?"#ef4444":"#334155",q.fillRect(F+3,272,18,12),q.fillStyle="#0f1115",q.fillRect(F+10,294,4,184),q.fillStyle="#64748b";for(let G=0;G<10;G++)q.fillRect(F+3,304+G*18,5,1.5)}for(let E=0;E<9;E++){let F=486+E*30;q.fillStyle=E===8?"#eab308":"#0ea5e9",Q(q,F,240,25,24,3),q.fill(),q.fillStyle=E===8?"#f59e0b":"#334155",q.fillRect(F+3,272,19,12),q.fillStyle="#0f1115",q.fillRect(F+10,294,5,184),q.fillStyle="#64748b";for(let G=0;G<10;G++)q.fillRect(F+3,304+G*18,5,1.5)}q.fillStyle="#94a3b8",q.font="bold 12px sans-serif",q.fillText("X32",460,224)});return{freeshow:$,lighting:K,atem:U,multiview:Z,ytmusic:N,x32:Y}}var I8={length:18,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function zO(J){let Q=new x0;Q.name="WorshipHallDiorama",J.add(Q);let $=aq(),K=CK(),U=tq(),Z=eq(),N=JY(),Y=QY(),q=$Y(),X=GY(),W=TK(),V=wK(),E=HY(),F=DY(),G=document.createElement("canvas");G.width=1024,G.height=576;let D=new Y7(G);D.colorSpace=Z6,D.wrapS=k9,D.wrapT=k9,D.anisotropy=8;let O={birch:new u0({map:K.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new u0({map:K.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new u0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new u0({map:Z,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new u0({map:Z,color:13159878,roughness:0.95,metalness:0.02}),carpet:new u0({map:U.map,bumpMap:U.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new u0({map:U.map,bumpMap:U.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new u0({color:1316630,roughness:0.65,metalness:0.12}),doorLeaf:new u0({map:K.map,color:8149826,roughness:0.56,metalness:0.04}),doorPanelInset:new u0({map:K.map,color:6769205,roughness:0.62,metalness:0.04}),doorFrame:new u0({color:2367774,roughness:0.52,metalness:0.18}),curtain:new FK({map:X.map,bumpMap:X.bumpMap,bumpScale:0.008,roughnessMap:X.roughnessMap,color:16777215,roughness:0.92,metalness:0,sheen:0.72,sheenRoughness:0.58,sheenColor:new N8(5002074),vertexColors:!0,side:R9}),pewWood:new u0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new u0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new u0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new u0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new u0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new u0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new u0({map:N,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new u0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new u0({map:N,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new u0({map:q,color:16777215,roughness:0.82,metalness:0.05,side:R9}),softboxPlain:new u0({color:1316376,roughness:0.84,metalness:0.05,side:R9}),softboxTrussDiffuser:new u0({color:4737871,emissive:0,emissiveIntensity:0,roughness:0.52,envMapIntensity:0.15,side:R9}),softboxWallDiffuser:new u0({color:4737871,emissive:0,emissiveIntensity:0,roughness:0.52,envMapIntensity:0.15,side:R9}),ledTube:new u0({color:4343371,emissive:0,emissiveIntensity:0,roughness:0.45,envMapIntensity:0.12}),crossMetal:new u0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new u0({color:1711391,emissive:0,emissiveIntensity:0,roughness:0.45,envMapIntensity:0.08}),freeColorBadge:new u0({map:V,color:16777215,roughness:0.45,metalness:0.05}),tvBezel:new u0({color:1184533,roughness:0.38,metalness:0.45}),tvOffMat:new u0({color:1381398,emissive:0,emissiveIntensity:0,roughness:0.12,metalness:0.28}),tvStandbyMat:new u0({map:E,emissiveMap:E,color:16777215,emissive:16777215,emissiveIntensity:0.85,roughness:0.62,metalness:0.04}),tvFreeshowMat:new u0({map:D,emissiveMap:D,color:16777215,emissive:16777215,emissiveIntensity:0.92,roughness:0.42,metalness:0.06}),tvHoleMat:new C9({color:0,opacity:0,transparent:!1,blending:B6,fog:!1,toneMapped:!1,side:b6}),boothDeskTop:new u0({color:1842978,roughness:0.72,metalness:0.1}),studioFloor:new u0({map:Y,color:16777215,roughness:0.9,metalness:0.04})},H={};for(let R0 of["freeshow","lighting","atem","multiview","ytmusic","x32"]){let P0=F[R0],K0=R0==="x32";H[R0]=new u0({map:P0,emissiveMap:P0,color:16777215,emissive:16777215,emissiveIntensity:K0?0.34:0.82,roughness:K0?0.48:0.24,metalness:K0?0.18:0.08})}let I=Array.from({length:4},()=>new u0({map:W,emissiveMap:W,color:3685442,emissive:0,emissiveIntensity:0,roughness:0.24,metalness:0.22})),R=new w(new n6(48,64),O.studioFloor);R.rotation.x=-Math.PI/2,R.position.y=-(I8.plinthHeight+0.08),R.receiveShadow=!0,Q.add(R);let{wallNegX:_,wallPosX:T,wallNegZ:B,wallPosZ:k,roofGroup:C}=MO(Q,O);_O(Q,O),LO(Q,O);let{curtainGroup:z,crossGlowParts:M,tvPanel:y,tvInfo:p}=kO(_,O,C),h=new f(M.crossPosition.x,2.08,0),d=IO(Q,C,O,I,h),l=PO(C,O);AO(B,O,l),CO(C,O);let s=TO(C,O);jO(Q,O);let{boothInteractiveGroup:Q0,boothStations:r}=SO(Q,O,H);E6(_,[z]),E6(T,[]),E6(B,[]),E6(k,[]),E6(C,[y]),E6(Q,[_,T,B,k,C,y,Q0]);let F0=yO(J,Q,l,s,M,d,h,p),O0={screenX:p.tvX,screenCenterY:p.tvY,screenW:p.screenW,screenH:p.screenH,displayMesh:y};return{root:Q,lights:F0,materials:O,freeColorFaceMats:I,softboxParts:l,ceilingParts:s,crossGlowParts:M,ledMeta:O0,boothInteractiveGroup:Q0,boothStations:r,boothScreenMats:H,boothScreenTex:F,tvFreeshowCanvas:G,tvFreeshowTex:D,wallNegX:_,wallPosX:T,wallNegZ:B,wallPosZ:k,roofGroup:C}}function MO(J,Q){let{length:$,width:K,height:U,eaveHeight:Z,bevelStartZ:N,wallThick:Y,plinthHeight:q,plinthOverhang:X}=I8,W=$/2,V=K/2,E=new x0;E.name="DioramaShell",J.add(E);let F=new w(new n($+2*(Y+X),q,K+2*(Y+X)),Q.birch);F.position.set(0,-q/2-0.08,0),F.castShadow=!0,F.receiveShadow=!0,E.add(F);let G=new w(new n($+2*Y,0.1,K+2*Y),Q.birchDarker);G.position.set(0,-0.05,0),G.castShadow=!0,G.receiveShadow=!0,E.add(G);let D=new w(new A8($,K),Q.carpet);D.rotation.x=-Math.PI/2,D.position.set(0,0.002,0),D.receiveShadow=!0,E.add(D);let O=new t8;O.moveTo(-(V+Y),0),O.lineTo(V+Y,0),O.lineTo(V+Y,Z+0.06),O.lineTo(-N,U+Y),O.lineTo(N,U+Y),O.lineTo(-(V+Y),Z+0.06),O.closePath();let H=new t8;H.moveTo(-V,0),H.lineTo(V,0),H.lineTo(V,Z),H.lineTo(-N,U),H.lineTo(N,U),H.lineTo(-V,Z),H.closePath();function I(B0){let n0=new o9(H);n0.rotateY(B0);let o0=n0.attributes.position,s0=n0.attributes.uv;for(let i=0;i<o0.count;i++)s0.setXY(i,(o0.getZ(i)+V)/K,o0.getY(i)/U);return s0.needsUpdate=!0,n0}let R=new x0;R.name="Hall1WallNegX",E.add(R);let _=new p9(O,{depth:Y,bevelEnabled:!1});_.rotateY(Math.PI/2);let T=new w(_,Q.exteriorShell);T.position.set(-W-Y,0,0),T.castShadow=!0,T.receiveShadow=!0,R.add(T);let B=new w(I(Math.PI/2),Q.interiorWall);B.position.set(-W+0.005,0,0),B.receiveShadow=!0,R.add(B);function k(B0=0.9,n0=2.08,o0=Y){let s0=new x0,i=0.048,L0=o0+0.016,H0=0.06,D0=0.016,f0=new w(new n(B0,0.012,o0+0.02),Q.darkMetal);f0.position.set(0,0.006,0),f0.receiveShadow=!0,s0.add(f0);let b0=new w(new n(B0,0.048,L0),Q.doorFrame);b0.position.set(0,n0-0.024,0),b0.castShadow=!0,b0.receiveShadow=!0,s0.add(b0);for(let n8 of[-1,1]){let E8=new w(new n(0.048,n0,L0),Q.doorFrame);E8.position.set(n8*(B0/2-0.024),n0/2,0),E8.castShadow=!0,E8.receiveShadow=!0,s0.add(E8)}for(let n8 of[-1,1]){let E8=n8*(o0/2+0.012),C8=new w(new n(B0+0.12-0.02,0.06,0.016),Q.doorFrame);C8.position.set(0,n0+0.03-0.015,E8),C8.castShadow=!0,s0.add(C8);for(let g8 of[-1,1]){let j8=new w(new n(0.06,n0+0.005,0.016),Q.doorFrame);j8.position.set(g8*(B0/2+0.03-0.018),n0/2,E8),j8.castShadow=!0,s0.add(j8)}}let t0=B0-0.096,H8=n0-0.048-0.014,T8=0.02,Y8=0.048,x8=new w(new n(t0,H8,Y8),Q.doorLeaf);x8.position.set(0,0.012+H8/2,T8),x8.castShadow=!0,x8.receiveShadow=!0,s0.add(x8);let E9=[{y:1.44,h:0.78},{y:0.56,h:0.62}];for(let n8 of[-1,1]){let E8=T8+n8*(Y8/2+0.004);for(let C8 of E9){let g8=new w(new n(t0-0.16,C8.h,0.008),Q.doorPanelInset);g8.position.set(0,C8.y,E8),g8.receiveShadow=!0,s0.add(g8);let j8=new w(new n(t0-0.14,0.018,0.012),Q.doorFrame);j8.position.set(0,C8.y+C8.h/2+0.004,E8),s0.add(j8);let s8=new w(new n(t0-0.14,0.018,0.012),Q.doorFrame);s8.position.set(0,C8.y-C8.h/2-0.004,E8),s0.add(s8)}}let e8=new w(new n(t0-0.06,0.15,0.006),Q.aluminum);e8.position.set(0,0.09,T8+Y8/2+0.004),s0.add(e8);let X8=t0/2-0.002;for(let n8 of[0.34,1.04,1.74]){let E8=new w(new i0(0.008,0.008,0.085,8),Q.darkMetal);E8.position.set(X8,n8,T8+Y8/2+0.008),s0.add(E8)}let u8=-t0/2+0.105,$9=1;for(let n8 of[-1,1]){let E8=T8+n8*(Y8/2),C8=new w(new n(0.036,0.165,0.01),Q.aluminum);C8.position.set(u8,$9,E8+n8*0.006),s0.add(C8);let g8=new w(new i0(0.0085,0.0085,0.034,8),Q.aluminum);g8.rotation.x=Math.PI/2,g8.position.set(u8,$9+0.022,E8+n8*0.024),s0.add(g8);let j8=new w(new n(0.115,0.018,0.02),Q.aluminum);j8.position.set(u8+0.048,$9+0.022,E8+n8*0.04),s0.add(j8)}return s0}function C(B0=1.56,n0=2.08,o0=Y){let s0=new x0,i=0.048,L0=o0+0.016,H0=0.06,D0=0.016,f0=0.012,b0=new w(new n(B0,0.012,o0+0.02),Q.darkMetal);b0.position.set(0,0.006,0),b0.receiveShadow=!0,s0.add(b0);let t0=new w(new n(B0,0.048,L0),Q.doorFrame);t0.position.set(0,n0-0.024,0),t0.castShadow=!0,t0.receiveShadow=!0,s0.add(t0);for(let e8 of[-1,1]){let X8=new w(new n(0.048,n0,L0),Q.doorFrame);X8.position.set(e8*(B0/2-0.024),n0/2,0),X8.castShadow=!0,X8.receiveShadow=!0,s0.add(X8)}for(let e8 of[-1,1]){let X8=e8*(o0/2+0.012),u8=new w(new n(B0+0.12-0.02,0.06,0.016),Q.doorFrame);u8.position.set(0,n0+0.03-0.015,X8),u8.castShadow=!0,s0.add(u8);for(let $9 of[-1,1]){let n8=new w(new n(0.06,n0+0.005,0.016),Q.doorFrame);n8.position.set($9*(B0/2+0.03-0.018),n0/2,X8),n8.castShadow=!0,s0.add(n8)}}let H8=(B0-0.096-0.012)/2,T8=n0-0.048-0.014,Y8=0.02,x8=0.048,E9=[{y:1.44,h:0.78},{y:0.56,h:0.62}];for(let e8 of[-1,1]){let X8=e8*(H8/2+0.006),u8=new w(new n(H8,T8,x8),Q.doorLeaf);u8.position.set(X8,0.012+T8/2,Y8),u8.castShadow=!0,u8.receiveShadow=!0,s0.add(u8);for(let g8 of[-1,1]){let j8=Y8+g8*(x8/2+0.004);for(let s8 of E9){let f9=new w(new n(H8-0.16,s8.h,0.008),Q.doorPanelInset);f9.position.set(X8,s8.y,j8),f9.receiveShadow=!0,s0.add(f9);let r9=new w(new n(H8-0.14,0.018,0.012),Q.doorFrame);r9.position.set(X8,s8.y+s8.h/2+0.004,j8),s0.add(r9);let z9=new w(new n(H8-0.14,0.018,0.012),Q.doorFrame);z9.position.set(X8,s8.y-s8.h/2-0.004,j8),s0.add(z9)}}let $9=new w(new n(H8-0.06,0.15,0.006),Q.aluminum);$9.position.set(X8,0.09,Y8+x8/2+0.004),s0.add($9);let n8=e8*(H8+0.006-0.002);for(let g8 of[0.34,1.04,1.74]){let j8=new w(new i0(0.008,0.008,0.085,8),Q.darkMetal);j8.position.set(n8,g8,Y8+x8/2+0.008),s0.add(j8)}let E8=e8*0.101,C8=1;for(let g8 of[-1,1]){let j8=Y8+g8*(x8/2),s8=new w(new n(0.036,0.165,0.01),Q.aluminum);s8.position.set(E8,C8,j8+g8*0.006),s0.add(s8);let f9=new w(new i0(0.0085,0.0085,0.034,8),Q.aluminum);f9.rotation.x=Math.PI/2,f9.position.set(E8,C8+0.022,j8+g8*0.024),s0.add(f9);let r9=new w(new n(0.115,0.018,0.02),Q.aluminum);r9.position.set(E8+e8*0.048,C8+0.022,j8+g8*0.04),s0.add(r9)}}for(let e8 of[-1,1]){let X8=new w(new n(0.026,T8,0.012),Q.doorFrame);X8.position.set(0,0.012+T8/2,Y8+e8*(x8/2+0.005)),s0.add(X8)}return s0}let z=0.9,M=2.08,y=1.56,p=new x0;p.name="Hall1WallPosX",E.add(p);let h=1.52,d=new t8;d.moveTo(-(V+Y),0),d.lineTo(h-y/2,0),d.lineTo(h-y/2,M),d.lineTo(h+y/2,M),d.lineTo(h+y/2,0),d.lineTo(V+Y,0),d.lineTo(V+Y,Z+0.06),d.lineTo(-N,U+Y),d.lineTo(N,U+Y),d.lineTo(-(V+Y),Z+0.06),d.closePath();let l=new t8;l.moveTo(-V,0),l.lineTo(h-y/2,0),l.lineTo(h-y/2,M),l.lineTo(h+y/2,M),l.lineTo(h+y/2,0),l.lineTo(V,0),l.lineTo(V,Z),l.lineTo(-N,U),l.lineTo(N,U),l.lineTo(-V,Z),l.closePath();let s=new p9(d,{depth:Y,bevelEnabled:!1});s.rotateY(-Math.PI/2);let Q0=new w(s,Q.exteriorShell);Q0.position.set(W+Y,0,0),Q0.castShadow=!0,Q0.receiveShadow=!0,p.add(Q0);let r=new o9(l);r.rotateY(-Math.PI/2);let F0=r.attributes.position,O0=r.attributes.uv;for(let B0=0;B0<F0.count;B0++)O0.setXY(B0,(F0.getZ(B0)+V)/K,F0.getY(B0)/U);O0.needsUpdate=!0;let R0=new w(r,Q.interiorWall);R0.position.set(W-0.005,0,0),R0.receiveShadow=!0,p.add(R0);let P0=C(y,M,Y);P0.rotation.y=-Math.PI/2,P0.position.set(W+Y/2,0,h),p.add(P0);let K0=N- -V,N0=U-Z,C0=Math.hypot(K0,N0),M0=Math.atan2(N0,K0),V0=(-V+N)/2,z0=(Z+U)/2,y0=new x0;y0.name="Hall1WallNegZ",E.add(y0);let g=new w(new n($+2*Y,Z+0.08,Y),Q.exteriorShell);g.position.set(0,(Z+0.08)/2,-V-Y/2),g.castShadow=!0,g.receiveShadow=!0,y0.add(g);let b=new w(new A8($+0.04,Z),Q.interiorWall);b.position.set(0,Z/2,-V+0.004),b.receiveShadow=!0,y0.add(b);let S=new x0;S.position.set(0,z0,V0),S.rotation.x=-M0;let L=new w(new n($+2*Y,Y,C0+0.24),Q.exteriorShell);L.position.set(0,Y/2,0),L.castShadow=!0,L.receiveShadow=!0,S.add(L);let m=new w(new A8($+0.04,C0+0.04),Q.ceilingDark);m.rotation.x=Math.PI/2,m.position.set(0,-0.003,0),m.receiveShadow=!0,S.add(m),y0.add(S);let c=new x0;c.name="Hall1WallPosZ",E.add(c);let e=-5.32,a=7.35,E0=new t8;E0.moveTo(-(W+Y),0),E0.lineTo(e-z/2,0),E0.lineTo(e-z/2,M),E0.lineTo(e+z/2,M),E0.lineTo(e+z/2,0),E0.lineTo(a-z/2,0),E0.lineTo(a-z/2,M),E0.lineTo(a+z/2,M),E0.lineTo(a+z/2,0),E0.lineTo(W+Y,0),E0.lineTo(W+Y,Z+0.08),E0.lineTo(-(W+Y),Z+0.08),E0.closePath();let G0=new p9(E0,{depth:Y,bevelEnabled:!1}),Y0=new w(G0,Q.exteriorShell);Y0.position.set(0,0,V),Y0.castShadow=!0,Y0.receiveShadow=!0,c.add(Y0);let j=new t8;j.moveTo(-W,0),j.lineTo(-a-z/2,0),j.lineTo(-a-z/2,M),j.lineTo(-a+z/2,M),j.lineTo(-a+z/2,0),j.lineTo(-e-z/2,0),j.lineTo(-e-z/2,M),j.lineTo(-e+z/2,M),j.lineTo(-e+z/2,0),j.lineTo(W,0),j.lineTo(W,Z),j.lineTo(-W,Z),j.closePath();let A=new o9(j),o=A.attributes.position,U0=A.attributes.uv;for(let B0=0;B0<o.count;B0++)U0.setXY(B0,(o.getX(B0)+W)/$,o.getY(B0)/Z);U0.needsUpdate=!0,A.rotateY(Math.PI);let W0=new w(A,Q.interiorWall);W0.position.set(0,0,V-0.004),W0.receiveShadow=!0,c.add(W0);let X0=k(z,M,Y);X0.rotation.y=Math.PI,X0.position.set(e,0,V+Y/2),c.add(X0);let g0=k(z,M,Y);g0.rotation.y=Math.PI,g0.position.set(a,0,V+Y/2),c.add(g0);let T0=new x0;T0.position.set(0,z0,-V0),T0.rotation.x=M0;let j0=new w(new n($+2*Y,Y,C0+0.24),Q.exteriorShell);j0.position.set(0,Y/2,0),j0.castShadow=!0,j0.receiveShadow=!0,T0.add(j0);let Q8=new w(new A8($+0.04,C0+0.04),Q.ceilingDark);Q8.rotation.x=Math.PI/2,Q8.position.set(0,-0.003,0),Q8.receiveShadow=!0,T0.add(Q8),c.add(T0);let _0=new x0;_0.name="Hall1RoofGroup",E.add(_0);let S0=-2*N,K8=new w(new n($+2*Y,Y,S0+0.12),Q.exteriorShell);K8.position.set(0,U+Y/2,0),K8.castShadow=!0,K8.receiveShadow=!0,_0.add(K8);let J8=new w(new A8($+0.04,S0+0.04),Q.ceilingDark);return J8.rotation.x=Math.PI/2,J8.position.set(0,U-0.003,0),J8.receiveShadow=!0,_0.add(J8),{wallNegX:R,wallPosX:p,wallNegZ:y0,wallPosZ:c,roofGroup:_0}}function _O(J,Q){let{length:$,width:K}=I8,U=$/2,Z=K/2,N=new x0;N.name="CurvedStage",J.add(N);function Y(V,E,F,G,D){let O=new t8,H=40;O.moveTo(-U,-Z),O.lineTo(-U,Z);for(let B=0;B<=40;B++){let k=B/40,C=Z-k*K,z=C/Z,M=V+E*Math.cos(z*(Math.PI/2));O.lineTo(M,C)}O.closePath();let I=new p9(O,{depth:F,bevelEnabled:!1,curveSegments:32});I.rotateX(-Math.PI/2);let R=I.attributes.position,_=I.attributes.uv;for(let B=0;B<R.count;B++)_.setXY(B,(R.getX(B)+U)*0.18,(R.getZ(B)+Z)*0.18);_.needsUpdate=!0;let T=new w(I,[D,Q.stepTrim]);return T.position.y=G,T.castShadow=!0,T.receiveShadow=!0,T}let q=Y(-6.02,0.42,0.2,0.001,Q.carpet);N.add(q);let X=Y(-6.42,0.4,0.21,0.201,Q.stageCarpet);N.add(X);function W(V,E,F){let G=[],D=36;for(let I=0;I<=36;I++){let R=I/36,_=-Z+R*K,T=_/Z,B=V+E*Math.cos(T*(Math.PI/2))+0.008;G.push(new f(B,F,_))}let O=new o7(G),H=new w(new a7(O,44,0.014,8,!1),Q.stepTrim);H.castShadow=!0,N.add(H)}W(-6.02,0.42,0.198),W(-6.42,0.4,0.408)}function RY(J){let Q=new x0,$=new t8;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let K=new p9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});K.translate(-0.21,0,-0.31);let U=new w(K,J.speakerBox);U.castShadow=!0,U.receiveShadow=!0,Q.add(U);let Z=Math.atan2(0.23000000000000004,0.27999999999999997),N=Math.hypot(0.27999999999999997,0.23000000000000004),Y=new w(new n(N*0.88,0.014,0.54),J.speakerGrille);Y.position.set(0.075,0.228,0),Y.rotation.z=-Z,Y.castShadow=!0,Q.add(Y);let q=new n(0.12,0.06,0.018);for(let X of[-1,1]){let W=new w(q,J.darkMetal);W.position.set(-0.02,0.13,X*0.315),Q.add(W)}return Q}function LO(J,Q){let K=RY(Q);K.position.set(-6.72,0.412,2.02),K.rotation.y=Math.PI-0.32,J.add(K);let U=RY(Q);U.position.set(-6.68,0.412,-1.68),U.rotation.y=Math.PI+0.36,J.add(U)}function kO(J,Q,$=J){let K=-I8.length/2,U=I8.width/2,Z=Math.abs(I8.bevelStartZ),N=0.41,Y=new x0;Y.name="StageCurtains";let q=-U+0.03,W=U-0.03-q,V=20,G=new A8(W,1,220,28),D=G.attributes.position,O=new Float32Array(D.count*3);for(let b=0;b<D.count;b++){let S=D.getX(b),L=S/W+0.5,m=D.getY(b)+0.5,c=-S,e=Math.abs(c),a=I8.height-0.028;if(e>Z){let J8=(e-Z)/(U-Z);a=I8.height-0.028-J8*(I8.height-I8.eaveHeight)}let E0=0.41+m*(a-0.41),G0=L+0.017*Math.sin(L*13.7+0.6)+0.01*Math.sin(L*29.3+2.1),Y0=(1-m)*(0.018*Math.sin(L*19.1+1.2)+0.011*Math.cos(L*9.3)),j=(G0+Y0)*V*Math.PI*2,o=(Math.sin(j)+0.2*Math.sin(2*j-0.45))/1.2,U0=0.95+0.19*Math.sin(L*11.4+0.8)*Math.cos(L*7.1+1.5),W0=m>0.88?0.68+0.32*(1-(m-0.88)/0.12):1,X0=1+Math.pow(Math.max(0,1-m),2.2)*0.18,g0=0.058*U0*W0*X0,T0=Math.sin(L*41+m*2.2)*0.008*(1-m*0.5),j0=o*g0+T0;D.setY(b,E0),D.setZ(b,j0);let _0=0.44+Math.max(0,Math.min(1,o*0.5+0.5))*0.6,S0=m>0.92?0.7+0.3*(1-(m-0.92)/0.08):1,K8=m<0.08?0.65+0.35*(m/0.08):1;_0=Math.min(1.06,_0*S0*K8),O[b*3]=_0,O[b*3+1]=_0,O[b*3+2]=_0}G.setAttribute("color",new s9(O,3)),G.computeVertexNormals();let H=new w(G,Q.curtain);H.rotation.y=Math.PI/2,H.position.set(K+0.105,0,0),H.castShadow=!0,H.receiveShadow=!0,Y.add(H);let I=K+0.105,R=0.022;function _(b,S){let L=new f().subVectors(S,b),m=L.length(),c=new w(new n(0.036,0.026,m+0.02),Q.darkMetal);c.position.copy(b).add(S).multiplyScalar(0.5);let e=new f(0,0,1);c.quaternion.setFromUnitVectors(e,L.normalize()),Y.add(c)}let T=I8.height-R,B=I8.eaveHeight-R;_(new f(I,T,-Z),new f(I,T,Z)),_(new f(I,B,-U+0.03),new f(I,T,-Z)),_(new f(I,T,Z),new f(I,B,U-0.03)),J.add(Y);let k=new x0;k.position.set(K+0.27,2.02,0);let C=new w(new n(0.055,1.32,0.068),Q.crossMetal);C.castShadow=!0,k.add(C);let z=new w(new n(0.055,0.068,0.78),Q.crossMetal);z.position.set(0,0.24,0),z.castShadow=!0,k.add(z);let M=new w(new n(0.016,1.32,0.074),Q.crossGlow);M.position.set(-0.031,0,0),k.add(M);let y=new w(new n(0.016,0.074,0.78),Q.crossGlow);y.position.set(-0.031,0.24,0),k.add(y);for(let b of[-0.42,0.24]){let S=new w(new i0(0.012,0.012,0.24,8),Q.darkMetal);S.rotation.z=Math.PI/2,S.position.set(-0.13,b,0),k.add(S)}J.add(k);let p=-6.05,h=0,d=3.08,l=1.312,s=0.738,Q0=new x0;Q0.name="CeilingSuspendedTV",Q0.position.set(p,d,h);let r=I8.height-d,F0=new w(new n(0.24,0.024,0.24),Q.darkMetal);F0.position.set(-0.08,r-0.014,0),Q0.add(F0);let O0=new i0(0.008,0.008,0.018,8);for(let b of[-0.08,0.08])for(let S of[-0.08,0.08]){let L=new w(O0,Q.aluminum);L.position.set(-0.08+b,r-0.026,S),Q0.add(L)}let R0=r*0.55,P0=r-R0+0.04,K0=new w(new i0(0.026,0.026,R0,14),Q.darkMetal);K0.position.set(-0.08,r-R0/2,0),K0.castShadow=!0,Q0.add(K0);let N0=new w(new i0(0.034,0.034,0.05,14),Q.aluminum);N0.position.set(-0.08,r-R0,0),Q0.add(N0);let C0=new w(new i0(0.02,0.02,P0,14),Q.darkMetal);C0.position.set(-0.08,P0/2-0.02,0),C0.castShadow=!0,Q0.add(C0);let M0=new x0;M0.rotation.z=-0.09,Q0.add(M0);let V0=new w(new n(0.07,0.16,0.14),Q.darkMetal);V0.position.set(-0.055,0,0),M0.add(V0);let z0=new w(new n(0.025,0.06,0.58),Q.darkMetal);z0.position.set(-0.035,0,0),M0.add(z0);for(let b of[-0.24,0.24]){let S=new w(new n(0.022,0.42,0.035),Q.darkMetal);S.position.set(-0.025,0,b),M0.add(S)}let y0=new w(new n(0.048,0.788,1.364),Q.tvBezel);y0.castShadow=!0,y0.receiveShadow=!0,M0.add(y0);let g=new w(new A8(l,s),Q.tvOffMat);return g.name="Hall1TvDisplayFace",g.rotation.y=Math.PI/2,g.position.set(0.026,0,0),M0.add(g),$.add(Q0),{curtainGroup:Y,crossGlowParts:{glowMeshes:[M,y],crossPosition:k.position.clone()},tvPanel:g,tvInfo:{tvX:p,tvY:d,screenW:l,screenH:s}}}function IO(J,Q,$,K,U){let Z=-I8.length/2+0.38,N=1.52,Y=0.412,q=[{parent:Q,pos:new f(Z,I8.height,1.52),ceiling:!0},{parent:Q,pos:new f(Z,I8.height,-1.52),ceiling:!0},{parent:J,pos:new f(Z,0.412,1.52),ceiling:!1},{parent:J,pos:new f(Z,0.412,-1.52),ceiling:!1}],X=[];return q.forEach((W,V)=>{let E=new x0;E.name=`ChamberFreeColor_${V}`,E.position.copy(W.pos),W.parent.add(E);let F,G;if(W.ceiling){let D=new w(new n(0.14,0.016,0.14),$.darkMetal);D.position.set(0,-0.008,0),D.castShadow=!0,E.add(D);let O=new i0(0.006,0.006,0.01,6);for(let M of[-0.048,0.048])for(let y of[-0.048,0.048]){let p=new w(O,$.aluminum);p.position.set(M,-0.018,y),E.add(p)}let H=new w(new i0(0.014,0.014,0.03,10),$.darkMetal);H.position.set(0,-0.031,0),E.add(H),F=-0.203;let I=new f(W.pos.x,W.pos.y+F,W.pos.z),R=new f().subVectors(U,I),_=Math.hypot(R.x,R.z),T=R.clone().normalize();X.push(I.clone().addScaledVector(T,0.1)),G=new x0,G.position.set(0,-0.045,0),G.rotation.y=Math.atan2(R.x,R.z),E.add(G);let B=F- -0.045,k=new w(new n(0.325,0.02,0.026),$.darkMetal);k.position.set(0,-0.01,0),G.add(k);let C=new w(new n(0.3,0.018,0.024),$.darkMetal);C.position.set(0,-0.032,-0.048),C.rotation.x=0.24,G.add(C);for(let M of[-1,1]){let y=new w(new n(0.018,Math.abs(B)+0.016,0.024),$.darkMetal);y.position.set(M*0.154,B/2,0),G.add(y);let p=new w(new n(0.016,Math.abs(B)-0.01,0.022),$.darkMetal);p.position.set(M*0.142,B/2-0.008,-0.024),p.rotation.x=-0.26,G.add(p);let h=new w(new i0(0.026,0.026,0.024,10),$.darkMetal);h.rotation.z=Math.PI/2,h.position.set(M*0.17,B,0),G.add(h)}let z=rQ($,K[V]);z.position.set(0,B,0),z.rotation.x=Math.atan2(-R.y,_),G.add(z)}else{F=0.175;let D=new f(W.pos.x,W.pos.y+F,W.pos.z),O=new f().subVectors(U,D),H=Math.hypot(O.x,O.z),I=O.clone().normalize();X.push(D.clone().addScaledVector(I,0.1)),G=new x0,G.position.set(0,0,0),G.rotation.y=Math.atan2(O.x,O.z),E.add(G);let _=Math.sin(0.44)*F,T=Math.hypot(F-0.012,_);for(let k of[-1,1]){let C=k*_,z=new w(new n(0.328,0.016,0.024),$.darkMetal);z.position.set(0,0.01,C),z.castShadow=!0,G.add(z);for(let M of[-1,1]){let y=new w(new i0(0.014,0.015,0.008,8),$.darkMetal);y.position.set(M*0.135,0.004,C),G.add(y);let p=new f(M*0.152,0.014,C),h=new f(M*0.152,F,0),d=new f().subVectors(h,p),l=new w(new n(0.018,T,0.022),$.darkMetal);l.position.copy(p).add(h).multiplyScalar(0.5),l.quaternion.setFromUnitVectors(new f(0,1,0),d.normalize()),l.castShadow=!0,G.add(l)}}for(let k of[-1,1]){let C=new w(new i0(0.026,0.026,0.026,10),$.darkMetal);C.rotation.z=Math.PI/2,C.position.set(k*0.17,F,0),G.add(C)}let B=rQ($,K[V]);B.position.set(0,F,0),B.rotation.x=Math.atan2(-O.y,H),G.add(B)}}),X}function BO(J,Q=0.018){let $=new x0;$.name="HalfCouplerClamp";let K=Q+0.017,U=0.046,Z=new w(new C6(Q+0.009,0.011,10,22),J.aluminum);Z.scale.set(1,1,1.85),Z.castShadow=!0,$.add(Z);let N=new w(new n(0.026,0.024,U),J.aluminum);N.position.set(-K-0.004,0,0),$.add(N);let Y=new w(new i0(0.0055,0.0055,U+0.01,8),J.darkMetal);Y.rotation.x=Math.PI/2,Y.position.set(-K-0.008,0,0),$.add(Y);let q=new w(new n(0.032,0.028,U*0.85),J.aluminum);q.position.set(K+0.006,0.004,0),$.add(q);let X=new w(new i0(0.0055,0.0055,0.075,8),J.aluminum);X.rotation.z=Math.PI/2,X.position.set(K+0.026,0.006,0),$.add(X);let W=new w(new i0(0.013,0.013,0.02,12),J.darkMetal);W.rotation.z=Math.PI/2,W.position.set(K+0.056,0.006,0),$.add(W);let V=new w(new n(0.014,0.068,0.018),J.darkMetal);V.position.set(K+0.062,0.006,0),V.rotation.x=0.35,$.add(V);let E=new w(new n(0.034,0.026,0.042),J.aluminum);E.position.set(0,-K-0.004,0),$.add(E);let F=0.11,G=new w(new i0(0.0095,0.0095,F,12),J.aluminum);G.position.set(0,-K-0.014-F/2,0),G.castShadow=!0,$.add(G);let D=new w(new i0(0.013,0.013,0.012,12),J.darkMetal);return D.position.set(0,-K-0.022,0),$.add(D),{group:$,pinTipY:-K-0.014-F}}function MY(J,Q,$,K,U){let Z=J/2,N=Q/2,Y=$/2,q=K/2,X=-U/2,W=U/2,V=[],E=[];function F(k,C,z,M,y=!1){if(V.push(...k,...C,...z,...k,...z,...M),y)E.push(1,0,0,0,0,1,1,0,0,1,1,1);else E.push(0,0,1,0,1,1,0,0,1,1,0,1)}let G=[-Z,N,X],D=[Z,N,X],O=[Z,-N,X],H=[-Z,-N,X],I=[-Y,q,W],R=[Y,q,W],_=[Y,-q,W],T=[-Y,-q,W];F(G,D,R,I),F(H,G,I,T),F(D,O,_,R),F(_,T,H,O,!1);let B=new I9;return B.setAttribute("position",new P8(V,3)),B.setAttribute("uv",new P8(E,2)),B.addGroup(0,18,0),B.addGroup(18,6,1),B.computeVertexNormals(),B}function PO(J,Q){let $=new x0;$.name="LightingTruss",J.add($);let K=-4.02,U=3.36,Z=-1.68,N=1.68,Y=N-Z,q=(Z+N)/2,X=0.125,W=0.018,V=new i0(W,W,Y,10);V.rotateX(Math.PI/2);let E=[[-X,-X],[X,-X],[-X,X],[X,X]];for(let[C,z]of E){let M=new w(V,Q.aluminum);M.position.set(K+C,U+z,q),M.castShadow=!0,$.add(M)}let F=new f(0,1,0);function G(C,z,M=0.009){let y=new f().subVectors(z,C),p=y.length(),h=new w(new i0(M,M,p,6),Q.aluminum);h.position.copy(C).add(z).multiplyScalar(0.5),h.quaternion.setFromUnitVectors(F,y.normalize()),$.add(h)}let D=15,O=Y/D;for(let C=0;C<=D;C++){let z=Z+C*O;if(C===0||C===D||C%2===0){let M=new f(K-X,U-X,z),y=new f(K+X,U-X,z),p=new f(K+X,U+X,z),h=new f(K-X,U+X,z);G(M,y,0.011),G(y,p,0.011),G(p,h,0.011),G(h,M,0.011)}if(C<D){let M=z+O,y=C%2===0;G(new f(K+X,U+(y?-X:X),z),new f(K+X,U+(y?X:-X),M)),G(new f(K-X,U+(y?X:-X),z),new f(K-X,U+(y?-X:X),M)),G(new f(K+(y?-X:X),U+X,z),new f(K+(y?X:-X),U+X,M)),G(new f(K+(y?X:-X),U-X,z),new f(K+(y?-X:X),U-X,M))}}let H=[-1.46,0,1.46];for(let C of H){let z=I8.height-(U+X),M=new w(new i0(0.014,0.014,z,8),Q.darkMetal);M.position.set(K,U+X+z/2,C),$.add(M);let y=new w(new n(0.18,0.025,0.18),Q.darkMetal);y.position.set(K,I8.height-0.014,C),$.add(y)}let I=MY(0.24,0.22,0.94,0.48,0.44),R=[Q.softboxPlain,Q.softboxHood],_=new f(-7.65,1.32,0),T=[],B=[];function k(C,z=1){let M=K+z*X,y=U-X,p=new x0;p.position.set(M,y,C),$.add(p);let{group:h,pinTipY:d}=BO(Q,W);if(z<0)h.rotation.y=Math.PI;p.add(h);let l=y+d-0.16,s=new f(M,l,C),Q0=new f().subVectors(_,s),r=Math.hypot(Q0.x,Q0.z),F0=Math.atan2(Q0.x,Q0.z),O0=Math.atan2(-Q0.y,r),R0=new x0;R0.position.set(0,d,0),R0.rotation.y=F0,p.add(R0);let P0=new w(new i0(0.019,0.022,0.072,14),Q.darkMetal);P0.position.set(0,0.018,0),R0.add(P0);let K0=new w(new i0(0.005,0.005,0.045,8),Q.aluminum);K0.rotation.z=Math.PI/2,K0.position.set(0.024,0.022,0),R0.add(K0);let N0=new w(new n(0.012,0.036,0.014),Q.darkMetal);N0.position.set(0.046,0.022,0),R0.add(N0);let C0=new w(new n(0.31,0.026,0.034),Q.darkMetal);C0.position.set(0,-0.022,0),C0.castShadow=!0,R0.add(C0);for(let e of[-1,1]){let a=new w(new n(0.024,0.165,0.034),Q.darkMetal);a.position.set(e*0.145,-0.095,0),a.castShadow=!0,R0.add(a);let E0=new w(new i0(0.024,0.024,0.02,14),Q.aluminum);if(E0.rotation.z=Math.PI/2,E0.position.set(e*0.164,-0.16,0),R0.add(E0),e===1){let G0=new w(new n(0.014,0.068,0.018),Q.darkMetal);G0.position.set(0.18,-0.175,-0.018),G0.rotation.x=0.5,R0.add(G0)}}let M0=new x0;M0.position.set(0,-0.16,0),M0.rotation.x=O0,R0.add(M0);let V0=new w(new i0(0.11,0.118,0.28,18),Q.darkMetal);V0.rotation.x=Math.PI/2,V0.position.set(0,0,-0.02),V0.castShadow=!0,M0.add(V0);let z0=new w(new i0(0.125,0.125,0.04,18),Q.aluminum);z0.rotation.x=Math.PI/2,z0.position.set(0,0,0.11),M0.add(z0);let y0=new w(new i0(0.082,0.102,0.055,16),Q.aluminum);y0.rotation.x=Math.PI/2,y0.position.set(0,0,-0.175),M0.add(y0);let g=new w(new C6(0.052,0.008,8,16,Math.PI),Q.darkMetal);g.position.set(0,0.095,-0.11),g.rotation.y=Math.PI/2,M0.add(g);let b=new w(I,R);b.position.set(0,0,0.34),b.castShadow=!0,M0.add(b);let S=new w(new A8(0.88,0.43),Q.softboxTrussDiffuser);S.position.set(0,0,0.545),M0.add(S),T.push(S);let L=new o7([new f(-z*X*0.2,2*X,0.08),new f(0.06*z,X,0.11),new f(0.08*z,-0.06,0.05),new f(0,d-0.03,0)]),m=new w(new a7(L,18,0.0038,6,!1),Q.aluminum);p.add(m);let c=Q0.clone().normalize();B.push(s.clone().addScaledVector(c,0.56))}return k(1.32,1),k(-1.32,-1),{diffuserMeshes:T,lampPositions:B,stageAimCenter:_}}function AO(J,Q,$){let K=new x0;K.name="WallMountedSquareSoftbox",J.add(K);let U=I8.width/2,Z=I8.bevelStartZ- -U,N=I8.height-I8.eaveHeight,Y=Math.atan2(N,Z),q=0.78,X=-1.15,W=-U+q*Z,V=I8.eaveHeight+q*N,E=-Math.cos(Y),F=Math.sin(Y),G=0.14,D=new x0;D.position.set(X,V,W),D.rotation.x=-Y,K.add(D);let O=new w(new n(0.16,0.016,0.26),Q.darkMetal);O.position.set(0,-0.01,0),O.castShadow=!0,O.receiveShadow=!0,D.add(O);let H=new i0(0.007,0.007,0.014,6);for(let a of[-0.055,0.055])for(let E0 of[-0.095,0.095]){let G0=new w(H,Q.aluminum);G0.position.set(a,-0.02,E0),D.add(G0)}let I=new w(new n(0.036,G,0.036),Q.darkMetal);I.position.set(0,-0.01-G/2,0),I.castShadow=!0,D.add(I);let R=new f(0,-0.012,0.095),_=new f(0,-0.1,0),T=new f().subVectors(_,R),B=new w(new n(0.024,T.length(),0.024),Q.darkMetal);B.position.copy(R).add(_).multiplyScalar(0.5),B.quaternion.setFromUnitVectors(new f(0,1,0),T.clone().normalize()),B.castShadow=!0,D.add(B);let k=V+E*G,C=W+F*G,z=new w(new n(0.044,0.044,0.044),Q.darkMetal);z.position.set(X,k,C),K.add(z);let M=0.065,y=k-0.022,p=y-M,h=new w(new i0(0.0095,0.0095,M,12),Q.aluminum);h.position.set(X,y-M/2,C),h.castShadow=!0,K.add(h);let d=new w(new i0(0.013,0.013,0.012,12),Q.darkMetal);d.position.set(X,y-0.016,C),K.add(d);let l=C,s=p-0.14,Q0=new f(X,s,l),r=new f(-4.65,1.1,0.15),F0=new f().subVectors(r,Q0),O0=Math.hypot(F0.x,F0.z),R0=Math.atan2(F0.x,F0.z),P0=Math.atan2(-F0.y,O0),K0=new x0;K0.position.set(X,p,l),K0.rotation.y=R0,K.add(K0);let N0=new w(new i0(0.019,0.022,0.072,14),Q.darkMetal);N0.position.set(0,0.018,0),K0.add(N0);let C0=new w(new i0(0.005,0.005,0.045,8),Q.aluminum);C0.rotation.z=Math.PI/2,C0.position.set(0.024,0.022,0),K0.add(C0);let M0=new w(new n(0.012,0.036,0.014),Q.darkMetal);M0.position.set(0.046,0.022,0),K0.add(M0);let V0=new w(new n(0.31,0.026,0.034),Q.darkMetal);V0.position.set(0,-0.022,0),V0.castShadow=!0,K0.add(V0);for(let a of[-1,1]){let E0=new w(new n(0.024,0.145,0.034),Q.darkMetal);E0.position.set(a*0.145,-0.088,0),E0.castShadow=!0,K0.add(E0);let G0=new w(new i0(0.024,0.024,0.02,14),Q.aluminum);if(G0.rotation.z=Math.PI/2,G0.position.set(a*0.164,-0.14,0),K0.add(G0),a===1){let Y0=new w(new n(0.014,0.068,0.018),Q.darkMetal);Y0.position.set(0.18,-0.155,-0.018),Y0.rotation.x=0.5,K0.add(Y0)}}let z0=new x0;z0.position.set(0,-0.14,0),z0.rotation.x=P0,K0.add(z0);let y0=new w(new i0(0.11,0.118,0.28,18),Q.darkMetal);y0.rotation.x=Math.PI/2,y0.position.set(0,0,-0.02),y0.castShadow=!0,z0.add(y0);let g=new w(new i0(0.125,0.125,0.04,18),Q.aluminum);g.rotation.x=Math.PI/2,g.position.set(0,0,0.11),z0.add(g);let b=new w(new i0(0.082,0.102,0.055,16),Q.aluminum);b.rotation.x=Math.PI/2,b.position.set(0,0,-0.175),z0.add(b);let S=new w(new C6(0.052,0.008,8,16,Math.PI),Q.darkMetal);S.position.set(0,0.095,-0.11),S.rotation.y=Math.PI/2,z0.add(S);let L=MY(0.22,0.22,0.62,0.62,0.42),m=new w(L,[Q.softboxPlain,Q.softboxHood]);m.position.set(0,0,0.33),m.castShadow=!0,z0.add(m);let c=new w(new A8(0.57,0.57),Q.softboxWallDiffuser);c.position.set(0,0,0.525),z0.add(c),$.diffuserMeshes.push(c);let e=F0.clone().normalize();$.wallSpotInfo={pos:Q0.clone().addScaledVector(e,0.54),target:new f(-4.65,0.55,0.15)}}function CO(J,Q){let $=new x0;$.name="SuspendedPASpeakers",J.add($);let K=new t8;K.moveTo(-0.17,-0.13),K.lineTo(0.17,-0.175),K.lineTo(0.17,0.175),K.lineTo(-0.17,0.13),K.closePath();let U=0.56,Z=new p9(K,{depth:U,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Z.translate(0,0,-U/2);function N(){let X=new x0,W=I8.height-3.28,V=0.23,E=Math.max(0.05,W-0.23-0.015),F=new w(new i0(0.017,0.017,E,10),Q.darkMetal);F.position.set(0,0.23+E/2,0),X.add(F);let G=new w(new n(0.16,0.022,0.16),Q.darkMetal);G.position.set(0,W-0.014,0),X.add(G);let D=new w(new n(0.032,0.022,U+0.09),Q.darkMetal);D.position.set(0,0.23,0),X.add(D);for(let R of[-1,1]){let _=new w(new n(0.032,0.25,0.02),Q.darkMetal);_.position.set(0,0.10500000000000001,R*(U/2+0.038)),X.add(_);let T=new w(new i0(0.015,0.015,0.028,10),Q.darkMetal);T.rotation.x=Math.PI/2,T.position.set(0,0,R*(U/2+0.032)),X.add(T)}let O=new x0;O.rotation.z=-0.22,X.add(O);let H=new w(Z,Q.paCabinet);H.castShadow=!0,H.receiveShadow=!0,O.add(H);let I=new w(new n(0.014,0.325,U-0.025),Q.paGrille);return I.position.set(0.18,0,0),O.add(I),X}let Y=N();Y.position.set(-6.05,3.28,1.38),Y.rotation.y=-0.16,$.add(Y);let q=N();q.position.set(-6.05,3.28,-1.38),q.rotation.y=0.16,$.add(q)}function TO(J,Q){let $=new x0;$.name="CeilingLEDs",J.add($);let K=[],U=[{x:-7.55,z:0,len:1.15},{x:-5.04,z:0,len:1.05},{x:-1.95,z:0,len:1.18},{x:0.95,z:0,len:1.18},{x:3.85,z:0,len:1.18},{x:6.95,z:0,len:1.18}];for(let Z of U){let N=new x0;N.position.set(Z.x,I8.height-0.032,Z.z);let Y=new w(new n(Z.len+0.08,0.028,0.09),Q.darkMetal);Y.position.y=0.014,N.add(Y);let q=new w(new n(Z.len,0.028,0.068),Q.ledTube);q.position.y=-0.008,N.add(q),K.push(q);for(let X of[-1,1]){let W=new w(new n(0.03,0.04,0.094),Q.aluminum);W.position.set(X*(Z.len/2+0.02),0.004,0),N.add(W)}$.add(N)}return{tubeMeshes:K,fixturePositions:U}}function wO(J,Q=0){let $=new x0,K=2.28,U=0.45,Z=0.42,N=0.032,Y=new w(new n(0.42,0.055,2.28),J.pewSeat);Y.position.set(0,0.45,0),Y.castShadow=!0,Y.receiveShadow=!0,$.add(Y);let q=new w(new n(0.39,0.016,2.25),J.pewSeat);q.position.set(0,0.481,0),$.add(q);let X=-0.17,W=new x0;W.position.set(0.245,0.72,0),W.rotation.z=X;let V=J.pewWood,E=new n(0.036,0.165,2.2399999999999998),F=new n(0.036,0.155,2.2399999999999998);for(let I of[E,F]){let R=I.attributes.uv;for(let _=0;_<R.count;_++)R.setXY(_,R.getX(_)+Q*0.17,R.getY(_)+Q*0.23);R.needsUpdate=!0}let G=new w(E,V);G.position.set(0,0.095,0),G.castShadow=!0,G.receiveShadow=!0,W.add(G);let D=new w(F,V);D.position.set(0,-0.085,0),D.castShadow=!0,D.receiveShadow=!0,W.add(D);for(let I of[-1.1219999999999999,1.1219999999999999]){let R=new w(new n(0.044,0.44,0.03),J.pewMetal);R.position.set(0.004,-0.02,I),R.castShadow=!0,W.add(R)}$.add(W);let O=[-1.0799999999999998,0,1.0799999999999998];for(let I of O){let R=new w(new n(0.032,0.45,0.032),J.pewMetal);R.position.set(-0.16999999999999998,0.225,I),R.castShadow=!0,$.add(R);let _=new w(new n(0.032,0.47000000000000003,0.032),J.pewMetal);_.position.set(0.19,0.225,I),_.rotation.z=-0.08,_.castShadow=!0,$.add(_);let T=new w(new n(0.39999999999999997,0.032,0.032),J.pewMetal);T.position.set(0.01,0.41200000000000003,I),$.add(T);let B=new w(new n(0.39999999999999997,0.022,0.022),J.pewMetal);B.position.set(0.01,0.14,I),$.add(B)}let H=new w(new n(0.024,0.024,2.1599999999999997),J.pewMetal);return H.position.set(0.04,0.14,0),$.add(H),$}function jO(J,Q){let $=new x0;$.name="SeatingPews",J.add($);let K=10,U=-3.1,Z=0.96,N=[1.58,-1.58],Y=0;for(let q=0;q<K;q++){let X=U+q*Z;for(let W=0;W<N.length;W++){let V=wO(Q,Y++);V.position.set(X,0.002,N[W]),$.add(V)}}}function SO(J,Q,$){let K=new x0;K.name="RearFOHBooth",J.add(K);let U=new x0;U.name="BoothInteractiveStations",J.add(U);let Z=7.26,N=I8.length/2-0.01,Y=-I8.width/2+0.01,q=0.44,X=N-Z,W=q-Y,V=(Z+N)/2,E=(Y+q)/2,F=0.22,G=new w(new n(X,F,W),Q.stepTrim);G.position.set(V,F/2,E),G.castShadow=!0,G.receiveShadow=!0,K.add(G);let D=new w(new A8(X-0.02,W-0.02),Q.stageCarpet);D.rotation.x=-Math.PI/2,D.position.set(V,F+0.002,E),D.receiveShadow=!0,K.add(D);let O=new w(new n(0.032,0.024,W+0.01),Q.stepTrim);O.position.set(Z+0.008,F-0.008,E),K.add(O);let H=new w(new n(X+0.01,0.024,0.032),Q.stepTrim);H.position.set(V,F-0.008,q-0.008),K.add(H);let I=0.94,R=F,_=R+I/2,T=R+I,B=0.055,k=new w(new n(B,I,W),Q.doorPanelInset);k.position.set(Z+0.04,_,E),k.castShadow=!0,k.receiveShadow=!0,K.add(k);let C=new w(new n(B+0.018,0.075,W+0.01),Q.doorFrame);C.position.set(Z+0.04,R+0.038,E),K.add(C);let z=0.095,M=Math.floor((W-0.14)/z);for(let S=0;S<=M;S++){let L=Y+0.08+S*((W-0.16)/Math.max(1,M)),m=new w(new n(0.026,I-0.1,0.048),Q.doorLeaf);m.position.set(Z+0.008,_+0.012,L),m.castShadow=!0,m.receiveShadow=!0,K.add(m)}let y=new w(new n(0.125,0.032,W+0.02),Q.doorFrame);y.position.set(Z+0.042,T+0.016,E),y.castShadow=!0,y.receiveShadow=!0,K.add(y);let p=0.88,h=Z+p/2+0.01,d=new w(new n(p,I,B),Q.doorPanelInset);d.position.set(h,_,q-0.04),d.castShadow=!0,d.receiveShadow=!0,K.add(d);let l=new w(new n(p+0.01,0.075,B+0.018),Q.doorFrame);l.position.set(h,R+0.038,q-0.04),K.add(l);let s=8;for(let S=0;S<=s;S++){let L=Z+0.07+S*((p-0.14)/s),m=new w(new n(0.048,I-0.1,0.026),Q.doorLeaf);m.position.set(L,_+0.012,q-0.008),m.castShadow=!0,K.add(m)}let Q0=new w(new n(p+0.02,0.032,0.125),Q.doorFrame);Q0.position.set(h,T+0.016,q-0.042),Q0.castShadow=!0,K.add(Q0);let r=new w(new n(0.085,I+0.01,0.085),Q.doorFrame);r.position.set(Z+0.036,_,q-0.036),r.castShadow=!0,K.add(r);let F0=F+0.74,O0=0.66,P0=Z+0.08+O0/2,K0=Y+0.06,N0=q-0.08,C0=N0-K0,M0=(K0+N0)/2,V0=new w(new n(O0,0.036,C0),Q.boothDeskTop);V0.position.set(P0,F0-0.018,M0),V0.castShadow=!0,V0.receiveShadow=!0,K.add(V0);for(let S of[K0+0.03,-2.22,-0.52,N0-0.03]){let L=new w(new n(O0-0.08,F0-F-0.03,0.036),Q.darkMetal);L.position.set(P0-0.02,F+(F0-F-0.03)/2,S),L.castShadow=!0,K.add(L)}let z0={};function y0(S,L,m=0.82){S.name=`BoothStation_${L}`,S.traverse((c)=>{c.userData.boothStation=L}),z0[L]={group:S,mat:$[L],baseEmissive:m},U.add(S)}function g(S,L,m){let c=new x0;c.position.set(L,F0,m);let e=0.36,a=0.24,E0=new w(new n(a,0.014,e),Q.darkMetal);E0.position.set(0,0.007,0),E0.castShadow=!0,E0.receiveShadow=!0,c.add(E0);let G0=new w(new n(0.115,0.004,0.29),Q.pewMetal);G0.position.set(-0.022,0.015,0),c.add(G0);let Y0=new w(new n(0.062,0.003,0.1),Q.tvBezel);Y0.position.set(0.078,0.0145,0),c.add(Y0);let j=new x0;j.position.set(-a/2+0.008,0.014,0),j.rotation.z=0.32,c.add(j);let A=0.225,o=new w(new n(0.009,A,e),Q.darkMetal);o.position.set(0,A/2,0),o.castShadow=!0,j.add(o);let U0=new w(new A8(e-0.022,A-0.026),$[S]);U0.rotation.y=Math.PI/2,U0.position.set(0.006,A/2+0.004,0),j.add(U0);let W0=new w(new n(a+0.06,A+0.05,e+0.04),new C9({visible:!1}));W0.position.set(-0.01,(A+0.03)/2,0),c.add(W0),y0(c,S,0.82)}g("freeshow",7.71,0.14),g("lighting",7.71,-0.36),g("atem",7.71,-0.86);{let S=new x0;S.position.set(7.48,F0,-1.47);let L=new w(new n(0.18,0.014,0.24),Q.darkMetal);L.position.set(0,0.007,0),S.add(L);let m=new w(new n(0.032,0.26,0.048),Q.darkMetal);m.position.set(-0.035,0.135,0),S.add(m);let c=0.58,e=0.34,a=new w(new n(0.024,e,c),Q.tvBezel);a.position.set(0.01,0.28,0),a.castShadow=!0,S.add(a);let E0=new w(new A8(c-0.028,e-0.03),$.multiview);E0.rotation.y=Math.PI/2,E0.position.set(0.024,0.28,0),S.add(E0);let G0=new w(new n(0.18,e+0.06,c+0.04),new C9({visible:!1}));G0.position.set(0.02,0.28,0),S.add(G0),y0(S,"multiview",0.86)}g("ytmusic",7.71,-2.08);{let S=new x0;S.position.set(7.67,F0,-2.78);let L=new t8;L.moveTo(-0.25,0),L.lineTo(0.25,0),L.lineTo(0.25,0.044),L.lineTo(-0.04,0.105),L.lineTo(-0.25,0.145),L.closePath();let m=0.716,c=new p9(L,{depth:m,bevelEnabled:!0,bevelThickness:0.008,bevelSize:0.008,bevelSegments:1});c.translate(0,0.008,-m/2);let e=new w(c,Q.darkMetal);e.castShadow=!0,e.receiveShadow=!0,S.add(e);let a=new t8;a.moveTo(-0.255,0),a.lineTo(0.255,0),a.lineTo(0.255,0.056),a.lineTo(-0.04,0.118),a.lineTo(-0.255,0.158),a.closePath();let E0=new p9(a,{depth:0.022,bevelEnabled:!1});for(let U0 of[-1,1]){let W0=new w(E0,Q.aluminum);W0.position.set(0,0.001,U0>0?m/2+0.004:-m/2-0.026),W0.castShadow=!0,S.add(W0)}let G0=new w(new n(0.055,0.032,m+0.01),Q.pewSeat);G0.position.set(0.23,0.04,0),S.add(G0);let Y0=Math.atan2(0.10099999999999999,0.5),j=Math.hypot(0.5,0.10099999999999999),A=new w(new A8(m-0.018,j*0.94),$.x32);A.rotation.order="YXZ",A.rotation.y=Math.PI/2,A.rotation.x=-Math.PI/2+Y0,A.position.set(-0.005,0.113,0),S.add(A);for(let U0=0;U0<16;U0++){let W0=0.325-U0*0.0265,X0=0.04+U0*37%10*0.011,g0=new w(new n(0.018,0.014,0.011),Q.aluminum);g0.position.set(X0,0.104-X0*0.2,W0),g0.rotation.z=-Y0,S.add(g0)}for(let U0=0;U0<9;U0++){let W0=-0.125-U0*0.027,X0=0.05+U0*23%8*0.012,g0=new w(new n(0.018,0.014,0.012),U0===8?Q.doorLeaf:Q.aluminum);g0.position.set(X0,0.104-X0*0.2,W0),g0.rotation.z=-Y0,S.add(g0)}for(let U0=0;U0<2;U0++)for(let W0=0;W0<6;W0++){let X0=-0.175+U0*0.046,g0=0.295-W0*0.036,T0=new w(new i0(0.008,0.009,0.014,8),Q.aluminum);T0.position.set(X0,0.154-U0*0.01,g0),T0.rotation.z=-Y0,S.add(T0)}let o=new w(new n(0.54,0.22,0.78),new C9({visible:!1}));o.position.set(0,0.1,0),S.add(o),y0(S,"x32",0.34)}function b(S,L){let m=new x0;m.position.set(S,F,L),K.add(m);for(let G0=0;G0<5;G0++){let Y0=G0*Math.PI*2/5,j=new w(new n(0.28,0.024,0.032),Q.pewMetal);j.position.set(Math.cos(Y0)*0.13,0.035,Math.sin(Y0)*0.13),j.rotation.y=-Y0,m.add(j);let A=new w(new i0(0.022,0.022,0.024,8),Q.darkMetal);A.rotation.x=Math.PI/2,A.position.set(Math.cos(Y0)*0.25,0.022,Math.sin(Y0)*0.25),m.add(A)}let c=new w(new i0(0.026,0.03,0.38,10),Q.pewMetal);c.position.set(0,0.22,0),m.add(c);let e=new w(new n(0.45,0.064,0.45),Q.pewSeat);e.position.set(0,0.44,0),e.castShadow=!0,m.add(e);let a=new w(new n(0.032,0.28,0.06),Q.pewMetal);a.position.set(0.22,0.57,0),a.rotation.z=-0.14,m.add(a);let E0=new w(new n(0.058,0.34,0.41),Q.pewSeat);E0.position.set(0.24,0.66,0),E0.rotation.z=-0.14,E0.castShadow=!0,m.add(E0)}return b(8.42,-2.35),b(8.42,-0.45),{boothGroup:K,boothInteractiveGroup:U,boothStations:z0}}function yO(J,Q,$,K,U,Z=[],N=new f(-8.73,2.08,0),Y={tvX:-6.05,tvY:3.08}){let q=new JQ(14477024,1975840,0.42);Q.add(q);let X=new bJ(16774374,1.35);X.position.set(11,12.5,11.5),X.castShadow=!0,X.shadow.mapSize.set(2048,2048),X.shadow.camera.near=2,X.shadow.camera.far=42,X.shadow.camera.left=-13.5,X.shadow.camera.right=13.5,X.shadow.camera.top=13.5,X.shadow.camera.bottom=-13.5,X.shadow.bias=-0.0004,X.shadow.normalBias=0.025,Q.add(X);let W=new bJ(13359332,0.36);W.position.set(-10,7.5,-10.5),Q.add(W);let V=[],E=$.stageAimCenter||new f(-7.65,1,0);$.lampPositions.forEach((C)=>{let z=new g6(16773596,0,16,Math.PI/3.1,0.65,1.45);z.position.copy(C),z.target.position.set(E.x,0.72,E.z),z.castShadow=!0,z.shadow.mapSize.set(1024,1024),z.shadow.bias=-0.0006,z.shadow.normalBias=0.02,z.userData.baseIntensity=44,z.visible=!1,Q.add(z),Q.add(z.target),V.push(z)});let F=null;if($.wallSpotInfo)F=new g6(16773596,0,16,Math.PI/3.1,0.65,1.45),F.position.copy($.wallSpotInfo.pos),F.target.position.copy($.wallSpotInfo.target),F.castShadow=!0,F.shadow.mapSize.set(1024,1024),F.shadow.bias=-0.0006,F.shadow.normalBias=0.02,F.userData.baseIntensity=38,F.visible=!1,Q.add(F),Q.add(F.target);let G=[...V,...F?[F]:[]],D=[],O=[{x:-7.55,y:I8.height-0.22,z:0,intensity:9},{x:-5.04,y:I8.height-0.22,z:0,intensity:11.5},{x:-1.95,y:I8.height-0.22,z:0,intensity:12},{x:0.95,y:I8.height-0.22,z:0,intensity:12},{x:3.85,y:I8.height-0.22,z:0,intensity:12},{x:6.95,y:I8.height-0.22,z:0,intensity:11.5}];for(let C of O){let z=new s6(16185596,C.intensity,13.5,1.6);z.position.set(C.x,C.y,C.z),z.userData.baseIntensity=C.intensity,Q.add(z),D.push(z)}let H=U.crossPosition.x,I=U.crossPosition.y,R=U.crossPosition.z,T=[{x:H-0.038,y:I+0.36,z:R,dist:2.8,decay:2,base:2.6},{x:H-0.038,y:I-0.34,z:R,dist:2.8,decay:2,base:2.2},{x:H-0.038,y:I+0.24,z:R+0.28,dist:2.8,decay:2,base:1.9},{x:H-0.038,y:I+0.24,z:R-0.28,dist:2.8,decay:2,base:1.9},{x:H+0.14,y:I+0.18,z:R,dist:1.8,decay:2,base:0.55}].map((C)=>{let z=new s6(16773596,0,C.dist,C.decay);return z.position.set(C.x,C.y,C.z),z.userData.baseIntensity=C.base,z.visible=!1,Q.add(z),z}),B=Z.map((C)=>{let z=new g6(16776952,0,7.8,Math.PI/3.6,0.78,1.5);return z.position.copy(C),z.target.position.copy(N),z.castShadow=!0,z.shadow.mapSize.set(512,512),z.shadow.camera.near=0.25,z.shadow.camera.far=5.5,z.shadow.bias=-0.0005,z.shadow.normalBias=0.02,z.userData.baseIntensity=28,z.visible=!1,Q.add(z),Q.add(z.target),z}),k=new s6(13950700,0,6,1.7);return k.position.set(Y.tvX+0.7,Y.tvY-0.33,0),k.visible=!1,Q.add(k),{hemiLight:q,studioKey:X,studioRim:W,trussSoftboxLights:V,wallSoftboxLight:F,softboxLights:G,ceilingLights:D,crossLights:T,freeColorLights:B,tvScreenLight:k}}var vO=[{id:"warm",label:"Тёплый",r:1,g:0.945,b:0.863},{id:"neutral",label:"Белый",r:1,g:1,b:1},{id:"amber",label:"Янтарь",r:1,g:0.62,b:0.2},{id:"red",label:"Красный",r:1,g:0.22,b:0.2},{id:"blue",label:"Синий",r:0.2,g:0.48,b:1},{id:"purple",label:"Пурпур",r:0.68,g:0.28,b:1}],aZ=[{id:"off",label:"Выкл",leds:Array.from({length:4},()=>({dimmer:0,r:0,g:0,b:0,w:1}))},{id:"white",label:"Белый",leds:Array.from({length:4},()=>({dimmer:1,r:0,g:0,b:0,w:1}))},{id:"worship",label:"Поклонение",leds:[{dimmer:1,r:0.1,g:0.28,b:1,w:0.05},{dimmer:1,r:0.56,g:0.14,b:1,w:0.05},{dimmer:1,r:0.58,g:0.16,b:1,w:0.04},{dimmer:1,r:0.08,g:0.36,b:1,w:0.04}]},{id:"sunset",label:"Закат",leds:[{dimmer:1,r:1,g:0.58,b:0.12,w:0.1},{dimmer:1,r:1,g:0.38,b:0.08,w:0.08},{dimmer:1,r:0.94,g:0.16,b:0.18,w:0.04},{dimmer:1,r:0.86,g:0.14,b:0.32,w:0.04}]}],fO=[{id:"chase_wave",label:"Волна"},{id:"chase_runner",label:"Бегущий"},{id:"chase_spectrum",label:"Радуга"},{id:"chase_pulse",label:"Пульс"}],N6=new N8,zY=new N8(16777215),_Y={id:"hall-1",name:"Камерный зал",shortName:"Зал 1",subtitle:"Архитектурный разрез · масштаб 1:1",meta:"18.0×6.5×3.6 м · сцена, ферма, 10 рядов, пульт",badge:"01",iconType:"chamber",hasWindows:!1,hasLedScreen:!0,screenLabel:"ТВ-экран",hasHdri:!1,hasDmxConsole:!1,hasChamberConsole:!0,hasBooth:!0,crossColorPresets:vO,ledPresets:aZ,ledChases:fO,fogDensity:0.022,cameraBounds:{xMin:-8.6,xMax:8.6,zMin:-2.9,zMax:2.9,yMin:0.65,yMaxAud:3.35,yMaxBs:3.35,prosceniumX:-9},controls:{minDistance:0.8,maxDistance:52},defaultPreset:"hero",cameraPresets:{hero:{label:"Камера 1",orbit:!0,pos:new f(18.6,3.8,18),target:new f(0,1.35,-0.25),fov:33},section:{label:"Камера 2",orbit:!0,pos:new f(0,1.72,38.8),target:new f(0,1.72,0),fov:28},cam1:{label:"Камера 3",pos:new f(8.25,2.04,0),target:new f(-7,1.82,0),fov:34},cam2:{label:"Камера 4",pos:new f(-1.15,1.98,-2.94),target:new f(-7.25,1.78,0.12),fov:45},booth:{label:"Пульт (Booth)",orbit:!0,isBooth:!0,pos:new f(8.86,1.74,-1.41),target:new f(7.5,1.04,-1.41),fov:74}},animationShots:[{id:"dolly_rear",cameraKey:"cam1",label:"Тележка сзади",duration:7,type:"dolly",fromPos:[8.25,2.02,-1.2],toPos:[8.25,2.02,1.4],fromTarget:[-7,1.75,0.2],toTarget:[-7,1.75,-0.2],fromFov:36,toFov:36},{id:"crane_right",cameraKey:"cam2",label:"Кран справа (дальний)",duration:7.5,type:"crane",fromPos:[0.5,1.25,-2.75],toPos:[-1.35,2.85,-1.75],arcOffset:[0.3,0.25,-0.25],fromTarget:[-7.2,1.5,0.25],toTarget:[-7.65,1.55,-0.15],fromFov:43,toFov:39}],build(J){let Q=zO(J),{root:$,lights:K,materials:U,freeColorFaceMats:Z,ledMeta:N,boothInteractiveGroup:Y,boothStations:q,boothScreenMats:X,boothScreenTex:W,tvFreeshowCanvas:V,tvFreeshowTex:E,wallNegX:F,wallPosX:G,wallNegZ:D,wallPosZ:O,roofGroup:H}=Q,I=1.45,R={halfL:I8.length/2,halfW:I8.width/2,wallThick:I8.wallThick,audHeight:I8.height,bsHeight:I8.height,prosceniumX:-999,centerY:I8.height*0.5},_={inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,enabled:!0};function T(k,C,z,M){let y=Math.max(0,Math.min(1,z?.dimmer??0)),p=Math.max(2700,Math.min(6500,z?.cct??4500)),h=y>0.002;if(iq(p,N6),k.forEach((d)=>{if(!d)return;let l=d.userData.baseIntensity||44;if(d.visible=h,h)d.color.copy(N6),d.intensity=l*M*y;else d.intensity=0}),C)if(h)C.color.copy(N6).lerp(zY,0.35),C.emissive.copy(N6),C.emissiveIntensity=(0.35+2.15*y)*M,C.roughness=0.28,C.envMapIntensity=0.7;else C.color.setHex(4737871),C.emissive.setHex(0),C.emissiveIntensity=0,C.roughness=0.52,C.envMapIntensity=0.15}function B(k,C,z){let M=K.freeColorLights[k],y=Z[k],p=Math.max(0,Math.min(1,C?.dimmer??0)),h=PK(N6,C?.r??0,C?.g??0,C?.b??0,C?.w??0),d=p>0.002&&h>0.002;if(M)if(M.visible=d,d)M.color.copy(N6),M.intensity=M.userData.baseIntensity*z*p*h;else M.intensity=0;if(y)if(d)y.color.setHex(16777215),y.emissive.copy(N6),y.emissiveIntensity=(0.45+1.85*p)*Math.max(0.7,z*0.85);else y.color.setHex(3685442),y.emissive.setHex(0),y.emissiveIntensity=0}return{root:$,lights:K,materials:U,ledMeta:N,boothInteractiveGroup:Y,boothStations:q,tvFreeshowCanvas:V,markFreeshowTvUpdated(){E.needsUpdate=!0},setBoothHover(k){Object.entries(q).forEach(([C,z])=>{if(z?.mat){let M=C===k;z.mat.emissiveIntensity=M?z.baseEmissive+(C==="x32"?0.38:0.52):z.baseEmissive}})},applyState({chamberState:k=null,stageDimmer:C=null,houseDimmer:z=null,screenEnabled:M=!1,screenHasVideo:y=!1,freeshowActive:p=!1}){let h=Math.max(0,Math.min(1,k?.house?.dimmer??z??1)),d=k?.softboxes?.stage||{dimmer:C??0,cct:4500},l=k?.softboxes?.wall||{dimmer:C??0,cct:4500},s=k?.cross||{dimmer:0,r:1,g:0.945,b:0.863},Q0=k?.leds||aZ[0].leds,r=h>0.002,F0=Math.max(Math.max(0,Math.min(1,d.dimmer??0)),Math.max(0,Math.min(1,l.dimmer??0))),O0=k?.activeChase?0.85:Q0.reduce((e,a)=>{let E0=Math.max((a?.r??0)+(a?.w??0),(a?.g??0)+(a?.w??0),(a?.b??0)+(a?.w??0));return e+Math.max(0,Math.min(1,a?.dimmer??0))*Math.min(1,E0)},0)/4,R0=Math.max(F0,O0),P0=0.98+h*0.14,K0=0.32+h*0.16,N0=0.44+h*0.24,C0=1.05+h*0.45+(1-h)*0.15*R0,M0=0.38+h*0.14,V0=1.45-h*0.42,z0=1.32-R0*0.24,y0=1.55-h*0.45,g=1.65-h*0.48;if(I=g,K.hemiLight.intensity=N0,K.studioKey.intensity=C0,K.studioRim.intensity=M0,T(K.trussSoftboxLights,U.softboxTrussDiffuser,d,V0),T(K.wallSoftboxLight?[K.wallSoftboxLight]:[],U.softboxWallDiffuser,l,V0),K.ceilingLights.forEach((e)=>{e.visible=r,e.intensity=r?e.userData.baseIntensity*z0*h:0}),r)U.ledTube.color.setHex(16777215),U.ledTube.emissive.setHex(16251903),U.ledTube.emissiveIntensity=(0.45+3*h)*Math.max(0.55,z0),U.ledTube.roughness=0.15,U.ledTube.envMapIntensity=0.8;else U.ledTube.color.setHex(4343371),U.ledTube.emissive.setHex(0),U.ledTube.emissiveIntensity=0,U.ledTube.roughness=0.45,U.ledTube.envMapIntensity=0.12;let b=Math.max(0,Math.min(1,s.dimmer??0)),S=Math.max(0,Math.min(1,s.r??1)),L=Math.max(0,Math.min(1,s.g??0.945)),m=Math.max(0,Math.min(1,s.b??0.863)),c=b>0.002&&S+L+m>0.003;if(N6.setRGB(S,L,m,Z6),K.crossLights.forEach((e)=>{if(e.visible=c,c)e.color.copy(N6),e.intensity=e.userData.baseIntensity*y0*b;else e.intensity=0}),c)U.crossGlow.color.copy(N6).lerp(zY,0.3),U.crossGlow.emissive.copy(N6),U.crossGlow.emissiveIntensity=(0.65+2.65*b)*Math.max(0.85,y0*0.9),U.crossGlow.roughness=0.28,U.crossGlow.envMapIntensity=0.45;else U.crossGlow.color.setHex(1711391),U.crossGlow.emissive.setHex(0),U.crossGlow.emissiveIntensity=0,U.crossGlow.roughness=0.45,U.crossGlow.envMapIntensity=0.08;if(!k?.activeChase)for(let e=0;e<4;e++)B(e,Q0[e]||aZ[0].leds[e],g);if(M&&y)N.displayMesh.material=U.tvHoleMat,K.tvScreenLight.visible=!0,K.tvScreenLight.intensity=3.2;else if(p)N.displayMesh.material=U.tvFreeshowMat,K.tvScreenLight.visible=!0,K.tvScreenLight.intensity=2.6;else if(!M)N.displayMesh.material=U.tvOffMat,K.tvScreenLight.visible=!1,K.tvScreenLight.intensity=0;else N.displayMesh.material=U.tvStandbyMat,K.tvScreenLight.visible=!0,K.tvScreenLight.intensity=1.4;return{exposure:P0,envIntensity:K0}},applyChase(k,C){let z=I;if(k==="chase_wave")for(let M=0;M<4;M++){let y=C*2.1-M*0.85,p=0.5+0.5*Math.sin(y);B(M,{dimmer:0.35+0.65*p,r:0.08+0.54*p,g:0.25+0.22*(1-p),b:1,w:0.05+0.12*p},z)}else if(k==="chase_runner"){let M=(C*2.4%4+4)%4;for(let y=0;y<4;y++){let p=Math.min(Math.abs(y-M),4-Math.abs(y-M)),h=Math.max(0.08,1-p*0.72);B(y,{dimmer:h,r:1,g:0.48*h+0.12,b:0.08,w:0.45*h*h},z)}}else if(k==="chase_spectrum")for(let M=0;M<4;M++){let y=((C*0.2+M/4)%1+1)%1;N6.setHSL(y,0.92,0.52),B(M,{dimmer:1,r:N6.r,g:N6.g,b:N6.b,w:0.04},z)}else if(k==="chase_pulse"){let M=0.5+0.5*Math.sin(C*2.2),y=0.5+0.5*Math.sin(C*2.2+Math.PI);for(let p=0;p<4;p++){let h=p<2?M:y;B(p,{dimmer:0.35+0.65*h,r:0.92*h+0.08,g:0.25*(1-h),b:0.95*(1-h)+0.18,w:0.18*h},z)}}},updateVisibility(k){let C=BK(k,R,!0),z=C.negZ!==D.visible||C.posZ!==O.visible||C.posX!==G.visible||C.negX!==F.visible||C.roof!==H.visible;return F.visible=C.negX,G.visible=C.posX,D.visible=C.negZ,O.visible=C.posZ,H.visible=C.roof,_={inside:C.inside,posX:C.posX,negX:C.negX,posZ:C.posZ,negZ:C.negZ,roof:C.roof,enabled:!0},z},getCutawayState(){return{..._}},dispose(){Object.values(X).forEach((k)=>k?.dispose()),Object.values(W).forEach((k)=>k?.dispose()),U.tvFreeshowMat?.dispose(),E?.dispose(),AK($)}}}};var G6={length:19.2,width:9,backstageEndX:-3.4,prosceniumFrontX:-2.85,stageApronEndX:-0.85,auditoriumHeight:5.2,backstageHeight:6.7,stageHeight:1.05,wallThick:0.36,plinthHeight:0.32,plinthOverhang:0.32};function qQ(J,Q,$,K){let U=K/2,Z=new h7;return Z.moveTo(J-U,Q),Z.lineTo(J-U,$),Z.lineTo(J+U,$),Z.lineTo(J+U,Q),Z.closePath(),Z}function gJ(J,Q,$,K,U){let Z=J.attributes.position,N=J.attributes.uv;for(let Y=0;Y<Z.count;Y++)N.setXY(Y,(Z.getX(Y)-Q)/$,(Z.getY(Y)-K)/U);N.needsUpdate=!0}function LY(J,Q,$,K,U=28,Z=!1){let N=K-$,Y=(Q*Q+N*N)/(2*N),q=K-Y;for(let X=0;X<=U;X++){let W=Z?1-X/U:X/U,V=-Q+W*(2*Q),E=q+Math.sqrt(Math.max(0,Y*Y-V*V));J.lineTo(V,E)}}function bO(){let J=new x0;J.name="AuditoriumHallDiorama";let Q=CK(),$=UY(),K=ZY(),U=qY(),Z=TK(),N=wK(),Y=KY(),q=NY(),X=YY(),W=XY(),V=WY(),E=EY(),F=FY(),G=VY(),D=OY(),O={birch:new u0({map:Q.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new u0({map:Q.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new u0({color:1447961,roughness:0.88,metalness:0.05}),interiorWhite:new u0({color:16053489,roughness:0.92,metalness:0,envMapIntensity:0.14,shadowSide:R9}),auditoriumCarpet:new u0({map:$.map,bumpMap:$.bumpMap,bumpScale:0.012,color:15921130,roughness:0.94,metalness:0}),stageWalnut:new u0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.006,color:16777215,roughness:0.58,metalness:0.04}),stageFasciaWood:new u0({map:U,color:15919326,roughness:0.54,metalness:0.03}),stageEdgeTrim:new u0({color:4533016,roughness:0.42,metalness:0.06}),windowFrame:new u0({color:5979944,roughness:0.72,metalness:0.04}),creamDoor:new u0({map:Q.map,color:10912608,roughness:0.64,metalness:0.03}),doorRail:new u0({color:8019007,roughness:0.58,metalness:0.03}),doorFrameDark:new u0({color:2106408,roughness:0.36,metalness:0.68}),windowGlass:new u0({color:15135482,roughness:0.05,metalness:0.14,transparent:!0,opacity:0.2,depthWrite:!1,envMapIntensity:1.6,side:R9}),techDoor:new u0({color:15132386,roughness:0.66,metalness:0.04}),techDoorFrame:new u0({color:13619146,roughness:0.62,metalness:0.08}),foyerPortalMask:new C9({colorWrite:!1,depthWrite:!1,depthTest:!0,side:b6,stencilWrite:!0,stencilRef:1,stencilFunc:KZ,stencilFail:A9,stencilZFail:A9,stencilZPass:$Z}),foyerFloor:new C9({map:G,color:16777215,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:J7,stencilFuncMask:255,stencilFail:A9,stencilZFail:A9,stencilZPass:A9}),foyerWall:new C9({map:F,color:16777215,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:J7,stencilFuncMask:255,stencilFail:A9,stencilZFail:A9,stencilZPass:A9}),foyerCeil:new C9({map:D,color:16777215,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:J7,stencilFuncMask:255,stencilFail:A9,stencilZFail:A9,stencilZPass:A9}),foyerTrim:new C9({color:9604484,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:J7,stencilFuncMask:255,stencilFail:A9,stencilZFail:A9,stencilZPass:A9}),foyerLightPanel:new C9({color:16775662,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:J7,stencilFuncMask:255,stencilFail:A9,stencilZFail:A9,stencilZPass:A9}),blindCassette:new u0({color:15395558,roughness:0.45,metalness:0.18}),blindFabric:new u0({map:X,color:16777215,roughness:0.92,metalness:0,side:R9}),darkMetal:new u0({color:1777185,roughness:0.46,metalness:0.72}),darkMetalDouble:new u0({color:1777185,roughness:0.46,metalness:0.72,side:R9}),aluminum:new u0({color:13685976,roughness:0.28,metalness:0.88}),freeColorBadge:new u0({map:N,color:16777215,roughness:0.45,metalness:0.05}),ledScreenOffMat:new u0({map:Y,color:1448222,emissive:0,emissiveIntensity:0,roughness:0.84,metalness:0.06}),ledScreenStandbyMat:new u0({map:q,emissiveMap:q,color:16777215,emissive:16777215,emissiveIntensity:0.85,roughness:0.7,metalness:0.02}),ledScreenHoleMat:new C9({color:0,opacity:0,transparent:!1,blending:B6,fog:!1,toneMapped:!1,side:b6}),downlightTrim:new u0({color:15790316,roughness:0.42,metalness:0.12}),houseAudLens:new u0({color:5593180,emissive:0,emissiveIntensity:0,roughness:0.22}),houseStageLens:new u0({color:5593180,emissive:0,emissiveIntensity:0,roughness:0.22}),groundGrass:new u0({map:W.map,bumpMap:W.bumpMap,bumpScale:0.03,color:16777215,roughness:0.96,metalness:0}),groundHorizon:new u0({map:W.map,alphaMap:E,color:16777215,roughness:0.98,metalness:0,transparent:!0,depthWrite:!1}),courtyardPaving:new u0({map:V.map,bumpMap:V.bumpMap,bumpScale:0.014,color:16777215,roughness:0.88,metalness:0.02}),concreteCurb:new u0({color:9473156,roughness:0.86,metalness:0.02})},H=Array.from({length:4},()=>new u0({color:16774365,emissive:16765580,emissiveIntensity:2.6,roughness:0.16,metalness:0.08})),I=Array.from({length:6},()=>new u0({map:Z,emissiveMap:Z,color:16777215,emissive:16776696,emissiveIntensity:1.5,roughness:0.24,metalness:0.22}));xO(J,O);let{wallNegX:R,wallPosX:_,wallNegZ:T,wallPosZ:B,roofGroup:k,ceilingAttachments:C,rightDynamicWindows:z,leftDynamicWindows:M,foyerPortalGroup:y,foyerInteriorGroup:p,blinds:h}=gO(J,O);hO(J,O);let d=pO(C,O),l=mO(C,O,H,I),s=dO(J,O,l);E6(R,[]),E6(_,[y,p]),E6(T,[z]),E6(B,[M]),E6(k,[]),E6(J,[R,_,T,B,k,s.displayMesh]);let Q0=sO(J,d,l,s);return{root:J,lights:Q0,materials:O,par64LensMats:H,freeColorFaceMats:I,wallNegX:R,wallPosX:_,wallNegZ:T,wallPosZ:B,roofGroup:k,blinds:h,ledMeta:s}}function xO(J,Q){let $=new x0;$.name="Hall2Ground",J.add($);let K=-0.42,U=new w(new n6(78,72),Q.groundGrass);U.rotation.x=-Math.PI/2,U.position.y=K,U.receiveShadow=!0,$.add(U);let Z=new w(new lQ(77.5,148,72),Q.groundHorizon);Z.rotation.x=-Math.PI/2,Z.position.y=K-0.005,$.add(Z);let N=25.4,Y=18.8,q=0.9,X=-1.6,W=0.03,V=new w(new n(N,W,Y),Q.courtyardPaving);V.position.set(q,K+W/2,X),V.receiveShadow=!0,$.add(V);let E=0.14,F=0.048;for(let R of[-1,1]){let _=new w(new n(N+E*2,F,E),Q.concreteCurb);_.position.set(q,K+F/2,X+R*(Y/2+E/2)),_.receiveShadow=!0,$.add(_);let T=new w(new n(E,F,Y),Q.concreteCurb);T.position.set(q+R*(N/2+E/2),K+F/2,X),T.receiveShadow=!0,$.add(T)}let G=1.85,D=2.8,O=(R,_,T)=>{let B=Math.abs(_-R),k=T-(K+W),C=new w(new n(D,k,B),Q.concreteCurb);C.position.set(G,K+W+k/2,(R+_)/2),C.castShadow=!0,C.receiveShadow=!0,$.add(C)};O(-4.86,-5.6,-0.02),O(-5.6,-5.95,-0.15),O(-5.95,-6.3,-0.28);let H=-0.1-(K+W),I=new w(new n(1.4,H,0.89),Q.concreteCurb);I.position.set(1.85,K+W+H/2,5.305),I.castShadow=!0,I.receiveShadow=!0,$.add(I)}function gO(J,Q){let{length:$,width:K,backstageEndX:U,prosceniumFrontX:Z,auditoriumHeight:N,backstageHeight:Y,stageHeight:q,wallThick:X,plinthHeight:W,plinthOverhang:V}=G6,E=$/2,F=K/2,G=new x0;G.name="Hall2Shell",J.add(G);let D=new w(new n($+2*(X+V),W,K+2*(X+V)),Q.birch);D.position.set(0,-W/2-0.1,0),D.castShadow=!0,D.receiveShadow=!0,G.add(D);let O=new w(new n($+2*X,0.12,K+2*X),Q.birchDarker);O.position.set(0,-0.06,0),O.castShadow=!0,O.receiveShadow=!0,G.add(O);let H=E-Z,I=new w(new A8(H,K),Q.auditoriumCarpet);I.rotation.x=-Math.PI/2,I.position.set((Z+E)/2,0.003,0),I.receiveShadow=!0,G.add(I);function R(c0=0.94,q8=2.1){let D8=new x0,X6=0.05,u9=0.085,P9=new w(new n(c0+0.05,0.05,0.085),Q.techDoorFrame);P9.position.set(0,q8-0.025,0),P9.castShadow=!0,D8.add(P9);for(let D9 of[-1,1]){let m9=new w(new n(0.05,q8,0.085),Q.techDoorFrame);m9.position.set(D9*(c0/2-0.025),q8/2,0),m9.castShadow=!0,D8.add(m9)}let F6=c0-0.1,F9=q8-0.05-0.01,d8=new w(new n(F6,F9,0.048),Q.techDoor);d8.position.set(0,F9/2,0.004),d8.castShadow=!0,d8.receiveShadow=!0,D8.add(d8);let X9=new w(new n(F6-0.04,0.18,0.008),Q.aluminum);X9.position.set(0,0.095,0.03),D8.add(X9);let q9=-F6/2+0.11,V9=1.02,Z9=new w(new n(0.036,0.16,0.012),Q.aluminum);Z9.position.set(q9,V9,0.033),D8.add(Z9);let t9=new w(new n(0.11,0.018,0.02),Q.aluminum);t9.position.set(q9+0.045,V9+0.022,0.055),D8.add(t9);let x9=new w(new i0(0.009,0.009,0.032,8),Q.aluminum);return x9.rotation.x=Math.PI/2,x9.position.set(q9,V9+0.022,0.042),D8.add(x9),D8}function _(c0,q8,D8,{handleLen:X6=0.85,handleY:u9=1.25}={}){let P9=new x0,F6=0.055,F9=0.09,d8=new w(new n(c0,0.055,0.09),Q.doorFrameDark);d8.position.set(0,q8-0.0275,0),d8.castShadow=!0,P9.add(d8);for(let e9 of[-1,1]){let J6=new w(new n(0.055,q8,0.09),Q.doorFrameDark);J6.position.set(e9*(c0/2-0.0275),q8/2,0),J6.castShadow=!0,P9.add(J6)}let X9=(c0-0.11-0.012)/2,q9=q8-0.055,V9=0.052,Z9=0.042,t9=0.075,x9=0.14,D9=0.036,m9=new w(new n(0.012,q9,0.028),Q.doorFrameDark);m9.position.set(0,q9/2,0.005),P9.add(m9);for(let e9 of[-1,1]){let J6=e9*(X9/2+0.004),g9=new x0;g9.position.set(J6,0,0.005),P9.add(g9);let QJ=new w(new n(V9,q9,0.052),Q.doorFrameDark);QJ.position.set(e9*(X9/2-V9/2),q9/2,0),QJ.castShadow=!0,g9.add(QJ);let d9=new w(new n(Z9,q9,0.052),Q.doorFrameDark);d9.position.set(-e9*(X9/2-Z9/2),q9/2,0),d9.castShadow=!0,g9.add(d9);let Q6=new w(new n(X9,t9,0.052),Q.doorFrameDark);Q6.position.set(0,q9-t9/2,0),g9.add(Q6);let l9=new w(new n(X9,x9,0.052),Q.doorFrameDark);l9.position.set(0,x9/2,0),g9.add(l9);let MJ=new w(new n(X9-0.04,D9,0.046),Q.doorFrameDark);MJ.position.set(0,D8,0),g9.add(MJ);let z6=X9-V9-Z9+0.01,$6=q9-t9-x9+0.01,pJ=x9+(q9-t9-x9)/2,p8=new w(new A8(z6,$6),Q.windowGlass);p8.position.set(e9*(Z9-V9)/2,pJ,0.004),g9.add(p8);let $8=-e9*(X9/2-0.085),S9=X6*0.36;for(let G7 of[-1,1]){let _J=new w(new i0(0.014,0.014,X6,12),Q.aluminum);_J.position.set($8,u9,G7*0.055),g9.add(_J);for(let J$ of[u9-S9,u9+S9]){let uJ=new w(new i0(0.009,0.009,0.052,8),Q.aluminum);uJ.rotation.x=Math.PI/2,uJ.position.set($8,J$,G7*0.032),g9.add(uJ)}}}return P9}let T=[-8.25,-6.5,-4.75],B=[-1.05,4.5,6.25,8],k=[...T,...B],C=0.98,z=2.05,M=4.2,y=[];function p(c0,q8,D8,X6,u9){let P9=M-z,F6=(z+M)/2,F9=X-0.02,d8=X6+u9*(F9/2),X9=new w(new n(C+0.02,0.04,F9),Q.interiorWhite);X9.position.set(D8,z+0.015,d8),X9.receiveShadow=!0,c0.add(X9);let q9=new w(new n(C+0.02,0.04,F9),Q.interiorWhite);q9.position.set(D8,M-0.015,d8),c0.add(q9);for(let $8 of[-1,1]){let S9=new w(new n(0.04,P9,F9),Q.interiorWhite);S9.position.set(D8+$8*(C/2-0.015),F6,d8),S9.receiveShadow=!0,c0.add(S9)}let V9=X6+u9*(X-0.1),Z9=0.055,t9=new w(new n(C,Z9,0.07),Q.windowFrame);t9.position.set(D8,M-Z9/2,V9),c0.add(t9);let x9=new w(new n(C,Z9,0.07),Q.windowFrame);x9.position.set(D8,z+Z9/2,V9),c0.add(x9);for(let $8 of[-1,1]){let S9=new w(new n(Z9,P9,0.07),Q.windowFrame);S9.position.set(D8+$8*(C/2-Z9/2),F6,V9),c0.add(S9)}let D9=3.55,m9=new w(new n(C-0.08,0.05,0.06),Q.windowFrame);m9.position.set(D8,D9,V9),c0.add(m9);let e9=D9-z,J6=new w(new n(0.045,e9,0.055),Q.windowFrame);J6.position.set(D8,z+e9/2,V9),c0.add(J6);let g9=new w(new n(C-0.08,0.032,0.045),Q.windowFrame);g9.position.set(D8,2.8,V9),c0.add(g9);let QJ=new w(new A8(C-0.02,P9-0.02),Q.windowGlass);if(QJ.position.set(D8,F6,X6+u9*(X-0.095)),u9>0)QJ.rotation.y=Math.PI;c0.add(QJ);let d9=X6+u9*0.135,Q6=new w(new n(C-0.04,0.075,0.072),Q.blindCassette);Q6.position.set(D8,M-0.055,d9),c0.add(Q6);let l9=P9-0.115,MJ=z+0.03+l9/2,z6=new w(new A8(C-0.055,l9),Q.blindFabric);z6.position.set(D8,MJ,d9-u9*0.008),z6.castShadow=!0,z6.receiveShadow=!0,z6.visible=!1,q8.add(z6);let $6=M-0.105,pJ=z+0.042,p8=new w(new n(C-0.05,0.024,0.022),Q.aluminum);p8.position.set(D8,$6,d9-u9*0.012),q8.add(p8),y.push({fabricMesh:z6,bottomBar:p8,openBarY:$6,closedBarY:pJ})}let h=new x0;h.name="Hall2WallNegX",G.add(h);let d=new w(new n(X-0.08,Y,K),Q.exteriorShell);d.position.set(-E-0.08-(X-0.08)/2,Y/2,0),d.castShadow=!0,d.receiveShadow=!0,h.add(d);let l=0.94,s=2.1,Q0=new t8;Q0.moveTo(-F,q),Q0.lineTo(-l/2,q),Q0.lineTo(-l/2,q+s),Q0.lineTo(l/2,q+s),Q0.lineTo(l/2,q),Q0.lineTo(F,q),Q0.lineTo(F,Y),Q0.lineTo(-F,Y),Q0.closePath();let r=new o9(Q0);gJ(r,-F,K,q,Y-q),r.rotateY(Math.PI/2);let F0=new w(r,Q.interiorWhite);F0.position.set(-E+0.006,0,0),F0.receiveShadow=!0,h.add(F0);for(let c0 of[-1,1]){let q8=new w(new n(0.09,s,0.03),Q.interiorWhite);q8.position.set(-E-0.038,q+s/2,c0*(l/2)),q8.receiveShadow=!0,h.add(q8)}let O0=new w(new n(0.09,0.03,l+0.03),Q.interiorWhite);O0.position.set(-E-0.038,q+s,0),h.add(O0);let R0=R(l,s);R0.rotation.y=Math.PI/2,R0.position.set(-E-0.04,q,0),h.add(R0);let P0=new x0;P0.name="Hall2WallNegZ",G.add(P0);let K0=0.8,N0=2.9,C0=N0-K0,M0=(K0+N0)/2,V0=2.95,z0=new t8;z0.moveTo(-E-X,0),z0.lineTo(K0,0),z0.lineTo(K0,V0),z0.lineTo(N0,V0),z0.lineTo(N0,0),z0.lineTo(E+X,0),z0.lineTo(E+X,N),z0.lineTo(Z,N),z0.lineTo(Z,Y),z0.lineTo(-E-X,Y),z0.closePath();for(let c0 of k)z0.holes.push(qQ(c0,z,M,C));let y0=new p9(z0,{depth:X,bevelEnabled:!1}),g=new w(y0,Q.exteriorShell);g.position.set(0,0,-F-X),g.castShadow=!0,g.receiveShadow=!0,P0.add(g);let b=new t8;b.moveTo(-E,q),b.lineTo(U,q),b.lineTo(U,Y),b.lineTo(-E,Y),b.closePath();for(let c0 of T)b.holes.push(qQ(c0,z,M,C));let S=new o9(b);gJ(S,-E,U- -E,q,Y-q);let L=new w(S,Q.interiorWhite);L.position.set(0,0,-F+0.006),L.receiveShadow=!0,P0.add(L);let m=new t8;m.moveTo(Z,0),m.lineTo(K0,0),m.lineTo(K0,V0),m.lineTo(N0,V0),m.lineTo(N0,0),m.lineTo(E,0),m.lineTo(E,N),m.lineTo(Z,N),m.closePath();for(let c0 of B)m.holes.push(qQ(c0,z,M,C));let c=new o9(m);gJ(c,Z,H,0,N);let e=new w(c,Q.interiorWhite);e.position.set(0,0,-F+0.006),e.receiveShadow=!0,P0.add(e);let a=new x0;a.name="Hall2RightDynamicWindows",P0.add(a);for(let c0 of k)p(P0,a,c0,-F,-1);let E0=X-0.02;for(let c0 of[K0+0.015,N0-0.015]){let q8=new w(new n(0.03,V0,E0),Q.interiorWhite);q8.position.set(c0,V0/2,-F-E0/2),q8.receiveShadow=!0,P0.add(q8)}let G0=new w(new n(C0,0.03,E0),Q.interiorWhite);G0.position.set(M0,V0-0.015,-F-E0/2),P0.add(G0);let Y0=_(C0,V0,2.32,{handleLen:0.85,handleY:1.25});Y0.position.set(M0,0,-F-0.22),P0.add(Y0);let j=-F-0.095,A=new w(new n(C0-0.04,0.08,0.075),Q.blindCassette);A.position.set(M0,V0-0.055,j),P0.add(A);let o=V0-0.11,U0=new w(new A8(C0-0.05,o),Q.blindFabric);U0.position.set(M0,0.03+o/2,j+0.008),U0.castShadow=!0,U0.receiveShadow=!0,U0.visible=!1,a.add(U0);let W0=V0-0.1,X0=0.042,g0=new w(new n(C0-0.045,0.026,0.024),Q.aluminum);g0.position.set(M0,W0,j+0.012),a.add(g0),y.push({fabricMesh:U0,bottomBar:g0,openBarY:W0,closedBarY:X0});let T0=Z-U,j0=2.95,Q8=4.02,_0=4.58,S0=new t8;S0.moveTo(-F,q),S0.lineTo(-j0,q),S0.lineTo(-j0,Q8),LY(S0,j0,Q8,_0,28,!1),S0.lineTo(j0,q),S0.lineTo(F,q),S0.lineTo(F,Y),S0.lineTo(-F,Y),S0.closePath();let K8=new p9(S0,{depth:T0,bevelEnabled:!1});K8.rotateY(Math.PI/2);let J8=K8.attributes.position,B0=K8.attributes.uv;for(let c0=0;c0<J8.count;c0++)B0.setXY(c0,(J8.getZ(c0)+F)/K,(J8.getY(c0)-q)/(Y-q));B0.needsUpdate=!0;let n0=new w(K8,Q.interiorWhite);n0.position.set(U,0,0),n0.castShadow=!0,n0.receiveShadow=!0,G.add(n0);let o0=new t8;o0.moveTo(-F,q),o0.lineTo(-j0,q),o0.lineTo(-j0,Q8),LY(o0,j0,Q8,_0,28,!1),o0.lineTo(j0,q),o0.lineTo(F,q),o0.lineTo(F,N),o0.lineTo(-F,N),o0.closePath();let s0=new o9(o0);gJ(s0,-F,K,q,N-q),s0.rotateY(Math.PI/2);let i=new w(s0,Q.interiorWhite);i.position.set(Z+0.006,0,0),i.receiveShadow=!0,G.add(i);let L0=new o9(S0);gJ(L0,-F,K,q,Y-q),L0.rotateY(-Math.PI/2);let H0=new w(L0,Q.interiorWhite);H0.position.set(U-0.006,0,0),H0.receiveShadow=!0,G.add(H0);let D0=new x0;D0.name="Hall2RoofCutaway",G.add(D0);let f0=new x0;f0.name="Hall2CeilingAttachments",D0.add(f0);let b0=Z+0.048-(-E-X),t0=new w(new n(b0,X,K+2*X),Q.exteriorShell);t0.position.set((-E-X+Z+0.048)/2,Y+X/2,0),t0.castShadow=!0,t0.receiveShadow=!0,D0.add(t0);let H8=U- -E,T8=new w(new A8(H8,K),Q.interiorWhite);T8.rotation.x=Math.PI/2,T8.position.set((-E+U)/2,Y-0.005,0),T8.receiveShadow=!0,D0.add(T8);let Y8=E+X-Z,x8=new w(new n(Y8,X,K+2*X),Q.exteriorShell);x8.position.set((Z+E+X)/2,N+X/2,0),x8.castShadow=!0,x8.receiveShadow=!0,D0.add(x8);let E9=new w(new A8(H,K),Q.interiorWhite);E9.rotation.x=Math.PI/2,E9.position.set((Z+E)/2,N-0.005,0),E9.receiveShadow=!0,D0.add(E9);let e8=new w(new n(0.044,Y-(N+X),K+2*X),Q.exteriorShell);e8.position.set(Z+0.026,(N+X+Y)/2,0),e8.castShadow=!0,e8.receiveShadow=!0,D0.add(e8);let X8=new x0;X8.name="Hall2WallPosZ",G.add(X8);let u8=1.38,$9=2.32,n8=(u8+$9)/2,E8=2.1,C8=new t8;C8.moveTo(-E-X,0),C8.lineTo(u8,0),C8.lineTo(u8,E8),C8.lineTo($9,E8),C8.lineTo($9,0),C8.lineTo(E+X,0),C8.lineTo(E+X,N),C8.lineTo(Z,N),C8.lineTo(Z,Y),C8.lineTo(-E-X,Y),C8.closePath();for(let c0 of k)C8.holes.push(qQ(c0,z,M,C));let g8=new p9(C8,{depth:X,bevelEnabled:!1}),j8=new w(g8,Q.exteriorShell);j8.position.set(0,0,F),j8.castShadow=!0,j8.receiveShadow=!0,X8.add(j8);let s8=new t8;s8.moveTo(-U,q),s8.lineTo(E,q),s8.lineTo(E,Y),s8.lineTo(-U,Y),s8.closePath();for(let c0 of T)s8.holes.push(qQ(-c0,z,M,C));let f9=new o9(s8);gJ(f9,-U,E- -U,q,Y-q),f9.rotateY(Math.PI);let r9=new w(f9,Q.interiorWhite);r9.position.set(0,0,F-0.008),r9.castShadow=!0,r9.receiveShadow=!0,X8.add(r9);let z9=new t8;z9.moveTo(-E,0),z9.lineTo(-$9,0),z9.lineTo(-$9,E8),z9.lineTo(-u8,E8),z9.lineTo(-u8,0),z9.lineTo(-Z,0),z9.lineTo(-Z,N),z9.lineTo(-E,N),z9.closePath();for(let c0 of B)z9.holes.push(qQ(-c0,z,M,C));let zJ=new o9(z9);gJ(zJ,-E,H,0,N),zJ.rotateY(Math.PI);let h6=new w(zJ,Q.interiorWhite);h6.position.set(0,0,F-0.008),h6.castShadow=!0,h6.receiveShadow=!0,X8.add(h6);let e6=new x0;e6.name="Hall2LeftDynamicWindows",X8.add(e6);for(let c0 of k)p(X8,e6,c0,F-0.008,1);for(let c0 of[u8,$9]){let q8=new w(new n(0.04,E8,0.2),Q.interiorWhite);q8.position.set(c0,E8/2,F+0.08),q8.castShadow=!0,X8.add(q8)}let v=new w(new n($9-u8+0.04,0.04,0.2),Q.interiorWhite);v.position.set(n8,E8,F+0.08),v.castShadow=!0,X8.add(v);let t=new w(new n($9-u8+0.08,E8+0.06,0.05),Q.darkMetal);t.position.set(n8,E8/2,F+X-0.04),t.castShadow=!0,X8.add(t);let q0=R($9-u8,E8);q0.rotation.y=Math.PI,q0.position.set(n8,0,F+0.08),X8.add(q0);let Z0=new x0;Z0.name="Hall2WallPosX",G.add(Z0);let J0=-0.8,I0=0.8,w0=(J0+I0)/2,l0=I0-J0,d0=2.25,r0=new t8;r0.moveTo(-F,0),r0.lineTo(J0,0),r0.lineTo(J0,d0),r0.lineTo(I0,d0),r0.lineTo(I0,0),r0.lineTo(F,0),r0.lineTo(F,N),r0.lineTo(-F,N),r0.closePath();let U8=new p9(r0,{depth:X,bevelEnabled:!1});U8.rotateY(-Math.PI/2);let a0=new w(U8,Q.exteriorShell);a0.position.set(E+X,0,0),a0.castShadow=!0,a0.receiveShadow=!0,Z0.add(a0);let W8=new o9(r0);gJ(W8,-F,K,0,N),W8.rotateY(-Math.PI/2);let R8=new w(W8,Q.interiorWhite);R8.position.set(E-0.008,0,0),R8.castShadow=!0,R8.receiveShadow=!0,Z0.add(R8);for(let c0 of[J0,I0]){let q8=new w(new n(X+0.02,d0,0.04),Q.interiorWhite);q8.position.set(E+X/2,d0/2,c0),q8.castShadow=!0,Z0.add(q8)}let m8=new w(new n(X+0.02,0.04,l0+0.04),Q.interiorWhite);m8.position.set(E+X/2,d0,w0),m8.castShadow=!0,Z0.add(m8);let v8=_(l0,d0,1.82,{handleLen:0.65,handleY:1.05});v8.rotation.y=-Math.PI/2,v8.position.set(E+0.14,0,w0),Z0.add(v8);let F8=new w(new n(X,0.012,l0),Q.doorFrameDark);F8.position.set(E+X/2,0.006,w0),F8.receiveShadow=!0,Z0.add(F8);let e0=new x0;e0.name="Hall2FoyerPortal",e0.rotation.y=-Math.PI/2,e0.position.set(E+0.14,0,w0),Z0.add(e0);{let q8=(l0-0.11-0.012)/2,D8=d0-0.055,X6=0.052,u9=0.042,P9=0.075,F6=0.14,F9=q8-0.052-0.042+0.01,d8=D8-0.075-0.14+0.01,X9=0.14+(D8-0.075-0.14)/2;for(let q9 of[-1,1]){let V9=q9*(q8/2+0.004)+q9*-0.009999999999999995/2,Z9=new w(new A8(F9,d8),Q.foyerPortalMask);Z9.position.set(V9,X9,0.005),Z9.renderOrder=1,Z9.castShadow=!1,Z9.receiveShadow=!1,e0.add(Z9)}}let K9=new x0;K9.name="Hall2FoyerPortalInterior",Z0.add(K9);let L8=2.45,H9=3.2,b9=3.2,M9=E+0.15,D6=M9+L8,k8=M9+L8/2,h8=(c0)=>{return c0.renderOrder=2,c0.castShadow=!1,c0.receiveShadow=!1,K9.add(c0),c0},k0=new w(new A8(L8,H9),Q.foyerFloor);k0.rotation.x=-Math.PI/2,k0.position.set(k8,0.005,w0),h8(k0);let Z8=new w(new A8(L8,H9),Q.foyerCeil);Z8.rotation.x=Math.PI/2,Z8.position.set(k8,b9,w0),h8(Z8);let r8=new w(new A8(H9,b9),Q.foyerWall);r8.rotation.y=-Math.PI/2,r8.position.set(D6,b9/2,w0),h8(r8);for(let c0 of[-1,1]){let q8=new w(new A8(L8,b9),Q.foyerWall);q8.rotation.y=c0<0?0:Math.PI,q8.position.set(k8,b9/2,w0+c0*(H9/2)),h8(q8)}let a8=1.1,U9=0.45,_9=new w(new n(U9+0.08,0.018,a8+0.08),Q.foyerTrim);_9.position.set(k8+0.1,b9-0.01,w0),h8(_9);let v0=new w(new A8(U9,a8),Q.foyerLightPanel);v0.rotation.x=Math.PI/2,v0.position.set(k8+0.1,b9-0.02,w0),h8(v0);let h0=0.09,R6=new w(new n(0.02,h0,H9),Q.foyerTrim);R6.position.set(D6-0.01,h0/2+0.005,w0),h8(R6);for(let c0 of[-1,1]){let q8=new w(new n(L8,h0,0.02),Q.foyerTrim);q8.position.set(k8,h0/2+0.005,w0+c0*(H9/2-0.01)),h8(q8)}let B9=1.12,w6=2.24,a9=D6-0.016,JJ=new w(new n(0.026,0.055,B9+0.11),Q.foyerTrim);JJ.position.set(a9,w6,w0),h8(JJ);for(let c0 of[-1,1]){let q8=new w(new n(0.026,w6,0.055),Q.foyerTrim);q8.position.set(a9,w6/2,w0+c0*(B9/2+0.0275)),h8(q8)}return{wallNegX:h,wallPosX:Z0,wallNegZ:P0,wallPosZ:X8,roofGroup:D0,ceilingAttachments:f0,rightDynamicWindows:a,leftDynamicWindows:e6,foyerPortalGroup:e0,foyerInteriorGroup:K9,blinds:y}}function hO(J,Q){let{length:$,width:K,prosceniumFrontX:U,stageApronEndX:Z,stageHeight:N,wallThick:Y}=G6,q=$/2,X=K/2,W=new x0;W.name="Hall2Stage",J.add(W);let V=U- -q,E=new w(new n(V,N,K),Q.exteriorShell);E.position.set((-q+U)/2,N/2,0),E.castShadow=!0,E.receiveShadow=!0,W.add(E);let F=new w(new A8(V,K),Q.stageWalnut);F.rotation.x=-Math.PI/2,F.position.set((-q+U)/2,N+0.003,0),F.receiveShadow=!0,W.add(F);function G(y,p,h,d,l){let s=new A8(y,p);s.rotateX(-Math.PI/2);let Q0=s.attributes.position,r=s.attributes.uv;for(let O0=0;O0<Q0.count;O0++){let R0=h+Q0.getX(O0),P0=d+Q0.getZ(O0);r.setXY(O0,(R0+q)/V,(P0+X)/K)}r.needsUpdate=!0;let F0=new w(s,Q.stageWalnut);return F0.position.set(h,l+0.003,d),F0.receiveShadow=!0,F0}let D=Z-U,O=6.04,H=(U+Z)/2,I=new w(new n(D,N,O),Q.stageFasciaWood);I.position.set(H,N/2,0),I.castShadow=!0,I.receiveShadow=!0,W.add(I),W.add(G(D,O,H,0,N));let R=new w(new n(0.055,0.042,O+0.05),Q.stageEdgeTrim);R.position.set(Z+0.014,N-0.016,0),R.castShadow=!0,R.receiveShadow=!0,W.add(R);for(let y of[-1,1]){let p=new w(new n(D+0.02,0.042,0.042),Q.stageEdgeTrim);p.position.set(H,N-0.016,y*(O/2+0.008)),p.castShadow=!0,p.receiveShadow=!0,W.add(p)}let _=new w(new n(0.028,0.095,O+0.02),Q.stageEdgeTrim);_.position.set(Z+0.014,0.0475,0),_.receiveShadow=!0,W.add(_);let T=new w(new n(0.02,0.065,O),Q.stageEdgeTrim);T.position.set(Z+0.01,N-0.072,0),T.receiveShadow=!0,W.add(T);let B=N-0.18;for(let y of[-2.97,-1.5,0,1.5,2.97]){let p=new w(new n(0.022,B,0.075),Q.stageEdgeTrim);p.position.set(Z+0.011,0.095+B/2,y),p.castShadow=!0,p.receiveShadow=!0,W.add(p)}let k=6,C=N/k,z=0.28,M=X-3.02;for(let y of[-1,1]){let p=y*(3.02+M/2);for(let h=0;h<k;h++){let d=(h+1)*C,l=Z-h*z,s=l-U,Q0=new w(new n(s,d,M),Q.stageFasciaWood);Q0.position.set(U+s/2,d/2,p),Q0.castShadow=!0,Q0.receiveShadow=!0,W.add(Q0),W.add(G(s,M,U+s/2,p,d));let r=new w(new n(0.036,0.028,M+0.012),Q.stageEdgeTrim);r.position.set(l+0.006,d-0.011,p),r.castShadow=!0,r.receiveShadow=!0,W.add(r)}}}function pO(J,Q){let{auditoriumHeight:$,backstageHeight:K}=G6,U=new x0;U.name="Hall2CeilingFixtures",J.add(U);let Z=new i0(0.135,0.142,0.014,18),N=new i0(0.096,0.104,0.018,16),Y=new n6(0.092,16);function q(D,O,H,I){let R=new w(Z,Q.downlightTrim);R.position.set(D,O-0.009,H),U.add(R);let _=new w(N,Q.darkMetal);_.position.set(D,O-0.012,H),U.add(_);let T=new w(Y,I);T.rotation.x=Math.PI/2,T.position.set(D,O-0.022,H),U.add(T)}let X=[-0.65,3.65,7.85],W=[-2.85,0,2.85],V=[];for(let D of X)for(let O of W)q(D,$,O,Q.houseAudLens),V.push({x:D,y:$-0.04,z:O});let E=[-7.85,-4.65],F=[-2.85,0,2.85],G=[];for(let D of E)for(let O of F)q(D,K,O,Q.houseStageLens),G.push({x:D,y:K-0.04,z:O});return{audDownlights:V,bsDownlights:G}}function kY(J,Q=0.018){let $=new x0,K=Q+0.016,U=new w(new C6(Q+0.008,0.01,8,18),J.aluminum);U.scale.set(1,1,1.75),$.add(U);let Z=new w(new n(0.026,0.024,0.036),J.aluminum);Z.position.set(K+0.004,0.004,0),$.add(Z);let N=new w(new n(0.014,0.056,0.016),J.darkMetal);N.position.set(K+0.028,0.004,0),N.rotation.x=0.35,$.add(N);let Y=0.075,q=new w(new i0(0.009,0.009,Y,10),J.aluminum);return q.position.set(0,-K-Y/2,0),$.add(q),{group:$,pinTipY:-K-Y}}function IY(J,Q,$,K,U,Z,N=18){let Y=new x0;J.add(Y);let q=-K/2,X=0.13,W=0.018,V=new i0(W,W,K,10);V.rotateX(Math.PI/2);for(let[H,I]of[[-X,-X],[X,-X],[-X,X],[X,X]]){let R=new w(V,Z.aluminum);R.position.set(Q+H,$+I,0),R.castShadow=!0,Y.add(R)}let E=new f(0,1,0);function F(H,I,R=0.009){let _=new f().subVectors(I,H),T=_.length(),B=new w(new i0(R,R,T,6),Z.aluminum);B.position.copy(H).add(I).multiplyScalar(0.5),B.quaternion.setFromUnitVectors(E,_.normalize()),Y.add(B)}let G=K/N;for(let H=0;H<=N;H++){let I=q+H*G;if(H===0||H===N||H%2===0){let R=new f(Q-X,$-X,I),_=new f(Q+X,$-X,I),T=new f(Q+X,$+X,I),B=new f(Q-X,$+X,I);F(R,_,0.011),F(_,T,0.011),F(T,B,0.011),F(B,R,0.011)}if(H<N){let R=I+G,_=H%2===0;F(new f(Q+X,$+(_?-X:X),I),new f(Q+X,$+(_?X:-X),R)),F(new f(Q-X,$+(_?X:-X),I),new f(Q-X,$+(_?-X:X),R)),F(new f(Q+(_?-X:X),$+X,I),new f(Q+(_?X:-X),$+X,R)),F(new f(Q+(_?X:-X),$-X,I),new f(Q+(_?-X:X),$-X,R))}}let D=Math.max(0.08,U-($+X)),O=Math.min(K*0.42,K/2-0.35);for(let H of[-O,0,O]){let I=new w(new i0(0.015,0.015,D,8),Z.darkMetal);I.position.set(Q,$+X+D/2,H),Y.add(I);let R=new w(new n(0.18,0.025,0.18),Z.darkMetal);R.position.set(Q,U-0.014,H),Y.add(R)}return{group:Y,halfBox:X,chordRadius:W}}function uO(J,Q){let $=new x0,K=new w(new i0(0.082,0.082,0.255,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,0.0025),K.castShadow=!0,$.add(K);let U=new w(new i0(0.082,0.082,0.072,18,1,!0),J.darkMetalDouble);U.rotation.x=Math.PI/2,U.position.set(0,0,0.164),U.castShadow=!0,$.add(U);let Z=new w(new i0(0.088,0.088,0.04,18),J.darkMetal);Z.rotation.x=Math.PI/2,Z.position.set(0,0,-0.085),$.add(Z);let N=new w(new r7(0.082,16,10,0,Math.PI*2,0,Math.PI/2),J.darkMetal);N.rotation.x=-Math.PI/2,N.position.set(0,0,-0.125),N.castShadow=!0,$.add(N);let Y=new w(new C6(0.081,0.007,8,20),J.darkMetal);Y.position.set(0,0,0.198),$.add(Y);let q=new w(new r7(0.074,16,10,0,Math.PI*2,0,Math.PI*0.48),Q);q.rotation.x=Math.PI/2,q.scale.set(1,1,0.34),q.position.set(0,0,0.156),$.add(q);let X=0.202,W=0.195,V=0.018;for(let E of[-1,1]){let F=new w(new n(W,V,0.006),J.darkMetal);F.position.set(0,E*(W/2-V/2),X),$.add(F);let G=new w(new n(V,W,0.006),J.darkMetal);G.position.set(E*(W/2-V/2),0,X),$.add(G);let D=new w(new n(0.028,0.014,0.018),J.aluminum);D.position.set(0,E*(W/2+0.004),X-0.004),$.add(D)}return $}function mO(J,Q,$,K){let U=new x0;U.name="Hall2TrussesAndLights",J.add(U);let Z=2.35,N=4.58,Y=IY(U,Z,N,6.4,G6.auditoriumHeight,Q,18),q=[-2.4,-0.8,0.8,2.4],X=[],W=Z-Y.halfBox,V=N-Y.halfBox;q.forEach((_,T)=>{let B=new x0;B.position.set(W,V,_),U.add(B);let{group:k,pinTipY:C}=kY(Q,Y.chordRadius);k.rotation.y=Math.PI,B.add(k);let z=-0.145,M=new f(W,V+C+z,_),y=new f(-2.4,2.15,_*0.72),p=new f().subVectors(y,M),h=Math.hypot(p.x,p.z),d=p.clone().normalize();X.push(M.clone().addScaledVector(d,0.25));let l=new x0;l.position.set(0,C,0),l.rotation.y=Math.atan2(p.x,p.z),B.add(l);let s=new w(new n(0.228,0.018,0.024),Q.darkMetal);s.position.set(0,-0.011,0),l.add(s);for(let r of[-1,1]){let F0=new w(new n(0.018,0.145,0.024),Q.darkMetal);F0.position.set(r*0.105,-0.078,0),l.add(F0);let O0=new w(new i0(0.021,0.021,0.022,10),Q.darkMetal);O0.rotation.z=Math.PI/2,O0.position.set(r*0.122,z,0),l.add(O0)}let Q0=uO(Q,$[T]);Q0.position.set(0,z,0),Q0.rotation.x=Math.atan2(-p.y,h),l.add(Q0)});let E=-6.1,F=4.62,G=IY(U,E,F,6,G6.backstageHeight,Q,18),D=[-2.5,-1.5,-0.5,0.5,1.5,2.5],O=[],H=E+G.halfBox,I=F-G.halfBox;D.forEach((_,T)=>{let B=new x0;B.position.set(H,I,_),U.add(B);let{group:k,pinTipY:C}=kY(Q,G.chordRadius);B.add(k);let z=-0.175,M=new f(H,I+C+z,_),y=new f(-2.2,1.85,_*0.85),p=new f().subVectors(y,M),h=Math.hypot(p.x,p.z),d=p.clone().normalize();O.push(M.clone().addScaledVector(d,0.14));let l=new x0;l.position.set(0,C,0),l.rotation.y=Math.atan2(p.x,p.z),B.add(l);let s=new w(new n(0.325,0.02,0.026),Q.darkMetal);s.position.set(0,-0.012,0),l.add(s);let Q0=new w(new n(0.3,0.018,0.024),Q.darkMetal);Q0.position.set(0,-0.036,-0.058),Q0.rotation.x=0.25,l.add(Q0);for(let F0 of[-1,1]){let O0=new w(new n(0.018,0.175,0.026),Q.darkMetal);O0.position.set(F0*0.154,-0.095,0),l.add(O0);let R0=new w(new n(0.016,0.155,0.024),Q.darkMetal);R0.position.set(F0*0.142,-0.105,-0.028),R0.rotation.x=-0.3,l.add(R0);let P0=new w(new i0(0.028,0.028,0.026,10),Q.darkMetal);P0.rotation.z=Math.PI/2,P0.position.set(F0*0.172,z,0),l.add(P0)}let r=rQ(Q,K[T]);r.position.set(0,z,0),r.rotation.x=Math.atan2(-p.y,h),l.add(r)});function R(_,T,B){let k=new x0;k.position.set(_,T,0);let C=new w(new n(0.06,0.08,0.06),Q.darkMetal);C.position.set(0,0.09,0),k.add(C);let z=new w(new n(0.11,0.085,0.09),Q.darkMetal);k.add(z);let M=new w(new i0(0.028,0.032,0.055,14),Q.darkMetal);M.rotation.z=Math.PI/2,M.position.set(B*0.075,0,0),k.add(M),U.add(k)}return R(Z-0.11,N-0.22,-1),R(E+0.11,F-0.22,1),{frontTrussX:Z,frontTrussY:N,backTrussX:E,backTrussY:F,frontParZs:q,backParZs:D,frontParTips:X,backParTips:O}}function dO(J,Q,$){let K=new x0;K.name="Hall2LedScreen16x9",J.add(K);let U=G6.stageHeight,Z=$.backTrussX,N=4.8,Y=2.7,q=U+0.032,X=q+Y/2,W=new w(new n(0.11,Y+0.06,N+0.06),Q.darkMetal);W.position.set(Z,X,0),W.castShadow=!0,W.receiveShadow=!0,K.add(W);let V=new w(new A8(N,Y),Q.ledScreenOffMat);V.name="Hall2LedDisplayFace",V.rotation.y=Math.PI/2,V.position.set(Z+0.058,X,0),K.add(V);let E=Z-0.062;for(let H=0;H<=8;H++){let I=-N/2+H*N/8,R=new w(new n(0.025,Y,0.024),Q.exteriorShell);R.position.set(E,X,I),K.add(R)}for(let H=0;H<=5;H++){let I=q+H*Y/5,R=new w(new n(0.025,0.024,N),Q.exteriorShell);R.position.set(E,I,0),K.add(R)}let F=new w(new n(0.09,0.42,0.64),Q.exteriorShell);F.position.set(Z-0.1,q+0.55,0),K.add(F);let G=Z-0.17,O=q+Y-0.22-U;for(let H of[-1.85,0,1.85]){let I=new w(new n(0.065,O,0.065),Q.darkMetal);I.position.set(G,U+O/2,H),I.castShadow=!0,K.add(I);let R=new w(new n(0.62,0.045,0.12),Q.darkMetal);R.position.set(Z-0.35,U+0.0225,H),R.castShadow=!0,K.add(R);for(let C of[U+0.55,U+2.15]){let z=new w(new n(0.11,0.04,0.04),Q.darkMetal);z.position.set(Z-0.115,C,H),z.castShadow=!0,K.add(z)}let _=new f(G,U+1.05,H),T=new f(Z-0.61,U+0.04,H),B=new f().subVectors(T,_),k=new w(new n(0.036,B.length(),0.036),Q.darkMetal);k.position.copy(_).add(T).multiplyScalar(0.5),k.quaternion.setFromUnitVectors(new f(0,1,0),B.clone().normalize()),k.castShadow=!0,K.add(k)}return{screenX:Z,screenCenterY:X,screenW:N,screenH:Y,displayMesh:V}}var lO=[{id:"warm",label:"Тёплый",r:1,g:0.945,b:0.863},{id:"neutral",label:"Белый",r:1,g:1,b:1},{id:"amber",label:"Янтарь",r:1,g:0.667,b:0.267},{id:"blue",label:"Синий",r:0.231,g:0.486,b:1},{id:"purple",label:"Пурпур",r:0.659,g:0.298,b:1},{id:"teal",label:"Бирюза",r:0.18,g:0.902,b:0.773}],cO=[{id:"off",label:"Выкл",values:[0,0,0,0]},{id:"dim",label:"50%",values:[0.5,0.5,0.5,0.5]},{id:"center",label:"Центр",values:[0.45,1,1,0.45]},{id:"full",label:"100%",values:[1,1,1,1]}],tZ=[{id:"off",label:"Выкл",leds:Array.from({length:6},()=>({dimmer:0,r:0,g:0,b:0,w:1}))},{id:"white",label:"Белый",leds:Array.from({length:6},()=>({dimmer:1,r:0,g:0,b:0,w:1}))},{id:"worship",label:"Поклонение",leds:[{dimmer:1,r:0.1,g:0.25,b:1,w:0.04},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.1,g:0.25,b:1,w:0.04}]},{id:"sunset",label:"Закат",leds:[{dimmer:1,r:0.95,g:0.18,b:0.12,w:0.04},{dimmer:1,r:1,g:0.42,b:0.06,w:0.08},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.36,b:0.14,w:0.06},{dimmer:1,r:0.86,g:0.12,b:0.28,w:0.04}]}],nO=[{id:"chase_wave",label:"Волна"},{id:"chase_runner",label:"Бегущий"},{id:"chase_spectrum",label:"Радуга"},{id:"chase_pulse",label:"Пульс"}],r6=new N8;function sO(J,Q,$,K){let U=new JQ(16054008,12894392,0.34);J.add(U);let Z=new bJ(16774368,2.1);Z.position.set(5,14.5,-19.5),Z.target.position.set(0,1,0),Z.castShadow=!0,Z.shadow.mapSize.set(2048,2048),Z.shadow.camera.near=2,Z.shadow.camera.far=52,Z.shadow.camera.left=-16,Z.shadow.camera.right=16,Z.shadow.camera.top=16,Z.shadow.camera.bottom=-16,Z.shadow.bias=-0.0006,Z.shadow.normalBias=0.025,J.add(Z),J.add(Z.target);let N=new bJ(16774890,0.55);N.position.set(16,15,16),N.castShadow=!1,J.add(N);let Y=[];for(let E of Q.audDownlights){let F=new g6(16773596,18,11.5,Math.PI/2.65,0.78,1.55);F.position.set(E.x,E.y,E.z),F.target.position.set(E.x,0,E.z),F.castShadow=!1,F.userData.baseIntensity=18,J.add(F),J.add(F.target),Y.push(F)}let q=[];for(let E of Q.bsDownlights){let F=new g6(16773596,20,12.5,Math.PI/2.65,0.78,1.55);F.position.set(E.x,E.y,E.z),F.target.position.set(E.x,G6.stageHeight,E.z),F.castShadow=!1,F.userData.baseIntensity=20,J.add(F),J.add(F.target),q.push(F)}let X=[];$.frontParZs.forEach((E,F)=>{let G=$.frontParTips?.[F],D=new g6(16770236,54,15.5,Math.PI/7.5,0.56,1.42);if(G)D.position.copy(G);else D.position.set(2.02,4.2,E);D.target.position.set(-2.15,1.35,E*0.78),D.castShadow=!0,D.shadow.mapSize.set(512,512),D.shadow.camera.near=0.35,D.shadow.bias=-0.0006,D.shadow.normalBias=0.025,D.userData.baseIntensity=54,J.add(D),J.add(D.target),X.push(D)});let W=[];$.backParZs.forEach((E,F)=>{let G=$.backParTips?.[F],D=new g6(16776952,34,8.6,Math.PI/5.4,0.78,1.5);if(G)D.position.copy(G);else D.position.set($.backTrussX+0.25,$.backTrussY-0.3,E);if(D.target.position.set(-3.6,1.05,E*0.62),D.castShadow=F===1||F===4,D.castShadow)D.shadow.mapSize.set(512,512),D.shadow.camera.near=0.4,D.shadow.camera.far=10,D.shadow.bias=-0.0005,D.shadow.normalBias=0.025;D.userData.baseIntensity=34,J.add(D),J.add(D.target),W.push(D)});let V=new s6(13687012,7.5,8.5,1.65);return V.position.set(K.screenX+1.85,K.screenCenterY-0.65,0),V.visible=!1,J.add(V),{hemiLight:U,outdoorSun:Z,cutawayFill:N,houseAudLights:Y,houseStageLights:q,frontParLights:X,backLedLights:W,ledScreenLight:V}}var BY={id:"hall-2",name:"Актовый зал",shortName:"Зал 2",subtitle:"Архитектурный разрез · по видеообзору",meta:"19.2×9.0×6.7 м · арка, фермы, LED-экран",badge:"02",iconType:"auditorium",hasWindows:!0,hasLedScreen:!0,screenLabel:"LED-экран",hasHdri:!0,hasDmxConsole:!0,frontPresets:cO,backPresets:tZ,backChases:nO,houseColorPresets:lO,fogDensity:0,cameraBounds:{xMin:-9.15,xMax:9.15,zMin:-4.1,zMax:4.1,yMin:0.65,yMaxAud:4.9,yMaxBs:6.3,prosceniumX:-3.1},controls:{minDistance:0.8,maxDistance:52},defaultPreset:"hero",cameraPresets:{hero:{label:"Камера 1",orbit:!0,pos:new f(22,5.1,21.5),target:new f(0.8,2.35,-0.35),fov:34},section:{label:"Камера 2",orbit:!0,pos:new f(0,3.2,43.5),target:new f(0,3.2,0),fov:28},cam1:{label:"Камера 3",pos:new f(7.8,2.05,0),target:new f(-5.5,2.45,0),fov:45},cam2:{label:"Камера 4",pos:new f(3.4,2.05,0),target:new f(-5.6,2.45,0),fov:42},cam3:{label:"Камера 5",pos:new f(4.6,2.1,3.35),target:new f(-4.5,2.3,-0.45),fov:44},cam4:{label:"Камера 6",pos:new f(4.6,2.1,-3.35),target:new f(-4.5,2.3,0.45),fov:44},cam5:{label:"Камера 7",pos:new f(2.05,4.3,0),target:new f(-5.6,1.75,0),fov:50},cam6:{label:"Камера 8",pos:new f(-5.78,4.34,0),target:new f(-0.85,1.05,0),fov:58}},animationShots:[{id:"crane_left",cameraKey:"cam3",label:"Кран слева",duration:7.5,type:"crane",fromPos:[2.6,1.55,3.45],toPos:[0.9,3.55,2.55],arcOffset:[0.35,0.35,0.35],fromTarget:[-4.2,2.25,-0.35],toTarget:[-4.8,2.35,0.15],fromFov:44,toFov:42},{id:"truss_front",cameraKey:"cam5",label:"Передняя ферма",duration:4.5,type:"static",fromPos:[2.05,4.3,0],toPos:[2.05,4.3,0],fromTarget:[-5.6,1.75,0],toTarget:[-5.6,1.75,0],fromFov:50,toFov:50},{id:"dolly_rear",cameraKey:"cam1",label:"Тележка сзади",duration:7.5,type:"dolly",fromPos:[7.95,1.95,-2.55],toPos:[7.95,1.95,2.55],fromTarget:[-4.8,2.35,0.35],toTarget:[-4.8,2.35,-0.35],fromFov:45,toFov:45},{id:"truss_back",cameraKey:"cam6",label:"Задняя ферма",duration:4.5,type:"static",fromPos:[-5.78,4.34,0],toPos:[-5.78,4.34,0],fromTarget:[-0.85,1.05,0],toTarget:[-0.85,1.05,0],fromFov:58,toFov:58},{id:"crane_right",cameraKey:"cam4",label:"Кран справа (дальний)",duration:8.5,type:"crane",fromPos:[6.45,1.35,-3.65],toPos:[3.65,4.2,-2.15],arcOffset:[0.45,0.45,-0.45],fromTarget:[-4.4,2.25,0.45],toTarget:[-5,2.35,-0.2],fromFov:46,toFov:42}],build(){let J=bO(),{root:Q,lights:$,materials:K,par64LensMats:U,freeColorFaceMats:Z,wallNegX:N,wallPosX:Y,wallNegZ:q,wallPosZ:X,roofGroup:W,blinds:V,ledMeta:E}=J,F=1.2,G=1.45,D={inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,enabled:!0},O={halfL:G6.length/2,halfW:G6.width/2,wallThick:G6.wallThick,audHeight:G6.auditoriumHeight,bsHeight:G6.backstageHeight,prosceniumX:G6.prosceniumFrontX,centerY:2.5};function H(_,T,B){let k=$.frontParLights[_],C=U[_],z=Math.max(0,Math.min(1,T)),M=z>0.002;if(k)k.visible=M,k.intensity=M?k.userData.baseIntensity*B*z:0;if(C)if(M)C.color.setHex(16774365),C.emissive.setHex(16765580),C.emissiveIntensity=0.65+3.2*z,C.envMapIntensity=1;else C.color.setHex(2631723),C.emissive.setHex(0),C.emissiveIntensity=0,C.envMapIntensity=0.1}function I(_,T,B){let k=$.backLedLights[_],C=Z[_],z=Math.max(0,Math.min(1,T?.dimmer??0)),M=PK(r6,T?.r??0,T?.g??0,T?.b??0,T?.w??0),y=z>0.002&&M>0.002;if(k)if(k.visible=y,y)k.color.copy(r6),k.intensity=k.userData.baseIntensity*B*z*M;else k.intensity=0;if(C)if(y)C.color.setHex(16777215),C.emissive.copy(r6),C.emissiveIntensity=(0.45+1.85*z)*Math.max(0.7,B*0.85);else C.color.setHex(3685442),C.emissive.setHex(0),C.emissiveIntensity=0}function R(_,T,B,k){let C=Math.max(0,Math.min(1,B?.dimmer??0)),z=Math.max(0,Math.min(1,B?.r??1)),M=Math.max(0,Math.min(1,B?.g??0.945)),y=Math.max(0,Math.min(1,B?.b??0.863));r6.setRGB(z,M,y,Z6);let p=C>0.002&&z+M+y>0.003;if(_.forEach((h)=>{if(h.visible=p,p)h.color.copy(r6),h.intensity=h.userData.baseIntensity*k*C;else h.intensity=0}),T)if(p)T.color.setHex(16775920),T.emissive.copy(r6),T.emissiveIntensity=0.35+2.25*C;else T.color.setHex(5593180),T.emissive.setHex(0),T.emissiveIntensity=0}return{root:Q,lights:$,materials:K,ledMeta:E,applyState({timeOfDay:_=null,blindsClosed:T=null,envMode:B="day_open",screenEnabled:k=!1,screenHasVideo:C=!1,dmxState:z=null}){let M=_?_==="night":B==="night"||B==="night_blackout",y=typeof T==="boolean"?T:B==="day_blackout"||B==="night_blackout",p=z?.frontPars||[0,0,0,0],h=z?.backLeds||tZ[0].leds,d={dimmer:0,r:1,g:0.945,b:0.863},l=z?.house,s=l?.aud?l.aud:typeof l?.dimmer==="number"?l:d,Q0=l?.stage?l.stage:typeof l?.dimmer==="number"?l:d,r=p.reduce((m,c)=>m+Math.max(0,Math.min(1,c??0)),0)/4,F0=z?.activeChase?0.85:h.reduce((m,c)=>{let e=Math.max((c?.r??0)+(c?.w??0),(c?.g??0)+(c?.w??0),(c?.b??0)+(c?.w??0));return m+Math.max(0,Math.min(1,c?.dimmer??0))*Math.min(1,e)},0)/6,O0=Math.max(r,F0),R0=(m)=>{return Math.max(0,Math.min(1,m?.r??1))+Math.max(0,Math.min(1,m?.g??0.945))+Math.max(0,Math.min(1,m?.b??0.863))>0.003?Math.max(0,Math.min(1,m?.dimmer??0)):0},P0=R0(s),K0=R0(Q0),N0=P0*0.65+K0*0.35,C0=Math.min(1,O0*0.65+N0*0.75),M0=0.96+N0*0.05,V0,z0,y0,g;if(!M&&!y)V0=0.24+N0*0.16,z0=0.94+N0*0.1,$.hemiLight.color.setHex(16054008),$.hemiLight.groundColor.setHex(13157564),y0=0.34+N0*0.22,g=0.44+N0*0.2;else if(!M&&y)V0=0.06+N0*0.11,z0=0.42,$.hemiLight.color.setHex(14542060),$.hemiLight.groundColor.setHex(6446938),y0=0.1+N0*0.18,g=0.2+N0*0.24;else if(M&&!y)V0=0.07+N0*0.11,z0=0.8,$.hemiLight.color.setHex(9085636),$.hemiLight.groundColor.setHex(4870236),y0=0.1+N0*0.18,g=0.22+N0*0.22;else V0=0.045+N0*0.11,z0=0.72,$.hemiLight.color.setHex(7900584),$.hemiLight.groundColor.setHex(4080461),y0=0.065+N0*0.18,g=0.18+N0*0.22;let b=1.38-N0*0.42,S=1.65-N0*0.48,L=1.25-O0*0.22;if(F=b,G=S,$.hemiLight.intensity=y0,$.cutawayFill.intensity=g+(1-C0)*0.06,y)$.outdoorSun.visible=!1,$.outdoorSun.intensity=0;else if(M)$.outdoorSun.visible=!0,$.outdoorSun.color.setHex(8168668),$.outdoorSun.intensity=0.2;else $.outdoorSun.visible=!0,$.outdoorSun.color.setHex(16774368),$.outdoorSun.intensity=1.85+N0*0.35;for(let m of V)m.fabricMesh.visible=y,m.bottomBar.position.y=y?m.closedBarY:m.openBarY,m.bottomBar.updateMatrix();if(M)K.foyerWall.color.setHex(8950436),K.foyerFloor.color.setHex(8160402),K.foyerCeil.color.setHex(9871536),K.foyerTrim.color.setHex(6120560),K.foyerLightPanel.color.setHex(13154976);else if(y)K.foyerWall.color.setHex(14869470),K.foyerFloor.color.setHex(14474196),K.foyerCeil.color.setHex(15132384),K.foyerTrim.color.setHex(8946812),K.foyerLightPanel.color.setHex(16116956);else K.foyerWall.color.setHex(16777215),K.foyerFloor.color.setHex(16777215),K.foyerCeil.color.setHex(16777215),K.foyerTrim.color.setHex(9604484),K.foyerLightPanel.color.setHex(16775662);R($.houseAudLights,K.houseAudLens,s,L),R($.houseStageLights,K.houseStageLens,Q0,L);for(let m=0;m<4;m++)H(m,p[m]??0,b);if(!z?.activeChase)for(let m=0;m<6;m++)I(m,h[m]||tZ[0].leds[m],S);if(!k)E.displayMesh.material=K.ledScreenOffMat,$.ledScreenLight.visible=!1,$.ledScreenLight.intensity=0;else if(!C)E.displayMesh.material=K.ledScreenStandbyMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=3.5;else E.displayMesh.material=K.ledScreenHoleMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=7.5;return{exposure:M0,envIntensity:V0,backgroundIntensity:z0,hdriKey:M?"night":"day",hdriRotationY:M?0.35:-0.65}},applyChase(_,T){let B=G;if(_==="chase_wave")for(let k=0;k<6;k++){let C=T*2.1-k*0.65,z=0.5+0.5*Math.sin(C);I(k,{dimmer:0.35+0.65*z,r:0.08+0.52*z,g:0.25+0.22*(1-z),b:1,w:0.05+0.12*z},B)}else if(_==="chase_runner"){let k=(T*2.8%6+6)%6;for(let C=0;C<6;C++){let z=Math.min(Math.abs(C-k),6-Math.abs(C-k)),M=Math.max(0.08,1-z*0.65);I(C,{dimmer:M,r:1,g:0.48*M+0.12,b:0.08,w:0.45*M*M},B)}}else if(_==="chase_spectrum")for(let k=0;k<6;k++){let C=((T*0.18+k/6)%1+1)%1;r6.setHSL(C,0.92,0.52),I(k,{dimmer:1,r:r6.r,g:r6.g,b:r6.b,w:0.04},B)}else if(_==="chase_pulse"){let k=0.5+0.5*Math.sin(T*2.2),C=0.5+0.5*Math.sin(T*2.2+Math.PI);for(let z=0;z<6;z++){let M=z%2===0?k:C;I(z,{dimmer:0.35+0.65*M,r:0.92*M+0.08,g:0.25*(1-M),b:0.95*(1-M)+0.18,w:0.18*M},B)}}},updateVisibility(_){let T=BK(_,O,!0),B=T.negZ!==q.visible||T.posZ!==X.visible||T.posX!==Y.visible||T.negX!==N.visible||T.roof!==W.visible;if(N.visible=T.negX,Y.visible=T.posX,q.visible=T.negZ,X.visible=T.posZ,W.visible=T.roof,$.cutawayFill){if($.cutawayFill.visible=!T.inside,!T.inside)$.cutawayFill.position.set(T.nx*16,15,T.nz*16)}return D={inside:T.inside,posX:T.posX,negX:T.negX,posZ:T.posZ,negZ:T.negZ,roof:T.roof,enabled:!0},B},getCutawayState(){return{...D}},dispose(){AK(Q)}}}};var hJ=[_Y,BY];function PY(J){return hJ.find((Q)=>Q.id===J)||hJ[0]}var O7=[{id:"freeshow",shortLabel:"FreeShow",title:"FreeShow — Презентации и тексты",subtitle:"Вывод слайдов и текстов песен на ТВ в зале и в Multiview",accent:"#f0008c"},{id:"lighting",shortLabel:"Свет",title:"Lightkey DMX — Сценический свет и софты",subtitle:"Прямое управление 3D-приборами Камерного зала",accent:"#ffb870"},{id:"atem",shortLabel:"ATEM / OBS",title:"ATEM Software Control + OBS Studio",subtitle:"Переключение камер, запись и прямая трансляция",accent:"#ef4444"},{id:"multiview",shortLabel:"Multiview",title:"ATEM Multiview — Монитор режиссёра",subtitle:"Сетка 2+8 · клик → Preview · двойной клик → Program",accent:"#22c55e"},{id:"ytmusic",shortLabel:"YT Music",title:"YouTube Music — Фоновая музыка",subtitle:"Плейлист служения · сигнал идёт в X32 (CH14) и OBS",accent:"#ff0033"},{id:"x32",shortLabel:"X32",title:"Behringer X32 — Цифровой микшер",subtitle:"16 каналов, шины, EQ/динамика и сцены пульта",accent:"#38bdf8"}],eZ=[{id:"nebula",label:"Индиго",c1:"#1d1035",c2:"#0d2b45",accent:"#c084fc"},{id:"amber",label:"Тёплый",c1:"#2e160d",c2:"#141118",accent:"#fbbf24"},{id:"emerald",label:"Изумруд",c1:"#0a2b24",c2:"#0b1824",accent:"#34d399"},{id:"obsidian",label:"Чёрный",c1:"#08090c",c2:"#050507",accent:"#e2e8f0"}],J5=[{id:"welcome",title:"Добро пожаловать",category:"Собрание",slides:[{tag:"Титул",text:`ДОБРО ПОЖАЛОВАТЬ
В КАМЕРНЫЙ ЗАЛ`},{tag:"Анонс",text:`Начало служения
11:00 · Воскресенье`},{tag:"Инфо",text:`Пожалуйста, переведите
телефоны в беззвучный режим`},{tag:"Благословение",text:`Пусть мир Божий
пребудет с каждым из вас`}]},{id:"lord",title:"Ты — наш Господь",category:"Песня",slides:[{tag:"Куплет 1",text:`В тишине Твоего присутствия
Мы склоняем сердца пред Тобой`},{tag:"Припев",text:`Ты достоин славы и хвалы вовек
Царь царей и наш Спаситель`},{tag:"Куплет 2",text:`Свет Твой гонит тьму и страх
В Твоей любви наш дом и мир`},{tag:"Бридж",text:`Свят, свят, свят Господь Всемогущий
Вся земля полна славы Твоей`},{tag:"Финал",text:`Аллилуйя, поём Тебе слава
Навсегда Ты рядом с нами`}]},{id:"grace",title:"Благодать Твоя",category:"Песня",slides:[{tag:"Титул",text:`БЛАГОДАТЬ ТВОЯ
(Key D · 74 BPM)`},{tag:"Куплет 1",text:`Каждый новый день начинается
С милости Твоей бесконечной`},{tag:"Припев",text:`Благодать Твоя держит меня
И ведёт сквозь бурю к свету`},{tag:"Бридж",text:`Не устану славить имя Твоё
Господь, Ты верный во все дни`}]},{id:"sermon",title:"Проповедь · Псалом 22",category:"Писание",slides:[{tag:"Титул",text:`ПАСТЫРЬ ДОБРЫЙ
Псалом 22`},{tag:"Стих 1",text:`Господь — Пастырь мой;
я ни в чём не буду нуждаться`},{tag:"Стих 2",text:`Он покоит меня на злачных пажитях
и водит меня к водам тихим`},{tag:"Стих 4",text:`Если я пойду и долиною смертной тени,
не убоюсь зла, потому что Ты со мной`}]},{id:"backgrounds",title:"Фоны и заставки",category:"Медиа",slides:[{tag:"Заставка",text:""},{tag:"Слава",text:`БОГ ЕСТЬ ЛЮБОВЬ
1 Иоанна 4:8`},{tag:"Перерыв",text:`ОБЩЕНИЕ И КОФЕ
Возвращаемся через 15 минут`}]}],aQ=[{id:"cam1",label:"CAM 1",title:"Общий план",camKey:"hero"},{id:"cam2",label:"CAM 2",title:"Зал (сбоку)",camKey:"section"},{id:"cam3",label:"CAM 3",title:"План сзади",camKey:"cam1"},{id:"cam4",label:"CAM 4",title:"Сцена справа",camKey:"cam2"},{id:"freeshow",label:"FREESHOW",title:"Тексты / ТВ"},{id:"ytmusic",label:"YT MUSIC",title:"Фон / Плеер"},{id:"bars",label:"BARS",title:"SMPTE Bars"},{id:"black",label:"BLACK",title:"Чёрный"}],H6=[{id:"t1",title:"Warm Pad (Key C)",artist:"Worship Keys · Ambient",category:"Фон",duration:248,bpm:"Ambient",freq:130.81,grad:"linear-gradient(135deg, #7f1d1d, #581c87, #1e3a8a)"},{id:"t2",title:"Свет Твоей Любви",artist:"Камерное Поклонение",category:"Служение",duration:274,bpm:"72 BPM · G",freq:146.83,grad:"linear-gradient(135deg, #9a3412, #b45309, #1f2937)"},{id:"t3",title:"Тихий Вечер (Piano)",artist:"Instrumental Worship",category:"Фон",duration:312,bpm:"64 BPM · F",freq:174.61,grad:"linear-gradient(135deg, #064e3b, #155e75, #0f172a)"},{id:"t4",title:"Благодать (Acoustic)",artist:"Live Session · Hall 1",category:"Служение",duration:256,bpm:"74 BPM · D",freq:146.83,grad:"linear-gradient(135deg, #4c1d95, #1d4ed8, #0f172a)"},{id:"t5",title:"Молитва · Deep Pad",artist:"Prayer Atmosphere",category:"Фон",duration:360,bpm:"Ambient · E",freq:164.81,grad:"linear-gradient(135deg, #1e293b, #312e81, #0c4a6e)"},{id:"t6",title:"Мы Благодарны",artist:"Youth Worship Acoustic",category:"Служение",duration:238,bpm:"82 BPM · A",freq:110,grad:"linear-gradient(135deg, #831843, #9d174d, #1e1b4b)"}],AY=[{label:"Тёпл.",r:1,g:0.945,b:0.863},{label:"Бел.",r:1,g:1,b:1},{label:"Янт.",r:1,g:0.62,b:0.2},{label:"Крас.",r:1,g:0.22,b:0.2},{label:"Син.",r:0.2,g:0.48,b:1},{label:"Пурп.",r:0.68,g:0.28,b:1}],iO={blue:"#0284c7",cyan:"#0891b2",green:"#059669",amber:"#d97706",yellow:"#ca8a04",red:"#dc2626",purple:"#7c3aed"};function oO(){return{channels:[{id:0,code:"CH01",name:"Lead Voc",color:"blue",fader:0.78,mute:!1,solo:!1,active:0.72,gain:32,lowCut:!0,eq:[0,-2,3,2]},{id:1,code:"CH02",name:"BGV 1",color:"blue",fader:0.66,mute:!1,solo:!1,active:0.48,gain:28,lowCut:!0,eq:[-1,0,2,1]},{id:2,code:"CH03",name:"BGV 2",color:"blue",fader:0.62,mute:!0,solo:!1,active:0.36,gain:27,lowCut:!0,eq:[0,0,1,1]},{id:3,code:"CH04",name:"Pastor",color:"cyan",fader:0.74,mute:!1,solo:!1,active:0.56,gain:30,lowCut:!0,eq:[-2,-3,2,3]},{id:4,code:"CH05",name:"Acoustic",color:"green",fader:0.68,mute:!1,solo:!1,active:0.52,gain:18,lowCut:!0,eq:[-1,-2,1,4]},{id:5,code:"CH06",name:"E-Guitar",color:"green",fader:0.54,mute:!0,solo:!1,active:0.35,gain:16,lowCut:!0,eq:[0,-1,3,0]},{id:6,code:"CH07",name:"Bass",color:"amber",fader:0.64,mute:!1,solo:!1,active:0.55,gain:14,lowCut:!1,eq:[3,1,-2,0]},{id:7,code:"CH08",name:"Keys L/R",color:"purple",fader:0.7,mute:!1,solo:!1,active:0.62,gain:12,lowCut:!1,eq:[1,-1,0,2]},{id:8,code:"CH09",name:"Cajon",color:"amber",fader:0.62,mute:!1,solo:!1,active:0.44,gain:24,lowCut:!1,eq:[4,-3,2,1]},{id:9,code:"CH10",name:"OH L",color:"amber",fader:0.48,mute:!0,solo:!1,active:0.25,gain:22,lowCut:!0,eq:[-2,0,0,2]},{id:10,code:"CH11",name:"OH R",color:"amber",fader:0.48,mute:!0,solo:!1,active:0.25,gain:22,lowCut:!0,eq:[-2,0,0,2]},{id:11,code:"CH12",name:"Room L",color:"cyan",fader:0.42,mute:!1,solo:!1,active:0.32,gain:20,lowCut:!0,eq:[0,-2,1,0]},{id:12,code:"CH13",name:"FreeShow",color:"purple",fader:0.58,mute:!1,solo:!1,active:0.14,gain:8,lowCut:!1,eq:[0,0,0,0]},{id:13,code:"CH14",name:"YT Music",color:"red",fader:0.72,mute:!1,solo:!1,active:0,gain:10,lowCut:!1,eq:[1,0,0,1]},{id:14,code:"CH15",name:"Click",color:"yellow",fader:0.38,mute:!0,solo:!1,active:0,gain:6,lowCut:!1,eq:[0,0,2,0]},{id:15,code:"CH16",name:"Talkback",color:"yellow",fader:0.5,mute:!0,solo:!1,active:0,gain:26,lowCut:!0,eq:[0,-2,3,2]}],buses:[{id:16,code:"BUS1",name:"Mon Left",color:"cyan",fader:0.7,mute:!1,solo:!1,active:0.5,gain:0,lowCut:!1,eq:[0,-1,1,0]},{id:17,code:"BUS2",name:"Mon Right",color:"cyan",fader:0.7,mute:!1,solo:!1,active:0.48,gain:0,lowCut:!1,eq:[0,-1,1,0]},{id:18,code:"BUS3",name:"IEM Band",color:"green",fader:0.76,mute:!1,solo:!1,active:0.6,gain:0,lowCut:!1,eq:[0,0,0,0]},{id:19,code:"BUS4",name:"Stream",color:"red",fader:0.82,mute:!1,solo:!1,active:0.66,gain:0,lowCut:!1,eq:[1,0,1,2]},{id:20,code:"BUS5",name:"Reverb",color:"purple",fader:0.56,mute:!1,solo:!1,active:0.4,gain:0,lowCut:!0,eq:[-2,0,0,-1]},{id:21,code:"BUS6",name:"Delay",color:"purple",fader:0.48,mute:!1,solo:!1,active:0.3,gain:0,lowCut:!0,eq:[-3,0,1,-2]},{id:22,code:"DCA1",name:"Vocals",color:"blue",fader:0.78,mute:!1,solo:!1,active:0.64,gain:0,lowCut:!1,eq:[0,0,0,0]},{id:23,code:"DCA2",name:"Band",color:"amber",fader:0.72,mute:!1,solo:!1,active:0.58,gain:0,lowCut:!1,eq:[0,0,0,0]}],master:{code:"LR",name:"MAIN LR",color:"yellow",fader:0.78,mute:!1,solo:!1}}}function tQ(J){let Q=Math.max(0,Math.floor(J||0)),$=Math.floor(Q/60),K=Q%60;return`${String($).padStart(2,"0")}:${String(K).padStart(2,"0")}`}function a6(J){let Q=Math.max(0,Math.floor(J||0)),$=Math.floor(Q/3600),K=Math.floor(Q%3600/60),U=Q%60;return`${String($).padStart(2,"0")}:${String(K).padStart(2,"0")}:${String(U).padStart(2,"0")}`}function jK(J){if(J<=0.01)return"-∞";let Q=(J-0.75)*40;return`${Q>0?"+":""}${Q.toFixed(1)}`}function eQ(J,Q,$){return Math.max(Q,Math.min($,J))}function T6(J,Q,$){let K=(U)=>Math.round(eQ(U,0,1)*255).toString(16).padStart(2,"0");return`#${K(J)}${K(Q)}${K($)}`}function CY(J){let Q=document.getElementById("booth-app-overlay"),$=document.getElementById("booth-app-body"),K=document.getElementById("booth-app-switcher"),U=document.getElementById("booth-app-title"),Z=document.getElementById("booth-app-subtitle"),N=document.getElementById("booth-app-close"),Y=null,q=null,X=performance.now(),W={showId:"lord",slideIdx:1,themeId:"nebula",fontScale:1,clearBg:!1,clearText:!1,sendToTv:!0,hasPushedOnce:!1},V={splitMode:"both",program:"cam1",preview:"cam2",style:"MIX",tbar:0,key1:!1,ftb:!1,autoAnim:null},E={scene:"Общий план",sources:[{id:"atem",name:"ATEM Video Capture",visible:!0},{id:"fs",name:"FreeShow Lower-Third",visible:!0},{id:"logo",name:"Логотип зала",visible:!0},{id:"x32",name:"X32 USB Audio",visible:!0}],streaming:!1,recording:!1,streamSec:0,recSec:0,muted:{x32:!1,yt:!1,room:!1}},F={trackIdx:0,playing:!1,posSec:28,volume:0.72,shuffle:!1,repeat:!1,filter:"all",synthEnabled:!1,audioCtx:null,oscNodes:null,gainNode:null},G={...oO(),layer:"ch1",selectedId:0,activeScene:"worship"};function D(){if(F.oscNodes)F.oscNodes.forEach((g)=>{try{g.stop()}catch{}}),F.oscNodes=null;if(F.audioCtx)try{F.audioCtx.suspend()}catch{}}function O(){if(!F.playing||!F.synthEnabled){D();return}try{let g=window.AudioContext||window.webkitAudioContext;if(!g)return;if(!F.audioCtx)F.audioCtx=new g,F.gainNode=F.audioCtx.createGain(),F.gainNode.connect(F.audioCtx.destination);if(F.audioCtx.state==="suspended")F.audioCtx.resume();D(),F.audioCtx.resume();let S=H6[F.trackIdx].freq||130.81,L=F.audioCtx.createBiquadFilter();L.type="lowpass",L.frequency.value=520,L.connect(F.gainNode);let m=G.channels[13],c=m&&!m.mute&&!G.master.mute?m.fader*G.master.fader:0;F.gainNode.gain.value=0.045*F.volume*c;let e=[S,S*1.5,S*2,S*1.25];F.oscNodes=e.map((a,E0)=>{let G0=F.audioCtx.createOscillator();return G0.type=E0%2===0?"sine":"triangle",G0.frequency.value=a,G0.detune.value=(E0-1.5)*4,G0.connect(L),G0.start(),G0})}catch{F.synthEnabled=!1}}function H(){if(!F.gainNode||!F.audioCtx)return;let g=G.channels[13],b=g&&!g.mute&&!G.master.mute?g.fader*G.master.fader:0;try{F.gainNode.gain.setTargetAtTime(F.playing&&F.synthEnabled?0.045*F.volume*b:0,F.audioCtx.currentTime,0.08)}catch{}}function I(){return J5.find((g)=>g.id===W.showId)||J5[0]}function R(){let g=I();return g.slides[Math.min(g.slides.length-1,Math.max(0,W.slideIdx))]||g.slides[0]}function _(){return eZ.find((g)=>g.id===W.themeId)||eZ[0]}function T(g,b=!1){if(!g)return;let S=g.getContext("2d");if(!S)return;let{width:L,height:m}=g,c=_(),e=R();if(W.clearBg)S.fillStyle="#030406",S.fillRect(0,0,L,m);else{let a=S.createLinearGradient(0,0,L,m);a.addColorStop(0,c.c1),a.addColorStop(1,c.c2),S.fillStyle=a,S.fillRect(0,0,L,m);let E0=S.createRadialGradient(L*0.5,m*0.42,L*0.03,L*0.5,m*0.42,L*0.48);E0.addColorStop(0,`${c.accent}33`),E0.addColorStop(1,"rgba(0,0,0,0)"),S.fillStyle=E0,S.fillRect(0,0,L,m)}if(!W.clearText&&e.text){let a=e.text.split(`
`),E0=Math.round(m*0.088*W.fontScale);S.font=`700 ${E0}px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif`,S.textAlign="center",S.textBaseline="middle",S.shadowColor="rgba(0,0,0,0.65)",S.shadowBlur=Math.round(m*0.025),S.fillStyle="#ffffff";let G0=E0*1.28,Y0=m/2-(a.length-1)*G0/2;a.forEach((j,A)=>{S.fillText(j,L/2,Y0+A*G0,L*0.88)}),S.shadowBlur=0}if(b&&e.tag)S.fillStyle="rgba(0,0,0,0.5)",S.fillRect(8,8,Math.max(70,e.tag.length*8+16),20),S.fillStyle="#ff9bd4",S.font="bold 11px sans-serif",S.textAlign="left",S.textBaseline="middle",S.fillText(e.tag.toUpperCase(),16,18)}function B(){if(!J.onFreeshowOutput)return;if(W.sendToTv&&W.hasPushedOnce)J.onFreeshowOutput(!0,(g)=>T(g,!1));else if(!W.sendToTv)J.onFreeshowOutput(!1,null)}function k(){let g=Boolean(Y)||E.streaming||E.recording||F.playing||Boolean(V.autoAnim);if(g&&q===null)X=performance.now(),q=window.setInterval(z,160);else if(!g&&q!==null)clearInterval(q),q=null}function C(){let g=performance.now()/1000,b=F.playing?0.65*F.volume:0,S=G.channels[13],L=S&&!S.mute?b*S.fader:0,m=G.master.mute?0:G.master.fader,c=!G.channels[3].mute?0.34+0.14*Math.sin(g*6.2):0,e=Math.min(1,(0.28+0.18*Math.sin(g*4.3)+0.12*Math.cos(g*9.1)+L*0.55)*m);return{ytPost:Math.min(1,L*m),room:Math.min(1,c*m),x32Mix:Math.max(0,e)}}function z(){let g=performance.now(),b=Math.min(0.5,(g-X)/1000);if(X=g,E.streaming)E.streamSec+=b;if(E.recording)E.recSec+=b;if(F.playing){let S=H6[F.trackIdx];if(F.posSec+=b,F.posSec>=S.duration){if(F.repeat)F.posSec=0;else F.trackIdx=F.shuffle?Math.floor(Math.random()*H6.length):(F.trackIdx+1)%H6.length,F.posSec=0,O();if(Y==="ytmusic")V0()}}if(V.autoAnim){let S=Math.min(1,(g-V.autoAnim.start)/900);if(V.tbar=V.autoAnim.fromTop?S:1-S,S>=1){let L=V.program;if(V.program=V.preview,V.preview=L,V.tbar=0,V.autoAnim=null,Y==="atem"||Y==="multiview")V0()}else if(Y==="atem"){let L=$?.querySelector("#atem-tbar");if(L)L.value=String(Math.round(V.tbar*100))}}if(Y==="atem")Q0();else if(Y==="multiview")F0();else if(Y==="ytmusic")R0();else if(Y==="x32")C0();k()}function M(){let g=V.program;if(V.program=V.preview,V.preview=g,V.tbar=0,V.autoAnim=null,Y==="atem"||Y==="multiview")V0()}function y(){if(V.autoAnim)return;V.autoAnim={start:performance.now(),fromTop:V.tbar<0.5},k()}function p(g,b,S,L,m=null){let c=performance.now()/1000,e=J.getChamberState?J.getChamberState():null,a=e?.cross?.dimmer>0.05?T6(e.cross.r,e.cross.g,e.cross.b):"#fbbf24",E0=Math.max(e?.softboxes?.stage?.dimmer||0,e?.softboxes?.wall?.dimmer||0);if(L==="black")g.fillStyle="#040405",g.fillRect(0,0,b,S);else if(L==="bars")["#e5e7eb","#eab308","#06b6d4","#22c55e","#d946ef","#ef4444","#2563eb"].forEach((W0,X0)=>{g.fillStyle=W0,g.fillRect(X0*b/7,0,b/7+1,S*0.72)}),["#1d4ed8","#111","#c026d3","#111","#0891b2","#111","#d4d4d8"].forEach((W0,X0)=>{g.fillStyle=W0,g.fillRect(X0*b/7,S*0.72,b/7+1,S*0.28)});else if(L==="freeshow"){let o=document.createElement("canvas");o.width=Math.max(256,Math.round(b)),o.height=Math.max(144,Math.round(S)),T(o,!1),g.drawImage(o,0,0,b,S)}else if(L==="ytmusic"){let o=H6[F.trackIdx],U0=g.createLinearGradient(0,0,b,S);U0.addColorStop(0,"#3a0b0b"),U0.addColorStop(1,"#121216"),g.fillStyle=U0,g.fillRect(0,0,b,S),g.fillStyle="#ff0033",g.beginPath(),g.arc(b*0.14,S*0.24,Math.max(6,S*0.08),0,Math.PI*2),g.fill(),g.fillStyle="#fff",g.font=`bold ${Math.max(10,Math.round(S*0.13))}px sans-serif`,g.textAlign="center",g.fillText(o.title,b*0.5,S*0.48,b*0.85),g.fillStyle="#fda4af",g.font=`${Math.max(8,Math.round(S*0.08))}px sans-serif`,g.fillText(F.playing?"▶ PLAYING":"❚❚ PAUSED",b*0.5,S*0.65),g.textAlign="left"}else{let o=g.createLinearGradient(0,0,0,S);o.addColorStop(0,E0>0.2?"#232833":"#10141c"),o.addColorStop(1,"#0c1012"),g.fillStyle=o,g.fillRect(0,0,b,S);let U0=L==="cam4"?b*0.38:L==="cam2"?b*0.62:b*0.5,W0=g.createRadialGradient(U0,S*0.38,4,U0,S*0.38,b*0.34);if(W0.addColorStop(0,`${a}${e?.cross?.dimmer>0.05?"66":"22"}`),W0.addColorStop(1,"rgba(0,0,0,0)"),g.fillStyle=W0,g.fillRect(0,0,b,S),g.fillStyle="#25322b",g.fillRect(0,S*0.68,b,S*0.32),g.fillStyle="#2b2e33",g.fillRect(U0-b*0.012,S*0.16,b*0.024,S*0.42),g.fillRect(U0-b*0.065,S*0.28,b*0.13,S*0.032),L==="cam1"||L==="cam3"){g.fillStyle="#5c3118";for(let g0=0;g0<3;g0++)g.fillRect(b*0.08,S*(0.74+g0*0.08),b*0.34,S*0.032),g.fillRect(b*0.58,S*(0.74+g0*0.08),b*0.34,S*0.032)}let X0=0.65+0.35*Math.sin(c*3+L.length);g.fillStyle=`rgba(255,255,255,${(0.06*X0).toFixed(3)})`,g.fillRect(0,0,b,S)}if(V.key1&&m==="PROGRAM")g.fillStyle="rgba(18, 12, 28, 0.82)",g.fillRect(b*0.08,S*0.72,b*0.84,S*0.2),g.fillStyle="#f0008c",g.fillRect(b*0.08,S*0.72,4,S*0.2),g.fillStyle="#fff",g.font=`bold ${Math.max(10,Math.round(S*0.08))}px sans-serif`,g.textAlign="center",g.fillText(R().text.split(`
`)[0]||"FreeShow",b*0.5,S*0.835,b*0.78),g.textAlign="left";if(V.ftb&&m==="PROGRAM")g.fillStyle="rgba(0,0,0,0.96)",g.fillRect(0,0,b,S);let G0=aQ.find((o)=>o.id===L),Y0=m?`${m} · ${G0?.label||L}`:G0?.label||L,j=Math.max(16,Math.round(S*0.13)),A=Math.min(b-16,Math.max(72,Y0.length*Math.max(6,S*0.055)+14));g.fillStyle="rgba(0,0,0,0.72)",g.fillRect((b-A)/2,S-j-6,A,j),g.fillStyle="#ffffff",g.font=`bold ${Math.max(9,Math.round(j*0.62))}px sans-serif`,g.textAlign="center",g.textBaseline="middle",g.fillText(Y0,b/2,S-j/2-6),g.textAlign="left"}function h(){if(!K)return;K.innerHTML="",O7.forEach((g)=>{let b=document.createElement("button");b.type="button",b.className=`booth-switch-btn${g.id===Y?" active":""}`,b.style.setProperty("--st-accent",g.accent),b.dataset.boothOpen=g.id,b.textContent=g.shortLabel,b.addEventListener("click",()=>z0(g.id)),K.appendChild(b)})}function d(){let g=I(),b=_();$.innerHTML=`
      <div class="app-freeshow">
        <aside class="fs-sidebar">
          <div class="fs-brand">FreeShow <span>v1.3</span></div>
          <div class="fs-section-label">ПРОЕКТ · СЛУЖЕНИЕ</div>
          <div class="fs-show-list">
            ${J5.map((S)=>`
              <button type="button" class="fs-show-item${S.id===W.showId?" active":""}" data-fs-show="${S.id}">
                <span class="fs-show-name">${S.title}</span>
                <span class="fs-show-cat">${S.category}</span>
              </button>
            `).join("")}
          </div>
          <div class="fs-section-label" style="margin-top:10px">ФОН / ТЕМА</div>
          <div class="fs-themes">
            ${eZ.map((S)=>`
              <button type="button" class="fs-theme-btn${S.id===W.themeId?" active":""}" data-fs-theme="${S.id}" style="background:linear-gradient(135deg,${S.c1},${S.c2})">
                ${S.label}
              </button>
            `).join("")}
          </div>
        </aside>

        <section class="fs-center">
          <div class="fs-toolbar">
            <span class="fs-current-title">${g.title}</span>
            <div class="fs-font-controls">
              <button type="button" class="fs-mini-btn" id="fs-font-down" title="Меньше">A−</button>
              <span id="fs-font-val">${Math.round(W.fontScale*100)}%</span>
              <button type="button" class="fs-mini-btn" id="fs-font-up" title="Больше">A+</button>
            </div>
          </div>
          <div class="fs-slide-grid">
            ${g.slides.map((S,L)=>`
              <button type="button" class="fs-slide-card${L===W.slideIdx&&!W.clearText?" is-live":""}" data-fs-slide="${L}" style="background:linear-gradient(135deg,${b.c1},${b.c2})">
                <span class="fs-slide-tag">${S.tag}</span>
                <span class="fs-slide-text">${(S.text||"(только фон)").replace(/\n/g,"<br/>")}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <aside class="fs-output">
          <div class="fs-output-head">
            <span class="fs-live-pill">LIVE OUTPUT</span>
            <label class="fs-tv-toggle">
              <input type="checkbox" id="fs-send-tv" ${W.sendToTv?"checked":""} />
              <span>На 3D ТВ</span>
            </label>
          </div>
          <canvas id="fs-output-canvas" width="512" height="288" class="fs-out-canvas"></canvas>
          <div class="fs-clear-grid">
            <button type="button" class="fs-clear-btn danger" id="fs-clear-all">Очистить всё</button>
            <button type="button" class="fs-clear-btn${W.clearBg?" active":""}" id="fs-clear-bg">Очистить фон</button>
            <button type="button" class="fs-clear-btn${W.clearText?" active":""}" id="fs-clear-text">Очистить текст</button>
          </div>
          <div class="fs-hint">Клик по любому слайду сразу отправляет его на потолочный ТВ в Камерном зале и на плитку FREESHOW в Multiview.</div>
        </aside>
      </div>
    `,T($.querySelector("#fs-output-canvas"),!0),$.querySelectorAll("[data-fs-show]").forEach((S)=>{S.addEventListener("click",()=>{W.showId=S.dataset.fsShow,W.slideIdx=0,W.clearText=!1,W.hasPushedOnce=!0,B(),d()})}),$.querySelectorAll("[data-fs-theme]").forEach((S)=>{S.addEventListener("click",()=>{W.themeId=S.dataset.fsTheme,W.clearBg=!1,W.hasPushedOnce=!0,B(),d()})}),$.querySelectorAll("[data-fs-slide]").forEach((S)=>{S.addEventListener("click",()=>{W.slideIdx=Number(S.dataset.fsSlide),W.clearText=!1,W.clearBg=!1,W.hasPushedOnce=!0,B(),d()})}),$.querySelector("#fs-font-down")?.addEventListener("click",()=>{W.fontScale=eQ(W.fontScale-0.1,0.7,1.4),W.hasPushedOnce=!0,B(),d()}),$.querySelector("#fs-font-up")?.addEventListener("click",()=>{W.fontScale=eQ(W.fontScale+0.1,0.7,1.4),W.hasPushedOnce=!0,B(),d()}),$.querySelector("#fs-send-tv")?.addEventListener("change",(S)=>{if(W.sendToTv=Boolean(S.target.checked),W.sendToTv)W.hasPushedOnce=!0;B()}),$.querySelector("#fs-clear-all")?.addEventListener("click",()=>{W.clearBg=!0,W.clearText=!0,W.hasPushedOnce=!0,B(),d()}),$.querySelector("#fs-clear-bg")?.addEventListener("click",()=>{W.clearBg=!W.clearBg,W.hasPushedOnce=!0,B(),d()}),$.querySelector("#fs-clear-text")?.addEventListener("click",()=>{W.clearText=!W.clearText,W.hasPushedOnce=!0,B(),d()})}function l(){let g=J.getChamberState(),b=Math.round((g?.house?.dimmer??1)*100),S=g?.softboxes?.stage||{dimmer:0,cct:4500},L=g?.softboxes?.wall||{dimmer:0,cct:4500},m=g?.cross||{dimmer:0,r:1,g:0.945,b:0.863},c=g?.leds||[],e=["ВЛ","ВП","НЛ","НП"],a=m.dimmer>0.02?T6(m.r,m.g,m.b):"#2a2e36",E0=S.dimmer>0.02?S.cct<3800?"#ffb866":S.cct>5300?"#b8daff":"#fff1d6":"#2a2e36",G0=L.dimmer>0.02?L.cct<3800?"#ffb866":L.cct>5300?"#b8daff":"#fff1d6":"#2a2e36";$.innerHTML=`
      <div class="app-lighting">
        <div class="lt-top-row">
          <div class="lt-cues-card">
            <div class="lt-label">СЦЕНИЧЕСКИЕ КЬЮ (ОДИН КЛИК)</div>
            <div class="lt-cue-grid">
              <button type="button" class="lt-cue" data-lt-cue="hall" style="--c:#94a3b8">Сбор / Зал</button>
              <button type="button" class="lt-cue" data-lt-cue="worship" style="--c:#8b5cf6">Поклонение</button>
              <button type="button" class="lt-cue" data-lt-cue="preach" style="--c:#f59e0b">Проповедь</button>
              <button type="button" class="lt-cue" data-lt-cue="sunset" style="--c:#ea580c">Закат</button>
              <button type="button" class="lt-cue" data-lt-cue="wave" style="--c:#0284c7">Волна (Чейз)</button>
              <button type="button" class="lt-cue lt-blackout" data-lt-cue="blackout" style="--c:#dc2626">Blackout</button>
            </div>
          </div>

          <div class="lt-viz-card">
            <div class="lt-label">КАРТА ПРИБОРОВ (LIVE 3D)</div>
            <div class="lt-stage-map">
              <div class="lt-viz-row">
                ${Array.from({length:6},(Y0,j)=>`<span class="lt-dot-ceil" style="opacity:${0.18+(g.house.dimmer??0)*0.82}" title="Деж. LED ${j+1}"></span>`).join("")}
              </div>
              <div class="lt-viz-row">
                <span class="lt-sb-pill" style="background:${E0};opacity:${0.35+S.dimmer*0.65}">СЦЕНА ×2</span>
                <span class="lt-sb-pill" style="background:${G0};opacity:${0.35+L.dimmer*0.65}">СТЕНА</span>
              </div>
              <div class="lt-viz-row lt-viz-back">
                <span class="lt-led-dot" style="background:${(c[0]?.dimmer??0)>0.02||g.activeChase?T6(c[0]?.r??0,c[0]?.g??0,c[0]?.b??0):"#2a2e36"}">ВЛ</span>
                <span class="lt-cross-badge" style="border-color:${a};box-shadow:${m.dimmer>0.02?`0 0 12px ${a}`:"none"}">✚</span>
                <span class="lt-led-dot" style="background:${(c[1]?.dimmer??0)>0.02||g.activeChase?T6(c[1]?.r??0,c[1]?.g??0,c[1]?.b??0):"#2a2e36"}">ВП</span>
              </div>
              <div class="lt-viz-row lt-viz-back">
                <span class="lt-led-dot" style="background:${(c[2]?.dimmer??0)>0.02||g.activeChase?T6(c[2]?.r??0,c[2]?.g??0,c[2]?.b??0):"#2a2e36"}">НЛ</span>
                <span class="lt-led-dot" style="background:${(c[3]?.dimmer??0)>0.02||g.activeChase?T6(c[3]?.r??0,c[3]?.g??0,c[3]?.b??0):"#2a2e36"}">НП</span>
              </div>
            </div>
          </div>
        </div>

        <div class="lt-fader-bank">
          <div class="lt-strip">
            <span class="lt-strip-title">Дежурн.</span>
            <span class="lt-strip-val" id="lt-val-house">${b}%</span>
            <input type="range" class="lt-vfader" id="lt-house-dim" min="0" max="100" value="${b}" />
            <span class="lt-strip-sub">Потолок ×6</span>
          </div>

          <div class="lt-strip">
            <span class="lt-strip-title">Софт Сцена</span>
            <span class="lt-strip-val" id="lt-val-sbs">${Math.round(S.dimmer*100)}%</span>
            <input type="range" class="lt-vfader" id="lt-sbs-dim" min="0" max="100" value="${Math.round(S.dimmer*100)}" />
            <input type="range" class="lt-cct-slider" id="lt-sbs-cct" min="2700" max="6500" step="100" value="${S.cct}" />
            <span class="lt-strip-sub" id="lt-val-sbs-cct">${S.cct}K</span>
          </div>

          <div class="lt-strip">
            <span class="lt-strip-title">Софт Стена</span>
            <span class="lt-strip-val" id="lt-val-sbw">${Math.round(L.dimmer*100)}%</span>
            <input type="range" class="lt-vfader" id="lt-sbw-dim" min="0" max="100" value="${Math.round(L.dimmer*100)}" />
            <input type="range" class="lt-cct-slider" id="lt-sbw-cct" min="2700" max="6500" step="100" value="${L.cct}" />
            <span class="lt-strip-sub" id="lt-val-sbw-cct">${L.cct}K</span>
          </div>

          <div class="lt-strip lt-strip-cross">
            <span class="lt-strip-title">Крест RGB</span>
            <span class="lt-strip-val" id="lt-val-cross">${Math.round(m.dimmer*100)}%</span>
            <input type="range" class="lt-vfader" id="lt-cross-dim" min="0" max="100" value="${Math.round(m.dimmer*100)}" />
            <div class="lt-swatches">
              ${AY.map((Y0,j)=>`<button type="button" class="lt-sw" data-lt-cross-sw="${j}" style="background:${T6(Y0.r,Y0.g,Y0.b)}" title="${Y0.label}"></button>`).join("")}
            </div>
          </div>

          ${e.map((Y0,j)=>`
            <div class="lt-strip">
              <span class="lt-strip-title">LED ${Y0}</span>
              <span class="lt-strip-val" id="lt-val-led-${j}">${Math.round((c[j]?.dimmer??0)*100)}%</span>
              <input type="range" class="lt-vfader" data-lt-led-dim="${j}" min="0" max="100" value="${Math.round((c[j]?.dimmer??0)*100)}" />
              <div class="lt-swatches">
                <button type="button" class="lt-sw" data-lt-led-col="${j}:w" style="background:#fffdf4" title="Белый"></button>
                <button type="button" class="lt-sw" data-lt-led-col="${j}:b" style="background:#2563eb" title="Синий"></button>
                <button type="button" class="lt-sw" data-lt-led-col="${j}:p" style="background:#9333ea" title="Пурпур"></button>
                <button type="button" class="lt-sw" data-lt-led-col="${j}:o" style="background:#ea580c" title="Янтарь"></button>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="lt-chase-bar">
          <span class="lt-label">ЧЕЙЗЫ FREECOLOR:</span>
          <button type="button" class="lt-chase-btn${!g.activeChase?" active":""}" data-lt-chase="">Стоп</button>
          <button type="button" class="lt-chase-btn${g.activeChase==="chase_wave"?" active":""}" data-lt-chase="chase_wave">Волна</button>
          <button type="button" class="lt-chase-btn${g.activeChase==="chase_runner"?" active":""}" data-lt-chase="chase_runner">Бегущий</button>
          <button type="button" class="lt-chase-btn${g.activeChase==="chase_spectrum"?" active":""}" data-lt-chase="chase_spectrum">Радуга</button>
          <button type="button" class="lt-chase-btn${g.activeChase==="chase_pulse"?" active":""}" data-lt-chase="chase_pulse">Пульс</button>
        </div>
      </div>
    `,$.querySelectorAll("[data-lt-cue]").forEach((Y0)=>{Y0.addEventListener("click",()=>{let j=Y0.dataset.ltCue;if(j==="hall")J.setChamberHouse({dimmer:1}),J.setChamberSoftbox({dimmer:0,cct:4500},"all"),J.setChamberCross({dimmer:0.25,r:1,g:0.945,b:0.863}),J.setChamberLedPreset("off");else if(j==="worship")J.setChamberHouse({dimmer:0.08}),J.setChamberSoftbox({dimmer:0.5,cct:3400},"stage"),J.setChamberSoftbox({dimmer:0.15,cct:5600},"wall"),J.setChamberCross({dimmer:1,r:0.35,g:0.52,b:1}),J.setChamberLedPreset("worship");else if(j==="preach")J.setChamberHouse({dimmer:0.3}),J.setChamberSoftbox({dimmer:1,cct:4200},"stage"),J.setChamberSoftbox({dimmer:0.75,cct:4500},"wall"),J.setChamberCross({dimmer:0.65,r:1,g:0.945,b:0.863}),J.setChamberLedPreset("off");else if(j==="sunset")J.setChamberHouse({dimmer:0}),J.setChamberSoftbox({dimmer:0.45,cct:2700},"stage"),J.setChamberSoftbox({dimmer:0,cct:2700},"wall"),J.setChamberCross({dimmer:1,r:1,g:0.5,b:0.16}),J.setChamberLedPreset("sunset");else if(j==="wave")J.setChamberHouse({dimmer:0}),J.setChamberSoftbox({dimmer:0.35,cct:4500},"stage"),J.setChamberCross({dimmer:0.8,r:0.2,g:0.48,b:1}),J.setChamberLedChase("chase_wave");else if(j==="blackout")J.setChamberHouse({dimmer:0}),J.setChamberSoftbox({dimmer:0},"all"),J.setChamberCross({dimmer:0}),J.setChamberLedPreset("off");l()})}),$.querySelector("#lt-house-dim")?.addEventListener("input",(Y0)=>{let j=Number(Y0.target.value);J.setChamberHouse({dimmer:j/100}),$.querySelector("#lt-val-house").textContent=`${j}%`}),$.querySelector("#lt-sbs-dim")?.addEventListener("input",(Y0)=>{let j=Number(Y0.target.value);J.setChamberSoftbox({dimmer:j/100},"stage"),$.querySelector("#lt-val-sbs").textContent=`${j}%`}),$.querySelector("#lt-sbs-cct")?.addEventListener("input",(Y0)=>{let j=Number(Y0.target.value);J.setChamberSoftbox({cct:j},"stage"),$.querySelector("#lt-val-sbs-cct").textContent=`${j}K`}),$.querySelector("#lt-sbw-dim")?.addEventListener("input",(Y0)=>{let j=Number(Y0.target.value);J.setChamberSoftbox({dimmer:j/100},"wall"),$.querySelector("#lt-val-sbw").textContent=`${j}%`}),$.querySelector("#lt-sbw-cct")?.addEventListener("input",(Y0)=>{let j=Number(Y0.target.value);J.setChamberSoftbox({cct:j},"wall"),$.querySelector("#lt-val-sbw-cct").textContent=`${j}K`}),$.querySelector("#lt-cross-dim")?.addEventListener("input",(Y0)=>{let j=Number(Y0.target.value);J.setChamberCross({dimmer:j/100}),$.querySelector("#lt-val-cross").textContent=`${j}%`}),$.querySelectorAll("[data-lt-cross-sw]").forEach((Y0)=>{Y0.addEventListener("click",()=>{let j=AY[Number(Y0.dataset.ltCrossSw)];if(j)J.setChamberCross({dimmer:Math.max(0.5,g.cross.dimmer||0),r:j.r,g:j.g,b:j.b});l()})}),$.querySelectorAll("[data-lt-led-dim]").forEach((Y0)=>{Y0.addEventListener("input",()=>{let j=Number(Y0.dataset.ltLedDim),A=Number(Y0.value);J.setChamberLed(j,{dimmer:A/100}),$.querySelector(`#lt-val-led-${j}`).textContent=`${A}%`})}),$.querySelectorAll("[data-lt-led-col]").forEach((Y0)=>{Y0.addEventListener("click",()=>{let[j,A]=Y0.dataset.ltLedCol.split(":"),o=Number(j),U0={w:{dimmer:1,r:0,g:0,b:0,w:1},b:{dimmer:1,r:0.08,g:0.3,b:1,w:0.05},p:{dimmer:1,r:0.58,g:0.14,b:1,w:0.05},o:{dimmer:1,r:1,g:0.45,b:0.08,w:0.08}};J.setChamberLed(o,U0[A]),l()})}),$.querySelectorAll("[data-lt-chase]").forEach((Y0)=>{Y0.addEventListener("click",()=>{J.setChamberLedChase(Y0.dataset.ltChase||null),l()})})}function s(){let g=V.splitMode;$.innerHTML=`
      <div class="app-atem-wrap">
        <div class="atem-mode-bar">
          <div class="atem-mode-tabs">
            <button type="button" class="atem-tab${g==="both"?" active":""}" data-atem-mode="both">Оба (ATEM + OBS)</button>
            <button type="button" class="atem-tab${g==="atem"?" active":""}" data-atem-mode="atem">Только ATEM</button>
            <button type="button" class="atem-tab${g==="obs"?" active":""}" data-atem-mode="obs">Только OBS</button>
          </div>
          <div class="atem-live-status">
            <span class="obs-pill${E.streaming?" is-live":""}" id="atem-hdr-live">${E.streaming?`● LIVE ${a6(E.streamSec)}`:"OFFLINE"}</span>
            <span class="obs-pill${E.recording?" is-rec":""}" id="atem-hdr-rec">${E.recording?`● REC ${a6(E.recSec)}`:"NO REC"}</span>
          </div>
        </div>

        <div class="atem-obs-grid mode-${g}">
          ${g!=="obs"?`
            <section class="atem-panel">
              <div class="panel-hdr">ATEM Software Control · M/E 1</div>
              <div class="atem-bus-row">
                <span class="atem-bus-label pgm">PROGRAM</span>
                <div class="atem-keys">
                  ${aQ.map((b)=>`
                    <button type="button" class="atem-key pgm${V.program===b.id?" active":""}" data-atem-pgm="${b.id}">
                      ${b.label}
                    </button>
                  `).join("")}
                </div>
              </div>
              <div class="atem-bus-row">
                <span class="atem-bus-label pvw">PREVIEW</span>
                <div class="atem-keys">
                  ${aQ.map((b)=>`
                    <button type="button" class="atem-key pvw${V.preview===b.id?" active":""}" data-atem-pvw="${b.id}">
                      ${b.label}
                    </button>
                  `).join("")}
                </div>
              </div>

              <div class="atem-lower">
                <div class="atem-trans-styles">
                  <span class="lt-label">TRANSITION STYLE</span>
                  <div class="atem-style-grid">
                    ${["MIX","DIP","WIPE","STING"].map((b)=>`
                      <button type="button" class="atem-style-btn${V.style===b?" active":""}" data-atem-style="${b}">${b}</button>
                    `).join("")}
                  </div>
                  <div class="atem-cut-auto">
                    <button type="button" class="atem-cut-btn" id="atem-cut">CUT</button>
                    <button type="button" class="atem-auto-btn" id="atem-auto">AUTO</button>
                  </div>
                </div>

                <div class="atem-tbar-box">
                  <span class="lt-label">T-BAR</span>
                  <input type="range" id="atem-tbar" class="atem-tbar-slider" min="0" max="100" value="${Math.round(V.tbar*100)}" />
                </div>

                <div class="atem-key-ftb">
                  <button type="button" class="atem-aux-btn${V.key1?" is-on":""}" id="atem-key1">KEY 1<br/><small>Титры FS</small></button>
                  <button type="button" class="atem-ftb-btn${V.ftb?" is-on":""}" id="atem-ftb">FTB<br/><small>Fade Black</small></button>
                </div>
              </div>
            </section>
          `:""}

          ${g!=="atem"?`
            <section class="obs-panel">
              <div class="panel-hdr">OBS Studio · Трансляция и запись</div>
              <canvas id="obs-preview-canvas" width="440" height="220" class="obs-preview"></canvas>
              <div class="obs-docks">
                <div class="obs-dock">
                  <div class="obs-dock-title">Сцены</div>
                  ${["Общий план","Проповедь","Поклонение + Титры","Заставка"].map((b)=>`
                    <button type="button" class="obs-list-item${E.scene===b?" active":""}" data-obs-scene="${b}">${b}</button>
                  `).join("")}
                </div>
                <div class="obs-dock">
                  <div class="obs-dock-title">Источники</div>
                  ${E.sources.map((b)=>`
                    <button type="button" class="obs-list-item${b.visible?"":" is-off"}" data-obs-src="${b.id}">
                      <span>${b.visible?"\uD83D\uDC41":"\uD83D\uDEAB"}</span> ${b.name}
                    </button>
                  `).join("")}
                </div>
                <div class="obs-dock">
                  <div class="obs-dock-title">Микшер аудио</div>
                  ${[["x32","X32 Master"],["yt","YT Music"],["room","Микр. зала"]].map(([b,S])=>`
                    <div class="obs-meter-row">
                      <div class="obs-meter-lbl">
                        <span>${S}</span>
                        <button type="button" class="obs-mute-btn${E.muted[b]?" muted":""}" data-obs-mute="${b}">${E.muted[b]?"\uD83D\uDD07":"\uD83D\uDD0A"}</button>
                      </div>
                      <div class="obs-meter-track"><div class="obs-meter-fill" id="obs-vu-${b}"></div></div>
                    </div>
                  `).join("")}
                </div>
                <div class="obs-dock obs-controls-dock">
                  <button type="button" class="obs-ctrl-btn stream${E.streaming?" active":""}" id="obs-toggle-stream">
                    ${E.streaming?"Остановить трансляцию":"Запустить трансляцию"}
                  </button>
                  <button type="button" class="obs-ctrl-btn rec${E.recording?" active":""}" id="obs-toggle-rec">
                    ${E.recording?"Остановить запись":"Начать запись"}
                  </button>
                  <div class="obs-stats" id="obs-stats">6000 kbps · 1080p60 · CPU 14%</div>
                </div>
              </div>
            </section>
          `:""}
        </div>
      </div>
    `,Q0(),$.querySelectorAll("[data-atem-mode]").forEach((b)=>{b.addEventListener("click",()=>{V.splitMode=b.dataset.atemMode,s()})}),$.querySelectorAll("[data-atem-pgm]").forEach((b)=>{b.addEventListener("click",()=>{V.program=b.dataset.atemPgm,s()})}),$.querySelectorAll("[data-atem-pvw]").forEach((b)=>{b.addEventListener("click",()=>{V.preview=b.dataset.atemPvw,s()})}),$.querySelectorAll("[data-atem-style]").forEach((b)=>{b.addEventListener("click",()=>{V.style=b.dataset.atemStyle,s()})}),$.querySelector("#atem-cut")?.addEventListener("click",M),$.querySelector("#atem-auto")?.addEventListener("click",y),$.querySelector("#atem-tbar")?.addEventListener("input",(b)=>{let S=Number(b.target.value)/100;if(V.tbar=S,S>=0.99||S<=0.01){if(S>=0.99&&!V.autoAnim)M()}}),$.querySelector("#atem-key1")?.addEventListener("click",()=>{V.key1=!V.key1,s()}),$.querySelector("#atem-ftb")?.addEventListener("click",()=>{V.ftb=!V.ftb,s()}),$.querySelectorAll("[data-obs-scene]").forEach((b)=>{b.addEventListener("click",()=>{if(E.scene=b.dataset.obsScene,E.scene==="Проповедь")V.program="cam3";if(E.scene==="Общий план")V.program="cam1";if(E.scene==="Поклонение + Титры")V.program="cam4",V.key1=!0;if(E.scene==="Заставка")V.program="freeshow";s()})}),$.querySelectorAll("[data-obs-src]").forEach((b)=>{b.addEventListener("click",()=>{let S=E.sources.find((L)=>L.id===b.dataset.obsSrc);if(S)S.visible=!S.visible;s()})}),$.querySelectorAll("[data-obs-mute]").forEach((b)=>{b.addEventListener("click",()=>{let S=b.dataset.obsMute;E.muted[S]=!E.muted[S],s()})}),$.querySelector("#obs-toggle-stream")?.addEventListener("click",()=>{if(E.streaming=!E.streaming,!E.streaming)E.streamSec=0;k(),s()}),$.querySelector("#obs-toggle-rec")?.addEventListener("click",()=>{if(E.recording=!E.recording,!E.recording)E.recSec=0;k(),s()})}function Q0(){let g=$?.querySelector("#atem-hdr-live");if(g)g.textContent=E.streaming?`● LIVE ${a6(E.streamSec)}`:"OFFLINE";let b=$?.querySelector("#atem-hdr-rec");if(b)b.textContent=E.recording?`● REC ${a6(E.recSec)}`:"NO REC";let S=$?.querySelector("#obs-preview-canvas");if(S){let e=S.getContext("2d");p(e,S.width,S.height,V.program,"PROGRAM")}let L=C(),m={x32:L.x32Mix,yt:L.ytPost,room:L.room};for(let[e,a]of Object.entries(m)){let E0=$?.querySelector(`#obs-vu-${e}`);if(E0)E0.style.width=`${E.muted[e]?0:Math.round(a*100)}%`}let c=$?.querySelector("#obs-stats");if(c)c.textContent=E.streaming?`6120 kbps · 60fps · LIVE ${a6(E.streamSec)}`:E.recording?`12000 kbps · MP4 · REC ${a6(E.recSec)}`:"6000 kbps · 1080p60 · CPU 14%"}function r(){$.innerHTML=`
      <div class="app-multiview">
        <div class="mv-top-grid">
          <div class="mv-big-cell is-pvw">
            <canvas id="mv-canvas-pvw" width="480" height="270"></canvas>
          </div>
          <div class="mv-big-cell is-pgm">
            <canvas id="mv-canvas-pgm" width="480" height="270"></canvas>
          </div>
        </div>
        <div class="mv-bot-grid">
          ${aQ.map((g)=>{return`
              <button type="button" class="mv-tile ${g.id===V.program?"is-pgm":g.id===V.preview?"is-pvw":""}" data-mv-input="${g.id}" title="Клик → Preview, двойной клик → Program">
                <canvas id="mv-canvas-${g.id}" width="256" height="144"></canvas>
                ${g.camKey?`<span class="mv-jump" data-mv-jump="${g.camKey}" title="Перейти к этой 3D камере">↗</span>`:""}
              </button>
            `}).join("")}
        </div>
        <div class="mv-footer-bar">
          <span id="mv-clock" class="mv-clock">--:--:--</span>
          <span class="obs-pill${E.streaming?" is-live":""}" id="mv-live">${E.streaming?`● LIVE ${a6(E.streamSec)}`:"OFFLINE"}</span>
          <span class="obs-pill${E.recording?" is-rec":""}" id="mv-rec">${E.recording?`● REC ${a6(E.recSec)}`:"NO REC"}</span>
          <div class="mv-actions">
            <button type="button" class="atem-cut-btn mv-mini-btn" id="mv-cut">CUT</button>
            <button type="button" class="atem-auto-btn mv-mini-btn" id="mv-auto">AUTO</button>
          </div>
        </div>
      </div>
    `,F0(),$.querySelectorAll("[data-mv-input]").forEach((g)=>{g.addEventListener("click",(b)=>{if(b.target.closest("[data-mv-jump]"))return;V.preview=g.dataset.mvInput,r()}),g.addEventListener("dblclick",()=>{V.program=g.dataset.mvInput,r()})}),$.querySelectorAll("[data-mv-jump]").forEach((g)=>{g.addEventListener("click",(b)=>{b.stopPropagation();let S=g.dataset.mvJump;y0(),J.onJumpToCamera?.(S)})}),$.querySelector("#mv-cut")?.addEventListener("click",M),$.querySelector("#mv-auto")?.addEventListener("click",y)}function F0(){let g=$?.querySelector("#mv-canvas-pvw");if(g)p(g.getContext("2d"),g.width,g.height,V.preview,"PREVIEW");let b=$?.querySelector("#mv-canvas-pgm");if(b)p(b.getContext("2d"),b.width,b.height,V.program,"PROGRAM");aQ.forEach((c)=>{let e=$?.querySelector(`#mv-canvas-${c.id}`);if(e)p(e.getContext("2d"),e.width,e.height,c.id,null)});let S=$?.querySelector("#mv-clock");if(S)S.textContent=new Date().toLocaleTimeString("ru-RU");let L=$?.querySelector("#mv-live");if(L)L.textContent=E.streaming?`● LIVE ${a6(E.streamSec)}`:"OFFLINE";let m=$?.querySelector("#mv-rec");if(m)m.textContent=E.recording?`● REC ${a6(E.recSec)}`:"NO REC"}function O0(){let g=H6[F.trackIdx],b=F.filter==="all"?H6:H6.filter((S)=>S.category===F.filter);$.innerHTML=`
      <div class="app-ytmusic">
        <div class="yt-topbar">
          <div class="yt-logo"><span class="yt-dot">▶</span> Music</div>
          <div class="yt-filters">
            ${[["all","Очередь"],["Служение","Служение"],["Фон","Фон"]].map(([S,L])=>`
              <button type="button" class="yt-chip${F.filter===S?" active":""}" data-yt-filter="${S}">${L}</button>
            `).join("")}
          </div>
          <button type="button" class="yt-synth-btn${F.synthEnabled?" active":""}" id="yt-synth">
            ${F.synthEnabled?"\uD83D\uDD0A Web Audio: Вкл":"\uD83D\uDD07 Web Audio: Выкл"}
          </button>
        </div>

        <div class="yt-main">
          <div class="yt-art-col">
            <div class="yt-art" style="background:${g.grad}">
              <div class="yt-art-inner">
                <div class="yt-art-bpm">${g.bpm}</div>
                <div class="yt-art-title">${g.title}</div>
                <div class="yt-art-artist">${g.artist}</div>
              </div>
            </div>
            <div class="yt-route-badge">Сигнал → X32 CH14 (YT Music) · OBS</div>
          </div>

          <div class="yt-queue-col">
            <div class="yt-queue-title">СЛЕДУЮЩИЕ В ОЧЕРЕДИ</div>
            <div class="yt-queue-list">
              ${b.map((S)=>{let L=H6.indexOf(S),m=L===F.trackIdx;return`
                  <button type="button" class="yt-track-row${m?" active":""}" data-yt-track="${L}">
                    <span class="yt-thumb" style="background:${S.grad}">${m&&F.playing?"❚❚":"▶"}</span>
                    <span class="yt-track-meta">
                      <span class="yt-track-name">${S.title}</span>
                      <span class="yt-track-sub">${S.artist} · ${S.bpm}</span>
                    </span>
                    <span class="yt-track-dur">${tQ(S.duration)}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        </div>

        <div class="yt-player-bar">
          <input type="range" id="yt-seek" class="yt-seek" min="0" max="${g.duration}" value="${Math.floor(F.posSec)}" />
          <div class="yt-bar-row">
            <div class="yt-ctrl-group">
              <button type="button" class="yt-icon-btn" id="yt-prev" title="Назад">⏮</button>
              <button type="button" class="yt-play-btn" id="yt-play">${F.playing?"❚❚":"▶"}</button>
              <button type="button" class="yt-icon-btn" id="yt-next" title="Далее">⏭</button>
              <span class="yt-time" id="yt-time">${tQ(F.posSec)} / ${tQ(g.duration)}</span>
            </div>
            <div class="yt-now-mini">${g.title} — <span>${g.artist}</span></div>
            <div class="yt-ctrl-group">
              <button type="button" class="yt-icon-btn${F.shuffle?" active":""}" id="yt-shuffle" title="Перемешать">⇄</button>
              <button type="button" class="yt-icon-btn${F.repeat?" active":""}" id="yt-repeat" title="Повтор">↻</button>
              <span class="yt-vol-icon">\uD83D\uDD0A</span>
              <input type="range" id="yt-vol" class="yt-vol" min="0" max="100" value="${Math.round(F.volume*100)}" />
            </div>
          </div>
        </div>
      </div>
    `,$.querySelectorAll("[data-yt-filter]").forEach((S)=>{S.addEventListener("click",()=>{F.filter=S.dataset.ytFilter,O0()})}),$.querySelectorAll("[data-yt-track]").forEach((S)=>{S.addEventListener("click",()=>{F.trackIdx=Number(S.dataset.ytTrack),F.posSec=0,F.playing=!0,O(),k(),O0()})}),$.querySelector("#yt-play")?.addEventListener("click",()=>{F.playing=!F.playing,O(),k(),O0()}),$.querySelector("#yt-prev")?.addEventListener("click",()=>{F.trackIdx=(F.trackIdx-1+H6.length)%H6.length,F.posSec=0,O(),O0()}),$.querySelector("#yt-next")?.addEventListener("click",()=>{F.trackIdx=(F.trackIdx+1)%H6.length,F.posSec=0,O(),O0()}),$.querySelector("#yt-shuffle")?.addEventListener("click",()=>{F.shuffle=!F.shuffle,O0()}),$.querySelector("#yt-repeat")?.addEventListener("click",()=>{F.repeat=!F.repeat,O0()}),$.querySelector("#yt-seek")?.addEventListener("input",(S)=>{F.posSec=Number(S.target.value),R0()}),$.querySelector("#yt-vol")?.addEventListener("input",(S)=>{F.volume=Number(S.target.value)/100,H()}),$.querySelector("#yt-synth")?.addEventListener("click",()=>{F.synthEnabled=!F.synthEnabled,O(),O0()})}function R0(){let g=H6[F.trackIdx],b=$?.querySelector("#yt-seek");if(b&&document.activeElement!==b)b.value=String(Math.floor(F.posSec));let S=$?.querySelector("#yt-time");if(S)S.textContent=`${tQ(F.posSec)} / ${tQ(g.duration)}`}function P0(){return[...G.channels,...G.buses].find((g)=>g.id===G.selectedId)||G.channels[0]}function K0(g){let[b,S,L,m]=g,c=[];for(let e=0;e<=40;e++){let a=e/40,E0=b*Math.exp(-Math.pow((a-0.14)/0.14,2)),G0=S*Math.exp(-Math.pow((a-0.36)/0.16,2)),Y0=L*Math.exp(-Math.pow((a-0.64)/0.16,2)),j=m*Math.exp(-Math.pow((a-0.88)/0.14,2)),A=42-(E0+G0+Y0+j)*2.2;c.push(`${(a*260).toFixed(1)},${eQ(A,6,78).toFixed(1)}`)}return`
      <svg viewBox="0 0 260 84" class="x32-eq-svg">
        <line x1="0" y1="42" x2="260" y2="42" stroke="#334155" stroke-width="1" />
        <line x1="65" y1="0" x2="65" y2="84" stroke="#1e293b" stroke-width="1" />
        <line x1="130" y1="0" x2="130" y2="84" stroke="#1e293b" stroke-width="1" />
        <line x1="195" y1="0" x2="195" y2="84" stroke="#1e293b" stroke-width="1" />
        <polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="${c.join(" ")}" />
      </svg>
    `}function N0(){let g=P0(),b=G.layer==="ch1"?G.channels.slice(0,8):G.layer==="ch9"?G.channels.slice(8,16):G.buses;$.innerHTML=`
      <div class="app-x32">
        <div class="x32-top-deck">
          <div class="x32-proc-box">
            <div class="x32-proc-title">PREAMP &amp; 4-BAND EQ · ${g.code} ${g.name}</div>
            <div class="x32-proc-row">
              <label class="x32-knob-lbl">GAIN <span id="x32-gain-val">+${g.gain}dB</span>
                <input type="range" id="x32-gain" min="0" max="60" value="${g.gain}" />
              </label>
              <button type="button" class="x32-mini-btn${g.lowCut?" active":""}" id="x32-lowcut">LOW CUT</button>
            </div>
            <div class="x32-eq-sliders">
              ${["LOW","L-MID","H-MID","HIGH"].map((L,m)=>`
                <label class="x32-eq-lbl">${L}
                  <input type="range" data-x32-eq="${m}" min="-12" max="12" step="1" value="${g.eq[m]}" />
                </label>
              `).join("")}
            </div>
          </div>

          <div class="x32-tft">
            <div class="x32-tft-hdr">
              <span>BEHRINGER X32</span>
              <span>${g.code}: ${g.name}</span>
            </div>
            ${K0(g.eq)}
            <div class="x32-tft-foot">48 kHz · SCENE: ${G.activeScene.toUpperCase()}</div>
          </div>

          <div class="x32-scenes-box">
            <div class="x32-proc-title">SCENES / СЦЕНЫ</div>
            <div class="x32-scene-grid">
              <button type="button" class="x32-scene-btn${G.activeScene==="hall"?" active":""}" data-x32-scene="hall">01 Сбор</button>
              <button type="button" class="x32-scene-btn${G.activeScene==="worship"?" active":""}" data-x32-scene="worship">02 Поклон.</button>
              <button type="button" class="x32-scene-btn${G.activeScene==="preach"?" active":""}" data-x32-scene="preach">03 Пропов.</button>
              <button type="button" class="x32-scene-btn danger${G.activeScene==="mute"?" active":""}" data-x32-scene="mute">04 Mute All</button>
            </div>
            <div class="x32-layers">
              <button type="button" class="x32-layer-btn${G.layer==="ch1"?" active":""}" data-x32-layer="ch1">CH 1–8</button>
              <button type="button" class="x32-layer-btn${G.layer==="ch9"?" active":""}" data-x32-layer="ch9">CH 9–16</button>
              <button type="button" class="x32-layer-btn${G.layer==="bus"?" active":""}" data-x32-layer="bus">BUS / DCA</button>
            </div>
          </div>
        </div>

        <div class="x32-fader-deck">
          ${b.map((L)=>`
            <div class="x32-strip${L.id===g.id?" is-sel":""}">
              <button type="button" class="x32-btn-sel${L.id===g.id?" active":""}" data-x32-sel="${L.id}">SEL</button>
              <button type="button" class="x32-btn-solo${L.solo?" active":""}" data-x32-solo="${L.id}">SOLO</button>
              <div class="x32-scribble" style="background:${iO[L.color]||"#0284c7"}">
                <span class="x32-sc-code">${L.code}</span>
                <span class="x32-sc-name">${L.name}</span>
              </div>
              <button type="button" class="x32-btn-mute${L.mute?" active":""}" data-x32-mute="${L.id}">MUTE</button>
              <div class="x32-fader-wrap">
                <div class="x32-meter"><div class="x32-meter-fill" id="x32-vu-${L.id}"></div></div>
                <input type="range" class="x32-vfader" data-x32-fader="${L.id}" min="0" max="100" value="${Math.round(L.fader*100)}" />
              </div>
              <span class="x32-db" id="x32-db-${L.id}">${jK(L.fader)}</span>
            </div>
          `).join("")}

          <div class="x32-strip x32-master-strip">
            <span class="x32-master-badge">MAIN</span>
            <button type="button" class="x32-btn-solo${G.master.solo?" active":""}" id="x32-master-solo">CLR</button>
            <div class="x32-scribble" style="background:#eab308;color:#111">
              <span class="x32-sc-code">LR</span>
              <span class="x32-sc-name">MAIN LR</span>
            </div>
            <button type="button" class="x32-btn-mute${G.master.mute?" active":""}" id="x32-master-mute">MUTE</button>
            <div class="x32-fader-wrap">
              <div class="x32-meter"><div class="x32-meter-fill" id="x32-vu-master"></div></div>
              <input type="range" class="x32-vfader master" id="x32-master-fader" min="0" max="100" value="${Math.round(G.master.fader*100)}" />
            </div>
            <span class="x32-db" id="x32-db-master">${jK(G.master.fader)}</span>
          </div>
        </div>
      </div>
    `,C0();let S=(L)=>[...G.channels,...G.buses].find((m)=>m.id===L);$.querySelectorAll("[data-x32-layer]").forEach((L)=>{L.addEventListener("click",()=>{G.layer=L.dataset.x32Layer,N0()})}),$.querySelectorAll("[data-x32-sel]").forEach((L)=>{L.addEventListener("click",()=>{G.selectedId=Number(L.dataset.x32Sel),N0()})}),$.querySelectorAll("[data-x32-solo]").forEach((L)=>{L.addEventListener("click",()=>{let m=S(Number(L.dataset.x32Solo));if(m)m.solo=!m.solo;N0()})}),$.querySelectorAll("[data-x32-mute]").forEach((L)=>{L.addEventListener("click",()=>{let m=S(Number(L.dataset.x32Mute));if(m)m.mute=!m.mute;H(),N0()})}),$.querySelectorAll("[data-x32-fader]").forEach((L)=>{L.addEventListener("input",()=>{let m=Number(L.dataset.x32Fader),c=S(m);if(!c)return;c.fader=Number(L.value)/100;let e=$.querySelector(`#x32-db-${m}`);if(e)e.textContent=jK(c.fader);if(m===13)H()})}),$.querySelector("#x32-master-fader")?.addEventListener("input",(L)=>{G.master.fader=Number(L.target.value)/100;let m=$.querySelector("#x32-db-master");if(m)m.textContent=jK(G.master.fader);H()}),$.querySelector("#x32-master-mute")?.addEventListener("click",()=>{G.master.mute=!G.master.mute,H(),N0()}),$.querySelector("#x32-master-solo")?.addEventListener("click",()=>{[...G.channels,...G.buses].forEach((L)=>{L.solo=!1}),N0()}),$.querySelector("#x32-gain")?.addEventListener("input",(L)=>{g.gain=Number(L.target.value);let m=$.querySelector("#x32-gain-val");if(m)m.textContent=`+${g.gain}dB`}),$.querySelector("#x32-lowcut")?.addEventListener("click",()=>{g.lowCut=!g.lowCut,N0()}),$.querySelectorAll("[data-x32-eq]").forEach((L)=>{L.addEventListener("input",()=>{g.eq[Number(L.dataset.x32Eq)]=Number(L.value);let m=$.querySelector(".x32-eq-svg");if(m)m.outerHTML=K0(g.eq)})}),$.querySelectorAll("[data-x32-scene]").forEach((L)=>{L.addEventListener("click",()=>{let m=L.dataset.x32Scene;if(G.activeScene=m,m==="hall")G.channels.forEach((c,e)=>{c.mute=e!==13&&e!==3}),G.channels[13].fader=0.72,G.master.mute=!1;else if(m==="worship")G.channels.forEach((c,e)=>{c.mute=[2,5,9,10,14,15].includes(e)}),G.master.mute=!1;else if(m==="preach")G.channels.forEach((c,e)=>{c.mute=e!==3&&e!==12&&e!==13}),G.channels[3].fader=0.8,G.master.mute=!1;else if(m==="mute")G.channels.forEach((c)=>{c.mute=!0}),G.master.mute=!0;H(),N0()})})}function C0(){let g=performance.now()/1000;[...G.channels,...G.buses].forEach((L)=>{let m=$?.querySelector(`#x32-vu-${L.id}`);if(!m)return;let c=L.active;if(L.id===13)c=F.playing?0.78*F.volume:0;let e=L.mute||G.master.mute?0:eQ(c*L.fader*(0.7+0.35*Math.sin(g*5.2+L.id*1.4)),0,1);m.style.height=`${Math.round(e*100)}%`});let S=$?.querySelector("#x32-vu-master");if(S)S.style.height=`${Math.round(C().x32Mix*100)}%`}function M0(){if(Y!=="lighting"||!$)return;let g=J.getChamberState?.();if(!g)return;let b=document.activeElement,S=(Y0,j)=>{let A=$.querySelector(Y0);if(A&&A!==b)A.value=String(j)},L=(Y0,j)=>{let A=$.querySelector(Y0);if(A)A.textContent=j},m=Math.round((g.house?.dimmer??1)*100),c=g.softboxes?.stage||{dimmer:0,cct:4500},e=g.softboxes?.wall||{dimmer:0,cct:4500},a=g.cross||{dimmer:0,r:1,g:0.945,b:0.863},E0=g.leds||[];S("#lt-house-dim",m),L("#lt-val-house",`${m}%`),S("#lt-sbs-dim",Math.round((c.dimmer??0)*100)),L("#lt-val-sbs",`${Math.round((c.dimmer??0)*100)}%`),S("#lt-sbs-cct",Math.round(c.cct??4500)),L("#lt-val-sbs-cct",`${Math.round(c.cct??4500)}K`),S("#lt-sbw-dim",Math.round((e.dimmer??0)*100)),L("#lt-val-sbw",`${Math.round((e.dimmer??0)*100)}%`),S("#lt-sbw-cct",Math.round(e.cct??4500)),L("#lt-val-sbw-cct",`${Math.round(e.cct??4500)}K`),S("#lt-cross-dim",Math.round((a.dimmer??0)*100)),L("#lt-val-cross",`${Math.round((a.dimmer??0)*100)}%`);for(let Y0=0;Y0<4;Y0++){let j=Math.round((E0[Y0]?.dimmer??0)*100);S(`[data-lt-led-dim="${Y0}"]`,j),L(`#lt-val-led-${Y0}`,`${j}%`)}let G0=$.querySelector(".lt-stage-map");if(G0){let Y0=a.dimmer>0.02?T6(a.r,a.g,a.b):"#2a2e36",j=c.dimmer>0.02?c.cct<3800?"#ffb866":c.cct>5300?"#b8daff":"#fff1d6":"#2a2e36",A=e.dimmer>0.02?e.cct<3800?"#ffb866":e.cct>5300?"#b8daff":"#fff1d6":"#2a2e36";G0.innerHTML=`
        <div class="lt-viz-row">
          ${Array.from({length:6},(o,U0)=>`<span class="lt-dot-ceil" style="opacity:${0.18+(g.house.dimmer??0)*0.82}" title="Деж. LED ${U0+1}"></span>`).join("")}
        </div>
        <div class="lt-viz-row">
          <span class="lt-sb-pill" style="background:${j};opacity:${0.35+c.dimmer*0.65}">СЦЕНА ×2</span>
          <span class="lt-sb-pill" style="background:${A};opacity:${0.35+e.dimmer*0.65}">СТЕНА</span>
        </div>
        <div class="lt-viz-row lt-viz-back">
          <span class="lt-led-dot" style="background:${(E0[0]?.dimmer??0)>0.02||g.activeChase?T6(E0[0]?.r??0,E0[0]?.g??0,E0[0]?.b??0):"#2a2e36"}">ВЛ</span>
          <span class="lt-cross-badge" style="border-color:${Y0};box-shadow:${a.dimmer>0.02?`0 0 12px ${Y0}`:"none"}">✚</span>
          <span class="lt-led-dot" style="background:${(E0[1]?.dimmer??0)>0.02||g.activeChase?T6(E0[1]?.r??0,E0[1]?.g??0,E0[1]?.b??0):"#2a2e36"}">ВП</span>
        </div>
        <div class="lt-viz-row lt-viz-back">
          <span class="lt-led-dot" style="background:${(E0[2]?.dimmer??0)>0.02||g.activeChase?T6(E0[2]?.r??0,E0[2]?.g??0,E0[2]?.b??0):"#2a2e36"}">НЛ</span>
          <span class="lt-led-dot" style="background:${(E0[3]?.dimmer??0)>0.02||g.activeChase?T6(E0[3]?.r??0,E0[3]?.g??0,E0[3]?.b??0):"#2a2e36"}">НП</span>
        </div>
      `}$.querySelectorAll("[data-lt-chase]").forEach((Y0)=>{let j=Y0.dataset.ltChase||null;Y0.classList.toggle("active",j===(g.activeChase||null))})}function V0(){if(!Y||!$)return;let g=O7.find((b)=>b.id===Y)||O7[0];if(U)U.textContent=g.title;if(Z)Z.textContent=g.subtitle;if(h(),Y==="freeshow")d();else if(Y==="lighting")l();else if(Y==="atem")s();else if(Y==="multiview")r();else if(Y==="ytmusic")O0();else if(Y==="x32")N0()}function z0(g){if(!Q||!O7.some((b)=>b.id===g))return;Y=g,Q.classList.remove("is-hidden"),Q.setAttribute("data-station",g),J.onOpenChange?.(!0),V0(),k()}function y0(){if(!Y)return;if(Y=null,Q)Q.classList.add("is-hidden"),Q.removeAttribute("data-station");J.onOpenChange?.(!1),k()}return N?.addEventListener("click",y0),Q?.addEventListener("click",(g)=>{if(g.target===Q)y0()}),{openStation:z0,close:y0,isOpen:()=>Boolean(Y),getActiveStation:()=>Y,syncLighting(){if(Y==="lighting")M0()},resetForHallSwitch(){y0(),D(),F.playing=!1,W.hasPushedOnce=!1,E.streaming=!1,E.recording=!1,E.streamSec=0,E.recSec=0,k()}}}var t6=100,rO=380,TY="20270102-chamber-booth-apps",aO={day:`./assets/hdri/day.hdr?v=${TY}`,night:`./assets/hdri/night.hdr?v=${TY}`},YQ=14,NQ=75;function tO(J){if(J==="auditorium")return`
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
  `}function Q5(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function eO(J){if(!J)return 0;if(/^\d+$/.test(J))return parseInt(J,10);let Q=0,$=J.match(/(\d+)h/i),K=J.match(/(\d+)m/i),U=J.match(/(\d+)s/i);if($)Q+=parseInt($[1],10)*3600;if(K)Q+=parseInt(K[1],10)*60;if(U)Q+=parseInt(U[1],10);return Q}function wY(J){let Q=(J||"").trim();if(!Q)return null;if(/^[A-Za-z0-9_-]{11}$/.test(Q))return{videoId:Q,startSeconds:0};let $;try{$=new URL(Q.startsWith("http://")||Q.startsWith("https://")?Q:`https://${Q}`)}catch{return null}let K=$.hostname.replace(/^www\./i,"").toLowerCase(),U=eO($.searchParams.get("t")||$.searchParams.get("start")),Z="";if(K==="youtu.be")Z=$.pathname.split("/").filter(Boolean)[0]||"";else if(K==="youtube.com"||K==="m.youtube.com"||K==="music.youtube.com"||K==="youtube-nocookie.com")if($.pathname==="/watch")Z=$.searchParams.get("v")||"";else{let N=$.pathname.split("/").filter(Boolean);if(N.length>=2&&["embed","live","shorts","v"].includes(N[0]))Z=N[1]}if(!/^[A-Za-z0-9_-]{11}$/.test(Z))return null;return{videoId:Z,startSeconds:U}}function jY(J){return 1-Math.pow(1-J,3)}function JG(J){return-(Math.cos(Math.PI*J)-1)/2}function SY(J,Q,$){let K=(U)=>Math.max(0,Math.min(255,Math.round(U*255)));return"#"+[K(J),K(Q),K($)].map((U)=>U.toString(16).padStart(2,"0")).join("")}function yY(J){let Q=(J?.backPresets||[]).find((K)=>K.id==="off")||J?.backPresets?.[0],$=J?.houseColorPresets?.[0]||{r:1,g:0.945,b:0.863};return{frontPreset:"off",backPreset:Q?.id||"off",activeChase:null,chaseStartTime:0,chaseFrozen:!1,chaseFrozenSec:0,frontTarget:"all",backTarget:"all",houseTarget:"all",frontPars:[0,0,0,0],backLeds:Q?Q.leds.map((K)=>({...K})):Array.from({length:6},()=>({dimmer:0,r:0,g:0,b:0,w:1})),house:{aud:{dimmer:0,r:$.r,g:$.g,b:$.b},stage:{dimmer:0,r:$.r,g:$.g,b:$.b}}}}function vY(){return{stageDimmer:0,houseDimmer:1}}function fY(J){let Q=(J?.ledPresets||[]).find((K)=>K.id==="off")||J?.ledPresets?.[0],$=J?.crossColorPresets?.[0]||{r:1,g:0.945,b:0.863};return{house:{dimmer:1},softboxTarget:"all",softboxes:{stage:{dimmer:0,cct:4500},wall:{dimmer:0,cct:4500}},cross:{dimmer:0,r:$.r,g:$.g,b:$.b},ledPreset:Q?.id||"off",activeChase:null,chaseStartTime:0,chaseFrozen:!1,chaseFrozenSec:0,ledTarget:"all",leds:Q?Q.leds.map((K)=>({...K})):Array.from({length:4},()=>({dimmer:0,r:0,g:0,b:0,w:1}))}}function QG(J){if(J==="worship")return"stage";if(J==="inspect")return"house";if(J==="studio")return"both";return null}function bY(){let J=document.getElementById("scene-canvas"),Q=document.getElementById("css3d-layer"),$=document.getElementById("camera-cut-veil");if(!J){Q5("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let K;try{K=new dZ({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1,stencil:!0})}catch(P){Q5(`Ваш браузер не поддерживает WebGL: ${P?.message||P}`);return}K.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),K.setSize(window.innerWidth,window.innerHeight),K.setClearColor(723981,1),K.outputColorSpace=Z6,K.toneMapping=l$,K.shadowMap.enabled=!0,K.shadowMap.type=b$,K.shadowMap.autoUpdate=!1,K.shadowMap.needsUpdate=!0;let U=new q7,Z=new uQ(723981,0.022);U.background=null,U.fog=Z;let N=new q7,Y=new v9(33,window.innerWidth/window.innerHeight,0.1*t6,180*t6),q=Q?new rZ({element:Q}):null;if(q)q.setSize(window.innerWidth,window.innerHeight);let X=new oQ(K),W=X.fromScene(new sZ,0.04).texture;U.environment=W,X.dispose();let V=new iZ,E={day:null,night:null},F={day:null,night:null},G="day",D=-0.65,O=1;function H(){if(!k0)return;if(k0.hasHdri){U.fog=null;let P=E[G];if(P){if(U.environment=P,U.background=P,U.backgroundIntensity=O,U.backgroundRotation)U.backgroundRotation.y=D;if(U.environmentRotation)U.environmentRotation.y=D}else U.environment=W,U.background=null,I(G)}else{if(U.fog=Z,U.fog.density=k0.fogDensity??0.022,U.environment=W,U.background=null,U.backgroundRotation)U.backgroundRotation.y=0;if(U.environmentRotation)U.environmentRotation.y=0}}function I(P){if(E[P])return Promise.resolve(E[P]);if(F[P])return F[P];let x=aO[P];if(!x)return Promise.resolve(null);return F[P]=new Promise((u)=>{V.load(x,($0)=>{if($0.mapping=m7,E[P]=$0,k0?.hasHdri&&G===P)H(),K.shadowMap.needsUpdate=!0,O9(3);u($0)},void 0,($0)=>{console.warn(`Failed to load HDRI "${P}"`,$0),F[P]=null,u(null)})}),F[P]}let R=new v9(33,window.innerWidth/window.innerHeight,0.1,180);R.rotation.order="YXZ";let _=new nZ(R,J);_.enableDamping=!0,_.dampingFactor=0.08,_.rotateSpeed=0.72,_.zoomSpeed=0.85,_.panSpeed=0.7,_.maxPolarAngle=Math.PI*0.5,_.autoRotate=!1;let T=document.getElementById("hall-title"),B=document.getElementById("hall-subtitle"),k=document.getElementById("hall-count-label"),C=document.getElementById("hall-menu-count"),z=document.getElementById("btn-hall-menu"),M=document.getElementById("hall-menu"),y=document.getElementById("hall-menu-list"),p=document.getElementById("hall-switcher"),h=document.getElementById("camera-preset-grid"),d=document.getElementById("section-windows"),l=document.querySelectorAll("[data-time-of-day]"),s=document.getElementById("btn-blinds-toggle"),Q0=document.getElementById("section-dmx"),r=document.querySelectorAll("[data-dmx-tab]"),F0=document.querySelectorAll("[data-dmx-pane]"),O0=document.getElementById("dot-front"),R0=document.getElementById("dot-back"),P0=document.getElementById("dot-house"),K0=document.getElementById("front-presets-grid"),N0=document.getElementById("back-presets-grid"),C0=document.getElementById("back-chases-grid"),M0=document.getElementById("front-par-selector"),V0=document.getElementById("back-led-selector"),z0=document.getElementById("house-group-selector"),y0=document.getElementById("slider-front-dim"),g=document.getElementById("val-front-dim"),b=document.getElementById("slider-back-dim"),S=document.getElementById("val-back-dim"),L=document.getElementById("slider-back-r"),m=document.getElementById("val-back-r"),c=document.getElementById("slider-back-g"),e=document.getElementById("val-back-g"),a=document.getElementById("slider-back-b"),E0=document.getElementById("val-back-b"),G0=document.getElementById("slider-back-w"),Y0=document.getElementById("val-back-w"),j=document.querySelectorAll("[data-house-dim]"),A=document.getElementById("slider-house-dim"),o=document.getElementById("val-house-dim"),U0=document.getElementById("house-color-presets"),W0=document.getElementById("slider-house-r"),X0=document.getElementById("val-house-r"),g0=document.getElementById("slider-house-g"),T0=document.getElementById("val-house-g"),j0=document.getElementById("slider-house-b"),Q8=document.getElementById("val-house-b"),_0=document.getElementById("section-chamber-lights"),S0=document.querySelectorAll("[data-chamber-tab]"),K8=document.querySelectorAll("[data-chamber-pane]"),J8=document.getElementById("dot-ch-house"),B0=document.getElementById("dot-ch-softbox"),n0=document.getElementById("dot-ch-cross"),o0=document.getElementById("dot-ch-led"),s0=document.querySelectorAll("[data-ch-house-dim]"),i=document.getElementById("slider-ch-house-dim"),L0=document.getElementById("val-ch-house-dim"),H0=document.getElementById("ch-softbox-group-selector"),D0=document.querySelectorAll("[data-ch-softbox-dim]"),f0=document.getElementById("slider-ch-softbox-dim"),b0=document.getElementById("val-ch-softbox-dim"),t0=document.querySelectorAll("[data-ch-softbox-cct]"),H8=document.getElementById("slider-ch-softbox-cct"),T8=document.getElementById("val-ch-softbox-cct"),Y8=document.querySelectorAll("[data-ch-cross-dim]"),x8=document.getElementById("slider-ch-cross-dim"),E9=document.getElementById("val-ch-cross-dim"),e8=document.getElementById("ch-cross-color-presets"),X8=document.getElementById("slider-ch-cross-r"),u8=document.getElementById("val-ch-cross-r"),$9=document.getElementById("slider-ch-cross-g"),n8=document.getElementById("val-ch-cross-g"),E8=document.getElementById("slider-ch-cross-b"),C8=document.getElementById("val-ch-cross-b"),g8=document.getElementById("ch-led-presets-grid"),j8=document.getElementById("ch-led-chases-grid"),s8=document.getElementById("ch-led-selector"),f9=document.getElementById("slider-ch-led-dim"),r9=document.getElementById("val-ch-led-dim"),z9=document.getElementById("slider-ch-led-r"),zJ=document.getElementById("val-ch-led-r"),h6=document.getElementById("slider-ch-led-g"),e6=document.getElementById("val-ch-led-g"),v=document.getElementById("slider-ch-led-b"),t=document.getElementById("val-ch-led-b"),q0=document.getElementById("slider-ch-led-w"),Z0=document.getElementById("val-ch-led-w"),J0=document.getElementById("section-led-screen"),I0=document.getElementById("screen-section-label"),w0=document.querySelectorAll("[data-screen-power]"),l0=document.getElementById("screen-controls"),d0=document.getElementById("led-url-form"),r0=document.getElementById("led-youtube-url"),U8=document.getElementById("led-playback-row"),a0=document.getElementById("btn-led-playpause"),W8=document.getElementById("btn-led-mute"),R8=document.getElementById("led-url-status"),m8=document.getElementById("aspect-mask-overlay"),v8=document.getElementById("camera-rig-dock"),F8=document.getElementById("rig-fov-slider"),e0=document.getElementById("rig-fov-val"),K9=document.getElementById("btn-rig-reset"),L8=document.querySelectorAll("[data-rig-action]"),H9=document.getElementById("hud-footer"),b9=document.getElementById("btn-reset"),M9=document.getElementById("btn-toggle-panel"),D6=document.getElementById("control-panel"),k8=document.getElementById("booth-hover-tooltip"),h8=document.getElementById("booth-station-dock"),k0=null,Z8=null,r8="hero",a8="orbit",U9="day",_9=!1,v0=yY(null),h0=fY(null),R6=vY(),B9=!1,w6=!1,a9=null,JJ=0,c0=!0,q8=!0,D8=null,X6=null,u9=new DK,P9=new A0,F6=null,F9=null,d8=null,X9=null,q9=null,V9=null,Z9=null,t9=null,x9=null,D9=null,m9=null,e9=null,J6=null,g9=0,QJ=0,d9=0,Q6=0,l9=!1,MJ=0,z6=0,$6=null,pJ=0,p8=null,$8={active:!1,frozen:!1,shotIndex:0,shotStartTime:0,fadeStartTime:-1},S9=null,G7=!1,_J=0,J$=0,uJ=!1,xY=14,$5=new f,K5=new f,p6=new f,Q$=new f,H7=new f,SK=new f,gY=new f(0,1,0);function O9(P=2){if(_J=Math.max(_J,P),S9===null)S9=requestAnimationFrame(mK)}function $$(){if(!Z8)return;if(Z8.updateVisibility(R.position))K.shadowMap.needsUpdate=!0}function K$(P){if(!M||!z)return;M.classList.toggle("is-closed",!P),z.setAttribute("aria-expanded",String(P))}function yK(P){if($)$.style.opacity=P>0.004?P.toFixed(3):"0"}function $J(P,x=""){if(!R8)return;R8.textContent=P,R8.classList.toggle("is-error",x==="error"),R8.classList.toggle("is-ok",x==="ok")}function hY(){if(!Z8?.applyChase)return!1;if(k0?.hasDmxConsole&&v0.activeChase&&!v0.chaseFrozen)return!0;if(k0?.hasChamberConsole&&h0.activeChase&&!h0.chaseFrozen)return!0;return!1}function D7(){let P=Math.round(R.fov);if(F8)F8.value=String((YQ+NQ-R.fov).toFixed(1));if(e0)e0.textContent=`${P}°`}function XQ(){if(X6)X6=null,Z8?.setBoothHover?.(null),O9(2);if(k8)k8.classList.add("is-hidden");if(a8!=="camera")J.style.cursor=""}function pY(){if(!h8)return;h8.innerHTML="";let P=document.createElement("span");P.className="booth-dock-label",P.textContent="Пульт:",h8.appendChild(P),O7.forEach((x)=>{let u=document.createElement("button");u.type="button",u.className="booth-dock-btn",u.style.setProperty("--st-accent",x.accent),u.dataset.boothDock=x.id,u.innerHTML=`<span class="booth-dock-dot"></span><span>${x.shortLabel}</span>`,u.addEventListener("click",()=>D8?.openStation(x.id)),h8.appendChild(u)})}function U5(P,x){if(!Z8?.boothInteractiveGroup||!k0?.hasBooth)return null;if(D8?.isOpen())return null;let u=J.getBoundingClientRect();if(u.width<=0||u.height<=0)return null;P9.x=(P-u.left)/u.width*2-1,P9.y=-((x-u.top)/u.height)*2+1,u9.setFromCamera(P9,R);let $0=u9.intersectObject(Z8.boothInteractiveGroup,!0);for(let p0 of $0){let z8=p0.object?.userData?.boothStation;if(z8)return z8}return null}function R7(){let P=a8==="camera"&&!$8.active,x=Boolean(k0?.hasBooth&&r8==="booth"&&!$8.active),u=a8==="camera"||$8.active,$0=Boolean(D8?.isOpen());if(_.enabled=!P&&!$8.active&&!$0,J.classList.toggle("is-camera-mode",P),m8)m8.classList.toggle("is-hidden",!u);if(v8)v8.classList.toggle("is-hidden",!P);if(h8)h8.classList.toggle("is-hidden",!x||$0);if(H9)H9.classList.toggle("is-hidden",P||$8.active||x);D7()}function Z5(P,x){if(p6.subVectors(x,P),p6.lengthSq()<0.00000001)return;p6.normalize(),Q6=M8.clamp(Math.asin(M8.clamp(p6.y,-0.99,0.99)),-1.25,1.25),d9=Math.atan2(-p6.x,-p6.z)}function WQ(){R.rotation.order="YXZ",R.rotation.set(Q6,d9,0),H7.set(0,0,-1).applyEuler(R.rotation).normalize(),_.target.copy(R.position).addScaledVector(H7,5),R.updateMatrixWorld()}function z7(P){let x=k0?.cameraBounds;if(!x)return;P.x=M8.clamp(P.x,x.xMin,x.xMax),P.z=M8.clamp(P.z,x.zMin,x.zMax);let u=P.x<x.prosceniumX?x.yMaxBs:x.yMaxAud;P.y=M8.clamp(P.y,x.yMin,u)}function vK(P,x){if(!P||a8!=="camera"||$8.active)return;let u=2.4,$0=1.65,p0=0.95,z8=0.72,Y9=24;H7.set(-Math.sin(d9),0,-Math.cos(d9)).normalize(),SK.crossVectors(H7,gY).normalize();let V8=!1;if(P==="forward")R.position.addScaledVector(H7,u*x),z7(R.position),V8=!0;else if(P==="back")R.position.addScaledVector(H7,-u*x),z7(R.position),V8=!0;else if(P==="left")R.position.addScaledVector(SK,-u*x),z7(R.position),V8=!0;else if(P==="right")R.position.addScaledVector(SK,u*x),z7(R.position),V8=!0;else if(P==="up")R.position.y+=$0*x,z7(R.position),V8=!0;else if(P==="down")R.position.y-=$0*x,z7(R.position),V8=!0;else if(P==="pan_left")d9+=p0*x,V8=!0;else if(P==="pan_right")d9-=p0*x,V8=!0;else if(P==="tilt_up")Q6=M8.clamp(Q6+z8*x,-1.25,1.25),V8=!0;else if(P==="tilt_down")Q6=M8.clamp(Q6-z8*x,-1.25,1.25),V8=!0;else if(P==="zoom_in")R.fov=M8.clamp(R.fov-Y9*x,YQ,NQ),R.updateProjectionMatrix(),D7(),V8=!0;else if(P==="zoom_out")R.fov=M8.clamp(R.fov+Y9*x,YQ,NQ),R.updateProjectionMatrix(),D7(),V8=!0;if(V8)WQ(),$$(),mJ(),O9(2)}function fK(){if(d8){try{d8.src="about:blank"}catch{}d8=null}if(F9)N.remove(F9),F9=null}let U$=new f,Z$=new q6,q5=new f,Y5=new f;function mJ(){if(!F9)return;let P=Z8?.ledMeta;if(!B9||!a9||!P?.displayMesh){F9.visible=!1;return}let x=!0;for(let u=P.displayMesh;u;u=u.parent)if(!u.visible){x=!1;break}if(!x){F9.visible=!1;return}P.displayMesh.updateWorldMatrix(!0,!1),P.displayMesh.getWorldPosition(U$),P.displayMesh.getWorldQuaternion(Z$),q5.set(0,0,1).applyQuaternion(Z$),Y5.subVectors(R.position,U$),F9.visible=Y5.dot(q5)>0.05}function uY(){let P=Z8?.ledMeta;if(!q||!P||!B9||!a9){fK();return}let x=JJ>0?`&start=${JJ}`:"",u=`https://www.youtube.com/embed/${a9}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${a9}&enablejsapi=1${x}`;if(F9&&d8&&d8.dataset.embedUrl===u){mJ();return}fK();let $0=document.createElement("div");$0.style.width="960px",$0.style.height="540px",$0.style.background="#05070a",$0.style.overflow="hidden",$0.style.pointerEvents="none";let p0=document.createElement("iframe");p0.style.width="960px",p0.style.height="540px",p0.style.border="0",p0.style.display="block",p0.style.pointerEvents="none",p0.dataset.embedUrl=u,p0.src=u,p0.setAttribute("title","LED Screen YouTube Video"),p0.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),p0.setAttribute("allow","accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"),p0.setAttribute("allowfullscreen",""),$0.appendChild(p0);let z8=new oZ($0);if(P.displayMesh)P.displayMesh.updateWorldMatrix(!0,!1),P.displayMesh.getWorldPosition(U$),P.displayMesh.getWorldQuaternion(Z$),z8.position.copy(U$).multiplyScalar(t6),z8.quaternion.copy(Z$);else z8.position.set((P.screenX+0.058)*t6,P.screenCenterY*t6,0),z8.rotation.y=Math.PI/2;let Y9=P.screenW*t6/960,V8=P.screenH*t6/540;z8.scale.set(Y9,V8,1),N.add(z8),F9=z8,d8=p0,c0=!0,q8=!0,q$(),mJ()}function N5(P){if(!d8||!d8.contentWindow)return;try{d8.contentWindow.postMessage(JSON.stringify({event:"command",func:P,args:[]}),"*")}catch{}}function q$(){if(a0)a0.textContent=c0?"Пауза":"Пуск",a0.classList.toggle("active",!c0);if(W8)W8.textContent=q8?"Звук: Выкл":"Звук: Вкл",W8.classList.toggle("active",!q8)}function mY(){if(w0.forEach((P)=>{let x=P.getAttribute("data-screen-power")==="on";P.classList.toggle("active",x===B9)}),l0)l0.classList.toggle("is-hidden",!B9);if(U8)U8.classList.toggle("is-hidden",!(B9&&a9));q$()}function EQ(){if(l.forEach((P)=>{P.classList.toggle("active",P.getAttribute("data-time-of-day")===U9)}),s)s.classList.toggle("active",_9),s.setAttribute("aria-pressed",String(_9)),s.textContent=_9?"Ролеты: опущены":"Ролеты: подняты"}function X5(P){r.forEach((x)=>{let u=x.getAttribute("data-dmx-tab")===P;x.classList.toggle("active",u),x.setAttribute("aria-selected",String(u))}),F0.forEach((x)=>{x.classList.toggle("is-hidden",x.getAttribute("data-dmx-pane")!==P)})}function dY(){if(!k0)return;let P=Boolean(k0.hasDmxConsole),x=Boolean(k0.hasChamberConsole);if(Q0)Q0.classList.toggle("is-hidden",!P);if(_0)_0.classList.toggle("is-hidden",!x);if(x){lY();return}if(!P)return;if(K0)K0.innerHTML="",(k0.frontPresets||[]).forEach((u)=>{let $0=document.createElement("button");$0.type="button",$0.className="chip",$0.setAttribute("data-front-preset",u.id),$0.textContent=u.label,$0.addEventListener("click",()=>E5(u.id)),K0.appendChild($0)});if(N0)N0.innerHTML="",(k0.backPresets||[]).forEach((u)=>{let $0=document.createElement("button");$0.type="button",$0.className="chip",$0.setAttribute("data-back-preset",u.id),$0.textContent=u.label,$0.addEventListener("click",()=>V5(u.id)),N0.appendChild($0)});if(C0)C0.innerHTML="",(k0.backChases||[]).forEach((u)=>{let $0=document.createElement("button");$0.type="button",$0.className="chip chip-anim",$0.setAttribute("data-back-chase",u.id),$0.textContent=u.label,$0.addEventListener("click",()=>O5(u.id)),C0.appendChild($0)});if(M0)M0.innerHTML="",["all",0,1,2,3].forEach((u)=>{let $0=document.createElement("button");$0.type="button",$0.className="fixture-chip",$0.setAttribute("data-front-target",String(u)),$0.textContent=u==="all"?"Все":String(u+1),$0.addEventListener("click",()=>{v0.frontTarget=u,M6()}),M0.appendChild($0)});if(V0)V0.innerHTML="",["all",0,1,2,3,4,5].forEach((u)=>{let $0=document.createElement("button");$0.type="button",$0.className="fixture-chip",$0.setAttribute("data-back-target",String(u)),$0.textContent=u==="all"?"Все":String(u+1),$0.addEventListener("click",()=>{v0.backTarget=u,M6()}),V0.appendChild($0)});if(z0)z0.innerHTML="",q9=null,V9=null,[{id:"all",label:"Все"},{id:"aud",label:"Зал",dotId:"dot-house-aud"},{id:"stage",label:"Сцена",dotId:"dot-house-stage"}].forEach((u)=>{let $0=document.createElement("button");if($0.type="button",$0.className=u.dotId?"fixture-chip fixture-chip-dot":"fixture-chip",$0.setAttribute("data-house-target",u.id),u.dotId){let p0=document.createElement("span");p0.className="tab-dot",p0.id=u.dotId,p0.setAttribute("aria-hidden","true"),$0.appendChild(p0);let z8=document.createElement("span");if(z8.textContent=u.label,$0.appendChild(z8),u.id==="aud")q9=p0;if(u.id==="stage")V9=p0}else $0.textContent=u.label;$0.addEventListener("click",()=>{v0.houseTarget=u.id,M6()}),z0.appendChild($0)});if(U0)U0.innerHTML="",(k0.houseColorPresets||[]).forEach((u)=>{let $0=document.createElement("button");$0.type="button",$0.className="swatch-btn",$0.setAttribute("data-house-color",u.id),$0.innerHTML=`<span class="swatch-dot" style="background:${SY(u.r,u.g,u.b)}"></span><span>${u.label}</span>`,$0.addEventListener("click",()=>{Y$({r:u.r,g:u.g,b:u.b})}),U0.appendChild($0)});M6()}function M6(){if(!k0?.hasDmxConsole)return;let P=v0.frontPars.some((w8)=>w8>0.002),x=Boolean(v0.activeChase)||v0.backLeds.some((w8)=>(w8.dimmer??0)>0.002&&(w8.r??0)+(w8.g??0)+(w8.b??0)+(w8.w??0)>0.002),u=v0.house.aud,$0=v0.house.stage,p0=(u.dimmer??0)>0.002&&(u.r??0)+(u.g??0)+(u.b??0)>0.003,z8=($0.dimmer??0)>0.002&&($0.r??0)+($0.g??0)+($0.b??0)>0.003,Y9=p0||z8;if(O0)O0.classList.toggle("is-on",P);if(R0)R0.classList.toggle("is-on",x);if(P0)P0.classList.toggle("is-on",Y9);if(q9)q9.classList.toggle("is-on",p0);if(V9)V9.classList.toggle("is-on",z8);K0?.querySelectorAll("[data-front-preset]").forEach((w8)=>{w8.classList.toggle("active",w8.getAttribute("data-front-preset")===v0.frontPreset)}),N0?.querySelectorAll("[data-back-preset]").forEach((w8)=>{w8.classList.toggle("active",!v0.activeChase&&w8.getAttribute("data-back-preset")===v0.backPreset)}),C0?.querySelectorAll("[data-back-chase]").forEach((w8)=>{w8.classList.toggle("active",w8.getAttribute("data-back-chase")===v0.activeChase)}),M0?.querySelectorAll("[data-front-target]").forEach((w8)=>{w8.classList.toggle("active",w8.getAttribute("data-front-target")===String(v0.frontTarget))});let V8=v0.frontTarget==="all"?Math.round(v0.frontPars.reduce((w8,BJ)=>w8+BJ,0)/Math.max(1,v0.frontPars.length)*100):Math.round((v0.frontPars[v0.frontTarget]??0)*100);if(y0)y0.value=String(V8);if(g)g.textContent=`${V8}%`;V0?.querySelectorAll("[data-back-target]").forEach((w8)=>{w8.classList.toggle("active",w8.getAttribute("data-back-target")===String(v0.backTarget))});let i8=v0.backTarget==="all"?0:v0.backTarget,y8=v0.backLeds[i8]||{dimmer:0,r:0,g:0,b:0,w:1},L6=Math.round((y8.dimmer??0)*100),N9=Math.round((y8.r??0)*255),KJ=Math.round((y8.g??0)*255),_7=Math.round((y8.b??0)*255),UJ=Math.round((y8.w??0)*255);if(b)b.value=String(L6);if(S)S.textContent=`${L6}%`;if(L)L.value=String(N9);if(m)m.textContent=String(N9);if(c)c.value=String(KJ);if(e)e.textContent=String(KJ);if(a)a.value=String(_7);if(E0)E0.textContent=String(_7);if(G0)G0.value=String(UJ);if(Y0)Y0.textContent=String(UJ);let kJ=v0.houseTarget||"all";z0?.querySelectorAll("[data-house-target]").forEach((w8)=>{w8.classList.toggle("active",w8.getAttribute("data-house-target")===kJ)});let lJ=kJ==="all"?[u,$0]:[v0.house[kJ]||u],F$=kJ==="all"?((u.dimmer??0)+($0.dimmer??0))/2:lJ[0].dimmer??0,L7=kJ==="all"?p0||!z8?u:$0:lJ[0],DQ=Math.round(F$*100),V$=Math.round((L7.r??1)*255),IJ=Math.round((L7.g??0.945)*255),RQ=Math.round((L7.b??0.863)*255);if(A)A.value=String(DQ);if(o)o.textContent=`${DQ}%`;if(W0)W0.value=String(V$);if(X0)X0.textContent=String(V$);if(g0)g0.value=String(IJ);if(T0)T0.textContent=String(IJ);if(j0)j0.value=String(RQ);if(Q8)Q8.textContent=String(RQ);j.forEach((w8)=>{let BJ=parseFloat(w8.getAttribute("data-house-dim")||"0"),ZJ=lJ.every((k7)=>Math.abs((k7.dimmer??0)-BJ)<0.02);w8.classList.toggle("active",ZJ)}),U0?.querySelectorAll("[data-house-color]").forEach((w8)=>{let BJ=w8.getAttribute("data-house-color"),ZJ=(k0.houseColorPresets||[]).find((B8)=>B8.id===BJ),k7=ZJ&&lJ.every((B8)=>Math.abs(ZJ.r-B8.r)<0.015&&Math.abs(ZJ.g-B8.g)<0.015&&Math.abs(ZJ.b-B8.b)<0.015);w8.classList.toggle("active",Boolean(k7))})}function W5(P){S0.forEach((x)=>{let u=x.getAttribute("data-chamber-tab")===P;x.classList.toggle("active",u),x.setAttribute("aria-selected",String(u))}),K8.forEach((x)=>{x.classList.toggle("is-hidden",x.getAttribute("data-chamber-pane")!==P)})}function lY(){if(!k0?.hasChamberConsole)return;if(H0)H0.innerHTML="",Z9=null,t9=null,[{id:"all",label:"Все"},{id:"stage",label:"Сцена",dotId:"dot-ch-soft-stage"},{id:"wall",label:"Стена",dotId:"dot-ch-soft-wall"}].forEach((P)=>{let x=document.createElement("button");if(x.type="button",x.className=P.dotId?"fixture-chip fixture-chip-dot":"fixture-chip",x.setAttribute("data-ch-softbox-target",P.id),P.dotId){let u=document.createElement("span");u.className="tab-dot",u.id=P.dotId,u.setAttribute("aria-hidden","true"),x.appendChild(u);let $0=document.createElement("span");if($0.textContent=P.label,x.appendChild($0),P.id==="stage")Z9=u;if(P.id==="wall")t9=u}else x.textContent=P.label;x.addEventListener("click",()=>{h0.softboxTarget=P.id,_6()}),H0.appendChild(x)});if(e8)e8.innerHTML="",(k0.crossColorPresets||[]).forEach((P)=>{let x=document.createElement("button");x.type="button",x.className="swatch-btn",x.setAttribute("data-ch-cross-color",P.id),x.innerHTML=`<span class="swatch-dot" style="background:${SY(P.r,P.g,P.b)}"></span><span>${P.label}</span>`,x.addEventListener("click",()=>{FQ({r:P.r,g:P.g,b:P.b})}),e8.appendChild(x)});if(g8)g8.innerHTML="",(k0.ledPresets||[]).forEach((P)=>{let x=document.createElement("button");x.type="button",x.className="chip",x.setAttribute("data-ch-led-preset",P.id),x.textContent=P.label,x.addEventListener("click",()=>bK(P.id)),g8.appendChild(x)});if(j8)j8.innerHTML="",(k0.ledChases||[]).forEach((P)=>{let x=document.createElement("button");x.type="button",x.className="chip chip-anim",x.setAttribute("data-ch-led-chase",P.id),x.textContent=P.label,x.addEventListener("click",()=>xK(P.id)),j8.appendChild(x)});if(s8)s8.innerHTML="",[{tgt:"all",label:"Все"},{tgt:0,label:"ВЛ"},{tgt:1,label:"ВП"},{tgt:2,label:"НЛ"},{tgt:3,label:"НП"}].forEach(({tgt:P,label:x})=>{let u=document.createElement("button");u.type="button",u.className="fixture-chip",u.setAttribute("data-ch-led-target",String(P)),u.textContent=x,u.addEventListener("click",()=>{h0.ledTarget=P,_6()}),s8.appendChild(u)});_6()}function _6(){if(!k0?.hasChamberConsole)return;let P=h0.house?.dimmer??1,x=P>0.002,u=h0.softboxes.stage,$0=h0.softboxes.wall,p0=(u.dimmer??0)>0.002,z8=($0.dimmer??0)>0.002,Y9=p0||z8,V8=h0.cross,i8=(V8.dimmer??0)>0.002&&(V8.r??0)+(V8.g??0)+(V8.b??0)>0.003,y8=Boolean(h0.activeChase)||h0.leds.some((B8)=>(B8.dimmer??0)>0.002&&(B8.r??0)+(B8.g??0)+(B8.b??0)+(B8.w??0)>0.002);if(J8)J8.classList.toggle("is-on",x);if(B0)B0.classList.toggle("is-on",Y9);if(Z9)Z9.classList.toggle("is-on",p0);if(t9)t9.classList.toggle("is-on",z8);if(n0)n0.classList.toggle("is-on",i8);if(o0)o0.classList.toggle("is-on",y8);let L6=Math.round(P*100);if(i)i.value=String(L6);if(L0)L0.textContent=`${L6}%`;s0.forEach((B8)=>{let qJ=parseFloat(B8.getAttribute("data-ch-house-dim")||"0");B8.classList.toggle("active",Math.abs(P-qJ)<0.02)});let N9=h0.softboxTarget||"all";H0?.querySelectorAll("[data-ch-softbox-target]").forEach((B8)=>{B8.classList.toggle("active",B8.getAttribute("data-ch-softbox-target")===N9)});let KJ=N9==="all"?[u,$0]:[h0.softboxes[N9]||u],_7=N9==="all"?((u.dimmer??0)+($0.dimmer??0))/2:KJ[0].dimmer??0,UJ=N9==="all"?Math.round(((u.cct??4500)+($0.cct??4500))/200)*100:Math.round(KJ[0].cct??4500),kJ=Math.round(_7*100);if(f0)f0.value=String(kJ);if(b0)b0.textContent=`${kJ}%`;if(H8)H8.value=String(UJ);if(T8)T8.textContent=`${UJ}K`;D0.forEach((B8)=>{let qJ=parseFloat(B8.getAttribute("data-ch-softbox-dim")||"0");B8.classList.toggle("active",KJ.every((PJ)=>Math.abs((PJ.dimmer??0)-qJ)<0.02))}),t0.forEach((B8)=>{let qJ=parseFloat(B8.getAttribute("data-ch-softbox-cct")||"4500");B8.classList.toggle("active",KJ.every((PJ)=>Math.abs((PJ.cct??4500)-qJ)<60))});let lJ=Math.round((V8.dimmer??0)*100),F$=Math.round((V8.r??1)*255),L7=Math.round((V8.g??0.945)*255),DQ=Math.round((V8.b??0.863)*255);if(x8)x8.value=String(lJ);if(E9)E9.textContent=`${lJ}%`;if(X8)X8.value=String(F$);if(u8)u8.textContent=String(F$);if($9)$9.value=String(L7);if(n8)n8.textContent=String(L7);if(E8)E8.value=String(DQ);if(C8)C8.textContent=String(DQ);Y8.forEach((B8)=>{let qJ=parseFloat(B8.getAttribute("data-ch-cross-dim")||"0");B8.classList.toggle("active",Math.abs((V8.dimmer??0)-qJ)<0.02)}),e8?.querySelectorAll("[data-ch-cross-color]").forEach((B8)=>{let qJ=B8.getAttribute("data-ch-cross-color"),PJ=(k0.crossColorPresets||[]).find(($N)=>$N.id===qJ),QN=PJ&&Math.abs(PJ.r-V8.r)<0.015&&Math.abs(PJ.g-V8.g)<0.015&&Math.abs(PJ.b-V8.b)<0.015;B8.classList.toggle("active",Boolean(QN))}),g8?.querySelectorAll("[data-ch-led-preset]").forEach((B8)=>{B8.classList.toggle("active",!h0.activeChase&&B8.getAttribute("data-ch-led-preset")===h0.ledPreset)}),j8?.querySelectorAll("[data-ch-led-chase]").forEach((B8)=>{B8.classList.toggle("active",B8.getAttribute("data-ch-led-chase")===h0.activeChase)}),s8?.querySelectorAll("[data-ch-led-target]").forEach((B8)=>{B8.classList.toggle("active",B8.getAttribute("data-ch-led-target")===String(h0.ledTarget))});let V$=h0.ledTarget==="all"?0:h0.ledTarget,IJ=h0.leds[V$]||{dimmer:0,r:0,g:0,b:0,w:1},RQ=Math.round((IJ.dimmer??0)*100),w8=Math.round((IJ.r??0)*255),BJ=Math.round((IJ.g??0)*255),ZJ=Math.round((IJ.b??0)*255),k7=Math.round((IJ.w??0)*255);if(f9)f9.value=String(RQ);if(r9)r9.textContent=`${RQ}%`;if(z9)z9.value=String(w8);if(zJ)zJ.textContent=String(w8);if(h6)h6.value=String(BJ);if(e6)e6.textContent=String(BJ);if(v)v.value=String(ZJ);if(t)t.textContent=String(ZJ);if(q0)q0.value=String(k7);if(Z0)Z0.textContent=String(k7);D8?.syncLighting()}function J9({rebuildShadows:P=!0}={}){if(!k0||!Z8)return;let x=Boolean(B9&&a9&&k0.hasLedScreen),u=k0.hasDmxConsole?Z8.applyState({timeOfDay:U9,blindsClosed:_9,screenEnabled:Boolean(B9&&k0.hasLedScreen),screenHasVideo:x,dmxState:v0}):k0.hasChamberConsole?Z8.applyState({chamberState:h0,screenEnabled:Boolean(B9&&k0.hasLedScreen),screenHasVideo:x,freeshowActive:Boolean(w6&&!x)}):Z8.applyState({stageDimmer:R6.stageDimmer,houseDimmer:R6.houseDimmer});if(u){if(K.toneMappingExposure=u.exposure,U.environmentIntensity=u.envIntensity,k0.hasHdri)G=u.hdriKey||"day",D=u.hdriRotationY??0,O=u.backgroundIntensity??1;H()}if(v0.activeChase&&Z8.applyChase&&k0.hasDmxConsole){let $0=v0.chaseFrozen?v0.chaseFrozenSec:(performance.now()-v0.chaseStartTime)/1000;Z8.applyChase(v0.activeChase,$0)}else if(h0.activeChase&&Z8.applyChase&&k0.hasChamberConsole){let $0=h0.chaseFrozen?h0.chaseFrozenSec:(performance.now()-h0.chaseStartTime)/1000;Z8.applyChase(h0.activeChase,$0)}if(uY(),mY(),P)K.shadowMap.needsUpdate=!0;O9(3)}function E5(P){let x=(k0?.frontPresets||[]).find((u)=>u.id===P);if(!x)return;v0.frontPreset=x.id,v0.frontPars=[...x.values],M6(),J9({rebuildShadows:!1})}function F5(P,x){let u=M8.clamp(x,0,1);if(v0.frontPreset=null,P==="all")v0.frontPars=[u,u,u,u];else{let $0=Math.max(0,Math.min(3,Number(P)));v0.frontPars[$0]=u}M6(),J9({rebuildShadows:!1})}function V5(P){let x=(k0?.backPresets||[]).find((u)=>u.id===P);if(!x)return;v0.backPreset=x.id,v0.activeChase=null,v0.chaseFrozen=!1,v0.backLeds=x.leds.map((u)=>({...u})),M6(),J9({rebuildShadows:!1})}function O5(P,x=!1,u=null){if(!P){v0.activeChase=null,v0.chaseFrozen=!1,M6(),J9({rebuildShadows:!1});return}if(v0.activeChase===P&&!x&&u===null){v0.activeChase=null,v0.chaseFrozen=!1,M6(),J9({rebuildShadows:!1});return}v0.backPreset=null,v0.activeChase=P,v0.chaseFrozen=Boolean(x),v0.chaseFrozenSec=u!==null?u:0,v0.chaseStartTime=u!==null?performance.now()-u*1000:performance.now(),M6(),J9({rebuildShadows:!1})}function G5(P,x){v0.backPreset=null,v0.activeChase=null,v0.chaseFrozen=!1;let u=($0)=>{if(x.dimmer!==void 0)$0.dimmer=M8.clamp(x.dimmer,0,1);if(x.r!==void 0)$0.r=M8.clamp(x.r,0,1);if(x.g!==void 0)$0.g=M8.clamp(x.g,0,1);if(x.b!==void 0)$0.b=M8.clamp(x.b,0,1);if(x.w!==void 0)$0.w=M8.clamp(x.w,0,1)};if(P==="all")v0.backLeds.forEach(u);else{let $0=Math.max(0,Math.min(5,Number(P)));u(v0.backLeds[$0])}M6(),J9({rebuildShadows:!1})}function Y$(P,x=null){let u=x||v0.houseTarget||"all",$0=(p0)=>{if(P.dimmer!==void 0)p0.dimmer=M8.clamp(P.dimmer,0,1);if(P.r!==void 0)p0.r=M8.clamp(P.r,0,1);if(P.g!==void 0)p0.g=M8.clamp(P.g,0,1);if(P.b!==void 0)p0.b=M8.clamp(P.b,0,1)};if(u==="all")$0(v0.house.aud),$0(v0.house.stage);else if(u==="aud"||u==="stage")$0(v0.house[u]);M6(),J9({rebuildShadows:!1})}function N$(P){if(P.dimmer!==void 0)h0.house.dimmer=M8.clamp(P.dimmer,0,1);_6(),J9({rebuildShadows:!1})}function M7(P,x=null){let u=x||h0.softboxTarget||"all",$0=(p0)=>{if(P.dimmer!==void 0)p0.dimmer=M8.clamp(P.dimmer,0,1);if(P.cct!==void 0)p0.cct=M8.clamp(P.cct,2700,6500)};if(u==="all")$0(h0.softboxes.stage),$0(h0.softboxes.wall);else if(u==="stage"||u==="wall")$0(h0.softboxes[u]);_6(),J9({rebuildShadows:!1})}function FQ(P){if(P.dimmer!==void 0)h0.cross.dimmer=M8.clamp(P.dimmer,0,1);if(P.r!==void 0)h0.cross.r=M8.clamp(P.r,0,1);if(P.g!==void 0)h0.cross.g=M8.clamp(P.g,0,1);if(P.b!==void 0)h0.cross.b=M8.clamp(P.b,0,1);_6(),J9({rebuildShadows:!1})}function bK(P){let x=(k0?.ledPresets||[]).find((u)=>u.id===P);if(!x)return;h0.ledPreset=x.id,h0.activeChase=null,h0.chaseFrozen=!1,h0.leds=x.leds.map((u)=>({...u})),_6(),J9({rebuildShadows:!1})}function xK(P,x=!1,u=null){if(!P){h0.activeChase=null,h0.chaseFrozen=!1,_6(),J9({rebuildShadows:!1});return}if(h0.activeChase===P&&!x&&u===null){h0.activeChase=null,h0.chaseFrozen=!1,_6(),J9({rebuildShadows:!1});return}h0.ledPreset=null,h0.activeChase=P,h0.chaseFrozen=Boolean(x),h0.chaseFrozenSec=u!==null?u:0,h0.chaseStartTime=u!==null?performance.now()-u*1000:performance.now(),_6(),J9({rebuildShadows:!1})}function gK(P,x){h0.ledPreset=null,h0.activeChase=null,h0.chaseFrozen=!1;let u=($0)=>{if(x.dimmer!==void 0)$0.dimmer=M8.clamp(x.dimmer,0,1);if(x.r!==void 0)$0.r=M8.clamp(x.r,0,1);if(x.g!==void 0)$0.g=M8.clamp(x.g,0,1);if(x.b!==void 0)$0.b=M8.clamp(x.b,0,1);if(x.w!==void 0)$0.w=M8.clamp(x.w,0,1)};if(P==="all")h0.leds.forEach(u);else{let $0=Math.max(0,Math.min(3,Number(P)));u(h0.leds[$0])}_6(),J9({rebuildShadows:!1})}function cY(P){if(P.stageDimmer!==void 0){let x=M8.clamp(P.stageDimmer,0,1);R6.stageDimmer=x,h0.softboxes.stage.dimmer=x,h0.softboxes.wall.dimmer=x}if(P.houseDimmer!==void 0){let x=M8.clamp(P.houseDimmer,0,1);R6.houseDimmer=x,h0.house.dimmer=x}if(k0?.hasChamberConsole)_6();J9({rebuildShadows:!1})}function X$(){if(!h)return;if(h.querySelectorAll("[data-camera]").forEach((P)=>{let x=!$8.active&&P.getAttribute("data-camera")===r8;P.classList.toggle("active",x)}),X9)X9.classList.toggle("active",$8.active),X9.setAttribute("aria-pressed",String($8.active))}function H5(){if(!D9||!m9||!e9||!J6)return;let P=D9.offsetWidth>0?D9.offsetWidth+2:124,x=D9.offsetHeight>0?D9.offsetHeight+2:30,u=Math.max(4,P-2.5),$0=Math.max(4,x-2.5);m9.setAttribute("viewBox",`0 0 ${P} ${x}`),[e9,J6].forEach((p0)=>{p0.setAttribute("x","1.25"),p0.setAttribute("y","1.25"),p0.setAttribute("width",String(u)),p0.setAttribute("height",String($0)),p0.setAttribute("rx","8.5"),p0.setAttribute("ry","8.5")})}function VQ(){if(D9)D9.classList.remove("is-anim-live"),delete D9.dataset.animProgress,D9.removeAttribute("title");if(m9)m9.remove();x9=null,D9=null,m9=null,e9=null,J6=null,g9=0}function nY(P,x,u=""){let $0=Math.max(0,Math.min(1,Number.isFinite(x)?x:0));if(!P||!h){VQ();return}if(P!==x9){VQ();let p0=h.querySelector(`[data-camera="${P}"]`);if(!p0)return;let z8="http://www.w3.org/2000/svg",Y9=document.createElementNS(z8,"svg");Y9.setAttribute("class","chip-progress-ring"),Y9.setAttribute("aria-hidden","true");let V8=`anim-grad-${++QJ}`,i8=document.createElementNS(z8,"defs"),y8=document.createElementNS(z8,"linearGradient");y8.setAttribute("id",V8),y8.setAttribute("x1","0%"),y8.setAttribute("y1","0%"),y8.setAttribute("x2","100%"),y8.setAttribute("y2","100%"),[["0%","#ff4d42"],["55%","#ff9944"],["100%","#ffd166"]].forEach(([KJ,_7])=>{let UJ=document.createElementNS(z8,"stop");UJ.setAttribute("offset",KJ),UJ.setAttribute("stop-color",_7),y8.appendChild(UJ)}),i8.appendChild(y8),Y9.appendChild(i8);let L6=document.createElementNS(z8,"rect");L6.setAttribute("class","chip-progress-track"),Y9.appendChild(L6);let N9=document.createElementNS(z8,"rect");if(N9.setAttribute("class","chip-progress-bar"),N9.setAttribute("pathLength","100"),N9.setAttribute("stroke-dasharray","100"),N9.setAttribute("stroke",`url(#${V8})`),Y9.appendChild(N9),p0.classList.add("is-anim-live"),u)p0.setAttribute("title",u);p0.appendChild(Y9),x9=P,D9=p0,m9=Y9,e9=L6,J6=N9,H5()}if(g9=$0,J6&&D9)J6.style.strokeDashoffset=(100-$0*100).toFixed(2),D9.dataset.animProgress=$0.toFixed(3)}function LJ({clearVeil:P=!0}={}){if(!$8.active)return;if($8.active=!1,$8.frozen=!1,$8.fadeStartTime=-1,P)yK(0);VQ(),X$(),R7()}function hK(P){let x=k0?.animationShots;if(!x||x.length===0){LJ();return}let u=x[$8.shotIndex%x.length],$0=Math.max(1000,(u.duration||6)*1000),p0=P-$8.shotStartTime;if(p0>=$0)$8.shotIndex=($8.shotIndex+1)%x.length,$8.shotStartTime=P,$8.fadeStartTime=P,u=x[$8.shotIndex],p0=0;let z8=Math.max(1000,(u.duration||6)*1000),Y9=Math.min(1,Math.max(0,p0/z8)),V8=u.type==="static"?0:JG(Y9);if(nY(u.cameraKey,Y9,u.label),p6.set(u.fromPos[0],u.fromPos[1],u.fromPos[2]),Q$.set(u.toPos[0],u.toPos[1],u.toPos[2]),R.position.lerpVectors(p6,Q$,V8),u.arcOffset){let N9=Math.sin(Math.PI*Y9);R.position.x+=u.arcOffset[0]*N9,R.position.y+=u.arcOffset[1]*N9,R.position.z+=u.arcOffset[2]*N9}p6.set(u.fromTarget[0],u.fromTarget[1],u.fromTarget[2]),Q$.set(u.toTarget[0],u.toTarget[1],u.toTarget[2]),_.target.lerpVectors(p6,Q$,V8);let i8=u.fromFov+(u.toFov-u.fromFov)*V8;if(Math.abs(i8-R.fov)>0.0001)R.fov=i8,R.updateProjectionMatrix();let y8=0;if($8.fadeStartTime>=0){let N9=(P-$8.fadeStartTime)/rO;if(N9<1)y8=Math.max(y8,(1-jY(Math.max(0,N9)))*0.85);else $8.fadeStartTime=-1}let L6=z8-p0;if(L6<180){let N9=1-Math.max(0,L6)/180;y8=Math.max(y8,N9*0.85)}yK(y8)}function D5(P=0,x=null,u=!1){let $0=k0?.animationShots;if(!$0||$0.length===0)return;p8=null,$6=null,l9=!1,$8.active=!0,$8.frozen=Boolean(u),$8.shotIndex=(P%$0.length+$0.length)%$0.length;let p0=performance.now();if(x!==null&&Number.isFinite(x)){let z8=$0[$8.shotIndex],Y9=Math.min(0.95,Math.max(0,x));$8.shotStartTime=p0-Y9*z8.duration*1000,$8.fadeStartTime=-1,hK(p0),yK(0)}else $8.shotStartTime=p0,$8.fadeStartTime=p0,hK(p0);X$(),R7(),O9(4)}function pK(P){if(!k0)return;let x=k0.cameraPresets[P]?P:k0.defaultPreset,u=k0.cameraPresets[x];if(!u)return;if(p8=null,$6=null,l9=!1,r8=x,a8=u.orbit?"orbit":"camera",R.position.copy(u.pos),_.target.copy(u.target),R.fov=u.fov??33,R.updateProjectionMatrix(),a8==="camera")Z5(R.position,u.target),WQ();else _.update();$$(),mJ(),X$(),R7(),O9(3)}function OQ(P){if(!k0)return;let x=k0.cameraPresets[P];if(!x)return;LJ(),$6=null,l9=!1,r8=P,a8=x.orbit?"orbit":"camera",X$(),R7(),p8={startTime:performance.now(),duration:750,fromPos:R.position.clone(),toPos:x.pos.clone(),fromTarget:_.target.clone(),toTarget:x.target.clone(),fromFov:R.fov,toFov:x.fov??33},O9(4)}function sY(){if(k)k.textContent=`Залы · ${hJ.length}`;if(C)C.textContent=String(hJ.length);if(!y)return;y.innerHTML="";for(let P of hJ){let x=document.createElement("button");x.type="button",x.className="hall-option",x.setAttribute("role","menuitemradio"),x.setAttribute("data-hall-id",P.id),x.innerHTML=`
        <span class="hall-option-icon">${tO(P.iconType)}</span>
        <span class="hall-option-body">
          <span class="hall-option-title-row">
            <span class="hall-option-badge">${P.badge}</span>
            <span class="hall-option-name">${P.name}</span>
          </span>
          <span class="hall-option-meta">${P.meta}</span>
        </span>
        <span class="hall-option-check" aria-hidden="true">✓</span>
      `,x.addEventListener("click",()=>{if(K$(!1),!k0||k0.id!==P.id)uK(P.id,{updateUrl:!0})}),y.appendChild(x)}}function iY(P){if(!h||!k0)return;if(VQ(),h.innerHTML="",X9=null,Object.entries(k0.cameraPresets).forEach(([x,u])=>{let $0=document.createElement("button");$0.type="button";let p0=u.isBooth?"chip chip-booth":"chip";$0.className=!$8.active&&x===P?`${p0} active`:p0,$0.setAttribute("data-camera",x),$0.textContent=u.label,$0.addEventListener("click",()=>{OQ(x)}),h.appendChild($0)}),k0.animationShots?.length){let x=document.createElement("button");x.type="button",x.id="btn-animation",x.className=$8.active?"chip chip-anim chip-full active":"chip chip-anim chip-full",x.setAttribute("aria-pressed",String($8.active)),x.textContent="Анимация",x.addEventListener("click",()=>{if($8.active)if(LJ(),a8==="camera")pK(r8);else O9(2);else D5(0)}),h.appendChild(x),X9=x}}function uK(P,{camKey:x=null,lightKey:u=null,envKey:$0=null,blindsKey:p0=null,updateUrl:z8=!1}={}){let Y9=PY(P);if(p8=null,$6=null,l9=!1,LJ(),VQ(),fK(),D8?.resetForHallSwitch(),XQ(),w6=!1,Z8)Z8.dispose(),Z8=null;if(k0=Y9,Z8=k0.build(U),U.add(Z8.root),_.minDistance=k0.controls?.minDistance??0.8,_.maxDistance=k0.controls?.maxDistance??32,T)T.textContent=k0.name;if(B)B.textContent=k0.subtitle;if(document.title=`${k0.name} — 3D-макет`,y)y.querySelectorAll("[data-hall-id]").forEach((i8)=>{let y8=i8.getAttribute("data-hall-id")===k0.id;i8.classList.toggle("active",y8),i8.setAttribute("aria-checked",String(y8))});if(d)d.classList.toggle("is-hidden",!k0.hasWindows);if(J0)J0.classList.toggle("is-hidden",!k0.hasLedScreen);if(I0)I0.textContent=k0.screenLabel||"LED-экран";if(B9=!1,w6=!1,a9=null,JJ=0,c0=!0,q8=!0,r0)r0.value="";if($J(""),v0=yY(k0),h0=fY(k0),R6=vY(),u==="house")v0.house.aud.dimmer=1,v0.house.stage.dimmer=1,h0.house.dimmer=1,R6={stageDimmer:0,houseDimmer:1};else if(u==="stage"){let i8=(k0.backPresets||[]).find((y8)=>y8.id==="white")||k0.backPresets?.[0];if(v0.frontPars=[0.85,0.85,0.85,0.85],v0.frontPreset=null,v0.backPreset=i8?.id||"white",i8)v0.backLeds=i8.leds.map((y8)=>({...y8}));v0.house.aud.dimmer=0,v0.house.stage.dimmer=0,h0.house.dimmer=0,h0.softboxes.stage.dimmer=1,h0.softboxes.wall.dimmer=1,h0.cross.dimmer=1,R6={stageDimmer:1,houseDimmer:0}}else if(u==="both"){let i8=(k0.backPresets||[]).find((y8)=>y8.id==="white")||k0.backPresets?.[0];if(v0.frontPars=[0.85,0.85,0.85,0.85],v0.frontPreset=null,v0.backPreset=i8?.id||"white",i8)v0.backLeds=i8.leds.map((y8)=>({...y8}));v0.house.aud.dimmer=0.85,v0.house.stage.dimmer=0.85,h0.house.dimmer=0.85,h0.softboxes.stage.dimmer=1,h0.softboxes.wall.dimmer=1,h0.cross.dimmer=1,R6={stageDimmer:1,houseDimmer:0.85}}if(dY(),k0.hasDmxConsole)X5(u==="stage"?"front":"house");else if(k0.hasChamberConsole)W5(u==="stage"?"softbox":"house");let V8=x&&k0.cameraPresets[x]?x:k0.defaultPreset;if(r8=V8,$0==="day_blackout")U9="day",_9=!0;else if($0==="night_blackout")U9="night",_9=!0;else if($0==="night")U9="night",_9=!1;else U9="day",_9=!1;if(p0!==null&&p0!==void 0){let i8=String(p0).toLowerCase();if(["1","true","closed","down"].includes(i8))_9=!0;else if(["0","false","open","up"].includes(i8))_9=!1}if(G=U9==="night"?"night":"day",k0.hasHdri)I("day"),I("night");if(iY(V8),EQ(),J9({rebuildShadows:!0}),pK(V8),z8){let i8=new URL(window.location.href);i8.searchParams.set("hall",k0.id),i8.searchParams.delete("cam"),window.history.replaceState({},"",i8.toString())}}window.__HALL_STATS__=()=>({hallId:k0?k0.id:null,calls:K.info.render.calls,triangles:K.info.render.triangles,geometries:K.info.memory.geometries,textures:K.info.memory.textures,programs:K.info.programs?K.info.programs.length:0,pixelRatio:K.getPixelRatio(),hasCss3dIframe:Boolean(d8),iframeSrc:d8?d8.src:null,iframeVisible:Boolean(F9?.visible)}),window.__LIST_HALLS__=()=>hJ.map((P)=>({id:P.id,name:P.name,shortName:P.shortName})),window.__SWITCH_HALL__=(P,x={})=>uK(P,{updateUrl:!1,...x}),window.__SELECT_PRESET__=(P,x=!0)=>{if(LJ(),x)pK(P);else OQ(P)},window.__SET_CAMERA__=(P,x,u=35)=>{LJ(),p8=null,a8="orbit",R.position.set(P[0],P[1],P[2]),_.target.set(x[0],x[1],x[2]),R.fov=u,R.updateProjectionMatrix(),_.update(),$$(),mJ(),R7(),O9(3)},window.__SET_ENV_MODE__=(P)=>{if(P==="day")U9="day";else if(P==="night")U9="night";else if(P==="day_open")U9="day",_9=!1;else if(P==="day_blackout")U9="day",_9=!0;else if(P==="night_blackout")U9="night",_9=!0;else return;EQ(),J9({rebuildShadows:!0})},window.__SET_BLINDS__=(P)=>{_9=Boolean(P),EQ(),J9({rebuildShadows:!0})},window.__GET_ENV_STATE__=()=>({timeOfDay:U9,blindsClosed:_9}),window.__SET_FRONT_PRESET__=(P)=>E5(P),window.__SET_FRONT_PAR__=(P,x)=>F5(P,x),window.__SET_BACK_PRESET__=(P)=>V5(P),window.__SET_BACK_CHASE__=(P,x=!1,u=0.8)=>O5(P,x,u),window.__SET_BACK_LED__=(P,x)=>G5(P,x),window.__SET_HOUSE_LIGHT__=(P,x=null)=>Y$(P,x),window.__SET_SIMPLE_LIGHT__=(P)=>cY(P),window.__SET_CHAMBER_HOUSE__=(P)=>N$(P),window.__SET_CHAMBER_SOFTBOX__=(P,x=null)=>M7(P,x),window.__SET_CHAMBER_CROSS__=(P)=>FQ(P),window.__SET_CHAMBER_LED_PRESET__=(P)=>bK(P),window.__SET_CHAMBER_LED_CHASE__=(P,x=!1,u=0.8)=>xK(P,x,u),window.__SET_CHAMBER_LED__=(P,x)=>gK(P,x),window.__GET_CHAMBER_STATE__=()=>JSON.parse(JSON.stringify(h0)),window.__GET_CUTAWAY_STATE__=()=>Z8?.getCutawayState?Z8.getCutawayState():null,window.__GET_DMX_STATE__=()=>k0?.hasDmxConsole?JSON.parse(JSON.stringify(v0)):k0?.hasChamberConsole?JSON.parse(JSON.stringify(h0)):{...R6},window.__SET_SCREEN__=(P,x="")=>{if(B9=Boolean(P),!B9)a9=null,JJ=0,$J("");else if(x){let u=wY(x);if(u){if(a9=u.videoId,JJ=u.startSeconds,r0)r0.value=x;$J(`Видео подключено: ${u.videoId}`,"ok")}else $J("Некорректная ссылка YouTube","error")}J9({rebuildShadows:!0})},window.__SET_ANIMATION__=(P,x=0,u=0.5,$0=!1)=>{if(!P){LJ(),O9(2);return}D5(x,u,$0)},window.__RIG_STEP__=(P,x=0.35)=>vK(P,x),window.__GET_RIG_STATE__=()=>({viewportMode:a8,preset:r8,pos:R.position.toArray(),target:_.target.toArray(),fov:R.fov,yaw:d9,pitch:Q6,maskVisible:m8?!m8.classList.contains("is-hidden"):!1,dockVisible:v8?!v8.classList.contains("is-hidden"):!1,hdriLoaded:Boolean(E[G]),hdriKey:G,backgroundSet:Boolean(U.background),animActive:$8.active,animCameraKey:x9,animProgress:g9}),window.__WAIT_HDRI__=()=>{if(!k0?.hasHdri)return Promise.resolve(!0);return I(G).then((P)=>Boolean(P))},window.__GET_CAM_POS__=()=>R.position.toArray(),D8=CY({getChamberState:()=>h0,setChamberHouse:N$,setChamberSoftbox:M7,setChamberCross:FQ,setChamberLedPreset:bK,setChamberLedChase:xK,setChamberLed:gK,onFreeshowOutput(P,x){if(P&&x&&Z8?.tvFreeshowCanvas)x(Z8.tvFreeshowCanvas),Z8.markFreeshowTvUpdated?.(),w6=!0,B9=!0,a9=null,$J("FreeShow: вывод на ТВ","ok");else if(w6=!1,!a9)$J("");J9({rebuildShadows:!1})},onJumpToCamera(P){if(k0?.cameraPresets?.[P])OQ(P)},onOpenChange(P){if(P)XQ();R7()}}),pY(),sY();let dJ=new URLSearchParams(window.location.search),oY=dJ.get("hall")||hJ[0].id,rY=dJ.get("cam"),aY=dJ.get("light")||QG(dJ.get("mood")),tY=dJ.get("env"),eY=dJ.get("blinds");if(uK(oY,{camKey:rY,lightKey:aY,envKey:tY,blindsKey:eY,updateUrl:!1}),dJ.get("clean")==="1")for(let P of["hud-header","control-panel","hud-footer"]){let x=document.getElementById(P);if(x)x.style.display="none"}if(z)z.addEventListener("click",(P)=>{P.stopPropagation();let x=M?.classList.contains("is-closed");K$(Boolean(x))});document.addEventListener("click",(P)=>{if(!p||!M||M.classList.contains("is-closed"))return;if(!p.contains(P.target))K$(!1)}),document.addEventListener("keydown",(P)=>{if(P.key==="Escape"){if(D8?.isOpen()){D8.close();return}K$(!1)}}),_.addEventListener("start",()=>{if(a8!=="orbit")return;p8=null,LJ(),G7=!0,O9(1)}),_.addEventListener("end",()=>{G7=!1,O9(1)}),_.addEventListener("change",()=>{if(a8==="orbit")O9(2)}),J.addEventListener("pointerdown",(P)=>{if(P.button===0&&!D8?.isOpen())F6={x:P.clientX,y:P.clientY,button:P.button};if(a8!=="camera"||$8.active||P.button!==0||D8?.isOpen())return;p8=null,l9=!0,MJ=P.clientX,z6=P.clientY;try{J.setPointerCapture(P.pointerId)}catch{}}),J.addEventListener("pointermove",(P)=>{if(a8==="camera"&&l9&&!$8.active){let x=P.clientX-MJ,u=P.clientY-z6;MJ=P.clientX,z6=P.clientY;let $0=R.fov/45*0.0032;d9+=x*$0,Q6=M8.clamp(Q6+u*$0,-1.25,1.25),WQ(),mJ(),O9(2);return}if(G7){XQ(),O9(1);return}if(!l9&&!$8.active&&!D8?.isOpen()){let x=U5(P.clientX,P.clientY);if(x){let u=O7.find(($0)=>$0.id===x);if(J.style.cursor="pointer",k8&&u)k8.textContent=`${u.title} — нажмите, чтобы открыть`,k8.style.left=`${P.clientX}px`,k8.style.top=`${P.clientY}px`,k8.classList.remove("is-hidden");if(x!==X6)X6=x,Z8?.setBoothHover?.(x),O9(2)}else XQ()}},{passive:!0}),J.addEventListener("pointerleave",()=>{XQ()});function R5(P){let x=F6,u=l9;if(F6=null,l9){if(l9=!1,P&&P.pointerId!==void 0)try{J.releasePointerCapture(P.pointerId)}catch{}}if(P?.type==="pointerup"&&x&&x.button===0&&!u&&!$8.active&&!D8?.isOpen()&&Math.hypot(P.clientX-x.x,P.clientY-x.y)<6){let $0=U5(P.clientX,P.clientY);if($0)D8.openStation($0)}}if(J.addEventListener("pointerup",R5),J.addEventListener("pointercancel",R5),J.addEventListener("wheel",(P)=>{if(a8==="camera"&&!$8.active){P.preventDefault(),p8=null,R.fov=M8.clamp(R.fov+P.deltaY*0.03,YQ,NQ),R.updateProjectionMatrix(),D7(),O9(2);return}O9(1)},{passive:!1}),L8.forEach((P)=>{let x=P.getAttribute("data-rig-action");if(!x)return;let u=(p0)=>{p0.preventDefault(),p8=null,$6=x,pJ=performance.now(),P.classList.add("is-pressed"),vK(x,0.12),O9(2)},$0=()=>{if($6===x)$6=null;P.classList.remove("is-pressed")};P.addEventListener("pointerdown",u),P.addEventListener("pointerup",$0),P.addEventListener("pointerleave",$0),P.addEventListener("pointercancel",$0)}),F8)F8.addEventListener("input",()=>{if(a8!=="camera"||$8.active)return;p8=null;let P=parseFloat(F8.value),x=Number.isFinite(P)?YQ+NQ-P:45;R.fov=M8.clamp(x,YQ,NQ),R.updateProjectionMatrix(),D7(),O9(2)});if(K9)K9.addEventListener("click",()=>{if(!k0)return;OQ(r8)});if(l.forEach((P)=>{P.addEventListener("click",()=>{let x=P.getAttribute("data-time-of-day");if(x!=="day"&&x!=="night")return;U9=x,EQ(),J9({rebuildShadows:!0})})}),s)s.addEventListener("click",()=>{_9=!_9,EQ(),J9({rebuildShadows:!0})});if(r.forEach((P)=>{P.addEventListener("click",()=>{let x=P.getAttribute("data-dmx-tab");if(x)X5(x)})}),y0)y0.addEventListener("input",()=>{F5(v0.frontTarget,Number(y0.value)/100)});let GQ=(P,x,u)=>{if(!P)return;P.addEventListener("input",()=>{G5(v0.backTarget,{[x]:Number(P.value)/u})})};GQ(b,"dimmer",100),GQ(L,"r",255),GQ(c,"g",255),GQ(a,"b",255),GQ(G0,"w",255),j.forEach((P)=>{P.addEventListener("click",()=>{Y$({dimmer:parseFloat(P.getAttribute("data-house-dim")||"0")})})});let W$=(P,x,u)=>{if(!P)return;P.addEventListener("input",()=>{Y$({[x]:Number(P.value)/u})})};if(W$(A,"dimmer",100),W$(W0,"r",255),W$(g0,"g",255),W$(j0,"b",255),S0.forEach((P)=>{P.addEventListener("click",()=>{let x=P.getAttribute("data-chamber-tab");if(x)W5(x)})}),s0.forEach((P)=>{P.addEventListener("click",()=>{N$({dimmer:parseFloat(P.getAttribute("data-ch-house-dim")||"0")})})}),i)i.addEventListener("input",()=>{N$({dimmer:Number(i.value)/100})});if(D0.forEach((P)=>{P.addEventListener("click",()=>{M7({dimmer:parseFloat(P.getAttribute("data-ch-softbox-dim")||"0")})})}),f0)f0.addEventListener("input",()=>{M7({dimmer:Number(f0.value)/100})});if(t0.forEach((P)=>{P.addEventListener("click",()=>{M7({cct:parseFloat(P.getAttribute("data-ch-softbox-cct")||"4500")})})}),H8)H8.addEventListener("input",()=>{M7({cct:Number(H8.value)})});Y8.forEach((P)=>{P.addEventListener("click",()=>{FQ({dimmer:parseFloat(P.getAttribute("data-ch-cross-dim")||"0")})})});let E$=(P,x,u)=>{if(!P)return;P.addEventListener("input",()=>{FQ({[x]:Number(P.value)/u})})};E$(x8,"dimmer",100),E$(X8,"r",255),E$($9,"g",255),E$(E8,"b",255);let HQ=(P,x,u)=>{if(!P)return;P.addEventListener("input",()=>{gK(h0.ledTarget,{[x]:Number(P.value)/u})})};if(HQ(f9,"dimmer",100),HQ(z9,"r",255),HQ(h6,"g",255),HQ(v,"b",255),HQ(q0,"w",255),w0.forEach((P)=>{P.addEventListener("click",()=>{let x=P.getAttribute("data-screen-power")==="on";if(B9===x)return;if(B9=x,!B9)w6=!1,$J("");J9({rebuildShadows:!0})})}),d0)d0.addEventListener("submit",(P)=>{P.preventDefault();let x=r0?.value||"",u=wY(x);if(!u){$J("Вставьте корректную ссылку YouTube или 11-символьный ID.","error");return}B9=!0,w6=!1,a9=u.videoId,JJ=u.startSeconds,$J(`Воспроизводится: ${u.videoId}`,"ok"),J9({rebuildShadows:!0})});if(a0)a0.addEventListener("click",()=>{if(!d8)return;c0=!c0,N5(c0?"playVideo":"pauseVideo"),q$()});if(W8)W8.addEventListener("click",()=>{if(!d8)return;q8=!q8,N5(q8?"mute":"unMute"),q$()});if(b9)b9.addEventListener("click",()=>{if(!k0)return;OQ(k0.defaultPreset)});if(M9&&D6)M9.addEventListener("click",()=>{let P=D6.classList.toggle("is-collapsed");M9.setAttribute("aria-expanded",String(!P))});J.addEventListener("webglcontextlost",(P)=>{if(P.preventDefault(),S9!==null)cancelAnimationFrame(S9),S9=null;Q5("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function JN(){let{innerWidth:P,innerHeight:x}=window;if(R.aspect=P/x,R.updateProjectionMatrix(),K.setSize(P,x),q)q.setSize(P,x);if($8.active&&D9)H5();O9(2)}window.addEventListener("resize",JN);function mK(P){if(S9=null,uJ&&P-J$<xY){S9=requestAnimationFrame(mK);return}if(J$=P,$6&&a8==="camera"&&!$8.active){let $0=Math.min(0.08,Math.max(0.008,(P-pJ)/1000));pJ=P,vK($6,$0)}if($8.active){if(!$8.frozen)hK(P)}else if(p8){let $0=Math.min(1,(P-p8.startTime)/p8.duration),p0=jY($0);R.position.lerpVectors(p8.fromPos,p8.toPos,p0),_.target.lerpVectors(p8.fromTarget,p8.toTarget,p0);let z8=p8.fromFov+(p8.toFov-p8.fromFov)*p0;if(Math.abs(z8-R.fov)>0.0001)R.fov=z8,R.updateProjectionMatrix(),D7();if(a8==="camera")Z5(R.position,_.target),WQ();if($0>=1)p8=null}let x=hY();if(x){if(k0?.hasDmxConsole&&v0.activeChase)Z8.applyChase(v0.activeChase,(P-v0.chaseStartTime)/1000);else if(k0?.hasChamberConsole&&h0.activeChase)Z8.applyChase(h0.activeChase,(P-h0.chaseStartTime)/1000)}if($5.copy(R.position),K5.copy(_.target),$8.active)R.lookAt(_.target),R.updateMatrixWorld();else if(a8==="camera"){if(!p8)WQ()}else _.update();if($$(),mJ(),K.render(U,R),q&&F9)Y.position.copy(R.position).multiplyScalar(t6),Y.quaternion.copy(R.quaternion),Y.fov=R.fov,Y.aspect=R.aspect,Y.near=R.near*t6,Y.far=R.far*t6,Y.updateProjectionMatrix(),q.render(N,Y);if(!uJ){uJ=!0;let $0=document.getElementById("loading-overlay");if($0)$0.classList.add("is-hidden")}let u=!$8.active&&a8==="orbit"&&($5.distanceToSquared(R.position)>0.0000001||K5.distanceToSquared(_.target)>0.0000001);if(_J>0)_J-=1;if($8.active&&!$8.frozen||p8||$6||x||u||_J>0)S9=requestAnimationFrame(mK)}O9(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bY);else bY();

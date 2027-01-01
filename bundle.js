var IZ="172",XJ={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},WJ={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},LZ=0,EK=1,BZ=2;var FK=1,mQ=2,k6=3,l6=0,b9=1,O9=2,_6=0,s7=1,OK=2,HK=3,DK=4,CZ=5,Y7=100,PZ=101,AZ=102,TZ=103,wZ=104,SZ=200,jZ=201,yZ=202,vZ=203,fZ=204,bZ=205,xZ=206,hZ=207,gZ=208,pZ=209,mZ=210,uZ=211,dZ=212,lZ=213,cZ=214,uQ=0,dQ=1,lQ=2,i7=3,cQ=4,nQ=5,sQ=6,iQ=7,nZ=0,sZ=1,iZ=2,c6=0,oZ=1,aZ=2,rZ=3,oQ=4,tZ=5,eZ=6,J1=7;var N7=301,CJ=302,X7=303,aQ=304,o7=306,a7=1000,a9=1001,Q1=1002,W7=1003,$1=1004;var r7=1005;var I6=1006,rQ=1007;var E7=1008;var EJ=1009,K1=1010,U1=1011,t7=1012,GK=1013,F7=1014,U6=1015,L6=1016,VK=1017,RK=1018,O7=1020,Z1=35902,q1=1021,Y1=1022,B6=1023,N1=1024,X1=1025,tQ=1026,e7=1027,W1=1028,MK=1029,E1=1030,zK=1031;var kK=1033,eQ=33776,J$=33777,Q$=33778,$$=33779,_K=35840,IK=35841,LK=35842,BK=35843,CK=36196,PK=37492,AK=37496,TK=37808,wK=37809,SK=37810,jK=37811,yK=37812,vK=37813,fK=37814,bK=37815,xK=37816,hK=37817,gK=37818,pK=37819,mK=37820,uK=37821,K$=36492,dK=36494,lK=36495,F1=36283,cK=36284,nK=36285,sK=36286;var O1=3201;var H1=0,D1=1,PJ="",C6="srgb",AJ="srgb-linear",iK="linear",p8="srgb";var H9=7680,oK=7681;var TJ=514;var aK=519,G1=512,V1=513,R1=514,rK=515,M1=516,z1=517,k1=518,_1=519;var tK="300 es",I1=2000;class n6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let K=this._listeners[J];if(K!==void 0){let U=K.indexOf(Q);if(U!==-1)K.splice(U,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let U=0,Z=K.length;U<Z;U++)K[U].call(this,J);J.target=null}}}var T9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tU=1234567,g7=Math.PI/180,LJ=180/Math.PI;function wJ(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(T9[J&255]+T9[J>>8&255]+T9[J>>16&255]+T9[J>>24&255]+"-"+T9[Q&255]+T9[Q>>8&255]+"-"+T9[Q>>16&15|64]+T9[Q>>24&255]+"-"+T9[$&63|128]+T9[$>>8&255]+"-"+T9[$>>16&255]+T9[$>>24&255]+T9[K&255]+T9[K>>8&255]+T9[K>>16&255]+T9[K>>24&255]).toLowerCase()}function N8(J,Q,$){return Math.max(Q,Math.min($,J))}function eK(J,Q){return(J%Q+Q)%Q}function Gq(J,Q,$,K,U){return K+(J-Q)*(U-K)/($-Q)}function Vq(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function p7(J,Q,$){return(1-$)*J+$*Q}function Rq(J,Q,$,K){return p7(J,Q,1-Math.exp(-$*K))}function Mq(J,Q=1){return Q-Math.abs(eK(J,Q*2)-Q)}function zq(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function kq(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function _q(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function Iq(J,Q){return J+Math.random()*(Q-J)}function Lq(J){return J*(0.5-Math.random())}function Bq(J){if(J!==void 0)tU=J;let Q=tU+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function Cq(J){return J*g7}function Pq(J){return J*LJ}function Aq(J){return(J&J-1)===0&&J!==0}function Tq(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function wq(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function Sq(J,Q,$,K,U){let{cos:Z,sin:q}=Math,Y=Z($/2),X=q($/2),N=Z((Q+K)/2),W=q((Q+K)/2),F=Z((Q-K)/2),E=q((Q-K)/2),O=Z((K-Q)/2),V=q((K-Q)/2);switch(U){case"XYX":J.set(Y*W,X*F,X*E,Y*N);break;case"YZY":J.set(X*E,Y*W,X*F,Y*N);break;case"ZXZ":J.set(X*F,X*E,Y*W,Y*N);break;case"XZX":J.set(Y*W,X*V,X*O,Y*N);break;case"YXY":J.set(X*O,Y*W,X*V,Y*N);break;case"ZYZ":J.set(X*V,X*O,Y*W,Y*N);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+U)}}function K7(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function f9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var j8={DEG2RAD:g7,RAD2DEG:LJ,generateUUID:wJ,clamp:N8,euclideanModulo:eK,mapLinear:Gq,inverseLerp:Vq,lerp:p7,damp:Rq,pingpong:Mq,smoothstep:zq,smootherstep:kq,randInt:_q,randFloat:Iq,randFloatSpread:Lq,seededRandom:Bq,degToRad:Cq,radToDeg:Pq,isPowerOfTwo:Aq,ceilPowerOfTwo:Tq,floorPowerOfTwo:wq,setQuaternionFromProperEuler:Sq,normalize:f9,denormalize:K7};class k0{constructor(J=0,Q=0){k0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=N8(this.x,J.x,Q.x),this.y=N8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=N8(this.x,J,Q),this.y=N8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(N8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(N8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),U=this.x-J.x,Z=this.y-J.y;return this.x=U*$-Z*K+J.x,this.y=U*K+Z*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class q8{constructor(J,Q,$,K,U,Z,q,Y,X){if(q8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,U,Z,q,Y,X)}set(J,Q,$,K,U,Z,q,Y,X){let N=this.elements;return N[0]=J,N[1]=K,N[2]=q,N[3]=Q,N[4]=U,N[5]=Y,N[6]=$,N[7]=Z,N[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,U=this.elements,Z=$[0],q=$[3],Y=$[6],X=$[1],N=$[4],W=$[7],F=$[2],E=$[5],O=$[8],V=K[0],G=K[3],H=K[6],D=K[1],_=K[4],R=K[7],z=K[2],C=K[5],I=K[8];return U[0]=Z*V+q*D+Y*z,U[3]=Z*G+q*_+Y*C,U[6]=Z*H+q*R+Y*I,U[1]=X*V+N*D+W*z,U[4]=X*G+N*_+W*C,U[7]=X*H+N*R+W*I,U[2]=F*V+E*D+O*z,U[5]=F*G+E*_+O*C,U[8]=F*H+E*R+O*I,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],U=J[3],Z=J[4],q=J[5],Y=J[6],X=J[7],N=J[8];return Q*Z*N-Q*q*X-$*U*N+$*q*Y+K*U*X-K*Z*Y}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],U=J[3],Z=J[4],q=J[5],Y=J[6],X=J[7],N=J[8],W=N*Z-q*X,F=q*Y-N*U,E=X*U-Z*Y,O=Q*W+$*F+K*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/O;return J[0]=W*V,J[1]=(K*X-N*$)*V,J[2]=(q*$-K*Z)*V,J[3]=F*V,J[4]=(N*Q-K*Y)*V,J[5]=(K*U-q*Q)*V,J[6]=E*V,J[7]=($*Y-X*Q)*V,J[8]=(Z*Q-$*U)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,U,Z,q){let Y=Math.cos(U),X=Math.sin(U);return this.set($*Y,$*X,-$*(Y*Z+X*q)+Z+J,-K*X,K*Y,-K*(-X*Z+Y*q)+q+Q,0,0,1),this}scale(J,Q){return this.premultiply(x$.makeScale(J,Q)),this}rotate(J){return this.premultiply(x$.makeRotation(-J)),this}translate(J,Q){return this.premultiply(x$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var x$=new q8;function JU(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function d7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function L1(){let J=d7("canvas");return J.style.display="block",J}var eU={};function SJ(J){if(J in eU)return;eU[J]=!0,console.warn(J)}function B1(J,Q,$){return new Promise(function(K,U){function Z(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:U();break;case J.TIMEOUT_EXPIRED:setTimeout(Z,$);break;default:K()}}setTimeout(Z,$)})}function C1(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function P1(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var JZ=new q8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),QZ=new q8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function jq(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(U,Z,q){if(this.enabled===!1||Z===q||!Z||!q)return U;if(this.spaces[Z].transfer==="srgb")U.r=u6(U.r),U.g=u6(U.g),U.b=u6(U.b);if(this.spaces[Z].primaries!==this.spaces[q].primaries)U.applyMatrix3(this.spaces[Z].toXYZ),U.applyMatrix3(this.spaces[q].fromXYZ);if(this.spaces[q].transfer==="srgb")U.r=Z7(U.r),U.g=Z7(U.g),U.b=Z7(U.b);return U},fromWorkingColorSpace:function(U,Z){return this.convert(U,this.workingColorSpace,Z)},toWorkingColorSpace:function(U,Z){return this.convert(U,Z,this.workingColorSpace)},getPrimaries:function(U){return this.spaces[U].primaries},getTransfer:function(U){if(U==="")return"linear";return this.spaces[U].transfer},getLuminanceCoefficients:function(U,Z=this.workingColorSpace){return U.fromArray(this.spaces[Z].luminanceCoefficients)},define:function(U){Object.assign(this.spaces,U)},_getMatrix:function(U,Z,q){return U.copy(this.spaces[Z].toXYZ).multiply(this.spaces[q].fromXYZ)},_getDrawingBufferColorSpace:function(U){return this.spaces[U].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(U=this.workingColorSpace){return this.spaces[U].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:JZ,fromXYZ:QZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:JZ,fromXYZ:QZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var z8=jq();function u6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function Z7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var cJ;class QU{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(cJ===void 0)cJ=d7("canvas");cJ.width=J.width,cJ.height=J.height;let $=cJ.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=cJ}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=d7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),U=K.data;for(let Z=0;Z<U.length;Z++)U[Z]=u6(U[Z]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(u6(Q[$]/255)*255);else Q[$]=u6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var yq=0;class U${constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yq++}),this.uuid=wJ(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let U;if(Array.isArray(K)){U=[];for(let Z=0,q=K.length;Z<q;Z++)if(K[Z].isDataTexture)U.push(h$(K[Z].image));else U.push(h$(K[Z]))}else U=h$(K);$.url=U}if(!Q)J.images[this.uuid]=$;return $}}function h$(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return QU.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var vq=0;class C9 extends n6{constructor(J=C9.DEFAULT_IMAGE,Q=C9.DEFAULT_MAPPING,$=1001,K=1001,U=1006,Z=1008,q=1023,Y=1009,X=C9.DEFAULT_ANISOTROPY,N=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:vq++}),this.uuid=wJ(),this.name="",this.source=new U$(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=U,this.minFilter=Z,this.anisotropy=X,this.format=q,this.internalFormat=null,this.type=Y,this.offset=new k0(0,0),this.repeat=new k0(1,1),this.center=new k0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=N,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}C9.DEFAULT_IMAGE=null;C9.DEFAULT_MAPPING=300;C9.DEFAULT_ANISOTROPY=1;class S8{constructor(J=0,Q=0,$=0,K=1){S8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,U=this.w,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K+Z[12]*U,this.y=Z[1]*Q+Z[5]*$+Z[9]*K+Z[13]*U,this.z=Z[2]*Q+Z[6]*$+Z[10]*K+Z[14]*U,this.w=Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]*U,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,U,Z=0.01,q=0.1,Y=J.elements,X=Y[0],N=Y[4],W=Y[8],F=Y[1],E=Y[5],O=Y[9],V=Y[2],G=Y[6],H=Y[10];if(Math.abs(N-F)<0.01&&Math.abs(W-V)<0.01&&Math.abs(O-G)<0.01){if(Math.abs(N+F)<0.1&&Math.abs(W+V)<0.1&&Math.abs(O+G)<0.1&&Math.abs(X+E+H-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let _=(X+1)/2,R=(E+1)/2,z=(H+1)/2,C=(N+F)/4,I=(W+V)/4,L=(O+G)/4;if(_>R&&_>z)if(_<0.01)$=0,K=0.707106781,U=0.707106781;else $=Math.sqrt(_),K=C/$,U=I/$;else if(R>z)if(R<0.01)$=0.707106781,K=0,U=0.707106781;else K=Math.sqrt(R),$=C/K,U=L/K;else if(z<0.01)$=0.707106781,K=0.707106781,U=0;else U=Math.sqrt(z),$=I/U,K=L/U;return this.set($,K,U,Q),this}let D=Math.sqrt((G-O)*(G-O)+(W-V)*(W-V)+(F-N)*(F-N));if(Math.abs(D)<0.001)D=1;return this.x=(G-O)/D,this.y=(W-V)/D,this.z=(F-N)/D,this.w=Math.acos((X+E+H-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=N8(this.x,J.x,Q.x),this.y=N8(this.y,J.y,Q.y),this.z=N8(this.z,J.z,Q.z),this.w=N8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=N8(this.x,J,Q),this.y=N8(this.y,J,Q),this.z=N8(this.z,J,Q),this.w=N8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(N8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $U extends n6{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new S8(0,0,J,Q),this.scissorTest=!1,this.viewport=new S8(0,0,J,Q);let K={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let U=new C9(K,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);U.flipY=!1,U.generateMipmaps=$.generateMipmaps,U.internalFormat=$.internalFormat,this.textures=[];let Z=$.count;for(let q=0;q<Z;q++)this.textures[q]=U.clone(),this.textures[q].isRenderTargetTexture=!0,this.textures[q].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,U=this.textures.length;K<U;K++)this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,K=J.textures.length;$<K;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new U$(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class s6 extends $U{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class Z$ extends C9{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class KU extends C9{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class r9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,U,Z,q){let Y=$[K+0],X=$[K+1],N=$[K+2],W=$[K+3],F=U[Z+0],E=U[Z+1],O=U[Z+2],V=U[Z+3];if(q===0){J[Q+0]=Y,J[Q+1]=X,J[Q+2]=N,J[Q+3]=W;return}if(q===1){J[Q+0]=F,J[Q+1]=E,J[Q+2]=O,J[Q+3]=V;return}if(W!==V||Y!==F||X!==E||N!==O){let G=1-q,H=Y*F+X*E+N*O+W*V,D=H>=0?1:-1,_=1-H*H;if(_>Number.EPSILON){let z=Math.sqrt(_),C=Math.atan2(z,H*D);G=Math.sin(G*C)/z,q=Math.sin(q*C)/z}let R=q*D;if(Y=Y*G+F*R,X=X*G+E*R,N=N*G+O*R,W=W*G+V*R,G===1-q){let z=1/Math.sqrt(Y*Y+X*X+N*N+W*W);Y*=z,X*=z,N*=z,W*=z}}J[Q]=Y,J[Q+1]=X,J[Q+2]=N,J[Q+3]=W}static multiplyQuaternionsFlat(J,Q,$,K,U,Z){let q=$[K],Y=$[K+1],X=$[K+2],N=$[K+3],W=U[Z],F=U[Z+1],E=U[Z+2],O=U[Z+3];return J[Q]=q*O+N*W+Y*E-X*F,J[Q+1]=Y*O+N*F+X*W-q*E,J[Q+2]=X*O+N*E+q*F-Y*W,J[Q+3]=N*O-q*W-Y*F-X*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:U,_order:Z}=J,q=Math.cos,Y=Math.sin,X=q($/2),N=q(K/2),W=q(U/2),F=Y($/2),E=Y(K/2),O=Y(U/2);switch(Z){case"XYZ":this._x=F*N*W+X*E*O,this._y=X*E*W-F*N*O,this._z=X*N*O+F*E*W,this._w=X*N*W-F*E*O;break;case"YXZ":this._x=F*N*W+X*E*O,this._y=X*E*W-F*N*O,this._z=X*N*O-F*E*W,this._w=X*N*W+F*E*O;break;case"ZXY":this._x=F*N*W-X*E*O,this._y=X*E*W+F*N*O,this._z=X*N*O+F*E*W,this._w=X*N*W-F*E*O;break;case"ZYX":this._x=F*N*W-X*E*O,this._y=X*E*W+F*N*O,this._z=X*N*O-F*E*W,this._w=X*N*W+F*E*O;break;case"YZX":this._x=F*N*W+X*E*O,this._y=X*E*W+F*N*O,this._z=X*N*O-F*E*W,this._w=X*N*W-F*E*O;break;case"XZY":this._x=F*N*W-X*E*O,this._y=X*E*W-F*N*O,this._z=X*N*O+F*E*W,this._w=X*N*W+F*E*O;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Z)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],U=Q[8],Z=Q[1],q=Q[5],Y=Q[9],X=Q[2],N=Q[6],W=Q[10],F=$+q+W;if(F>0){let E=0.5/Math.sqrt(F+1);this._w=0.25/E,this._x=(N-Y)*E,this._y=(U-X)*E,this._z=(Z-K)*E}else if($>q&&$>W){let E=2*Math.sqrt(1+$-q-W);this._w=(N-Y)/E,this._x=0.25*E,this._y=(K+Z)/E,this._z=(U+X)/E}else if(q>W){let E=2*Math.sqrt(1+q-$-W);this._w=(U-X)/E,this._x=(K+Z)/E,this._y=0.25*E,this._z=(Y+N)/E}else{let E=2*Math.sqrt(1+W-$-q);this._w=(Z-K)/E,this._x=(U+X)/E,this._y=(Y+N)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(N8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:U,_w:Z}=J,q=Q._x,Y=Q._y,X=Q._z,N=Q._w;return this._x=$*N+Z*q+K*X-U*Y,this._y=K*N+Z*Y+U*q-$*X,this._z=U*N+Z*X+$*Y-K*q,this._w=Z*N-$*q-K*Y-U*X,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,K=this._y,U=this._z,Z=this._w,q=Z*J._w+$*J._x+K*J._y+U*J._z;if(q<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,q=-q;else this.copy(J);if(q>=1)return this._w=Z,this._x=$,this._y=K,this._z=U,this;let Y=1-q*q;if(Y<=Number.EPSILON){let E=1-Q;return this._w=E*Z+Q*this._w,this._x=E*$+Q*this._x,this._y=E*K+Q*this._y,this._z=E*U+Q*this._z,this.normalize(),this}let X=Math.sqrt(Y),N=Math.atan2(X,q),W=Math.sin((1-Q)*N)/X,F=Math.sin(Q*N)/X;return this._w=Z*W+this._w*F,this._x=$*W+this._x*F,this._y=K*W+this._y*F,this._z=U*W+this._z*F,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),U=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),U*Math.sin(Q),U*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(J=0,Q=0,$=0){A.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion($Z.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion($Z.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,U=J.elements;return this.x=U[0]*Q+U[3]*$+U[6]*K,this.y=U[1]*Q+U[4]*$+U[7]*K,this.z=U[2]*Q+U[5]*$+U[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,U=J.elements,Z=1/(U[3]*Q+U[7]*$+U[11]*K+U[15]);return this.x=(U[0]*Q+U[4]*$+U[8]*K+U[12])*Z,this.y=(U[1]*Q+U[5]*$+U[9]*K+U[13])*Z,this.z=(U[2]*Q+U[6]*$+U[10]*K+U[14])*Z,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,U=J.x,Z=J.y,q=J.z,Y=J.w,X=2*(Z*K-q*$),N=2*(q*Q-U*K),W=2*(U*$-Z*Q);return this.x=Q+Y*X+Z*W-q*N,this.y=$+Y*N+q*X-U*W,this.z=K+Y*W+U*N-Z*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K,this.y=U[1]*Q+U[5]*$+U[9]*K,this.z=U[2]*Q+U[6]*$+U[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=N8(this.x,J.x,Q.x),this.y=N8(this.y,J.y,Q.y),this.z=N8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=N8(this.x,J,Q),this.y=N8(this.y,J,Q),this.z=N8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(N8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:U}=J,Z=Q.x,q=Q.y,Y=Q.z;return this.x=K*Y-U*q,this.y=U*Z-$*Y,this.z=$*q-K*Z,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return g$.copy(this).projectOnVector(J),this.sub(g$)}reflect(J){return this.sub(g$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(N8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var g$=new A,$Z=new r9;class jJ{constructor(J=new A(1/0,1/0,1/0),Q=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(X6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(X6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=X6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let U=$.getAttribute("position");if(Q===!0&&U!==void 0&&J.isInstancedMesh!==!0)for(let Z=0,q=U.count;Z<q;Z++){if(J.isMesh===!0)J.getVertexPosition(Z,X6);else X6.fromBufferAttribute(U,Z);X6.applyMatrix4(J.matrixWorld),this.expandByPoint(X6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();MQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();MQ.copy($.boundingBox)}MQ.applyMatrix4(J.matrixWorld),this.union(MQ)}}let K=J.children;for(let U=0,Z=K.length;U<Z;U++)this.expandByObject(K[U],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,X6),X6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(v7),zQ.subVectors(this.max,v7),nJ.subVectors(J.a,v7),sJ.subVectors(J.b,v7),iJ.subVectors(J.c,v7),KJ.subVectors(sJ,nJ),UJ.subVectors(iJ,sJ),zJ.subVectors(nJ,iJ);let Q=[0,-KJ.z,KJ.y,0,-UJ.z,UJ.y,0,-zJ.z,zJ.y,KJ.z,0,-KJ.x,UJ.z,0,-UJ.x,zJ.z,0,-zJ.x,-KJ.y,KJ.x,0,-UJ.y,UJ.x,0,-zJ.y,zJ.x,0];if(!p$(Q,nJ,sJ,iJ,zQ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!p$(Q,nJ,sJ,iJ,zQ))return!1;return kQ.crossVectors(KJ,UJ),Q=[kQ.x,kQ.y,kQ.z],p$(Q,nJ,sJ,iJ,zQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,X6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(X6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return f6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),f6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),f6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),f6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),f6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),f6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),f6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),f6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(f6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var f6=[new A,new A,new A,new A,new A,new A,new A,new A],X6=new A,MQ=new jJ,nJ=new A,sJ=new A,iJ=new A,KJ=new A,UJ=new A,zJ=new A,v7=new A,zQ=new A,kQ=new A,kJ=new A;function p$(J,Q,$,K,U){for(let Z=0,q=J.length-3;Z<=q;Z+=3){kJ.fromArray(J,Z);let Y=U.x*Math.abs(kJ.x)+U.y*Math.abs(kJ.y)+U.z*Math.abs(kJ.z),X=Q.dot(kJ),N=$.dot(kJ),W=K.dot(kJ);if(Math.max(-Math.max(X,N,W),Math.min(X,N,W))>Y)return!1}return!0}var fq=new jJ,f7=new A,m$=new A;class JQ{constructor(J=new A,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else fq.setFromPoints(J).getCenter($);let K=0;for(let U=0,Z=J.length;U<Z;U++)K=Math.max(K,$.distanceToSquared(J[U]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;f7.subVectors(J,this.center);let Q=f7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(f7,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else m$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(f7.copy(J.center).add(m$)),this.expandByPoint(f7.copy(J.center).sub(m$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var b6=new A,u$=new A,_Q=new A,ZJ=new A,d$=new A,IQ=new A,l$=new A;class QQ{constructor(J=new A,Q=new A(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,b6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=b6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return b6.copy(this.origin).addScaledVector(this.direction,Q),b6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){u$.copy(J).add(Q).multiplyScalar(0.5),_Q.copy(Q).sub(J).normalize(),ZJ.copy(this.origin).sub(u$);let U=J.distanceTo(Q)*0.5,Z=-this.direction.dot(_Q),q=ZJ.dot(this.direction),Y=-ZJ.dot(_Q),X=ZJ.lengthSq(),N=Math.abs(1-Z*Z),W,F,E,O;if(N>0)if(W=Z*Y-q,F=Z*q-Y,O=U*N,W>=0)if(F>=-O)if(F<=O){let V=1/N;W*=V,F*=V,E=W*(W+Z*F+2*q)+F*(Z*W+F+2*Y)+X}else F=U,W=Math.max(0,-(Z*F+q)),E=-W*W+F*(F+2*Y)+X;else F=-U,W=Math.max(0,-(Z*F+q)),E=-W*W+F*(F+2*Y)+X;else if(F<=-O)W=Math.max(0,-(-Z*U+q)),F=W>0?-U:Math.min(Math.max(-U,-Y),U),E=-W*W+F*(F+2*Y)+X;else if(F<=O)W=0,F=Math.min(Math.max(-U,-Y),U),E=F*(F+2*Y)+X;else W=Math.max(0,-(Z*U+q)),F=W>0?U:Math.min(Math.max(-U,-Y),U),E=-W*W+F*(F+2*Y)+X;else F=Z>0?-U:U,W=Math.max(0,-(Z*F+q)),E=-W*W+F*(F+2*Y)+X;if($)$.copy(this.origin).addScaledVector(this.direction,W);if(K)K.copy(u$).addScaledVector(_Q,F);return E}intersectSphere(J,Q){b6.subVectors(J.center,this.origin);let $=b6.dot(this.direction),K=b6.dot(b6)-$*$,U=J.radius*J.radius;if(K>U)return null;let Z=Math.sqrt(U-K),q=$-Z,Y=$+Z;if(Y<0)return null;if(q<0)return this.at(Y,Q);return this.at(q,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,U,Z,q,Y,X=1/this.direction.x,N=1/this.direction.y,W=1/this.direction.z,F=this.origin;if(X>=0)$=(J.min.x-F.x)*X,K=(J.max.x-F.x)*X;else $=(J.max.x-F.x)*X,K=(J.min.x-F.x)*X;if(N>=0)U=(J.min.y-F.y)*N,Z=(J.max.y-F.y)*N;else U=(J.max.y-F.y)*N,Z=(J.min.y-F.y)*N;if($>Z||U>K)return null;if(U>$||isNaN($))$=U;if(Z<K||isNaN(K))K=Z;if(W>=0)q=(J.min.z-F.z)*W,Y=(J.max.z-F.z)*W;else q=(J.max.z-F.z)*W,Y=(J.min.z-F.z)*W;if($>Y||q>K)return null;if(q>$||$!==$)$=q;if(Y<K||K!==K)K=Y;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,b6)!==null}intersectTriangle(J,Q,$,K,U){d$.subVectors(Q,J),IQ.subVectors($,J),l$.crossVectors(d$,IQ);let Z=this.direction.dot(l$),q;if(Z>0){if(K)return null;q=1}else if(Z<0)q=-1,Z=-Z;else return null;ZJ.subVectors(this.origin,J);let Y=q*this.direction.dot(IQ.crossVectors(ZJ,IQ));if(Y<0)return null;let X=q*this.direction.dot(d$.cross(ZJ));if(X<0)return null;if(Y+X>Z)return null;let N=-q*ZJ.dot(l$);if(N<0)return null;return this.at(N/Z,U)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class L8{constructor(J,Q,$,K,U,Z,q,Y,X,N,W,F,E,O,V,G){if(L8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,U,Z,q,Y,X,N,W,F,E,O,V,G)}set(J,Q,$,K,U,Z,q,Y,X,N,W,F,E,O,V,G){let H=this.elements;return H[0]=J,H[4]=Q,H[8]=$,H[12]=K,H[1]=U,H[5]=Z,H[9]=q,H[13]=Y,H[2]=X,H[6]=N,H[10]=W,H[14]=F,H[3]=E,H[7]=O,H[11]=V,H[15]=G,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new L8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,K=1/oJ.setFromMatrixColumn(J,0).length(),U=1/oJ.setFromMatrixColumn(J,1).length(),Z=1/oJ.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*U,Q[5]=$[5]*U,Q[6]=$[6]*U,Q[7]=0,Q[8]=$[8]*Z,Q[9]=$[9]*Z,Q[10]=$[10]*Z,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,U=J.z,Z=Math.cos($),q=Math.sin($),Y=Math.cos(K),X=Math.sin(K),N=Math.cos(U),W=Math.sin(U);if(J.order==="XYZ"){let F=Z*N,E=Z*W,O=q*N,V=q*W;Q[0]=Y*N,Q[4]=-Y*W,Q[8]=X,Q[1]=E+O*X,Q[5]=F-V*X,Q[9]=-q*Y,Q[2]=V-F*X,Q[6]=O+E*X,Q[10]=Z*Y}else if(J.order==="YXZ"){let F=Y*N,E=Y*W,O=X*N,V=X*W;Q[0]=F+V*q,Q[4]=O*q-E,Q[8]=Z*X,Q[1]=Z*W,Q[5]=Z*N,Q[9]=-q,Q[2]=E*q-O,Q[6]=V+F*q,Q[10]=Z*Y}else if(J.order==="ZXY"){let F=Y*N,E=Y*W,O=X*N,V=X*W;Q[0]=F-V*q,Q[4]=-Z*W,Q[8]=O+E*q,Q[1]=E+O*q,Q[5]=Z*N,Q[9]=V-F*q,Q[2]=-Z*X,Q[6]=q,Q[10]=Z*Y}else if(J.order==="ZYX"){let F=Z*N,E=Z*W,O=q*N,V=q*W;Q[0]=Y*N,Q[4]=O*X-E,Q[8]=F*X+V,Q[1]=Y*W,Q[5]=V*X+F,Q[9]=E*X-O,Q[2]=-X,Q[6]=q*Y,Q[10]=Z*Y}else if(J.order==="YZX"){let F=Z*Y,E=Z*X,O=q*Y,V=q*X;Q[0]=Y*N,Q[4]=V-F*W,Q[8]=O*W+E,Q[1]=W,Q[5]=Z*N,Q[9]=-q*N,Q[2]=-X*N,Q[6]=E*W+O,Q[10]=F-V*W}else if(J.order==="XZY"){let F=Z*Y,E=Z*X,O=q*Y,V=q*X;Q[0]=Y*N,Q[4]=-W,Q[8]=X*N,Q[1]=F*W+V,Q[5]=Z*N,Q[9]=E*W-O,Q[2]=O*W-E,Q[6]=q*N,Q[10]=V*W+F}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(bq,J,xq)}lookAt(J,Q,$){let K=this.elements;if(i9.subVectors(J,Q),i9.lengthSq()===0)i9.z=1;if(i9.normalize(),qJ.crossVectors($,i9),qJ.lengthSq()===0){if(Math.abs($.z)===1)i9.x+=0.0001;else i9.z+=0.0001;i9.normalize(),qJ.crossVectors($,i9)}return qJ.normalize(),LQ.crossVectors(i9,qJ),K[0]=qJ.x,K[4]=LQ.x,K[8]=i9.x,K[1]=qJ.y,K[5]=LQ.y,K[9]=i9.y,K[2]=qJ.z,K[6]=LQ.z,K[10]=i9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,U=this.elements,Z=$[0],q=$[4],Y=$[8],X=$[12],N=$[1],W=$[5],F=$[9],E=$[13],O=$[2],V=$[6],G=$[10],H=$[14],D=$[3],_=$[7],R=$[11],z=$[15],C=K[0],I=K[4],L=K[8],T=K[12],M=K[1],k=K[5],w=K[9],b=K[13],f=K[2],p=K[6],h=K[10],l=K[14],a=K[3],c=K[7],U0=K[11],X0=K[15];return U[0]=Z*C+q*M+Y*f+X*a,U[4]=Z*I+q*k+Y*p+X*c,U[8]=Z*L+q*w+Y*h+X*U0,U[12]=Z*T+q*b+Y*l+X*X0,U[1]=N*C+W*M+F*f+E*a,U[5]=N*I+W*k+F*p+E*c,U[9]=N*L+W*w+F*h+E*U0,U[13]=N*T+W*b+F*l+E*X0,U[2]=O*C+V*M+G*f+H*a,U[6]=O*I+V*k+G*p+H*c,U[10]=O*L+V*w+G*h+H*U0,U[14]=O*T+V*b+G*l+H*X0,U[3]=D*C+_*M+R*f+z*a,U[7]=D*I+_*k+R*p+z*c,U[11]=D*L+_*w+R*h+z*U0,U[15]=D*T+_*b+R*l+z*X0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],U=J[12],Z=J[1],q=J[5],Y=J[9],X=J[13],N=J[2],W=J[6],F=J[10],E=J[14],O=J[3],V=J[7],G=J[11],H=J[15];return O*(+U*Y*W-K*X*W-U*q*F+$*X*F+K*q*E-$*Y*E)+V*(+Q*Y*E-Q*X*F+U*Z*F-K*Z*E+K*X*N-U*Y*N)+G*(+Q*X*W-Q*q*E-U*Z*W+$*Z*E+U*q*N-$*X*N)+H*(-K*q*N-Q*Y*W+Q*q*F+K*Z*W-$*Z*F+$*Y*N)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],U=J[3],Z=J[4],q=J[5],Y=J[6],X=J[7],N=J[8],W=J[9],F=J[10],E=J[11],O=J[12],V=J[13],G=J[14],H=J[15],D=W*G*X-V*F*X+V*Y*E-q*G*E-W*Y*H+q*F*H,_=O*F*X-N*G*X-O*Y*E+Z*G*E+N*Y*H-Z*F*H,R=N*V*X-O*W*X+O*q*E-Z*V*E-N*q*H+Z*W*H,z=O*W*Y-N*V*Y-O*q*F+Z*V*F+N*q*G-Z*W*G,C=Q*D+$*_+K*R+U*z;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return J[0]=D*I,J[1]=(V*F*U-W*G*U-V*K*E+$*G*E+W*K*H-$*F*H)*I,J[2]=(q*G*U-V*Y*U+V*K*X-$*G*X-q*K*H+$*Y*H)*I,J[3]=(W*Y*U-q*F*U-W*K*X+$*F*X+q*K*E-$*Y*E)*I,J[4]=_*I,J[5]=(N*G*U-O*F*U+O*K*E-Q*G*E-N*K*H+Q*F*H)*I,J[6]=(O*Y*U-Z*G*U-O*K*X+Q*G*X+Z*K*H-Q*Y*H)*I,J[7]=(Z*F*U-N*Y*U+N*K*X-Q*F*X-Z*K*E+Q*Y*E)*I,J[8]=R*I,J[9]=(O*W*U-N*V*U-O*$*E+Q*V*E+N*$*H-Q*W*H)*I,J[10]=(Z*V*U-O*q*U+O*$*X-Q*V*X-Z*$*H+Q*q*H)*I,J[11]=(N*q*U-Z*W*U-N*$*X+Q*W*X+Z*$*E-Q*q*E)*I,J[12]=z*I,J[13]=(N*V*K-O*W*K+O*$*F-Q*V*F-N*$*G+Q*W*G)*I,J[14]=(O*q*K-Z*V*K-O*$*Y+Q*V*Y+Z*$*G-Q*q*G)*I,J[15]=(Z*W*K-N*q*K+N*$*Y-Q*W*Y-Z*$*F+Q*q*F)*I,this}scale(J){let Q=this.elements,$=J.x,K=J.y,U=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=U,Q[1]*=$,Q[5]*=K,Q[9]*=U,Q[2]*=$,Q[6]*=K,Q[10]*=U,Q[3]*=$,Q[7]*=K,Q[11]*=U,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),U=1-$,Z=J.x,q=J.y,Y=J.z,X=U*Z,N=U*q;return this.set(X*Z+$,X*q-K*Y,X*Y+K*q,0,X*q+K*Y,N*q+$,N*Y-K*Z,0,X*Y-K*q,N*Y+K*Z,U*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,U,Z){return this.set(1,$,U,0,J,1,Z,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,U=Q._x,Z=Q._y,q=Q._z,Y=Q._w,X=U+U,N=Z+Z,W=q+q,F=U*X,E=U*N,O=U*W,V=Z*N,G=Z*W,H=q*W,D=Y*X,_=Y*N,R=Y*W,z=$.x,C=$.y,I=$.z;return K[0]=(1-(V+H))*z,K[1]=(E+R)*z,K[2]=(O-_)*z,K[3]=0,K[4]=(E-R)*C,K[5]=(1-(F+H))*C,K[6]=(G+D)*C,K[7]=0,K[8]=(O+_)*I,K[9]=(G-D)*I,K[10]=(1-(F+V))*I,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements,U=oJ.set(K[0],K[1],K[2]).length(),Z=oJ.set(K[4],K[5],K[6]).length(),q=oJ.set(K[8],K[9],K[10]).length();if(this.determinant()<0)U=-U;J.x=K[12],J.y=K[13],J.z=K[14],W6.copy(this);let X=1/U,N=1/Z,W=1/q;return W6.elements[0]*=X,W6.elements[1]*=X,W6.elements[2]*=X,W6.elements[4]*=N,W6.elements[5]*=N,W6.elements[6]*=N,W6.elements[8]*=W,W6.elements[9]*=W,W6.elements[10]*=W,Q.setFromRotationMatrix(W6),$.x=U,$.y=Z,$.z=q,this}makePerspective(J,Q,$,K,U,Z,q=2000){let Y=this.elements,X=2*U/(Q-J),N=2*U/($-K),W=(Q+J)/(Q-J),F=($+K)/($-K),E,O;if(q===2000)E=-(Z+U)/(Z-U),O=-2*Z*U/(Z-U);else if(q===2001)E=-Z/(Z-U),O=-Z*U/(Z-U);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+q);return Y[0]=X,Y[4]=0,Y[8]=W,Y[12]=0,Y[1]=0,Y[5]=N,Y[9]=F,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=E,Y[14]=O,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,K,U,Z,q=2000){let Y=this.elements,X=1/(Q-J),N=1/($-K),W=1/(Z-U),F=(Q+J)*X,E=($+K)*N,O,V;if(q===2000)O=(Z+U)*W,V=-2*W;else if(q===2001)O=U*W,V=-1*W;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+q);return Y[0]=2*X,Y[4]=0,Y[8]=0,Y[12]=-F,Y[1]=0,Y[5]=2*N,Y[9]=0,Y[13]=-E,Y[2]=0,Y[6]=0,Y[10]=V,Y[14]=-O,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var oJ=new A,W6=new L8,bq=new A(0,0,0),xq=new A(1,1,1),qJ=new A,LQ=new A,i9=new A,KZ=new L8,UZ=new r9;class O6{constructor(J=0,Q=0,$=0,K=O6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,U=K[0],Z=K[4],q=K[8],Y=K[1],X=K[5],N=K[9],W=K[2],F=K[6],E=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(N8(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(-N,E),this._z=Math.atan2(-Z,U);else this._x=Math.atan2(F,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-N8(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(q,E),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-W,U),this._z=0;break;case"ZXY":if(this._x=Math.asin(N8(F,-1,1)),Math.abs(F)<0.9999999)this._y=Math.atan2(-W,E),this._z=Math.atan2(-Z,X);else this._y=0,this._z=Math.atan2(Y,U);break;case"ZYX":if(this._y=Math.asin(-N8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(F,E),this._z=Math.atan2(Y,U);else this._x=0,this._z=Math.atan2(-Z,X);break;case"YZX":if(this._z=Math.asin(N8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-N,X),this._y=Math.atan2(-W,U);else this._x=0,this._y=Math.atan2(q,E);break;case"XZY":if(this._z=Math.asin(-N8(Z,-1,1)),Math.abs(Z)<0.9999999)this._x=Math.atan2(F,X),this._y=Math.atan2(q,U);else this._x=Math.atan2(-N,E),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return KZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(KZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return UZ.setFromEuler(this),this.setFromQuaternion(UZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}O6.DEFAULT_ORDER="XYZ";class q${constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var hq=0,ZZ=new A,aJ=new r9,x6=new L8,BQ=new A,b7=new A,gq=new A,pq=new r9,qZ=new A(1,0,0),YZ=new A(0,1,0),NZ=new A(0,0,1),XZ={type:"added"},mq={type:"removed"},rJ={type:"childadded",child:null},c$={type:"childremoved",child:null};class Q9 extends n6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:hq++}),this.uuid=wJ(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Q9.DEFAULT_UP.clone();let J=new A,Q=new O6,$=new r9,K=new A(1,1,1);function U(){$.setFromEuler(Q,!1)}function Z(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(U),$._onChange(Z),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new L8},normalMatrix:{value:new q8}}),this.matrix=new L8,this.matrixWorld=new L8,this.matrixAutoUpdate=Q9.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Q9.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new q$,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return aJ.setFromAxisAngle(J,Q),this.quaternion.multiply(aJ),this}rotateOnWorldAxis(J,Q){return aJ.setFromAxisAngle(J,Q),this.quaternion.premultiply(aJ),this}rotateX(J){return this.rotateOnAxis(qZ,J)}rotateY(J){return this.rotateOnAxis(YZ,J)}rotateZ(J){return this.rotateOnAxis(NZ,J)}translateOnAxis(J,Q){return ZZ.copy(J).applyQuaternion(this.quaternion),this.position.add(ZZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(qZ,J)}translateY(J){return this.translateOnAxis(YZ,J)}translateZ(J){return this.translateOnAxis(NZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(x6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)BQ.copy(J);else BQ.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),b7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)x6.lookAt(b7,BQ,this.up);else x6.lookAt(BQ,b7,this.up);if(this.quaternion.setFromRotationMatrix(x6),K)x6.extractRotation(K.matrixWorld),aJ.setFromRotationMatrix(x6),this.quaternion.premultiply(aJ.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(XZ),rJ.child=J,this.dispatchEvent(rJ),rJ.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(mq),c$.child=J,this.dispatchEvent(c$),c$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),x6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),x6.multiply(J.parent.matrixWorld);return J.applyMatrix4(x6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(XZ),rJ.child=J,this.dispatchEvent(rJ),rJ.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let Z=this.children[$].getObjectByProperty(J,Q);if(Z!==void 0)return Z}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let U=0,Z=K.length;U<Z;U++)K[U].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(b7,J,gq),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(b7,pq,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let K=this.children;for(let U=0,Z=K.length;U<Z;U++)K[U].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,this.name!=="")K.name=this.name;if(this.castShadow===!0)K.castShadow=!0;if(this.receiveShadow===!0)K.receiveShadow=!0;if(this.visible===!1)K.visible=!1;if(this.frustumCulled===!1)K.frustumCulled=!1;if(this.renderOrder!==0)K.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.matrixAutoUpdate===!1)K.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.visibility=this._visibility,K.active=this._active,K.bounds=this._bounds.map((q)=>({boxInitialized:q.boxInitialized,boxMin:q.box.min.toArray(),boxMax:q.box.max.toArray(),sphereInitialized:q.sphereInitialized,sphereRadius:q.sphere.radius,sphereCenter:q.sphere.center.toArray()})),K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.geometryCount=this._geometryCount,K.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere={center:K.boundingSphere.center.toArray(),radius:K.boundingSphere.radius};if(this.boundingBox!==null)K.boundingBox={min:K.boundingBox.min.toArray(),max:K.boundingBox.max.toArray()}}function U(q,Y){if(q[Y.uuid]===void 0)q[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=U(J.geometries,this.geometry);let q=this.geometry.parameters;if(q!==void 0&&q.shapes!==void 0){let Y=q.shapes;if(Array.isArray(Y))for(let X=0,N=Y.length;X<N;X++){let W=Y[X];U(J.shapes,W)}else U(J.shapes,Y)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)U(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let q=[];for(let Y=0,X=this.material.length;Y<X;Y++)q.push(U(J.materials,this.material[Y]));K.material=q}else K.material=U(J.materials,this.material);if(this.children.length>0){K.children=[];for(let q=0;q<this.children.length;q++)K.children.push(this.children[q].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let q=0;q<this.animations.length;q++){let Y=this.animations[q];K.animations.push(U(J.animations,Y))}}if(Q){let q=Z(J.geometries),Y=Z(J.materials),X=Z(J.textures),N=Z(J.images),W=Z(J.shapes),F=Z(J.skeletons),E=Z(J.animations),O=Z(J.nodes);if(q.length>0)$.geometries=q;if(Y.length>0)$.materials=Y;if(X.length>0)$.textures=X;if(N.length>0)$.images=N;if(W.length>0)$.shapes=W;if(F.length>0)$.skeletons=F;if(E.length>0)$.animations=E;if(O.length>0)$.nodes=O}return $.object=K,$;function Z(q){let Y=[];for(let X in q){let N=q[X];delete N.metadata,Y.push(N)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}}Q9.DEFAULT_UP=new A(0,1,0);Q9.DEFAULT_MATRIX_AUTO_UPDATE=!0;Q9.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var E6=new A,h6=new A,n$=new A,g6=new A,tJ=new A,eJ=new A,WZ=new A,s$=new A,i$=new A,o$=new A,a$=new S8,r$=new S8,t$=new S8;class K6{constructor(J=new A,Q=new A,$=new A){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),E6.subVectors(J,Q),K.cross(E6);let U=K.lengthSq();if(U>0)return K.multiplyScalar(1/Math.sqrt(U));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,U){E6.subVectors(K,Q),h6.subVectors($,Q),n$.subVectors(J,Q);let Z=E6.dot(E6),q=E6.dot(h6),Y=E6.dot(n$),X=h6.dot(h6),N=h6.dot(n$),W=Z*X-q*q;if(W===0)return U.set(0,0,0),null;let F=1/W,E=(X*Y-q*N)*F,O=(Z*N-q*Y)*F;return U.set(1-E-O,O,E)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,g6)===null)return!1;return g6.x>=0&&g6.y>=0&&g6.x+g6.y<=1}static getInterpolation(J,Q,$,K,U,Z,q,Y){if(this.getBarycoord(J,Q,$,K,g6)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(U,g6.x),Y.addScaledVector(Z,g6.y),Y.addScaledVector(q,g6.z),Y}static getInterpolatedAttribute(J,Q,$,K,U,Z){return a$.setScalar(0),r$.setScalar(0),t$.setScalar(0),a$.fromBufferAttribute(J,Q),r$.fromBufferAttribute(J,$),t$.fromBufferAttribute(J,K),Z.setScalar(0),Z.addScaledVector(a$,U.x),Z.addScaledVector(r$,U.y),Z.addScaledVector(t$,U.z),Z}static isFrontFacing(J,Q,$,K){return E6.subVectors($,Q),h6.subVectors(J,Q),E6.cross(h6).dot(K)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return E6.subVectors(this.c,this.b),h6.subVectors(this.a,this.b),E6.cross(h6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return K6.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return K6.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,U){return K6.getInterpolation(J,this.a,this.b,this.c,Q,$,K,U)}containsPoint(J){return K6.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return K6.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,U=this.c,Z,q;tJ.subVectors(K,$),eJ.subVectors(U,$),s$.subVectors(J,$);let Y=tJ.dot(s$),X=eJ.dot(s$);if(Y<=0&&X<=0)return Q.copy($);i$.subVectors(J,K);let N=tJ.dot(i$),W=eJ.dot(i$);if(N>=0&&W<=N)return Q.copy(K);let F=Y*W-N*X;if(F<=0&&Y>=0&&N<=0)return Z=Y/(Y-N),Q.copy($).addScaledVector(tJ,Z);o$.subVectors(J,U);let E=tJ.dot(o$),O=eJ.dot(o$);if(O>=0&&E<=O)return Q.copy(U);let V=E*X-Y*O;if(V<=0&&X>=0&&O<=0)return q=X/(X-O),Q.copy($).addScaledVector(eJ,q);let G=N*O-E*W;if(G<=0&&W-N>=0&&E-O>=0)return WZ.subVectors(U,K),q=(W-N)/(W-N+(E-O)),Q.copy(K).addScaledVector(WZ,q);let H=1/(G+V+F);return Z=V*H,q=F*H,Q.copy($).addScaledVector(tJ,Z).addScaledVector(eJ,q)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var A1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},YJ={h:0,s:0,l:0},CQ={h:0,s:0,l:0};function e$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class D8{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,z8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,K=z8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,z8.toWorkingColorSpace(this,K),this}setHSL(J,Q,$,K=z8.workingColorSpace){if(J=eK(J,1),Q=N8(Q,0,1),$=N8($,0,1),Q===0)this.r=this.g=this.b=$;else{let U=$<=0.5?$*(1+Q):$+Q-$*Q,Z=2*$-U;this.r=e$(Z,U,J+0.3333333333333333),this.g=e$(Z,U,J),this.b=e$(Z,U,J-0.3333333333333333)}return z8.toWorkingColorSpace(this,K),this}setStyle(J,Q="srgb"){function $(U){if(U===void 0)return;if(parseFloat(U)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let U,Z=K[1],q=K[2];switch(Z){case"rgb":case"rgba":if(U=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(U[4]),this.setRGB(Math.min(255,parseInt(U[1],10))/255,Math.min(255,parseInt(U[2],10))/255,Math.min(255,parseInt(U[3],10))/255,Q);if(U=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(U[4]),this.setRGB(Math.min(100,parseInt(U[1],10))/100,Math.min(100,parseInt(U[2],10))/100,Math.min(100,parseInt(U[3],10))/100,Q);break;case"hsl":case"hsla":if(U=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(U[4]),this.setHSL(parseFloat(U[1])/360,parseFloat(U[2])/100,parseFloat(U[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let U=K[1],Z=U.length;if(Z===3)return this.setRGB(parseInt(U.charAt(0),16)/15,parseInt(U.charAt(1),16)/15,parseInt(U.charAt(2),16)/15,Q);else if(Z===6)return this.setHex(parseInt(U,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=A1[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=u6(J.r),this.g=u6(J.g),this.b=u6(J.b),this}copyLinearToSRGB(J){return this.r=Z7(J.r),this.g=Z7(J.g),this.b=Z7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return z8.fromWorkingColorSpace(w9.copy(this),J),Math.round(N8(w9.r*255,0,255))*65536+Math.round(N8(w9.g*255,0,255))*256+Math.round(N8(w9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=z8.workingColorSpace){z8.fromWorkingColorSpace(w9.copy(this),Q);let{r:$,g:K,b:U}=w9,Z=Math.max($,K,U),q=Math.min($,K,U),Y,X,N=(q+Z)/2;if(q===Z)Y=0,X=0;else{let W=Z-q;switch(X=N<=0.5?W/(Z+q):W/(2-Z-q),Z){case $:Y=(K-U)/W+(K<U?6:0);break;case K:Y=(U-$)/W+2;break;case U:Y=($-K)/W+4;break}Y/=6}return J.h=Y,J.s=X,J.l=N,J}getRGB(J,Q=z8.workingColorSpace){return z8.fromWorkingColorSpace(w9.copy(this),Q),J.r=w9.r,J.g=w9.g,J.b=w9.b,J}getStyle(J="srgb"){z8.fromWorkingColorSpace(w9.copy(this),J);let{r:Q,g:$,b:K}=w9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(YJ),this.setHSL(YJ.h+J,YJ.s+Q,YJ.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(YJ),J.getHSL(CQ);let $=p7(YJ.h,CQ.h,Q),K=p7(YJ.s,CQ.s,Q),U=p7(YJ.l,CQ.l,Q);return this.setHSL($,K,U),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,U=J.elements;return this.r=U[0]*Q+U[3]*$+U[6]*K,this.g=U[1]*Q+U[4]*$+U[7]*K,this.b=U[2]*Q+U[5]*$+U[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var w9=new D8;D8.NAMES=A1;var uq=0;class yJ extends n6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:uq++}),this.uuid=wJ(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new D8(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(U){let Z=[];for(let q in U){let Y=U[q];delete Y.metadata,Z.push(Y)}return Z}if(Q){let U=K(J.textures),Z=K(J.images);if(U.length>0)$.textures=U;if(Z.length>0)$.images=Z}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=new Array(K);for(let U=0;U!==K;++U)$[U]=Q[U].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class g9 extends yJ{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new D8(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new O6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var m6=dq();function dq(){let J=new ArrayBuffer(4),Q=new Float32Array(J),$=new Uint32Array(J),K=new Uint32Array(512),U=new Uint32Array(512);for(let X=0;X<256;++X){let N=X-127;if(N<-27)K[X]=0,K[X|256]=32768,U[X]=24,U[X|256]=24;else if(N<-14)K[X]=1024>>-N-14,K[X|256]=1024>>-N-14|32768,U[X]=-N-1,U[X|256]=-N-1;else if(N<=15)K[X]=N+15<<10,K[X|256]=N+15<<10|32768,U[X]=13,U[X|256]=13;else if(N<128)K[X]=31744,K[X|256]=64512,U[X]=24,U[X|256]=24;else K[X]=31744,K[X|256]=64512,U[X]=13,U[X|256]=13}let Z=new Uint32Array(2048),q=new Uint32Array(64),Y=new Uint32Array(64);for(let X=1;X<1024;++X){let N=X<<13,W=0;while((N&8388608)===0)N<<=1,W-=8388608;N&=-8388609,W+=947912704,Z[X]=N|W}for(let X=1024;X<2048;++X)Z[X]=939524096+(X-1024<<13);for(let X=1;X<31;++X)q[X]=X<<23;q[31]=1199570944,q[32]=2147483648;for(let X=33;X<63;++X)q[X]=2147483648+(X-32<<23);q[63]=3347054592;for(let X=1;X<64;++X)if(X!==32)Y[X]=1024;return{floatView:Q,uint32View:$,baseTable:K,shiftTable:U,mantissaTable:Z,exponentTable:q,offsetTable:Y}}function lq(J){if(Math.abs(J)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");J=N8(J,-65504,65504),m6.floatView[0]=J;let Q=m6.uint32View[0],$=Q>>23&511;return m6.baseTable[$]+((Q&8388607)>>m6.shiftTable[$])}function cq(J){let Q=J>>10;return m6.uint32View[0]=m6.mantissaTable[m6.offsetTable[Q]+(J&1023)]+m6.exponentTable[Q],m6.floatView[0]}var H7={toHalfFloat:lq,fromHalfFloat:cq},W9=new A,PQ=new k0;class h9{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,U=this.itemSize;K<U;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)PQ.fromBufferAttribute(this,Q),PQ.applyMatrix3(J),this.setXY(Q,PQ.x,PQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)W9.fromBufferAttribute(this,Q),W9.applyMatrix3(J),this.setXYZ(Q,W9.x,W9.y,W9.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)W9.fromBufferAttribute(this,Q),W9.applyMatrix4(J),this.setXYZ(Q,W9.x,W9.y,W9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)W9.fromBufferAttribute(this,Q),W9.applyNormalMatrix(J),this.setXYZ(Q,W9.x,W9.y,W9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)W9.fromBufferAttribute(this,Q),W9.transformDirection(J),this.setXYZ(Q,W9.x,W9.y,W9.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=K7($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=f9($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=K7(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=f9(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=K7(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=f9(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=K7(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=f9(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=K7(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=f9(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=f9(Q,this.array),$=f9($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=f9(Q,this.array),$=f9($,this.array),K=f9(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,U){if(J*=this.itemSize,this.normalized)Q=f9(Q,this.array),$=f9($,this.array),K=f9(K,this.array),U=f9(U,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=U,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class Y$ extends h9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class N$ extends h9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class O8 extends h9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var nq=0,$6=new L8,JK=new Q9,J7=new A,o9=new jJ,x7=new jJ,_9=new A;class E9 extends n6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nq++}),this.uuid=wJ(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((JU(J))?N$:Y$)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let U=new q8().getNormalMatrix(J);$.applyNormalMatrix(U),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return $6.makeRotationFromQuaternion(J),this.applyMatrix4($6),this}rotateX(J){return $6.makeRotationX(J),this.applyMatrix4($6),this}rotateY(J){return $6.makeRotationY(J),this.applyMatrix4($6),this}rotateZ(J){return $6.makeRotationZ(J),this.applyMatrix4($6),this}translate(J,Q,$){return $6.makeTranslation(J,Q,$),this.applyMatrix4($6),this}scale(J,Q,$){return $6.makeScale(J,Q,$),this.applyMatrix4($6),this}lookAt(J){return JK.lookAt(J),JK.updateMatrix(),this.applyMatrix4(JK.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(J7).negate(),this.translate(J7.x,J7.y,J7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,U=J.length;K<U;K++){let Z=J[K];$.push(Z.x,Z.y,Z.z||0)}this.setAttribute("position",new O8($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let U=J[K];Q.setXYZ(K,U.x,U.y,U.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new jJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let U=Q[$];if(o9.setFromBufferAttribute(U),this.morphTargetsRelative)_9.addVectors(this.boundingBox.min,o9.min),this.boundingBox.expandByPoint(_9),_9.addVectors(this.boundingBox.max,o9.max),this.boundingBox.expandByPoint(_9);else this.boundingBox.expandByPoint(o9.min),this.boundingBox.expandByPoint(o9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new JQ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(J){let $=this.boundingSphere.center;if(o9.setFromBufferAttribute(J),Q)for(let U=0,Z=Q.length;U<Z;U++){let q=Q[U];if(x7.setFromBufferAttribute(q),this.morphTargetsRelative)_9.addVectors(o9.min,x7.min),o9.expandByPoint(_9),_9.addVectors(o9.max,x7.max),o9.expandByPoint(_9);else o9.expandByPoint(x7.min),o9.expandByPoint(x7.max)}o9.getCenter($);let K=0;for(let U=0,Z=J.count;U<Z;U++)_9.fromBufferAttribute(J,U),K=Math.max(K,$.distanceToSquared(_9));if(Q)for(let U=0,Z=Q.length;U<Z;U++){let q=Q[U],Y=this.morphTargetsRelative;for(let X=0,N=q.count;X<N;X++){if(_9.fromBufferAttribute(q,X),Y)J7.fromBufferAttribute(J,X),_9.add(J7);K=Math.max(K,$.distanceToSquared(_9))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:U}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new h9(new Float32Array(4*$.count),4));let Z=this.getAttribute("tangent"),q=[],Y=[];for(let L=0;L<$.count;L++)q[L]=new A,Y[L]=new A;let X=new A,N=new A,W=new A,F=new k0,E=new k0,O=new k0,V=new A,G=new A;function H(L,T,M){X.fromBufferAttribute($,L),N.fromBufferAttribute($,T),W.fromBufferAttribute($,M),F.fromBufferAttribute(U,L),E.fromBufferAttribute(U,T),O.fromBufferAttribute(U,M),N.sub(X),W.sub(X),E.sub(F),O.sub(F);let k=1/(E.x*O.y-O.x*E.y);if(!isFinite(k))return;V.copy(N).multiplyScalar(O.y).addScaledVector(W,-E.y).multiplyScalar(k),G.copy(W).multiplyScalar(E.x).addScaledVector(N,-O.x).multiplyScalar(k),q[L].add(V),q[T].add(V),q[M].add(V),Y[L].add(G),Y[T].add(G),Y[M].add(G)}let D=this.groups;if(D.length===0)D=[{start:0,count:J.count}];for(let L=0,T=D.length;L<T;++L){let M=D[L],k=M.start,w=M.count;for(let b=k,f=k+w;b<f;b+=3)H(J.getX(b+0),J.getX(b+1),J.getX(b+2))}let _=new A,R=new A,z=new A,C=new A;function I(L){z.fromBufferAttribute(K,L),C.copy(z);let T=q[L];_.copy(T),_.sub(z.multiplyScalar(z.dot(T))).normalize(),R.crossVectors(C,T);let k=R.dot(Y[L])<0?-1:1;Z.setXYZW(L,_.x,_.y,_.z,k)}for(let L=0,T=D.length;L<T;++L){let M=D[L],k=M.start,w=M.count;for(let b=k,f=k+w;b<f;b+=3)I(J.getX(b+0)),I(J.getX(b+1)),I(J.getX(b+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new h9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let F=0,E=$.count;F<E;F++)$.setXYZ(F,0,0,0);let K=new A,U=new A,Z=new A,q=new A,Y=new A,X=new A,N=new A,W=new A;if(J)for(let F=0,E=J.count;F<E;F+=3){let O=J.getX(F+0),V=J.getX(F+1),G=J.getX(F+2);K.fromBufferAttribute(Q,O),U.fromBufferAttribute(Q,V),Z.fromBufferAttribute(Q,G),N.subVectors(Z,U),W.subVectors(K,U),N.cross(W),q.fromBufferAttribute($,O),Y.fromBufferAttribute($,V),X.fromBufferAttribute($,G),q.add(N),Y.add(N),X.add(N),$.setXYZ(O,q.x,q.y,q.z),$.setXYZ(V,Y.x,Y.y,Y.z),$.setXYZ(G,X.x,X.y,X.z)}else for(let F=0,E=Q.count;F<E;F+=3)K.fromBufferAttribute(Q,F+0),U.fromBufferAttribute(Q,F+1),Z.fromBufferAttribute(Q,F+2),N.subVectors(Z,U),W.subVectors(K,U),N.cross(W),$.setXYZ(F+0,N.x,N.y,N.z),$.setXYZ(F+1,N.x,N.y,N.z),$.setXYZ(F+2,N.x,N.y,N.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)_9.fromBufferAttribute(J,Q),_9.normalize(),J.setXYZ(Q,_9.x,_9.y,_9.z)}toNonIndexed(){function J(q,Y){let{array:X,itemSize:N,normalized:W}=q,F=new X.constructor(Y.length*N),E=0,O=0;for(let V=0,G=Y.length;V<G;V++){if(q.isInterleavedBufferAttribute)E=Y[V]*q.data.stride+q.offset;else E=Y[V]*N;for(let H=0;H<N;H++)F[O++]=X[E++]}return new h9(F,N,W)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new E9,$=this.index.array,K=this.attributes;for(let q in K){let Y=K[q],X=J(Y,$);Q.setAttribute(q,X)}let U=this.morphAttributes;for(let q in U){let Y=[],X=U[q];for(let N=0,W=X.length;N<W;N++){let F=X[N],E=J(F,$);Y.push(E)}Q.morphAttributes[q]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let Z=this.groups;for(let q=0,Y=Z.length;q<Y;q++){let X=Z[q];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let X=$[Y];J.data.attributes[Y]=X.toJSON(J.data)}let K={},U=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],N=[];for(let W=0,F=X.length;W<F;W++){let E=X[W];N.push(E.toJSON(J.data))}if(N.length>0)K[Y]=N,U=!0}if(U)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let Z=this.groups;if(Z.length>0)J.data.groups=JSON.parse(JSON.stringify(Z));let q=this.boundingSphere;if(q!==null)J.data.boundingSphere={center:q.center.toArray(),radius:q.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let K=J.attributes;for(let X in K){let N=K[X];this.setAttribute(X,N.clone(Q))}let U=J.morphAttributes;for(let X in U){let N=[],W=U[X];for(let F=0,E=W.length;F<E;F++)N.push(W[F].clone(Q));this.morphAttributes[X]=N}this.morphTargetsRelative=J.morphTargetsRelative;let Z=J.groups;for(let X=0,N=Z.length;X<N;X++){let W=Z[X];this.addGroup(W.start,W.count,W.materialIndex)}let q=J.boundingBox;if(q!==null)this.boundingBox=q.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var EZ=new L8,_J=new QQ,AQ=new JQ,FZ=new A,TQ=new A,wQ=new A,SQ=new A,QK=new A,jQ=new A,OZ=new A,yQ=new A;class y extends Q9{constructor(J=new E9,Q=new g9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let U=0,Z=K.length;U<Z;U++){let q=K[U].name||String(U);this.morphTargetInfluences.push(0),this.morphTargetDictionary[q]=U}}}}getVertexPosition(J,Q){let $=this.geometry,K=$.attributes.position,U=$.morphAttributes.position,Z=$.morphTargetsRelative;Q.fromBufferAttribute(K,J);let q=this.morphTargetInfluences;if(U&&q){jQ.set(0,0,0);for(let Y=0,X=U.length;Y<X;Y++){let N=q[Y],W=U[Y];if(N===0)continue;if(QK.fromBufferAttribute(W,J),Z)jQ.addScaledVector(QK,N);else jQ.addScaledVector(QK.sub(Q),N)}Q.add(jQ)}return Q}raycast(J,Q){let $=this.geometry,K=this.material,U=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(AQ.copy($.boundingSphere),AQ.applyMatrix4(U),_J.copy(J.ray).recast(J.near),AQ.containsPoint(_J.origin)===!1){if(_J.intersectSphere(AQ,FZ)===null)return;if(_J.origin.distanceToSquared(FZ)>(J.far-J.near)**2)return}if(EZ.copy(U).invert(),_J.copy(J.ray).applyMatrix4(EZ),$.boundingBox!==null){if(_J.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,_J)}_computeIntersections(J,Q,$){let K,U=this.geometry,Z=this.material,q=U.index,Y=U.attributes.position,X=U.attributes.uv,N=U.attributes.uv1,W=U.attributes.normal,F=U.groups,E=U.drawRange;if(q!==null)if(Array.isArray(Z))for(let O=0,V=F.length;O<V;O++){let G=F[O],H=Z[G.materialIndex],D=Math.max(G.start,E.start),_=Math.min(q.count,Math.min(G.start+G.count,E.start+E.count));for(let R=D,z=_;R<z;R+=3){let C=q.getX(R),I=q.getX(R+1),L=q.getX(R+2);if(K=vQ(this,H,J,$,X,N,W,C,I,L),K)K.faceIndex=Math.floor(R/3),K.face.materialIndex=G.materialIndex,Q.push(K)}}else{let O=Math.max(0,E.start),V=Math.min(q.count,E.start+E.count);for(let G=O,H=V;G<H;G+=3){let D=q.getX(G),_=q.getX(G+1),R=q.getX(G+2);if(K=vQ(this,Z,J,$,X,N,W,D,_,R),K)K.faceIndex=Math.floor(G/3),Q.push(K)}}else if(Y!==void 0)if(Array.isArray(Z))for(let O=0,V=F.length;O<V;O++){let G=F[O],H=Z[G.materialIndex],D=Math.max(G.start,E.start),_=Math.min(Y.count,Math.min(G.start+G.count,E.start+E.count));for(let R=D,z=_;R<z;R+=3){let C=R,I=R+1,L=R+2;if(K=vQ(this,H,J,$,X,N,W,C,I,L),K)K.faceIndex=Math.floor(R/3),K.face.materialIndex=G.materialIndex,Q.push(K)}}else{let O=Math.max(0,E.start),V=Math.min(Y.count,E.start+E.count);for(let G=O,H=V;G<H;G+=3){let D=G,_=G+1,R=G+2;if(K=vQ(this,Z,J,$,X,N,W,D,_,R),K)K.faceIndex=Math.floor(G/3),Q.push(K)}}}}function sq(J,Q,$,K,U,Z,q,Y){let X;if(Q.side===1)X=K.intersectTriangle(q,Z,U,!0,Y);else X=K.intersectTriangle(U,Z,q,Q.side===0,Y);if(X===null)return null;yQ.copy(Y),yQ.applyMatrix4(J.matrixWorld);let N=$.ray.origin.distanceTo(yQ);if(N<$.near||N>$.far)return null;return{distance:N,point:yQ.clone(),object:J}}function vQ(J,Q,$,K,U,Z,q,Y,X,N){J.getVertexPosition(Y,TQ),J.getVertexPosition(X,wQ),J.getVertexPosition(N,SQ);let W=sq(J,Q,$,K,TQ,wQ,SQ,OZ);if(W){let F=new A;if(K6.getBarycoord(OZ,TQ,wQ,SQ,F),U)W.uv=K6.getInterpolatedAttribute(U,Y,X,N,F,new k0);if(Z)W.uv1=K6.getInterpolatedAttribute(Z,Y,X,N,F,new k0);if(q){if(W.normal=K6.getInterpolatedAttribute(q,Y,X,N,F,new A),W.normal.dot(K.direction)>0)W.normal.multiplyScalar(-1)}let E={a:Y,b:X,c:N,normal:new A,materialIndex:0};K6.getNormal(TQ,wQ,SQ,E.normal),W.face=E,W.barycoord=F}return W}class r extends E9{constructor(J=1,Q=1,$=1,K=1,U=1,Z=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:U,depthSegments:Z};let q=this;K=Math.floor(K),U=Math.floor(U),Z=Math.floor(Z);let Y=[],X=[],N=[],W=[],F=0,E=0;O("z","y","x",-1,-1,$,Q,J,Z,U,0),O("z","y","x",1,-1,$,Q,-J,Z,U,1),O("x","z","y",1,1,J,$,Q,K,Z,2),O("x","z","y",1,-1,J,$,-Q,K,Z,3),O("x","y","z",1,-1,J,Q,$,K,U,4),O("x","y","z",-1,-1,J,Q,-$,K,U,5),this.setIndex(Y),this.setAttribute("position",new O8(X,3)),this.setAttribute("normal",new O8(N,3)),this.setAttribute("uv",new O8(W,2));function O(V,G,H,D,_,R,z,C,I,L,T){let M=R/I,k=z/L,w=R/2,b=z/2,f=C/2,p=I+1,h=L+1,l=0,a=0,c=new A;for(let U0=0;U0<h;U0++){let X0=U0*k-b;for(let O0=0;O0<p;O0++){let D0=O0*M-w;c[V]=D0*D,c[G]=X0*_,c[H]=f,X.push(c.x,c.y,c.z),c[V]=0,c[G]=0,c[H]=C>0?1:-1,N.push(c.x,c.y,c.z),W.push(O0/I),W.push(1-U0/L),l+=1}}for(let U0=0;U0<L;U0++)for(let X0=0;X0<I;X0++){let O0=F+X0+p*U0,D0=F+X0+p*(U0+1),s=F+(X0+1)+p*(U0+1),e=F+(X0+1)+p*U0;Y.push(O0,D0,e),Y.push(D0,s,e),a+=6}q.addGroup(E,a,T),E+=a,F+=l}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function vJ(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let U=J[$][K];if(U&&(U.isColor||U.isMatrix3||U.isMatrix4||U.isVector2||U.isVector3||U.isVector4||U.isTexture||U.isQuaternion))if(U.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=U.clone();else if(Array.isArray(U))Q[$][K]=U.slice();else Q[$][K]=U}}return Q}function S9(J){let Q={};for(let $=0;$<J.length;$++){let K=vJ(J[$]);for(let U in K)Q[U]=K[U]}return Q}function iq(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function UU(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return z8.workingColorSpace}var T1={clone:vJ,merge:S9},oq=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aq=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class P6 extends yJ{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oq,this.fragmentShader=aq,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=vJ(J.uniforms),this.uniformsGroups=iq(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let Z=this.uniforms[K].value;if(Z&&Z.isTexture)Q.uniforms[K]={type:"t",value:Z.toJSON(J).uuid};else if(Z&&Z.isColor)Q.uniforms[K]={type:"c",value:Z.getHex()};else if(Z&&Z.isVector2)Q.uniforms[K]={type:"v2",value:Z.toArray()};else if(Z&&Z.isVector3)Q.uniforms[K]={type:"v3",value:Z.toArray()};else if(Z&&Z.isVector4)Q.uniforms[K]={type:"v4",value:Z.toArray()};else if(Z&&Z.isMatrix3)Q.uniforms[K]={type:"m3",value:Z.toArray()};else if(Z&&Z.isMatrix4)Q.uniforms[K]={type:"m4",value:Z.toArray()};else Q.uniforms[K]={value:Z}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class X$ extends Q9{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new L8,this.projectionMatrix=new L8,this.projectionMatrixInverse=new L8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var NJ=new A,HZ=new k0,DZ=new k0;class I9 extends X${constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=LJ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(g7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return LJ*2*Math.atan(Math.tan(g7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){NJ.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(NJ.x,NJ.y).multiplyScalar(-J/NJ.z),NJ.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(NJ.x,NJ.y).multiplyScalar(-J/NJ.z)}getViewSize(J,Q){return this.getViewBounds(J,HZ,DZ),Q.subVectors(DZ,HZ)}setViewOffset(J,Q,$,K,U,Z){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=U,this.view.height=Z,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(g7*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,U=-0.5*K,Z=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=Z;U+=Z.offsetX*K/Y,Q-=Z.offsetY*$/X,K*=Z.width/Y,$*=Z.height/X}let q=this.filmOffset;if(q!==0)U+=J*q/this.getFilmWidth();this.projectionMatrix.makePerspective(U,U+K,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var Q7=-90,$7=1;class ZU extends Q9{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new I9(Q7,$7,J,Q);K.layers=this.layers,this.add(K);let U=new I9(Q7,$7,J,Q);U.layers=this.layers,this.add(U);let Z=new I9(Q7,$7,J,Q);Z.layers=this.layers,this.add(Z);let q=new I9(Q7,$7,J,Q);q.layers=this.layers,this.add(q);let Y=new I9(Q7,$7,J,Q);Y.layers=this.layers,this.add(Y);let X=new I9(Q7,$7,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,U,Z,q,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),U.up.set(0,0,-1),U.lookAt(0,1,0),Z.up.set(0,0,1),Z.lookAt(0,-1,0),q.up.set(0,1,0),q.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),U.up.set(0,0,1),U.lookAt(0,1,0),Z.up.set(0,0,-1),Z.lookAt(0,-1,0),q.up.set(0,-1,0),q.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[U,Z,q,Y,X,N]=this.children,W=J.getRenderTarget(),F=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,K),J.render(Q,U),J.setRenderTarget($,1,K),J.render(Q,Z),J.setRenderTarget($,2,K),J.render(Q,q),J.setRenderTarget($,3,K),J.render(Q,Y),J.setRenderTarget($,4,K),J.render(Q,X),$.texture.generateMipmaps=V,J.setRenderTarget($,5,K),J.render(Q,N),J.setRenderTarget(W,F,E),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class W$ extends C9{constructor(J,Q,$,K,U,Z,q,Y,X,N){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,K,U,Z,q,Y,X,N);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class qU extends s6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new W$(K,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new r(5,5,5),U=new P6({name:"CubemapFromEquirect",uniforms:vJ($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});U.uniforms.tEquirect.value=Q;let Z=new y(K,U),q=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new ZU(1,10,this).update(J,Z),Q.minFilter=q,Z.geometry.dispose(),Z.material.dispose(),this}clear(J,Q,$,K){let U=J.getRenderTarget();for(let Z=0;Z<6;Z++)J.setRenderTarget(this,Z),J.clear(Q,$,K);J.setRenderTarget(U)}}class $Q{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new D8(J),this.density=Q}clone(){return new $Q(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fJ extends Q9{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new O6,this.environmentIntensity=1,this.environmentRotation=new O6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class YU extends C9{constructor(J=null,Q=1,$=1,K,U,Z,q,Y,X=1003,N=1003,W,F){super(null,Z,q,Y,X,N,K,U,W,F);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var $K=new A,rq=new A,tq=new q8;class F6{constructor(J=new A(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=$K.subVectors($,Q).cross(rq.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta($K),K=this.normal.dot($);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let U=-(J.start.dot(this.normal)+this.constant)/K;if(U<0||U>1)return null;return Q.copy(J.start).addScaledVector($,U)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||tq.getNormalMatrix(J),K=this.coplanarPoint($K).applyMatrix4(J),U=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(U),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var IJ=new JQ,fQ=new A;class KQ{constructor(J=new F6,Q=new F6,$=new F6,K=new F6,U=new F6,Z=new F6){this.planes=[J,Q,$,K,U,Z]}set(J,Q,$,K,U,Z){let q=this.planes;return q[0].copy(J),q[1].copy(Q),q[2].copy($),q[3].copy(K),q[4].copy(U),q[5].copy(Z),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,K=J.elements,U=K[0],Z=K[1],q=K[2],Y=K[3],X=K[4],N=K[5],W=K[6],F=K[7],E=K[8],O=K[9],V=K[10],G=K[11],H=K[12],D=K[13],_=K[14],R=K[15];if($[0].setComponents(Y-U,F-X,G-E,R-H).normalize(),$[1].setComponents(Y+U,F+X,G+E,R+H).normalize(),$[2].setComponents(Y+Z,F+N,G+O,R+D).normalize(),$[3].setComponents(Y-Z,F-N,G-O,R-D).normalize(),$[4].setComponents(Y-q,F-W,G-V,R-_).normalize(),Q===2000)$[5].setComponents(Y+q,F+W,G+V,R+_).normalize();else if(Q===2001)$[5].setComponents(q,W,V,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();IJ.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();IJ.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(IJ)}intersectsSprite(J){return IJ.center.set(0,0,0),IJ.radius=0.7071067811865476,IJ.applyMatrix4(J.matrixWorld),this.intersectsSphere(IJ)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let U=0;U<6;U++)if(Q[U].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(fQ.x=K.normal.x>0?J.max.x:J.min.x,fQ.y=K.normal.y>0?J.max.y:J.min.y,fQ.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(fQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class x0 extends Q9{constructor(){super();this.isGroup=!0,this.type="Group"}}class UQ extends C9{constructor(J,Q,$,K,U,Z,q,Y,X){super(J,Q,$,K,U,Z,q,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class E$ extends C9{constructor(J,Q,$,K,U,Z,q,Y,X,N=1026){if(N!==1026&&N!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&N===1026)$=1014;if($===void 0&&N===1027)$=1020;super(null,K,U,Z,q,Y,N,$,X);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=q!==void 0?q:1003,this.minFilter=Y!==void 0?Y:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class Z6{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),U=0;Q.push(0);for(let Z=1;Z<=J;Z++)$=this.getPoint(Z/J),U+=$.distanceTo(K),Q.push(U),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),K=0,U=$.length,Z;if(Q)Z=Q;else Z=J*$[U-1];let q=0,Y=U-1,X;while(q<=Y)if(K=Math.floor(q+(Y-q)/2),X=$[K]-Z,X<0)q=K+1;else if(X>0)Y=K-1;else{Y=K;break}if(K=Y,$[K]===Z)return K/(U-1);let N=$[K],F=$[K+1]-N,E=(Z-N)/F;return(K+E)/(U-1)}getTangent(J,Q){let K=J-0.0001,U=J+0.0001;if(K<0)K=0;if(U>1)U=1;let Z=this.getPoint(K),q=this.getPoint(U),Y=Q||(Z.isVector2?new k0:new A);return Y.copy(q).sub(Z).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new A,K=[],U=[],Z=[],q=new A,Y=new L8;for(let E=0;E<=J;E++){let O=E/J;K[E]=this.getTangentAt(O,new A)}U[0]=new A,Z[0]=new A;let X=Number.MAX_VALUE,N=Math.abs(K[0].x),W=Math.abs(K[0].y),F=Math.abs(K[0].z);if(N<=X)X=N,$.set(1,0,0);if(W<=X)X=W,$.set(0,1,0);if(F<=X)$.set(0,0,1);q.crossVectors(K[0],$).normalize(),U[0].crossVectors(K[0],q),Z[0].crossVectors(K[0],U[0]);for(let E=1;E<=J;E++){if(U[E]=U[E-1].clone(),Z[E]=Z[E-1].clone(),q.crossVectors(K[E-1],K[E]),q.length()>Number.EPSILON){q.normalize();let O=Math.acos(N8(K[E-1].dot(K[E]),-1,1));U[E].applyMatrix4(Y.makeRotationAxis(q,O))}Z[E].crossVectors(K[E],U[E])}if(Q===!0){let E=Math.acos(N8(U[0].dot(U[J]),-1,1));if(E/=J,K[0].dot(q.crossVectors(U[0],U[J]))>0)E=-E;for(let O=1;O<=J;O++)U[O].applyMatrix4(Y.makeRotationAxis(K[O],E*O)),Z[O].crossVectors(K[O],U[O])}return{tangents:K,normals:U,binormals:Z}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class ZQ extends Z6{constructor(J=0,Q=0,$=1,K=1,U=0,Z=Math.PI*2,q=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=U,this.aEndAngle=Z,this.aClockwise=q,this.aRotation=Y}getPoint(J,Q=new k0){let $=Q,K=Math.PI*2,U=this.aEndAngle-this.aStartAngle,Z=Math.abs(U)<Number.EPSILON;while(U<0)U+=K;while(U>K)U-=K;if(U<Number.EPSILON)if(Z)U=0;else U=K;if(this.aClockwise===!0&&!Z)if(U===K)U=-K;else U=U-K;let q=this.aStartAngle+J*U,Y=this.aX+this.xRadius*Math.cos(q),X=this.aY+this.yRadius*Math.sin(q);if(this.aRotation!==0){let N=Math.cos(this.aRotation),W=Math.sin(this.aRotation),F=Y-this.aX,E=X-this.aY;Y=F*N-E*W+this.aX,X=F*W+E*N+this.aY}return $.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class NU extends ZQ{constructor(J,Q,$,K,U,Z){super(J,Q,$,$,K,U,Z);this.isArcCurve=!0,this.type="ArcCurve"}}function XU(){let J=0,Q=0,$=0,K=0;function U(Z,q,Y,X){J=Z,Q=Y,$=-3*Z+3*q-2*Y-X,K=2*Z-2*q+Y+X}return{initCatmullRom:function(Z,q,Y,X,N){U(q,Y,N*(Y-Z),N*(X-q))},initNonuniformCatmullRom:function(Z,q,Y,X,N,W,F){let E=(q-Z)/N-(Y-Z)/(N+W)+(Y-q)/W,O=(Y-q)/W-(X-q)/(W+F)+(X-Y)/F;E*=W,O*=W,U(q,Y,E,O)},calc:function(Z){let q=Z*Z,Y=q*Z;return J+Q*Z+$*q+K*Y}}}var bQ=new A,KK=new XU,UK=new XU,ZK=new XU;class D7 extends Z6{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new A){let $=Q,K=this.points,U=K.length,Z=(U-(this.closed?0:1))*J,q=Math.floor(Z),Y=Z-q;if(this.closed)q+=q>0?0:(Math.floor(Math.abs(q)/U)+1)*U;else if(Y===0&&q===U-1)q=U-2,Y=1;let X,N;if(this.closed||q>0)X=K[(q-1)%U];else bQ.subVectors(K[0],K[1]).add(K[0]),X=bQ;let W=K[q%U],F=K[(q+1)%U];if(this.closed||q+2<U)N=K[(q+2)%U];else bQ.subVectors(K[U-1],K[U-2]).add(K[U-1]),N=bQ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,O=Math.pow(X.distanceToSquared(W),E),V=Math.pow(W.distanceToSquared(F),E),G=Math.pow(F.distanceToSquared(N),E);if(V<0.0001)V=1;if(O<0.0001)O=V;if(G<0.0001)G=V;KK.initNonuniformCatmullRom(X.x,W.x,F.x,N.x,O,V,G),UK.initNonuniformCatmullRom(X.y,W.y,F.y,N.y,O,V,G),ZK.initNonuniformCatmullRom(X.z,W.z,F.z,N.z,O,V,G)}else if(this.curveType==="catmullrom")KK.initCatmullRom(X.x,W.x,F.x,N.x,this.tension),UK.initCatmullRom(X.y,W.y,F.y,N.y,this.tension),ZK.initCatmullRom(X.z,W.z,F.z,N.z,this.tension);return $.set(KK.calc(Y),UK.calc(Y),ZK.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new A().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function GZ(J,Q,$,K,U){let Z=(K-Q)*0.5,q=(U-$)*0.5,Y=J*J,X=J*Y;return(2*$-2*K+Z+q)*X+(-3*$+3*K-2*Z-q)*Y+Z*J+$}function eq(J,Q){let $=1-J;return $*$*Q}function JY(J,Q){return 2*(1-J)*J*Q}function QY(J,Q){return J*J*Q}function m7(J,Q,$,K){return eq(J,Q)+JY(J,$)+QY(J,K)}function $Y(J,Q){let $=1-J;return $*$*$*Q}function KY(J,Q){let $=1-J;return 3*$*$*J*Q}function UY(J,Q){return 3*(1-J)*J*J*Q}function ZY(J,Q){return J*J*J*Q}function u7(J,Q,$,K,U){return $Y(J,Q)+KY(J,$)+UY(J,K)+ZY(J,U)}class F$ extends Z6{constructor(J=new k0,Q=new k0,$=new k0,K=new k0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new k0){let $=Q,K=this.v0,U=this.v1,Z=this.v2,q=this.v3;return $.set(u7(J,K.x,U.x,Z.x,q.x),u7(J,K.y,U.y,Z.y,q.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class WU extends Z6{constructor(J=new A,Q=new A,$=new A,K=new A){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new A){let $=Q,K=this.v0,U=this.v1,Z=this.v2,q=this.v3;return $.set(u7(J,K.x,U.x,Z.x,q.x),u7(J,K.y,U.y,Z.y,q.y),u7(J,K.z,U.z,Z.z,q.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class O$ extends Z6{constructor(J=new k0,Q=new k0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new k0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new k0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class EU extends Z6{constructor(J=new A,Q=new A){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new A){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class H$ extends Z6{constructor(J=new k0,Q=new k0,$=new k0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new k0){let $=Q,K=this.v0,U=this.v1,Z=this.v2;return $.set(m7(J,K.x,U.x,Z.x),m7(J,K.y,U.y,Z.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class D$ extends Z6{constructor(J=new A,Q=new A,$=new A){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new A){let $=Q,K=this.v0,U=this.v1,Z=this.v2;return $.set(m7(J,K.x,U.x,Z.x),m7(J,K.y,U.y,Z.y),m7(J,K.z,U.z,Z.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class G$ extends Z6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new k0){let $=Q,K=this.points,U=(K.length-1)*J,Z=Math.floor(U),q=U-Z,Y=K[Z===0?Z:Z-1],X=K[Z],N=K[Z>K.length-2?K.length-1:Z+1],W=K[Z>K.length-3?K.length-1:Z+2];return $.set(GZ(q,Y.x,X.x,N.x,W.x),GZ(q,Y.y,X.y,N.y,W.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new k0().fromArray(K))}return this}}var pQ=Object.freeze({__proto__:null,ArcCurve:NU,CatmullRomCurve3:D7,CubicBezierCurve:F$,CubicBezierCurve3:WU,EllipseCurve:ZQ,LineCurve:O$,LineCurve3:EU,QuadraticBezierCurve:H$,QuadraticBezierCurve3:D$,SplineCurve:G$});class FU extends Z6{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pQ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),K=this.getCurveLengths(),U=0;while(U<K.length){if(K[U]>=$){let Z=K[U]-$,q=this.curves[U],Y=q.getLength(),X=Y===0?0:1-Z/Y;return q.getPointAt(X,Q)}U++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,K=this.curves.length;$<K;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let K=0,U=this.curves;K<U.length;K++){let Z=U[K],q=Z.isEllipseCurve?J*2:Z.isLineCurve||Z.isLineCurve3?1:Z.isSplineCurve?J*Z.points.length:J,Y=Z.getPoints(q);for(let X=0;X<Y.length;X++){let N=Y[X];if($&&$.equals(N))continue;Q.push(N),$=N}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(K.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let K=this.curves[Q];J.curves.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(new pQ[K.type]().fromJSON(K))}return this}}class q7 extends FU{constructor(J){super();if(this.type="Path",this.currentPoint=new k0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new O$(this.currentPoint.clone(),new k0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,K){let U=new H$(this.currentPoint.clone(),new k0(J,Q),new k0($,K));return this.curves.push(U),this.currentPoint.set($,K),this}bezierCurveTo(J,Q,$,K,U,Z){let q=new F$(this.currentPoint.clone(),new k0(J,Q),new k0($,K),new k0(U,Z));return this.curves.push(q),this.currentPoint.set(U,Z),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new G$(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,K,U,Z){let q=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+q,Q+Y,$,K,U,Z),this}absarc(J,Q,$,K,U,Z){return this.absellipse(J,Q,$,$,K,U,Z),this}ellipse(J,Q,$,K,U,Z,q,Y){let X=this.currentPoint.x,N=this.currentPoint.y;return this.absellipse(J+X,Q+N,$,K,U,Z,q,Y),this}absellipse(J,Q,$,K,U,Z,q,Y){let X=new ZQ(J,Q,$,K,U,Z,q,Y);if(this.curves.length>0){let W=X.getPoint(0);if(!W.equals(this.currentPoint))this.lineTo(W.x,W.y)}this.curves.push(X);let N=X.getPoint(1);return this.currentPoint.copy(N),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class i6 extends E9{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let U=[],Z=[],q=[],Y=[],X=new A,N=new k0;Z.push(0,0,0),q.push(0,0,1),Y.push(0.5,0.5);for(let W=0,F=3;W<=Q;W++,F+=3){let E=$+W/Q*K;X.x=J*Math.cos(E),X.y=J*Math.sin(E),Z.push(X.x,X.y,X.z),q.push(0,0,1),N.x=(Z[F]/J+1)/2,N.y=(Z[F+1]/J+1)/2,Y.push(N.x,N.y)}for(let W=1;W<=Q;W++)U.push(W,W+1,0);this.setIndex(U),this.setAttribute("position",new O8(Z,3)),this.setAttribute("normal",new O8(q,3)),this.setAttribute("uv",new O8(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new i6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class J8 extends E9{constructor(J=1,Q=1,$=1,K=32,U=1,Z=!1,q=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:U,openEnded:Z,thetaStart:q,thetaLength:Y};let X=this;K=Math.floor(K),U=Math.floor(U);let N=[],W=[],F=[],E=[],O=0,V=[],G=$/2,H=0;if(D(),Z===!1){if(J>0)_(!0);if(Q>0)_(!1)}this.setIndex(N),this.setAttribute("position",new O8(W,3)),this.setAttribute("normal",new O8(F,3)),this.setAttribute("uv",new O8(E,2));function D(){let R=new A,z=new A,C=0,I=(Q-J)/$;for(let L=0;L<=U;L++){let T=[],M=L/U,k=M*(Q-J)+J;for(let w=0;w<=K;w++){let b=w/K,f=b*Y+q,p=Math.sin(f),h=Math.cos(f);z.x=k*p,z.y=-M*$+G,z.z=k*h,W.push(z.x,z.y,z.z),R.set(p,I,h).normalize(),F.push(R.x,R.y,R.z),E.push(b,1-M),T.push(O++)}V.push(T)}for(let L=0;L<K;L++)for(let T=0;T<U;T++){let M=V[T][L],k=V[T+1][L],w=V[T+1][L+1],b=V[T][L+1];if(J>0||T!==0)N.push(M,k,b),C+=3;if(Q>0||T!==U-1)N.push(k,w,b),C+=3}X.addGroup(H,C,0),H+=C}function _(R){let z=O,C=new k0,I=new A,L=0,T=R===!0?J:Q,M=R===!0?1:-1;for(let w=1;w<=K;w++)W.push(0,G*M,0),F.push(0,M,0),E.push(0.5,0.5),O++;let k=O;for(let w=0;w<=K;w++){let f=w/K*Y+q,p=Math.cos(f),h=Math.sin(f);I.x=T*h,I.y=G*M,I.z=T*p,W.push(I.x,I.y,I.z),F.push(0,M,0),C.x=p*0.5+0.5,C.y=h*0.5*M+0.5,E.push(C.x,C.y),O++}for(let w=0;w<K;w++){let b=z+w,f=k+w;if(R===!0)N.push(f,f+1,b);else N.push(f+1,f,b);L+=3}X.addGroup(H,L,R===!0?1:2),H+=L}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new J8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class q9 extends q7{constructor(J){super(J);this.uuid=wJ(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,K=this.holes.length;$<K;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let K=this.holes[Q];J.holes.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(new q7().fromJSON(K))}return this}}var qY={triangulate:function(J,Q,$=2){let K=Q&&Q.length,U=K?Q[0]*$:J.length,Z=w1(J,0,U,$,!0),q=[];if(!Z||Z.next===Z.prev)return q;let Y,X,N,W,F,E,O;if(K)Z=EY(J,Q,Z,$);if(J.length>80*$){Y=N=J[0],X=W=J[1];for(let V=$;V<U;V+=$){if(F=J[V],E=J[V+1],F<Y)Y=F;if(E<X)X=E;if(F>N)N=F;if(E>W)W=E}O=Math.max(N-Y,W-X),O=O!==0?32767/O:0}return l7(Z,q,$,Y,X,O,0),q}};function w1(J,Q,$,K,U){let Z,q;if(U===_Y(J,Q,$,K)>0)for(Z=Q;Z<$;Z+=K)q=VZ(Z,J[Z],J[Z+1],q);else for(Z=$-K;Z>=Q;Z-=K)q=VZ(Z,J[Z],J[Z+1],q);if(q&&V$(q,q.next))n7(q),q=q.next;return q}function BJ(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,K;do if(K=!1,!$.steiner&&(V$($,$.next)||i8($.prev,$,$.next)===0)){if(n7($),$=Q=$.prev,$===$.next)break;K=!0}else $=$.next;while(K||$!==Q);return Q}function l7(J,Q,$,K,U,Z,q){if(!J)return;if(!q&&Z)GY(J,K,U,Z);let Y=J,X,N;while(J.prev!==J.next){if(X=J.prev,N=J.next,Z?NY(J,K,U,Z):YY(J)){Q.push(X.i/$|0),Q.push(J.i/$|0),Q.push(N.i/$|0),n7(J),J=N.next,Y=N.next;continue}if(J=N,J===Y){if(!q)l7(BJ(J),Q,$,K,U,Z,1);else if(q===1)J=XY(BJ(J),Q,$),l7(J,Q,$,K,U,Z,2);else if(q===2)WY(J,Q,$,K,U,Z);break}}}function YY(J){let Q=J.prev,$=J,K=J.next;if(i8(Q,$,K)>=0)return!1;let U=Q.x,Z=$.x,q=K.x,Y=Q.y,X=$.y,N=K.y,W=U<Z?U<q?U:q:Z<q?Z:q,F=Y<X?Y<N?Y:N:X<N?X:N,E=U>Z?U>q?U:q:Z>q?Z:q,O=Y>X?Y>N?Y:N:X>N?X:N,V=K.next;while(V!==Q){if(V.x>=W&&V.x<=E&&V.y>=F&&V.y<=O&&U7(U,Y,Z,X,q,N,V.x,V.y)&&i8(V.prev,V,V.next)>=0)return!1;V=V.next}return!0}function NY(J,Q,$,K){let U=J.prev,Z=J,q=J.next;if(i8(U,Z,q)>=0)return!1;let Y=U.x,X=Z.x,N=q.x,W=U.y,F=Z.y,E=q.y,O=Y<X?Y<N?Y:N:X<N?X:N,V=W<F?W<E?W:E:F<E?F:E,G=Y>X?Y>N?Y:N:X>N?X:N,H=W>F?W>E?W:E:F>E?F:E,D=NK(O,V,Q,$,K),_=NK(G,H,Q,$,K),R=J.prevZ,z=J.nextZ;while(R&&R.z>=D&&z&&z.z<=_){if(R.x>=O&&R.x<=G&&R.y>=V&&R.y<=H&&R!==U&&R!==q&&U7(Y,W,X,F,N,E,R.x,R.y)&&i8(R.prev,R,R.next)>=0)return!1;if(R=R.prevZ,z.x>=O&&z.x<=G&&z.y>=V&&z.y<=H&&z!==U&&z!==q&&U7(Y,W,X,F,N,E,z.x,z.y)&&i8(z.prev,z,z.next)>=0)return!1;z=z.nextZ}while(R&&R.z>=D){if(R.x>=O&&R.x<=G&&R.y>=V&&R.y<=H&&R!==U&&R!==q&&U7(Y,W,X,F,N,E,R.x,R.y)&&i8(R.prev,R,R.next)>=0)return!1;R=R.prevZ}while(z&&z.z<=_){if(z.x>=O&&z.x<=G&&z.y>=V&&z.y<=H&&z!==U&&z!==q&&U7(Y,W,X,F,N,E,z.x,z.y)&&i8(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function XY(J,Q,$){let K=J;do{let U=K.prev,Z=K.next.next;if(!V$(U,Z)&&S1(U,K,K.next,Z)&&c7(U,Z)&&c7(Z,U))Q.push(U.i/$|0),Q.push(K.i/$|0),Q.push(Z.i/$|0),n7(K),n7(K.next),K=J=Z;K=K.next}while(K!==J);return BJ(K)}function WY(J,Q,$,K,U,Z){let q=J;do{let Y=q.next.next;while(Y!==q.prev){if(q.i!==Y.i&&MY(q,Y)){let X=j1(q,Y);q=BJ(q,q.next),X=BJ(X,X.next),l7(q,Q,$,K,U,Z,0),l7(X,Q,$,K,U,Z,0);return}Y=Y.next}q=q.next}while(q!==J)}function EY(J,Q,$,K){let U=[],Z,q,Y,X,N;for(Z=0,q=Q.length;Z<q;Z++){if(Y=Q[Z]*K,X=Z<q-1?Q[Z+1]*K:J.length,N=w1(J,Y,X,K,!1),N===N.next)N.steiner=!0;U.push(RY(N))}U.sort(FY);for(Z=0;Z<U.length;Z++)$=OY(U[Z],$);return $}function FY(J,Q){return J.x-Q.x}function OY(J,Q){let $=HY(J,Q);if(!$)return Q;let K=j1($,J);return BJ(K,K.next),BJ($,$.next)}function HY(J,Q){let $=Q,K=-1/0,U,Z=J.x,q=J.y;do{if(q<=$.y&&q>=$.next.y&&$.next.y!==$.y){let E=$.x+(q-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=Z&&E>K){if(K=E,U=$.x<$.next.x?$:$.next,E===Z)return U}}$=$.next}while($!==Q);if(!U)return null;let Y=U,X=U.x,N=U.y,W=1/0,F;$=U;do{if(Z>=$.x&&$.x>=X&&Z!==$.x&&U7(q<N?Z:K,q,X,N,q<N?K:Z,q,$.x,$.y)){if(F=Math.abs(q-$.y)/(Z-$.x),c7($,J)&&(F<W||F===W&&($.x>U.x||$.x===U.x&&DY(U,$))))U=$,W=F}$=$.next}while($!==Y);return U}function DY(J,Q){return i8(J.prev,J,Q.prev)<0&&i8(Q.next,J,J.next)<0}function GY(J,Q,$,K){let U=J;do{if(U.z===0)U.z=NK(U.x,U.y,Q,$,K);U.prevZ=U.prev,U.nextZ=U.next,U=U.next}while(U!==J);U.prevZ.nextZ=null,U.prevZ=null,VY(U)}function VY(J){let Q,$,K,U,Z,q,Y,X,N=1;do{$=J,J=null,Z=null,q=0;while($){q++,K=$,Y=0;for(Q=0;Q<N;Q++)if(Y++,K=K.nextZ,!K)break;X=N;while(Y>0||X>0&&K){if(Y!==0&&(X===0||!K||$.z<=K.z))U=$,$=$.nextZ,Y--;else U=K,K=K.nextZ,X--;if(Z)Z.nextZ=U;else J=U;U.prevZ=Z,Z=U}$=K}Z.nextZ=null,N*=2}while(q>1);return J}function NK(J,Q,$,K,U){return J=(J-$)*U|0,Q=(Q-K)*U|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function RY(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function U7(J,Q,$,K,U,Z,q,Y){return(U-q)*(Q-Y)>=(J-q)*(Z-Y)&&(J-q)*(K-Y)>=($-q)*(Q-Y)&&($-q)*(Z-Y)>=(U-q)*(K-Y)}function MY(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!zY(J,Q)&&(c7(J,Q)&&c7(Q,J)&&kY(J,Q)&&(i8(J.prev,J,Q.prev)||i8(J,Q.prev,Q))||V$(J,Q)&&i8(J.prev,J,J.next)>0&&i8(Q.prev,Q,Q.next)>0)}function i8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function V$(J,Q){return J.x===Q.x&&J.y===Q.y}function S1(J,Q,$,K){let U=hQ(i8(J,Q,$)),Z=hQ(i8(J,Q,K)),q=hQ(i8($,K,J)),Y=hQ(i8($,K,Q));if(U!==Z&&q!==Y)return!0;if(U===0&&xQ(J,$,Q))return!0;if(Z===0&&xQ(J,K,Q))return!0;if(q===0&&xQ($,J,K))return!0;if(Y===0&&xQ($,Q,K))return!0;return!1}function xQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function hQ(J){return J>0?1:J<0?-1:0}function zY(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&S1($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function c7(J,Q){return i8(J.prev,J,J.next)<0?i8(J,Q,J.next)>=0&&i8(J,J.prev,Q)>=0:i8(J,Q,J.prev)<0||i8(J,J.next,Q)<0}function kY(J,Q){let $=J,K=!1,U=(J.x+Q.x)/2,Z=(J.y+Q.y)/2;do{if($.y>Z!==$.next.y>Z&&$.next.y!==$.y&&U<($.next.x-$.x)*(Z-$.y)/($.next.y-$.y)+$.x)K=!K;$=$.next}while($!==J);return K}function j1(J,Q){let $=new XK(J.i,J.x,J.y),K=new XK(Q.i,Q.x,Q.y),U=J.next,Z=Q.prev;return J.next=Q,Q.prev=J,$.next=U,U.prev=$,K.next=$,$.prev=K,Z.next=K,K.prev=Z,K}function VZ(J,Q,$,K){let U=new XK(J,Q,$);if(!K)U.prev=U,U.next=U;else U.next=K.next,U.prev=K,K.next.prev=U,K.next=U;return U}function n7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function XK(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _Y(J,Q,$,K){let U=0;for(let Z=Q,q=$-K;Z<$;Z+=K)U+=(J[q]-J[Z])*(J[Z+1]+J[q+1]),q=Z;return U}class d6{static area(J){let Q=J.length,$=0;for(let K=Q-1,U=0;U<Q;K=U++)$+=J[K].x*J[U].y-J[U].x*J[K].y;return $*0.5}static isClockWise(J){return d6.area(J)<0}static triangulateShape(J,Q){let $=[],K=[],U=[];RZ(J),MZ($,J);let Z=J.length;Q.forEach(RZ);for(let Y=0;Y<Q.length;Y++)K.push(Z),Z+=Q[Y].length,MZ($,Q[Y]);let q=qY.triangulate($,K);for(let Y=0;Y<q.length;Y+=3)U.push(q.slice(Y,Y+3));return U}}function RZ(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function MZ(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class p9 extends E9{constructor(J=new q9([new k0(0.5,0.5),new k0(-0.5,0.5),new k0(-0.5,-0.5),new k0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,K=[],U=[];for(let q=0,Y=J.length;q<Y;q++){let X=J[q];Z(X)}this.setAttribute("position",new O8(K,3)),this.setAttribute("uv",new O8(U,2)),this.computeVertexNormals();function Z(q){let Y=[],X=Q.curveSegments!==void 0?Q.curveSegments:12,N=Q.steps!==void 0?Q.steps:1,W=Q.depth!==void 0?Q.depth:1,F=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,E=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,O=Q.bevelSize!==void 0?Q.bevelSize:E-0.1,V=Q.bevelOffset!==void 0?Q.bevelOffset:0,G=Q.bevelSegments!==void 0?Q.bevelSegments:3,H=Q.extrudePath,D=Q.UVGenerator!==void 0?Q.UVGenerator:IY,_,R=!1,z,C,I,L;if(H)_=H.getSpacedPoints(N),R=!0,F=!1,z=H.computeFrenetFrames(N,!1),C=new A,I=new A,L=new A;if(!F)G=0,E=0,O=0,V=0;let T=q.extractPoints(X),M=T.shape,k=T.holes;if(!d6.isClockWise(M)){M=M.reverse();for(let t=0,E0=k.length;t<E0;t++){let S=k[t];if(d6.isClockWise(S))k[t]=S.reverse()}}let b=d6.triangulateShape(M,k),f=M;for(let t=0,E0=k.length;t<E0;t++){let S=k[t];M=M.concat(S)}function p(t,E0,S){if(!E0)console.error("THREE.ExtrudeGeometry: vec does not exist");return t.clone().addScaledVector(E0,S)}let h=M.length,l=b.length;function a(t,E0,S){let Y0,N0,w0,Q0=t.x-E0.x,l0=t.y-E0.y,I0=S.x-t.x,h0=S.y-t.y,v=Q0*Q0+l0*l0,B=Q0*h0-l0*I0;if(Math.abs(B)>Number.EPSILON){let n=Math.sqrt(v),Z0=Math.sqrt(I0*I0+h0*h0),W0=E0.x-l0/n,J0=E0.y+Q0/n,s0=S.x-h0/Z0,P0=S.y+I0/Z0,C0=((s0-W0)*h0-(P0-J0)*I0)/(Q0*h0-l0*I0);Y0=W0+Q0*C0-t.x,N0=J0+l0*C0-t.y;let a0=Y0*Y0+N0*N0;if(a0<=2)return new k0(Y0,N0);else w0=Math.sqrt(a0/2)}else{let n=!1;if(Q0>Number.EPSILON){if(I0>Number.EPSILON)n=!0}else if(Q0<-Number.EPSILON){if(I0<-Number.EPSILON)n=!0}else if(Math.sign(l0)===Math.sign(h0))n=!0;if(n)Y0=-l0,N0=Q0,w0=Math.sqrt(v);else Y0=Q0,N0=l0,w0=Math.sqrt(v/2)}return new k0(Y0/w0,N0/w0)}let c=[];for(let t=0,E0=f.length,S=E0-1,Y0=t+1;t<E0;t++,S++,Y0++){if(S===E0)S=0;if(Y0===E0)Y0=0;c[t]=a(f[t],f[S],f[Y0])}let U0=[],X0,O0=c.concat();for(let t=0,E0=k.length;t<E0;t++){let S=k[t];X0=[];for(let Y0=0,N0=S.length,w0=N0-1,Q0=Y0+1;Y0<N0;Y0++,w0++,Q0++){if(w0===N0)w0=0;if(Q0===N0)Q0=0;X0[Y0]=a(S[Y0],S[w0],S[Q0])}U0.push(X0),O0=O0.concat(X0)}for(let t=0;t<G;t++){let E0=t/G,S=E*Math.cos(E0*Math.PI/2),Y0=O*Math.sin(E0*Math.PI/2)+V;for(let N0=0,w0=f.length;N0<w0;N0++){let Q0=p(f[N0],c[N0],Y0);G0(Q0.x,Q0.y,-S)}for(let N0=0,w0=k.length;N0<w0;N0++){let Q0=k[N0];X0=U0[N0];for(let l0=0,I0=Q0.length;l0<I0;l0++){let h0=p(Q0[l0],X0[l0],Y0);G0(h0.x,h0.y,-S)}}}let D0=O+V;for(let t=0;t<h;t++){let E0=F?p(M[t],O0[t],D0):M[t];if(!R)G0(E0.x,E0.y,0);else I.copy(z.normals[0]).multiplyScalar(E0.x),C.copy(z.binormals[0]).multiplyScalar(E0.y),L.copy(_[0]).add(I).add(C),G0(L.x,L.y,L.z)}for(let t=1;t<=N;t++)for(let E0=0;E0<h;E0++){let S=F?p(M[E0],O0[E0],D0):M[E0];if(!R)G0(S.x,S.y,W/N*t);else I.copy(z.normals[t]).multiplyScalar(S.x),C.copy(z.binormals[t]).multiplyScalar(S.y),L.copy(_[t]).add(I).add(C),G0(L.x,L.y,L.z)}for(let t=G-1;t>=0;t--){let E0=t/G,S=E*Math.cos(E0*Math.PI/2),Y0=O*Math.sin(E0*Math.PI/2)+V;for(let N0=0,w0=f.length;N0<w0;N0++){let Q0=p(f[N0],c[N0],Y0);G0(Q0.x,Q0.y,W+S)}for(let N0=0,w0=k.length;N0<w0;N0++){let Q0=k[N0];X0=U0[N0];for(let l0=0,I0=Q0.length;l0<I0;l0++){let h0=p(Q0[l0],X0[l0],Y0);if(!R)G0(h0.x,h0.y,W+S);else G0(h0.x,h0.y+_[N-1].y,_[N-1].x+S)}}}s(),e();function s(){let t=K.length/3;if(F){let E0=0,S=h*E0;for(let Y0=0;Y0<l;Y0++){let N0=b[Y0];K0(N0[2]+S,N0[1]+S,N0[0]+S)}E0=N+G*2,S=h*E0;for(let Y0=0;Y0<l;Y0++){let N0=b[Y0];K0(N0[0]+S,N0[1]+S,N0[2]+S)}}else{for(let E0=0;E0<l;E0++){let S=b[E0];K0(S[2],S[1],S[0])}for(let E0=0;E0<l;E0++){let S=b[E0];K0(S[0]+h*N,S[1]+h*N,S[2]+h*N)}}$.addGroup(t,K.length/3-t,0)}function e(){let t=K.length/3,E0=0;L0(f,E0),E0+=f.length;for(let S=0,Y0=k.length;S<Y0;S++){let N0=k[S];L0(N0,E0),E0+=N0.length}$.addGroup(t,K.length/3-t,1)}function L0(t,E0){let S=t.length;while(--S>=0){let Y0=S,N0=S-1;if(N0<0)N0=t.length-1;for(let w0=0,Q0=N+G*2;w0<Q0;w0++){let l0=h*w0,I0=h*(w0+1),h0=E0+Y0+l0,v=E0+N0+l0,B=E0+N0+I0,n=E0+Y0+I0;H0(h0,v,B,n)}}}function G0(t,E0,S){Y.push(t),Y.push(E0),Y.push(S)}function K0(t,E0,S){g0(t),g0(E0),g0(S);let Y0=K.length/3,N0=D.generateTopUV($,K,Y0-3,Y0-2,Y0-1);f0(N0[0]),f0(N0[1]),f0(N0[2])}function H0(t,E0,S,Y0){g0(t),g0(E0),g0(Y0),g0(E0),g0(S),g0(Y0);let N0=K.length/3,w0=D.generateSideWallUV($,K,N0-6,N0-3,N0-2,N0-1);f0(w0[0]),f0(w0[1]),f0(w0[3]),f0(w0[1]),f0(w0[2]),f0(w0[3])}function g0(t){K.push(Y[t*3+0]),K.push(Y[t*3+1]),K.push(Y[t*3+2])}function f0(t){U.push(t.x),U.push(t.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return LY(Q,$,J)}static fromJSON(J,Q){let $=[];for(let U=0,Z=J.shapes.length;U<Z;U++){let q=Q[J.shapes[U]];$.push(q)}let K=J.options.extrudePath;if(K!==void 0)J.options.extrudePath=new pQ[K.type]().fromJSON(K);return new p9($,J.options)}}var IY={generateTopUV:function(J,Q,$,K,U){let Z=Q[$*3],q=Q[$*3+1],Y=Q[K*3],X=Q[K*3+1],N=Q[U*3],W=Q[U*3+1];return[new k0(Z,q),new k0(Y,X),new k0(N,W)]},generateSideWallUV:function(J,Q,$,K,U,Z){let q=Q[$*3],Y=Q[$*3+1],X=Q[$*3+2],N=Q[K*3],W=Q[K*3+1],F=Q[K*3+2],E=Q[U*3],O=Q[U*3+1],V=Q[U*3+2],G=Q[Z*3],H=Q[Z*3+1],D=Q[Z*3+2];if(Math.abs(Y-W)<Math.abs(q-N))return[new k0(q,1-X),new k0(N,1-F),new k0(E,1-V),new k0(G,1-D)];else return[new k0(Y,1-X),new k0(W,1-F),new k0(O,1-V),new k0(H,1-D)]}};function LY(J,Q,$){if($.shapes=[],Array.isArray(J))for(let K=0,U=J.length;K<U;K++){let Z=J[K];$.shapes.push(Z.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class R8 extends E9{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let U=J/2,Z=Q/2,q=Math.floor($),Y=Math.floor(K),X=q+1,N=Y+1,W=J/q,F=Q/Y,E=[],O=[],V=[],G=[];for(let H=0;H<N;H++){let D=H*F-Z;for(let _=0;_<X;_++){let R=_*W-U;O.push(R,-D,0),V.push(0,0,1),G.push(_/q),G.push(1-H/Y)}}for(let H=0;H<Y;H++)for(let D=0;D<q;D++){let _=D+X*H,R=D+X*(H+1),z=D+1+X*(H+1),C=D+1+X*H;E.push(_,R,C),E.push(R,z,C)}this.setIndex(E),this.setAttribute("position",new O8(O,3)),this.setAttribute("normal",new O8(V,3)),this.setAttribute("uv",new O8(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R8(J.width,J.height,J.widthSegments,J.heightSegments)}}class qQ extends E9{constructor(J=0.5,Q=1,$=32,K=1,U=0,Z=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:K,thetaStart:U,thetaLength:Z},$=Math.max(3,$),K=Math.max(1,K);let q=[],Y=[],X=[],N=[],W=J,F=(Q-J)/K,E=new A,O=new k0;for(let V=0;V<=K;V++){for(let G=0;G<=$;G++){let H=U+G/$*Z;E.x=W*Math.cos(H),E.y=W*Math.sin(H),Y.push(E.x,E.y,E.z),X.push(0,0,1),O.x=(E.x/Q+1)/2,O.y=(E.y/Q+1)/2,N.push(O.x,O.y)}W+=F}for(let V=0;V<K;V++){let G=V*($+1);for(let H=0;H<$;H++){let D=H+G,_=D,R=D+$+1,z=D+$+2,C=D+1;q.push(_,R,C),q.push(R,z,C)}}this.setIndex(q),this.setAttribute("position",new O8(Y,3)),this.setAttribute("normal",new O8(X,3)),this.setAttribute("uv",new O8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new qQ(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class m9 extends E9{constructor(J=new q9([new k0(0,0.5),new k0(-0.5,-0.5),new k0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],K=[],U=[],Z=[],q=0,Y=0;if(Array.isArray(J)===!1)X(J);else for(let N=0;N<J.length;N++)X(J[N]),this.addGroup(q,Y,N),q+=Y,Y=0;this.setIndex($),this.setAttribute("position",new O8(K,3)),this.setAttribute("normal",new O8(U,3)),this.setAttribute("uv",new O8(Z,2));function X(N){let W=K.length/3,F=N.extractPoints(Q),E=F.shape,O=F.holes;if(d6.isClockWise(E)===!1)E=E.reverse();for(let G=0,H=O.length;G<H;G++){let D=O[G];if(d6.isClockWise(D)===!0)O[G]=D.reverse()}let V=d6.triangulateShape(E,O);for(let G=0,H=O.length;G<H;G++){let D=O[G];E=E.concat(D)}for(let G=0,H=E.length;G<H;G++){let D=E[G];K.push(D.x,D.y,0),U.push(0,0,1),Z.push(D.x,D.y)}for(let G=0,H=V.length;G<H;G++){let D=V[G],_=D[0]+W,R=D[1]+W,z=D[2]+W;$.push(_,R,z),Y+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return BY(Q,J)}static fromJSON(J,Q){let $=[];for(let K=0,U=J.shapes.length;K<U;K++){let Z=Q[J.shapes[K]];$.push(Z)}return new m9($,J.curveSegments)}}function BY(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,K=J.length;$<K;$++){let U=J[$];Q.shapes.push(U.uuid)}else Q.shapes.push(J.uuid);return Q}class G7 extends E9{constructor(J=1,Q=32,$=16,K=0,U=Math.PI*2,Z=0,q=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:U,thetaStart:Z,thetaLength:q},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(Z+q,Math.PI),X=0,N=[],W=new A,F=new A,E=[],O=[],V=[],G=[];for(let H=0;H<=$;H++){let D=[],_=H/$,R=0;if(H===0&&Z===0)R=0.5/Q;else if(H===$&&Y===Math.PI)R=-0.5/Q;for(let z=0;z<=Q;z++){let C=z/Q;W.x=-J*Math.cos(K+C*U)*Math.sin(Z+_*q),W.y=J*Math.cos(Z+_*q),W.z=J*Math.sin(K+C*U)*Math.sin(Z+_*q),O.push(W.x,W.y,W.z),F.copy(W).normalize(),V.push(F.x,F.y,F.z),G.push(C+R,1-_),D.push(X++)}N.push(D)}for(let H=0;H<$;H++)for(let D=0;D<Q;D++){let _=N[H][D+1],R=N[H][D],z=N[H+1][D],C=N[H+1][D+1];if(H!==0||Z>0)E.push(_,R,C);if(H!==$-1||Y<Math.PI)E.push(R,z,C)}this.setIndex(E),this.setAttribute("position",new O8(O,3)),this.setAttribute("normal",new O8(V,3)),this.setAttribute("uv",new O8(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new G7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class H6 extends E9{constructor(J=1,Q=0.4,$=12,K=48,U=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:U},$=Math.floor($),K=Math.floor(K);let Z=[],q=[],Y=[],X=[],N=new A,W=new A,F=new A;for(let E=0;E<=$;E++)for(let O=0;O<=K;O++){let V=O/K*U,G=E/$*Math.PI*2;W.x=(J+Q*Math.cos(G))*Math.cos(V),W.y=(J+Q*Math.cos(G))*Math.sin(V),W.z=Q*Math.sin(G),q.push(W.x,W.y,W.z),N.x=J*Math.cos(V),N.y=J*Math.sin(V),F.subVectors(W,N).normalize(),Y.push(F.x,F.y,F.z),X.push(O/K),X.push(E/$)}for(let E=1;E<=$;E++)for(let O=1;O<=K;O++){let V=(K+1)*E+O-1,G=(K+1)*(E-1)+O-1,H=(K+1)*(E-1)+O,D=(K+1)*E+O;Z.push(V,G,D),Z.push(G,H,D)}this.setIndex(Z),this.setAttribute("position",new O8(q,3)),this.setAttribute("normal",new O8(Y,3)),this.setAttribute("uv",new O8(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new H6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class V7 extends E9{constructor(J=new D$(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),Q=64,$=1,K=8,U=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:K,closed:U};let Z=J.computeFrenetFrames(Q,U);this.tangents=Z.tangents,this.normals=Z.normals,this.binormals=Z.binormals;let q=new A,Y=new A,X=new k0,N=new A,W=[],F=[],E=[],O=[];V(),this.setIndex(O),this.setAttribute("position",new O8(W,3)),this.setAttribute("normal",new O8(F,3)),this.setAttribute("uv",new O8(E,2));function V(){for(let _=0;_<Q;_++)G(_);G(U===!1?Q:0),D(),H()}function G(_){N=J.getPointAt(_/Q,N);let R=Z.normals[_],z=Z.binormals[_];for(let C=0;C<=K;C++){let I=C/K*Math.PI*2,L=Math.sin(I),T=-Math.cos(I);Y.x=T*R.x+L*z.x,Y.y=T*R.y+L*z.y,Y.z=T*R.z+L*z.z,Y.normalize(),F.push(Y.x,Y.y,Y.z),q.x=N.x+$*Y.x,q.y=N.y+$*Y.y,q.z=N.z+$*Y.z,W.push(q.x,q.y,q.z)}}function H(){for(let _=1;_<=Q;_++)for(let R=1;R<=K;R++){let z=(K+1)*(_-1)+(R-1),C=(K+1)*_+(R-1),I=(K+1)*_+R,L=(K+1)*(_-1)+R;O.push(z,C,L),O.push(C,I,L)}}function D(){for(let _=0;_<=Q;_++)for(let R=0;R<=K;R++)X.x=_/Q,X.y=R/K,E.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new V7(new pQ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class d0 extends yJ{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new D8(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new D8(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new k0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new O6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class OU extends yJ{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class HU extends yJ{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function gQ(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function CY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class R7{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],U=Q[$-1];$:{J:{let Z;Q:{K:if(!(J<K)){for(let q=$+2;;){if(K===void 0){if(J<U)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===q)break;if(U=K,K=Q[++$],J<K)break J}Z=Q.length;break Q}if(!(J>=U)){let q=Q[1];if(J<q)$=2,U=q;for(let Y=$-2;;){if(U===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(K=U,U=Q[--$-1],J>=U)break J}Z=$,$=0;break Q}break $}while($<Z){let q=$+Z>>>1;if(J<Q[q])Z=q;else $=q+1}if(K=Q[$],U=Q[$-1],U===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,U,K)}return this.interpolate_($,U,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,U=J*K;for(let Z=0;Z!==K;++Z)Q[Z]=$[U+Z];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class DU extends R7{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,U=J-2,Z=J+1,q=K[U],Y=K[Z];if(q===void 0)switch(this.getSettings_().endingStart){case 2401:U=J,q=2*Q-$;break;case 2402:U=K.length-2,q=Q+K[U]-K[U+1];break;default:U=J,q=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:Z=J,Y=2*$-Q;break;case 2402:Z=1,Y=$+K[1]-K[0];break;default:Z=J-1,Y=Q}let X=($-Q)*0.5,N=this.valueSize;this._weightPrev=X/(Q-q),this._weightNext=X/(Y-$),this._offsetPrev=U*N,this._offsetNext=Z*N}interpolate_(J,Q,$,K){let U=this.resultBuffer,Z=this.sampleValues,q=this.valueSize,Y=J*q,X=Y-q,N=this._offsetPrev,W=this._offsetNext,F=this._weightPrev,E=this._weightNext,O=($-Q)/(K-Q),V=O*O,G=V*O,H=-F*G+2*F*V-F*O,D=(1+F)*G+(-1.5-2*F)*V+(-0.5+F)*O+1,_=(-1-E)*G+(1.5+E)*V+0.5*O,R=E*G-E*V;for(let z=0;z!==q;++z)U[z]=H*Z[N+z]+D*Z[X+z]+_*Z[Y+z]+R*Z[W+z];return U}}class GU extends R7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let U=this.resultBuffer,Z=this.sampleValues,q=this.valueSize,Y=J*q,X=Y-q,N=($-Q)/(K-Q),W=1-N;for(let F=0;F!==q;++F)U[F]=Z[X+F]*W+Z[Y+F]*N;return U}}class VU extends R7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class D6{constructor(J,Q,$,K){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=gQ(Q,this.TimeBufferType),this.values=gQ($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:gQ(J.times,Array),values:gQ(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new VU(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new GU(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new DU(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,K=$.length,U=0,Z=K-1;while(U!==K&&$[U]<J)++U;while(Z!==-1&&$[Z]>Q)--Z;if(++Z,U!==0||Z!==K){if(U>=Z)Z=Math.max(Z,1),U=Z-1;let q=this.getValueSize();this.times=$.slice(U,Z),this.values=this.values.slice(U*q,Z*q)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,U=$.length;if(U===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Z=null;for(let q=0;q!==U;q++){let Y=$[q];if(typeof Y==="number"&&isNaN(Y)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,q,Y),J=!1;break}if(Z!==null&&Z>Y){console.error("THREE.KeyframeTrack: Out of order keys.",this,q,Y,Z),J=!1;break}Z=Y}if(K!==void 0){if(CY(K))for(let q=0,Y=K.length;q!==Y;++q){let X=K[q];if(isNaN(X)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,q,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,U=J.length-1,Z=1;for(let q=1;q<U;++q){let Y=!1,X=J[q],N=J[q+1];if(X!==N&&(q!==1||X!==J[0]))if(!K){let W=q*$,F=W-$,E=W+$;for(let O=0;O!==$;++O){let V=Q[W+O];if(V!==Q[F+O]||V!==Q[E+O]){Y=!0;break}}}else Y=!0;if(Y){if(q!==Z){J[Z]=J[q];let W=q*$,F=Z*$;for(let E=0;E!==$;++E)Q[F+E]=Q[W+E]}++Z}}if(U>0){J[Z]=J[U];for(let q=U*$,Y=Z*$,X=0;X!==$;++X)Q[Y+X]=Q[q+X];++Z}if(Z!==J.length)this.times=J.slice(0,Z),this.values=Q.slice(0,Z*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);return K.createInterpolant=this.createInterpolant,K}}D6.prototype.TimeBufferType=Float32Array;D6.prototype.ValueBufferType=Float32Array;D6.prototype.DefaultInterpolation=2301;class bJ extends D6{constructor(J,Q,$){super(J,Q,$)}}bJ.prototype.ValueTypeName="bool";bJ.prototype.ValueBufferType=Array;bJ.prototype.DefaultInterpolation=2300;bJ.prototype.InterpolantFactoryMethodLinear=void 0;bJ.prototype.InterpolantFactoryMethodSmooth=void 0;class RU extends D6{}RU.prototype.ValueTypeName="color";class MU extends D6{}MU.prototype.ValueTypeName="number";class zU extends R7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let U=this.resultBuffer,Z=this.sampleValues,q=this.valueSize,Y=($-Q)/(K-Q),X=J*q;for(let N=X+q;X!==N;X+=4)r9.slerpFlat(U,0,Z,X-q,Z,X,Y);return U}}class R$ extends D6{InterpolantFactoryMethodLinear(J){return new zU(this.times,this.values,this.getValueSize(),J)}}R$.prototype.ValueTypeName="quaternion";R$.prototype.InterpolantFactoryMethodSmooth=void 0;class xJ extends D6{constructor(J,Q,$){super(J,Q,$)}}xJ.prototype.ValueTypeName="string";xJ.prototype.ValueBufferType=Array;xJ.prototype.DefaultInterpolation=2300;xJ.prototype.InterpolantFactoryMethodLinear=void 0;xJ.prototype.InterpolantFactoryMethodSmooth=void 0;class kU extends D6{}kU.prototype.ValueTypeName="vector";var WK={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};class _U{constructor(J,Q,$){let K=this,U=!1,Z=0,q=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(N){if(q++,U===!1){if(K.onStart!==void 0)K.onStart(N,Z,q)}U=!0},this.itemEnd=function(N){if(Z++,K.onProgress!==void 0)K.onProgress(N,Z,q);if(Z===q){if(U=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(N){if(K.onError!==void 0)K.onError(N)},this.resolveURL=function(N){if(Y)return Y(N);return N},this.setURLModifier=function(N){return Y=N,this},this.addHandler=function(N,W){return X.push(N,W),this},this.removeHandler=function(N){let W=X.indexOf(N);if(W!==-1)X.splice(W,2);return this},this.getHandler=function(N){for(let W=0,F=X.length;W<F;W+=2){let E=X[W],O=X[W+1];if(E.global)E.lastIndex=0;if(E.test(N))return O}return null}}}var y1=new _U;class YQ{constructor(J){this.manager=J!==void 0?J:y1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,U){$.load(J,K,Q,U)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}YQ.DEFAULT_MATERIAL_NAME="__DEFAULT";var p6={};class v1 extends Error{constructor(J,Q){super(J);this.response=Q}}class IU extends YQ{constructor(J){super(J)}load(J,Q,$,K){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let U=WK.get(J);if(U!==void 0)return this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(U);this.manager.itemEnd(J)},0),U;if(p6[J]!==void 0){p6[J].push({onLoad:Q,onProgress:$,onError:K});return}p6[J]=[],p6[J].push({onLoad:Q,onProgress:$,onError:K});let Z=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),q=this.mimeType,Y=this.responseType;fetch(Z).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream==="undefined"||X.body===void 0||X.body.getReader===void 0)return X;let N=p6[J],W=X.body.getReader(),F=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),E=F?parseInt(F):0,O=E!==0,V=0,G=new ReadableStream({start(H){D();function D(){W.read().then(({done:_,value:R})=>{if(_)H.close();else{V+=R.byteLength;let z=new ProgressEvent("progress",{lengthComputable:O,loaded:V,total:E});for(let C=0,I=N.length;C<I;C++){let L=N[C];if(L.onProgress)L.onProgress(z)}H.enqueue(R),D()}},(_)=>{H.error(_)})}}});return new Response(G)}else throw new v1(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(Y){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((N)=>{return new DOMParser().parseFromString(N,q)});case"json":return X.json();default:if(q===void 0)return X.text();else{let W=/charset="?([^;"\s]*)"?/i.exec(q),F=W&&W[1]?W[1].toLowerCase():void 0,E=new TextDecoder(F);return X.arrayBuffer().then((O)=>E.decode(O))}}}).then((X)=>{WK.add(J,X);let N=p6[J];delete p6[J];for(let W=0,F=N.length;W<F;W++){let E=N[W];if(E.onLoad)E.onLoad(X)}}).catch((X)=>{let N=p6[J];if(N===void 0)throw this.manager.itemError(J),X;delete p6[J];for(let W=0,F=N.length;W<F;W++){let E=N[W];if(E.onError)E.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}}class M$ extends YQ{constructor(J){super(J)}load(J,Q,$,K){let U=this,Z=new YU,q=new IU(this.manager);return q.setResponseType("arraybuffer"),q.setRequestHeader(this.requestHeader),q.setPath(this.path),q.setWithCredentials(U.withCredentials),q.load(J,function(Y){let X;try{X=U.parse(Y)}catch(N){if(K!==void 0)K(N);else{console.error(N);return}}if(X.image!==void 0)Z.image=X.image;else if(X.data!==void 0)Z.image.width=X.width,Z.image.height=X.height,Z.image.data=X.data;if(Z.wrapS=X.wrapS!==void 0?X.wrapS:1001,Z.wrapT=X.wrapT!==void 0?X.wrapT:1001,Z.magFilter=X.magFilter!==void 0?X.magFilter:1006,Z.minFilter=X.minFilter!==void 0?X.minFilter:1006,Z.anisotropy=X.anisotropy!==void 0?X.anisotropy:1,X.colorSpace!==void 0)Z.colorSpace=X.colorSpace;if(X.flipY!==void 0)Z.flipY=X.flipY;if(X.format!==void 0)Z.format=X.format;if(X.type!==void 0)Z.type=X.type;if(X.mipmaps!==void 0)Z.mipmaps=X.mipmaps,Z.minFilter=1008;if(X.mipmapCount===1)Z.minFilter=1006;if(X.generateMipmaps!==void 0)Z.generateMipmaps=X.generateMipmaps;if(Z.needsUpdate=!0,Q)Q(Z,X)},$,K),Z}}class M7 extends Q9{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new D8(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class z7 extends M7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Q9.DEFAULT_UP),this.updateMatrix(),this.groundColor=new D8(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var qK=new L8,zZ=new A,kZ=new A;class z${constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new k0(512,512),this.map=null,this.mapPass=null,this.matrix=new L8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new KQ,this._frameExtents=new k0(1,1),this._viewportCount=1,this._viewports=[new S8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;zZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(zZ),kZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(kZ),Q.updateMatrixWorld(),qK.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qK),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(qK)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class f1 extends z${constructor(){super(new I9(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=LJ*2*J.angle*this.focus,K=this.mapSize.width/this.mapSize.height,U=J.distance||Q.far;if($!==Q.fov||K!==Q.aspect||U!==Q.far)Q.fov=$,Q.aspect=K,Q.far=U,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class A6 extends M7{constructor(J,Q,$=0,K=Math.PI/3,U=0,Z=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Q9.DEFAULT_UP),this.updateMatrix(),this.target=new Q9,this.distance=$,this.angle=K,this.penumbra=U,this.decay=Z,this.map=null,this.shadow=new f1}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var _Z=new L8,h7=new A,YK=new A;class b1 extends z${constructor(){super(new I9(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new k0(4,2),this._viewportCount=6,this._viewports=[new S8(2,1,1,1),new S8(0,1,1,1),new S8(3,1,1,1),new S8(1,1,1,1),new S8(3,0,1,1),new S8(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,K=this.matrix,U=J.distance||$.far;if(U!==$.far)$.far=U,$.updateProjectionMatrix();h7.setFromMatrixPosition(J.matrixWorld),$.position.copy(h7),YK.copy($.position),YK.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(YK),$.updateMatrixWorld(),K.makeTranslation(-h7.x,-h7.y,-h7.z),_Z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_Z)}}class o6 extends M7{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new b1}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class k$ extends X${constructor(J=-1,Q=1,$=1,K=-1,U=0.1,Z=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=U,this.far=Z,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,U,Z){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=U,this.view.height=Z,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,U=$-J,Z=$+J,q=K+Q,Y=K-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,N=(this.top-this.bottom)/this.view.fullHeight/this.zoom;U+=X*this.view.offsetX,Z=U+X*this.view.width,q-=N*this.view.offsetY,Y=q-N*this.view.height}this.projectionMatrix.makeOrthographic(U,Z,q,Y,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class x1 extends z${constructor(){super(new k$(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class FJ extends M7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Q9.DEFAULT_UP),this.updateMatrix(),this.target=new Q9,this.shadow=new x1}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class LU extends I9{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var BU="\\[\\]\\.:\\/",PY=new RegExp("["+BU+"]","g"),CU="[^"+BU+"]",AY="[^"+BU.replace("\\.","")+"]",TY=/((?:WC+[\/:])*)/.source.replace("WC",CU),wY=/(WCOD+)?/.source.replace("WCOD",AY),SY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",CU),jY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",CU),yY=new RegExp("^"+TY+wY+SY+jY+"$"),vY=["material","materials","bones","map"];class h1{constructor(J,Q,$){let K=$||w8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,U=$.length;K!==U;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class w8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||w8.parseTrackName(Q),this.node=w8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new w8(J,Q,$);else return new w8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(PY,"")}static parseTrackName(J){let Q=yY.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let U=$.nodeName.substring(K+1);if(vY.indexOf(U)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=U}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(U){for(let Z=0;Z<U.length;Z++){let q=U[Z];if(q.name===Q||q.uuid===Q)return q;let Y=$(q.children);if(Y)return Y}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,U=Q.propertyIndex;if(!J)J=w8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let N=0;N<J.length;N++)if(J[N].name===X){X=N;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let Z=J[K];if(Z===void 0){let X=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+X+"."+K+" but it wasn't found.",J);return}let q=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)q=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)q=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(U!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[U]!==void 0)U=J.morphTargetDictionary[U]}Y=this.BindingType.ArrayElement,this.resolvedProperty=Z,this.propertyIndex=U}else if(Z.fromArray!==void 0&&Z.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=Z;else if(Array.isArray(Z))Y=this.BindingType.EntireArray,this.resolvedProperty=Z;else this.propertyName=K;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][q]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}w8.Composite=h1;w8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};w8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};w8.prototype.GetterByBindingType=[w8.prototype._getValue_direct,w8.prototype._getValue_array,w8.prototype._getValue_arrayElement,w8.prototype._getValue_toArray];w8.prototype.SetterByBindingTypeAndVersioning=[[w8.prototype._setValue_direct,w8.prototype._setValue_direct_setNeedsUpdate,w8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[w8.prototype._setValue_array,w8.prototype._setValue_array_setNeedsUpdate,w8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[w8.prototype._setValue_arrayElement,w8.prototype._setValue_arrayElement_setNeedsUpdate,w8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[w8.prototype._setValue_fromArray,w8.prototype._setValue_fromArray_setNeedsUpdate,w8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FO=new Float32Array(1);class NQ{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=N8(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(N8(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class _$ extends n6{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function PU(J,Q,$,K){let U=fY(K);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/U.components*U.byteLength;case 1029:return J*Q/U.components*U.byteLength;case 1030:return J*Q*2/U.components*U.byteLength;case 1031:return J*Q*2/U.components*U.byteLength;case 1022:return J*Q*3/U.components*U.byteLength;case 1023:return J*Q*4/U.components*U.byteLength;case 1033:return J*Q*4/U.components*U.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function fY(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function N5(){let J=null,Q=!1,$=null,K=null;function U(Z,q){$(Z,q),K=J.requestAnimationFrame(U)}return{start:function(){if(Q===!0)return;if($===null)return;K=J.requestAnimationFrame(U),Q=!0},stop:function(){J.cancelAnimationFrame(K),Q=!1},setAnimationLoop:function(Z){$=Z},setContext:function(Z){J=Z}}}function uY(J){let Q=new WeakMap;function $(Y,X){let{array:N,usage:W}=Y,F=N.byteLength,E=J.createBuffer();J.bindBuffer(X,E),J.bufferData(X,N,W),Y.onUploadCallback();let O;if(N instanceof Float32Array)O=J.FLOAT;else if(N instanceof Uint16Array)if(Y.isFloat16BufferAttribute)O=J.HALF_FLOAT;else O=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)O=J.SHORT;else if(N instanceof Uint32Array)O=J.UNSIGNED_INT;else if(N instanceof Int32Array)O=J.INT;else if(N instanceof Int8Array)O=J.BYTE;else if(N instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:E,type:O,bytesPerElement:N.BYTES_PER_ELEMENT,version:Y.version,size:F}}function K(Y,X,N){let{array:W,updateRanges:F}=X;if(J.bindBuffer(N,Y),F.length===0)J.bufferSubData(N,0,W);else{F.sort((O,V)=>O.start-V.start);let E=0;for(let O=1;O<F.length;O++){let V=F[E],G=F[O];if(G.start<=V.start+V.count+1)V.count=Math.max(V.count,G.start+G.count-V.start);else++E,F[E]=G}F.length=E+1;for(let O=0,V=F.length;O<V;O++){let G=F[O];J.bufferSubData(N,G.start*W.BYTES_PER_ELEMENT,W,G.start,G.count)}X.clearUpdateRanges()}X.onUploadCallback()}function U(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function q(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let W=Q.get(Y);if(!W||W.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let N=Q.get(Y);if(N===void 0)Q.set(Y,$(Y,X));else if(N.version<Y.version){if(N.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(N.buffer,Y,X),N.version=Y.version}}return{get:U,remove:Z,update:q}}var dY=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lY=`#ifdef USE_ALPHAHASH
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
#endif`,cY=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iY=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,oY=`#ifdef USE_AOMAP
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
#endif`,aY=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rY=`#ifdef USE_BATCHING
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
#endif`,tY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JN=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QN=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$N=`#ifdef USE_IRIDESCENCE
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
#endif`,KN=`#ifdef USE_BUMPMAP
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
#endif`,UN=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ZN=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qN=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YN=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NN=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,XN=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,WN=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,EN=`#if defined( USE_COLOR_ALPHA )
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
#endif`,FN=`#define PI 3.141592653589793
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
} // validated`,ON=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,HN=`vec3 transformedNormal = objectNormal;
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
#endif`,DN=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,GN=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VN=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RN=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MN="gl_FragColor = linearToOutputTexel( gl_FragColor );",zN=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kN=`#ifdef USE_ENVMAP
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
#endif`,_N=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,IN=`#ifdef USE_ENVMAP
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
#endif`,LN=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,BN=`#ifdef USE_ENVMAP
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
#endif`,CN=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PN=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,AN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wN=`#ifdef USE_GRADIENTMAP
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
}`,SN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vN=`uniform bool receiveShadow;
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
#endif`,fN=`#ifdef USE_ENVMAP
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
#endif`,bN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pN=`PhysicalMaterial material;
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
#endif`,mN=`struct PhysicalMaterial {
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
}`,uN=`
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
#endif`,dN=`#if defined( RE_IndirectDiffuse )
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
#endif`,lN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cN=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nN=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sN=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iN=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tN=`#if defined( USE_POINTS_UV )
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
#endif`,eN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JX=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,QX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$X=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,KX=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UX=`#ifdef USE_MORPHTARGETS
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
#endif`,ZX=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qX=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YX=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,NX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WX=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,EX=`#ifdef USE_NORMALMAP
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
#endif`,FX=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,OX=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HX=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,DX=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GX=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VX=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zX=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_X=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IX=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,LX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CX=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PX=`float getShadowMask() {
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
}`,AX=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,TX=`#ifdef USE_SKINNING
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
#endif`,wX=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SX=`#ifdef USE_SKINNING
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
#endif`,jX=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yX=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vX=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fX=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bX=`#ifdef USE_TRANSMISSION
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
#endif`,xX=`#ifdef USE_TRANSMISSION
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
#endif`,hX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mX=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uX=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dX=`uniform sampler2D t2D;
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
}`,lX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cX=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sX=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iX=`#include <common>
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
}`,oX=`#if DEPTH_PACKING == 3200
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
}`,aX=`#define DISTANCE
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
}`,rX=`#define DISTANCE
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
}`,tX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JW=`uniform float scale;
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
}`,QW=`uniform vec3 diffuse;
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
}`,$W=`#include <common>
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
}`,KW=`uniform vec3 diffuse;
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
}`,UW=`#define LAMBERT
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
}`,ZW=`#define LAMBERT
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
}`,qW=`#define MATCAP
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
}`,YW=`#define MATCAP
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
}`,NW=`#define NORMAL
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
}`,XW=`#define NORMAL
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
}`,WW=`#define PHONG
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
}`,EW=`#define PHONG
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
}`,FW=`#define STANDARD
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
}`,OW=`#define STANDARD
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
}`,HW=`#define TOON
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
}`,DW=`#define TOON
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
}`,GW=`uniform float size;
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
}`,VW=`uniform vec3 diffuse;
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
}`,RW=`#include <common>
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
}`,MW=`uniform vec3 color;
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
}`,zW=`uniform float rotation;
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
}`,kW=`uniform vec3 diffuse;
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
}`,E8={alphahash_fragment:dY,alphahash_pars_fragment:lY,alphamap_fragment:cY,alphamap_pars_fragment:nY,alphatest_fragment:sY,alphatest_pars_fragment:iY,aomap_fragment:oY,aomap_pars_fragment:aY,batching_pars_vertex:rY,batching_vertex:tY,begin_vertex:eY,beginnormal_vertex:JN,bsdfs:QN,iridescence_fragment:$N,bumpmap_pars_fragment:KN,clipping_planes_fragment:UN,clipping_planes_pars_fragment:ZN,clipping_planes_pars_vertex:qN,clipping_planes_vertex:YN,color_fragment:NN,color_pars_fragment:XN,color_pars_vertex:WN,color_vertex:EN,common:FN,cube_uv_reflection_fragment:ON,defaultnormal_vertex:HN,displacementmap_pars_vertex:DN,displacementmap_vertex:GN,emissivemap_fragment:VN,emissivemap_pars_fragment:RN,colorspace_fragment:MN,colorspace_pars_fragment:zN,envmap_fragment:kN,envmap_common_pars_fragment:_N,envmap_pars_fragment:IN,envmap_pars_vertex:LN,envmap_physical_pars_fragment:fN,envmap_vertex:BN,fog_vertex:CN,fog_pars_vertex:PN,fog_fragment:AN,fog_pars_fragment:TN,gradientmap_pars_fragment:wN,lightmap_pars_fragment:SN,lights_lambert_fragment:jN,lights_lambert_pars_fragment:yN,lights_pars_begin:vN,lights_toon_fragment:bN,lights_toon_pars_fragment:xN,lights_phong_fragment:hN,lights_phong_pars_fragment:gN,lights_physical_fragment:pN,lights_physical_pars_fragment:mN,lights_fragment_begin:uN,lights_fragment_maps:dN,lights_fragment_end:lN,logdepthbuf_fragment:cN,logdepthbuf_pars_fragment:nN,logdepthbuf_pars_vertex:sN,logdepthbuf_vertex:iN,map_fragment:oN,map_pars_fragment:aN,map_particle_fragment:rN,map_particle_pars_fragment:tN,metalnessmap_fragment:eN,metalnessmap_pars_fragment:JX,morphinstance_vertex:QX,morphcolor_vertex:$X,morphnormal_vertex:KX,morphtarget_pars_vertex:UX,morphtarget_vertex:ZX,normal_fragment_begin:qX,normal_fragment_maps:YX,normal_pars_fragment:NX,normal_pars_vertex:XX,normal_vertex:WX,normalmap_pars_fragment:EX,clearcoat_normal_fragment_begin:FX,clearcoat_normal_fragment_maps:OX,clearcoat_pars_fragment:HX,iridescence_pars_fragment:DX,opaque_fragment:GX,packing:VX,premultiplied_alpha_fragment:RX,project_vertex:MX,dithering_fragment:zX,dithering_pars_fragment:kX,roughnessmap_fragment:_X,roughnessmap_pars_fragment:IX,shadowmap_pars_fragment:LX,shadowmap_pars_vertex:BX,shadowmap_vertex:CX,shadowmask_pars_fragment:PX,skinbase_vertex:AX,skinning_pars_vertex:TX,skinning_vertex:wX,skinnormal_vertex:SX,specularmap_fragment:jX,specularmap_pars_fragment:yX,tonemapping_fragment:vX,tonemapping_pars_fragment:fX,transmission_fragment:bX,transmission_pars_fragment:xX,uv_pars_fragment:hX,uv_pars_vertex:gX,uv_vertex:pX,worldpos_vertex:mX,background_vert:uX,background_frag:dX,backgroundCube_vert:lX,backgroundCube_frag:cX,cube_vert:nX,cube_frag:sX,depth_vert:iX,depth_frag:oX,distanceRGBA_vert:aX,distanceRGBA_frag:rX,equirect_vert:tX,equirect_frag:eX,linedashed_vert:JW,linedashed_frag:QW,meshbasic_vert:$W,meshbasic_frag:KW,meshlambert_vert:UW,meshlambert_frag:ZW,meshmatcap_vert:qW,meshmatcap_frag:YW,meshnormal_vert:NW,meshnormal_frag:XW,meshphong_vert:WW,meshphong_frag:EW,meshphysical_vert:FW,meshphysical_frag:OW,meshtoon_vert:HW,meshtoon_frag:DW,points_vert:GW,points_frag:VW,shadow_vert:RW,shadow_frag:MW,sprite_vert:zW,sprite_frag:kW},v0={common:{diffuse:{value:new D8(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new q8},alphaMap:{value:null},alphaMapTransform:{value:new q8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q8}},envmap:{envMap:{value:null},envMapRotation:{value:new q8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q8},normalScale:{value:new k0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new D8(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new D8(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q8},alphaTest:{value:0},uvTransform:{value:new q8}},sprite:{diffuse:{value:new D8(16777215)},opacity:{value:1},center:{value:new k0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q8},alphaMap:{value:null},alphaMapTransform:{value:new q8},alphaTest:{value:0}}},T6={basic:{uniforms:S9([v0.common,v0.specularmap,v0.envmap,v0.aomap,v0.lightmap,v0.fog]),vertexShader:E8.meshbasic_vert,fragmentShader:E8.meshbasic_frag},lambert:{uniforms:S9([v0.common,v0.specularmap,v0.envmap,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.fog,v0.lights,{emissive:{value:new D8(0)}}]),vertexShader:E8.meshlambert_vert,fragmentShader:E8.meshlambert_frag},phong:{uniforms:S9([v0.common,v0.specularmap,v0.envmap,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.fog,v0.lights,{emissive:{value:new D8(0)},specular:{value:new D8(1118481)},shininess:{value:30}}]),vertexShader:E8.meshphong_vert,fragmentShader:E8.meshphong_frag},standard:{uniforms:S9([v0.common,v0.envmap,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.roughnessmap,v0.metalnessmap,v0.fog,v0.lights,{emissive:{value:new D8(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:E8.meshphysical_vert,fragmentShader:E8.meshphysical_frag},toon:{uniforms:S9([v0.common,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.gradientmap,v0.fog,v0.lights,{emissive:{value:new D8(0)}}]),vertexShader:E8.meshtoon_vert,fragmentShader:E8.meshtoon_frag},matcap:{uniforms:S9([v0.common,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.fog,{matcap:{value:null}}]),vertexShader:E8.meshmatcap_vert,fragmentShader:E8.meshmatcap_frag},points:{uniforms:S9([v0.points,v0.fog]),vertexShader:E8.points_vert,fragmentShader:E8.points_frag},dashed:{uniforms:S9([v0.common,v0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:E8.linedashed_vert,fragmentShader:E8.linedashed_frag},depth:{uniforms:S9([v0.common,v0.displacementmap]),vertexShader:E8.depth_vert,fragmentShader:E8.depth_frag},normal:{uniforms:S9([v0.common,v0.bumpmap,v0.normalmap,v0.displacementmap,{opacity:{value:1}}]),vertexShader:E8.meshnormal_vert,fragmentShader:E8.meshnormal_frag},sprite:{uniforms:S9([v0.sprite,v0.fog]),vertexShader:E8.sprite_vert,fragmentShader:E8.sprite_frag},background:{uniforms:{uvTransform:{value:new q8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:E8.background_vert,fragmentShader:E8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q8}},vertexShader:E8.backgroundCube_vert,fragmentShader:E8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:E8.cube_vert,fragmentShader:E8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:E8.equirect_vert,fragmentShader:E8.equirect_frag},distanceRGBA:{uniforms:S9([v0.common,v0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:E8.distanceRGBA_vert,fragmentShader:E8.distanceRGBA_frag},shadow:{uniforms:S9([v0.lights,v0.fog,{color:{value:new D8(0)},opacity:{value:1}}]),vertexShader:E8.shadow_vert,fragmentShader:E8.shadow_frag}};T6.physical={uniforms:S9([T6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q8},clearcoatNormalScale:{value:new k0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q8},sheen:{value:0},sheenColor:{value:new D8(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q8},transmissionSamplerSize:{value:new k0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q8},attenuationDistance:{value:0},attenuationColor:{value:new D8(0)},specularColor:{value:new D8(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q8},anisotropyVector:{value:new k0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q8}}]),vertexShader:E8.meshphysical_vert,fragmentShader:E8.meshphysical_frag};var I$={r:0,b:0,g:0},hJ=new O6,_W=new L8;function IW(J,Q,$,K,U,Z,q){let Y=new D8(0),X=Z===!0?0:1,N,W,F=null,E=0,O=null;function V(R){let z=R.isScene===!0?R.background:null;if(z&&z.isTexture)z=(R.backgroundBlurriness>0?$:Q).get(z);return z}function G(R){let z=!1,C=V(R);if(C===null)D(Y,X);else if(C&&C.isColor)D(C,1),z=!0;let I=J.xr.getEnvironmentBlendMode();if(I==="additive")K.buffers.color.setClear(0,0,0,1,q);else if(I==="alpha-blend")K.buffers.color.setClear(0,0,0,0,q);if(J.autoClear||z)K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function H(R,z){let C=V(z);if(C&&(C.isCubeTexture||C.mapping===o7)){if(W===void 0)W=new y(new r(1,1,1),new P6({name:"BackgroundCubeMaterial",uniforms:vJ(T6.backgroundCube.uniforms),vertexShader:T6.backgroundCube.vertexShader,fragmentShader:T6.backgroundCube.fragmentShader,side:b9,depthTest:!1,depthWrite:!1,fog:!1})),W.geometry.deleteAttribute("normal"),W.geometry.deleteAttribute("uv"),W.onBeforeRender=function(I,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(W.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),U.update(W);if(hJ.copy(z.backgroundRotation),hJ.x*=-1,hJ.y*=-1,hJ.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1)hJ.y*=-1,hJ.z*=-1;if(W.material.uniforms.envMap.value=C,W.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,W.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,W.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,W.material.uniforms.backgroundRotation.value.setFromMatrix4(_W.makeRotationFromEuler(hJ)),W.material.toneMapped=z8.getTransfer(C.colorSpace)!==p8,F!==C||E!==C.version||O!==J.toneMapping)W.material.needsUpdate=!0,F=C,E=C.version,O=J.toneMapping;W.layers.enableAll(),R.unshift(W,W.geometry,W.material,0,0,null)}else if(C&&C.isTexture){if(N===void 0)N=new y(new R8(2,2),new P6({name:"BackgroundMaterial",uniforms:vJ(T6.background.uniforms),vertexShader:T6.background.vertexShader,fragmentShader:T6.background.fragmentShader,side:l6,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),Object.defineProperty(N.material,"map",{get:function(){return this.uniforms.t2D.value}}),U.update(N);if(N.material.uniforms.t2D.value=C,N.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,N.material.toneMapped=z8.getTransfer(C.colorSpace)!==p8,C.matrixAutoUpdate===!0)C.updateMatrix();if(N.material.uniforms.uvTransform.value.copy(C.matrix),F!==C||E!==C.version||O!==J.toneMapping)N.material.needsUpdate=!0,F=C,E=C.version,O=J.toneMapping;N.layers.enableAll(),R.unshift(N,N.geometry,N.material,0,0,null)}}function D(R,z){R.getRGB(I$,UU(J)),K.buffers.color.setClear(I$.r,I$.g,I$.b,z,q)}function _(){if(W!==void 0)W.geometry.dispose(),W.material.dispose();if(N!==void 0)N.geometry.dispose(),N.material.dispose()}return{getClearColor:function(){return Y},setClearColor:function(R,z=1){Y.set(R),X=z,D(Y,X)},getClearAlpha:function(){return X},setClearAlpha:function(R){X=R,D(Y,X)},render:G,addToRenderList:H,dispose:_}}function LW(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},U=E(null),Z=U,q=!1;function Y(k,w,b,f,p){let h=!1,l=F(f,b,w);if(Z!==l)Z=l,N(Z.object);if(h=O(k,f,b,p),h)V(k,f,b,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(h||q){if(q=!1,z(k,w,b,f),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function X(){return J.createVertexArray()}function N(k){return J.bindVertexArray(k)}function W(k){return J.deleteVertexArray(k)}function F(k,w,b){let f=b.wireframe===!0,p=K[k.id];if(p===void 0)p={},K[k.id]=p;let h=p[w.id];if(h===void 0)h={},p[w.id]=h;let l=h[f];if(l===void 0)l=E(X()),h[f]=l;return l}function E(k){let w=[],b=[],f=[];for(let p=0;p<$;p++)w[p]=0,b[p]=0,f[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:b,attributeDivisors:f,object:k,attributes:{},index:null}}function O(k,w,b,f){let p=Z.attributes,h=w.attributes,l=0,a=b.getAttributes();for(let c in a)if(a[c].location>=0){let X0=p[c],O0=h[c];if(O0===void 0){if(c==="instanceMatrix"&&k.instanceMatrix)O0=k.instanceMatrix;if(c==="instanceColor"&&k.instanceColor)O0=k.instanceColor}if(X0===void 0)return!0;if(X0.attribute!==O0)return!0;if(O0&&X0.data!==O0.data)return!0;l++}if(Z.attributesNum!==l)return!0;if(Z.index!==f)return!0;return!1}function V(k,w,b,f){let p={},h=w.attributes,l=0,a=b.getAttributes();for(let c in a)if(a[c].location>=0){let X0=h[c];if(X0===void 0){if(c==="instanceMatrix"&&k.instanceMatrix)X0=k.instanceMatrix;if(c==="instanceColor"&&k.instanceColor)X0=k.instanceColor}let O0={};if(O0.attribute=X0,X0&&X0.data)O0.data=X0.data;p[c]=O0,l++}Z.attributes=p,Z.attributesNum=l,Z.index=f}function G(){let k=Z.newAttributes;for(let w=0,b=k.length;w<b;w++)k[w]=0}function H(k){D(k,0)}function D(k,w){let{newAttributes:b,enabledAttributes:f,attributeDivisors:p}=Z;if(b[k]=1,f[k]===0)J.enableVertexAttribArray(k),f[k]=1;if(p[k]!==w)J.vertexAttribDivisor(k,w),p[k]=w}function _(){let{newAttributes:k,enabledAttributes:w}=Z;for(let b=0,f=w.length;b<f;b++)if(w[b]!==k[b])J.disableVertexAttribArray(b),w[b]=0}function R(k,w,b,f,p,h,l){if(l===!0)J.vertexAttribIPointer(k,w,b,p,h);else J.vertexAttribPointer(k,w,b,f,p,h)}function z(k,w,b,f){G();let p=f.attributes,h=b.getAttributes(),l=w.defaultAttributeValues;for(let a in h){let c=h[a];if(c.location>=0){let U0=p[a];if(U0===void 0){if(a==="instanceMatrix"&&k.instanceMatrix)U0=k.instanceMatrix;if(a==="instanceColor"&&k.instanceColor)U0=k.instanceColor}if(U0!==void 0){let{normalized:X0,itemSize:O0}=U0,D0=Q.get(U0);if(D0===void 0)continue;let{buffer:s,type:e,bytesPerElement:L0}=D0,G0=e===J.INT||e===J.UNSIGNED_INT||U0.gpuType===GK;if(U0.isInterleavedBufferAttribute){let K0=U0.data,H0=K0.stride,g0=U0.offset;if(K0.isInstancedInterleavedBuffer){for(let f0=0;f0<c.locationSize;f0++)D(c.location+f0,K0.meshPerAttribute);if(k.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=K0.meshPerAttribute*K0.count}else for(let f0=0;f0<c.locationSize;f0++)H(c.location+f0);J.bindBuffer(J.ARRAY_BUFFER,s);for(let f0=0;f0<c.locationSize;f0++)R(c.location+f0,O0/c.locationSize,e,X0,H0*L0,(g0+O0/c.locationSize*f0)*L0,G0)}else{if(U0.isInstancedBufferAttribute){for(let K0=0;K0<c.locationSize;K0++)D(c.location+K0,U0.meshPerAttribute);if(k.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=U0.meshPerAttribute*U0.count}else for(let K0=0;K0<c.locationSize;K0++)H(c.location+K0);J.bindBuffer(J.ARRAY_BUFFER,s);for(let K0=0;K0<c.locationSize;K0++)R(c.location+K0,O0/c.locationSize,e,X0,O0*L0,O0/c.locationSize*K0*L0,G0)}}else if(l!==void 0){let X0=l[a];if(X0!==void 0)switch(X0.length){case 2:J.vertexAttrib2fv(c.location,X0);break;case 3:J.vertexAttrib3fv(c.location,X0);break;case 4:J.vertexAttrib4fv(c.location,X0);break;default:J.vertexAttrib1fv(c.location,X0)}}}}_()}function C(){T();for(let k in K){let w=K[k];for(let b in w){let f=w[b];for(let p in f)W(f[p].object),delete f[p];delete w[b]}delete K[k]}}function I(k){if(K[k.id]===void 0)return;let w=K[k.id];for(let b in w){let f=w[b];for(let p in f)W(f[p].object),delete f[p];delete w[b]}delete K[k.id]}function L(k){for(let w in K){let b=K[w];if(b[k.id]===void 0)continue;let f=b[k.id];for(let p in f)W(f[p].object),delete f[p];delete b[k.id]}}function T(){if(M(),q=!0,Z===U)return;Z=U,N(Z.object)}function M(){U.geometry=null,U.program=null,U.wireframe=!1}return{setup:Y,reset:T,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:G,enableAttribute:H,disableUnusedAttributes:_}}function BW(J,Q,$){let K;function U(N){K=N}function Z(N,W){J.drawArrays(K,N,W),$.update(W,K,1)}function q(N,W,F){if(F===0)return;J.drawArraysInstanced(K,N,W,F),$.update(W,K,F)}function Y(N,W,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,N,0,W,0,F);let O=0;for(let V=0;V<F;V++)O+=W[V];$.update(O,K,1)}function X(N,W,F,E){if(F===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let V=0;V<N.length;V++)q(N[V],W[V],E[V]);else{O.multiDrawArraysInstancedWEBGL(K,N,0,W,0,E,0,F);let V=0;for(let G=0;G<F;G++)V+=W[G]*E[G];$.update(V,K,1)}}this.setMode=U,this.render=Z,this.renderInstances=q,this.renderMultiDraw=Y,this.renderMultiDrawInstances=X}function CW(J,Q,$,K){let U;function Z(){if(U!==void 0)return U;if(Q.has("EXT_texture_filter_anisotropic")===!0){let L=Q.get("EXT_texture_filter_anisotropic");U=J.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else U=0;return U}function q(L){if(L!==B6&&K.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(L){let T=L===L6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(L!==EJ&&K.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==U6&&!T)return!1;return!0}function X(L){if(L==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let N=$.precision!==void 0?$.precision:"highp",W=X(N);if(W!==N)console.warn("THREE.WebGLRenderer:",N,"not supported, using",W,"instead."),N=W;let F=$.logarithmicDepthBuffer===!0,E=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),G=J.getParameter(J.MAX_TEXTURE_SIZE),H=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),_=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),R=J.getParameter(J.MAX_VARYING_VECTORS),z=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),C=V>0,I=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Z,getMaxPrecision:X,textureFormatReadable:q,textureTypeReadable:Y,precision:N,logarithmicDepthBuffer:F,reverseDepthBuffer:E,maxTextures:O,maxVertexTextures:V,maxTextureSize:G,maxCubemapSize:H,maxAttributes:D,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:z,vertexTextures:C,maxSamples:I}}function PW(J){let Q=this,$=null,K=0,U=!1,Z=!1,q=new F6,Y=new q8,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(F,E){let O=F.length!==0||E||K!==0||U;return U=E,K=F.length,O},this.beginShadows=function(){Z=!0,W(null)},this.endShadows=function(){Z=!1},this.setGlobalState=function(F,E){$=W(F,E,0)},this.setState=function(F,E,O){let{clippingPlanes:V,clipIntersection:G,clipShadows:H}=F,D=J.get(F);if(!U||V===null||V.length===0||Z&&!H)if(Z)W(null);else N();else{let _=Z?0:K,R=_*4,z=D.clippingState||null;X.value=z,z=W(V,E,R,O);for(let C=0;C!==R;++C)z[C]=$[C];D.clippingState=z,this.numIntersection=G?this.numPlanes:0,this.numPlanes+=_}};function N(){if(X.value!==$)X.value=$,X.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function W(F,E,O,V){let G=F!==null?F.length:0,H=null;if(G!==0){if(H=X.value,V!==!0||H===null){let D=O+G*4,_=E.matrixWorldInverse;if(Y.getNormalMatrix(_),H===null||H.length<D)H=new Float32Array(D);for(let R=0,z=O;R!==G;++R,z+=4)q.copy(F[R]).applyMatrix4(_,Y),q.normal.toArray(H,z),H[z+3]=q.constant}X.value=H,X.needsUpdate=!0}return Q.numPlanes=G,Q.numIntersection=0,H}}function AW(J){let Q=new WeakMap;function $(q,Y){if(Y===X7)q.mapping=N7;else if(Y===aQ)q.mapping=CJ;return q}function K(q){if(q&&q.isTexture){let Y=q.mapping;if(Y===X7||Y===aQ)if(Q.has(q)){let X=Q.get(q).texture;return $(X,q.mapping)}else{let X=q.image;if(X&&X.height>0){let N=new qU(X.height);return N.fromEquirectangularTexture(J,q),Q.set(q,N),q.addEventListener("dispose",U),$(N.texture,q.mapping)}else return null}}return q}function U(q){let Y=q.target;Y.removeEventListener("dispose",U);let X=Q.get(Y);if(X!==void 0)Q.delete(Y),X.dispose()}function Z(){Q=new WeakMap}return{get:K,dispose:Z}}var _7=4,g1=[0.125,0.215,0.35,0.446,0.526,0.582],mJ=20,AU=new k$,p1=new D8,TU=null,wU=0,SU=0,jU=!1,pJ=(1+Math.sqrt(5))/2,k7=1/pJ,m1=[new A(-pJ,k7,0),new A(pJ,k7,0),new A(-k7,0,pJ),new A(k7,0,pJ),new A(0,pJ,-k7),new A(0,pJ,k7),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class EQ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,K=100){TU=this._renderer.getRenderTarget(),wU=this._renderer.getActiveCubeFace(),SU=this._renderer.getActiveMipmapLevel(),jU=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let U=this._allocateTargets();if(U.depthBuffer=!0,this._sceneToCubeUV(J,$,K,U),Q>0)this._blur(U,0,0,Q);return this._applyPMREM(U),this._cleanup(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=l1(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=d1(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(TU,wU,SU),this._renderer.xr.enabled=jU,J.scissorTest=!1,L$(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===N7||J.mapping===CJ)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);TU=this._renderer.getRenderTarget(),wU=this._renderer.getActiveCubeFace(),SU=this._renderer.getActiveMipmapLevel(),jU=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:I6,minFilter:I6,generateMipmaps:!1,type:L6,format:B6,colorSpace:AJ,depthBuffer:!1},K=u1(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=u1(J,Q,$);let{_lodMax:U}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=TW(U)),this._blurMaterial=wW(U,J,Q)}return K}_compileMaterial(J){let Q=new y(this._lodPlanes[0],J);this._renderer.compile(Q,AU)}_sceneToCubeUV(J,Q,$,K){let q=new I9(90,1,Q,$),Y=[1,-1,1,1,1,1],X=[1,1,1,-1,-1,-1],N=this._renderer,W=N.autoClear,F=N.toneMapping;N.getClearColor(p1),N.toneMapping=c6,N.autoClear=!1;let E=new g9({name:"PMREM.Background",side:b9,depthWrite:!1,depthTest:!1}),O=new y(new r,E),V=!1,G=J.background;if(G){if(G.isColor)E.color.copy(G),J.background=null,V=!0}else E.color.copy(p1),V=!0;for(let H=0;H<6;H++){let D=H%3;if(D===0)q.up.set(0,Y[H],0),q.lookAt(X[H],0,0);else if(D===1)q.up.set(0,0,Y[H]),q.lookAt(0,X[H],0);else q.up.set(0,Y[H],0),q.lookAt(0,0,X[H]);let _=this._cubeSize;if(L$(K,D*_,H>2?_:0,_,_),N.setRenderTarget(K),V)N.render(O,q);N.render(J,q)}O.geometry.dispose(),O.material.dispose(),N.toneMapping=F,N.autoClear=W,J.background=G}_textureToCubeUV(J,Q){let $=this._renderer,K=J.mapping===N7||J.mapping===CJ;if(K){if(this._cubemapMaterial===null)this._cubemapMaterial=l1();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=d1();let U=K?this._cubemapMaterial:this._equirectMaterial,Z=new y(this._lodPlanes[0],U),q=U.uniforms;q.envMap.value=J;let Y=this._cubeSize;L$(Q,0,0,3*Y,2*Y),$.setRenderTarget(Q),$.render(Z,AU)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let K=this._lodPlanes.length;for(let U=1;U<K;U++){let Z=Math.sqrt(this._sigmas[U]*this._sigmas[U]-this._sigmas[U-1]*this._sigmas[U-1]),q=m1[(K-U-1)%m1.length];this._blur(J,U-1,U,Z,q)}Q.autoClear=$}_blur(J,Q,$,K,U){let Z=this._pingPongRenderTarget;this._halfBlur(J,Z,Q,$,K,"latitudinal",U),this._halfBlur(Z,J,$,$,K,"longitudinal",U)}_halfBlur(J,Q,$,K,U,Z,q){let Y=this._renderer,X=this._blurMaterial;if(Z!=="latitudinal"&&Z!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let N=3,W=new y(this._lodPlanes[K],X),F=X.uniforms,E=this._sizeLods[$]-1,O=isFinite(U)?Math.PI/(2*E):2*Math.PI/(2*mJ-1),V=U/O,G=isFinite(U)?1+Math.floor(N*V):mJ;if(G>mJ)console.warn(`sigmaRadians, ${U}, is too large and will clip, as it requested ${G} samples when the maximum is set to ${mJ}`);let H=[],D=0;for(let I=0;I<mJ;++I){let L=I/V,T=Math.exp(-L*L/2);if(H.push(T),I===0)D+=T;else if(I<G)D+=2*T}for(let I=0;I<H.length;I++)H[I]=H[I]/D;if(F.envMap.value=J.texture,F.samples.value=G,F.weights.value=H,F.latitudinal.value=Z==="latitudinal",q)F.poleAxis.value=q;let{_lodMax:_}=this;F.dTheta.value=O,F.mipInt.value=_-$;let R=this._sizeLods[K],z=3*R*(K>_-_7?K-_+_7:0),C=4*(this._cubeSize-R);L$(Q,z,C,3*R,2*R),Y.setRenderTarget(Q),Y.render(W,AU)}}function TW(J){let Q=[],$=[],K=[],U=J,Z=J-_7+1+g1.length;for(let q=0;q<Z;q++){let Y=Math.pow(2,U);$.push(Y);let X=1/Y;if(q>J-_7)X=g1[q-J+_7-1];else if(q===0)X=0;K.push(X);let N=1/(Y-2),W=-N,F=1+N,E=[W,W,F,W,F,F,W,W,F,F,W,F],O=6,V=6,G=3,H=2,D=1,_=new Float32Array(G*V*O),R=new Float32Array(H*V*O),z=new Float32Array(D*V*O);for(let I=0;I<O;I++){let L=I%3*2/3-1,T=I>2?0:-1,M=[L,T,0,L+0.6666666666666666,T,0,L+0.6666666666666666,T+1,0,L,T,0,L+0.6666666666666666,T+1,0,L,T+1,0];_.set(M,G*V*I),R.set(E,H*V*I);let k=[I,I,I,I,I,I];z.set(k,D*V*I)}let C=new E9;if(C.setAttribute("position",new h9(_,G)),C.setAttribute("uv",new h9(R,H)),C.setAttribute("faceIndex",new h9(z,D)),Q.push(C),U>_7)U--}return{lodPlanes:Q,sizeLods:$,sigmas:K}}function u1(J,Q,$){let K=new s6(J,Q,$);return K.texture.mapping=o7,K.texture.name="PMREM.cubeUv",K.scissorTest=!0,K}function L$(J,Q,$,K,U){J.viewport.set(Q,$,K,U),J.scissor.set(Q,$,K,U)}function wW(J,Q,$){let K=new Float32Array(mJ),U=new A(0,1,0);return new P6({name:"SphericalGaussianBlur",defines:{n:mJ,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:K},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:U}},vertexShader:fU(),fragmentShader:`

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
		`,blending:_6,depthTest:!1,depthWrite:!1})}function d1(){return new P6({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fU(),fragmentShader:`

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
		`,blending:_6,depthTest:!1,depthWrite:!1})}function l1(){return new P6({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fU(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_6,depthTest:!1,depthWrite:!1})}function fU(){return`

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
	`}function SW(J){let Q=new WeakMap,$=null;function K(Y){if(Y&&Y.isTexture){let X=Y.mapping,N=X===X7||X===aQ,W=X===N7||X===CJ;if(N||W){let F=Q.get(Y),E=F!==void 0?F.texture.pmremVersion:0;if(Y.isRenderTargetTexture&&Y.pmremVersion!==E){if($===null)$=new EQ(J);return F=N?$.fromEquirectangular(Y,F):$.fromCubemap(Y,F),F.texture.pmremVersion=Y.pmremVersion,Q.set(Y,F),F.texture}else if(F!==void 0)return F.texture;else{let O=Y.image;if(N&&O&&O.height>0||W&&O&&U(O)){if($===null)$=new EQ(J);return F=N?$.fromEquirectangular(Y):$.fromCubemap(Y),F.texture.pmremVersion=Y.pmremVersion,Q.set(Y,F),Y.addEventListener("dispose",Z),F.texture}else return null}}}return Y}function U(Y){let X=0,N=6;for(let W=0;W<N;W++)if(Y[W]!==void 0)X++;return X===N}function Z(Y){let X=Y.target;X.removeEventListener("dispose",Z);let N=Q.get(X);if(N!==void 0)Q.delete(X),N.dispose()}function q(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:K,dispose:q}}function jW(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let U;switch(K){case"WEBGL_depth_texture":U=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":U=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":U=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":U=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:U=J.getExtension(K)}return Q[K]=U,U}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let U=$(K);if(U===null)SJ("THREE.WebGLRenderer: "+K+" extension not supported.");return U}}}function yW(J,Q,$,K){let U={},Z=new WeakMap;function q(F){let E=F.target;if(E.index!==null)Q.remove(E.index);for(let V in E.attributes)Q.remove(E.attributes[V]);E.removeEventListener("dispose",q),delete U[E.id];let O=Z.get(E);if(O)Q.remove(O),Z.delete(E);if(K.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;$.memory.geometries--}function Y(F,E){if(U[E.id]===!0)return E;return E.addEventListener("dispose",q),U[E.id]=!0,$.memory.geometries++,E}function X(F){let E=F.attributes;for(let O in E)Q.update(E[O],J.ARRAY_BUFFER)}function N(F){let E=[],O=F.index,V=F.attributes.position,G=0;if(O!==null){let _=O.array;G=O.version;for(let R=0,z=_.length;R<z;R+=3){let C=_[R+0],I=_[R+1],L=_[R+2];E.push(C,I,I,L,L,C)}}else if(V!==void 0){let _=V.array;G=V.version;for(let R=0,z=_.length/3-1;R<z;R+=3){let C=R+0,I=R+1,L=R+2;E.push(C,I,I,L,L,C)}}else return;let H=new((JU(E))?N$:Y$)(E,1);H.version=G;let D=Z.get(F);if(D)Q.remove(D);Z.set(F,H)}function W(F){let E=Z.get(F);if(E){let O=F.index;if(O!==null){if(E.version<O.version)N(F)}}else N(F);return Z.get(F)}return{get:Y,update:X,getWireframeAttribute:W}}function vW(J,Q,$){let K;function U(E){K=E}let Z,q;function Y(E){Z=E.type,q=E.bytesPerElement}function X(E,O){J.drawElements(K,O,Z,E*q),$.update(O,K,1)}function N(E,O,V){if(V===0)return;J.drawElementsInstanced(K,O,Z,E*q,V),$.update(O,K,V)}function W(E,O,V){if(V===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,O,0,Z,E,0,V);let H=0;for(let D=0;D<V;D++)H+=O[D];$.update(H,K,1)}function F(E,O,V,G){if(V===0)return;let H=Q.get("WEBGL_multi_draw");if(H===null)for(let D=0;D<E.length;D++)N(E[D]/q,O[D],G[D]);else{H.multiDrawElementsInstancedWEBGL(K,O,0,Z,E,0,G,0,V);let D=0;for(let _=0;_<V;_++)D+=O[_]*G[_];$.update(D,K,1)}}this.setMode=U,this.setIndex=Y,this.render=X,this.renderInstances=N,this.renderMultiDraw=W,this.renderMultiDrawInstances=F}function fW(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(Z,q,Y){switch($.calls++,q){case J.TRIANGLES:$.triangles+=Y*(Z/3);break;case J.LINES:$.lines+=Y*(Z/2);break;case J.LINE_STRIP:$.lines+=Y*(Z-1);break;case J.LINE_LOOP:$.lines+=Y*Z;break;case J.POINTS:$.points+=Y*Z;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",q);break}}function U(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:U,update:K}}function bW(J,Q,$){let K=new WeakMap,U=new S8;function Z(q,Y,X){let N=q.morphTargetInfluences,W=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,F=W!==void 0?W.length:0,E=K.get(Y);if(E===void 0||E.count!==F){let M=function(){L.dispose(),K.delete(Y),Y.removeEventListener("dispose",M)};if(E!==void 0)E.texture.dispose();let O=Y.morphAttributes.position!==void 0,V=Y.morphAttributes.normal!==void 0,G=Y.morphAttributes.color!==void 0,H=Y.morphAttributes.position||[],D=Y.morphAttributes.normal||[],_=Y.morphAttributes.color||[],R=0;if(O===!0)R=1;if(V===!0)R=2;if(G===!0)R=3;let z=Y.attributes.position.count*R,C=1;if(z>Q.maxTextureSize)C=Math.ceil(z/Q.maxTextureSize),z=Q.maxTextureSize;let I=new Float32Array(z*C*4*F),L=new Z$(I,z,C,F);L.type=U6,L.needsUpdate=!0;let T=R*4;for(let k=0;k<F;k++){let w=H[k],b=D[k],f=_[k],p=z*C*4*k;for(let h=0;h<w.count;h++){let l=h*T;if(O===!0)U.fromBufferAttribute(w,h),I[p+l+0]=U.x,I[p+l+1]=U.y,I[p+l+2]=U.z,I[p+l+3]=0;if(V===!0)U.fromBufferAttribute(b,h),I[p+l+4]=U.x,I[p+l+5]=U.y,I[p+l+6]=U.z,I[p+l+7]=0;if(G===!0)U.fromBufferAttribute(f,h),I[p+l+8]=U.x,I[p+l+9]=U.y,I[p+l+10]=U.z,I[p+l+11]=f.itemSize===4?U.w:1}}E={count:F,texture:L,size:new k0(z,C)},K.set(Y,E),Y.addEventListener("dispose",M)}if(q.isInstancedMesh===!0&&q.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",q.morphTexture,$);else{let O=0;for(let G=0;G<N.length;G++)O+=N[G];let V=Y.morphTargetsRelative?1:1-O;X.getUniforms().setValue(J,"morphTargetBaseInfluence",V),X.getUniforms().setValue(J,"morphTargetInfluences",N)}X.getUniforms().setValue(J,"morphTargetsTexture",E.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:Z}}function xW(J,Q,$,K){let U=new WeakMap;function Z(X){let N=K.render.frame,W=X.geometry,F=Q.get(X,W);if(U.get(F)!==N)Q.update(F),U.set(F,N);if(X.isInstancedMesh){if(X.hasEventListener("dispose",Y)===!1)X.addEventListener("dispose",Y);if(U.get(X)!==N){if($.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)$.update(X.instanceColor,J.ARRAY_BUFFER);U.set(X,N)}}if(X.isSkinnedMesh){let E=X.skeleton;if(U.get(E)!==N)E.update(),U.set(E,N)}return F}function q(){U=new WeakMap}function Y(X){let N=X.target;if(N.removeEventListener("dispose",Y),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:Z,dispose:q}}var X5=new C9,c1=new E$(1,1),W5=new Z$,E5=new KU,F5=new W$,n1=[],s1=[],i1=new Float32Array(16),o1=new Float32Array(9),a1=new Float32Array(4);function I7(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let U=Q*$,Z=n1[U];if(Z===void 0)Z=new Float32Array(U),n1[U]=Z;if(Q!==0){K.toArray(Z,0);for(let q=1,Y=0;q!==Q;++q)Y+=$,J[q].toArray(Z,Y)}return Z}function D9(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function G9(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function P$(J,Q){let $=s1[Q];if($===void 0)$=new Int32Array(Q),s1[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function hW(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function gW(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(D9($,Q))return;J.uniform2fv(this.addr,Q),G9($,Q)}}function pW(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(D9($,Q))return;J.uniform3fv(this.addr,Q),G9($,Q)}}function mW(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(D9($,Q))return;J.uniform4fv(this.addr,Q),G9($,Q)}}function uW(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(D9($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),G9($,Q)}else{if(D9($,K))return;a1.set(K),J.uniformMatrix2fv(this.addr,!1,a1),G9($,K)}}function dW(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(D9($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),G9($,Q)}else{if(D9($,K))return;o1.set(K),J.uniformMatrix3fv(this.addr,!1,o1),G9($,K)}}function lW(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(D9($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),G9($,Q)}else{if(D9($,K))return;i1.set(K),J.uniformMatrix4fv(this.addr,!1,i1),G9($,K)}}function cW(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function nW(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(D9($,Q))return;J.uniform2iv(this.addr,Q),G9($,Q)}}function sW(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(D9($,Q))return;J.uniform3iv(this.addr,Q),G9($,Q)}}function iW(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(D9($,Q))return;J.uniform4iv(this.addr,Q),G9($,Q)}}function oW(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function aW(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(D9($,Q))return;J.uniform2uiv(this.addr,Q),G9($,Q)}}function rW(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(D9($,Q))return;J.uniform3uiv(this.addr,Q),G9($,Q)}}function tW(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(D9($,Q))return;J.uniform4uiv(this.addr,Q),G9($,Q)}}function eW(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;let Z;if(this.type===J.SAMPLER_2D_SHADOW)c1.compareFunction=rK,Z=c1;else Z=X5;$.setTexture2D(Q||Z,U)}function JE(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;$.setTexture3D(Q||E5,U)}function QE(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;$.setTextureCube(Q||F5,U)}function $E(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;$.setTexture2DArray(Q||W5,U)}function KE(J){switch(J){case 5126:return hW;case 35664:return gW;case 35665:return pW;case 35666:return mW;case 35674:return uW;case 35675:return dW;case 35676:return lW;case 5124:case 35670:return cW;case 35667:case 35671:return nW;case 35668:case 35672:return sW;case 35669:case 35673:return iW;case 5125:return oW;case 36294:return aW;case 36295:return rW;case 36296:return tW;case 35678:case 36198:case 36298:case 36306:case 35682:return eW;case 35679:case 36299:case 36307:return JE;case 35680:case 36300:case 36308:case 36293:return QE;case 36289:case 36303:case 36311:case 36292:return $E}}function UE(J,Q){J.uniform1fv(this.addr,Q)}function ZE(J,Q){let $=I7(Q,this.size,2);J.uniform2fv(this.addr,$)}function qE(J,Q){let $=I7(Q,this.size,3);J.uniform3fv(this.addr,$)}function YE(J,Q){let $=I7(Q,this.size,4);J.uniform4fv(this.addr,$)}function NE(J,Q){let $=I7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function XE(J,Q){let $=I7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function WE(J,Q){let $=I7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function EE(J,Q){J.uniform1iv(this.addr,Q)}function FE(J,Q){J.uniform2iv(this.addr,Q)}function OE(J,Q){J.uniform3iv(this.addr,Q)}function HE(J,Q){J.uniform4iv(this.addr,Q)}function DE(J,Q){J.uniform1uiv(this.addr,Q)}function GE(J,Q){J.uniform2uiv(this.addr,Q)}function VE(J,Q){J.uniform3uiv(this.addr,Q)}function RE(J,Q){J.uniform4uiv(this.addr,Q)}function ME(J,Q,$){let K=this.cache,U=Q.length,Z=P$($,U);if(!D9(K,Z))J.uniform1iv(this.addr,Z),G9(K,Z);for(let q=0;q!==U;++q)$.setTexture2D(Q[q]||X5,Z[q])}function zE(J,Q,$){let K=this.cache,U=Q.length,Z=P$($,U);if(!D9(K,Z))J.uniform1iv(this.addr,Z),G9(K,Z);for(let q=0;q!==U;++q)$.setTexture3D(Q[q]||E5,Z[q])}function kE(J,Q,$){let K=this.cache,U=Q.length,Z=P$($,U);if(!D9(K,Z))J.uniform1iv(this.addr,Z),G9(K,Z);for(let q=0;q!==U;++q)$.setTextureCube(Q[q]||F5,Z[q])}function _E(J,Q,$){let K=this.cache,U=Q.length,Z=P$($,U);if(!D9(K,Z))J.uniform1iv(this.addr,Z),G9(K,Z);for(let q=0;q!==U;++q)$.setTexture2DArray(Q[q]||W5,Z[q])}function IE(J){switch(J){case 5126:return UE;case 35664:return ZE;case 35665:return qE;case 35666:return YE;case 35674:return NE;case 35675:return XE;case 35676:return WE;case 5124:case 35670:return EE;case 35667:case 35671:return FE;case 35668:case 35672:return OE;case 35669:case 35673:return HE;case 5125:return DE;case 36294:return GE;case 36295:return VE;case 36296:return RE;case 35678:case 36198:case 36298:case 36306:case 35682:return ME;case 35679:case 36299:case 36307:return zE;case 35680:case 36300:case 36308:case 36293:return kE;case 36289:case 36303:case 36311:case 36292:return _E}}class O5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=KE(Q.type)}}class H5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=IE(Q.type)}}class D5{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let U=0,Z=K.length;U!==Z;++U){let q=K[U];q.setValue(J,Q[q.id],$)}}}var yU=/(\w+)(\])?(\[|\.)?/g;function r1(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function LE(J,Q,$){let K=J.name,U=K.length;yU.lastIndex=0;while(!0){let Z=yU.exec(K),q=yU.lastIndex,Y=Z[1],X=Z[2]==="]",N=Z[3];if(X)Y=Y|0;if(N===void 0||N==="["&&q+2===U){r1($,N===void 0?new O5(Y,J,Q):new H5(Y,J,Q));break}else{let F=$.map[Y];if(F===void 0)F=new D5(Y),r1($,F);$=F}}}class WQ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let U=J.getActiveUniform(Q,K),Z=J.getUniformLocation(Q,U.name);LE(U,Z,this)}}setValue(J,Q,$,K){let U=this.map[Q];if(U!==void 0)U.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let U=0,Z=Q.length;U!==Z;++U){let q=Q[U],Y=$[q.id];if(Y.needsUpdate!==!1)q.setValue(J,Y.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,U=J.length;K!==U;++K){let Z=J[K];if(Z.id in Q)$.push(Z)}return $}}function t1(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var BE=37297,CE=0;function PE(J,Q){let $=J.split(`
`),K=[],U=Math.max(Q-6,0),Z=Math.min(Q+6,$.length);for(let q=U;q<Z;q++){let Y=q+1;K.push(`${Y===Q?">":" "} ${Y}: ${$[q]}`)}return K.join(`
`)}var e1=new q8;function AE(J){z8._getMatrix(e1,z8.workingColorSpace,J);let Q=`mat3( ${e1.elements.map(($)=>$.toFixed(4))} )`;switch(z8.getTransfer(J)){case iK:return[Q,"LinearTransferOETF"];case p8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function J5(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),U=J.getShaderInfoLog(Q).trim();if(K&&U==="")return"";let Z=/ERROR: 0:(\d+)/.exec(U);if(Z){let q=parseInt(Z[1]);return $.toUpperCase()+`

`+U+`

`+PE(J.getShaderSource(Q),q)}else return U}function TE(J,Q){let $=AE(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function wE(J,Q){let $;switch(Q){case oZ:$="Linear";break;case aZ:$="Reinhard";break;case rZ:$="Cineon";break;case oQ:$="ACESFilmic";break;case eZ:$="AgX";break;case J1:$="Neutral";break;case tZ:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var B$=new A;function SE(){z8.getLuminanceCoefficients(B$);let J=B$.x.toFixed(4),Q=B$.y.toFixed(4),$=B$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function jE(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(XQ).join(`
`)}function yE(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function vE(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let U=0;U<K;U++){let Z=J.getActiveAttrib(Q,U),q=Z.name,Y=1;if(Z.type===J.FLOAT_MAT2)Y=2;if(Z.type===J.FLOAT_MAT3)Y=3;if(Z.type===J.FLOAT_MAT4)Y=4;$[q]={type:Z.type,location:J.getAttribLocation(Q,q),locationSize:Y}}return $}function XQ(J){return J!==""}function Q5(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function $5(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var fE=/^[ \t]*#include +<([\w\d./]+)>/gm;function vU(J){return J.replace(fE,xE)}var bE=new Map;function xE(J,Q){let $=E8[Q];if($===void 0){let K=bE.get(Q);if(K!==void 0)$=E8[K],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,K);else throw new Error("Can not resolve #include <"+Q+">")}return vU($)}var hE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K5(J){return J.replace(hE,gE)}function gE(J,Q,$,K){let U="";for(let Z=parseInt(Q);Z<parseInt($);Z++)U+=K.replace(/\[\s*i\s*\]/g,"[ "+Z+" ]").replace(/UNROLLED_LOOP_INDEX/g,Z);return U}function U5(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function pE(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===FK)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===mQ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===k6)Q="SHADOWMAP_TYPE_VSM";return Q}function mE(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case N7:case CJ:Q="ENVMAP_TYPE_CUBE";break;case o7:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function uE(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case CJ:Q="ENVMAP_MODE_REFRACTION";break}return Q}function dE(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case nZ:Q="ENVMAP_BLENDING_MULTIPLY";break;case sZ:Q="ENVMAP_BLENDING_MIX";break;case iZ:Q="ENVMAP_BLENDING_ADD";break}return Q}function lE(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,K=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:K,maxMip:$}}function cE(J,Q,$,K){let U=J.getContext(),Z=$.defines,q=$.vertexShader,Y=$.fragmentShader,X=pE($),N=mE($),W=uE($),F=dE($),E=lE($),O=jE($),V=yE(Z),G=U.createProgram(),H,D,_=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(H=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,V].filter(XQ).join(`
`),H.length>0)H+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,V].filter(XQ).join(`
`),D.length>0)D+=`
`}else H=[U5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,V,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+W:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(XQ).join(`
`),D=[U5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,V,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.envMap?"#define "+W:"",$.envMap?"#define "+F:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==c6?"#define TONE_MAPPING":"",$.toneMapping!==c6?E8.tonemapping_pars_fragment:"",$.toneMapping!==c6?wE("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",E8.colorspace_pars_fragment,TE("linearToOutputTexel",$.outputColorSpace),SE(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(XQ).join(`
`);if(q=vU(q),q=Q5(q,$),q=$5(q,$),Y=vU(Y),Y=Q5(Y,$),Y=$5(Y,$),q=K5(q),Y=K5(Y),$.isRawShaderMaterial!==!0)_=`#version 300 es
`,H=[O,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+H,D=["#define varying in",$.glslVersion===tK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===tK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let R=_+H+q,z=_+D+Y,C=t1(U,U.VERTEX_SHADER,R),I=t1(U,U.FRAGMENT_SHADER,z);if(U.attachShader(G,C),U.attachShader(G,I),$.index0AttributeName!==void 0)U.bindAttribLocation(G,0,$.index0AttributeName);else if($.morphTargets===!0)U.bindAttribLocation(G,0,"position");U.linkProgram(G);function L(w){if(J.debug.checkShaderErrors){let b=U.getProgramInfoLog(G).trim(),f=U.getShaderInfoLog(C).trim(),p=U.getShaderInfoLog(I).trim(),h=!0,l=!0;if(U.getProgramParameter(G,U.LINK_STATUS)===!1)if(h=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(U,G,C,I);else{let a=J5(U,C,"vertex"),c=J5(U,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+U.getError()+" - VALIDATE_STATUS "+U.getProgramParameter(G,U.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+b+`
`+a+`
`+c)}else if(b!=="")console.warn("THREE.WebGLProgram: Program Info Log:",b);else if(f===""||p==="")l=!1;if(l)w.diagnostics={runnable:h,programLog:b,vertexShader:{log:f,prefix:H},fragmentShader:{log:p,prefix:D}}}U.deleteShader(C),U.deleteShader(I),T=new WQ(U,G),M=vE(U,G)}let T;this.getUniforms=function(){if(T===void 0)L(this);return T};let M;this.getAttributes=function(){if(M===void 0)L(this);return M};let k=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(k===!1)k=U.getProgramParameter(G,BE);return k},this.destroy=function(){K.releaseStatesOfProgram(this),U.deleteProgram(G),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=CE++,this.cacheKey=Q,this.usedTimes=1,this.program=G,this.vertexShader=C,this.fragmentShader=I,this}var nE=0;class G5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,K=this._getShaderStage(Q),U=this._getShaderStage($),Z=this._getShaderCacheForMaterial(J);if(Z.has(K)===!1)Z.add(K),K.usedTimes++;if(Z.has(U)===!1)Z.add(U),U.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new V5(J),Q.set(J,$);return $}}class V5{constructor(J){this.id=nE++,this.code=J,this.usedTimes=0}}function sE(J,Q,$,K,U,Z,q){let Y=new q$,X=new G5,N=new Set,W=[],F=U.logarithmicDepthBuffer,E=U.vertexTextures,O=U.precision,V={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function G(M){if(N.add(M),M===0)return"uv";return`uv${M}`}function H(M,k,w,b,f){let p=b.fog,h=f.geometry,l=M.isMeshStandardMaterial?b.environment:null,a=(M.isMeshStandardMaterial?$:Q).get(M.envMap||l),c=!!a&&a.mapping===o7?a.image.height:null,U0=V[M.type];if(M.precision!==null){if(O=U.getMaxPrecision(M.precision),O!==M.precision)console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",O,"instead.")}let X0=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,O0=X0!==void 0?X0.length:0,D0=0;if(h.morphAttributes.position!==void 0)D0=1;if(h.morphAttributes.normal!==void 0)D0=2;if(h.morphAttributes.color!==void 0)D0=3;let s,e,L0,G0;if(U0){let H8=T6[U0];s=H8.vertexShader,e=H8.fragmentShader}else s=M.vertexShader,e=M.fragmentShader,X.update(M),L0=X.getVertexShaderID(M),G0=X.getFragmentShaderID(M);let K0=J.getRenderTarget(),H0=J.state.buffers.depth.getReversed(),g0=f.isInstancedMesh===!0,f0=f.isBatchedMesh===!0,t=!!M.map,E0=!!M.matcap,S=!!a,Y0=!!M.aoMap,N0=!!M.lightMap,w0=!!M.bumpMap,Q0=!!M.normalMap,l0=!!M.displacementMap,I0=!!M.emissiveMap,h0=!!M.metalnessMap,v=!!M.roughnessMap,B=M.anisotropy>0,n=M.clearcoat>0,Z0=M.dispersion>0,W0=M.iridescence>0,J0=M.sheen>0,s0=M.transmission>0,P0=B&&!!M.anisotropyMap,C0=n&&!!M.clearcoatMap,a0=n&&!!M.clearcoatNormalMap,_0=n&&!!M.clearcoatRoughnessMap,B0=W0&&!!M.iridescenceMap,$8=W0&&!!M.iridescenceThicknessMap,r0=J0&&!!M.sheenColorMap,p0=J0&&!!M.sheenRoughnessMap,t0=!!M.specularMap,e0=!!M.specularColorMap,k8=!!M.specularIntensityMap,u=s0&&!!M.transmissionMap,V0=s0&&!!M.thicknessMap,q0=!!M.gradientMap,$0=!!M.alphaMap,S0=M.alphaTest>0,T0=!!M.alphaHash,Q8=!!M.extensions,C8=c6;if(M.toneMapped){if(K0===null||K0.isXRRenderTarget===!0)C8=J.toneMapping}let v8={shaderID:U0,shaderType:M.type,shaderName:M.name,vertexShader:s,fragmentShader:e,defines:M.defines,customVertexShaderID:L0,customFragmentShaderID:G0,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:O,batching:f0,batchingColor:f0&&f._colorsTexture!==null,instancing:g0,instancingColor:g0&&f.instanceColor!==null,instancingMorph:g0&&f.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:K0===null?J.outputColorSpace:K0.isXRRenderTarget===!0?K0.texture.colorSpace:AJ,alphaToCoverage:!!M.alphaToCoverage,map:t,matcap:E0,envMap:S,envMapMode:S&&a.mapping,envMapCubeUVHeight:c,aoMap:Y0,lightMap:N0,bumpMap:w0,normalMap:Q0,displacementMap:E&&l0,emissiveMap:I0,normalMapObjectSpace:Q0&&M.normalMapType===D1,normalMapTangentSpace:Q0&&M.normalMapType===H1,metalnessMap:h0,roughnessMap:v,anisotropy:B,anisotropyMap:P0,clearcoat:n,clearcoatMap:C0,clearcoatNormalMap:a0,clearcoatRoughnessMap:_0,dispersion:Z0,iridescence:W0,iridescenceMap:B0,iridescenceThicknessMap:$8,sheen:J0,sheenColorMap:r0,sheenRoughnessMap:p0,specularMap:t0,specularColorMap:e0,specularIntensityMap:k8,transmission:s0,transmissionMap:u,thicknessMap:V0,gradientMap:q0,opaque:M.transparent===!1&&M.blending===s7&&M.alphaToCoverage===!1,alphaMap:$0,alphaTest:S0,alphaHash:T0,combine:M.combine,mapUv:t&&G(M.map.channel),aoMapUv:Y0&&G(M.aoMap.channel),lightMapUv:N0&&G(M.lightMap.channel),bumpMapUv:w0&&G(M.bumpMap.channel),normalMapUv:Q0&&G(M.normalMap.channel),displacementMapUv:l0&&G(M.displacementMap.channel),emissiveMapUv:I0&&G(M.emissiveMap.channel),metalnessMapUv:h0&&G(M.metalnessMap.channel),roughnessMapUv:v&&G(M.roughnessMap.channel),anisotropyMapUv:P0&&G(M.anisotropyMap.channel),clearcoatMapUv:C0&&G(M.clearcoatMap.channel),clearcoatNormalMapUv:a0&&G(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_0&&G(M.clearcoatRoughnessMap.channel),iridescenceMapUv:B0&&G(M.iridescenceMap.channel),iridescenceThicknessMapUv:$8&&G(M.iridescenceThicknessMap.channel),sheenColorMapUv:r0&&G(M.sheenColorMap.channel),sheenRoughnessMapUv:p0&&G(M.sheenRoughnessMap.channel),specularMapUv:t0&&G(M.specularMap.channel),specularColorMapUv:e0&&G(M.specularColorMap.channel),specularIntensityMapUv:k8&&G(M.specularIntensityMap.channel),transmissionMapUv:u&&G(M.transmissionMap.channel),thicknessMapUv:V0&&G(M.thicknessMap.channel),alphaMapUv:$0&&G(M.alphaMap.channel),vertexTangents:!!h.attributes.tangent&&(Q0||B),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!h.attributes.color&&h.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!h.attributes.uv&&(t||$0),fog:!!p,useFog:M.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:F,reverseDepthBuffer:H0,skinning:f.isSkinnedMesh===!0,morphTargets:h.morphAttributes.position!==void 0,morphNormals:h.morphAttributes.normal!==void 0,morphColors:h.morphAttributes.color!==void 0,morphTargetsCount:O0,morphTextureStride:D0,numDirLights:k.directional.length,numPointLights:k.point.length,numSpotLights:k.spot.length,numSpotLightMaps:k.spotLightMap.length,numRectAreaLights:k.rectArea.length,numHemiLights:k.hemi.length,numDirLightShadows:k.directionalShadowMap.length,numPointLightShadows:k.pointShadowMap.length,numSpotLightShadows:k.spotShadowMap.length,numSpotLightShadowsWithMaps:k.numSpotLightShadowsWithMaps,numLightProbes:k.numLightProbes,numClippingPlanes:q.numPlanes,numClipIntersection:q.numIntersection,dithering:M.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:C8,decodeVideoTexture:t&&M.map.isVideoTexture===!0&&z8.getTransfer(M.map.colorSpace)===p8,decodeVideoTextureEmissive:I0&&M.emissiveMap.isVideoTexture===!0&&z8.getTransfer(M.emissiveMap.colorSpace)===p8,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===O9,flipSided:M.side===b9,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Q8&&M.extensions.clipCullDistance===!0&&K.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q8&&M.extensions.multiDraw===!0||f0)&&K.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:K.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return v8.vertexUv1s=N.has(1),v8.vertexUv2s=N.has(2),v8.vertexUv3s=N.has(3),N.clear(),v8}function D(M){let k=[];if(M.shaderID)k.push(M.shaderID);else k.push(M.customVertexShaderID),k.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let w in M.defines)k.push(w),k.push(M.defines[w]);if(M.isRawShaderMaterial===!1)_(k,M),R(k,M),k.push(J.outputColorSpace);return k.push(M.customProgramCacheKey),k.join()}function _(M,k){M.push(k.precision),M.push(k.outputColorSpace),M.push(k.envMapMode),M.push(k.envMapCubeUVHeight),M.push(k.mapUv),M.push(k.alphaMapUv),M.push(k.lightMapUv),M.push(k.aoMapUv),M.push(k.bumpMapUv),M.push(k.normalMapUv),M.push(k.displacementMapUv),M.push(k.emissiveMapUv),M.push(k.metalnessMapUv),M.push(k.roughnessMapUv),M.push(k.anisotropyMapUv),M.push(k.clearcoatMapUv),M.push(k.clearcoatNormalMapUv),M.push(k.clearcoatRoughnessMapUv),M.push(k.iridescenceMapUv),M.push(k.iridescenceThicknessMapUv),M.push(k.sheenColorMapUv),M.push(k.sheenRoughnessMapUv),M.push(k.specularMapUv),M.push(k.specularColorMapUv),M.push(k.specularIntensityMapUv),M.push(k.transmissionMapUv),M.push(k.thicknessMapUv),M.push(k.combine),M.push(k.fogExp2),M.push(k.sizeAttenuation),M.push(k.morphTargetsCount),M.push(k.morphAttributeCount),M.push(k.numDirLights),M.push(k.numPointLights),M.push(k.numSpotLights),M.push(k.numSpotLightMaps),M.push(k.numHemiLights),M.push(k.numRectAreaLights),M.push(k.numDirLightShadows),M.push(k.numPointLightShadows),M.push(k.numSpotLightShadows),M.push(k.numSpotLightShadowsWithMaps),M.push(k.numLightProbes),M.push(k.shadowMapType),M.push(k.toneMapping),M.push(k.numClippingPlanes),M.push(k.numClipIntersection),M.push(k.depthPacking)}function R(M,k){if(Y.disableAll(),k.supportsVertexTextures)Y.enable(0);if(k.instancing)Y.enable(1);if(k.instancingColor)Y.enable(2);if(k.instancingMorph)Y.enable(3);if(k.matcap)Y.enable(4);if(k.envMap)Y.enable(5);if(k.normalMapObjectSpace)Y.enable(6);if(k.normalMapTangentSpace)Y.enable(7);if(k.clearcoat)Y.enable(8);if(k.iridescence)Y.enable(9);if(k.alphaTest)Y.enable(10);if(k.vertexColors)Y.enable(11);if(k.vertexAlphas)Y.enable(12);if(k.vertexUv1s)Y.enable(13);if(k.vertexUv2s)Y.enable(14);if(k.vertexUv3s)Y.enable(15);if(k.vertexTangents)Y.enable(16);if(k.anisotropy)Y.enable(17);if(k.alphaHash)Y.enable(18);if(k.batching)Y.enable(19);if(k.dispersion)Y.enable(20);if(k.batchingColor)Y.enable(21);if(M.push(Y.mask),Y.disableAll(),k.fog)Y.enable(0);if(k.useFog)Y.enable(1);if(k.flatShading)Y.enable(2);if(k.logarithmicDepthBuffer)Y.enable(3);if(k.reverseDepthBuffer)Y.enable(4);if(k.skinning)Y.enable(5);if(k.morphTargets)Y.enable(6);if(k.morphNormals)Y.enable(7);if(k.morphColors)Y.enable(8);if(k.premultipliedAlpha)Y.enable(9);if(k.shadowMapEnabled)Y.enable(10);if(k.doubleSided)Y.enable(11);if(k.flipSided)Y.enable(12);if(k.useDepthPacking)Y.enable(13);if(k.dithering)Y.enable(14);if(k.transmission)Y.enable(15);if(k.sheen)Y.enable(16);if(k.opaque)Y.enable(17);if(k.pointsUvs)Y.enable(18);if(k.decodeVideoTexture)Y.enable(19);if(k.decodeVideoTextureEmissive)Y.enable(20);if(k.alphaToCoverage)Y.enable(21);M.push(Y.mask)}function z(M){let k=V[M.type],w;if(k){let b=T6[k];w=T1.clone(b.uniforms)}else w=M.uniforms;return w}function C(M,k){let w;for(let b=0,f=W.length;b<f;b++){let p=W[b];if(p.cacheKey===k){w=p,++w.usedTimes;break}}if(w===void 0)w=new cE(J,k,M,Z),W.push(w);return w}function I(M){if(--M.usedTimes===0){let k=W.indexOf(M);W[k]=W[W.length-1],W.pop(),M.destroy()}}function L(M){X.remove(M)}function T(){X.dispose()}return{getParameters:H,getProgramCacheKey:D,getUniforms:z,acquireProgram:C,releaseProgram:I,releaseShaderCache:L,programs:W,dispose:T}}function iE(){let J=new WeakMap;function Q(q){return J.has(q)}function $(q){let Y=J.get(q);if(Y===void 0)Y={},J.set(q,Y);return Y}function K(q){J.delete(q)}function U(q,Y,X){J.get(q)[Y]=X}function Z(){J=new WeakMap}return{has:Q,get:$,remove:K,update:U,dispose:Z}}function oE(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function Z5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function q5(){let J=[],Q=0,$=[],K=[],U=[];function Z(){Q=0,$.length=0,K.length=0,U.length=0}function q(F,E,O,V,G,H){let D=J[Q];if(D===void 0)D={id:F.id,object:F,geometry:E,material:O,groupOrder:V,renderOrder:F.renderOrder,z:G,group:H},J[Q]=D;else D.id=F.id,D.object=F,D.geometry=E,D.material=O,D.groupOrder=V,D.renderOrder=F.renderOrder,D.z=G,D.group=H;return Q++,D}function Y(F,E,O,V,G,H){let D=q(F,E,O,V,G,H);if(O.transmission>0)K.push(D);else if(O.transparent===!0)U.push(D);else $.push(D)}function X(F,E,O,V,G,H){let D=q(F,E,O,V,G,H);if(O.transmission>0)K.unshift(D);else if(O.transparent===!0)U.unshift(D);else $.unshift(D)}function N(F,E){if($.length>1)$.sort(F||oE);if(K.length>1)K.sort(E||Z5);if(U.length>1)U.sort(E||Z5)}function W(){for(let F=Q,E=J.length;F<E;F++){let O=J[F];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:$,transmissive:K,transparent:U,init:Z,push:Y,unshift:X,finish:W,sort:N}}function aE(){let J=new WeakMap;function Q(K,U){let Z=J.get(K),q;if(Z===void 0)q=new q5,J.set(K,[q]);else if(U>=Z.length)q=new q5,Z.push(q);else q=Z[U];return q}function $(){J=new WeakMap}return{get:Q,dispose:$}}function rE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new A,color:new D8};break;case"SpotLight":$={position:new A,direction:new A,color:new D8,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new A,color:new D8,distance:0,decay:0};break;case"HemisphereLight":$={direction:new A,skyColor:new D8,groundColor:new D8};break;case"RectAreaLight":$={color:new D8,position:new A,halfWidth:new A,halfHeight:new A};break}return J[Q.id]=$,$}}}function tE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var eE=0;function JF(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function QF(J){let Q=new rE,$=tE(),K={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let N=0;N<9;N++)K.probe.push(new A);let U=new A,Z=new L8,q=new L8;function Y(N){let W=0,F=0,E=0;for(let M=0;M<9;M++)K.probe[M].set(0,0,0);let O=0,V=0,G=0,H=0,D=0,_=0,R=0,z=0,C=0,I=0,L=0;N.sort(JF);for(let M=0,k=N.length;M<k;M++){let w=N[M],b=w.color,f=w.intensity,p=w.distance,h=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)W+=b.r*f,F+=b.g*f,E+=b.b*f;else if(w.isLightProbe){for(let l=0;l<9;l++)K.probe[l].addScaledVector(w.sh.coefficients[l],f);L++}else if(w.isDirectionalLight){let l=Q.get(w);if(l.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let a=w.shadow,c=$.get(w);c.shadowIntensity=a.intensity,c.shadowBias=a.bias,c.shadowNormalBias=a.normalBias,c.shadowRadius=a.radius,c.shadowMapSize=a.mapSize,K.directionalShadow[O]=c,K.directionalShadowMap[O]=h,K.directionalShadowMatrix[O]=w.shadow.matrix,_++}K.directional[O]=l,O++}else if(w.isSpotLight){let l=Q.get(w);l.position.setFromMatrixPosition(w.matrixWorld),l.color.copy(b).multiplyScalar(f),l.distance=p,l.coneCos=Math.cos(w.angle),l.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),l.decay=w.decay,K.spot[G]=l;let a=w.shadow;if(w.map){if(K.spotLightMap[C]=w.map,C++,a.updateMatrices(w),w.castShadow)I++}if(K.spotLightMatrix[G]=a.matrix,w.castShadow){let c=$.get(w);c.shadowIntensity=a.intensity,c.shadowBias=a.bias,c.shadowNormalBias=a.normalBias,c.shadowRadius=a.radius,c.shadowMapSize=a.mapSize,K.spotShadow[G]=c,K.spotShadowMap[G]=h,z++}G++}else if(w.isRectAreaLight){let l=Q.get(w);l.color.copy(b).multiplyScalar(f),l.halfWidth.set(w.width*0.5,0,0),l.halfHeight.set(0,w.height*0.5,0),K.rectArea[H]=l,H++}else if(w.isPointLight){let l=Q.get(w);if(l.color.copy(w.color).multiplyScalar(w.intensity),l.distance=w.distance,l.decay=w.decay,w.castShadow){let a=w.shadow,c=$.get(w);c.shadowIntensity=a.intensity,c.shadowBias=a.bias,c.shadowNormalBias=a.normalBias,c.shadowRadius=a.radius,c.shadowMapSize=a.mapSize,c.shadowCameraNear=a.camera.near,c.shadowCameraFar=a.camera.far,K.pointShadow[V]=c,K.pointShadowMap[V]=h,K.pointShadowMatrix[V]=w.shadow.matrix,R++}K.point[V]=l,V++}else if(w.isHemisphereLight){let l=Q.get(w);l.skyColor.copy(w.color).multiplyScalar(f),l.groundColor.copy(w.groundColor).multiplyScalar(f),K.hemi[D]=l,D++}}if(H>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=v0.LTC_FLOAT_1,K.rectAreaLTC2=v0.LTC_FLOAT_2;else K.rectAreaLTC1=v0.LTC_HALF_1,K.rectAreaLTC2=v0.LTC_HALF_2;K.ambient[0]=W,K.ambient[1]=F,K.ambient[2]=E;let T=K.hash;if(T.directionalLength!==O||T.pointLength!==V||T.spotLength!==G||T.rectAreaLength!==H||T.hemiLength!==D||T.numDirectionalShadows!==_||T.numPointShadows!==R||T.numSpotShadows!==z||T.numSpotMaps!==C||T.numLightProbes!==L)K.directional.length=O,K.spot.length=G,K.rectArea.length=H,K.point.length=V,K.hemi.length=D,K.directionalShadow.length=_,K.directionalShadowMap.length=_,K.pointShadow.length=R,K.pointShadowMap.length=R,K.spotShadow.length=z,K.spotShadowMap.length=z,K.directionalShadowMatrix.length=_,K.pointShadowMatrix.length=R,K.spotLightMatrix.length=z+C-I,K.spotLightMap.length=C,K.numSpotLightShadowsWithMaps=I,K.numLightProbes=L,T.directionalLength=O,T.pointLength=V,T.spotLength=G,T.rectAreaLength=H,T.hemiLength=D,T.numDirectionalShadows=_,T.numPointShadows=R,T.numSpotShadows=z,T.numSpotMaps=C,T.numLightProbes=L,K.version=eE++}function X(N,W){let F=0,E=0,O=0,V=0,G=0,H=W.matrixWorldInverse;for(let D=0,_=N.length;D<_;D++){let R=N[D];if(R.isDirectionalLight){let z=K.directional[F];z.direction.setFromMatrixPosition(R.matrixWorld),U.setFromMatrixPosition(R.target.matrixWorld),z.direction.sub(U),z.direction.transformDirection(H),F++}else if(R.isSpotLight){let z=K.spot[O];z.position.setFromMatrixPosition(R.matrixWorld),z.position.applyMatrix4(H),z.direction.setFromMatrixPosition(R.matrixWorld),U.setFromMatrixPosition(R.target.matrixWorld),z.direction.sub(U),z.direction.transformDirection(H),O++}else if(R.isRectAreaLight){let z=K.rectArea[V];z.position.setFromMatrixPosition(R.matrixWorld),z.position.applyMatrix4(H),q.identity(),Z.copy(R.matrixWorld),Z.premultiply(H),q.extractRotation(Z),z.halfWidth.set(R.width*0.5,0,0),z.halfHeight.set(0,R.height*0.5,0),z.halfWidth.applyMatrix4(q),z.halfHeight.applyMatrix4(q),V++}else if(R.isPointLight){let z=K.point[E];z.position.setFromMatrixPosition(R.matrixWorld),z.position.applyMatrix4(H),E++}else if(R.isHemisphereLight){let z=K.hemi[G];z.direction.setFromMatrixPosition(R.matrixWorld),z.direction.transformDirection(H),G++}}}return{setup:Y,setupView:X,state:K}}function Y5(J){let Q=new QF(J),$=[],K=[];function U(W){N.camera=W,$.length=0,K.length=0}function Z(W){$.push(W)}function q(W){K.push(W)}function Y(){Q.setup($)}function X(W){Q.setupView($,W)}let N={lightsArray:$,shadowsArray:K,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:U,state:N,setupLights:Y,setupLightsView:X,pushLight:Z,pushShadow:q}}function $F(J){let Q=new WeakMap;function $(U,Z=0){let q=Q.get(U),Y;if(q===void 0)Y=new Y5(J),Q.set(U,[Y]);else if(Z>=q.length)Y=new Y5(J),q.push(Y);else Y=q[Z];return Y}function K(){Q=new WeakMap}return{get:$,dispose:K}}var KF=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UF=`uniform sampler2D shadow_pass;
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
}`;function ZF(J,Q,$){let K=new KQ,U=new k0,Z=new k0,q=new S8,Y=new OU({depthPacking:O1}),X=new HU,N={},W=$.maxTextureSize,F={[l6]:b9,[b9]:l6,[O9]:O9},E=new P6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new k0},radius:{value:4}},vertexShader:KF,fragmentShader:UF}),O=E.clone();O.defines.HORIZONTAL_PASS=1;let V=new E9;V.setAttribute("position",new h9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let G=new y(V,E),H=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=FK;let D=this.type;this.render=function(I,L,T){if(H.enabled===!1)return;if(H.autoUpdate===!1&&H.needsUpdate===!1)return;if(I.length===0)return;let M=J.getRenderTarget(),k=J.getActiveCubeFace(),w=J.getActiveMipmapLevel(),b=J.state;b.setBlending(_6),b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let f=D!==k6&&this.type===k6,p=D===k6&&this.type!==k6;for(let h=0,l=I.length;h<l;h++){let a=I[h],c=a.shadow;if(c===void 0){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(c.autoUpdate===!1&&c.needsUpdate===!1)continue;U.copy(c.mapSize);let U0=c.getFrameExtents();if(U.multiply(U0),Z.copy(c.mapSize),U.x>W||U.y>W){if(U.x>W)Z.x=Math.floor(W/U0.x),U.x=Z.x*U0.x,c.mapSize.x=Z.x;if(U.y>W)Z.y=Math.floor(W/U0.y),U.y=Z.y*U0.y,c.mapSize.y=Z.y}if(c.map===null||f===!0||p===!0){let O0=this.type!==k6?{minFilter:W7,magFilter:W7}:{};if(c.map!==null)c.map.dispose();c.map=new s6(U.x,U.y,O0),c.map.texture.name=a.name+".shadowMap",c.camera.updateProjectionMatrix()}J.setRenderTarget(c.map),J.clear();let X0=c.getViewportCount();for(let O0=0;O0<X0;O0++){let D0=c.getViewport(O0);q.set(Z.x*D0.x,Z.y*D0.y,Z.x*D0.z,Z.y*D0.w),b.viewport(q),c.updateMatrices(a,O0),K=c.getFrustum(),z(L,T,c.camera,a,this.type)}if(c.isPointLightShadow!==!0&&this.type===k6)_(c,T);c.needsUpdate=!1}D=this.type,H.needsUpdate=!1,J.setRenderTarget(M,k,w)};function _(I,L){let T=Q.update(G);if(E.defines.VSM_SAMPLES!==I.blurSamples)E.defines.VSM_SAMPLES=I.blurSamples,O.defines.VSM_SAMPLES=I.blurSamples,E.needsUpdate=!0,O.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new s6(U.x,U.y);E.uniforms.shadow_pass.value=I.map.texture,E.uniforms.resolution.value=I.mapSize,E.uniforms.radius.value=I.radius,J.setRenderTarget(I.mapPass),J.clear(),J.renderBufferDirect(L,null,T,E,G,null),O.uniforms.shadow_pass.value=I.mapPass.texture,O.uniforms.resolution.value=I.mapSize,O.uniforms.radius.value=I.radius,J.setRenderTarget(I.map),J.clear(),J.renderBufferDirect(L,null,T,O,G,null)}function R(I,L,T,M){let k=null,w=T.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(w!==void 0)k=w;else if(k=T.isPointLight===!0?X:Y,J.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let b=k.uuid,f=L.uuid,p=N[b];if(p===void 0)p={},N[b]=p;let h=p[f];if(h===void 0)h=k.clone(),p[f]=h,L.addEventListener("dispose",C);k=h}if(k.visible=L.visible,k.wireframe=L.wireframe,M===k6)k.side=L.shadowSide!==null?L.shadowSide:L.side;else k.side=L.shadowSide!==null?L.shadowSide:F[L.side];if(k.alphaMap=L.alphaMap,k.alphaTest=L.alphaTest,k.map=L.map,k.clipShadows=L.clipShadows,k.clippingPlanes=L.clippingPlanes,k.clipIntersection=L.clipIntersection,k.displacementMap=L.displacementMap,k.displacementScale=L.displacementScale,k.displacementBias=L.displacementBias,k.wireframeLinewidth=L.wireframeLinewidth,k.linewidth=L.linewidth,T.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let b=J.properties.get(k);b.light=T}return k}function z(I,L,T,M,k){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&k===k6)&&(!I.frustumCulled||K.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,I.matrixWorld);let f=Q.update(I),p=I.material;if(Array.isArray(p)){let h=f.groups;for(let l=0,a=h.length;l<a;l++){let c=h[l],U0=p[c.materialIndex];if(U0&&U0.visible){let X0=R(I,U0,M,k);I.onBeforeShadow(J,I,L,T,f,X0,c),J.renderBufferDirect(T,null,f,X0,I,c),I.onAfterShadow(J,I,L,T,f,X0,c)}}}else if(p.visible){let h=R(I,p,M,k);I.onBeforeShadow(J,I,L,T,f,h,null),J.renderBufferDirect(T,null,f,h,I,null),I.onAfterShadow(J,I,L,T,f,h,null)}}}let b=I.children;for(let f=0,p=b.length;f<p;f++)z(b[f],L,T,M,k)}function C(I){I.target.removeEventListener("dispose",C);for(let T in N){let M=N[T],k=I.target.uuid;if(k in M)M[k].dispose(),delete M[k]}}}var qF={[uQ]:dQ,[lQ]:sQ,[cQ]:iQ,[i7]:nQ,[dQ]:uQ,[sQ]:lQ,[iQ]:cQ,[nQ]:i7};function YF(J,Q){function $(){let u=!1,V0=new S8,q0=null,$0=new S8(0,0,0,0);return{setMask:function(S0){if(q0!==S0&&!u)J.colorMask(S0,S0,S0,S0),q0=S0},setLocked:function(S0){u=S0},setClear:function(S0,T0,Q8,C8,v8){if(v8===!0)S0*=C8,T0*=C8,Q8*=C8;if(V0.set(S0,T0,Q8,C8),$0.equals(V0)===!1)J.clearColor(S0,T0,Q8,C8),$0.copy(V0)},reset:function(){u=!1,q0=null,$0.set(-1,0,0,0)}}}function K(){let u=!1,V0=!1,q0=null,$0=null,S0=null;return{setReversed:function(T0){if(V0!==T0){let Q8=Q.get("EXT_clip_control");if(V0)Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.ZERO_TO_ONE_EXT);else Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.NEGATIVE_ONE_TO_ONE_EXT);let C8=S0;S0=null,this.setClear(C8)}V0=T0},getReversed:function(){return V0},setTest:function(T0){if(T0)K0(J.DEPTH_TEST);else H0(J.DEPTH_TEST)},setMask:function(T0){if(q0!==T0&&!u)J.depthMask(T0),q0=T0},setFunc:function(T0){if(V0)T0=qF[T0];if($0!==T0){switch(T0){case uQ:J.depthFunc(J.NEVER);break;case dQ:J.depthFunc(J.ALWAYS);break;case lQ:J.depthFunc(J.LESS);break;case i7:J.depthFunc(J.LEQUAL);break;case cQ:J.depthFunc(J.EQUAL);break;case nQ:J.depthFunc(J.GEQUAL);break;case sQ:J.depthFunc(J.GREATER);break;case iQ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}$0=T0}},setLocked:function(T0){u=T0},setClear:function(T0){if(S0!==T0){if(V0)T0=1-T0;J.clearDepth(T0),S0=T0}},reset:function(){u=!1,q0=null,$0=null,S0=null,V0=!1}}}function U(){let u=!1,V0=null,q0=null,$0=null,S0=null,T0=null,Q8=null,C8=null,v8=null;return{setTest:function(H8){if(!u)if(H8)K0(J.STENCIL_TEST);else H0(J.STENCIL_TEST)},setMask:function(H8){if(V0!==H8&&!u)J.stencilMask(H8),V0=H8},setFunc:function(H8,Y9,R9){if(q0!==H8||$0!==Y9||S0!==R9)J.stencilFunc(H8,Y9,R9),q0=H8,$0=Y9,S0=R9},setOp:function(H8,Y9,R9){if(T0!==H8||Q8!==Y9||C8!==R9)J.stencilOp(H8,Y9,R9),T0=H8,Q8=Y9,C8=R9},setLocked:function(H8){u=H8},setClear:function(H8){if(v8!==H8)J.clearStencil(H8),v8=H8},reset:function(){u=!1,V0=null,q0=null,$0=null,S0=null,T0=null,Q8=null,C8=null,v8=null}}}let Z=new $,q=new K,Y=new U,X=new WeakMap,N=new WeakMap,W={},F={},E=new WeakMap,O=[],V=null,G=!1,H=null,D=null,_=null,R=null,z=null,C=null,I=null,L=new D8(0,0,0),T=0,M=!1,k=null,w=null,b=null,f=null,p=null,h=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),l=!1,a=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)a=parseFloat(/^WebGL (\d)/.exec(c)[1]),l=a>=1;else if(c.indexOf("OpenGL ES")!==-1)a=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),l=a>=2;let U0=null,X0={},O0=J.getParameter(J.SCISSOR_BOX),D0=J.getParameter(J.VIEWPORT),s=new S8().fromArray(O0),e=new S8().fromArray(D0);function L0(u,V0,q0,$0){let S0=new Uint8Array(4),T0=J.createTexture();J.bindTexture(u,T0),J.texParameteri(u,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(u,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let Q8=0;Q8<q0;Q8++)if(u===J.TEXTURE_3D||u===J.TEXTURE_2D_ARRAY)J.texImage3D(V0,0,J.RGBA,1,1,$0,0,J.RGBA,J.UNSIGNED_BYTE,S0);else J.texImage2D(V0+Q8,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,S0);return T0}let G0={};G0[J.TEXTURE_2D]=L0(J.TEXTURE_2D,J.TEXTURE_2D,1),G0[J.TEXTURE_CUBE_MAP]=L0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),G0[J.TEXTURE_2D_ARRAY]=L0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),G0[J.TEXTURE_3D]=L0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Z.setClear(0,0,0,1),q.setClear(1),Y.setClear(0),K0(J.DEPTH_TEST),q.setFunc(i7),w0(!1),Q0(EK),K0(J.CULL_FACE),Y0(_6);function K0(u){if(W[u]!==!0)J.enable(u),W[u]=!0}function H0(u){if(W[u]!==!1)J.disable(u),W[u]=!1}function g0(u,V0){if(F[u]!==V0){if(J.bindFramebuffer(u,V0),F[u]=V0,u===J.DRAW_FRAMEBUFFER)F[J.FRAMEBUFFER]=V0;if(u===J.FRAMEBUFFER)F[J.DRAW_FRAMEBUFFER]=V0;return!0}return!1}function f0(u,V0){let q0=O,$0=!1;if(u){if(q0=E.get(V0),q0===void 0)q0=[],E.set(V0,q0);let S0=u.textures;if(q0.length!==S0.length||q0[0]!==J.COLOR_ATTACHMENT0){for(let T0=0,Q8=S0.length;T0<Q8;T0++)q0[T0]=J.COLOR_ATTACHMENT0+T0;q0.length=S0.length,$0=!0}}else if(q0[0]!==J.BACK)q0[0]=J.BACK,$0=!0;if($0)J.drawBuffers(q0)}function t(u){if(V!==u)return J.useProgram(u),V=u,!0;return!1}let E0={[Y7]:J.FUNC_ADD,[PZ]:J.FUNC_SUBTRACT,[AZ]:J.FUNC_REVERSE_SUBTRACT};E0[TZ]=J.MIN,E0[wZ]=J.MAX;let S={[SZ]:J.ZERO,[jZ]:J.ONE,[yZ]:J.SRC_COLOR,[fZ]:J.SRC_ALPHA,[mZ]:J.SRC_ALPHA_SATURATE,[gZ]:J.DST_COLOR,[xZ]:J.DST_ALPHA,[vZ]:J.ONE_MINUS_SRC_COLOR,[bZ]:J.ONE_MINUS_SRC_ALPHA,[pZ]:J.ONE_MINUS_DST_COLOR,[hZ]:J.ONE_MINUS_DST_ALPHA,[uZ]:J.CONSTANT_COLOR,[dZ]:J.ONE_MINUS_CONSTANT_COLOR,[lZ]:J.CONSTANT_ALPHA,[cZ]:J.ONE_MINUS_CONSTANT_ALPHA};function Y0(u,V0,q0,$0,S0,T0,Q8,C8,v8,H8){if(u===_6){if(G===!0)H0(J.BLEND),G=!1;return}if(G===!1)K0(J.BLEND),G=!0;if(u!==CZ){if(u!==H||H8!==M){if(D!==Y7||z!==Y7)J.blendEquation(J.FUNC_ADD),D=Y7,z=Y7;if(H8)switch(u){case s7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case OK:J.blendFunc(J.ONE,J.ONE);break;case HK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case DK:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",u);break}else switch(u){case s7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case OK:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case HK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case DK:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",u);break}_=null,R=null,C=null,I=null,L.set(0,0,0),T=0,H=u,M=H8}return}if(S0=S0||V0,T0=T0||q0,Q8=Q8||$0,V0!==D||S0!==z)J.blendEquationSeparate(E0[V0],E0[S0]),D=V0,z=S0;if(q0!==_||$0!==R||T0!==C||Q8!==I)J.blendFuncSeparate(S[q0],S[$0],S[T0],S[Q8]),_=q0,R=$0,C=T0,I=Q8;if(C8.equals(L)===!1||v8!==T)J.blendColor(C8.r,C8.g,C8.b,v8),L.copy(C8),T=v8;H=u,M=!1}function N0(u,V0){u.side===O9?H0(J.CULL_FACE):K0(J.CULL_FACE);let q0=u.side===b9;if(V0)q0=!q0;w0(q0),u.blending===s7&&u.transparent===!1?Y0(_6):Y0(u.blending,u.blendEquation,u.blendSrc,u.blendDst,u.blendEquationAlpha,u.blendSrcAlpha,u.blendDstAlpha,u.blendColor,u.blendAlpha,u.premultipliedAlpha),q.setFunc(u.depthFunc),q.setTest(u.depthTest),q.setMask(u.depthWrite),Z.setMask(u.colorWrite);let $0=u.stencilWrite;if(Y.setTest($0),$0)Y.setMask(u.stencilWriteMask),Y.setFunc(u.stencilFunc,u.stencilRef,u.stencilFuncMask),Y.setOp(u.stencilFail,u.stencilZFail,u.stencilZPass);I0(u.polygonOffset,u.polygonOffsetFactor,u.polygonOffsetUnits),u.alphaToCoverage===!0?K0(J.SAMPLE_ALPHA_TO_COVERAGE):H0(J.SAMPLE_ALPHA_TO_COVERAGE)}function w0(u){if(k!==u){if(u)J.frontFace(J.CW);else J.frontFace(J.CCW);k=u}}function Q0(u){if(u!==LZ){if(K0(J.CULL_FACE),u!==w)if(u===EK)J.cullFace(J.BACK);else if(u===BZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else H0(J.CULL_FACE);w=u}function l0(u){if(u!==b){if(l)J.lineWidth(u);b=u}}function I0(u,V0,q0){if(u){if(K0(J.POLYGON_OFFSET_FILL),f!==V0||p!==q0)J.polygonOffset(V0,q0),f=V0,p=q0}else H0(J.POLYGON_OFFSET_FILL)}function h0(u){if(u)K0(J.SCISSOR_TEST);else H0(J.SCISSOR_TEST)}function v(u){if(u===void 0)u=J.TEXTURE0+h-1;if(U0!==u)J.activeTexture(u),U0=u}function B(u,V0,q0){if(q0===void 0)if(U0===null)q0=J.TEXTURE0+h-1;else q0=U0;let $0=X0[q0];if($0===void 0)$0={type:void 0,texture:void 0},X0[q0]=$0;if($0.type!==u||$0.texture!==V0){if(U0!==q0)J.activeTexture(q0),U0=q0;J.bindTexture(u,V0||G0[u]),$0.type=u,$0.texture=V0}}function n(){let u=X0[U0];if(u!==void 0&&u.type!==void 0)J.bindTexture(u.type,null),u.type=void 0,u.texture=void 0}function Z0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(u){console.error("THREE.WebGLState:",u)}}function W0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(u){console.error("THREE.WebGLState:",u)}}function J0(){try{J.texSubImage2D.apply(J,arguments)}catch(u){console.error("THREE.WebGLState:",u)}}function s0(){try{J.texSubImage3D.apply(J,arguments)}catch(u){console.error("THREE.WebGLState:",u)}}function P0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(u){console.error("THREE.WebGLState:",u)}}function C0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(u){console.error("THREE.WebGLState:",u)}}function a0(){try{J.texStorage2D.apply(J,arguments)}catch(u){console.error("THREE.WebGLState:",u)}}function _0(){try{J.texStorage3D.apply(J,arguments)}catch(u){console.error("THREE.WebGLState:",u)}}function B0(){try{J.texImage2D.apply(J,arguments)}catch(u){console.error("THREE.WebGLState:",u)}}function $8(){try{J.texImage3D.apply(J,arguments)}catch(u){console.error("THREE.WebGLState:",u)}}function r0(u){if(s.equals(u)===!1)J.scissor(u.x,u.y,u.z,u.w),s.copy(u)}function p0(u){if(e.equals(u)===!1)J.viewport(u.x,u.y,u.z,u.w),e.copy(u)}function t0(u,V0){let q0=N.get(V0);if(q0===void 0)q0=new WeakMap,N.set(V0,q0);let $0=q0.get(u);if($0===void 0)$0=J.getUniformBlockIndex(V0,u.name),q0.set(u,$0)}function e0(u,V0){let $0=N.get(V0).get(u);if(X.get(V0)!==$0)J.uniformBlockBinding(V0,$0,u.__bindingPointIndex),X.set(V0,$0)}function k8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),q.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),W={},U0=null,X0={},F={},E=new WeakMap,O=[],V=null,G=!1,H=null,D=null,_=null,R=null,z=null,C=null,I=null,L=new D8(0,0,0),T=0,M=!1,k=null,w=null,b=null,f=null,p=null,s.set(0,0,J.canvas.width,J.canvas.height),e.set(0,0,J.canvas.width,J.canvas.height),Z.reset(),q.reset(),Y.reset()}return{buffers:{color:Z,depth:q,stencil:Y},enable:K0,disable:H0,bindFramebuffer:g0,drawBuffers:f0,useProgram:t,setBlending:Y0,setMaterial:N0,setFlipSided:w0,setCullFace:Q0,setLineWidth:l0,setPolygonOffset:I0,setScissorTest:h0,activeTexture:v,bindTexture:B,unbindTexture:n,compressedTexImage2D:Z0,compressedTexImage3D:W0,texImage2D:B0,texImage3D:$8,updateUBOMapping:t0,uniformBlockBinding:e0,texStorage2D:a0,texStorage3D:_0,texSubImage2D:J0,texSubImage3D:s0,compressedTexSubImage2D:P0,compressedTexSubImage3D:C0,scissor:r0,viewport:p0,reset:k8}}function NF(J,Q,$,K,U,Z,q){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),N=new k0,W=new WeakMap,F,E=new WeakMap,O=!1;try{O=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(v){}function V(v,B){return O?new OffscreenCanvas(v,B):d7("canvas")}function G(v,B,n){let Z0=1,W0=h0(v);if(W0.width>n||W0.height>n)Z0=n/Math.max(W0.width,W0.height);if(Z0<1)if(typeof HTMLImageElement!=="undefined"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&v instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&v instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&v instanceof VideoFrame){let J0=Math.floor(Z0*W0.width),s0=Math.floor(Z0*W0.height);if(F===void 0)F=V(J0,s0);let P0=B?V(J0,s0):F;return P0.width=J0,P0.height=s0,P0.getContext("2d").drawImage(v,0,0,J0,s0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W0.width+"x"+W0.height+") to ("+J0+"x"+s0+")."),P0}else{if("data"in v)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W0.width+"x"+W0.height+").");return v}return v}function H(v){return v.generateMipmaps}function D(v){J.generateMipmap(v)}function _(v){if(v.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(v.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function R(v,B,n,Z0,W0=!1){if(v!==null){if(J[v]!==void 0)return J[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let J0=B;if(B===J.RED){if(n===J.FLOAT)J0=J.R32F;if(n===J.HALF_FLOAT)J0=J.R16F;if(n===J.UNSIGNED_BYTE)J0=J.R8}if(B===J.RED_INTEGER){if(n===J.UNSIGNED_BYTE)J0=J.R8UI;if(n===J.UNSIGNED_SHORT)J0=J.R16UI;if(n===J.UNSIGNED_INT)J0=J.R32UI;if(n===J.BYTE)J0=J.R8I;if(n===J.SHORT)J0=J.R16I;if(n===J.INT)J0=J.R32I}if(B===J.RG){if(n===J.FLOAT)J0=J.RG32F;if(n===J.HALF_FLOAT)J0=J.RG16F;if(n===J.UNSIGNED_BYTE)J0=J.RG8}if(B===J.RG_INTEGER){if(n===J.UNSIGNED_BYTE)J0=J.RG8UI;if(n===J.UNSIGNED_SHORT)J0=J.RG16UI;if(n===J.UNSIGNED_INT)J0=J.RG32UI;if(n===J.BYTE)J0=J.RG8I;if(n===J.SHORT)J0=J.RG16I;if(n===J.INT)J0=J.RG32I}if(B===J.RGB_INTEGER){if(n===J.UNSIGNED_BYTE)J0=J.RGB8UI;if(n===J.UNSIGNED_SHORT)J0=J.RGB16UI;if(n===J.UNSIGNED_INT)J0=J.RGB32UI;if(n===J.BYTE)J0=J.RGB8I;if(n===J.SHORT)J0=J.RGB16I;if(n===J.INT)J0=J.RGB32I}if(B===J.RGBA_INTEGER){if(n===J.UNSIGNED_BYTE)J0=J.RGBA8UI;if(n===J.UNSIGNED_SHORT)J0=J.RGBA16UI;if(n===J.UNSIGNED_INT)J0=J.RGBA32UI;if(n===J.BYTE)J0=J.RGBA8I;if(n===J.SHORT)J0=J.RGBA16I;if(n===J.INT)J0=J.RGBA32I}if(B===J.RGB){if(n===J.UNSIGNED_INT_5_9_9_9_REV)J0=J.RGB9_E5}if(B===J.RGBA){let s0=W0?iK:z8.getTransfer(Z0);if(n===J.FLOAT)J0=J.RGBA32F;if(n===J.HALF_FLOAT)J0=J.RGBA16F;if(n===J.UNSIGNED_BYTE)J0=s0===p8?J.SRGB8_ALPHA8:J.RGBA8;if(n===J.UNSIGNED_SHORT_4_4_4_4)J0=J.RGBA4;if(n===J.UNSIGNED_SHORT_5_5_5_1)J0=J.RGB5_A1}if(J0===J.R16F||J0===J.R32F||J0===J.RG16F||J0===J.RG32F||J0===J.RGBA16F||J0===J.RGBA32F)Q.get("EXT_color_buffer_float");return J0}function z(v,B){let n;if(v){if(B===null||B===F7||B===O7)n=J.DEPTH24_STENCIL8;else if(B===U6)n=J.DEPTH32F_STENCIL8;else if(B===t7)n=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(B===null||B===F7||B===O7)n=J.DEPTH_COMPONENT24;else if(B===U6)n=J.DEPTH_COMPONENT32F;else if(B===t7)n=J.DEPTH_COMPONENT16;return n}function C(v,B){if(H(v)===!0||v.isFramebufferTexture&&v.minFilter!==W7&&v.minFilter!==I6)return Math.log2(Math.max(B.width,B.height))+1;else if(v.mipmaps!==void 0&&v.mipmaps.length>0)return v.mipmaps.length;else if(v.isCompressedTexture&&Array.isArray(v.image))return B.mipmaps.length;else return 1}function I(v){let B=v.target;if(B.removeEventListener("dispose",I),T(B),B.isVideoTexture)W.delete(B)}function L(v){let B=v.target;B.removeEventListener("dispose",L),k(B)}function T(v){let B=K.get(v);if(B.__webglInit===void 0)return;let n=v.source,Z0=E.get(n);if(Z0){let W0=Z0[B.__cacheKey];if(W0.usedTimes--,W0.usedTimes===0)M(v);if(Object.keys(Z0).length===0)E.delete(n)}K.remove(v)}function M(v){let B=K.get(v);J.deleteTexture(B.__webglTexture);let n=v.source,Z0=E.get(n);delete Z0[B.__cacheKey],q.memory.textures--}function k(v){let B=K.get(v);if(v.depthTexture)v.depthTexture.dispose(),K.remove(v.depthTexture);if(v.isWebGLCubeRenderTarget)for(let Z0=0;Z0<6;Z0++){if(Array.isArray(B.__webglFramebuffer[Z0]))for(let W0=0;W0<B.__webglFramebuffer[Z0].length;W0++)J.deleteFramebuffer(B.__webglFramebuffer[Z0][W0]);else J.deleteFramebuffer(B.__webglFramebuffer[Z0]);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer[Z0])}else{if(Array.isArray(B.__webglFramebuffer))for(let Z0=0;Z0<B.__webglFramebuffer.length;Z0++)J.deleteFramebuffer(B.__webglFramebuffer[Z0]);else J.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer);if(B.__webglMultisampledFramebuffer)J.deleteFramebuffer(B.__webglMultisampledFramebuffer);if(B.__webglColorRenderbuffer){for(let Z0=0;Z0<B.__webglColorRenderbuffer.length;Z0++)if(B.__webglColorRenderbuffer[Z0])J.deleteRenderbuffer(B.__webglColorRenderbuffer[Z0])}if(B.__webglDepthRenderbuffer)J.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let n=v.textures;for(let Z0=0,W0=n.length;Z0<W0;Z0++){let J0=K.get(n[Z0]);if(J0.__webglTexture)J.deleteTexture(J0.__webglTexture),q.memory.textures--;K.remove(n[Z0])}K.remove(v)}let w=0;function b(){w=0}function f(){let v=w;if(v>=U.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+U.maxTextures);return w+=1,v}function p(v){let B=[];return B.push(v.wrapS),B.push(v.wrapT),B.push(v.wrapR||0),B.push(v.magFilter),B.push(v.minFilter),B.push(v.anisotropy),B.push(v.internalFormat),B.push(v.format),B.push(v.type),B.push(v.generateMipmaps),B.push(v.premultiplyAlpha),B.push(v.flipY),B.push(v.unpackAlignment),B.push(v.colorSpace),B.join()}function h(v,B){let n=K.get(v);if(v.isVideoTexture)l0(v);if(v.isRenderTargetTexture===!1&&v.version>0&&n.__version!==v.version){let Z0=v.image;if(Z0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{e(n,v,B);return}}$.bindTexture(J.TEXTURE_2D,n.__webglTexture,J.TEXTURE0+B)}function l(v,B){let n=K.get(v);if(v.version>0&&n.__version!==v.version){e(n,v,B);return}$.bindTexture(J.TEXTURE_2D_ARRAY,n.__webglTexture,J.TEXTURE0+B)}function a(v,B){let n=K.get(v);if(v.version>0&&n.__version!==v.version){e(n,v,B);return}$.bindTexture(J.TEXTURE_3D,n.__webglTexture,J.TEXTURE0+B)}function c(v,B){let n=K.get(v);if(v.version>0&&n.__version!==v.version){L0(n,v,B);return}$.bindTexture(J.TEXTURE_CUBE_MAP,n.__webglTexture,J.TEXTURE0+B)}let U0={[a7]:J.REPEAT,[a9]:J.CLAMP_TO_EDGE,[Q1]:J.MIRRORED_REPEAT},X0={[W7]:J.NEAREST,[$1]:J.NEAREST_MIPMAP_NEAREST,[r7]:J.NEAREST_MIPMAP_LINEAR,[I6]:J.LINEAR,[rQ]:J.LINEAR_MIPMAP_NEAREST,[E7]:J.LINEAR_MIPMAP_LINEAR},O0={[G1]:J.NEVER,[_1]:J.ALWAYS,[V1]:J.LESS,[rK]:J.LEQUAL,[R1]:J.EQUAL,[k1]:J.GEQUAL,[M1]:J.GREATER,[z1]:J.NOTEQUAL};function D0(v,B){if(B.type===U6&&Q.has("OES_texture_float_linear")===!1&&(B.magFilter===I6||B.magFilter===rQ||B.magFilter===r7||B.magFilter===E7||B.minFilter===I6||B.minFilter===rQ||B.minFilter===r7||B.minFilter===E7))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(v,J.TEXTURE_WRAP_S,U0[B.wrapS]),J.texParameteri(v,J.TEXTURE_WRAP_T,U0[B.wrapT]),v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texParameteri(v,J.TEXTURE_WRAP_R,U0[B.wrapR]);if(J.texParameteri(v,J.TEXTURE_MAG_FILTER,X0[B.magFilter]),J.texParameteri(v,J.TEXTURE_MIN_FILTER,X0[B.minFilter]),B.compareFunction)J.texParameteri(v,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(v,J.TEXTURE_COMPARE_FUNC,O0[B.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===W7)return;if(B.minFilter!==r7&&B.minFilter!==E7)return;if(B.type===U6&&Q.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||K.get(B).__currentAnisotropy){let n=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(v,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,U.getMaxAnisotropy())),K.get(B).__currentAnisotropy=B.anisotropy}}}function s(v,B){let n=!1;if(v.__webglInit===void 0)v.__webglInit=!0,B.addEventListener("dispose",I);let Z0=B.source,W0=E.get(Z0);if(W0===void 0)W0={},E.set(Z0,W0);let J0=p(B);if(J0!==v.__cacheKey){if(W0[J0]===void 0)W0[J0]={texture:J.createTexture(),usedTimes:0},q.memory.textures++,n=!0;W0[J0].usedTimes++;let s0=W0[v.__cacheKey];if(s0!==void 0){if(W0[v.__cacheKey].usedTimes--,s0.usedTimes===0)M(B)}v.__cacheKey=J0,v.__webglTexture=W0[J0].texture}return n}function e(v,B,n){let Z0=J.TEXTURE_2D;if(B.isDataArrayTexture||B.isCompressedArrayTexture)Z0=J.TEXTURE_2D_ARRAY;if(B.isData3DTexture)Z0=J.TEXTURE_3D;let W0=s(v,B),J0=B.source;$.bindTexture(Z0,v.__webglTexture,J.TEXTURE0+n);let s0=K.get(J0);if(J0.version!==s0.__version||W0===!0){$.activeTexture(J.TEXTURE0+n);let P0=z8.getPrimaries(z8.workingColorSpace),C0=B.colorSpace===PJ?null:z8.getPrimaries(B.colorSpace),a0=B.colorSpace===PJ||P0===C0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,a0);let _0=G(B.image,!1,U.maxTextureSize);_0=I0(B,_0);let B0=Z.convert(B.format,B.colorSpace),$8=Z.convert(B.type),r0=R(B.internalFormat,B0,$8,B.colorSpace,B.isVideoTexture);D0(Z0,B);let p0,t0=B.mipmaps,e0=B.isVideoTexture!==!0,k8=s0.__version===void 0||W0===!0,u=J0.dataReady,V0=C(B,_0);if(B.isDepthTexture){if(r0=z(B.format===e7,B.type),k8)if(e0)$.texStorage2D(J.TEXTURE_2D,1,r0,_0.width,_0.height);else $.texImage2D(J.TEXTURE_2D,0,r0,_0.width,_0.height,0,B0,$8,null)}else if(B.isDataTexture)if(t0.length>0){if(e0&&k8)$.texStorage2D(J.TEXTURE_2D,V0,r0,t0[0].width,t0[0].height);for(let q0=0,$0=t0.length;q0<$0;q0++)if(p0=t0[q0],e0){if(u)$.texSubImage2D(J.TEXTURE_2D,q0,0,0,p0.width,p0.height,B0,$8,p0.data)}else $.texImage2D(J.TEXTURE_2D,q0,r0,p0.width,p0.height,0,B0,$8,p0.data);B.generateMipmaps=!1}else if(e0){if(k8)$.texStorage2D(J.TEXTURE_2D,V0,r0,_0.width,_0.height);if(u)$.texSubImage2D(J.TEXTURE_2D,0,0,0,_0.width,_0.height,B0,$8,_0.data)}else $.texImage2D(J.TEXTURE_2D,0,r0,_0.width,_0.height,0,B0,$8,_0.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){if(e0&&k8)$.texStorage3D(J.TEXTURE_2D_ARRAY,V0,r0,t0[0].width,t0[0].height,_0.depth);for(let q0=0,$0=t0.length;q0<$0;q0++)if(p0=t0[q0],B.format!==B6)if(B0!==null)if(e0){if(u)if(B.layerUpdates.size>0){let S0=PU(p0.width,p0.height,B.format,B.type);for(let T0 of B.layerUpdates){let Q8=p0.data.subarray(T0*S0/p0.data.BYTES_PER_ELEMENT,(T0+1)*S0/p0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,q0,0,0,T0,p0.width,p0.height,1,B0,Q8)}B.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,q0,0,0,0,p0.width,p0.height,_0.depth,B0,p0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,q0,r0,p0.width,p0.height,_0.depth,0,p0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(e0){if(u)$.texSubImage3D(J.TEXTURE_2D_ARRAY,q0,0,0,0,p0.width,p0.height,_0.depth,B0,$8,p0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,q0,r0,p0.width,p0.height,_0.depth,0,B0,$8,p0.data)}else{if(e0&&k8)$.texStorage2D(J.TEXTURE_2D,V0,r0,t0[0].width,t0[0].height);for(let q0=0,$0=t0.length;q0<$0;q0++)if(p0=t0[q0],B.format!==B6)if(B0!==null)if(e0){if(u)$.compressedTexSubImage2D(J.TEXTURE_2D,q0,0,0,p0.width,p0.height,B0,p0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,q0,r0,p0.width,p0.height,0,p0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(e0){if(u)$.texSubImage2D(J.TEXTURE_2D,q0,0,0,p0.width,p0.height,B0,$8,p0.data)}else $.texImage2D(J.TEXTURE_2D,q0,r0,p0.width,p0.height,0,B0,$8,p0.data)}else if(B.isDataArrayTexture)if(e0){if(k8)$.texStorage3D(J.TEXTURE_2D_ARRAY,V0,r0,_0.width,_0.height,_0.depth);if(u)if(B.layerUpdates.size>0){let q0=PU(_0.width,_0.height,B.format,B.type);for(let $0 of B.layerUpdates){let S0=_0.data.subarray($0*q0/_0.data.BYTES_PER_ELEMENT,($0+1)*q0/_0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,$0,_0.width,_0.height,1,B0,$8,S0)}B.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,_0.width,_0.height,_0.depth,B0,$8,_0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,r0,_0.width,_0.height,_0.depth,0,B0,$8,_0.data);else if(B.isData3DTexture)if(e0){if(k8)$.texStorage3D(J.TEXTURE_3D,V0,r0,_0.width,_0.height,_0.depth);if(u)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,_0.width,_0.height,_0.depth,B0,$8,_0.data)}else $.texImage3D(J.TEXTURE_3D,0,r0,_0.width,_0.height,_0.depth,0,B0,$8,_0.data);else if(B.isFramebufferTexture){if(k8)if(e0)$.texStorage2D(J.TEXTURE_2D,V0,r0,_0.width,_0.height);else{let{width:q0,height:$0}=_0;for(let S0=0;S0<V0;S0++)$.texImage2D(J.TEXTURE_2D,S0,r0,q0,$0,0,B0,$8,null),q0>>=1,$0>>=1}}else if(t0.length>0){if(e0&&k8){let q0=h0(t0[0]);$.texStorage2D(J.TEXTURE_2D,V0,r0,q0.width,q0.height)}for(let q0=0,$0=t0.length;q0<$0;q0++)if(p0=t0[q0],e0){if(u)$.texSubImage2D(J.TEXTURE_2D,q0,0,0,B0,$8,p0)}else $.texImage2D(J.TEXTURE_2D,q0,r0,B0,$8,p0);B.generateMipmaps=!1}else if(e0){if(k8){let q0=h0(_0);$.texStorage2D(J.TEXTURE_2D,V0,r0,q0.width,q0.height)}if(u)$.texSubImage2D(J.TEXTURE_2D,0,0,0,B0,$8,_0)}else $.texImage2D(J.TEXTURE_2D,0,r0,B0,$8,_0);if(H(B))D(Z0);if(s0.__version=J0.version,B.onUpdate)B.onUpdate(B)}v.__version=B.version}function L0(v,B,n){if(B.image.length!==6)return;let Z0=s(v,B),W0=B.source;$.bindTexture(J.TEXTURE_CUBE_MAP,v.__webglTexture,J.TEXTURE0+n);let J0=K.get(W0);if(W0.version!==J0.__version||Z0===!0){$.activeTexture(J.TEXTURE0+n);let s0=z8.getPrimaries(z8.workingColorSpace),P0=B.colorSpace===PJ?null:z8.getPrimaries(B.colorSpace),C0=B.colorSpace===PJ||s0===P0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,C0);let a0=B.isCompressedTexture||B.image[0].isCompressedTexture,_0=B.image[0]&&B.image[0].isDataTexture,B0=[];for(let $0=0;$0<6;$0++){if(!a0&&!_0)B0[$0]=G(B.image[$0],!0,U.maxCubemapSize);else B0[$0]=_0?B.image[$0].image:B.image[$0];B0[$0]=I0(B,B0[$0])}let $8=B0[0],r0=Z.convert(B.format,B.colorSpace),p0=Z.convert(B.type),t0=R(B.internalFormat,r0,p0,B.colorSpace),e0=B.isVideoTexture!==!0,k8=J0.__version===void 0||Z0===!0,u=W0.dataReady,V0=C(B,$8);D0(J.TEXTURE_CUBE_MAP,B);let q0;if(a0){if(e0&&k8)$.texStorage2D(J.TEXTURE_CUBE_MAP,V0,t0,$8.width,$8.height);for(let $0=0;$0<6;$0++){q0=B0[$0].mipmaps;for(let S0=0;S0<q0.length;S0++){let T0=q0[S0];if(B.format!==B6)if(r0!==null)if(e0){if(u)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,S0,0,0,T0.width,T0.height,r0,T0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,S0,t0,T0.width,T0.height,0,T0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(e0){if(u)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,S0,0,0,T0.width,T0.height,r0,p0,T0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,S0,t0,T0.width,T0.height,0,r0,p0,T0.data)}}}else{if(q0=B.mipmaps,e0&&k8){if(q0.length>0)V0++;let $0=h0(B0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,V0,t0,$0.width,$0.height)}for(let $0=0;$0<6;$0++)if(_0){if(e0){if(u)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,0,0,B0[$0].width,B0[$0].height,r0,p0,B0[$0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,t0,B0[$0].width,B0[$0].height,0,r0,p0,B0[$0].data);for(let S0=0;S0<q0.length;S0++){let Q8=q0[S0].image[$0].image;if(e0){if(u)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,S0+1,0,0,Q8.width,Q8.height,r0,p0,Q8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,S0+1,t0,Q8.width,Q8.height,0,r0,p0,Q8.data)}}else{if(e0){if(u)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,0,0,r0,p0,B0[$0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0,t0,r0,p0,B0[$0]);for(let S0=0;S0<q0.length;S0++){let T0=q0[S0];if(e0){if(u)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,S0+1,0,0,r0,p0,T0.image[$0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,S0+1,t0,r0,p0,T0.image[$0])}}}if(H(B))D(J.TEXTURE_CUBE_MAP);if(J0.__version=W0.version,B.onUpdate)B.onUpdate(B)}v.__version=B.version}function G0(v,B,n,Z0,W0,J0){let s0=Z.convert(n.format,n.colorSpace),P0=Z.convert(n.type),C0=R(n.internalFormat,s0,P0,n.colorSpace),a0=K.get(B),_0=K.get(n);if(_0.__renderTarget=B,!a0.__hasExternalTextures){let B0=Math.max(1,B.width>>J0),$8=Math.max(1,B.height>>J0);if(W0===J.TEXTURE_3D||W0===J.TEXTURE_2D_ARRAY)$.texImage3D(W0,J0,C0,B0,$8,B.depth,0,s0,P0,null);else $.texImage2D(W0,J0,C0,B0,$8,0,s0,P0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,v),Q0(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Z0,W0,_0.__webglTexture,0,w0(B));else if(W0===J.TEXTURE_2D||W0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&W0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Z0,W0,_0.__webglTexture,J0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function K0(v,B,n){if(J.bindRenderbuffer(J.RENDERBUFFER,v),B.depthBuffer){let Z0=B.depthTexture,W0=Z0&&Z0.isDepthTexture?Z0.type:null,J0=z(B.stencilBuffer,W0),s0=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,P0=w0(B);if(Q0(B))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,P0,J0,B.width,B.height);else if(n)J.renderbufferStorageMultisample(J.RENDERBUFFER,P0,J0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,J0,B.width,B.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,s0,J.RENDERBUFFER,v)}else{let Z0=B.textures;for(let W0=0;W0<Z0.length;W0++){let J0=Z0[W0],s0=Z.convert(J0.format,J0.colorSpace),P0=Z.convert(J0.type),C0=R(J0.internalFormat,s0,P0,J0.colorSpace),a0=w0(B);if(n&&Q0(B)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,a0,C0,B.width,B.height);else if(Q0(B))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,a0,C0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,C0,B.width,B.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function H0(v,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,v),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z0=K.get(B.depthTexture);if(Z0.__renderTarget=B,!Z0.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0;h(B.depthTexture,0);let W0=Z0.__webglTexture,J0=w0(B);if(B.depthTexture.format===tQ)if(Q0(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,W0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,W0,0);else if(B.depthTexture.format===e7)if(Q0(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,W0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,W0,0);else throw new Error("Unknown depthTexture format")}function g0(v){let B=K.get(v),n=v.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==v.depthTexture){let Z0=v.depthTexture;if(B.__depthDisposeCallback)B.__depthDisposeCallback();if(Z0){let W0=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,Z0.removeEventListener("dispose",W0)};Z0.addEventListener("dispose",W0),B.__depthDisposeCallback=W0}B.__boundDepthTexture=Z0}if(v.depthTexture&&!B.__autoAllocateDepthBuffer){if(n)throw new Error("target.depthTexture not supported in Cube render targets");H0(B.__webglFramebuffer,v)}else if(n){B.__webglDepthbuffer=[];for(let Z0=0;Z0<6;Z0++)if($.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[Z0]),B.__webglDepthbuffer[Z0]===void 0)B.__webglDepthbuffer[Z0]=J.createRenderbuffer(),K0(B.__webglDepthbuffer[Z0],v,!1);else{let W0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,J0=B.__webglDepthbuffer[Z0];J.bindRenderbuffer(J.RENDERBUFFER,J0),J.framebufferRenderbuffer(J.FRAMEBUFFER,W0,J.RENDERBUFFER,J0)}}else if($.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=J.createRenderbuffer(),K0(B.__webglDepthbuffer,v,!1);else{let Z0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,W0=B.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,W0),J.framebufferRenderbuffer(J.FRAMEBUFFER,Z0,J.RENDERBUFFER,W0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function f0(v,B,n){let Z0=K.get(v);if(B!==void 0)G0(Z0.__webglFramebuffer,v,v.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(n!==void 0)g0(v)}function t(v){let B=v.texture,n=K.get(v),Z0=K.get(B);v.addEventListener("dispose",L);let W0=v.textures,J0=v.isWebGLCubeRenderTarget===!0,s0=W0.length>1;if(!s0){if(Z0.__webglTexture===void 0)Z0.__webglTexture=J.createTexture();Z0.__version=B.version,q.memory.textures++}if(J0){n.__webglFramebuffer=[];for(let P0=0;P0<6;P0++)if(B.mipmaps&&B.mipmaps.length>0){n.__webglFramebuffer[P0]=[];for(let C0=0;C0<B.mipmaps.length;C0++)n.__webglFramebuffer[P0][C0]=J.createFramebuffer()}else n.__webglFramebuffer[P0]=J.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){n.__webglFramebuffer=[];for(let P0=0;P0<B.mipmaps.length;P0++)n.__webglFramebuffer[P0]=J.createFramebuffer()}else n.__webglFramebuffer=J.createFramebuffer();if(s0)for(let P0=0,C0=W0.length;P0<C0;P0++){let a0=K.get(W0[P0]);if(a0.__webglTexture===void 0)a0.__webglTexture=J.createTexture(),q.memory.textures++}if(v.samples>0&&Q0(v)===!1){n.__webglMultisampledFramebuffer=J.createFramebuffer(),n.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let P0=0;P0<W0.length;P0++){let C0=W0[P0];n.__webglColorRenderbuffer[P0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,n.__webglColorRenderbuffer[P0]);let a0=Z.convert(C0.format,C0.colorSpace),_0=Z.convert(C0.type),B0=R(C0.internalFormat,a0,_0,C0.colorSpace,v.isXRRenderTarget===!0),$8=w0(v);J.renderbufferStorageMultisample(J.RENDERBUFFER,$8,B0,v.width,v.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.RENDERBUFFER,n.__webglColorRenderbuffer[P0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),v.depthBuffer)n.__webglDepthRenderbuffer=J.createRenderbuffer(),K0(n.__webglDepthRenderbuffer,v,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(J0){$.bindTexture(J.TEXTURE_CUBE_MAP,Z0.__webglTexture),D0(J.TEXTURE_CUBE_MAP,B);for(let P0=0;P0<6;P0++)if(B.mipmaps&&B.mipmaps.length>0)for(let C0=0;C0<B.mipmaps.length;C0++)G0(n.__webglFramebuffer[P0][C0],v,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,C0);else G0(n.__webglFramebuffer[P0],v,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0);if(H(B))D(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(s0){for(let P0=0,C0=W0.length;P0<C0;P0++){let a0=W0[P0],_0=K.get(a0);if($.bindTexture(J.TEXTURE_2D,_0.__webglTexture),D0(J.TEXTURE_2D,a0),G0(n.__webglFramebuffer,v,a0,J.COLOR_ATTACHMENT0+P0,J.TEXTURE_2D,0),H(a0))D(J.TEXTURE_2D)}$.unbindTexture()}else{let P0=J.TEXTURE_2D;if(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)P0=v.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(P0,Z0.__webglTexture),D0(P0,B),B.mipmaps&&B.mipmaps.length>0)for(let C0=0;C0<B.mipmaps.length;C0++)G0(n.__webglFramebuffer[C0],v,B,J.COLOR_ATTACHMENT0,P0,C0);else G0(n.__webglFramebuffer,v,B,J.COLOR_ATTACHMENT0,P0,0);if(H(B))D(P0);$.unbindTexture()}if(v.depthBuffer)g0(v)}function E0(v){let B=v.textures;for(let n=0,Z0=B.length;n<Z0;n++){let W0=B[n];if(H(W0)){let J0=_(v),s0=K.get(W0).__webglTexture;$.bindTexture(J0,s0),D(J0),$.unbindTexture()}}}let S=[],Y0=[];function N0(v){if(v.samples>0){if(Q0(v)===!1){let{textures:B,width:n,height:Z0}=v,W0=J.COLOR_BUFFER_BIT,J0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,s0=K.get(v),P0=B.length>1;if(P0)for(let C0=0;C0<B.length;C0++)$.bindFramebuffer(J.FRAMEBUFFER,s0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+C0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,s0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+C0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,s0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,s0.__webglFramebuffer);for(let C0=0;C0<B.length;C0++){if(v.resolveDepthBuffer){if(v.depthBuffer)W0|=J.DEPTH_BUFFER_BIT;if(v.stencilBuffer&&v.resolveStencilBuffer)W0|=J.STENCIL_BUFFER_BIT}if(P0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,s0.__webglColorRenderbuffer[C0]);let a0=K.get(B[C0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,a0,0)}if(J.blitFramebuffer(0,0,n,Z0,0,0,n,Z0,W0,J.NEAREST),X===!0){if(S.length=0,Y0.length=0,S.push(J.COLOR_ATTACHMENT0+C0),v.depthBuffer&&v.resolveDepthBuffer===!1)S.push(J0),Y0.push(J0),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,Y0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,S)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),P0)for(let C0=0;C0<B.length;C0++){$.bindFramebuffer(J.FRAMEBUFFER,s0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+C0,J.RENDERBUFFER,s0.__webglColorRenderbuffer[C0]);let a0=K.get(B[C0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,s0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+C0,J.TEXTURE_2D,a0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,s0.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&X){let B=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[B])}}}function w0(v){return Math.min(U.maxSamples,v.samples)}function Q0(v){let B=K.get(v);return v.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function l0(v){let B=q.render.frame;if(W.get(v)!==B)W.set(v,B),v.update()}function I0(v,B){let{colorSpace:n,format:Z0,type:W0}=v;if(v.isCompressedTexture===!0||v.isVideoTexture===!0)return B;if(n!==AJ&&n!==PJ)if(z8.getTransfer(n)===p8){if(Z0!==B6||W0!==EJ)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",n);return B}function h0(v){if(typeof HTMLImageElement!=="undefined"&&v instanceof HTMLImageElement)N.width=v.naturalWidth||v.width,N.height=v.naturalHeight||v.height;else if(typeof VideoFrame!=="undefined"&&v instanceof VideoFrame)N.width=v.displayWidth,N.height=v.displayHeight;else N.width=v.width,N.height=v.height;return N}this.allocateTextureUnit=f,this.resetTextureUnits=b,this.setTexture2D=h,this.setTexture2DArray=l,this.setTexture3D=a,this.setTextureCube=c,this.rebindTextures=f0,this.setupRenderTarget=t,this.updateRenderTargetMipmap=E0,this.updateMultisampleRenderTarget=N0,this.setupDepthRenderbuffer=g0,this.setupFrameBufferTexture=G0,this.useMultisampledRTT=Q0}function XF(J,Q){function $(K,U=PJ){let Z,q=z8.getTransfer(U);if(K===EJ)return J.UNSIGNED_BYTE;if(K===VK)return J.UNSIGNED_SHORT_4_4_4_4;if(K===RK)return J.UNSIGNED_SHORT_5_5_5_1;if(K===Z1)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===K1)return J.BYTE;if(K===U1)return J.SHORT;if(K===t7)return J.UNSIGNED_SHORT;if(K===GK)return J.INT;if(K===F7)return J.UNSIGNED_INT;if(K===U6)return J.FLOAT;if(K===L6)return J.HALF_FLOAT;if(K===q1)return J.ALPHA;if(K===Y1)return J.RGB;if(K===B6)return J.RGBA;if(K===N1)return J.LUMINANCE;if(K===X1)return J.LUMINANCE_ALPHA;if(K===tQ)return J.DEPTH_COMPONENT;if(K===e7)return J.DEPTH_STENCIL;if(K===W1)return J.RED;if(K===MK)return J.RED_INTEGER;if(K===E1)return J.RG;if(K===zK)return J.RG_INTEGER;if(K===kK)return J.RGBA_INTEGER;if(K===eQ||K===J$||K===Q$||K===$$)if(q===p8)if(Z=Q.get("WEBGL_compressed_texture_s3tc_srgb"),Z!==null){if(K===eQ)return Z.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===J$)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===Q$)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===$$)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Z=Q.get("WEBGL_compressed_texture_s3tc"),Z!==null){if(K===eQ)return Z.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===J$)return Z.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===Q$)return Z.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===$$)return Z.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===_K||K===IK||K===LK||K===BK)if(Z=Q.get("WEBGL_compressed_texture_pvrtc"),Z!==null){if(K===_K)return Z.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===IK)return Z.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===LK)return Z.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===BK)return Z.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===CK||K===PK||K===AK)if(Z=Q.get("WEBGL_compressed_texture_etc"),Z!==null){if(K===CK||K===PK)return q===p8?Z.COMPRESSED_SRGB8_ETC2:Z.COMPRESSED_RGB8_ETC2;if(K===AK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Z.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(K===TK||K===wK||K===SK||K===jK||K===yK||K===vK||K===fK||K===bK||K===xK||K===hK||K===gK||K===pK||K===mK||K===uK)if(Z=Q.get("WEBGL_compressed_texture_astc"),Z!==null){if(K===TK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Z.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===wK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Z.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===SK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Z.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===jK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Z.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===yK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Z.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===vK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Z.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===fK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Z.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===bK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Z.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===xK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Z.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===hK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Z.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===gK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Z.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===pK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Z.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===mK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Z.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===uK)return q===p8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Z.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===K$||K===dK||K===lK)if(Z=Q.get("EXT_texture_compression_bptc"),Z!==null){if(K===K$)return q===p8?Z.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Z.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===dK)return Z.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===lK)return Z.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===F1||K===cK||K===nK||K===sK)if(Z=Q.get("EXT_texture_compression_rgtc"),Z!==null){if(K===K$)return Z.COMPRESSED_RED_RGTC1_EXT;if(K===cK)return Z.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===nK)return Z.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===sK)return Z.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===O7)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var WF={type:"move"};class C${constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new x0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new x0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new x0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,U=null,Z=null,q=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){Z=!0;for(let V of J.hand.values()){let G=Q.getJointPose(V,$),H=this._getHandJoint(X,V);if(G!==null)H.matrix.fromArray(G.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,H.jointRadius=G.radius;H.visible=G!==null}let N=X.joints["index-finger-tip"],W=X.joints["thumb-tip"],F=N.position.distanceTo(W.position),E=0.02,O=0.005;if(X.inputState.pinching&&F>E+O)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&F<=E-O)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(U=Q.getPose(J.gripSpace,$),U!==null){if(Y.matrix.fromArray(U.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,U.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(U.linearVelocity);else Y.hasLinearVelocity=!1;if(U.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(U.angularVelocity);else Y.hasAngularVelocity=!1}}if(q!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&U!==null)K=U;if(K!==null){if(q.matrix.fromArray(K.transform.matrix),q.matrix.decompose(q.position,q.rotation,q.scale),q.matrixWorldNeedsUpdate=!0,K.linearVelocity)q.hasLinearVelocity=!0,q.linearVelocity.copy(K.linearVelocity);else q.hasLinearVelocity=!1;if(K.angularVelocity)q.hasAngularVelocity=!0,q.angularVelocity.copy(K.angularVelocity);else q.hasAngularVelocity=!1;this.dispatchEvent(WF)}}}if(q!==null)q.visible=K!==null;if(Y!==null)Y.visible=U!==null;if(X!==null)X.visible=Z!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new x0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var EF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FF=`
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

}`;class R5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let K=new C9,U=J.properties.get(K);if(U.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=K}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new P6({vertexShader:EF,fragmentShader:FF,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new y(new R8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M5 extends n6{constructor(J,Q){super();let $=this,K=null,U=1,Z=null,q="local-floor",Y=1,X=null,N=null,W=null,F=null,E=null,O=null,V=new R5,G=Q.getContextAttributes(),H=null,D=null,_=[],R=[],z=new k0,C=null,I=new I9;I.viewport=new S8;let L=new I9;L.viewport=new S8;let T=[I,L],M=new LU,k=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(s){let e=_[s];if(e===void 0)e=new C$,_[s]=e;return e.getTargetRaySpace()},this.getControllerGrip=function(s){let e=_[s];if(e===void 0)e=new C$,_[s]=e;return e.getGripSpace()},this.getHand=function(s){let e=_[s];if(e===void 0)e=new C$,_[s]=e;return e.getHandSpace()};function b(s){let e=R.indexOf(s.inputSource);if(e===-1)return;let L0=_[e];if(L0!==void 0)L0.update(s.inputSource,s.frame,X||Z),L0.dispatchEvent({type:s.type,data:s.inputSource})}function f(){K.removeEventListener("select",b),K.removeEventListener("selectstart",b),K.removeEventListener("selectend",b),K.removeEventListener("squeeze",b),K.removeEventListener("squeezestart",b),K.removeEventListener("squeezeend",b),K.removeEventListener("end",f),K.removeEventListener("inputsourceschange",p);for(let s=0;s<_.length;s++){let e=R[s];if(e===null)continue;R[s]=null,_[s].disconnect(e)}k=null,w=null,V.reset(),J.setRenderTarget(H),E=null,F=null,W=null,K=null,D=null,D0.stop(),$.isPresenting=!1,J.setPixelRatio(C),J.setSize(z.width,z.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(s){if(U=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(s){if(q=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||Z},this.setReferenceSpace=function(s){X=s},this.getBaseLayer=function(){return F!==null?F:E},this.getBinding=function(){return W},this.getFrame=function(){return O},this.getSession=function(){return K},this.setSession=async function(s){if(K=s,K!==null){if(H=J.getRenderTarget(),K.addEventListener("select",b),K.addEventListener("selectstart",b),K.addEventListener("selectend",b),K.addEventListener("squeeze",b),K.addEventListener("squeezestart",b),K.addEventListener("squeezeend",b),K.addEventListener("end",f),K.addEventListener("inputsourceschange",p),G.xrCompatible!==!0)await Q.makeXRCompatible();if(C=J.getPixelRatio(),J.getSize(z),!(K.enabledFeatures!==void 0&&K.enabledFeatures.includes("layers"))){let L0={antialias:G.antialias,alpha:!0,depth:G.depth,stencil:G.stencil,framebufferScaleFactor:U};E=new XRWebGLLayer(K,Q,L0),K.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),D=new s6(E.framebufferWidth,E.framebufferHeight,{format:B6,type:EJ,colorSpace:J.outputColorSpace,stencilBuffer:G.stencil})}else{let L0=null,G0=null,K0=null;if(G.depth)K0=G.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,L0=G.stencil?e7:tQ,G0=G.stencil?O7:F7;let H0={colorFormat:Q.RGBA8,depthFormat:K0,scaleFactor:U};W=new XRWebGLBinding(K,Q),F=W.createProjectionLayer(H0),K.updateRenderState({layers:[F]}),J.setPixelRatio(1),J.setSize(F.textureWidth,F.textureHeight,!1),D=new s6(F.textureWidth,F.textureHeight,{format:B6,type:EJ,depthTexture:new E$(F.textureWidth,F.textureHeight,G0,void 0,void 0,void 0,void 0,void 0,void 0,L0),stencilBuffer:G.stencil,colorSpace:J.outputColorSpace,samples:G.antialias?4:0,resolveDepthBuffer:F.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(Y),X=null,Z=await K.requestReferenceSpace(q),D0.setContext(K),D0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return V.getDepthTexture()};function p(s){for(let e=0;e<s.removed.length;e++){let L0=s.removed[e],G0=R.indexOf(L0);if(G0>=0)R[G0]=null,_[G0].disconnect(L0)}for(let e=0;e<s.added.length;e++){let L0=s.added[e],G0=R.indexOf(L0);if(G0===-1){for(let H0=0;H0<_.length;H0++)if(H0>=R.length){R.push(L0),G0=H0;break}else if(R[H0]===null){R[H0]=L0,G0=H0;break}if(G0===-1)break}let K0=_[G0];if(K0)K0.connect(L0)}}let h=new A,l=new A;function a(s,e,L0){h.setFromMatrixPosition(e.matrixWorld),l.setFromMatrixPosition(L0.matrixWorld);let G0=h.distanceTo(l),K0=e.projectionMatrix.elements,H0=L0.projectionMatrix.elements,g0=K0[14]/(K0[10]-1),f0=K0[14]/(K0[10]+1),t=(K0[9]+1)/K0[5],E0=(K0[9]-1)/K0[5],S=(K0[8]-1)/K0[0],Y0=(H0[8]+1)/H0[0],N0=g0*S,w0=g0*Y0,Q0=G0/(-S+Y0),l0=Q0*-S;if(e.matrixWorld.decompose(s.position,s.quaternion,s.scale),s.translateX(l0),s.translateZ(Q0),s.matrixWorld.compose(s.position,s.quaternion,s.scale),s.matrixWorldInverse.copy(s.matrixWorld).invert(),K0[10]===-1)s.projectionMatrix.copy(e.projectionMatrix),s.projectionMatrixInverse.copy(e.projectionMatrixInverse);else{let I0=g0+Q0,h0=f0+Q0,v=N0-l0,B=w0+(G0-l0),n=t*f0/h0*I0,Z0=E0*f0/h0*I0;s.projectionMatrix.makePerspective(v,B,n,Z0,I0,h0),s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}}function c(s,e){if(e===null)s.matrixWorld.copy(s.matrix);else s.matrixWorld.multiplyMatrices(e.matrixWorld,s.matrix);s.matrixWorldInverse.copy(s.matrixWorld).invert()}this.updateCamera=function(s){if(K===null)return;let{near:e,far:L0}=s;if(V.texture!==null){if(V.depthNear>0)e=V.depthNear;if(V.depthFar>0)L0=V.depthFar}if(M.near=L.near=I.near=e,M.far=L.far=I.far=L0,k!==M.near||w!==M.far)K.updateRenderState({depthNear:M.near,depthFar:M.far}),k=M.near,w=M.far;I.layers.mask=s.layers.mask|2,L.layers.mask=s.layers.mask|4,M.layers.mask=I.layers.mask|L.layers.mask;let G0=s.parent,K0=M.cameras;c(M,G0);for(let H0=0;H0<K0.length;H0++)c(K0[H0],G0);if(K0.length===2)a(M,I,L);else M.projectionMatrix.copy(I.projectionMatrix);U0(s,M,G0)};function U0(s,e,L0){if(L0===null)s.matrix.copy(e.matrixWorld);else s.matrix.copy(L0.matrixWorld),s.matrix.invert(),s.matrix.multiply(e.matrixWorld);if(s.matrix.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0),s.projectionMatrix.copy(e.projectionMatrix),s.projectionMatrixInverse.copy(e.projectionMatrixInverse),s.isPerspectiveCamera)s.fov=LJ*2*Math.atan(1/s.projectionMatrix.elements[5]),s.zoom=1}this.getCamera=function(){return M},this.getFoveation=function(){if(F===null&&E===null)return;return Y},this.setFoveation=function(s){if(Y=s,F!==null)F.fixedFoveation=s;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=s},this.hasDepthSensing=function(){return V.texture!==null},this.getDepthSensingMesh=function(){return V.getMesh(M)};let X0=null;function O0(s,e){if(N=e.getViewerPose(X||Z),O=e,N!==null){let L0=N.views;if(E!==null)J.setRenderTargetFramebuffer(D,E.framebuffer),J.setRenderTarget(D);let G0=!1;if(L0.length!==M.cameras.length)M.cameras.length=0,G0=!0;for(let H0=0;H0<L0.length;H0++){let g0=L0[H0],f0=null;if(E!==null)f0=E.getViewport(g0);else{let E0=W.getViewSubImage(F,g0);if(f0=E0.viewport,H0===0)J.setRenderTargetTextures(D,E0.colorTexture,F.ignoreDepthValues?void 0:E0.depthStencilTexture),J.setRenderTarget(D)}let t=T[H0];if(t===void 0)t=new I9,t.layers.enable(H0),t.viewport=new S8,T[H0]=t;if(t.matrix.fromArray(g0.transform.matrix),t.matrix.decompose(t.position,t.quaternion,t.scale),t.projectionMatrix.fromArray(g0.projectionMatrix),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.viewport.set(f0.x,f0.y,f0.width,f0.height),H0===0)M.matrix.copy(t.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale);if(G0===!0)M.cameras.push(t)}let K0=K.enabledFeatures;if(K0&&K0.includes("depth-sensing")){let H0=W.getDepthInformation(L0[0]);if(H0&&H0.isValid&&H0.texture)V.init(J,H0,K.renderState)}}for(let L0=0;L0<_.length;L0++){let G0=R[L0],K0=_[L0];if(G0!==null&&K0!==void 0)K0.update(G0,e,X||Z)}if(X0)X0(s,e);if(e.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:e});O=null}let D0=new N5;D0.setAnimationLoop(O0),this.setAnimationLoop=function(s){X0=s},this.dispose=function(){}}}var gJ=new O6,OF=new L8;function HF(J,Q){function $(H,D){if(H.matrixAutoUpdate===!0)H.updateMatrix();D.value.copy(H.matrix)}function K(H,D){if(D.color.getRGB(H.fogColor.value,UU(J)),D.isFog)H.fogNear.value=D.near,H.fogFar.value=D.far;else if(D.isFogExp2)H.fogDensity.value=D.density}function U(H,D,_,R,z){if(D.isMeshBasicMaterial)Z(H,D);else if(D.isMeshLambertMaterial)Z(H,D);else if(D.isMeshToonMaterial)Z(H,D),F(H,D);else if(D.isMeshPhongMaterial)Z(H,D),W(H,D);else if(D.isMeshStandardMaterial){if(Z(H,D),E(H,D),D.isMeshPhysicalMaterial)O(H,D,z)}else if(D.isMeshMatcapMaterial)Z(H,D),V(H,D);else if(D.isMeshDepthMaterial)Z(H,D);else if(D.isMeshDistanceMaterial)Z(H,D),G(H,D);else if(D.isMeshNormalMaterial)Z(H,D);else if(D.isLineBasicMaterial){if(q(H,D),D.isLineDashedMaterial)Y(H,D)}else if(D.isPointsMaterial)X(H,D,_,R);else if(D.isSpriteMaterial)N(H,D);else if(D.isShadowMaterial)H.color.value.copy(D.color),H.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function Z(H,D){if(H.opacity.value=D.opacity,D.color)H.diffuse.value.copy(D.color);if(D.emissive)H.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)H.map.value=D.map,$(D.map,H.mapTransform);if(D.alphaMap)H.alphaMap.value=D.alphaMap,$(D.alphaMap,H.alphaMapTransform);if(D.bumpMap){if(H.bumpMap.value=D.bumpMap,$(D.bumpMap,H.bumpMapTransform),H.bumpScale.value=D.bumpScale,D.side===b9)H.bumpScale.value*=-1}if(D.normalMap){if(H.normalMap.value=D.normalMap,$(D.normalMap,H.normalMapTransform),H.normalScale.value.copy(D.normalScale),D.side===b9)H.normalScale.value.negate()}if(D.displacementMap)H.displacementMap.value=D.displacementMap,$(D.displacementMap,H.displacementMapTransform),H.displacementScale.value=D.displacementScale,H.displacementBias.value=D.displacementBias;if(D.emissiveMap)H.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,H.emissiveMapTransform);if(D.specularMap)H.specularMap.value=D.specularMap,$(D.specularMap,H.specularMapTransform);if(D.alphaTest>0)H.alphaTest.value=D.alphaTest;let _=Q.get(D),R=_.envMap,z=_.envMapRotation;if(R){if(H.envMap.value=R,gJ.copy(z),gJ.x*=-1,gJ.y*=-1,gJ.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)gJ.y*=-1,gJ.z*=-1;H.envMapRotation.value.setFromMatrix4(OF.makeRotationFromEuler(gJ)),H.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,H.reflectivity.value=D.reflectivity,H.ior.value=D.ior,H.refractionRatio.value=D.refractionRatio}if(D.lightMap)H.lightMap.value=D.lightMap,H.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,H.lightMapTransform);if(D.aoMap)H.aoMap.value=D.aoMap,H.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,H.aoMapTransform)}function q(H,D){if(H.diffuse.value.copy(D.color),H.opacity.value=D.opacity,D.map)H.map.value=D.map,$(D.map,H.mapTransform)}function Y(H,D){H.dashSize.value=D.dashSize,H.totalSize.value=D.dashSize+D.gapSize,H.scale.value=D.scale}function X(H,D,_,R){if(H.diffuse.value.copy(D.color),H.opacity.value=D.opacity,H.size.value=D.size*_,H.scale.value=R*0.5,D.map)H.map.value=D.map,$(D.map,H.uvTransform);if(D.alphaMap)H.alphaMap.value=D.alphaMap,$(D.alphaMap,H.alphaMapTransform);if(D.alphaTest>0)H.alphaTest.value=D.alphaTest}function N(H,D){if(H.diffuse.value.copy(D.color),H.opacity.value=D.opacity,H.rotation.value=D.rotation,D.map)H.map.value=D.map,$(D.map,H.mapTransform);if(D.alphaMap)H.alphaMap.value=D.alphaMap,$(D.alphaMap,H.alphaMapTransform);if(D.alphaTest>0)H.alphaTest.value=D.alphaTest}function W(H,D){H.specular.value.copy(D.specular),H.shininess.value=Math.max(D.shininess,0.0001)}function F(H,D){if(D.gradientMap)H.gradientMap.value=D.gradientMap}function E(H,D){if(H.metalness.value=D.metalness,D.metalnessMap)H.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,H.metalnessMapTransform);if(H.roughness.value=D.roughness,D.roughnessMap)H.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,H.roughnessMapTransform);if(D.envMap)H.envMapIntensity.value=D.envMapIntensity}function O(H,D,_){if(H.ior.value=D.ior,D.sheen>0){if(H.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),H.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)H.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,H.sheenColorMapTransform);if(D.sheenRoughnessMap)H.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,H.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(H.clearcoat.value=D.clearcoat,H.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)H.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,H.clearcoatMapTransform);if(D.clearcoatRoughnessMap)H.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,H.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(H.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,H.clearcoatNormalMapTransform),H.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===b9)H.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)H.dispersion.value=D.dispersion;if(D.iridescence>0){if(H.iridescence.value=D.iridescence,H.iridescenceIOR.value=D.iridescenceIOR,H.iridescenceThicknessMinimum.value=D.iridescenceThicknessRange[0],H.iridescenceThicknessMaximum.value=D.iridescenceThicknessRange[1],D.iridescenceMap)H.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,H.iridescenceMapTransform);if(D.iridescenceThicknessMap)H.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,H.iridescenceThicknessMapTransform)}if(D.transmission>0){if(H.transmission.value=D.transmission,H.transmissionSamplerMap.value=_.texture,H.transmissionSamplerSize.value.set(_.width,_.height),D.transmissionMap)H.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,H.transmissionMapTransform);if(H.thickness.value=D.thickness,D.thicknessMap)H.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,H.thicknessMapTransform);H.attenuationDistance.value=D.attenuationDistance,H.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(H.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)H.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,H.anisotropyMapTransform)}if(H.specularIntensity.value=D.specularIntensity,H.specularColor.value.copy(D.specularColor),D.specularColorMap)H.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,H.specularColorMapTransform);if(D.specularIntensityMap)H.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,H.specularIntensityMapTransform)}function V(H,D){if(D.matcap)H.matcap.value=D.matcap}function G(H,D){let _=Q.get(D).light;H.referencePosition.value.setFromMatrixPosition(_.matrixWorld),H.nearDistance.value=_.shadow.camera.near,H.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:U}}function DF(J,Q,$,K){let U={},Z={},q=[],Y=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function X(_,R){let z=R.program;K.uniformBlockBinding(_,z)}function N(_,R){let z=U[_.id];if(z===void 0)V(_),z=W(_),U[_.id]=z,_.addEventListener("dispose",H);let C=R.program;K.updateUBOMapping(_,C);let I=Q.render.frame;if(Z[_.id]!==I)E(_),Z[_.id]=I}function W(_){let R=F();_.__bindingPointIndex=R;let z=J.createBuffer(),C=_.__size,I=_.usage;return J.bindBuffer(J.UNIFORM_BUFFER,z),J.bufferData(J.UNIFORM_BUFFER,C,I),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,R,z),z}function F(){for(let _=0;_<Y;_++)if(q.indexOf(_)===-1)return q.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(_){let R=U[_.id],z=_.uniforms,C=_.__cache;J.bindBuffer(J.UNIFORM_BUFFER,R);for(let I=0,L=z.length;I<L;I++){let T=Array.isArray(z[I])?z[I]:[z[I]];for(let M=0,k=T.length;M<k;M++){let w=T[M];if(O(w,I,M,C)===!0){let b=w.__offset,f=Array.isArray(w.value)?w.value:[w.value],p=0;for(let h=0;h<f.length;h++){let l=f[h],a=G(l);if(typeof l==="number"||typeof l==="boolean")w.__data[0]=l,J.bufferSubData(J.UNIFORM_BUFFER,b+p,w.__data);else if(l.isMatrix3)w.__data[0]=l.elements[0],w.__data[1]=l.elements[1],w.__data[2]=l.elements[2],w.__data[3]=0,w.__data[4]=l.elements[3],w.__data[5]=l.elements[4],w.__data[6]=l.elements[5],w.__data[7]=0,w.__data[8]=l.elements[6],w.__data[9]=l.elements[7],w.__data[10]=l.elements[8],w.__data[11]=0;else l.toArray(w.__data,p),p+=a.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,b,w.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function O(_,R,z,C){let I=_.value,L=R+"_"+z;if(C[L]===void 0){if(typeof I==="number"||typeof I==="boolean")C[L]=I;else C[L]=I.clone();return!0}else{let T=C[L];if(typeof I==="number"||typeof I==="boolean"){if(T!==I)return C[L]=I,!0}else if(T.equals(I)===!1)return T.copy(I),!0}return!1}function V(_){let R=_.uniforms,z=0,C=16;for(let L=0,T=R.length;L<T;L++){let M=Array.isArray(R[L])?R[L]:[R[L]];for(let k=0,w=M.length;k<w;k++){let b=M[k],f=Array.isArray(b.value)?b.value:[b.value];for(let p=0,h=f.length;p<h;p++){let l=f[p],a=G(l),c=z%C,U0=c%a.boundary,X0=c+U0;if(z+=U0,X0!==0&&C-X0<a.storage)z+=C-X0;b.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=z,z+=a.storage}}}let I=z%C;if(I>0)z+=C-I;return _.__size=z,_.__cache={},this}function G(_){let R={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")R.boundary=4,R.storage=4;else if(_.isVector2)R.boundary=8,R.storage=8;else if(_.isVector3||_.isColor)R.boundary=16,R.storage=12;else if(_.isVector4)R.boundary=16,R.storage=16;else if(_.isMatrix3)R.boundary=48,R.storage=48;else if(_.isMatrix4)R.boundary=64,R.storage=64;else if(_.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_);return R}function H(_){let R=_.target;R.removeEventListener("dispose",H);let z=q.indexOf(R.__bindingPointIndex);q.splice(z,1),J.deleteBuffer(U[R.id]),delete U[R.id],delete Z[R.id]}function D(){for(let _ in U)J.deleteBuffer(U[_]);q=[],U={},Z={}}return{bind:X,update:N,dispose:D}}class bU{constructor(J={}){let{canvas:Q=L1(),context:$=null,depth:K=!0,stencil:U=!1,alpha:Z=!1,antialias:q=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:N="default",failIfMajorPerformanceCaveat:W=!1,reverseDepthBuffer:F=!1}=J;this.isWebGLRenderer=!0;let E;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=$.getContextAttributes().alpha}else E=Z;let O=new Uint32Array(4),V=new Int32Array(4),G=null,H=null,D=[],_=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=C6,this.toneMapping=c6,this.toneMappingExposure=1;let R=this,z=!1,C=0,I=0,L=null,T=-1,M=null,k=new S8,w=new S8,b=null,f=new D8(0),p=0,h=Q.width,l=Q.height,a=1,c=null,U0=null,X0=new S8(0,0,h,l),O0=new S8(0,0,h,l),D0=!1,s=new KQ,e=!1,L0=!1;this.transmissionResolutionScale=1;let G0=new L8,K0=new L8,H0=new A,g0=new S8,f0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},t=!1;function E0(){return L===null?a:1}let S=$;function Y0(P,d){return Q.getContext(P,d)}try{let P={alpha:!0,depth:K,stencil:U,antialias:q,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:N,failIfMajorPerformanceCaveat:W};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${IZ}`);if(Q.addEventListener("webglcontextlost",q0,!1),Q.addEventListener("webglcontextrestored",$0,!1),Q.addEventListener("webglcontextcreationerror",S0,!1),S===null){if(S=Y0("webgl2",P),S===null)if(Y0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let N0,w0,Q0,l0,I0,h0,v,B,n,Z0,W0,J0,s0,P0,C0,a0,_0,B0,$8,r0,p0,t0,e0,k8;function u(){if(N0=new jW(S),N0.init(),t0=new XF(S,N0),w0=new CW(S,N0,J,t0),Q0=new YF(S,N0),w0.reverseDepthBuffer&&F)Q0.buffers.depth.setReversed(!0);l0=new fW(S),I0=new iE,h0=new NF(S,N0,Q0,I0,w0,t0,l0),v=new AW(R),B=new SW(R),n=new uY(S),e0=new LW(S,n),Z0=new yW(S,n,l0,e0),W0=new xW(S,Z0,n,l0),$8=new bW(S,w0,h0),a0=new PW(I0),J0=new sE(R,v,B,N0,w0,e0,a0),s0=new HF(R,I0),P0=new aE,C0=new $F(N0),B0=new IW(R,v,B,Q0,W0,E,Y),_0=new ZF(R,W0,w0),k8=new DF(S,l0,w0,Q0),r0=new BW(S,N0,l0),p0=new vW(S,N0,l0),l0.programs=J0.programs,R.capabilities=w0,R.extensions=N0,R.properties=I0,R.renderLists=P0,R.shadowMap=_0,R.state=Q0,R.info=l0}u();let V0=new M5(R,S);this.xr=V0,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let P=N0.get("WEBGL_lose_context");if(P)P.loseContext()},this.forceContextRestore=function(){let P=N0.get("WEBGL_lose_context");if(P)P.restoreContext()},this.getPixelRatio=function(){return a},this.setPixelRatio=function(P){if(P===void 0)return;a=P,this.setSize(h,l,!1)},this.getSize=function(P){return P.set(h,l)},this.setSize=function(P,d,o=!0){if(V0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(h=P,l=d,Q.width=Math.floor(P*a),Q.height=Math.floor(d*a),o===!0)Q.style.width=P+"px",Q.style.height=d+"px";this.setViewport(0,0,P,d)},this.getDrawingBufferSize=function(P){return P.set(h*a,l*a).floor()},this.setDrawingBufferSize=function(P,d,o){h=P,l=d,a=o,Q.width=Math.floor(P*o),Q.height=Math.floor(d*o),this.setViewport(0,0,P,d)},this.getCurrentViewport=function(P){return P.copy(k)},this.getViewport=function(P){return P.copy(X0)},this.setViewport=function(P,d,o,i){if(P.isVector4)X0.set(P.x,P.y,P.z,P.w);else X0.set(P,d,o,i);Q0.viewport(k.copy(X0).multiplyScalar(a).round())},this.getScissor=function(P){return P.copy(O0)},this.setScissor=function(P,d,o,i){if(P.isVector4)O0.set(P.x,P.y,P.z,P.w);else O0.set(P,d,o,i);Q0.scissor(w.copy(O0).multiplyScalar(a).round())},this.getScissorTest=function(){return D0},this.setScissorTest=function(P){Q0.setScissorTest(D0=P)},this.setOpaqueSort=function(P){c=P},this.setTransparentSort=function(P){U0=P},this.getClearColor=function(P){return P.copy(B0.getClearColor())},this.setClearColor=function(){B0.setClearColor.apply(B0,arguments)},this.getClearAlpha=function(){return B0.getClearAlpha()},this.setClearAlpha=function(){B0.setClearAlpha.apply(B0,arguments)},this.clear=function(P=!0,d=!0,o=!0){let i=0;if(P){let g=!1;if(L!==null){let F0=L.texture.format;g=F0===kK||F0===zK||F0===MK}if(g){let F0=L.texture.type,z0=F0===EJ||F0===F7||F0===t7||F0===O7||F0===VK||F0===RK,y0=B0.getClearColor(),j0=B0.getClearAlpha(),b0=y0.r,o0=y0.g,c0=y0.b;if(z0)O[0]=b0,O[1]=o0,O[2]=c0,O[3]=j0,S.clearBufferuiv(S.COLOR,0,O);else V[0]=b0,V[1]=o0,V[2]=c0,V[3]=j0,S.clearBufferiv(S.COLOR,0,V)}else i|=S.COLOR_BUFFER_BIT}if(d)i|=S.DEPTH_BUFFER_BIT;if(o)i|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);S.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",q0,!1),Q.removeEventListener("webglcontextrestored",$0,!1),Q.removeEventListener("webglcontextcreationerror",S0,!1),B0.dispose(),P0.dispose(),C0.dispose(),I0.dispose(),v.dispose(),B.dispose(),W0.dispose(),e0.dispose(),k8.dispose(),J0.dispose(),V0.dispose(),V0.removeEventListener("sessionstart",R9),V0.removeEventListener("sessionend",G6),o8.stop()};function q0(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function $0(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let P=l0.autoReset,d=_0.enabled,o=_0.autoUpdate,i=_0.needsUpdate,g=_0.type;u(),l0.autoReset=P,_0.enabled=d,_0.autoUpdate=o,_0.needsUpdate=i,_0.type=g}function S0(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function T0(P){let d=P.target;d.removeEventListener("dispose",T0),Q8(d)}function Q8(P){C8(P),I0.remove(P)}function C8(P){let d=I0.get(P).programs;if(d!==void 0){if(d.forEach(function(o){J0.releaseProgram(o)}),P.isShaderMaterial)J0.releaseShaderCache(P)}}this.renderBufferDirect=function(P,d,o,i,g,F0){if(d===null)d=f0;let z0=g.isMesh&&g.matrixWorld.determinant()<0,y0=N9(P,d,o,i,g);Q0.setMaterial(i,z0);let j0=o.index,b0=1;if(i.wireframe===!0){if(j0=Z0.getWireframeAttribute(o),j0===void 0)return;b0=2}let o0=o.drawRange,c0=o.attributes.position,Z8=o0.start*b0,F8=(o0.start+o0.count)*b0;if(F0!==null)Z8=Math.max(Z8,F0.start*b0),F8=Math.min(F8,(F0.start+F0.count)*b0);if(j0!==null)Z8=Math.max(Z8,0),F8=Math.min(F8,j0.count);else if(c0!==void 0&&c0!==null)Z8=Math.max(Z8,0),F8=Math.min(F8,c0.count);let b8=F8-Z8;if(b8<0||b8===1/0)return;e0.setup(g,i,y0,o,j0);let G8,K8=r0;if(j0!==null)G8=n.get(j0),K8=p0,K8.setIndex(G8);if(g.isMesh)if(i.wireframe===!0)Q0.setLineWidth(i.wireframeLinewidth*E0()),K8.setMode(S.LINES);else K8.setMode(S.TRIANGLES);else if(g.isLine){let u0=i.linewidth;if(u0===void 0)u0=1;if(Q0.setLineWidth(u0*E0()),g.isLineSegments)K8.setMode(S.LINES);else if(g.isLineLoop)K8.setMode(S.LINE_LOOP);else K8.setMode(S.LINE_STRIP)}else if(g.isPoints)K8.setMode(S.POINTS);else if(g.isSprite)K8.setMode(S.TRIANGLES);if(g.isBatchedMesh)if(g._multiDrawInstances!==null)K8.renderMultiDrawInstances(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount,g._multiDrawInstances);else if(!N0.get("WEBGL_multi_draw")){let{_multiDrawStarts:u0,_multiDrawCounts:x8,_multiDrawCount:Y8}=g,P8=j0?n.get(j0).bytesPerElement:1,z9=I0.get(i).currentProgram.getUniforms();for(let X8=0;X8<Y8;X8++)z9.setValue(S,"_gl_DrawID",X8),K8.render(u0[X8]/P8,x8[X8])}else K8.renderMultiDraw(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount);else if(g.isInstancedMesh)K8.renderInstances(Z8,b8,g.count);else if(o.isInstancedBufferGeometry){let u0=o._maxInstanceCount!==void 0?o._maxInstanceCount:1/0,x8=Math.min(o.instanceCount,u0);K8.renderInstances(Z8,b8,x8)}else K8.render(Z8,b8)};function v8(P,d,o){if(P.transparent===!0&&P.side===O9&&P.forceSinglePass===!1)P.side=b9,P.needsUpdate=!0,u8(P,d,o),P.side=l6,P.needsUpdate=!0,u8(P,d,o),P.side=O9;else u8(P,d,o)}this.compile=function(P,d,o=null){if(o===null)o=P;if(H=C0.get(o),H.init(d),_.push(H),o.traverseVisible(function(g){if(g.isLight&&g.layers.test(d.layers)){if(H.pushLight(g),g.castShadow)H.pushShadow(g)}}),P!==o)P.traverseVisible(function(g){if(g.isLight&&g.layers.test(d.layers)){if(H.pushLight(g),g.castShadow)H.pushShadow(g)}});H.setupLights();let i=new Set;return P.traverse(function(g){if(!(g.isMesh||g.isPoints||g.isLine||g.isSprite))return;let F0=g.material;if(F0)if(Array.isArray(F0))for(let z0=0;z0<F0.length;z0++){let y0=F0[z0];v8(y0,o,g),i.add(y0)}else v8(F0,o,g),i.add(F0)}),_.pop(),H=null,i},this.compileAsync=function(P,d,o=null){let i=this.compile(P,d,o);return new Promise((g)=>{function F0(){if(i.forEach(function(z0){if(I0.get(z0).currentProgram.isReady())i.delete(z0)}),i.size===0){g(P);return}setTimeout(F0,10)}if(N0.get("KHR_parallel_shader_compile")!==null)F0();else setTimeout(F0,10)})};let H8=null;function Y9(P){if(H8)H8(P)}function R9(){o8.stop()}function G6(){o8.start()}let o8=new N5;if(o8.setAnimationLoop(Y9),typeof self!=="undefined")o8.setContext(self);this.setAnimationLoop=function(P){H8=P,V0.setAnimationLoop(P),P===null?o8.stop():o8.start()},V0.addEventListener("sessionstart",R9),V0.addEventListener("sessionend",G6),this.render=function(P,d){if(d!==void 0&&d.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(d.parent===null&&d.matrixWorldAutoUpdate===!0)d.updateMatrixWorld();if(V0.enabled===!0&&V0.isPresenting===!0){if(V0.cameraAutoUpdate===!0)V0.updateCamera(d);d=V0.getCamera()}if(P.isScene===!0)P.onBeforeRender(R,P,d,L);if(H=C0.get(P,_.length),H.init(d),_.push(H),K0.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),s.setFromProjectionMatrix(K0),L0=this.localClippingEnabled,e=a0.init(this.clippingPlanes,L0),G=P0.get(P,D.length),G.init(),D.push(G),V0.enabled===!0&&V0.isPresenting===!0){let F0=R.xr.getDepthSensingMesh();if(F0!==null)P9(F0,d,-1/0,R.sortObjects)}if(P9(P,d,0,R.sortObjects),G.finish(),R.sortObjects===!0)G.sort(c,U0);if(t=V0.enabled===!1||V0.isPresenting===!1||V0.hasDepthSensing()===!1,t)B0.addToRenderList(G,P);if(this.info.render.frame++,e===!0)a0.beginShadows();let o=H.state.shadowsArray;if(_0.render(o,P,d),e===!0)a0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:i,transmissive:g}=G;if(H.setupLights(),d.isArrayCamera){let F0=d.cameras;if(g.length>0)for(let z0=0,y0=F0.length;z0<y0;z0++){let j0=F0[z0];V6(i,g,P,j0)}if(t)B0.render(P);for(let z0=0,y0=F0.length;z0<y0;z0++){let j0=F0[z0];j9(G,P,j0,j0.viewport)}}else{if(g.length>0)V6(i,g,P,d);if(t)B0.render(P);j9(G,P,d)}if(L!==null&&I===0)h0.updateMultisampleRenderTarget(L),h0.updateRenderTargetMipmap(L);if(P.isScene===!0)P.onAfterRender(R,P,d);if(e0.resetDefaultState(),T=-1,M=null,_.pop(),_.length>0){if(H=_[_.length-1],e===!0)a0.setGlobalState(R.clippingPlanes,H.state.camera)}else H=null;if(D.pop(),D.length>0)G=D[D.length-1];else G=null};function P9(P,d,o,i){if(P.visible===!1)return;if(P.layers.test(d.layers)){if(P.isGroup)o=P.renderOrder;else if(P.isLOD){if(P.autoUpdate===!0)P.update(d)}else if(P.isLight){if(H.pushLight(P),P.castShadow)H.pushShadow(P)}else if(P.isSprite){if(!P.frustumCulled||s.intersectsSprite(P)){if(i)g0.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K0);let z0=W0.update(P),y0=P.material;if(y0.visible)G.push(P,z0,y0,o,g0.z,null)}}else if(P.isMesh||P.isLine||P.isPoints){if(!P.frustumCulled||s.intersectsObject(P)){let z0=W0.update(P),y0=P.material;if(i){if(P.boundingSphere!==void 0){if(P.boundingSphere===null)P.computeBoundingSphere();g0.copy(P.boundingSphere.center)}else{if(z0.boundingSphere===null)z0.computeBoundingSphere();g0.copy(z0.boundingSphere.center)}g0.applyMatrix4(P.matrixWorld).applyMatrix4(K0)}if(Array.isArray(y0)){let j0=z0.groups;for(let b0=0,o0=j0.length;b0<o0;b0++){let c0=j0[b0],Z8=y0[c0.materialIndex];if(Z8&&Z8.visible)G.push(P,z0,Z8,o,g0.z,c0)}}else if(y0.visible)G.push(P,z0,y0,o,g0.z,null)}}}let F0=P.children;for(let z0=0,y0=F0.length;z0<y0;z0++)P9(F0[z0],d,o,i)}function j9(P,d,o,i){let{opaque:g,transmissive:F0,transparent:z0}=P;if(H.setupLightsView(o),e===!0)a0.setGlobalState(R.clippingPlanes,o);if(i)Q0.viewport(k.copy(i));if(g.length>0)M9(g,d,o);if(F0.length>0)M9(F0,d,o);if(z0.length>0)M9(z0,d,o);Q0.buffers.depth.setTest(!0),Q0.buffers.depth.setMask(!0),Q0.buffers.color.setMask(!0),Q0.setPolygonOffset(!1)}function V6(P,d,o,i){if((o.isScene===!0?o.overrideMaterial:null)!==null)return;if(H.state.transmissionRenderTarget[i.id]===void 0)H.state.transmissionRenderTarget[i.id]=new s6(1,1,{generateMipmaps:!0,type:N0.has("EXT_color_buffer_half_float")||N0.has("EXT_color_buffer_float")?L6:EJ,minFilter:E7,samples:4,stencilBuffer:U,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:z8.workingColorSpace});let F0=H.state.transmissionRenderTarget[i.id],z0=i.viewport||k;F0.setSize(z0.z*R.transmissionResolutionScale,z0.w*R.transmissionResolutionScale);let y0=R.getRenderTarget();if(R.setRenderTarget(F0),R.getClearColor(f),p=R.getClearAlpha(),p<1)R.setClearColor(16777215,0.5);if(R.clear(),t)B0.render(o);let j0=R.toneMapping;R.toneMapping=c6;let b0=i.viewport;if(i.viewport!==void 0)i.viewport=void 0;if(H.setupLightsView(i),e===!0)a0.setGlobalState(R.clippingPlanes,i);if(M9(P,o,i),h0.updateMultisampleRenderTarget(F0),h0.updateRenderTargetMipmap(F0),N0.has("WEBGL_multisampled_render_to_texture")===!1){let o0=!1;for(let c0=0,Z8=d.length;c0<Z8;c0++){let F8=d[c0],b8=F8.object,G8=F8.geometry,K8=F8.material,u0=F8.group;if(K8.side===O9&&b8.layers.test(i.layers)){let x8=K8.side;K8.side=b9,K8.needsUpdate=!0,A0(b8,o,i,G8,K8,u0),K8.side=x8,K8.needsUpdate=!0,o0=!0}}if(o0===!0)h0.updateMultisampleRenderTarget(F0),h0.updateRenderTargetMipmap(F0)}if(R.setRenderTarget(y0),R.setClearColor(f,p),b0!==void 0)i.viewport=b0;R.toneMapping=j0}function M9(P,d,o){let i=d.isScene===!0?d.overrideMaterial:null;for(let g=0,F0=P.length;g<F0;g++){let z0=P[g],y0=z0.object,j0=z0.geometry,b0=i===null?z0.material:i,o0=z0.group;if(y0.layers.test(o.layers))A0(y0,d,o,j0,b0,o0)}}function A0(P,d,o,i,g,F0){if(P.onBeforeRender(R,d,o,i,g,F0),P.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),g.onBeforeRender(R,d,o,i,P,F0),g.transparent===!0&&g.side===O9&&g.forceSinglePass===!1)g.side=b9,g.needsUpdate=!0,R.renderBufferDirect(o,d,i,g,P,F0),g.side=l6,g.needsUpdate=!0,R.renderBufferDirect(o,d,i,g,P,F0),g.side=O9;else R.renderBufferDirect(o,d,i,g,P,F0);P.onAfterRender(R,d,o,i,g,F0)}function u8(P,d,o){if(d.isScene!==!0)d=f0;let i=I0.get(P),g=H.state.lights,F0=H.state.shadowsArray,z0=g.state.version,y0=J0.getParameters(P,g.state,F0,d,o),j0=J0.getProgramCacheKey(y0),b0=i.programs;if(i.environment=P.isMeshStandardMaterial?d.environment:null,i.fog=d.fog,i.envMap=(P.isMeshStandardMaterial?B:v).get(P.envMap||i.environment),i.envMapRotation=i.environment!==null&&P.envMap===null?d.environmentRotation:P.envMapRotation,b0===void 0)P.addEventListener("dispose",T0),b0=new Map,i.programs=b0;let o0=b0.get(j0);if(o0!==void 0){if(i.currentProgram===o0&&i.lightsStateVersion===z0)return _8(P,y0),o0}else y0.uniforms=J0.getUniforms(P),P.onBeforeCompile(y0,R),o0=J0.acquireProgram(y0,j0),b0.set(j0,o0),i.uniforms=y0.uniforms;let c0=i.uniforms;if(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)c0.clippingPlanes=a0.uniform;if(_8(P,y0),i.needsLights=R0(P),i.lightsStateVersion=z0,i.needsLights)c0.ambientLightColor.value=g.state.ambient,c0.lightProbe.value=g.state.probe,c0.directionalLights.value=g.state.directional,c0.directionalLightShadows.value=g.state.directionalShadow,c0.spotLights.value=g.state.spot,c0.spotLightShadows.value=g.state.spotShadow,c0.rectAreaLights.value=g.state.rectArea,c0.ltc_1.value=g.state.rectAreaLTC1,c0.ltc_2.value=g.state.rectAreaLTC2,c0.pointLights.value=g.state.point,c0.pointLightShadows.value=g.state.pointShadow,c0.hemisphereLights.value=g.state.hemi,c0.directionalShadowMap.value=g.state.directionalShadowMap,c0.directionalShadowMatrix.value=g.state.directionalShadowMatrix,c0.spotShadowMap.value=g.state.spotShadowMap,c0.spotLightMatrix.value=g.state.spotLightMatrix,c0.spotLightMap.value=g.state.spotLightMap,c0.pointShadowMap.value=g.state.pointShadowMap,c0.pointShadowMatrix.value=g.state.pointShadowMatrix;return i.currentProgram=o0,i.uniformsList=null,o0}function y9(P){if(P.uniformsList===null){let d=P.currentProgram.getUniforms();P.uniformsList=WQ.seqWithValue(d.seq,P.uniforms)}return P.uniformsList}function _8(P,d){let o=I0.get(P);o.outputColorSpace=d.outputColorSpace,o.batching=d.batching,o.batchingColor=d.batchingColor,o.instancing=d.instancing,o.instancingColor=d.instancingColor,o.instancingMorph=d.instancingMorph,o.skinning=d.skinning,o.morphTargets=d.morphTargets,o.morphNormals=d.morphNormals,o.morphColors=d.morphColors,o.morphTargetsCount=d.morphTargetsCount,o.numClippingPlanes=d.numClippingPlanes,o.numIntersection=d.numClipIntersection,o.vertexAlphas=d.vertexAlphas,o.vertexTangents=d.vertexTangents,o.toneMapping=d.toneMapping}function N9(P,d,o,i,g){if(d.isScene!==!0)d=f0;h0.resetTextureUnits();let F0=d.fog,z0=i.isMeshStandardMaterial?d.environment:null,y0=L===null?R.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:AJ,j0=(i.isMeshStandardMaterial?B:v).get(i.envMap||z0),b0=i.vertexColors===!0&&!!o.attributes.color&&o.attributes.color.itemSize===4,o0=!!o.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),c0=!!o.morphAttributes.position,Z8=!!o.morphAttributes.normal,F8=!!o.morphAttributes.color,b8=c6;if(i.toneMapped){if(L===null||L.isXRRenderTarget===!0)b8=R.toneMapping}let G8=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,K8=G8!==void 0?G8.length:0,u0=I0.get(i),x8=H.state.lights;if(e===!0){if(L0===!0||P!==M){let r8=P===M&&i.id===T;a0.setState(i,P,r8)}}let Y8=!1;if(i.version===u0.__version){if(u0.needsLights&&u0.lightsStateVersion!==x8.state.version)Y8=!0;else if(u0.outputColorSpace!==y0)Y8=!0;else if(g.isBatchedMesh&&u0.batching===!1)Y8=!0;else if(!g.isBatchedMesh&&u0.batching===!0)Y8=!0;else if(g.isBatchedMesh&&u0.batchingColor===!0&&g.colorTexture===null)Y8=!0;else if(g.isBatchedMesh&&u0.batchingColor===!1&&g.colorTexture!==null)Y8=!0;else if(g.isInstancedMesh&&u0.instancing===!1)Y8=!0;else if(!g.isInstancedMesh&&u0.instancing===!0)Y8=!0;else if(g.isSkinnedMesh&&u0.skinning===!1)Y8=!0;else if(!g.isSkinnedMesh&&u0.skinning===!0)Y8=!0;else if(g.isInstancedMesh&&u0.instancingColor===!0&&g.instanceColor===null)Y8=!0;else if(g.isInstancedMesh&&u0.instancingColor===!1&&g.instanceColor!==null)Y8=!0;else if(g.isInstancedMesh&&u0.instancingMorph===!0&&g.morphTexture===null)Y8=!0;else if(g.isInstancedMesh&&u0.instancingMorph===!1&&g.morphTexture!==null)Y8=!0;else if(u0.envMap!==j0)Y8=!0;else if(i.fog===!0&&u0.fog!==F0)Y8=!0;else if(u0.numClippingPlanes!==void 0&&(u0.numClippingPlanes!==a0.numPlanes||u0.numIntersection!==a0.numIntersection))Y8=!0;else if(u0.vertexAlphas!==b0)Y8=!0;else if(u0.vertexTangents!==o0)Y8=!0;else if(u0.morphTargets!==c0)Y8=!0;else if(u0.morphNormals!==Z8)Y8=!0;else if(u0.morphColors!==F8)Y8=!0;else if(u0.toneMapping!==b8)Y8=!0;else if(u0.morphTargetsCount!==K8)Y8=!0}else Y8=!0,u0.__version=i.version;let P8=u0.currentProgram;if(Y8===!0)P8=u8(i,d,g);let z9=!1,X8=!1,i0=!1,W8=P8.getUniforms(),f8=u0.uniforms;if(Q0.useProgram(P8.program))z9=!0,X8=!0,i0=!0;if(i.id!==T)T=i.id,X8=!0;if(z9||M!==P){if(Q0.buffers.depth.getReversed())G0.copy(P.projectionMatrix),C1(G0),P1(G0),W8.setValue(S,"projectionMatrix",G0);else W8.setValue(S,"projectionMatrix",P.projectionMatrix);W8.setValue(S,"viewMatrix",P.matrixWorldInverse);let t8=W8.map.cameraPosition;if(t8!==void 0)t8.setValue(S,H0.setFromMatrixPosition(P.matrixWorld));if(w0.logarithmicDepthBuffer)W8.setValue(S,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2));if(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)W8.setValue(S,"isOrthographic",P.isOrthographicCamera===!0);if(M!==P)M=P,X8=!0,i0=!0}if(g.isSkinnedMesh){W8.setOptional(S,g,"bindMatrix"),W8.setOptional(S,g,"bindMatrixInverse");let r8=g.skeleton;if(r8){if(r8.boneTexture===null)r8.computeBoneTexture();W8.setValue(S,"boneTexture",r8.boneTexture,h0)}}if(g.isBatchedMesh){if(W8.setOptional(S,g,"batchingTexture"),W8.setValue(S,"batchingTexture",g._matricesTexture,h0),W8.setOptional(S,g,"batchingIdTexture"),W8.setValue(S,"batchingIdTexture",g._indirectTexture,h0),W8.setOptional(S,g,"batchingColorTexture"),g._colorsTexture!==null)W8.setValue(S,"batchingColorTexture",g._colorsTexture,h0)}let a8=o.morphAttributes;if(a8.position!==void 0||a8.normal!==void 0||a8.color!==void 0)$8.update(g,o,P8);if(X8||u0.receiveShadow!==g.receiveShadow)u0.receiveShadow=g.receiveShadow,W8.setValue(S,"receiveShadow",g.receiveShadow);if(i.isMeshGouraudMaterial&&i.envMap!==null)f8.envMap.value=j0,f8.flipEnvMap.value=j0.isCubeTexture&&j0.isRenderTargetTexture===!1?-1:1;if(i.isMeshStandardMaterial&&i.envMap===null&&d.environment!==null)f8.envMapIntensity.value=d.environmentIntensity;if(X8){if(W8.setValue(S,"toneMappingExposure",R.toneMappingExposure),u0.needsLights)c8(f8,i0);if(F0&&i.fog===!0)s0.refreshFogUniforms(f8,F0);s0.refreshMaterialUniforms(f8,i,a,l,H.state.transmissionRenderTarget[P.id]),WQ.upload(S,y9(u0),f8,h0)}if(i.isShaderMaterial&&i.uniformsNeedUpdate===!0)WQ.upload(S,y9(u0),f8,h0),i.uniformsNeedUpdate=!1;if(i.isSpriteMaterial)W8.setValue(S,"center",g.center);if(W8.setValue(S,"modelViewMatrix",g.modelViewMatrix),W8.setValue(S,"normalMatrix",g.normalMatrix),W8.setValue(S,"modelMatrix",g.matrixWorld),i.isShaderMaterial||i.isRawShaderMaterial){let r8=i.uniformsGroups;for(let t8=0,r6=r8.length;t8<r6;t8++){let c9=r8[t8];k8.update(c9,P8),k8.bind(c9,P8)}}return P8}function c8(P,d){P.ambientLightColor.needsUpdate=d,P.lightProbe.needsUpdate=d,P.directionalLights.needsUpdate=d,P.directionalLightShadows.needsUpdate=d,P.pointLights.needsUpdate=d,P.pointLightShadows.needsUpdate=d,P.spotLights.needsUpdate=d,P.spotLightShadows.needsUpdate=d,P.rectAreaLights.needsUpdate=d,P.hemisphereLights.needsUpdate=d}function R0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(P,d,o){I0.get(P.texture).__webglTexture=d,I0.get(P.depthTexture).__webglTexture=o;let i=I0.get(P);if(i.__hasExternalTextures=!0,i.__autoAllocateDepthBuffer=o===void 0,!i.__autoAllocateDepthBuffer){if(N0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),i.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(P,d){let o=I0.get(P);o.__webglFramebuffer=d,o.__useDefaultFramebuffer=d===void 0};let F9=S.createFramebuffer();this.setRenderTarget=function(P,d=0,o=0){L=P,C=d,I=o;let i=!0,g=null,F0=!1,z0=!1;if(P){let j0=I0.get(P);if(j0.__useDefaultFramebuffer!==void 0)Q0.bindFramebuffer(S.FRAMEBUFFER,null),i=!1;else if(j0.__webglFramebuffer===void 0)h0.setupRenderTarget(P);else if(j0.__hasExternalTextures)h0.rebindTextures(P,I0.get(P.texture).__webglTexture,I0.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let c0=P.depthTexture;if(j0.__boundDepthTexture!==c0){if(c0!==null&&I0.has(c0)&&(P.width!==c0.image.width||P.height!==c0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");h0.setupDepthRenderbuffer(P)}}let b0=P.texture;if(b0.isData3DTexture||b0.isDataArrayTexture||b0.isCompressedArrayTexture)z0=!0;let o0=I0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget){if(Array.isArray(o0[d]))g=o0[d][o];else g=o0[d];F0=!0}else if(P.samples>0&&h0.useMultisampledRTT(P)===!1)g=I0.get(P).__webglMultisampledFramebuffer;else if(Array.isArray(o0))g=o0[o];else g=o0;k.copy(P.viewport),w.copy(P.scissor),b=P.scissorTest}else k.copy(X0).multiplyScalar(a).floor(),w.copy(O0).multiplyScalar(a).floor(),b=D0;if(o!==0)g=F9;if(Q0.bindFramebuffer(S.FRAMEBUFFER,g)&&i)Q0.drawBuffers(P,g);if(Q0.viewport(k),Q0.scissor(w),Q0.setScissorTest(b),F0){let j0=I0.get(P.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+d,j0.__webglTexture,o)}else if(z0){let j0=I0.get(P.texture),b0=d;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,j0.__webglTexture,o,b0)}else if(P!==null&&o!==0){let j0=I0.get(P.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,j0.__webglTexture,o)}T=-1},this.readRenderTargetPixels=function(P,d,o,i,g,F0,z0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let y0=I0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&z0!==void 0)y0=y0[z0];if(y0){Q0.bindFramebuffer(S.FRAMEBUFFER,y0);try{let j0=P.texture,b0=j0.format,o0=j0.type;if(!w0.textureFormatReadable(b0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!w0.textureTypeReadable(o0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(d>=0&&d<=P.width-i&&(o>=0&&o<=P.height-g))S.readPixels(d,o,i,g,t0.convert(b0),t0.convert(o0),F0)}finally{let j0=L!==null?I0.get(L).__webglFramebuffer:null;Q0.bindFramebuffer(S.FRAMEBUFFER,j0)}}},this.readRenderTargetPixelsAsync=async function(P,d,o,i,g,F0,z0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let y0=I0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&z0!==void 0)y0=y0[z0];if(y0){let j0=P.texture,b0=j0.format,o0=j0.type;if(!w0.textureFormatReadable(b0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!w0.textureTypeReadable(o0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(d>=0&&d<=P.width-i&&(o>=0&&o<=P.height-g)){Q0.bindFramebuffer(S.FRAMEBUFFER,y0);let c0=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,c0),S.bufferData(S.PIXEL_PACK_BUFFER,F0.byteLength,S.STREAM_READ),S.readPixels(d,o,i,g,t0.convert(b0),t0.convert(o0),0);let Z8=L!==null?I0.get(L).__webglFramebuffer:null;Q0.bindFramebuffer(S.FRAMEBUFFER,Z8);let F8=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await B1(S,F8,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,c0),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,F0),S.deleteBuffer(c0),S.deleteSync(F8),F0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,d=null,o=0){if(P.isTexture!==!0)SJ("WebGLRenderer: copyFramebufferToTexture function signature has changed."),d=arguments[0]||null,P=arguments[1];let i=Math.pow(2,-o),g=Math.floor(P.image.width*i),F0=Math.floor(P.image.height*i),z0=d!==null?d.x:0,y0=d!==null?d.y:0;h0.setTexture2D(P,0),S.copyTexSubImage2D(S.TEXTURE_2D,o,0,0,z0,y0,g,F0),Q0.unbindTexture()};let $9=S.createFramebuffer(),L9=S.createFramebuffer();if(this.copyTextureToTexture=function(P,d,o=null,i=null,g=0,F0=null){if(P.isTexture!==!0)SJ("WebGLRenderer: copyTextureToTexture function signature has changed."),i=arguments[0]||null,P=arguments[1],d=arguments[2],F0=arguments[3]||0,o=null;if(F0===null)if(g!==0)SJ("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),F0=g,g=0;else F0=0;let z0,y0,j0,b0,o0,c0,Z8,F8,b8,G8=P.isCompressedTexture?P.mipmaps[F0]:P.image;if(o!==null)z0=o.max.x-o.min.x,y0=o.max.y-o.min.y,j0=o.isBox3?o.max.z-o.min.z:1,b0=o.min.x,o0=o.min.y,c0=o.isBox3?o.min.z:0;else{let a8=Math.pow(2,-g);if(z0=Math.floor(G8.width*a8),y0=Math.floor(G8.height*a8),P.isDataArrayTexture)j0=G8.depth;else if(P.isData3DTexture)j0=Math.floor(G8.depth*a8);else j0=1;b0=0,o0=0,c0=0}if(i!==null)Z8=i.x,F8=i.y,b8=i.z;else Z8=0,F8=0,b8=0;let K8=t0.convert(d.format),u0=t0.convert(d.type),x8;if(d.isData3DTexture)h0.setTexture3D(d,0),x8=S.TEXTURE_3D;else if(d.isDataArrayTexture||d.isCompressedArrayTexture)h0.setTexture2DArray(d,0),x8=S.TEXTURE_2D_ARRAY;else h0.setTexture2D(d,0),x8=S.TEXTURE_2D;S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,d.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,d.unpackAlignment);let Y8=S.getParameter(S.UNPACK_ROW_LENGTH),P8=S.getParameter(S.UNPACK_IMAGE_HEIGHT),z9=S.getParameter(S.UNPACK_SKIP_PIXELS),X8=S.getParameter(S.UNPACK_SKIP_ROWS),i0=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,G8.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,G8.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,b0),S.pixelStorei(S.UNPACK_SKIP_ROWS,o0),S.pixelStorei(S.UNPACK_SKIP_IMAGES,c0);let W8=P.isDataArrayTexture||P.isData3DTexture,f8=d.isDataArrayTexture||d.isData3DTexture;if(P.isDepthTexture){let a8=I0.get(P),r8=I0.get(d),t8=I0.get(a8.__renderTarget),r6=I0.get(r8.__renderTarget);Q0.bindFramebuffer(S.READ_FRAMEBUFFER,t8.__webglFramebuffer),Q0.bindFramebuffer(S.DRAW_FRAMEBUFFER,r6.__webglFramebuffer);for(let c9=0;c9<j0;c9++){if(W8)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,I0.get(P).__webglTexture,g,c0+c9),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,I0.get(d).__webglTexture,F0,b8+c9);S.blitFramebuffer(b0,o0,z0,y0,Z8,F8,z0,y0,S.DEPTH_BUFFER_BIT,S.NEAREST)}Q0.bindFramebuffer(S.READ_FRAMEBUFFER,null),Q0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(g!==0||P.isRenderTargetTexture||I0.has(P)){let a8=I0.get(P),r8=I0.get(d);Q0.bindFramebuffer(S.READ_FRAMEBUFFER,$9),Q0.bindFramebuffer(S.DRAW_FRAMEBUFFER,L9);for(let t8=0;t8<j0;t8++){if(W8)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,a8.__webglTexture,g,c0+t8);else S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,a8.__webglTexture,g);if(f8)S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,r8.__webglTexture,F0,b8+t8);else S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,r8.__webglTexture,F0);if(g!==0)S.blitFramebuffer(b0,o0,z0,y0,Z8,F8,z0,y0,S.COLOR_BUFFER_BIT,S.NEAREST);else if(f8)S.copyTexSubImage3D(x8,F0,Z8,F8,b8+t8,b0,o0,z0,y0);else S.copyTexSubImage2D(x8,F0,Z8,F8,b0,o0,z0,y0)}Q0.bindFramebuffer(S.READ_FRAMEBUFFER,null),Q0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(f8)if(P.isDataTexture||P.isData3DTexture)S.texSubImage3D(x8,F0,Z8,F8,b8,z0,y0,j0,K8,u0,G8.data);else if(d.isCompressedArrayTexture)S.compressedTexSubImage3D(x8,F0,Z8,F8,b8,z0,y0,j0,K8,G8.data);else S.texSubImage3D(x8,F0,Z8,F8,b8,z0,y0,j0,K8,u0,G8);else if(P.isDataTexture)S.texSubImage2D(S.TEXTURE_2D,F0,Z8,F8,z0,y0,K8,u0,G8.data);else if(P.isCompressedTexture)S.compressedTexSubImage2D(S.TEXTURE_2D,F0,Z8,F8,G8.width,G8.height,K8,G8.data);else S.texSubImage2D(S.TEXTURE_2D,F0,Z8,F8,z0,y0,K8,u0,G8);if(S.pixelStorei(S.UNPACK_ROW_LENGTH,Y8),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,P8),S.pixelStorei(S.UNPACK_SKIP_PIXELS,z9),S.pixelStorei(S.UNPACK_SKIP_ROWS,X8),S.pixelStorei(S.UNPACK_SKIP_IMAGES,i0),F0===0&&d.generateMipmaps)S.generateMipmap(x8);Q0.unbindTexture()},this.copyTextureToTexture3D=function(P,d,o=null,i=null,g=0){if(P.isTexture!==!0)SJ("WebGLRenderer: copyTextureToTexture3D function signature has changed."),o=arguments[0]||null,i=arguments[1]||null,P=arguments[2],d=arguments[3],g=arguments[4]||0;return SJ('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,d,o,i,g)},this.initRenderTarget=function(P){if(I0.get(P).__webglFramebuffer===void 0)h0.setupRenderTarget(P)},this.initTexture=function(P){if(P.isCubeTexture)h0.setTextureCube(P,0);else if(P.isData3DTexture)h0.setTexture3D(P,0);else if(P.isDataArrayTexture||P.isCompressedArrayTexture)h0.setTexture2DArray(P,0);else h0.setTexture2D(P,0);Q0.unbindTexture()},this.resetState=function(){C=0,I=0,L=null,Q0.reset(),e0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return I1}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=z8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=z8._getUnpackColorSpace()}}var z5={type:"change"},hU={type:"start"},_5={type:"end"},A$=new QQ,k5=new F6,GF=Math.cos(70*j8.DEG2RAD),V9=new A,u9=2*Math.PI,y8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xU=0.000001;class gU extends _${constructor(J,Q=null){super(J,Q);if(this.state=y8.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:XJ.ROTATE,MIDDLE:XJ.DOLLY,RIGHT:XJ.PAN},this.touches={ONE:WJ.ROTATE,TWO:WJ.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new r9,this._lastTargetPosition=new A,this._quat=new r9().setFromUnitVectors(J.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new NQ,this._sphericalDelta=new NQ,this._scale=1,this._panOffset=new A,this._rotateStart=new k0,this._rotateEnd=new k0,this._rotateDelta=new k0,this._panStart=new k0,this._panEnd=new k0,this._panDelta=new k0,this._dollyStart=new k0,this._dollyEnd=new k0,this._dollyDelta=new k0,this._dollyDirection=new A,this._mouse=new k0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=RF.bind(this),this._onPointerDown=VF.bind(this),this._onPointerUp=MF.bind(this),this._onContextMenu=CF.bind(this),this._onMouseWheel=_F.bind(this),this._onKeyDown=IF.bind(this),this._onTouchStart=LF.bind(this),this._onTouchMove=BF.bind(this),this._onMouseDown=zF.bind(this),this._onMouseMove=kF.bind(this),this._interceptControlDown=PF.bind(this),this._interceptControlUp=AF.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(z5),this.update(),this.state=y8.NONE}update(J=null){let Q=this.object.position;if(V9.copy(Q).sub(this.target),V9.applyQuaternion(this._quat),this._spherical.setFromVector3(V9),this.autoRotate&&this.state===y8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,K=this.maxAzimuthAngle;if(isFinite($)&&isFinite(K)){if($<-Math.PI)$+=u9;else if($>Math.PI)$-=u9;if(K<-Math.PI)K+=u9;else if(K>Math.PI)K-=u9;if($<=K)this._spherical.theta=Math.max($,Math.min(K,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+K)/2?Math.max($,this._spherical.theta):Math.min(K,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let U=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Z=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),U=Z!=this._spherical.radius}if(V9.setFromSpherical(this._spherical),V9.applyQuaternion(this._quatInverse),Q.copy(this.target).add(V9),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Z=null;if(this.object.isPerspectiveCamera){let q=V9.length();Z=this._clampDistance(q*this._scale);let Y=q-Z;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),U=!!Y}else if(this.object.isOrthographicCamera){let q=new A(this._mouse.x,this._mouse.y,0);q.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),U=Y!==this.object.zoom;let X=new A(this._mouse.x,this._mouse.y,0);X.unproject(this.object),this.object.position.sub(X).add(q),this.object.updateMatrixWorld(),Z=V9.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Z!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Z).add(this.object.position);else if(A$.origin.copy(this.object.position),A$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(A$.direction))<GF)this.object.lookAt(this.target);else k5.setFromNormalAndCoplanarPoint(this.object.up,this.target),A$.intersectPlane(k5,this.target)}else if(this.object.isOrthographicCamera){let Z=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Z!==this.object.zoom)this.object.updateProjectionMatrix(),U=!0}if(this._scale=1,this._performCursorZoom=!1,U||this._lastPosition.distanceToSquared(this.object.position)>xU||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xU||this._lastTargetPosition.distanceToSquared(this.target)>xU)return this.dispatchEvent(z5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return u9/60*this.autoRotateSpeed*J;else return u9/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){V9.setFromMatrixColumn(Q,0),V9.multiplyScalar(-J),this._panOffset.add(V9)}_panUp(J,Q){if(this.screenSpacePanning===!0)V9.setFromMatrixColumn(Q,1);else V9.setFromMatrixColumn(Q,0),V9.crossVectors(this.object.up,V9);V9.multiplyScalar(J),this._panOffset.add(V9)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let K=this.object.position;V9.copy(K).sub(this.target);let U=V9.length();U*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*U/$.clientHeight,this.object.matrix),this._panUp(2*Q*U/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),K=J-$.left,U=Q-$.top,Z=$.width,q=$.height;this._mouse.x=K/Z*2-1,this._mouse.y=-(U/q)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(u9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(u9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(u9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-u9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(u9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-u9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._rotateStart.set($,K)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panStart.set($,K)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,U=Math.sqrt($*$+K*K);this._dollyStart.set(0,U)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),K=0.5*(J.pageX+$.x),U=0.5*(J.pageY+$.y);this._rotateEnd.set(K,U)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(u9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(u9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panEnd.set($,K)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,U=Math.sqrt($*$+K*K);this._dollyEnd.set(0,U),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Z=(J.pageX+Q.x)*0.5,q=(J.pageY+Q.y)*0.5;this._updateZoomParameters(Z,q)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new k0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function VF(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function RF(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function MF(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_5),this.state=y8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function zF(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case XJ.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=y8.DOLLY;break;case XJ.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=y8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=y8.ROTATE}break;case XJ.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=y8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=y8.PAN}break;default:this.state=y8.NONE}if(this.state!==y8.NONE)this.dispatchEvent(hU)}function kF(J){switch(this.state){case y8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case y8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case y8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function _F(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==y8.NONE)return;J.preventDefault(),this.dispatchEvent(hU),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(_5)}function IF(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function LF(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case WJ.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=y8.TOUCH_ROTATE;break;case WJ.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=y8.TOUCH_PAN;break;default:this.state=y8.NONE}break;case 2:switch(this.touches.TWO){case WJ.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=y8.TOUCH_DOLLY_PAN;break;case WJ.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=y8.TOUCH_DOLLY_ROTATE;break;default:this.state=y8.NONE}break;default:this.state=y8.NONE}if(this.state!==y8.NONE)this.dispatchEvent(hU)}function BF(J){switch(this._trackPointer(J),this.state){case y8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case y8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case y8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case y8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=y8.NONE}}function CF(J){if(this.enabled===!1)return;J.preventDefault()}function PF(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function AF(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class pU extends fJ{constructor(){super();let J=new r;J.deleteAttribute("uv");let Q=new d0({side:b9}),$=new d0,K=new o6(16777215,900,28,2);K.position.set(0.418,16.199,0.3),this.add(K);let U=new y(J,Q);U.position.set(-0.757,13.219,0.717),U.scale.set(31.713,28.305,28.591),this.add(U);let Z=new y(J,$);Z.position.set(-10.906,2.009,1.846),Z.rotation.set(0,-0.195,0),Z.scale.set(2.328,7.905,4.651),this.add(Z);let q=new y(J,$);q.position.set(-5.607,-0.754,-0.758),q.rotation.set(0,0.994,0),q.scale.set(1.97,1.534,3.955),this.add(q);let Y=new y(J,$);Y.position.set(6.167,0.857,7.803),Y.rotation.set(0,0.561,0),Y.scale.set(3.927,6.285,3.687),this.add(Y);let X=new y(J,$);X.position.set(-2.017,0.018,6.124),X.rotation.set(0,0.333,0),X.scale.set(2.002,4.566,2.064),this.add(X);let N=new y(J,$);N.position.set(2.291,-0.756,-2.621),N.rotation.set(0,-0.286,0),N.scale.set(1.546,1.552,1.496),this.add(N);let W=new y(J,$);W.position.set(-2.193,-0.369,-5.547),W.rotation.set(0,0.516,0),W.scale.set(3.875,3.487,2.986),this.add(W);let F=new y(J,L7(50));F.position.set(-16.116,14.37,8.208),F.scale.set(0.1,2.428,2.739),this.add(F);let E=new y(J,L7(50));E.position.set(-16.109,18.021,-8.207),E.scale.set(0.1,2.425,2.751),this.add(E);let O=new y(J,L7(17));O.position.set(14.904,12.198,-1.832),O.scale.set(0.15,4.265,6.331),this.add(O);let V=new y(J,L7(43));V.position.set(-0.462,8.89,14.52),V.scale.set(4.38,5.441,0.088),this.add(V);let G=new y(J,L7(20));G.position.set(3.235,11.486,-12.541),G.scale.set(2.5,2,0.1),this.add(G);let H=new y(J,L7(100));H.position.set(0,20,0),H.scale.set(1,0.1,1),this.add(H)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function L7(J){let Q=new g9;return Q.color.setScalar(J),Q}class mU extends M${constructor(J){super(J);this.type=L6}parse(J){let Z=function(L,T){switch(L){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(T||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(T||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(T||""))}},W=function(L,T,M){T=!T?1024:T;let w=L.pos,b=-1,f=0,p="",h=String.fromCharCode.apply(null,new Uint16Array(L.subarray(w,w+128)));while(0>(b=h.indexOf(`
`))&&f<T&&w<L.byteLength)p+=h,f+=h.length,w+=128,h+=String.fromCharCode.apply(null,new Uint16Array(L.subarray(w,w+128)));if(-1<b){if(M!==!1)L.pos+=f+b+1;return p+h.slice(0,b)}return!1},F=function(L){let T=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,w=/^\s*FORMAT=(\S+)\s*$/,b=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,f={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},p,h;if(L.pos>=L.byteLength||!(p=W(L)))Z(1,"no header found");if(!(h=p.match(T)))Z(3,"bad initial token");f.valid|=1,f.programtype=h[1],f.string+=p+`
`;while(!0){if(p=W(L),p===!1)break;if(f.string+=p+`
`,p.charAt(0)==="#"){f.comments+=p+`
`;continue}if(h=p.match(M))f.gamma=parseFloat(h[1]);if(h=p.match(k))f.exposure=parseFloat(h[1]);if(h=p.match(w))f.valid|=2,f.format=h[1];if(h=p.match(b))f.valid|=4,f.height=parseInt(h[1],10),f.width=parseInt(h[2],10);if(f.valid&2&&f.valid&4)break}if(!(f.valid&2))Z(3,"missing format specifier");if(!(f.valid&4))Z(3,"missing image size specifier");return f},E=function(L,T,M){let k=T;if(k<8||k>32767||(L[0]!==2||L[1]!==2||L[2]&128))return new Uint8Array(L);if(k!==(L[2]<<8|L[3]))Z(3,"wrong scanline width");let w=new Uint8Array(4*T*M);if(!w.length)Z(4,"unable to allocate buffer space");let b=0,f=0,p=4*k,h=new Uint8Array(4),l=new Uint8Array(p),a=M;while(a>0&&f<L.byteLength){if(f+4>L.byteLength)Z(1);if(h[0]=L[f++],h[1]=L[f++],h[2]=L[f++],h[3]=L[f++],h[0]!=2||h[1]!=2||(h[2]<<8|h[3])!=k)Z(3,"bad rgbe scanline format");let c=0,U0;while(c<p&&f<L.byteLength){U0=L[f++];let O0=U0>128;if(O0)U0-=128;if(U0===0||c+U0>p)Z(3,"bad scanline data");if(O0){let D0=L[f++];for(let s=0;s<U0;s++)l[c++]=D0}else l.set(L.subarray(f,f+U0),c),c+=U0,f+=U0}let X0=k;for(let O0=0;O0<X0;O0++){let D0=0;w[b]=l[O0+D0],D0+=k,w[b+1]=l[O0+D0],D0+=k,w[b+2]=l[O0+D0],D0+=k,w[b+3]=l[O0+D0],b+=4}a--}return w},O=function(L,T,M,k){let w=L[T+3],b=Math.pow(2,w-128)/255;M[k+0]=L[T+0]*b,M[k+1]=L[T+1]*b,M[k+2]=L[T+2]*b,M[k+3]=1},V=function(L,T,M,k){let w=L[T+3],b=Math.pow(2,w-128)/255;M[k+0]=H7.toHalfFloat(Math.min(L[T+0]*b,65504)),M[k+1]=H7.toHalfFloat(Math.min(L[T+1]*b,65504)),M[k+2]=H7.toHalfFloat(Math.min(L[T+2]*b,65504)),M[k+3]=H7.toHalfFloat(1)},G=new Uint8Array(J);G.pos=0;let H=F(G),D=H.width,_=H.height,R=E(G.subarray(G.pos),D,_),z,C,I;switch(this.type){case U6:I=R.length/4;let L=new Float32Array(I*4);for(let M=0;M<I;M++)O(R,M*4,L,M*4);z=L,C=U6;break;case L6:I=R.length/4;let T=new Uint16Array(I*4);for(let M=0;M<I;M++)V(R,M*4,T,M*4);z=T,C=L6;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:D,height:_,data:z,header:H.string,gamma:H.gamma,exposure:H.exposure,type:C}}setDataType(J){return this.type=J,this}load(J,Q,$,K){function U(Z,q){switch(Z.type){case U6:case L6:Z.colorSpace=AJ,Z.minFilter=I6,Z.magFilter=I6,Z.generateMipmaps=!1,Z.flipY=!0;break}if(Q)Q(Z,q)}return super.load(J,U,$,K)}}var I5=new A,TF=new r9,L5=new A;class uU extends Q9{constructor(J=document.createElement("div")){super();this.isCSS3DObject=!0,this.element=J,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(Q){if(Q.element instanceof Q.element.ownerDocument.defaultView.Element&&Q.element.parentNode!==null)Q.element.remove()})})}copy(J,Q){return super.copy(J,Q),this.element=J.element.cloneNode(!0),this}}var w6=new L8,wF=new L8;class dU{constructor(J={}){let Q=this,$,K,U,Z,q={camera:{style:""},objects:new WeakMap},Y=J.element!==void 0?J.element:document.createElement("div");Y.style.overflow="hidden",this.domElement=Y;let X=document.createElement("div");X.style.transformOrigin="0 0",X.style.pointerEvents="none",Y.appendChild(X);let N=document.createElement("div");N.style.transformStyle="preserve-3d",X.appendChild(N),this.getSize=function(){return{width:$,height:K}},this.render=function(G,H){let D=H.projectionMatrix.elements[5]*Z;if(H.view&&H.view.enabled)X.style.transform=`translate( ${-H.view.offsetX*($/H.view.width)}px, ${-H.view.offsetY*(K/H.view.height)}px )`,X.style.transform+=`scale( ${H.view.fullWidth/H.view.width}, ${H.view.fullHeight/H.view.height} )`;else X.style.transform="";if(G.matrixWorldAutoUpdate===!0)G.updateMatrixWorld();if(H.parent===null&&H.matrixWorldAutoUpdate===!0)H.updateMatrixWorld();let _,R;if(H.isOrthographicCamera)_=-(H.right+H.left)/2,R=(H.top+H.bottom)/2;let z=H.view&&H.view.enabled?H.view.height/H.view.fullHeight:1,C=H.isOrthographicCamera?`scale( ${z} )scale(`+D+")translate("+W(_)+"px,"+W(R)+"px)"+F(H.matrixWorldInverse):`scale( ${z} )translateZ(`+D+"px)"+F(H.matrixWorldInverse),L=(H.isPerspectiveCamera?"perspective("+D+"px) ":"")+C+"translate("+U+"px,"+Z+"px)";if(q.camera.style!==L)N.style.transform=L,q.camera.style=L;V(G,G,H,C)},this.setSize=function(G,H){$=G,K=H,U=$/2,Z=K/2,Y.style.width=G+"px",Y.style.height=H+"px",X.style.width=G+"px",X.style.height=H+"px",N.style.width=G+"px",N.style.height=H+"px"};function W(G){return Math.abs(G)<0.0000000001?0:G}function F(G){let H=G.elements;return"matrix3d("+W(H[0])+","+W(-H[1])+","+W(H[2])+","+W(H[3])+","+W(H[4])+","+W(-H[5])+","+W(H[6])+","+W(H[7])+","+W(H[8])+","+W(-H[9])+","+W(H[10])+","+W(H[11])+","+W(H[12])+","+W(-H[13])+","+W(H[14])+","+W(H[15])+")"}function E(G){let H=G.elements;return"translate(-50%,-50%)"+("matrix3d("+W(H[0])+","+W(H[1])+","+W(H[2])+","+W(H[3])+","+W(-H[4])+","+W(-H[5])+","+W(-H[6])+","+W(-H[7])+","+W(H[8])+","+W(H[9])+","+W(H[10])+","+W(H[11])+","+W(H[12])+","+W(H[13])+","+W(H[14])+","+W(H[15])+")")}function O(G){if(G.isCSS3DObject)G.element.style.display="none";for(let H=0,D=G.children.length;H<D;H++)O(G.children[H])}function V(G,H,D,_){if(G.visible===!1){O(G);return}if(G.isCSS3DObject){let R=G.layers.test(D.layers)===!0,z=G.element;if(z.style.display=R===!0?"":"none",R===!0){G.onBeforeRender(Q,H,D);let C;if(G.isCSS3DSprite){if(w6.copy(D.matrixWorldInverse),w6.transpose(),G.rotation2D!==0)w6.multiply(wF.makeRotationZ(G.rotation2D));G.matrixWorld.decompose(I5,TF,L5),w6.setPosition(I5),w6.scale(L5),w6.elements[3]=0,w6.elements[7]=0,w6.elements[11]=0,w6.elements[15]=1,C=E(w6)}else C=E(G.matrixWorld);let I=q.objects.get(G);if(I===void 0||I.style!==C){z.style.transform=C;let L={style:C};q.objects.set(G,L)}if(z.parentNode!==N)N.appendChild(z);G.onAfterRender(Q,H,D)}}for(let R=0,z=G.children.length;R<z;R++)V(G.children[R],H,D,_)}}}function T$(J,Q,$=!0){let{halfL:K,halfW:U,wallThick:Z=0.2,audHeight:q,bsHeight:Y=q,prosceniumX:X=-1/0,centerY:N=q*0.5}=Q,W=J.x<X?Y:q,F=J.x>=-K-0.04&&J.x<=K+0.04,E=J.z>=-U-0.04&&J.z<=U+0.04,O=J.y>=-0.25&&J.y<=W+0.04,V=F&&E&&O,G=J.x,H=J.y-N,D=J.z,_=Math.hypot(G,D),R=Math.max(0.001,_),z=G/R,C=D/R;if(!$)return{inside:V,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,nx:V?0:z,nz:V?0:C,enabled:!1};if(V)return{inside:!0,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,nx:0,nz:0,enabled:!0};let I=Math.atan2(H,R),L=0.375,T=0.46,M=1.18,k=J.x>=-K-Z&&J.x<=K+Z&&J.z>=-U-Z&&J.z<=U+Z&&J.y>W,w=k||J.y>Y+0.35&&I>T;if(k||I>M)return{inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!1,nx:z,nz:C,enabled:!0};let b=J.x>K+0.04&&z>L,f=J.x<-K-0.04&&z<-L,p=J.z>U+0.04&&C>L,h=J.z<-U-0.04&&C<-L;if(!b&&!f&&!p&&!h){if(J.z>U+0.04)p=!0;else if(J.z<-U-0.04)h=!0;else if(J.x>K+0.04)b=!0;else if(J.x<-K-0.04)f=!0}return{inside:!1,posX:!b,negX:!f,posZ:!p,negZ:!h,roof:!w,nx:z,nz:C,enabled:!0}}function C5(J,Q=!1){let $=J[0].index!==null,K=new Set(Object.keys(J[0].attributes)),U=new Set(Object.keys(J[0].morphAttributes)),Z={},q={},Y=J[0].morphTargetsRelative,X=new E9,N=0;for(let W=0;W<J.length;++W){let F=J[W],E=0;if($!==(F.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let O in F.attributes){if(!K.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+'. All geometries must have compatible attributes; make sure "'+O+'" attribute exists among all geometries, or in none of them.'),null;if(Z[O]===void 0)Z[O]=[];Z[O].push(F.attributes[O]),E++}if(E!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". Make sure all geometries have the same number of attributes."),null;if(Y!==F.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let O in F.morphAttributes){if(!U.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+".  .morphAttributes must be consistent throughout all geometries."),null;if(q[O]===void 0)q[O]=[];q[O].push(F.morphAttributes[O])}if(Q){let O;if($)O=F.index.count;else if(F.attributes.position!==void 0)O=F.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". The geometry must have either an index or a position attribute"),null;X.addGroup(N,O,W),N+=O}}if($){let W=0,F=[];for(let E=0;E<J.length;++E){let O=J[E].index;for(let V=0;V<O.count;++V)F.push(O.getX(V)+W);W+=J[E].attributes.position.count}X.setIndex(F)}for(let W in Z){let F=B5(Z[W]);if(!F)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+W+" attribute."),null;X.setAttribute(W,F)}for(let W in q){let F=q[W][0].length;if(F===0)break;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[W]=[];for(let E=0;E<F;++E){let O=[];for(let G=0;G<q[W].length;++G)O.push(q[W][G][E]);let V=B5(O);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+W+" morphAttribute."),null;X.morphAttributes[W].push(V)}}return X}function B5(J){let Q,$,K,U=-1,Z=0;for(let N=0;N<J.length;++N){let W=J[N];if(Q===void 0)Q=W.array.constructor;if(Q!==W.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=W.itemSize;if($!==W.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(K===void 0)K=W.normalized;if(K!==W.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(U===-1)U=W.gpuType;if(U!==W.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Z+=W.count*$}let q=new Q(Z),Y=new h9(q,$,K),X=0;for(let N=0;N<J.length;++N){let W=J[N];if(W.isInterleavedBufferAttribute){let F=X/$;for(let E=0,O=W.count;E<O;E++)for(let V=0;V<$;V++){let G=W.getComponent(E,V);Y.setComponent(E+F,V,G)}}else q.set(W.array,X);X+=W.count*$}if(U!==void 0)Y.gpuType=U;return Y}function d9(J,Q=[]){J.updateMatrixWorld(!0);let $=J.matrixWorld.clone().invert(),K=new Set;for(let W of Q){if(!W)continue;W.traverse((F)=>K.add(F))}let U=new Map;J.traverse((W)=>{if(!W.isMesh||K.has(W))return;if(Array.isArray(W.material))return;if(W.matrixWorld.determinant()<0)return;let F=`${W.material.uuid}|${W.castShadow?1:0}|${W.receiveShadow?1:0}`,E=U.get(F);if(!E)E={material:W.material,castShadow:W.castShadow,receiveShadow:W.receiveShadow,meshes:[]},U.set(F,E);E.meshes.push(W)});let Z=new x0;Z.name="MergedStaticGeometry",J.add(Z);let q=new Set,Y=new L8;for(let W of U.values()){if(W.meshes.length<2)continue;let F=[],E=!0;for(let G of W.meshes){if(!G.geometry||!G.geometry.attributes?.position){E=!1;break}let H=G.geometry.index?G.geometry.toNonIndexed():G.geometry.clone();if(!H.attributes.normal)H.computeVertexNormals();if(!H.attributes.uv)H.setAttribute("uv",new O8(new Float32Array(H.attributes.position.count*2),2));for(let D of Object.keys(H.attributes))if(D!=="position"&&D!=="normal"&&D!=="uv")H.deleteAttribute(D);H.morphAttributes={},Y.multiplyMatrices($,G.matrixWorld),H.applyMatrix4(Y),F.push(H)}if(!E||F.length<2){for(let G of F)G.dispose();continue}let O=C5(F,!1);for(let G of F)G.dispose();if(!O)continue;let V=new y(O,W.material);V.castShadow=W.castShadow,V.receiveShadow=W.receiveShadow,Z.add(V);for(let G of W.meshes)G.parent?.remove(G),q.add(G.geometry)}let X=new Set;J.traverse((W)=>{if(W.isMesh&&W.geometry)X.add(W.geometry)});for(let W of q)if(!X.has(W))W.dispose();function N(W){if(!W.children||W.children.length===0)return;for(let F=W.children.length-1;F>=0;F--){let E=W.children[F];if(N(E),E.isGroup&&E!==Z&&!K.has(E)&&E.children.length===0)W.remove(E)}}N(J),J.updateMatrixWorld(!0),J.traverse((W)=>{if(W.isMesh||W.isGroup)W.matrixAutoUpdate=!1})}var SF=["map","bumpMap","roughnessMap","normalMap","emissiveMap","alphaMap"];function w$(J){if(!J)return;let Q=new Set,$=new Set,K=new Set;J.traverse((U)=>{if(U.geometry)Q.add(U.geometry);if(U.material){let Z=Array.isArray(U.material)?U.material:[U.material];for(let q of Z){if(!q)continue;$.add(q);for(let Y of SF)if(q[Y]&&typeof q[Y].dispose==="function")K.add(q[Y])}}if(U.isLight&&U.shadow&&U.shadow.map)U.shadow.map.dispose(),U.shadow.map=null}),J.parent?.remove(J);for(let U of K)U.dispose();for(let U of $)U.dispose();for(let U of Q)U.dispose()}function l9(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function m8(J,Q=1,$=1,K=!0){let U=new UQ(J);if(U.wrapS=a7,U.wrapT=a7,U.repeat.set(Q,$),U.anisotropy=8,K)U.colorSpace=C6;return U.needsUpdate=!0,U}function P5(){let $=document.createElement("canvas");$.width=1024,$.height=512;let K=$.getContext("2d"),U=document.createElement("canvas");U.width=1024,U.height=512;let Z=U.getContext("2d"),q=l9(4021),Y=K.createLinearGradient(0,0,1024,512);Y.addColorStop(0,"#9c5227"),Y.addColorStop(0.28,"#be6b35"),Y.addColorStop(0.55,"#8e451e"),Y.addColorStop(0.82,"#c57239"),Y.addColorStop(1,"#984d23"),K.fillStyle=Y,K.fillRect(0,0,1024,512),Z.fillStyle="#4c4c4c",Z.fillRect(0,0,1024,512);for(let X=0;X<4;X++){let N=X*512/4,W=128,F=(q()-0.5)*26;K.fillStyle=F>0?`rgba(255,180,105,${F/255})`:`rgba(38,14,4,${-F/255})`,K.fillRect(0,N,1024,128)}for(let X=0;X<512;X+=2){let N=0.005+q()*0.004,W=2+q()*6,F=q()*Math.PI*2,E=q()>0.42,O=0.05+q()*0.16;K.strokeStyle=E?`rgba(42, 16, 6, ${O})`:`rgba(240, 158, 86, ${O*0.85})`,K.lineWidth=1+q()*2.2,K.beginPath();for(let V=0;V<=1024;V+=24){let G=X+Math.sin(V*N+F)*W;if(V===0)K.moveTo(V,G);else K.lineTo(V,G)}K.stroke(),Z.strokeStyle=E?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",Z.lineWidth=1.5,Z.beginPath();for(let V=0;V<=1024;V+=32){let G=X+Math.sin(V*N+F)*W;if(V===0)Z.moveTo(V,G);else Z.lineTo(V,G)}Z.stroke()}for(let X=0;X<7;X++){let N=80+q()*864,W=40+q()*432,F=18+q()*34,E=7+q()*13,O=K.createRadialGradient(N,W,1,N,W,F);O.addColorStop(0,"rgba(34, 12, 4, 0.72)"),O.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),O.addColorStop(1,"rgba(66, 26, 9, 0)"),K.save(),K.translate(N,W),K.scale(1,E/F),K.fillStyle=O,K.beginPath(),K.arc(0,0,F,0,Math.PI*2),K.fill(),K.restore()}return{map:m8($,1,1,!0),roughnessMap:m8(U,1,1,!1)}}function S$(){let $=document.createElement("canvas");$.width=512,$.height=512;let K=$.getContext("2d"),U=l9(8842),Z=K.createLinearGradient(0,0,512,512);Z.addColorStop(0,"#c8b6a2"),Z.addColorStop(0.5,"#d5c4b0"),Z.addColorStop(1,"#bda893"),K.fillStyle=Z,K.fillRect(0,0,512,512);for(let X=0;X<240;X++){let N=U()*512,W=0.04+U()*0.1;K.strokeStyle=U()>0.45?`rgba(115, 92, 70, ${W})`:`rgba(248, 238, 224, ${W})`,K.lineWidth=0.8+U()*2.5,K.beginPath(),K.moveTo(0,N),K.bezierCurveTo(168.96,N+(U()-0.5)*14,337.92,N+(U()-0.5)*14,512,N+(U()-0.5)*6),K.stroke()}let q=K.getImageData(0,0,512,512),Y=q.data;for(let X=0;X<2800;X++){let N=Math.floor(U()*511),W=Math.floor(U()*511),F=U()>0.5,E=F?255:95,O=F?248:78,V=F?238:62,G=F?0.05:0.06,H=1-G;for(let D=0;D<2;D++)for(let _=0;_<2;_++){let R=((W+D)*512+(N+_))*4;Y[R]=Y[R]*H+E*G,Y[R+1]=Y[R+1]*H+O*G,Y[R+2]=Y[R+2]*H+V*G}}return K.putImageData(q,0,0),{map:m8($,2,2,!0)}}function A5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=l9(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let W=0;W<60;W++){let F=Z()*512,E=Z()*512,O=36+Z()*90,V=$.createRadialGradient(F,E,2,F,E,O),G=Z()>0.45;V.addColorStop(0,G?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),V.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=V,$.beginPath(),$.arc(F,E,O,0,Math.PI*2),$.fill()}U.fillStyle="#808080",U.fillRect(0,0,512,512);let q=$.getImageData(0,0,512,512),Y=U.getImageData(0,0,512,512),X=q.data,N=Y.data;for(let W=0;W<24000;W++){let F=Math.floor(Z()*511),E=Math.floor(Z()*511),O=Z(),V=O>0.52,G=V?116:16,H=V?148:28,D=V?126:20,_=V?0.12:0.16,R=1-_,z=Math.floor(95+O*75);for(let C=0;C<2;C++)for(let I=0;I<2;I++){let L=((E+C)*512+(F+I))*4;X[L]=X[L]*R+G*_,X[L+1]=X[L+1]*R+H*_,X[L+2]=X[L+2]*R+D*_,N[L]=z,N[L+1]=z,N[L+2]=z}}return $.putImageData(q,0,0),U.putImageData(Y,0,0),{map:m8(Q,4,3,!0),bumpMap:m8(K,6,4,!1)}}function T5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=l9(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let q=0;q<90;q++){let Y=K()*512,X=K()*512,N=45+K()*120,W=K(),F=W<0.42?"rgba(38, 46, 36, 0.19)":W<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let E of[-512,0,512])for(let O of[-512,0,512]){let V=Y+E,G=X+O;if(V+N<0||V-N>512||G+N<0||G-N>512)continue;let H=$.createRadialGradient(V,G,4,V,G,N);H.addColorStop(0,F),H.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=H,$.beginPath(),$.arc(V,G,N,0,Math.PI*2),$.fill()}}let U=$.getImageData(0,0,512,512),Z=U.data;for(let q=0;q<14000;q++){let Y=Math.floor(K()*511),X=Math.floor(K()*511),N=K()>0.5,W=N?255:0,F=N?255:0,E=N?245:0,O=N?0.022:0.05,V=1-O;for(let G=0;G<2;G++)for(let H=0;H<2;H++){let D=((X+G)*512+(Y+H))*4;Z[D]=Z[D]*V+W*O,Z[D+1]=Z[D+1]*V+F*O,Z[D+2]=Z[D+2]*V+E*O}}return $.putImageData(U,0,0),m8(Q,1,1,!0)}function w5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let K=8;for(let U=0;U<256;U+=K){let Z=U/K%2===0?0:K/2;for(let q=0;q<256;q+=K)$.fillStyle="#070809",$.beginPath(),$.arc(q+Z,U,2.3,0,Math.PI*2),$.fill()}return m8(Q,3,2,!0)}function S5(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),K=l9(9921),U=$.createRadialGradient(512,512,40,512,512,512);U.addColorStop(0,"#222526"),U.addColorStop(0.45,"#151718"),U.addColorStop(0.85,"#0d0e10"),U.addColorStop(1,"#090a0b"),$.fillStyle=U,$.fillRect(0,0,1024,1024);for(let Z=0;Z<90;Z++){let q=K()*1024,Y=K()*1024,X=40+K()*140,N=$.createRadialGradient(q,Y,2,q,Y,X);N.addColorStop(0,K()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),N.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=N,$.beginPath(),$.arc(q,Y,X,0,Math.PI*2),$.fill()}return m8(Q,1,1,!0)}function j5(){let $=document.createElement("canvas");$.width=512,$.height=256;let K=$.getContext("2d");K.fillStyle="#141618",K.fillRect(0,0,512,256),K.strokeStyle="rgba(255,255,255,0.03)",K.lineWidth=1;for(let U=0;U<512;U+=8)K.beginPath(),K.moveTo(U,0),K.lineTo(U,256),K.stroke();for(let U=0;U<256;U+=8)K.beginPath(),K.moveTo(0,U),K.lineTo(512,U),K.stroke();return K.fillStyle="rgba(210, 214, 218, 0.55)",K.font="bold 20px sans-serif",K.textAlign="center",K.fillText("STUDIO PRO",256,222),K.fillStyle="rgba(180, 184, 188, 0.35)",K.font="11px sans-serif",K.fillText("SOFTBOX 90×60",256,238),m8($,1,1,!0)}function y5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=128,U=128;$.fillStyle="#111315",$.fillRect(0,0,256,256);let Z=$.createRadialGradient(K,U,104.96,K,U,125.44);Z.addColorStop(0,"#181a1d"),Z.addColorStop(0.7,"#262a2e"),Z.addColorStop(1,"#0c0d0e"),$.fillStyle=Z,$.beginPath(),$.arc(K,U,125.44,0,Math.PI*2),$.fill(),$.fillStyle="#121417",$.beginPath(),$.arc(K,U,112.64,0,Math.PI*2),$.fill();let q=[{x:K,y:U,tint:"rgba(255, 253, 247, 0.96)"}],Y=["rgba(255, 252, 244, 0.95)","rgba(248, 250, 255, 0.95)","rgba(255, 253, 247, 0.96)"];for(let X=0;X<6;X++){let N=X*Math.PI*2/6;q.push({x:K+Math.cos(N)*44,y:U+Math.sin(N)*44,tint:Y[X%Y.length]})}for(let X=0;X<11;X++){let N=X*Math.PI*2/11+0.14;q.push({x:K+Math.cos(N)*84,y:U+Math.sin(N)*84,tint:X%3===0?"rgba(255, 252, 244, 0.95)":"rgba(248, 250, 255, 0.95)"})}for(let X of q){$.fillStyle="#9aa0a6",$.beginPath(),$.arc(X.x,X.y,17,0,Math.PI*2),$.fill(),$.fillStyle="#242629",$.beginPath(),$.arc(X.x,X.y,15,0,Math.PI*2),$.fill();let N=$.createRadialGradient(X.x,X.y,1.5,X.x,X.y,14.5);N.addColorStop(0,"#ffffff"),N.addColorStop(0.32,X.tint),N.addColorStop(0.72,"rgba(148, 150, 154, 0.85)"),N.addColorStop(1,"#242629"),$.fillStyle=N,$.beginPath(),$.arc(X.x,X.y,14.2,0,Math.PI*2),$.fill(),$.strokeStyle="rgba(255, 255, 255, 0.52)",$.lineWidth=1,$.beginPath(),$.arc(X.x,X.y,8.5,0,Math.PI*2),$.stroke()}$.fillStyle="#4f5458";for(let X=0;X<4;X++){let N=Math.PI/4+X*Math.PI/2;$.beginPath(),$.arc(K+Math.cos(N)*104,U+Math.sin(N)*104,3,0,Math.PI*2),$.fill()}return m8(Q,1,1,!0)}function v5(){let $=document.createElement("canvas");$.width=128,$.height=64;let K=$.getContext("2d");K.fillStyle="#f2f4f7",K.fillRect(0,0,128,64);let U=28,Z=32;K.fillStyle="#2563c9";for(let q=0;q<8;q++){let Y=q*Math.PI/4;K.save(),K.translate(U+Math.cos(Y)*11,Z+Math.sin(Y)*11),K.rotate(Y),K.fillRect(-3,-2.5,6,5),K.restore()}return K.beginPath(),K.arc(U,Z,10,0,Math.PI*2),K.fill(),K.fillStyle="#f2f4f7",K.beginPath(),K.arc(U,Z,5,0,Math.PI*2),K.fill(),K.fillStyle="#181a1d",K.font="bold 15px sans-serif",K.textBaseline="middle",K.fillText("Free",48,22),K.font="bold 18px sans-serif",K.fillText("COLOR",48,42),m8($,1,1,!0)}function f5(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),U=K.createLinearGradient(0,0,0,576);U.addColorStop(0,"#0a1526"),U.addColorStop(0.55,"#132844"),U.addColorStop(0.84,"#1f3b5c"),U.addColorStop(1,"#2b323b"),K.fillStyle=U,K.fillRect(0,0,1024,576);let Z=K.createRadialGradient(512,357.12,24,512,357.12,471.04);Z.addColorStop(0,"rgba(130, 178, 224, 0.34)"),Z.addColorStop(0.55,"rgba(72, 122, 176, 0.16)"),Z.addColorStop(1,"rgba(10, 21, 38, 0)"),K.fillStyle=Z,K.fillRect(0,0,1024,576);let q=K.createRadialGradient(512,552.96,12,512,552.96,389.12);q.addColorStop(0,"rgba(232, 168, 108, 0.32)"),q.addColorStop(0.5,"rgba(200, 130, 76, 0.1)"),q.addColorStop(1,"rgba(200, 130, 76, 0)"),K.fillStyle=q,K.fillRect(0,0,1024,576),K.fillStyle="rgba(0, 0, 0, 0.14)";for(let F=0;F<576;F+=6)K.fillRect(0,F,1024,1.5);K.fillStyle="rgba(0, 0, 0, 0.08)";for(let F=0;F<1024;F+=6)K.fillRect(F,0,1,576);let Y=8,X=5;K.strokeStyle="rgba(6, 10, 16, 0.42)",K.lineWidth=2;for(let F=1;F<Y;F++){let E=Math.round(F*1024/Y);K.beginPath(),K.moveTo(E,0),K.lineTo(E,576),K.stroke()}for(let F=1;F<X;F++){let E=Math.round(F*576/X);K.beginPath(),K.moveTo(0,E),K.lineTo(1024,E),K.stroke()}let N=K.createRadialGradient(512,288,184.32,512,288,634.88);N.addColorStop(0,"rgba(0, 0, 0, 0)"),N.addColorStop(1,"rgba(4, 8, 14, 0.45)"),K.fillStyle=N,K.fillRect(0,0,1024,576);let W=m8($,1,1,!0);return W.wrapS=a9,W.wrapT=a9,W}function b5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=l9(91427);$.fillStyle="#8b867e",$.fillRect(0,0,512,512),U.fillStyle="#808080",U.fillRect(0,0,512,512);for(let W=0;W<64;W++){let F=Z()*512,E=Z()*512,O=36+Z()*96,V=Z(),G=V<0.36?"rgba(156, 150, 141, 0.14)":V<0.72?"rgba(120, 115, 107, 0.14)":"rgba(163, 157, 147, 0.12)";for(let H of[-512,0,512])for(let D of[-512,0,512]){let _=F+H,R=E+D;if(_+O<0||_-O>512||R+O<0||R-O>512)continue;let z=$.createRadialGradient(_,R,4,_,R,O);z.addColorStop(0,G),z.addColorStop(1,"rgba(139, 134, 126, 0)"),$.fillStyle=z,$.beginPath(),$.arc(_,R,O,0,Math.PI*2),$.fill()}}let q=$.getImageData(0,0,512,512),Y=U.getImageData(0,0,512,512),X=q.data,N=Y.data;for(let W=0;W<512;W++){let F=W%4===0?-5:W%2===0?3:0;for(let E=0;E<512;E++){let O=(W*512+E)*4,V=E%3===0?-4:2,H=(Z()-0.5)*18+F+V;X[O]=Math.max(85,Math.min(182,X[O]+H)),X[O+1]=Math.max(82,Math.min(176,X[O+1]+H*0.98)),X[O+2]=Math.max(76,Math.min(168,X[O+2]+H*0.94));let D=Math.max(60,Math.min(200,Math.round(128+H*2.2)));N[O]=D,N[O+1]=D,N[O+2]=D}}return $.putImageData(q,0,0),U.putImageData(Y,0,0),{map:m8(Q,5,4,!0),bumpMap:m8(K,8,6,!1)}}function x5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=l9(73519);$.fillStyle="#67452a",$.fillRect(0,0,512,512),U.fillStyle="#888888",U.fillRect(0,0,512,512);let q=12,Y=512/q;for(let X=0;X<q;X++){let N=X*Y,W=(Z()-0.5)*34,F=Math.max(82,Math.min(128,Math.round(103+W))),E=Math.max(52,Math.min(90,Math.round(69+W*0.72))),O=Math.max(28,Math.min(60,Math.round(42+W*0.52)));$.fillStyle=`rgb(${F},${E},${O})`,$.fillRect(N,0,Y-1.2,512);let V=Math.round(126+(Z()-0.5)*20);U.fillStyle=`rgb(${V},${V},${V})`,U.fillRect(N,0,Y-1.2,512);for(let H=0;H<16;H++){let D=N+2+Z()*(Y-5),_=Z()>0.42,R=_?0.12+Z()*0.16:0.08+Z()*0.12;$.strokeStyle=_?`rgba(34, 19, 10, ${R})`:`rgba(164, 118, 72, ${R})`,$.lineWidth=0.7+Z()*1.6;let z=(Z()-0.5)*7,C=(Z()-0.5)*7,I=D+(Z()-0.5)*3;$.beginPath(),$.moveTo(D,0),$.bezierCurveTo(D+z,174.08,D+C,348.16,I,512),$.stroke(),U.strokeStyle=_?"rgba(92, 92, 92, 0.38)":"rgba(154, 154, 154, 0.25)",U.lineWidth=0.8+Z()*1.1,U.beginPath(),U.moveTo(D,0),U.bezierCurveTo(D+z,174.08,D+C,348.16,I,512),U.stroke()}let G=Math.floor((X*0.37+Z()*0.25)%1*512);$.fillStyle="rgba(24, 14, 8, 0.62)",$.fillRect(N,G,Y,1.3),U.fillStyle="#383838",U.fillRect(N,G,Y,1.5),$.fillStyle="rgba(24, 14, 8, 0.65)",$.fillRect(N+Y-1.2,0,1.2,512),U.fillStyle="#303030",U.fillRect(N+Y-1.2,0,1.4,512)}return{map:m8(Q,3,3,!0),bumpMap:m8(K,3,3,!1)}}function h5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=l9(82163);$.fillStyle="#54361f",$.fillRect(0,0,512,512);let U=8,Z=512/U;for(let q=0;q<U;q++){let Y=q*Z,X=(K()-0.5)*20,N=Math.max(66,Math.min(104,Math.round(84+X))),W=Math.max(42,Math.min(72,Math.round(54+X*0.72))),F=Math.max(22,Math.min(44,Math.round(31+X*0.5)));$.fillStyle=`rgb(${N},${W},${F})`,$.fillRect(Y,0,Z,512);for(let E=0;E<18;E++){let O=Y+K()*Z,V=K()>0.44,G=0.08+K()*0.14;$.strokeStyle=V?`rgba(26, 15, 8, ${G})`:`rgba(138, 96, 58, ${G*0.85})`,$.lineWidth=0.8+K()*1.6,$.beginPath(),$.moveTo(O,0),$.bezierCurveTo(O+(K()-0.5)*6,168.96,O+(K()-0.5)*6,343.04,O+(K()-0.5)*3,512),$.stroke()}$.fillStyle="rgba(22, 12, 6, 0.25)",$.fillRect(Y+Z-1,0,1,512)}return m8(Q,2,1,!0)}function g5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=l9(92319);$.fillStyle="#2d3138",$.fillRect(0,0,256,256);for(let U=0;U<256;U+=2){let Z=(K()-0.5)*6,q=U%4===0?5:-4,Y=Math.round(45+q+Z),X=Math.round(49+q+Z),N=Math.round(56+q+Z);$.fillStyle=`rgb(${Y},${X},${N})`,$.fillRect(0,U,256,1.5)}for(let U=0;U<256;U+=6){let Z=0.04+K()*0.05;$.fillStyle=K()>0.5?`rgba(255,255,255,${Z})`:`rgba(0,0,0,${Z*1.3})`,$.fillRect(U,0,1,256)}return m8(Q,2,4,!0)}function p5(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),U=K.createRadialGradient(512,288,40,512,288,634.88);U.addColorStop(0,"#181e28"),U.addColorStop(1,"#0f1319"),K.fillStyle=U,K.fillRect(0,0,1024,576);let Z=8,q=5;K.strokeStyle="rgba(255, 255, 255, 0.055)",K.lineWidth=1.5;for(let Y=1;Y<Z;Y++){let X=Y*1024/Z;K.beginPath(),K.moveTo(X,0),K.lineTo(X,576),K.stroke()}for(let Y=1;Y<q;Y++){let X=Y*576/q;K.beginPath(),K.moveTo(0,X),K.lineTo(1024,X),K.stroke()}return K.strokeStyle="rgba(214, 152, 92, 0.55)",K.lineWidth=2.5,K.strokeRect(470,212,84,52),K.fillStyle="rgba(232, 186, 138, 0.85)",K.beginPath(),K.moveTo(502,227),K.lineTo(527,238),K.lineTo(502,249),K.closePath(),K.fill(),K.fillStyle="rgba(235, 232, 226, 0.88)",K.font='600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.textAlign="center",K.textBaseline="middle",K.fillText("LED 16:9 · Вставьте ссылку YouTube",512,306),K.fillStyle="rgba(167, 161, 150, 0.65)",K.font='400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.fillText("Управление в панели справа",512,342),m8($,1,1,!0)}function m5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=l9(91207);$.fillStyle="#4b5c34",$.fillRect(0,0,512,512),U.fillStyle="#808080",U.fillRect(0,0,512,512);let q=[[62,77,44,0.24],[90,103,60,0.22],[72,86,48,0.2],[82,78,52,0.14]];for(let F=0;F<85;F++){let E=Z()*512,O=Z()*512,V=28+Z()*88,[G,H,D,_]=q[Math.floor(Z()*q.length)];for(let R of[-512,0,512])for(let z of[-512,0,512]){let C=E+R,I=O+z;if(C<-V||C>512+V||I<-V||I>512+V)continue;let L=$.createRadialGradient(C,I,4,C,I,V);L.addColorStop(0,`rgba(${G},${H},${D},${_})`),L.addColorStop(1,`rgba(${G},${H},${D},0)`),$.fillStyle=L,$.beginPath(),$.arc(C,I,V,0,Math.PI*2),$.fill()}}let Y=$.getImageData(0,0,512,512),X=U.getImageData(0,0,512,512),N=Y.data,W=X.data;for(let F=0;F<24000;F++){let E=Math.floor(Z()*511),O=Math.floor(Z()*511),V=Z()>0.48,G=V?116:44,H=V?132:52,D=V?74:28,_=0.08+Z()*0.12,R=1-_,z=Math.floor(V?140+Z()*85:55+Z()*65),C=(O*512+E)*4;N[C]=N[C]*R+G*_,N[C+1]=N[C+1]*R+H*_,N[C+2]=N[C+2]*R+D*_,W[C]=z,W[C+1]=z,W[C+2]=z;let I=C+4;N[I]=N[I]*R+G*_*0.6,N[I+1]=N[I+1]*R+H*_*0.6,N[I+2]=N[I+2]*R+D*_*0.6}return $.putImageData(Y,0,0),U.putImageData(X,0,0),{map:m8(Q,26,26,!0),bumpMap:m8(K,26,26,!1)}}function u5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=l9(73411);$.fillStyle="#a8a49b",$.fillRect(0,0,512,512),U.fillStyle="#929292",U.fillRect(0,0,512,512);let q=4,Y=4,X=512/q,N=512/Y,W=3;for(let G=0;G<Y;G++){let H=G%2===1?X*0.5:0;for(let D=-1;D<=q;D++){let _=D*X+H,R=G*N,z=(Z()-0.5)*18,C=Math.round(168+z),I=Math.round(164+z*0.96),L=Math.round(155+z*0.92);$.fillStyle=`rgb(${C},${I},${L})`,$.fillRect(_+W*0.5,R+W*0.5,X-W,N-W);let T=Math.round(146+(Z()-0.5)*18);U.fillStyle=`rgb(${T},${T},${T})`,U.fillRect(_+W*0.5,R+W*0.5,X-W,N-W)}}$.fillStyle="rgba(72, 68, 62, 0.52)",U.fillStyle="#2e2e2e";for(let G=0;G<Y;G++){let H=G*N;$.fillRect(0,H-1,512,2.5),U.fillRect(0,H-1,512,3);let D=G%2===1?X*0.5:0;for(let _=0;_<=q;_++){let R=(_*X+D)%512;$.fillRect(R-1,H,2.5,N),U.fillRect(R-1,H,3,N)}}let F=$.getImageData(0,0,512,512),E=U.getImageData(0,0,512,512),O=F.data,V=E.data;for(let G=0;G<16000;G++){let H=Math.floor(Z()*511),D=Math.floor(Z()*511),_=Z()>0.5,R=_?212:98,z=0.06,C=0.94,I=(D*512+H)*4;O[I]=O[I]*0.94+R*0.06,O[I+1]=O[I+1]*0.94+R*0.06,O[I+2]=O[I+2]*0.94+(R-4)*0.06,V[I]=_?168:112,V[I+1]=V[I],V[I+2]=V[I]}return $.putImageData(F,0,0),U.putImageData(E,0,0),{map:m8(Q,7,5,!0),bumpMap:m8(K,7,5,!1)}}function d5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=$.createImageData(256,256),U=K.data,Z=128;for(let Y=0;Y<256;Y++)for(let X=0;X<256;X++){let N=(X+0.5-Z)/Z,W=(Y+0.5-Z)/Z,F=Math.hypot(N,W),E=1;if(F>=0.98)E=0;else if(F>0.48){let G=(F-0.48)/0.5;E=0.5*(1+Math.cos(Math.PI*G))}let O=Math.round(E*255),V=(Y*256+X)*4;U[V]=O,U[V+1]=O,U[V+2]=O,U[V+3]=255}$.putImageData(K,0,0);let q=new UQ(Q);return q.wrapS=a9,q.wrapT=a9,q.needsUpdate=!0,q}function l5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=l9(61423),U=$.createLinearGradient(0,0,0,512);U.addColorStop(0,"#d8d5ce"),U.addColorStop(0.16,"#f2f0eb"),U.addColorStop(0.62,"#ebe8e1"),U.addColorStop(0.92,"#d5d0c7"),U.addColorStop(1,"#b9b3a8"),$.fillStyle=U,$.fillRect(0,0,512,512);let Z=$.createRadialGradient(256,122.88,14,256,143.36,286.72);Z.addColorStop(0,"rgba(255, 251, 240, 0.34)"),Z.addColorStop(0.55,"rgba(255, 248, 232, 0.10)"),Z.addColorStop(1,"rgba(255, 248, 232, 0.0)"),$.fillStyle=Z,$.fillRect(0,0,512,512);let q=$.createLinearGradient(0,0,112.64,0);q.addColorStop(0,"rgba(54, 48, 42, 0.28)"),q.addColorStop(1,"rgba(54, 48, 42, 0.0)"),$.fillStyle=q,$.fillRect(0,0,112.64,512);let Y=$.createLinearGradient(512,0,399.36,0);Y.addColorStop(0,"rgba(54, 48, 42, 0.28)"),Y.addColorStop(1,"rgba(54, 48, 42, 0.0)"),$.fillStyle=Y,$.fillRect(399.36,0,112.64,512);let X=$.createLinearGradient(0,0,0,71.68);X.addColorStop(0,"rgba(58, 52, 46, 0.24)"),X.addColorStop(1,"rgba(58, 52, 46, 0.0)"),$.fillStyle=X,$.fillRect(0,0,512,71.68);let N=$.getImageData(0,0,512,512),W=N.data;for(let O=0;O<1e4;O++){let V=Math.floor(K()*511),G=Math.floor(K()*511),D=K()>0.5?250:168,_=0.04,R=0.96,z=(G*512+V)*4;W[z]=W[z]*0.96+D*0.04,W[z+1]=W[z+1]*0.96+D*0.04,W[z+2]=W[z+2]*0.96+(D-4)*0.04}$.putImageData(N,0,0);let F=Math.round(20.48);$.fillStyle="#8b857c",$.fillRect(0,512-F,512,F),$.fillStyle="rgba(255, 252, 245, 0.22)",$.fillRect(0,512-F,512,2);let E=m8(Q,1,1,!0);return E.wrapS=a9,E.wrapT=a9,E}function c5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=l9(62819);$.fillStyle="#a8a196",$.fillRect(0,0,512,512);let U=4,Z=4,q=512/U,Y=512/Z,X=4;for(let O=0;O<Z;O++)for(let V=0;V<U;V++){let G=V*q,H=O*Y,D=(K()-0.5)*18,_=Math.round(203+D),R=Math.round(197+D*0.96),z=Math.round(188+D*0.92);$.fillStyle=`rgb(${_},${R},${z})`,$.fillRect(G+X*0.5,H+X*0.5,q-X,Y-X);let C=$.createLinearGradient(G,H,G+q,H+Y);C.addColorStop(0,"rgba(255, 252, 245, 0.08)"),C.addColorStop(1,"rgba(72, 66, 58, 0.06)"),$.fillStyle=C,$.fillRect(G+X*0.5,H+X*0.5,q-X,Y-X)}for(let O=0;O<4200;O++){let V=K()*512,G=K()*512,H=K()>0.52,D=0.7+K()*1.6;$.fillStyle=H?`rgba(242, 238, 230, ${0.14+K()*0.16})`:`rgba(116, 108, 98, ${0.12+K()*0.16})`,$.fillRect(V,G,D,D)}$.fillStyle="rgba(92, 86, 78, 0.55)";for(let O=1;O<U;O++)$.fillRect(O*q-1.5,0,3,512);for(let O=1;O<Z;O++)$.fillRect(0,O*Y-1.5,512,3);let N=$.createRadialGradient(256,256,18,256,256,266.24);N.addColorStop(0,"rgba(255, 250, 238, 0.24)"),N.addColorStop(1,"rgba(255, 250, 238, 0.0)"),$.fillStyle=N,$.fillRect(0,0,512,512);let W=92.16,F=[$.createLinearGradient(0,0,W,0),$.createLinearGradient(512,0,512-W,0),$.createLinearGradient(0,0,0,W),$.createLinearGradient(0,512,0,512-W)];for(let O of F)O.addColorStop(0,"rgba(42, 38, 32, 0.34)"),O.addColorStop(1,"rgba(42, 38, 32, 0.0)");$.fillStyle=F[0],$.fillRect(0,0,W,512),$.fillStyle=F[1],$.fillRect(512-W,0,W,512),$.fillStyle=F[2],$.fillRect(0,0,512,W),$.fillStyle=F[3],$.fillRect(0,512-W,512,W);let E=m8(Q,1,1,!0);return E.wrapS=a9,E.wrapT=a9,E}function n5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=l9(63907);$.fillStyle="#eceae4",$.fillRect(0,0,512,512);let U=$.createRadialGradient(256,256,92.16,256,256,368.64);U.addColorStop(0,"rgba(255, 251, 242, 0.34)"),U.addColorStop(0.55,"rgba(232, 228, 220, 0.05)"),U.addColorStop(1,"rgba(92, 86, 78, 0.28)"),$.fillStyle=U,$.fillRect(0,0,512,512);let Z=$.getImageData(0,0,512,512),q=Z.data;for(let X=0;X<6000;X++){let N=Math.floor(K()*511),W=Math.floor(K()*511),E=K()>0.5?250:184,O=0.035,V=0.965,G=(W*512+N)*4;q[G]=q[G]*0.965+E*0.035,q[G+1]=q[G+1]*0.965+E*0.035,q[G+2]=q[G+2]*0.965+(E-2)*0.035}$.putImageData(Z,0,0);let Y=m8(Q,1,1,!0);return Y.wrapS=a9,Y.wrapT=a9,Y}var B8={length:10.8,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function jF(J){let Q=new x0;Q.name="WorshipHallDiorama",J.add(Q);let $=P5(),K=S$(),U=A5(),Z=T5(),q=w5(),Y=S5(),X=j5(),N={birch:new d0({map:K.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new d0({map:K.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new d0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new d0({map:Z,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new d0({map:Z,color:13159878,roughness:0.95,metalness:0.02}),carpet:new d0({map:U.map,bumpMap:U.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new d0({map:U.map,bumpMap:U.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new d0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new d0({color:855822,roughness:0.96,metalness:0}),pewWood:new d0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new d0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new d0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new d0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new d0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new d0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new d0({map:q,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new d0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new d0({map:q,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new d0({map:X,color:16777215,roughness:0.82,metalness:0.05,side:O9}),softboxPlain:new d0({color:1316376,roughness:0.84,metalness:0.05,side:O9}),softboxDiffuser:new d0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:O9}),ledTube:new d0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new d0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new d0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new d0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new d0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new d0({map:Y,color:16777215,roughness:0.9,metalness:0.04})},W=new y(new i6(46,64),N.studioFloor);W.rotation.x=-Math.PI/2,W.position.y=-(B8.plinthHeight+0.08),W.receiveShadow=!0,Q.add(W);let{wallNegX:F,wallPosX:E,wallNegZ:O,wallPosZ:V,roofGroup:G}=yF(Q,N);vF(Q,N),fF(Q,N);let H=bF(F,N,G),D=hF(G,N);gF(O,N,D),pF(G,N);let _=mF(G,N);dF(Q,N),d9(F,[]),d9(E,[]),d9(O,[]),d9(V,[]),d9(G,[]),d9(Q,[F,E,O,V,G]);let R=lF(J,Q,D,_,H);return{root:Q,lights:R,materials:N,softboxParts:D,ceilingParts:_,crossGlowParts:H,wallNegX:F,wallPosX:E,wallNegZ:O,wallPosZ:V,roofGroup:G}}function yF(J,Q){let{length:$,width:K,height:U,eaveHeight:Z,bevelStartZ:q,wallThick:Y,plinthHeight:X,plinthOverhang:N}=B8,W=$/2,F=K/2,E=new x0;E.name="DioramaShell",J.add(E);let O=new y(new r($+2*(Y+N),X,K+2*(Y+N)),Q.birch);O.position.set(0,-X/2-0.08,0),O.castShadow=!0,O.receiveShadow=!0,E.add(O);let V=new y(new r($+2*Y,0.1,K+2*Y),Q.birchDarker);V.position.set(0,-0.05,0),V.castShadow=!0,V.receiveShadow=!0,E.add(V);let G=new y(new R8($,K),Q.carpet);G.rotation.x=-Math.PI/2,G.position.set(0,0.002,0),G.receiveShadow=!0,E.add(G);let H=new q9;H.moveTo(-(F+Y),0),H.lineTo(F+Y,0),H.lineTo(F+Y,Z+0.06),H.lineTo(-q,U+Y),H.lineTo(q,U+Y),H.lineTo(-(F+Y),Z+0.06),H.closePath();let D=new q9;D.moveTo(-F,0),D.lineTo(F,0),D.lineTo(F,Z),D.lineTo(-q,U),D.lineTo(q,U),D.lineTo(-F,Z),D.closePath();function _(S){let Y0=new m9(D);Y0.rotateY(S);let N0=Y0.attributes.position,w0=Y0.attributes.uv;for(let Q0=0;Q0<N0.count;Q0++)w0.setXY(Q0,(N0.getZ(Q0)+F)/K,N0.getY(Q0)/U);return w0.needsUpdate=!0,Y0}let R=new x0;R.name="Hall1WallNegX",E.add(R);let z=new p9(H,{depth:Y,bevelEnabled:!1});z.rotateY(Math.PI/2);let C=new y(z,Q.exteriorShell);C.position.set(-W-Y,0,0),C.castShadow=!0,C.receiveShadow=!0,R.add(C);let I=new y(_(Math.PI/2),Q.interiorWall);I.position.set(-W+0.005,0,0),I.receiveShadow=!0,R.add(I);let L=new x0;L.name="Hall1WallPosX",E.add(L);let T=new p9(H,{depth:Y,bevelEnabled:!1});T.rotateY(-Math.PI/2);let M=new y(T,Q.exteriorShell);M.position.set(W+Y,0,0),M.castShadow=!0,M.receiveShadow=!0,L.add(M);let k=new y(_(-Math.PI/2),Q.interiorWall);k.position.set(W-0.005,0,0),k.receiveShadow=!0,L.add(k);let w=q- -F,b=U-Z,f=Math.hypot(w,b),p=Math.atan2(b,w),h=(-F+q)/2,l=(Z+U)/2,a=new x0;a.name="Hall1WallNegZ",E.add(a);let c=new y(new r($+2*Y,Z+0.08,Y),Q.exteriorShell);c.position.set(0,(Z+0.08)/2,-F-Y/2),c.castShadow=!0,c.receiveShadow=!0,a.add(c);let U0=new y(new R8($+0.04,Z),Q.interiorWall);U0.position.set(0,Z/2,-F+0.004),U0.receiveShadow=!0,a.add(U0);let X0=new x0;X0.position.set(0,l,h),X0.rotation.x=-p;let O0=new y(new r($+2*Y,Y,f+0.24),Q.exteriorShell);O0.position.set(0,Y/2,0),O0.castShadow=!0,O0.receiveShadow=!0,X0.add(O0);let D0=new y(new R8($+0.04,f+0.04),Q.ceilingDark);D0.rotation.x=Math.PI/2,D0.position.set(0,-0.003,0),D0.receiveShadow=!0,X0.add(D0),a.add(X0);let s=new x0;s.name="Hall1WallPosZ",E.add(s);let e=new y(new r($+2*Y,Z+0.08,Y),Q.exteriorShell);e.position.set(0,(Z+0.08)/2,F+Y/2),e.castShadow=!0,e.receiveShadow=!0,s.add(e);let L0=new y(new R8($+0.04,Z),Q.interiorWall);L0.rotation.y=Math.PI,L0.position.set(0,Z/2,F-0.004),L0.receiveShadow=!0,s.add(L0);let G0=new x0;G0.position.set(0,l,-h),G0.rotation.x=p;let K0=new y(new r($+2*Y,Y,f+0.24),Q.exteriorShell);K0.position.set(0,Y/2,0),K0.castShadow=!0,K0.receiveShadow=!0,G0.add(K0);let H0=new y(new R8($+0.04,f+0.04),Q.ceilingDark);H0.rotation.x=Math.PI/2,H0.position.set(0,-0.003,0),H0.receiveShadow=!0,G0.add(H0),s.add(G0);let g0=new x0;g0.name="Hall1RoofGroup",E.add(g0);let f0=-2*q,t=new y(new r($+2*Y,Y,f0+0.12),Q.exteriorShell);t.position.set(0,U+Y/2,0),t.castShadow=!0,t.receiveShadow=!0,g0.add(t);let E0=new y(new R8($+0.04,f0+0.04),Q.ceilingDark);return E0.rotation.x=Math.PI/2,E0.position.set(0,U-0.003,0),E0.receiveShadow=!0,g0.add(E0),{wallNegX:R,wallPosX:L,wallNegZ:a,wallPosZ:s,roofGroup:g0}}function vF(J,Q){let{length:$,width:K}=B8,U=$/2,Z=K/2,q=new x0;q.name="CurvedStage",J.add(q);function Y(F,E,O,V,G){let H=new q9,D=40;H.moveTo(-U,-Z),H.lineTo(-U,Z);for(let I=0;I<=40;I++){let L=I/40,T=Z-L*K,M=T/Z,k=F+E*Math.cos(M*(Math.PI/2));H.lineTo(k,T)}H.closePath();let _=new p9(H,{depth:O,bevelEnabled:!1,curveSegments:32});_.rotateX(-Math.PI/2);let R=_.attributes.position,z=_.attributes.uv;for(let I=0;I<R.count;I++)z.setXY(I,(R.getX(I)+U)*0.18,(R.getZ(I)+Z)*0.18);z.needsUpdate=!0;let C=new y(_,[G,Q.stepTrim]);return C.position.y=V,C.castShadow=!0,C.receiveShadow=!0,C}let X=Y(-2.42,0.42,0.2,0.001,Q.carpet);q.add(X);let N=Y(-2.82,0.4,0.21,0.201,Q.stageCarpet);q.add(N);function W(F,E,O){let V=[],G=36;for(let _=0;_<=36;_++){let R=_/36,z=-Z+R*K,C=z/Z,I=F+E*Math.cos(C*(Math.PI/2))+0.008;V.push(new A(I,O,z))}let H=new D7(V),D=new y(new V7(H,44,0.014,8,!1),Q.stepTrim);D.castShadow=!0,q.add(D)}W(-2.42,0.42,0.198),W(-2.82,0.4,0.408)}function s5(J){let Q=new x0,$=new q9;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let K=new p9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});K.translate(-0.21,0,-0.31);let U=new y(K,J.speakerBox);U.castShadow=!0,U.receiveShadow=!0,Q.add(U);let Z=Math.atan2(0.23000000000000004,0.27999999999999997),q=Math.hypot(0.27999999999999997,0.23000000000000004),Y=new y(new r(q*0.88,0.014,0.54),J.speakerGrille);Y.position.set(0.075,0.228,0),Y.rotation.z=-Z,Y.castShadow=!0,Q.add(Y);let X=new r(0.12,0.06,0.018);for(let N of[-1,1]){let W=new y(X,J.darkMetal);W.position.set(-0.02,0.13,N*0.315),Q.add(W)}return Q}function fF(J,Q){let K=s5(Q);K.position.set(-3.12,0.412,2.02),K.rotation.y=Math.PI-0.32,J.add(K);let U=s5(Q);U.position.set(-3.08,0.412,-1.68),U.rotation.y=Math.PI+0.36,J.add(U)}function bF(J,Q,$=J){let K=-B8.length/2,U=B8.width/2,Z=0.41,q=new x0;q.name="StageCurtains";let Y=-U+0.03,N=U-0.03-Y,W=44,F=W*4,O=new R8(N,1,F,6),V=O.attributes.position;for(let D0=0;D0<V.count;D0++){let s=V.getX(D0),e=V.getY(D0)+0.5,L0=-s,G0=Math.abs(L0),K0=Math.abs(B8.bevelStartZ),H0=B8.height-0.025;if(G0>K0){let E0=(G0-K0)/(U-K0);H0=B8.height-0.025-E0*(B8.height-B8.eaveHeight)}let g0=0.41+e*(H0-0.41),f0=0.048*(0.72+0.28*(1-e)),t=Math.sin(s/N*W*Math.PI*2)*f0+Math.sin(s/N*(W*0.37)*Math.PI*2)*0.012;V.setY(D0,g0),V.setZ(D0,t)}O.computeVertexNormals();let G=new y(O,Q.curtain);G.rotation.y=Math.PI/2,G.position.set(K+0.09,0,0),G.castShadow=!0,G.receiveShadow=!0,q.add(G),J.add(q);let H=new x0;H.position.set(K+0.21,2.02,0);let D=new y(new r(0.055,1.32,0.068),Q.crossMetal);D.castShadow=!0,H.add(D);let _=new y(new r(0.055,0.068,0.78),Q.crossMetal);_.position.set(0,0.24,0),_.castShadow=!0,H.add(_);let R=new y(new r(0.018,1.34,0.088),Q.crossGlow);R.position.set(-0.032,0,0),H.add(R);let z=new y(new r(0.018,0.088,0.8),Q.crossGlow);z.position.set(-0.032,0.24,0),H.add(z);for(let D0 of[-0.42,0.24]){let s=new y(new J8(0.012,0.012,0.16,8),Q.darkMetal);s.rotation.z=Math.PI/2,s.position.set(-0.1,D0,0),H.add(s)}J.add(H);let C=-2.45,I=0,L=3.08,T=new x0;T.name="CeilingSuspendedTV",T.position.set(C,L,I);let M=B8.height-L,k=new y(new r(0.24,0.024,0.24),Q.darkMetal);k.position.set(-0.08,M-0.014,0),T.add(k);let w=new J8(0.008,0.008,0.018,8);for(let D0 of[-0.08,0.08])for(let s of[-0.08,0.08]){let e=new y(w,Q.aluminum);e.position.set(-0.08+D0,M-0.026,s),T.add(e)}let b=M*0.55,f=M-b+0.04,p=new y(new J8(0.026,0.026,b,14),Q.darkMetal);p.position.set(-0.08,M-b/2,0),p.castShadow=!0,T.add(p);let h=new y(new J8(0.034,0.034,0.05,14),Q.aluminum);h.position.set(-0.08,M-b,0),T.add(h);let l=new y(new J8(0.02,0.02,f,14),Q.darkMetal);l.position.set(-0.08,f/2-0.02,0),l.castShadow=!0,T.add(l);let a=new x0;a.rotation.z=-0.09,T.add(a);let c=new y(new r(0.07,0.16,0.14),Q.darkMetal);c.position.set(-0.055,0,0),a.add(c);let U0=new y(new r(0.025,0.06,0.58),Q.darkMetal);U0.position.set(-0.035,0,0),a.add(U0);for(let D0 of[-0.24,0.24]){let s=new y(new r(0.022,0.42,0.035),Q.darkMetal);s.position.set(-0.025,0,D0),a.add(s)}let X0=new y(new r(0.048,0.78,1.36),Q.tvBezel);X0.castShadow=!0,X0.receiveShadow=!0,a.add(X0);let O0=new y(new R8(1.31,0.73),Q.tvScreen);return O0.rotation.y=Math.PI/2,O0.position.set(0.026,0,0),a.add(O0),$.add(T),{glowMeshes:[R,z],crossPosition:H.position.clone()}}function xF(J,Q=0.018){let $=new x0;$.name="HalfCouplerClamp";let K=Q+0.017,U=0.046,Z=new y(new H6(Q+0.009,0.011,10,22),J.aluminum);Z.scale.set(1,1,1.85),Z.castShadow=!0,$.add(Z);let q=new y(new r(0.026,0.024,U),J.aluminum);q.position.set(-K-0.004,0,0),$.add(q);let Y=new y(new J8(0.0055,0.0055,U+0.01,8),J.darkMetal);Y.rotation.x=Math.PI/2,Y.position.set(-K-0.008,0,0),$.add(Y);let X=new y(new r(0.032,0.028,U*0.85),J.aluminum);X.position.set(K+0.006,0.004,0),$.add(X);let N=new y(new J8(0.0055,0.0055,0.075,8),J.aluminum);N.rotation.z=Math.PI/2,N.position.set(K+0.026,0.006,0),$.add(N);let W=new y(new J8(0.013,0.013,0.02,12),J.darkMetal);W.rotation.z=Math.PI/2,W.position.set(K+0.056,0.006,0),$.add(W);let F=new y(new r(0.014,0.068,0.018),J.darkMetal);F.position.set(K+0.062,0.006,0),F.rotation.x=0.35,$.add(F);let E=new y(new r(0.034,0.026,0.042),J.aluminum);E.position.set(0,-K-0.004,0),$.add(E);let O=0.11,V=new y(new J8(0.0095,0.0095,O,12),J.aluminum);V.position.set(0,-K-0.014-O/2,0),V.castShadow=!0,$.add(V);let G=new y(new J8(0.013,0.013,0.012,12),J.darkMetal);return G.position.set(0,-K-0.022,0),$.add(G),{group:$,pinTipY:-K-0.014-O}}function i5(J,Q,$,K,U){let Z=J/2,q=Q/2,Y=$/2,X=K/2,N=-U/2,W=U/2,F=[],E=[];function O(L,T,M,k,w=!1){if(F.push(...L,...T,...M,...L,...M,...k),w)E.push(1,0,0,0,0,1,1,0,0,1,1,1);else E.push(0,0,1,0,1,1,0,0,1,1,0,1)}let V=[-Z,q,N],G=[Z,q,N],H=[Z,-q,N],D=[-Z,-q,N],_=[-Y,X,W],R=[Y,X,W],z=[Y,-X,W],C=[-Y,-X,W];O(V,G,R,_),O(D,V,_,C),O(G,H,z,R),O(z,C,D,H,!1);let I=new E9;return I.setAttribute("position",new O8(F,3)),I.setAttribute("uv",new O8(E,2)),I.addGroup(0,18,0),I.addGroup(18,6,1),I.computeVertexNormals(),I}function hF(J,Q){let $=new x0;$.name="LightingTruss",J.add($);let K=-0.42,U=3.36,Z=-1.68,q=1.68,Y=q-Z,X=(Z+q)/2,N=0.125,W=0.018,F=new J8(W,W,Y,10);F.rotateX(Math.PI/2);let E=[[-N,-N],[N,-N],[-N,N],[N,N]];for(let[T,M]of E){let k=new y(F,Q.aluminum);k.position.set(K+T,U+M,X),k.castShadow=!0,$.add(k)}let O=new A(0,1,0);function V(T,M,k=0.009){let w=new A().subVectors(M,T),b=w.length(),f=new y(new J8(k,k,b,6),Q.aluminum);f.position.copy(T).add(M).multiplyScalar(0.5),f.quaternion.setFromUnitVectors(O,w.normalize()),$.add(f)}let G=15,H=Y/G;for(let T=0;T<=G;T++){let M=Z+T*H;if(T===0||T===G||T%2===0){let k=new A(K-N,U-N,M),w=new A(K+N,U-N,M),b=new A(K+N,U+N,M),f=new A(K-N,U+N,M);V(k,w,0.011),V(w,b,0.011),V(b,f,0.011),V(f,k,0.011)}if(T<G){let k=M+H,w=T%2===0;V(new A(K+N,U+(w?-N:N),M),new A(K+N,U+(w?N:-N),k)),V(new A(K-N,U+(w?N:-N),M),new A(K-N,U+(w?-N:N),k)),V(new A(K+(w?-N:N),U+N,M),new A(K+(w?N:-N),U+N,k)),V(new A(K+(w?N:-N),U-N,M),new A(K+(w?-N:N),U-N,k))}}let D=[-1.46,0,1.46];for(let T of D){let M=B8.height-(U+N),k=new y(new J8(0.014,0.014,M,8),Q.darkMetal);k.position.set(K,U+N+M/2,T),$.add(k);let w=new y(new r(0.18,0.025,0.18),Q.darkMetal);w.position.set(K,B8.height-0.014,T),$.add(w)}let _=i5(0.24,0.22,0.94,0.48,0.44),R=[Q.softboxPlain,Q.softboxHood],z=new A(-4.05,1.32,0),C=[],I=[];function L(T,M=1){let k=K+M*N,w=U-N,b=new x0;b.position.set(k,w,T),$.add(b);let{group:f,pinTipY:p}=xF(Q,W);if(M<0)f.rotation.y=Math.PI;b.add(f);let h=w+p-0.16,l=new A(k,h,T),a=new A().subVectors(z,l),c=Math.hypot(a.x,a.z),U0=Math.atan2(a.x,a.z),X0=Math.atan2(-a.y,c),O0=new x0;O0.position.set(0,p,0),O0.rotation.y=U0,b.add(O0);let D0=new y(new J8(0.019,0.022,0.072,14),Q.darkMetal);D0.position.set(0,0.018,0),O0.add(D0);let s=new y(new J8(0.005,0.005,0.045,8),Q.aluminum);s.rotation.z=Math.PI/2,s.position.set(0.024,0.022,0),O0.add(s);let e=new y(new r(0.012,0.036,0.014),Q.darkMetal);e.position.set(0.046,0.022,0),O0.add(e);let L0=new y(new r(0.31,0.026,0.034),Q.darkMetal);L0.position.set(0,-0.022,0),L0.castShadow=!0,O0.add(L0);for(let w0 of[-1,1]){let Q0=new y(new r(0.024,0.165,0.034),Q.darkMetal);Q0.position.set(w0*0.145,-0.095,0),Q0.castShadow=!0,O0.add(Q0);let l0=new y(new J8(0.024,0.024,0.02,14),Q.aluminum);if(l0.rotation.z=Math.PI/2,l0.position.set(w0*0.164,-0.16,0),O0.add(l0),w0===1){let I0=new y(new r(0.014,0.068,0.018),Q.darkMetal);I0.position.set(0.18,-0.175,-0.018),I0.rotation.x=0.5,O0.add(I0)}}let G0=new x0;G0.position.set(0,-0.16,0),G0.rotation.x=X0,O0.add(G0);let K0=new y(new J8(0.11,0.118,0.28,18),Q.darkMetal);K0.rotation.x=Math.PI/2,K0.position.set(0,0,-0.02),K0.castShadow=!0,G0.add(K0);let H0=new y(new J8(0.125,0.125,0.04,18),Q.aluminum);H0.rotation.x=Math.PI/2,H0.position.set(0,0,0.11),G0.add(H0);let g0=new y(new J8(0.082,0.102,0.055,16),Q.aluminum);g0.rotation.x=Math.PI/2,g0.position.set(0,0,-0.175),G0.add(g0);let f0=new y(new H6(0.052,0.008,8,16,Math.PI),Q.darkMetal);f0.position.set(0,0.095,-0.11),f0.rotation.y=Math.PI/2,G0.add(f0);let t=new y(_,R);t.position.set(0,0,0.34),t.castShadow=!0,G0.add(t);let E0=new y(new R8(0.88,0.43),Q.softboxDiffuser);E0.position.set(0,0,0.545),G0.add(E0),C.push(E0);let S=new D7([new A(-M*N*0.2,2*N,0.08),new A(0.06*M,N,0.11),new A(0.08*M,-0.06,0.05),new A(0,p-0.03,0)]),Y0=new y(new V7(S,18,0.0038,6,!1),Q.aluminum);b.add(Y0);let N0=a.clone().normalize();I.push(l.clone().addScaledVector(N0,0.56))}return L(1.32,1),L(-1.32,-1),{diffuserMeshes:C,lampPositions:I,stageAimCenter:z}}function gF(J,Q,$){let K=new x0;K.name="WallMountedSquareSoftbox",J.add(K);let U=B8.width/2,Z=B8.bevelStartZ- -U,q=B8.height-B8.eaveHeight,Y=Math.atan2(q,Z),X=0.78,N=2.45,W=-U+X*Z,F=B8.eaveHeight+X*q,E=-Math.cos(Y),O=Math.sin(Y),V=0.14,G=new x0;G.position.set(N,F,W),G.rotation.x=-Y,K.add(G);let H=new y(new r(0.16,0.016,0.26),Q.darkMetal);H.position.set(0,-0.01,0),H.castShadow=!0,H.receiveShadow=!0,G.add(H);let D=new J8(0.007,0.007,0.014,6);for(let Q0 of[-0.055,0.055])for(let l0 of[-0.095,0.095]){let I0=new y(D,Q.aluminum);I0.position.set(Q0,-0.02,l0),G.add(I0)}let _=new y(new r(0.036,V,0.036),Q.darkMetal);_.position.set(0,-0.01-V/2,0),_.castShadow=!0,G.add(_);let R=new A(0,-0.012,0.095),z=new A(0,-0.1,0),C=new A().subVectors(z,R),I=new y(new r(0.024,C.length(),0.024),Q.darkMetal);I.position.copy(R).add(z).multiplyScalar(0.5),I.quaternion.setFromUnitVectors(new A(0,1,0),C.clone().normalize()),I.castShadow=!0,G.add(I);let L=F+E*V,T=W+O*V,M=new y(new r(0.044,0.044,0.044),Q.darkMetal);M.position.set(N,L,T),K.add(M);let k=0.065,w=L-0.022,b=w-k,f=new y(new J8(0.0095,0.0095,k,12),Q.aluminum);f.position.set(N,w-k/2,T),f.castShadow=!0,K.add(f);let p=new y(new J8(0.013,0.013,0.012,12),Q.darkMetal);p.position.set(N,w-0.016,T),K.add(p);let h=T,l=b-0.14,a=new A(N,l,h),c=new A(-1.05,1.1,0.15),U0=new A().subVectors(c,a),X0=Math.hypot(U0.x,U0.z),O0=Math.atan2(U0.x,U0.z),D0=Math.atan2(-U0.y,X0),s=new x0;s.position.set(N,b,h),s.rotation.y=O0,K.add(s);let e=new y(new J8(0.019,0.022,0.072,14),Q.darkMetal);e.position.set(0,0.018,0),s.add(e);let L0=new y(new J8(0.005,0.005,0.045,8),Q.aluminum);L0.rotation.z=Math.PI/2,L0.position.set(0.024,0.022,0),s.add(L0);let G0=new y(new r(0.012,0.036,0.014),Q.darkMetal);G0.position.set(0.046,0.022,0),s.add(G0);let K0=new y(new r(0.31,0.026,0.034),Q.darkMetal);K0.position.set(0,-0.022,0),K0.castShadow=!0,s.add(K0);for(let Q0 of[-1,1]){let l0=new y(new r(0.024,0.145,0.034),Q.darkMetal);l0.position.set(Q0*0.145,-0.088,0),l0.castShadow=!0,s.add(l0);let I0=new y(new J8(0.024,0.024,0.02,14),Q.aluminum);if(I0.rotation.z=Math.PI/2,I0.position.set(Q0*0.164,-0.14,0),s.add(I0),Q0===1){let h0=new y(new r(0.014,0.068,0.018),Q.darkMetal);h0.position.set(0.18,-0.155,-0.018),h0.rotation.x=0.5,s.add(h0)}}let H0=new x0;H0.position.set(0,-0.14,0),H0.rotation.x=D0,s.add(H0);let g0=new y(new J8(0.11,0.118,0.28,18),Q.darkMetal);g0.rotation.x=Math.PI/2,g0.position.set(0,0,-0.02),g0.castShadow=!0,H0.add(g0);let f0=new y(new J8(0.125,0.125,0.04,18),Q.aluminum);f0.rotation.x=Math.PI/2,f0.position.set(0,0,0.11),H0.add(f0);let t=new y(new J8(0.082,0.102,0.055,16),Q.aluminum);t.rotation.x=Math.PI/2,t.position.set(0,0,-0.175),H0.add(t);let E0=new y(new H6(0.052,0.008,8,16,Math.PI),Q.darkMetal);E0.position.set(0,0.095,-0.11),E0.rotation.y=Math.PI/2,H0.add(E0);let S=i5(0.22,0.22,0.62,0.62,0.42),Y0=new y(S,[Q.softboxPlain,Q.softboxHood]);Y0.position.set(0,0,0.33),Y0.castShadow=!0,H0.add(Y0);let N0=new y(new R8(0.57,0.57),Q.softboxDiffuser);N0.position.set(0,0,0.525),H0.add(N0),$.diffuserMeshes.push(N0);let w0=U0.clone().normalize();$.wallSpotInfo={pos:a.clone().addScaledVector(w0,0.54),target:new A(-1.05,0.55,0.15)}}function pF(J,Q){let $=new x0;$.name="SuspendedPASpeakers",J.add($);let K=new q9;K.moveTo(-0.17,-0.13),K.lineTo(0.17,-0.175),K.lineTo(0.17,0.175),K.lineTo(-0.17,0.13),K.closePath();let U=0.56,Z=new p9(K,{depth:U,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Z.translate(0,0,-U/2);function q(){let N=new x0,W=B8.height-3.28,F=0.23,E=Math.max(0.05,W-0.23-0.015),O=new y(new J8(0.017,0.017,E,10),Q.darkMetal);O.position.set(0,0.23+E/2,0),N.add(O);let V=new y(new r(0.16,0.022,0.16),Q.darkMetal);V.position.set(0,W-0.014,0),N.add(V);let G=new y(new r(0.032,0.022,U+0.09),Q.darkMetal);G.position.set(0,0.23,0),N.add(G);for(let R of[-1,1]){let z=new y(new r(0.032,0.25,0.02),Q.darkMetal);z.position.set(0,0.10500000000000001,R*(U/2+0.038)),N.add(z);let C=new y(new J8(0.015,0.015,0.028,10),Q.darkMetal);C.rotation.x=Math.PI/2,C.position.set(0,0,R*(U/2+0.032)),N.add(C)}let H=new x0;H.rotation.z=-0.22,N.add(H);let D=new y(Z,Q.paCabinet);D.castShadow=!0,D.receiveShadow=!0,H.add(D);let _=new y(new r(0.014,0.325,U-0.025),Q.paGrille);return _.position.set(0.18,0,0),H.add(_),N}let Y=q();Y.position.set(-2.45,3.28,1.38),Y.rotation.y=-0.16,$.add(Y);let X=q();X.position.set(-2.45,3.28,-1.38),X.rotation.y=0.16,$.add(X)}function mF(J,Q){let $=new x0;$.name="CeilingLEDs",J.add($);let K=[],U=[{x:-3.95,z:0,len:1.15},{x:-1.45,z:0,len:1.05},{x:1.45,z:0,len:1.18},{x:3.75,z:0,len:1.18}];for(let Z of U){let q=new x0;q.position.set(Z.x,B8.height-0.032,Z.z);let Y=new y(new r(Z.len+0.08,0.028,0.09),Q.darkMetal);Y.position.y=0.014,q.add(Y);let X=new y(new r(Z.len,0.028,0.068),Q.ledTube);X.position.y=-0.008,q.add(X),K.push(X);for(let N of[-1,1]){let W=new y(new r(0.03,0.04,0.094),Q.aluminum);W.position.set(N*(Z.len/2+0.02),0.004,0),q.add(W)}$.add(q)}return{tubeMeshes:K,fixturePositions:U}}function uF(J,Q=0){let $=new x0,K=2.28,U=0.45,Z=0.42,q=0.032,Y=new y(new r(0.42,0.055,2.28),J.pewSeat);Y.position.set(0,0.45,0),Y.castShadow=!0,Y.receiveShadow=!0,$.add(Y);let X=new y(new r(0.39,0.016,2.25),J.pewSeat);X.position.set(0,0.481,0),$.add(X);let N=-0.17,W=new x0;W.position.set(0.245,0.72,0),W.rotation.z=N;let F=J.pewWood,E=new r(0.036,0.165,2.2399999999999998),O=new r(0.036,0.155,2.2399999999999998);for(let _ of[E,O]){let R=_.attributes.uv;for(let z=0;z<R.count;z++)R.setXY(z,R.getX(z)+Q*0.17,R.getY(z)+Q*0.23);R.needsUpdate=!0}let V=new y(E,F);V.position.set(0,0.095,0),V.castShadow=!0,V.receiveShadow=!0,W.add(V);let G=new y(O,F);G.position.set(0,-0.085,0),G.castShadow=!0,G.receiveShadow=!0,W.add(G);for(let _ of[-1.1219999999999999,1.1219999999999999]){let R=new y(new r(0.044,0.44,0.03),J.pewMetal);R.position.set(0.004,-0.02,_),R.castShadow=!0,W.add(R)}$.add(W);let H=[-1.0799999999999998,0,1.0799999999999998];for(let _ of H){let R=new y(new r(0.032,0.45,0.032),J.pewMetal);R.position.set(-0.16999999999999998,0.225,_),R.castShadow=!0,$.add(R);let z=new y(new r(0.032,0.47000000000000003,0.032),J.pewMetal);z.position.set(0.19,0.225,_),z.rotation.z=-0.08,z.castShadow=!0,$.add(z);let C=new y(new r(0.39999999999999997,0.032,0.032),J.pewMetal);C.position.set(0.01,0.41200000000000003,_),$.add(C);let I=new y(new r(0.39999999999999997,0.022,0.022),J.pewMetal);I.position.set(0.01,0.14,_),$.add(I)}let D=new y(new r(0.024,0.024,2.1599999999999997),J.pewMetal);return D.position.set(0.04,0.14,0),$.add(D),$}function dF(J,Q){let $=new x0;$.name="SeatingPews",J.add($);let K=5,U=0.5,Z=0.96,q=[1.58,-1.58],Y=0;for(let X=0;X<K;X++){let N=U+X*Z;for(let W=0;W<q.length;W++){let F=uF(Q,Y++);F.position.set(N,0.002,q[W]),$.add(F)}}}function lF(J,Q,$,K,U){let Z=new z7(14477024,1975840,0.42);Q.add(Z);let q=new FJ(16774374,1.35);q.position.set(9.5,11.5,10.5),q.castShadow=!0,q.shadow.mapSize.set(2048,2048),q.shadow.camera.near=2,q.shadow.camera.far=34,q.shadow.camera.left=-9.5,q.shadow.camera.right=9.5,q.shadow.camera.top=9.5,q.shadow.camera.bottom=-9.5,q.shadow.bias=-0.0004,q.shadow.normalBias=0.025,Q.add(q);let Y=new FJ(13359332,0.36);Y.position.set(-8,6.5,-9),Q.add(Y);let X=[],N=$.stageAimCenter||new A(-4.05,1,0);if($.lampPositions.forEach((O)=>{let V=new A6(16773596,44,16,Math.PI/3.1,0.65,1.45);V.position.copy(O),V.target.position.set(N.x,0.72,N.z),V.castShadow=!0,V.shadow.mapSize.set(1024,1024),V.shadow.bias=-0.0006,V.shadow.normalBias=0.02,V.userData.baseIntensity=44,Q.add(V),Q.add(V.target),X.push(V)}),$.wallSpotInfo){let O=new A6(16773596,38,16,Math.PI/3.1,0.65,1.45);O.position.copy($.wallSpotInfo.pos),O.target.position.copy($.wallSpotInfo.target),O.castShadow=!0,O.shadow.mapSize.set(1024,1024),O.shadow.bias=-0.0006,O.shadow.normalBias=0.02,O.userData.baseIntensity=38,Q.add(O),Q.add(O.target),X.push(O)}let W=[],F=[{x:-3.95,y:B8.height-0.22,z:0,intensity:9},{x:-1.45,y:B8.height-0.22,z:0,intensity:11.5},{x:1.45,y:B8.height-0.22,z:0,intensity:12.5},{x:3.75,y:B8.height-0.22,z:0,intensity:11.5}];for(let O of F){let V=new o6(16185596,O.intensity,13.5,1.6);V.position.set(O.x,O.y,O.z),V.userData.baseIntensity=O.intensity,Q.add(V),W.push(V)}let E=new o6(14477536,2.8,3.6,1.8);return E.position.set(U.crossPosition.x+0.35,U.crossPosition.y+0.15,U.crossPosition.z),Q.add(E),{hemiLight:Z,studioKey:q,studioRim:Y,softboxLights:X,ceilingLights:W,crossLight:E}}var o5={id:"hall-1",name:"Камерный зал",shortName:"Зал 1",subtitle:"Архитектурный разрез · масштаб 1:1",meta:"10.8×6.5×3.6 м · сцена, ферма, скамьи",badge:"01",iconType:"chamber",hasWindows:!1,hasLedScreen:!1,hasHdri:!1,hasDmxConsole:!1,fogDensity:0.022,cameraBounds:{xMin:-5,xMax:5,zMin:-2.9,zMax:2.9,yMin:0.65,yMaxAud:3.35,yMaxBs:3.35,prosceniumX:-5.4},controls:{minDistance:0.8,maxDistance:34},defaultPreset:"hero",cameraPresets:{hero:{label:"Камера 1",orbit:!0,pos:new A(12.2,2.55,11.9),target:new A(-0.2,1.32,-0.25),fov:33},section:{label:"Камера 2",orbit:!0,pos:new A(1.9,1.75,25.5),target:new A(1.9,1.75,0),fov:28},cam1:{label:"Камера 3",pos:new A(4.85,1.86,0),target:new A(-3.4,1.82,0),fov:38},cam2:{label:"Камера 4",pos:new A(2.45,1.98,-2.94),target:new A(-3.65,1.78,0.12),fov:45},cam3:{label:"Камера 5",pos:new A(2.8,1.88,2.55),target:new A(-4.1,1.65,0),fov:35},cam4:{label:"Камера 6",pos:new A(-0.65,3.02,0),target:new A(-4.3,1.45,0),fov:50}},animationShots:[{id:"crane_left",cameraKey:"cam3",label:"Кран слева",duration:7,type:"crane",fromPos:[2.4,1.3,2.55],toPos:[0.8,2.75,2.05],arcOffset:[0.25,0.25,0.2],fromTarget:[-3.6,1.55,-0.25],toTarget:[-4.05,1.55,0.1],fromFov:40,toFov:38},{id:"truss_front",cameraKey:"cam4",label:"Ферма",duration:4.5,type:"static",fromPos:[-0.65,3.02,0],toPos:[-0.65,3.02,0],fromTarget:[-4.3,1.45,0],toTarget:[-4.3,1.45,0],fromFov:50,toFov:50},{id:"dolly_rear",cameraKey:"cam1",label:"Тележка сзади",duration:7,type:"dolly",fromPos:[4.85,1.86,-1.75],toPos:[4.85,1.86,1.75],fromTarget:[-3.5,1.65,0.25],toTarget:[-3.5,1.65,-0.25],fromFov:40,toFov:40},{id:"crane_right",cameraKey:"cam2",label:"Кран справа (дальний)",duration:7.5,type:"crane",fromPos:[4.1,1.25,-2.75],toPos:[2.25,2.85,-1.75],arcOffset:[0.3,0.25,-0.25],fromTarget:[-3.6,1.5,0.25],toTarget:[-4.05,1.55,-0.15],fromFov:43,toFov:39}],build(J){let Q=jF(J),{root:$,lights:K,materials:U,wallNegX:Z,wallPosX:q,wallNegZ:Y,wallPosZ:X,roofGroup:N}=Q,W={halfL:B8.length/2,halfW:B8.width/2,wallThick:B8.wallThick,audHeight:B8.height,bsHeight:B8.height,prosceniumX:-999,centerY:B8.height*0.5},F={inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,enabled:!0};return{root:$,lights:K,materials:U,applyState({stageDimmer:E=0,houseDimmer:O=0}){let V=Math.max(0,Math.min(1,E)),G=Math.max(0,Math.min(1,O)),H=V>0.002,D=G>0.002,_=0.98+G*0.14,R=0.32+G*0.16,z=0.44+G*0.24,C=1.05+G*0.45+(1-G)*0.15*V,I=0.38+G*0.14,L=1.45-G*0.42,T=1.32-V*0.24,M=1.65-G*0.55;return K.hemiLight.intensity=z,K.studioKey.intensity=C,K.studioRim.intensity=I,K.softboxLights.forEach((k)=>{let w=k.userData.baseIntensity||44;k.visible=H,k.intensity=H?w*L*V:0}),U.softboxDiffuser.emissiveIntensity=H?2.2*L*V:0.02,K.ceilingLights.forEach((k)=>{k.visible=D,k.intensity=D?k.userData.baseIntensity*T*G:0}),U.ledTube.emissiveIntensity=D?3.4*Math.max(0.45,T)*G:0.04,K.crossLight.visible=H,K.crossLight.intensity=H?2.8*M*V:0,U.crossGlow.emissiveIntensity=H?0.9*M*V:0,{exposure:_,envIntensity:R}},updateVisibility(E){let O=T$(E,W,!0),V=O.negZ!==Y.visible||O.posZ!==X.visible||O.posX!==q.visible||O.negX!==Z.visible||O.roof!==N.visible;return Z.visible=O.negX,q.visible=O.posX,Y.visible=O.negZ,X.visible=O.posZ,N.visible=O.roof,F={inside:O.inside,posX:O.posX,negX:O.negX,posZ:O.posZ,negZ:O.negZ,roof:O.roof,enabled:!0},V},getCutawayState(){return{...F}},dispose(){w$($)}}}};var t9={length:19.2,width:9,backstageEndX:-3.4,prosceniumFrontX:-2.85,stageApronEndX:-0.85,auditoriumHeight:5.2,backstageHeight:6.7,stageHeight:1.05,wallThick:0.36,plinthHeight:0.32,plinthOverhang:0.32};function B7(J,Q,$,K){let U=K/2,Z=new q7;return Z.moveTo(J-U,Q),Z.lineTo(J-U,$),Z.lineTo(J+U,$),Z.lineTo(J+U,Q),Z.closePath(),Z}function OJ(J,Q,$,K,U){let Z=J.attributes.position,q=J.attributes.uv;for(let Y=0;Y<Z.count;Y++)q.setXY(Y,(Z.getX(Y)-Q)/$,(Z.getY(Y)-K)/U);q.needsUpdate=!0}function a5(J,Q,$,K,U=28,Z=!1){let q=K-$,Y=(Q*Q+q*q)/(2*q),X=K-Y;for(let N=0;N<=U;N++){let W=Z?1-N/U:N/U,F=-Q+W*(2*Q),E=X+Math.sqrt(Math.max(0,Y*Y-F*F));J.lineTo(F,E)}}function cF(){let J=new x0;J.name="AuditoriumHallDiorama";let Q=S$(),$=b5(),K=x5(),U=h5(),Z=y5(),q=v5(),Y=f5(),X=p5(),N=g5(),W=m5(),F=u5(),E=d5(),O=l5(),V=c5(),G=n5(),H={birch:new d0({map:Q.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new d0({map:Q.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new d0({color:1447961,roughness:0.88,metalness:0.05}),interiorWhite:new d0({color:16053489,roughness:0.92,metalness:0,envMapIntensity:0.14,shadowSide:O9}),auditoriumCarpet:new d0({map:$.map,bumpMap:$.bumpMap,bumpScale:0.012,color:15921130,roughness:0.94,metalness:0}),stageWalnut:new d0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.006,color:16777215,roughness:0.58,metalness:0.04}),stageFasciaWood:new d0({map:U,color:15919326,roughness:0.54,metalness:0.03}),stageEdgeTrim:new d0({color:4533016,roughness:0.42,metalness:0.06}),windowFrame:new d0({color:5979944,roughness:0.72,metalness:0.04}),creamDoor:new d0({map:Q.map,color:10912608,roughness:0.64,metalness:0.03}),doorRail:new d0({color:8019007,roughness:0.58,metalness:0.03}),doorFrameDark:new d0({color:2106408,roughness:0.36,metalness:0.68}),windowGlass:new d0({color:15135482,roughness:0.05,metalness:0.14,transparent:!0,opacity:0.2,depthWrite:!1,envMapIntensity:1.6,side:O9}),techDoor:new d0({color:15132386,roughness:0.66,metalness:0.04}),techDoorFrame:new d0({color:13619146,roughness:0.62,metalness:0.08}),foyerPortalMask:new g9({colorWrite:!1,depthWrite:!1,depthTest:!0,side:l6,stencilWrite:!0,stencilRef:1,stencilFunc:aK,stencilFail:H9,stencilZFail:H9,stencilZPass:oK}),foyerFloor:new g9({map:V,color:16777215,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:TJ,stencilFuncMask:255,stencilFail:H9,stencilZFail:H9,stencilZPass:H9}),foyerWall:new g9({map:O,color:16777215,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:TJ,stencilFuncMask:255,stencilFail:H9,stencilZFail:H9,stencilZPass:H9}),foyerCeil:new g9({map:G,color:16777215,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:TJ,stencilFuncMask:255,stencilFail:H9,stencilZFail:H9,stencilZPass:H9}),foyerTrim:new g9({color:9604484,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:TJ,stencilFuncMask:255,stencilFail:H9,stencilZFail:H9,stencilZPass:H9}),foyerLightPanel:new g9({color:16775662,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:TJ,stencilFuncMask:255,stencilFail:H9,stencilZFail:H9,stencilZPass:H9}),blindCassette:new d0({color:15395558,roughness:0.45,metalness:0.18}),blindFabric:new d0({map:N,color:16777215,roughness:0.92,metalness:0,side:O9}),darkMetal:new d0({color:1777185,roughness:0.46,metalness:0.72}),darkMetalDouble:new d0({color:1777185,roughness:0.46,metalness:0.72,side:O9}),aluminum:new d0({color:13685976,roughness:0.28,metalness:0.88}),freeColorBadge:new d0({map:q,color:16777215,roughness:0.45,metalness:0.05}),ledScreenOffMat:new d0({map:Y,color:1448222,emissive:0,emissiveIntensity:0,roughness:0.84,metalness:0.06}),ledScreenStandbyMat:new d0({map:X,emissiveMap:X,color:16777215,emissive:16777215,emissiveIntensity:0.85,roughness:0.7,metalness:0.02}),ledScreenHoleMat:new g9({color:0,opacity:0,transparent:!1,blending:_6,fog:!1,toneMapped:!1,side:l6}),downlightTrim:new d0({color:15790316,roughness:0.42,metalness:0.12}),houseAudLens:new d0({color:5593180,emissive:0,emissiveIntensity:0,roughness:0.22}),houseStageLens:new d0({color:5593180,emissive:0,emissiveIntensity:0,roughness:0.22}),groundGrass:new d0({map:W.map,bumpMap:W.bumpMap,bumpScale:0.03,color:16777215,roughness:0.96,metalness:0}),groundHorizon:new d0({map:W.map,alphaMap:E,color:16777215,roughness:0.98,metalness:0,transparent:!0,depthWrite:!1}),courtyardPaving:new d0({map:F.map,bumpMap:F.bumpMap,bumpScale:0.014,color:16777215,roughness:0.88,metalness:0.02}),concreteCurb:new d0({color:9473156,roughness:0.86,metalness:0.02})},D=Array.from({length:4},()=>new d0({color:16774365,emissive:16765580,emissiveIntensity:2.6,roughness:0.16,metalness:0.08})),_=Array.from({length:6},()=>new d0({map:Z,emissiveMap:Z,color:16777215,emissive:16776696,emissiveIntensity:1.5,roughness:0.24,metalness:0.22}));nF(J,H);let{wallNegX:R,wallPosX:z,wallNegZ:C,wallPosZ:I,roofGroup:L,ceilingAttachments:T,rightDynamicWindows:M,leftDynamicWindows:k,foyerPortalGroup:w,foyerInteriorGroup:b,blinds:f}=sF(J,H);iF(J,H);let p=oF(T,H),h=tF(T,H,D,_),l=eF(J,H,h);d9(R,[]),d9(z,[w,b]),d9(C,[M]),d9(I,[k]),d9(L,[]),d9(J,[R,z,C,I,L,l.displayMesh]);let a=UO(J,p,h,l);return{root:J,lights:a,materials:H,par64LensMats:D,freeColorFaceMats:_,wallNegX:R,wallPosX:z,wallNegZ:C,wallPosZ:I,roofGroup:L,blinds:f,ledMeta:l}}function nF(J,Q){let $=new x0;$.name="Hall2Ground",J.add($);let K=-0.42,U=new y(new i6(78,72),Q.groundGrass);U.rotation.x=-Math.PI/2,U.position.y=K,U.receiveShadow=!0,$.add(U);let Z=new y(new qQ(77.5,148,72),Q.groundHorizon);Z.rotation.x=-Math.PI/2,Z.position.y=K-0.005,$.add(Z);let q=25.4,Y=18.8,X=0.9,N=-1.6,W=0.03,F=new y(new r(q,W,Y),Q.courtyardPaving);F.position.set(X,K+W/2,N),F.receiveShadow=!0,$.add(F);let E=0.14,O=0.048;for(let R of[-1,1]){let z=new y(new r(q+E*2,O,E),Q.concreteCurb);z.position.set(X,K+O/2,N+R*(Y/2+E/2)),z.receiveShadow=!0,$.add(z);let C=new y(new r(E,O,Y),Q.concreteCurb);C.position.set(X+R*(q/2+E/2),K+O/2,N),C.receiveShadow=!0,$.add(C)}let V=1.85,G=2.8,H=(R,z,C)=>{let I=Math.abs(z-R),L=C-(K+W),T=new y(new r(G,L,I),Q.concreteCurb);T.position.set(V,K+W+L/2,(R+z)/2),T.castShadow=!0,T.receiveShadow=!0,$.add(T)};H(-4.86,-5.6,-0.02),H(-5.6,-5.95,-0.15),H(-5.95,-6.3,-0.28);let D=-0.1-(K+W),_=new y(new r(1.4,D,0.89),Q.concreteCurb);_.position.set(1.85,K+W+D/2,5.305),_.castShadow=!0,_.receiveShadow=!0,$.add(_)}function sF(J,Q){let{length:$,width:K,backstageEndX:U,prosceniumFrontX:Z,auditoriumHeight:q,backstageHeight:Y,stageHeight:X,wallThick:N,plinthHeight:W,plinthOverhang:F}=t9,E=$/2,O=K/2,V=new x0;V.name="Hall2Shell",J.add(V);let G=new y(new r($+2*(N+F),W,K+2*(N+F)),Q.birch);G.position.set(0,-W/2-0.1,0),G.castShadow=!0,G.receiveShadow=!0,V.add(G);let H=new y(new r($+2*N,0.12,K+2*N),Q.birchDarker);H.position.set(0,-0.06,0),H.castShadow=!0,H.receiveShadow=!0,V.add(H);let D=E-Z,_=new y(new R8(D,K),Q.auditoriumCarpet);_.rotation.x=-Math.PI/2,_.position.set((Z+E)/2,0.003,0),_.receiveShadow=!0,V.add(_);function R(m0=0.94,U8=2.1){let V8=new x0,q6=0.05,X9=0.085,K9=new y(new r(m0+0.05,0.05,0.085),Q.techDoorFrame);K9.position.set(0,U8-0.025,0),K9.castShadow=!0,V8.add(K9);for(let t6 of[-1,1]){let v9=new y(new r(0.05,U8,0.085),Q.techDoorFrame);v9.position.set(t6*(m0/2-0.025),U8/2,0),v9.castShadow=!0,V8.add(v9)}let e9=m0-0.1,A9=U8-0.05-0.01,U9=new y(new r(e9,A9,0.048),Q.techDoor);U9.position.set(0,A9/2,0.004),U9.castShadow=!0,U9.receiveShadow=!0,V8.add(U9);let Z9=new y(new r(e9-0.04,0.18,0.008),Q.aluminum);Z9.position.set(0,0.095,0.03),V8.add(Z9);let s8=-e9/2+0.11,d8=1.02,e8=new y(new r(0.036,0.16,0.012),Q.aluminum);e8.position.set(s8,d8,0.033),V8.add(e8);let n9=new y(new r(0.11,0.018,0.02),Q.aluminum);n9.position.set(s8+0.045,d8+0.022,0.055),V8.add(n9);let B9=new y(new J8(0.009,0.009,0.032,8),Q.aluminum);return B9.rotation.x=Math.PI/2,B9.position.set(s8,d8+0.022,0.042),V8.add(B9),V8}function z(m0,U8,V8,{handleLen:q6=0.85,handleY:X9=1.25}={}){let K9=new x0,e9=0.055,A9=0.09,U9=new y(new r(m0,0.055,0.09),Q.doorFrameDark);U9.position.set(0,U8-0.0275,0),U9.castShadow=!0,K9.add(U9);for(let s9 of[-1,1]){let R6=new y(new r(0.055,U8,0.09),Q.doorFrameDark);R6.position.set(s9*(m0/2-0.0275),U8/2,0),R6.castShadow=!0,K9.add(R6)}let Z9=(m0-0.11-0.012)/2,s8=U8-0.055,d8=0.052,e8=0.042,n9=0.075,B9=0.14,t6=0.036,v9=new y(new r(0.012,s8,0.028),Q.doorFrameDark);v9.position.set(0,s8/2,0.005),K9.add(v9);for(let s9 of[-1,1]){let R6=s9*(Z9/2+0.004),h8=new x0;h8.position.set(R6,0,0.005),K9.add(h8);let M6=new y(new r(d8,s8,0.052),Q.doorFrameDark);M6.position.set(s9*(Z9/2-d8/2),s8/2,0),M6.castShadow=!0,h8.add(M6);let l8=new y(new r(e8,s8,0.052),Q.doorFrameDark);l8.position.set(-s9*(Z9/2-e8/2),s8/2,0),l8.castShadow=!0,h8.add(l8);let e6=new y(new r(Z9,n9,0.052),Q.doorFrameDark);e6.position.set(0,s8-n9/2,0),h8.add(e6);let JJ=new y(new r(Z9,B9,0.052),Q.doorFrameDark);JJ.position.set(0,B9/2,0),h8.add(JJ);let GJ=new y(new r(Z9-0.04,t6,0.046),Q.doorFrameDark);GJ.position.set(0,V8,0),h8.add(GJ);let Y6=Z9-d8-e8+0.01,VJ=s8-n9-B9+0.01,QJ=B9+(s8-n9-B9)/2,J6=new y(new R8(Y6,VJ),Q.windowGlass);J6.position.set(s9*(e8-d8)/2,QJ,0.004),h8.add(J6);let N6=-s9*(Z9/2-0.085),Q6=q6*0.36;for(let $J of[-1,1]){let OQ=new y(new J8(0.014,0.014,q6,12),Q.aluminum);OQ.position.set(N6,X9,$J*0.055),h8.add(OQ);for(let z6 of[X9-Q6,X9+Q6]){let RJ=new y(new J8(0.009,0.009,0.052,8),Q.aluminum);RJ.rotation.x=Math.PI/2,RJ.position.set(N6,z6,$J*0.032),h8.add(RJ)}}}return K9}let C=[-8.25,-6.5,-4.75],I=[-1.05,4.5,6.25,8],L=[...C,...I],T=0.98,M=2.05,k=4.2,w=[];function b(m0,U8,V8,q6,X9){let K9=k-M,e9=(M+k)/2,A9=N-0.02,U9=q6+X9*(A9/2),Z9=new y(new r(T+0.02,0.04,A9),Q.interiorWhite);Z9.position.set(V8,M+0.015,U9),Z9.receiveShadow=!0,m0.add(Z9);let s8=new y(new r(T+0.02,0.04,A9),Q.interiorWhite);s8.position.set(V8,k-0.015,U9),m0.add(s8);for(let N6 of[-1,1]){let Q6=new y(new r(0.04,K9,A9),Q.interiorWhite);Q6.position.set(V8+N6*(T/2-0.015),e9,U9),Q6.receiveShadow=!0,m0.add(Q6)}let d8=q6+X9*(N-0.1),e8=0.055,n9=new y(new r(T,e8,0.07),Q.windowFrame);n9.position.set(V8,k-e8/2,d8),m0.add(n9);let B9=new y(new r(T,e8,0.07),Q.windowFrame);B9.position.set(V8,M+e8/2,d8),m0.add(B9);for(let N6 of[-1,1]){let Q6=new y(new r(e8,K9,0.07),Q.windowFrame);Q6.position.set(V8+N6*(T/2-e8/2),e9,d8),m0.add(Q6)}let t6=3.55,v9=new y(new r(T-0.08,0.05,0.06),Q.windowFrame);v9.position.set(V8,t6,d8),m0.add(v9);let s9=t6-M,R6=new y(new r(0.045,s9,0.055),Q.windowFrame);R6.position.set(V8,M+s9/2,d8),m0.add(R6);let h8=new y(new r(T-0.08,0.032,0.045),Q.windowFrame);h8.position.set(V8,2.8,d8),m0.add(h8);let M6=new y(new R8(T-0.02,K9-0.02),Q.windowGlass);if(M6.position.set(V8,e9,q6+X9*(N-0.095)),X9>0)M6.rotation.y=Math.PI;m0.add(M6);let l8=q6+X9*0.135,e6=new y(new r(T-0.04,0.075,0.072),Q.blindCassette);e6.position.set(V8,k-0.055,l8),m0.add(e6);let JJ=K9-0.115,GJ=M+0.03+JJ/2,Y6=new y(new R8(T-0.055,JJ),Q.blindFabric);Y6.position.set(V8,GJ,l8-X9*0.008),Y6.castShadow=!0,Y6.receiveShadow=!0,Y6.visible=!1,U8.add(Y6);let VJ=k-0.105,QJ=M+0.042,J6=new y(new r(T-0.05,0.024,0.022),Q.aluminum);J6.position.set(V8,VJ,l8-X9*0.012),U8.add(J6),w.push({fabricMesh:Y6,bottomBar:J6,openBarY:VJ,closedBarY:QJ})}let f=new x0;f.name="Hall2WallNegX",V.add(f);let p=new y(new r(N-0.08,Y,K),Q.exteriorShell);p.position.set(-E-0.08-(N-0.08)/2,Y/2,0),p.castShadow=!0,p.receiveShadow=!0,f.add(p);let h=0.94,l=2.1,a=new q9;a.moveTo(-O,X),a.lineTo(-h/2,X),a.lineTo(-h/2,X+l),a.lineTo(h/2,X+l),a.lineTo(h/2,X),a.lineTo(O,X),a.lineTo(O,Y),a.lineTo(-O,Y),a.closePath();let c=new m9(a);OJ(c,-O,K,X,Y-X),c.rotateY(Math.PI/2);let U0=new y(c,Q.interiorWhite);U0.position.set(-E+0.006,0,0),U0.receiveShadow=!0,f.add(U0);for(let m0 of[-1,1]){let U8=new y(new r(0.09,l,0.03),Q.interiorWhite);U8.position.set(-E-0.038,X+l/2,m0*(h/2)),U8.receiveShadow=!0,f.add(U8)}let X0=new y(new r(0.09,0.03,h+0.03),Q.interiorWhite);X0.position.set(-E-0.038,X+l,0),f.add(X0);let O0=R(h,l);O0.rotation.y=Math.PI/2,O0.position.set(-E-0.04,X,0),f.add(O0);let D0=new x0;D0.name="Hall2WallNegZ",V.add(D0);let s=0.8,e=2.9,L0=e-s,G0=(s+e)/2,K0=2.95,H0=new q9;H0.moveTo(-E-N,0),H0.lineTo(s,0),H0.lineTo(s,K0),H0.lineTo(e,K0),H0.lineTo(e,0),H0.lineTo(E+N,0),H0.lineTo(E+N,q),H0.lineTo(Z,q),H0.lineTo(Z,Y),H0.lineTo(-E-N,Y),H0.closePath();for(let m0 of L)H0.holes.push(B7(m0,M,k,T));let g0=new p9(H0,{depth:N,bevelEnabled:!1}),f0=new y(g0,Q.exteriorShell);f0.position.set(0,0,-O-N),f0.castShadow=!0,f0.receiveShadow=!0,D0.add(f0);let t=new q9;t.moveTo(-E,X),t.lineTo(U,X),t.lineTo(U,Y),t.lineTo(-E,Y),t.closePath();for(let m0 of C)t.holes.push(B7(m0,M,k,T));let E0=new m9(t);OJ(E0,-E,U- -E,X,Y-X);let S=new y(E0,Q.interiorWhite);S.position.set(0,0,-O+0.006),S.receiveShadow=!0,D0.add(S);let Y0=new q9;Y0.moveTo(Z,0),Y0.lineTo(s,0),Y0.lineTo(s,K0),Y0.lineTo(e,K0),Y0.lineTo(e,0),Y0.lineTo(E,0),Y0.lineTo(E,q),Y0.lineTo(Z,q),Y0.closePath();for(let m0 of I)Y0.holes.push(B7(m0,M,k,T));let N0=new m9(Y0);OJ(N0,Z,D,0,q);let w0=new y(N0,Q.interiorWhite);w0.position.set(0,0,-O+0.006),w0.receiveShadow=!0,D0.add(w0);let Q0=new x0;Q0.name="Hall2RightDynamicWindows",D0.add(Q0);for(let m0 of L)b(D0,Q0,m0,-O,-1);let l0=N-0.02;for(let m0 of[s+0.015,e-0.015]){let U8=new y(new r(0.03,K0,l0),Q.interiorWhite);U8.position.set(m0,K0/2,-O-l0/2),U8.receiveShadow=!0,D0.add(U8)}let I0=new y(new r(L0,0.03,l0),Q.interiorWhite);I0.position.set(G0,K0-0.015,-O-l0/2),D0.add(I0);let h0=z(L0,K0,2.32,{handleLen:0.85,handleY:1.25});h0.position.set(G0,0,-O-0.22),D0.add(h0);let v=-O-0.095,B=new y(new r(L0-0.04,0.08,0.075),Q.blindCassette);B.position.set(G0,K0-0.055,v),D0.add(B);let n=K0-0.11,Z0=new y(new R8(L0-0.05,n),Q.blindFabric);Z0.position.set(G0,0.03+n/2,v+0.008),Z0.castShadow=!0,Z0.receiveShadow=!0,Z0.visible=!1,Q0.add(Z0);let W0=K0-0.1,J0=0.042,s0=new y(new r(L0-0.045,0.026,0.024),Q.aluminum);s0.position.set(G0,W0,v+0.012),Q0.add(s0),w.push({fabricMesh:Z0,bottomBar:s0,openBarY:W0,closedBarY:J0});let P0=Z-U,C0=2.95,a0=4.02,_0=4.58,B0=new q9;B0.moveTo(-O,X),B0.lineTo(-C0,X),B0.lineTo(-C0,a0),a5(B0,C0,a0,_0,28,!1),B0.lineTo(C0,X),B0.lineTo(O,X),B0.lineTo(O,Y),B0.lineTo(-O,Y),B0.closePath();let $8=new p9(B0,{depth:P0,bevelEnabled:!1});$8.rotateY(Math.PI/2);let r0=$8.attributes.position,p0=$8.attributes.uv;for(let m0=0;m0<r0.count;m0++)p0.setXY(m0,(r0.getZ(m0)+O)/K,(r0.getY(m0)-X)/(Y-X));p0.needsUpdate=!0;let t0=new y($8,Q.interiorWhite);t0.position.set(U,0,0),t0.castShadow=!0,t0.receiveShadow=!0,V.add(t0);let e0=new q9;e0.moveTo(-O,X),e0.lineTo(-C0,X),e0.lineTo(-C0,a0),a5(e0,C0,a0,_0,28,!1),e0.lineTo(C0,X),e0.lineTo(O,X),e0.lineTo(O,q),e0.lineTo(-O,q),e0.closePath();let k8=new m9(e0);OJ(k8,-O,K,X,q-X),k8.rotateY(Math.PI/2);let u=new y(k8,Q.interiorWhite);u.position.set(Z+0.006,0,0),u.receiveShadow=!0,V.add(u);let V0=new m9(B0);OJ(V0,-O,K,X,Y-X),V0.rotateY(-Math.PI/2);let q0=new y(V0,Q.interiorWhite);q0.position.set(U-0.006,0,0),q0.receiveShadow=!0,V.add(q0);let $0=new x0;$0.name="Hall2RoofCutaway",V.add($0);let S0=new x0;S0.name="Hall2CeilingAttachments",$0.add(S0);let T0=Z+0.048-(-E-N),Q8=new y(new r(T0,N,K+2*N),Q.exteriorShell);Q8.position.set((-E-N+Z+0.048)/2,Y+N/2,0),Q8.castShadow=!0,Q8.receiveShadow=!0,$0.add(Q8);let C8=U- -E,v8=new y(new R8(C8,K),Q.interiorWhite);v8.rotation.x=Math.PI/2,v8.position.set((-E+U)/2,Y-0.005,0),v8.receiveShadow=!0,$0.add(v8);let H8=E+N-Z,Y9=new y(new r(H8,N,K+2*N),Q.exteriorShell);Y9.position.set((Z+E+N)/2,q+N/2,0),Y9.castShadow=!0,Y9.receiveShadow=!0,$0.add(Y9);let R9=new y(new R8(D,K),Q.interiorWhite);R9.rotation.x=Math.PI/2,R9.position.set((Z+E)/2,q-0.005,0),R9.receiveShadow=!0,$0.add(R9);let G6=new y(new r(0.044,Y-(q+N),K+2*N),Q.exteriorShell);G6.position.set(Z+0.026,(q+N+Y)/2,0),G6.castShadow=!0,G6.receiveShadow=!0,$0.add(G6);let o8=new x0;o8.name="Hall2WallPosZ",V.add(o8);let P9=1.38,j9=2.32,V6=(P9+j9)/2,M9=2.1,A0=new q9;A0.moveTo(-E-N,0),A0.lineTo(P9,0),A0.lineTo(P9,M9),A0.lineTo(j9,M9),A0.lineTo(j9,0),A0.lineTo(E+N,0),A0.lineTo(E+N,q),A0.lineTo(Z,q),A0.lineTo(Z,Y),A0.lineTo(-E-N,Y),A0.closePath();for(let m0 of L)A0.holes.push(B7(m0,M,k,T));let u8=new p9(A0,{depth:N,bevelEnabled:!1}),y9=new y(u8,Q.exteriorShell);y9.position.set(0,0,O),y9.castShadow=!0,y9.receiveShadow=!0,o8.add(y9);let _8=new q9;_8.moveTo(-U,X),_8.lineTo(E,X),_8.lineTo(E,Y),_8.lineTo(-U,Y),_8.closePath();for(let m0 of C)_8.holes.push(B7(-m0,M,k,T));let N9=new m9(_8);OJ(N9,-U,E- -U,X,Y-X),N9.rotateY(Math.PI);let c8=new y(N9,Q.interiorWhite);c8.position.set(0,0,O-0.008),c8.castShadow=!0,c8.receiveShadow=!0,o8.add(c8);let R0=new q9;R0.moveTo(-E,0),R0.lineTo(-j9,0),R0.lineTo(-j9,M9),R0.lineTo(-P9,M9),R0.lineTo(-P9,0),R0.lineTo(-Z,0),R0.lineTo(-Z,q),R0.lineTo(-E,q),R0.closePath();for(let m0 of I)R0.holes.push(B7(-m0,M,k,T));let F9=new m9(R0);OJ(F9,-E,D,0,q),F9.rotateY(Math.PI);let $9=new y(F9,Q.interiorWhite);$9.position.set(0,0,O-0.008),$9.castShadow=!0,$9.receiveShadow=!0,o8.add($9);let L9=new x0;L9.name="Hall2LeftDynamicWindows",o8.add(L9);for(let m0 of L)b(o8,L9,m0,O-0.008,1);for(let m0 of[P9,j9]){let U8=new y(new r(0.04,M9,0.2),Q.interiorWhite);U8.position.set(m0,M9/2,O+0.08),U8.castShadow=!0,o8.add(U8)}let P=new y(new r(j9-P9+0.04,0.04,0.2),Q.interiorWhite);P.position.set(V6,M9,O+0.08),P.castShadow=!0,o8.add(P);let d=new y(new r(j9-P9+0.08,M9+0.06,0.05),Q.darkMetal);d.position.set(V6,M9/2,O+N-0.04),d.castShadow=!0,o8.add(d);let o=R(j9-P9,M9);o.rotation.y=Math.PI,o.position.set(V6,0,O+0.08),o8.add(o);let i=new x0;i.name="Hall2WallPosX",V.add(i);let g=-0.8,F0=0.8,z0=(g+F0)/2,y0=F0-g,j0=2.25,b0=new q9;b0.moveTo(-O,0),b0.lineTo(g,0),b0.lineTo(g,j0),b0.lineTo(F0,j0),b0.lineTo(F0,0),b0.lineTo(O,0),b0.lineTo(O,q),b0.lineTo(-O,q),b0.closePath();let o0=new p9(b0,{depth:N,bevelEnabled:!1});o0.rotateY(-Math.PI/2);let c0=new y(o0,Q.exteriorShell);c0.position.set(E+N,0,0),c0.castShadow=!0,c0.receiveShadow=!0,i.add(c0);let Z8=new m9(b0);OJ(Z8,-O,K,0,q),Z8.rotateY(-Math.PI/2);let F8=new y(Z8,Q.interiorWhite);F8.position.set(E-0.008,0,0),F8.castShadow=!0,F8.receiveShadow=!0,i.add(F8);for(let m0 of[g,F0]){let U8=new y(new r(N+0.02,j0,0.04),Q.interiorWhite);U8.position.set(E+N/2,j0/2,m0),U8.castShadow=!0,i.add(U8)}let b8=new y(new r(N+0.02,0.04,y0+0.04),Q.interiorWhite);b8.position.set(E+N/2,j0,z0),b8.castShadow=!0,i.add(b8);let G8=z(y0,j0,1.82,{handleLen:0.65,handleY:1.05});G8.rotation.y=-Math.PI/2,G8.position.set(E+0.14,0,z0),i.add(G8);let K8=new y(new r(N,0.012,y0),Q.doorFrameDark);K8.position.set(E+N/2,0.006,z0),K8.receiveShadow=!0,i.add(K8);let u0=new x0;u0.name="Hall2FoyerPortal",u0.rotation.y=-Math.PI/2,u0.position.set(E+0.14,0,z0),i.add(u0);{let U8=(y0-0.11-0.012)/2,V8=j0-0.055,q6=0.052,X9=0.042,K9=0.075,e9=0.14,A9=U8-0.052-0.042+0.01,U9=V8-0.075-0.14+0.01,Z9=0.14+(V8-0.075-0.14)/2;for(let s8 of[-1,1]){let d8=s8*(U8/2+0.004)+s8*-0.009999999999999995/2,e8=new y(new R8(A9,U9),Q.foyerPortalMask);e8.position.set(d8,Z9,0.005),e8.renderOrder=1,e8.castShadow=!1,e8.receiveShadow=!1,u0.add(e8)}}let x8=new x0;x8.name="Hall2FoyerPortalInterior",i.add(x8);let Y8=2.45,P8=3.2,z9=3.2,X8=E+0.15,i0=X8+Y8,W8=X8+Y8/2,f8=(m0)=>{return m0.renderOrder=2,m0.castShadow=!1,m0.receiveShadow=!1,x8.add(m0),m0},a8=new y(new R8(Y8,P8),Q.foyerFloor);a8.rotation.x=-Math.PI/2,a8.position.set(W8,0.005,z0),f8(a8);let r8=new y(new R8(Y8,P8),Q.foyerCeil);r8.rotation.x=Math.PI/2,r8.position.set(W8,z9,z0),f8(r8);let t8=new y(new R8(P8,z9),Q.foyerWall);t8.rotation.y=-Math.PI/2,t8.position.set(i0,z9/2,z0),f8(t8);for(let m0 of[-1,1]){let U8=new y(new R8(Y8,z9),Q.foyerWall);U8.rotation.y=m0<0?0:Math.PI,U8.position.set(W8,z9/2,z0+m0*(P8/2)),f8(U8)}let r6=1.1,c9=0.45,A7=new y(new r(c9+0.08,0.018,r6+0.08),Q.foyerTrim);A7.position.set(W8+0.1,z9-0.01,z0),f8(A7);let x9=new y(new R8(c9,r6),Q.foyerLightPanel);x9.rotation.x=Math.PI/2,x9.position.set(W8+0.1,z9-0.02,z0),f8(x9);let j6=0.09,y6=new y(new r(0.02,j6,P8),Q.foyerTrim);y6.position.set(i0-0.01,j6/2+0.005,z0),f8(y6);for(let m0 of[-1,1]){let U8=new y(new r(Y8,j6,0.02),Q.foyerTrim);U8.position.set(W8,j6/2+0.005,z0+m0*(P8/2-0.01)),f8(U8)}let uJ=1.12,T7=2.24,n8=i0-0.016,DJ=new y(new r(0.026,0.055,uJ+0.11),Q.foyerTrim);DJ.position.set(n8,T7,z0),f8(DJ);for(let m0 of[-1,1]){let U8=new y(new r(0.026,T7,0.055),Q.foyerTrim);U8.position.set(n8,T7/2,z0+m0*(uJ/2+0.0275)),f8(U8)}return{wallNegX:f,wallPosX:i,wallNegZ:D0,wallPosZ:o8,roofGroup:$0,ceilingAttachments:S0,rightDynamicWindows:Q0,leftDynamicWindows:L9,foyerPortalGroup:u0,foyerInteriorGroup:x8,blinds:w}}function iF(J,Q){let{length:$,width:K,prosceniumFrontX:U,stageApronEndX:Z,stageHeight:q,wallThick:Y}=t9,X=$/2,N=K/2,W=new x0;W.name="Hall2Stage",J.add(W);let F=U- -X,E=new y(new r(F,q,K),Q.exteriorShell);E.position.set((-X+U)/2,q/2,0),E.castShadow=!0,E.receiveShadow=!0,W.add(E);let O=new y(new R8(F,K),Q.stageWalnut);O.rotation.x=-Math.PI/2,O.position.set((-X+U)/2,q+0.003,0),O.receiveShadow=!0,W.add(O);function V(w,b,f,p,h){let l=new R8(w,b);l.rotateX(-Math.PI/2);let a=l.attributes.position,c=l.attributes.uv;for(let X0=0;X0<a.count;X0++){let O0=f+a.getX(X0),D0=p+a.getZ(X0);c.setXY(X0,(O0+X)/F,(D0+N)/K)}c.needsUpdate=!0;let U0=new y(l,Q.stageWalnut);return U0.position.set(f,h+0.003,p),U0.receiveShadow=!0,U0}let G=Z-U,H=6.04,D=(U+Z)/2,_=new y(new r(G,q,H),Q.stageFasciaWood);_.position.set(D,q/2,0),_.castShadow=!0,_.receiveShadow=!0,W.add(_),W.add(V(G,H,D,0,q));let R=new y(new r(0.055,0.042,H+0.05),Q.stageEdgeTrim);R.position.set(Z+0.014,q-0.016,0),R.castShadow=!0,R.receiveShadow=!0,W.add(R);for(let w of[-1,1]){let b=new y(new r(G+0.02,0.042,0.042),Q.stageEdgeTrim);b.position.set(D,q-0.016,w*(H/2+0.008)),b.castShadow=!0,b.receiveShadow=!0,W.add(b)}let z=new y(new r(0.028,0.095,H+0.02),Q.stageEdgeTrim);z.position.set(Z+0.014,0.0475,0),z.receiveShadow=!0,W.add(z);let C=new y(new r(0.02,0.065,H),Q.stageEdgeTrim);C.position.set(Z+0.01,q-0.072,0),C.receiveShadow=!0,W.add(C);let I=q-0.18;for(let w of[-2.97,-1.5,0,1.5,2.97]){let b=new y(new r(0.022,I,0.075),Q.stageEdgeTrim);b.position.set(Z+0.011,0.095+I/2,w),b.castShadow=!0,b.receiveShadow=!0,W.add(b)}let L=6,T=q/L,M=0.28,k=N-3.02;for(let w of[-1,1]){let b=w*(3.02+k/2);for(let f=0;f<L;f++){let p=(f+1)*T,h=Z-f*M,l=h-U,a=new y(new r(l,p,k),Q.stageFasciaWood);a.position.set(U+l/2,p/2,b),a.castShadow=!0,a.receiveShadow=!0,W.add(a),W.add(V(l,k,U+l/2,b,p));let c=new y(new r(0.036,0.028,k+0.012),Q.stageEdgeTrim);c.position.set(h+0.006,p-0.011,b),c.castShadow=!0,c.receiveShadow=!0,W.add(c)}}}function oF(J,Q){let{auditoriumHeight:$,backstageHeight:K}=t9,U=new x0;U.name="Hall2CeilingFixtures",J.add(U);let Z=new J8(0.135,0.142,0.014,18),q=new J8(0.096,0.104,0.018,16),Y=new i6(0.092,16);function X(G,H,D,_){let R=new y(Z,Q.downlightTrim);R.position.set(G,H-0.009,D),U.add(R);let z=new y(q,Q.darkMetal);z.position.set(G,H-0.012,D),U.add(z);let C=new y(Y,_);C.rotation.x=Math.PI/2,C.position.set(G,H-0.022,D),U.add(C)}let N=[-0.65,3.65,7.85],W=[-2.85,0,2.85],F=[];for(let G of N)for(let H of W)X(G,$,H,Q.houseAudLens),F.push({x:G,y:$-0.04,z:H});let E=[-7.85,-4.65],O=[-2.85,0,2.85],V=[];for(let G of E)for(let H of O)X(G,K,H,Q.houseStageLens),V.push({x:G,y:K-0.04,z:H});return{audDownlights:F,bsDownlights:V}}function r5(J,Q=0.018){let $=new x0,K=Q+0.016,U=new y(new H6(Q+0.008,0.01,8,18),J.aluminum);U.scale.set(1,1,1.75),$.add(U);let Z=new y(new r(0.026,0.024,0.036),J.aluminum);Z.position.set(K+0.004,0.004,0),$.add(Z);let q=new y(new r(0.014,0.056,0.016),J.darkMetal);q.position.set(K+0.028,0.004,0),q.rotation.x=0.35,$.add(q);let Y=0.075,X=new y(new J8(0.009,0.009,Y,10),J.aluminum);return X.position.set(0,-K-Y/2,0),$.add(X),{group:$,pinTipY:-K-Y}}function t5(J,Q,$,K,U,Z,q=18){let Y=new x0;J.add(Y);let X=-K/2,N=0.13,W=0.018,F=new J8(W,W,K,10);F.rotateX(Math.PI/2);for(let[D,_]of[[-N,-N],[N,-N],[-N,N],[N,N]]){let R=new y(F,Z.aluminum);R.position.set(Q+D,$+_,0),R.castShadow=!0,Y.add(R)}let E=new A(0,1,0);function O(D,_,R=0.009){let z=new A().subVectors(_,D),C=z.length(),I=new y(new J8(R,R,C,6),Z.aluminum);I.position.copy(D).add(_).multiplyScalar(0.5),I.quaternion.setFromUnitVectors(E,z.normalize()),Y.add(I)}let V=K/q;for(let D=0;D<=q;D++){let _=X+D*V;if(D===0||D===q||D%2===0){let R=new A(Q-N,$-N,_),z=new A(Q+N,$-N,_),C=new A(Q+N,$+N,_),I=new A(Q-N,$+N,_);O(R,z,0.011),O(z,C,0.011),O(C,I,0.011),O(I,R,0.011)}if(D<q){let R=_+V,z=D%2===0;O(new A(Q+N,$+(z?-N:N),_),new A(Q+N,$+(z?N:-N),R)),O(new A(Q-N,$+(z?N:-N),_),new A(Q-N,$+(z?-N:N),R)),O(new A(Q+(z?-N:N),$+N,_),new A(Q+(z?N:-N),$+N,R)),O(new A(Q+(z?N:-N),$-N,_),new A(Q+(z?-N:N),$-N,R))}}let G=Math.max(0.08,U-($+N)),H=Math.min(K*0.42,K/2-0.35);for(let D of[-H,0,H]){let _=new y(new J8(0.015,0.015,G,8),Z.darkMetal);_.position.set(Q,$+N+G/2,D),Y.add(_);let R=new y(new r(0.18,0.025,0.18),Z.darkMetal);R.position.set(Q,U-0.014,D),Y.add(R)}return{group:Y,halfBox:N,chordRadius:W}}function aF(J,Q){let $=new x0,K=new y(new J8(0.082,0.082,0.255,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,0.0025),K.castShadow=!0,$.add(K);let U=new y(new J8(0.082,0.082,0.072,18,1,!0),J.darkMetalDouble);U.rotation.x=Math.PI/2,U.position.set(0,0,0.164),U.castShadow=!0,$.add(U);let Z=new y(new J8(0.088,0.088,0.04,18),J.darkMetal);Z.rotation.x=Math.PI/2,Z.position.set(0,0,-0.085),$.add(Z);let q=new y(new G7(0.082,16,10,0,Math.PI*2,0,Math.PI/2),J.darkMetal);q.rotation.x=-Math.PI/2,q.position.set(0,0,-0.125),q.castShadow=!0,$.add(q);let Y=new y(new H6(0.081,0.007,8,20),J.darkMetal);Y.position.set(0,0,0.198),$.add(Y);let X=new y(new G7(0.074,16,10,0,Math.PI*2,0,Math.PI*0.48),Q);X.rotation.x=Math.PI/2,X.scale.set(1,1,0.34),X.position.set(0,0,0.156),$.add(X);let N=0.202,W=0.195,F=0.018;for(let E of[-1,1]){let O=new y(new r(W,F,0.006),J.darkMetal);O.position.set(0,E*(W/2-F/2),N),$.add(O);let V=new y(new r(F,W,0.006),J.darkMetal);V.position.set(E*(W/2-F/2),0,N),$.add(V);let G=new y(new r(0.028,0.014,0.018),J.aluminum);G.position.set(0,E*(W/2+0.004),N-0.004),$.add(G)}return $}function rF(J,Q){let $=new x0,K=new y(new J8(0.12,0.118,0.125,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,0),K.castShadow=!0,$.add(K);for(let X=0;X<12;X++){let N=X*Math.PI*2/12,W=new y(new r(0.012,0.016,0.11),J.darkMetal);W.position.set(Math.cos(N)*0.122,Math.sin(N)*0.122,-0.004),W.rotation.z=N,$.add(W)}let U=new y(new J8(0.116,0.095,0.04,16),J.darkMetal);U.rotation.x=Math.PI/2,U.position.set(0,0,-0.08),U.castShadow=!0,$.add(U);let Z=new R8(0.078,0.04);for(let X of[-1,1]){let N=new y(Z,J.freeColorBadge);N.position.set(X*0.128,0.018,0.004),N.rotation.y=X>0?Math.PI/2:-Math.PI/2,$.add(N)}let q=new y(new H6(0.116,0.01,8,22),J.darkMetal);q.position.set(0,0,0.062),$.add(q);let Y=new y(new i6(0.11,20),Q);return Y.position.set(0,0,0.065),$.add(Y),$}function tF(J,Q,$,K){let U=new x0;U.name="Hall2TrussesAndLights",J.add(U);let Z=2.35,q=4.58,Y=t5(U,Z,q,6.4,t9.auditoriumHeight,Q,18),X=[-2.4,-0.8,0.8,2.4],N=[],W=Z-Y.halfBox,F=q-Y.halfBox;X.forEach((z,C)=>{let I=new x0;I.position.set(W,F,z),U.add(I);let{group:L,pinTipY:T}=r5(Q,Y.chordRadius);L.rotation.y=Math.PI,I.add(L);let M=-0.145,k=new A(W,F+T+M,z),w=new A(-2.4,2.15,z*0.72),b=new A().subVectors(w,k),f=Math.hypot(b.x,b.z),p=b.clone().normalize();N.push(k.clone().addScaledVector(p,0.25));let h=new x0;h.position.set(0,T,0),h.rotation.y=Math.atan2(b.x,b.z),I.add(h);let l=new y(new r(0.228,0.018,0.024),Q.darkMetal);l.position.set(0,-0.011,0),h.add(l);for(let c of[-1,1]){let U0=new y(new r(0.018,0.145,0.024),Q.darkMetal);U0.position.set(c*0.105,-0.078,0),h.add(U0);let X0=new y(new J8(0.021,0.021,0.022,10),Q.darkMetal);X0.rotation.z=Math.PI/2,X0.position.set(c*0.122,M,0),h.add(X0)}let a=aF(Q,$[C]);a.position.set(0,M,0),a.rotation.x=Math.atan2(-b.y,f),h.add(a)});let E=-6.1,O=4.62,V=t5(U,E,O,6,t9.backstageHeight,Q,18),G=[-2.5,-1.5,-0.5,0.5,1.5,2.5],H=[],D=E+V.halfBox,_=O-V.halfBox;G.forEach((z,C)=>{let I=new x0;I.position.set(D,_,z),U.add(I);let{group:L,pinTipY:T}=r5(Q,V.chordRadius);I.add(L);let M=-0.175,k=new A(D,_+T+M,z),w=new A(-2.2,1.85,z*0.85),b=new A().subVectors(w,k),f=Math.hypot(b.x,b.z),p=b.clone().normalize();H.push(k.clone().addScaledVector(p,0.14));let h=new x0;h.position.set(0,T,0),h.rotation.y=Math.atan2(b.x,b.z),I.add(h);let l=new y(new r(0.325,0.02,0.026),Q.darkMetal);l.position.set(0,-0.012,0),h.add(l);let a=new y(new r(0.3,0.018,0.024),Q.darkMetal);a.position.set(0,-0.036,-0.058),a.rotation.x=0.25,h.add(a);for(let U0 of[-1,1]){let X0=new y(new r(0.018,0.175,0.026),Q.darkMetal);X0.position.set(U0*0.154,-0.095,0),h.add(X0);let O0=new y(new r(0.016,0.155,0.024),Q.darkMetal);O0.position.set(U0*0.142,-0.105,-0.028),O0.rotation.x=-0.3,h.add(O0);let D0=new y(new J8(0.028,0.028,0.026,10),Q.darkMetal);D0.rotation.z=Math.PI/2,D0.position.set(U0*0.172,M,0),h.add(D0)}let c=rF(Q,K[C]);c.position.set(0,M,0),c.rotation.x=Math.atan2(-b.y,f),h.add(c)});function R(z,C,I){let L=new x0;L.position.set(z,C,0);let T=new y(new r(0.06,0.08,0.06),Q.darkMetal);T.position.set(0,0.09,0),L.add(T);let M=new y(new r(0.11,0.085,0.09),Q.darkMetal);L.add(M);let k=new y(new J8(0.028,0.032,0.055,14),Q.darkMetal);k.rotation.z=Math.PI/2,k.position.set(I*0.075,0,0),L.add(k),U.add(L)}return R(Z-0.11,q-0.22,-1),R(E+0.11,O-0.22,1),{frontTrussX:Z,frontTrussY:q,backTrussX:E,backTrussY:O,frontParZs:X,backParZs:G,frontParTips:N,backParTips:H}}function eF(J,Q,$){let K=new x0;K.name="Hall2LedScreen16x9",J.add(K);let U=t9.stageHeight,Z=$.backTrussX,q=4.8,Y=2.7,X=U+0.032,N=X+Y/2,W=new y(new r(0.11,Y+0.06,q+0.06),Q.darkMetal);W.position.set(Z,N,0),W.castShadow=!0,W.receiveShadow=!0,K.add(W);let F=new y(new R8(q,Y),Q.ledScreenOffMat);F.name="Hall2LedDisplayFace",F.rotation.y=Math.PI/2,F.position.set(Z+0.058,N,0),K.add(F);let E=Z-0.062;for(let D=0;D<=8;D++){let _=-q/2+D*q/8,R=new y(new r(0.025,Y,0.024),Q.exteriorShell);R.position.set(E,N,_),K.add(R)}for(let D=0;D<=5;D++){let _=X+D*Y/5,R=new y(new r(0.025,0.024,q),Q.exteriorShell);R.position.set(E,_,0),K.add(R)}let O=new y(new r(0.09,0.42,0.64),Q.exteriorShell);O.position.set(Z-0.1,X+0.55,0),K.add(O);let V=Z-0.17,H=X+Y-0.22-U;for(let D of[-1.85,0,1.85]){let _=new y(new r(0.065,H,0.065),Q.darkMetal);_.position.set(V,U+H/2,D),_.castShadow=!0,K.add(_);let R=new y(new r(0.62,0.045,0.12),Q.darkMetal);R.position.set(Z-0.35,U+0.0225,D),R.castShadow=!0,K.add(R);for(let T of[U+0.55,U+2.15]){let M=new y(new r(0.11,0.04,0.04),Q.darkMetal);M.position.set(Z-0.115,T,D),M.castShadow=!0,K.add(M)}let z=new A(V,U+1.05,D),C=new A(Z-0.61,U+0.04,D),I=new A().subVectors(C,z),L=new y(new r(0.036,I.length(),0.036),Q.darkMetal);L.position.copy(z).add(C).multiplyScalar(0.5),L.quaternion.setFromUnitVectors(new A(0,1,0),I.clone().normalize()),L.castShadow=!0,K.add(L)}return{screenX:Z,screenCenterY:N,screenW:q,screenH:Y,displayMesh:F}}var JO=[{id:"warm",label:"Тёплый",r:1,g:0.945,b:0.863},{id:"neutral",label:"Белый",r:1,g:1,b:1},{id:"amber",label:"Янтарь",r:1,g:0.667,b:0.267},{id:"blue",label:"Синий",r:0.231,g:0.486,b:1},{id:"purple",label:"Пурпур",r:0.659,g:0.298,b:1},{id:"teal",label:"Бирюза",r:0.18,g:0.902,b:0.773}],QO=[{id:"off",label:"Выкл",values:[0,0,0,0]},{id:"dim",label:"50%",values:[0.5,0.5,0.5,0.5]},{id:"center",label:"Центр",values:[0.45,1,1,0.45]},{id:"full",label:"100%",values:[1,1,1,1]}],lU=[{id:"off",label:"Выкл",leds:Array.from({length:6},()=>({dimmer:0,r:0,g:0,b:0,w:1}))},{id:"white",label:"Белый",leds:Array.from({length:6},()=>({dimmer:1,r:0,g:0,b:0,w:1}))},{id:"worship",label:"Поклонение",leds:[{dimmer:1,r:0.1,g:0.25,b:1,w:0.04},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.1,g:0.25,b:1,w:0.04}]},{id:"sunset",label:"Закат",leds:[{dimmer:1,r:0.95,g:0.18,b:0.12,w:0.04},{dimmer:1,r:1,g:0.42,b:0.06,w:0.08},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.36,b:0.14,w:0.06},{dimmer:1,r:0.86,g:0.12,b:0.28,w:0.04}]}],$O=[{id:"chase_wave",label:"Волна"},{id:"chase_runner",label:"Бегущий"},{id:"chase_spectrum",label:"Радуга"},{id:"chase_pulse",label:"Пульс"}],S6=new D8;function KO(J,Q,$,K,U){let Z=Math.max(0,Q)+Math.max(0,U),q=Math.max(0,$)+Math.max(0,U)*0.985,Y=Math.max(0,K)+Math.max(0,U)*0.95,X=Math.max(Z,q,Y);if(X<=0.0001)return J.setRGB(0,0,0,C6),0;let N=X>1?1/X:1;return J.setRGB(Z*N,q*N,Y*N,C6),Math.min(1.45,Math.min(1,X)+Math.max(0,X-1)*0.22)}function UO(J,Q,$,K){let U=new z7(16054008,12894392,0.34);J.add(U);let Z=new FJ(16774368,2.1);Z.position.set(5,14.5,-19.5),Z.target.position.set(0,1,0),Z.castShadow=!0,Z.shadow.mapSize.set(2048,2048),Z.shadow.camera.near=2,Z.shadow.camera.far=52,Z.shadow.camera.left=-16,Z.shadow.camera.right=16,Z.shadow.camera.top=16,Z.shadow.camera.bottom=-16,Z.shadow.bias=-0.0006,Z.shadow.normalBias=0.025,J.add(Z),J.add(Z.target);let q=new FJ(16774890,0.55);q.position.set(16,15,16),q.castShadow=!1,J.add(q);let Y=[];for(let E of Q.audDownlights){let O=new A6(16773596,18,11.5,Math.PI/2.65,0.78,1.55);O.position.set(E.x,E.y,E.z),O.target.position.set(E.x,0,E.z),O.castShadow=!1,O.userData.baseIntensity=18,J.add(O),J.add(O.target),Y.push(O)}let X=[];for(let E of Q.bsDownlights){let O=new A6(16773596,20,12.5,Math.PI/2.65,0.78,1.55);O.position.set(E.x,E.y,E.z),O.target.position.set(E.x,t9.stageHeight,E.z),O.castShadow=!1,O.userData.baseIntensity=20,J.add(O),J.add(O.target),X.push(O)}let N=[];$.frontParZs.forEach((E,O)=>{let V=$.frontParTips?.[O],G=new A6(16770236,54,15.5,Math.PI/7.5,0.56,1.42);if(V)G.position.copy(V);else G.position.set(2.02,4.2,E);G.target.position.set(-2.15,1.35,E*0.78),G.castShadow=!0,G.shadow.mapSize.set(512,512),G.shadow.camera.near=0.35,G.shadow.bias=-0.0006,G.shadow.normalBias=0.025,G.userData.baseIntensity=54,J.add(G),J.add(G.target),N.push(G)});let W=[];$.backParZs.forEach((E,O)=>{let V=$.backParTips?.[O],G=new A6(16776952,34,8.6,Math.PI/5.4,0.78,1.5);if(V)G.position.copy(V);else G.position.set($.backTrussX+0.25,$.backTrussY-0.3,E);if(G.target.position.set(-3.6,1.05,E*0.62),G.castShadow=O===1||O===4,G.castShadow)G.shadow.mapSize.set(512,512),G.shadow.camera.near=0.4,G.shadow.camera.far=10,G.shadow.bias=-0.0005,G.shadow.normalBias=0.025;G.userData.baseIntensity=34,J.add(G),J.add(G.target),W.push(G)});let F=new o6(13687012,7.5,8.5,1.65);return F.position.set(K.screenX+1.85,K.screenCenterY-0.65,0),F.visible=!1,J.add(F),{hemiLight:U,outdoorSun:Z,cutawayFill:q,houseAudLights:Y,houseStageLights:X,frontParLights:N,backLedLights:W,ledScreenLight:F}}var e5={id:"hall-2",name:"Актовый зал",shortName:"Зал 2",subtitle:"Архитектурный разрез · по видеообзору",meta:"19.2×9.0×6.7 м · арка, фермы, LED-экран",badge:"02",iconType:"auditorium",hasWindows:!0,hasLedScreen:!0,hasHdri:!0,hasDmxConsole:!0,frontPresets:QO,backPresets:lU,backChases:$O,houseColorPresets:JO,fogDensity:0,cameraBounds:{xMin:-9.15,xMax:9.15,zMin:-4.1,zMax:4.1,yMin:0.65,yMaxAud:4.9,yMaxBs:6.3,prosceniumX:-3.1},controls:{minDistance:0.8,maxDistance:52},defaultPreset:"hero",cameraPresets:{hero:{label:"Камера 1",orbit:!0,pos:new A(22,5.1,21.5),target:new A(0.8,2.35,-0.35),fov:34},section:{label:"Камера 2",orbit:!0,pos:new A(3.4,3.1,43.5),target:new A(3.4,3.1,0),fov:28},cam1:{label:"Камера 3",pos:new A(7.8,2.05,0),target:new A(-5.5,2.45,0),fov:45},cam2:{label:"Камера 4",pos:new A(3.4,2.05,0),target:new A(-5.6,2.45,0),fov:42},cam3:{label:"Камера 5",pos:new A(4.6,2.1,3.35),target:new A(-4.5,2.3,-0.45),fov:44},cam4:{label:"Камера 6",pos:new A(4.6,2.1,-3.35),target:new A(-4.5,2.3,0.45),fov:44},cam5:{label:"Камера 7",pos:new A(2.05,4.3,0),target:new A(-5.6,1.75,0),fov:50},cam6:{label:"Камера 8",pos:new A(-5.78,4.34,0),target:new A(-0.85,1.05,0),fov:58}},animationShots:[{id:"crane_left",cameraKey:"cam3",label:"Кран слева",duration:7.5,type:"crane",fromPos:[2.6,1.55,3.45],toPos:[0.9,3.55,2.55],arcOffset:[0.35,0.35,0.35],fromTarget:[-4.2,2.25,-0.35],toTarget:[-4.8,2.35,0.15],fromFov:44,toFov:42},{id:"truss_front",cameraKey:"cam5",label:"Передняя ферма",duration:4.5,type:"static",fromPos:[2.05,4.3,0],toPos:[2.05,4.3,0],fromTarget:[-5.6,1.75,0],toTarget:[-5.6,1.75,0],fromFov:50,toFov:50},{id:"dolly_rear",cameraKey:"cam1",label:"Тележка сзади",duration:7.5,type:"dolly",fromPos:[7.95,1.95,-2.55],toPos:[7.95,1.95,2.55],fromTarget:[-4.8,2.35,0.35],toTarget:[-4.8,2.35,-0.35],fromFov:45,toFov:45},{id:"truss_back",cameraKey:"cam6",label:"Задняя ферма",duration:4.5,type:"static",fromPos:[-5.78,4.34,0],toPos:[-5.78,4.34,0],fromTarget:[-0.85,1.05,0],toTarget:[-0.85,1.05,0],fromFov:58,toFov:58},{id:"crane_right",cameraKey:"cam4",label:"Кран справа (дальний)",duration:8.5,type:"crane",fromPos:[6.45,1.35,-3.65],toPos:[3.65,4.2,-2.15],arcOffset:[0.45,0.45,-0.45],fromTarget:[-4.4,2.25,0.45],toTarget:[-5,2.35,-0.2],fromFov:46,toFov:42}],build(){let J=cF(),{root:Q,lights:$,materials:K,par64LensMats:U,freeColorFaceMats:Z,wallNegX:q,wallPosX:Y,wallNegZ:X,wallPosZ:N,roofGroup:W,blinds:F,ledMeta:E}=J,O=1.2,V=1.45,G={inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,enabled:!0},H={halfL:t9.length/2,halfW:t9.width/2,wallThick:t9.wallThick,audHeight:t9.auditoriumHeight,bsHeight:t9.backstageHeight,prosceniumX:t9.prosceniumFrontX,centerY:2.5};function D(z,C,I){let L=$.frontParLights[z],T=U[z],M=Math.max(0,Math.min(1,C)),k=M>0.002;if(L)L.visible=k,L.intensity=k?L.userData.baseIntensity*I*M:0;if(T)if(k)T.color.setHex(16774365),T.emissive.setHex(16765580),T.emissiveIntensity=0.65+3.2*M,T.envMapIntensity=1;else T.color.setHex(2631723),T.emissive.setHex(0),T.emissiveIntensity=0,T.envMapIntensity=0.1}function _(z,C,I){let L=$.backLedLights[z],T=Z[z],M=Math.max(0,Math.min(1,C?.dimmer??0)),k=KO(S6,C?.r??0,C?.g??0,C?.b??0,C?.w??0),w=M>0.002&&k>0.002;if(L)if(L.visible=w,w)L.color.copy(S6),L.intensity=L.userData.baseIntensity*I*M*k;else L.intensity=0;if(T)if(w)T.color.setHex(16777215),T.emissive.copy(S6),T.emissiveIntensity=(0.45+1.85*M)*Math.max(0.7,I*0.85);else T.color.setHex(3685442),T.emissive.setHex(0),T.emissiveIntensity=0}function R(z,C,I,L){let T=Math.max(0,Math.min(1,I?.dimmer??0)),M=Math.max(0,Math.min(1,I?.r??1)),k=Math.max(0,Math.min(1,I?.g??0.945)),w=Math.max(0,Math.min(1,I?.b??0.863));S6.setRGB(M,k,w,C6);let b=T>0.002&&M+k+w>0.003;if(z.forEach((f)=>{if(f.visible=b,b)f.color.copy(S6),f.intensity=f.userData.baseIntensity*L*T;else f.intensity=0}),C)if(b)C.color.setHex(16775920),C.emissive.copy(S6),C.emissiveIntensity=0.35+2.25*T;else C.color.setHex(5593180),C.emissive.setHex(0),C.emissiveIntensity=0}return{root:Q,lights:$,materials:K,ledMeta:E,applyState({timeOfDay:z=null,blindsClosed:C=null,envMode:I="day_open",screenEnabled:L=!1,screenHasVideo:T=!1,dmxState:M=null}){let k=z?z==="night":I==="night"||I==="night_blackout",w=typeof C==="boolean"?C:I==="day_blackout"||I==="night_blackout",b=M?.frontPars||[0,0,0,0],f=M?.backLeds||lU[0].leds,p={dimmer:0,r:1,g:0.945,b:0.863},h=M?.house,l=h?.aud?h.aud:typeof h?.dimmer==="number"?h:p,a=h?.stage?h.stage:typeof h?.dimmer==="number"?h:p,c=b.reduce((Y0,N0)=>Y0+Math.max(0,Math.min(1,N0??0)),0)/4,U0=M?.activeChase?0.85:f.reduce((Y0,N0)=>{let w0=Math.max((N0?.r??0)+(N0?.w??0),(N0?.g??0)+(N0?.w??0),(N0?.b??0)+(N0?.w??0));return Y0+Math.max(0,Math.min(1,N0?.dimmer??0))*Math.min(1,w0)},0)/6,X0=Math.max(c,U0),O0=(Y0)=>{return Math.max(0,Math.min(1,Y0?.r??1))+Math.max(0,Math.min(1,Y0?.g??0.945))+Math.max(0,Math.min(1,Y0?.b??0.863))>0.003?Math.max(0,Math.min(1,Y0?.dimmer??0)):0},D0=O0(l),s=O0(a),e=D0*0.65+s*0.35,L0=Math.min(1,X0*0.65+e*0.75),G0=0.96+e*0.05,K0,H0,g0,f0;if(!k&&!w)K0=0.24+e*0.16,H0=0.94+e*0.1,$.hemiLight.color.setHex(16054008),$.hemiLight.groundColor.setHex(13157564),g0=0.34+e*0.22,f0=0.44+e*0.2;else if(!k&&w)K0=0.06+e*0.11,H0=0.42,$.hemiLight.color.setHex(14542060),$.hemiLight.groundColor.setHex(6446938),g0=0.1+e*0.18,f0=0.2+e*0.24;else if(k&&!w)K0=0.07+e*0.11,H0=0.8,$.hemiLight.color.setHex(9085636),$.hemiLight.groundColor.setHex(4870236),g0=0.1+e*0.18,f0=0.22+e*0.22;else K0=0.045+e*0.11,H0=0.72,$.hemiLight.color.setHex(7900584),$.hemiLight.groundColor.setHex(4080461),g0=0.065+e*0.18,f0=0.18+e*0.22;let t=1.38-e*0.42,E0=1.65-e*0.48,S=1.25-X0*0.22;if(O=t,V=E0,$.hemiLight.intensity=g0,$.cutawayFill.intensity=f0+(1-L0)*0.06,w)$.outdoorSun.visible=!1,$.outdoorSun.intensity=0;else if(k)$.outdoorSun.visible=!0,$.outdoorSun.color.setHex(8168668),$.outdoorSun.intensity=0.2;else $.outdoorSun.visible=!0,$.outdoorSun.color.setHex(16774368),$.outdoorSun.intensity=1.85+e*0.35;for(let Y0 of F)Y0.fabricMesh.visible=w,Y0.bottomBar.position.y=w?Y0.closedBarY:Y0.openBarY,Y0.bottomBar.updateMatrix();if(k)K.foyerWall.color.setHex(8950436),K.foyerFloor.color.setHex(8160402),K.foyerCeil.color.setHex(9871536),K.foyerTrim.color.setHex(6120560),K.foyerLightPanel.color.setHex(13154976);else if(w)K.foyerWall.color.setHex(14869470),K.foyerFloor.color.setHex(14474196),K.foyerCeil.color.setHex(15132384),K.foyerTrim.color.setHex(8946812),K.foyerLightPanel.color.setHex(16116956);else K.foyerWall.color.setHex(16777215),K.foyerFloor.color.setHex(16777215),K.foyerCeil.color.setHex(16777215),K.foyerTrim.color.setHex(9604484),K.foyerLightPanel.color.setHex(16775662);R($.houseAudLights,K.houseAudLens,l,S),R($.houseStageLights,K.houseStageLens,a,S);for(let Y0=0;Y0<4;Y0++)D(Y0,b[Y0]??0,t);if(!M?.activeChase)for(let Y0=0;Y0<6;Y0++)_(Y0,f[Y0]||lU[0].leds[Y0],E0);if(!L)E.displayMesh.material=K.ledScreenOffMat,$.ledScreenLight.visible=!1,$.ledScreenLight.intensity=0;else if(!T)E.displayMesh.material=K.ledScreenStandbyMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=3.5;else E.displayMesh.material=K.ledScreenHoleMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=7.5;return{exposure:G0,envIntensity:K0,backgroundIntensity:H0,hdriKey:k?"night":"day",hdriRotationY:k?0.35:-0.65}},applyChase(z,C){let I=V;if(z==="chase_wave")for(let L=0;L<6;L++){let T=C*2.1-L*0.65,M=0.5+0.5*Math.sin(T);_(L,{dimmer:0.35+0.65*M,r:0.08+0.52*M,g:0.25+0.22*(1-M),b:1,w:0.05+0.12*M},I)}else if(z==="chase_runner"){let L=(C*2.8%6+6)%6;for(let T=0;T<6;T++){let M=Math.min(Math.abs(T-L),6-Math.abs(T-L)),k=Math.max(0.08,1-M*0.65);_(T,{dimmer:k,r:1,g:0.48*k+0.12,b:0.08,w:0.45*k*k},I)}}else if(z==="chase_spectrum")for(let L=0;L<6;L++){let T=((C*0.18+L/6)%1+1)%1;S6.setHSL(T,0.92,0.52),_(L,{dimmer:1,r:S6.r,g:S6.g,b:S6.b,w:0.04},I)}else if(z==="chase_pulse"){let L=0.5+0.5*Math.sin(C*2.2),T=0.5+0.5*Math.sin(C*2.2+Math.PI);for(let M=0;M<6;M++){let k=M%2===0?L:T;_(M,{dimmer:0.35+0.65*k,r:0.92*k+0.08,g:0.25*(1-k),b:0.95*(1-k)+0.18,w:0.18*k},I)}}},updateVisibility(z){let C=T$(z,H,!0),I=C.negZ!==X.visible||C.posZ!==N.visible||C.posX!==Y.visible||C.negX!==q.visible||C.roof!==W.visible;if(q.visible=C.negX,Y.visible=C.posX,X.visible=C.negZ,N.visible=C.posZ,W.visible=C.roof,$.cutawayFill){if($.cutawayFill.visible=!C.inside,!C.inside)$.cutawayFill.position.set(C.nx*16,15,C.nz*16)}return G={inside:C.inside,posX:C.posX,negX:C.negX,posZ:C.posZ,negZ:C.negZ,roof:C.roof,enabled:!0},I},getCutawayState(){return{...G}},dispose(){w$(Q)}}}};var HJ=[o5,e5];function Jq(J){return HJ.find((Q)=>Q.id===J)||HJ[0]}var a6=100,ZO=380,Qq="20261231-blinds-portal-foyer",qO={day:`./assets/hdri/day.hdr?v=${Qq}`,night:`./assets/hdri/night.hdr?v=${Qq}`},C7=14,P7=75;function YO(J){if(J==="auditorium")return`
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
  `}function cU(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function NO(J){if(!J)return 0;if(/^\d+$/.test(J))return parseInt(J,10);let Q=0,$=J.match(/(\d+)h/i),K=J.match(/(\d+)m/i),U=J.match(/(\d+)s/i);if($)Q+=parseInt($[1],10)*3600;if(K)Q+=parseInt(K[1],10)*60;if(U)Q+=parseInt(U[1],10);return Q}function $q(J){let Q=(J||"").trim();if(!Q)return null;if(/^[A-Za-z0-9_-]{11}$/.test(Q))return{videoId:Q,startSeconds:0};let $;try{$=new URL(Q.startsWith("http://")||Q.startsWith("https://")?Q:`https://${Q}`)}catch{return null}let K=$.hostname.replace(/^www\./i,"").toLowerCase(),U=NO($.searchParams.get("t")||$.searchParams.get("start")),Z="";if(K==="youtu.be")Z=$.pathname.split("/").filter(Boolean)[0]||"";else if(K==="youtube.com"||K==="m.youtube.com"||K==="music.youtube.com"||K==="youtube-nocookie.com")if($.pathname==="/watch")Z=$.searchParams.get("v")||"";else{let q=$.pathname.split("/").filter(Boolean);if(q.length>=2&&["embed","live","shorts","v"].includes(q[0]))Z=q[1]}if(!/^[A-Za-z0-9_-]{11}$/.test(Z))return null;return{videoId:Z,startSeconds:U}}function Kq(J){return 1-Math.pow(1-J,3)}function XO(J){return-(Math.cos(Math.PI*J)-1)/2}function WO(J,Q,$){let K=(U)=>Math.max(0,Math.min(255,Math.round(U*255)));return"#"+[K(J),K(Q),K($)].map((U)=>U.toString(16).padStart(2,"0")).join("")}function Uq(J){let Q=(J?.backPresets||[]).find((K)=>K.id==="off")||J?.backPresets?.[0],$=J?.houseColorPresets?.[0]||{r:1,g:0.945,b:0.863};return{frontPreset:"off",backPreset:Q?.id||"off",activeChase:null,chaseStartTime:0,chaseFrozen:!1,chaseFrozenSec:0,frontTarget:"all",backTarget:"all",houseTarget:"all",frontPars:[0,0,0,0],backLeds:Q?Q.leds.map((K)=>({...K})):Array.from({length:6},()=>({dimmer:0,r:0,g:0,b:0,w:1})),house:{aud:{dimmer:0,r:$.r,g:$.g,b:$.b},stage:{dimmer:0,r:$.r,g:$.g,b:$.b}}}}function Zq(){return{stageDimmer:0,houseDimmer:0}}function EO(J){if(J==="worship")return"stage";if(J==="inspect")return"house";if(J==="studio")return"both";return null}function qq(){let J=document.getElementById("scene-canvas"),Q=document.getElementById("css3d-layer"),$=document.getElementById("camera-cut-veil");if(!J){cU("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let K;try{K=new bU({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1,stencil:!0})}catch(j){cU(`Ваш браузер не поддерживает WebGL: ${j?.message||j}`);return}K.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),K.setSize(window.innerWidth,window.innerHeight),K.setClearColor(723981,1),K.outputColorSpace=C6,K.toneMapping=oQ,K.shadowMap.enabled=!0,K.shadowMap.type=mQ,K.shadowMap.autoUpdate=!1,K.shadowMap.needsUpdate=!0;let U=new fJ,Z=new $Q(723981,0.022);U.background=null,U.fog=Z;let q=new fJ,Y=new I9(33,window.innerWidth/window.innerHeight,0.1*a6,180*a6),X=Q?new dU({element:Q}):null;if(X)X.setSize(window.innerWidth,window.innerHeight);let N=new EQ(K),W=N.fromScene(new pU,0.04).texture;U.environment=W,N.dispose();let F=new mU,E={day:null,night:null},O={day:null,night:null},V="day",G=-0.65,H=1;function D(){if(!A0)return;if(A0.hasHdri){U.fog=null;let j=E[V];if(j){if(U.environment=j,U.background=j,U.backgroundIntensity=H,U.backgroundRotation)U.backgroundRotation.y=G;if(U.environmentRotation)U.environmentRotation.y=G}else U.environment=W,U.background=null,_(V)}else{if(U.fog=Z,U.fog.density=A0.fogDensity??0.022,U.environment=W,U.background=null,U.backgroundRotation)U.backgroundRotation.y=0;if(U.environmentRotation)U.environmentRotation.y=0}}function _(j){if(E[j])return Promise.resolve(E[j]);if(O[j])return O[j];let x=qO[j];if(!x)return Promise.resolve(null);return O[j]=new Promise((m)=>{F.load(x,(M0)=>{if(M0.mapping=X7,E[j]=M0,A0?.hasHdri&&V===j)D(),K.shadowMap.needsUpdate=!0,n8(3);m(M0)},void 0,(M0)=>{console.warn(`Failed to load HDRI "${j}"`,M0),O[j]=null,m(null)})}),O[j]}let R=new I9(33,window.innerWidth/window.innerHeight,0.1,180);R.rotation.order="YXZ";let z=new gU(R,J);z.enableDamping=!0,z.dampingFactor=0.08,z.rotateSpeed=0.72,z.zoomSpeed=0.85,z.panSpeed=0.7,z.maxPolarAngle=Math.PI*0.5,z.autoRotate=!1;let C=document.getElementById("hall-title"),I=document.getElementById("hall-subtitle"),L=document.getElementById("hall-count-label"),T=document.getElementById("hall-menu-count"),M=document.getElementById("btn-hall-menu"),k=document.getElementById("hall-menu"),w=document.getElementById("hall-menu-list"),b=document.getElementById("hall-switcher"),f=document.getElementById("camera-preset-grid"),p=document.getElementById("section-windows"),h=document.querySelectorAll("[data-time-of-day]"),l=document.getElementById("btn-blinds-toggle"),a=document.getElementById("section-dmx"),c=document.querySelectorAll("[data-dmx-tab]"),U0=document.querySelectorAll("[data-dmx-pane]"),X0=document.getElementById("dot-front"),O0=document.getElementById("dot-back"),D0=document.getElementById("dot-house"),s=document.getElementById("front-presets-grid"),e=document.getElementById("back-presets-grid"),L0=document.getElementById("back-chases-grid"),G0=document.getElementById("front-par-selector"),K0=document.getElementById("back-led-selector"),H0=document.getElementById("house-group-selector"),g0=document.getElementById("slider-front-dim"),f0=document.getElementById("val-front-dim"),t=document.getElementById("slider-back-dim"),E0=document.getElementById("val-back-dim"),S=document.getElementById("slider-back-r"),Y0=document.getElementById("val-back-r"),N0=document.getElementById("slider-back-g"),w0=document.getElementById("val-back-g"),Q0=document.getElementById("slider-back-b"),l0=document.getElementById("val-back-b"),I0=document.getElementById("slider-back-w"),h0=document.getElementById("val-back-w"),v=document.querySelectorAll("[data-house-dim]"),B=document.getElementById("slider-house-dim"),n=document.getElementById("val-house-dim"),Z0=document.getElementById("house-color-presets"),W0=document.getElementById("slider-house-r"),J0=document.getElementById("val-house-r"),s0=document.getElementById("slider-house-g"),P0=document.getElementById("val-house-g"),C0=document.getElementById("slider-house-b"),a0=document.getElementById("val-house-b"),_0=document.getElementById("section-simple-lights"),B0=document.querySelectorAll("[data-simple-stage]"),$8=document.getElementById("slider-simple-stage"),r0=document.getElementById("val-simple-stage"),p0=document.querySelectorAll("[data-simple-house]"),t0=document.getElementById("slider-simple-house"),e0=document.getElementById("val-simple-house"),k8=document.getElementById("section-led-screen"),u=document.querySelectorAll("[data-screen-power]"),V0=document.getElementById("screen-controls"),q0=document.getElementById("led-url-form"),$0=document.getElementById("led-youtube-url"),S0=document.getElementById("led-playback-row"),T0=document.getElementById("btn-led-playpause"),Q8=document.getElementById("btn-led-mute"),C8=document.getElementById("led-url-status"),v8=document.getElementById("aspect-mask-overlay"),H8=document.getElementById("camera-rig-dock"),Y9=document.getElementById("rig-fov-slider"),R9=document.getElementById("rig-fov-val"),G6=document.getElementById("btn-rig-reset"),o8=document.querySelectorAll("[data-rig-action]"),P9=document.getElementById("hud-footer"),j9=document.getElementById("btn-reset"),V6=document.getElementById("btn-toggle-panel"),M9=document.getElementById("control-panel"),A0=null,u8=null,y9="hero",_8="orbit",N9="day",c8=!1,R0=Uq(null),F9=Zq(),$9=!1,L9=null,P=0,d=!0,o=!0,i=null,g=null,F0=null,z0=null,y0=null,j0=null,b0=null,o0=null,c0=null,Z8=null,F8=0,b8=0,G8=0,K8=0,u0=!1,x8=0,Y8=0,P8=null,z9=0,X8=null,i0={active:!1,frozen:!1,shotIndex:0,shotStartTime:0,fadeStartTime:-1},W8=null,f8=!1,a8=0,r8=0,t8=!1,r6=14,c9=new A,A7=new A,x9=new A,j6=new A,y6=new A,uJ=new A,T7=new A(0,1,0);function n8(j=2){if(a8=Math.max(a8,j),W8===null)W8=requestAnimationFrame(v$)}function DJ(){if(!u8)return;if(u8.updateVisibility(R.position))K.shadowMap.needsUpdate=!0}function m0(j){if(!k||!M)return;k.classList.toggle("is-closed",!j),M.setAttribute("aria-expanded",String(j))}function U8(j){if($)$.style.opacity=j>0.004?j.toFixed(3):"0"}function V8(j,x=""){if(!C8)return;C8.textContent=j,C8.classList.toggle("is-error",x==="error"),C8.classList.toggle("is-ok",x==="ok")}function q6(){return Boolean(u8?.applyChase&&A0?.hasDmxConsole&&R0.activeChase&&!R0.chaseFrozen)}function X9(){let j=Math.round(R.fov);if(Y9)Y9.value=String((C7+P7-R.fov).toFixed(1));if(R9)R9.textContent=`${j}°`}function K9(){let j=_8==="camera"&&!i0.active,x=_8==="camera"||i0.active;if(z.enabled=!j&&!i0.active,J.classList.toggle("is-camera-mode",j),v8)v8.classList.toggle("is-hidden",!x);if(H8)H8.classList.toggle("is-hidden",!j);if(P9)P9.classList.toggle("is-hidden",j||i0.active);X9()}function e9(j,x){if(x9.subVectors(x,j),x9.lengthSq()<0.00000001)return;x9.normalize(),K8=j8.clamp(Math.asin(j8.clamp(x9.y,-0.99,0.99)),-1.25,1.25),G8=Math.atan2(-x9.x,-x9.z)}function A9(){R.rotation.order="YXZ",R.rotation.set(K8,G8,0),y6.set(0,0,-1).applyEuler(R.rotation).normalize(),z.target.copy(R.position).addScaledVector(y6,5),R.updateMatrixWorld()}function U9(j){let x=A0?.cameraBounds;if(!x)return;j.x=j8.clamp(j.x,x.xMin,x.xMax),j.z=j8.clamp(j.z,x.zMin,x.zMax);let m=j.x<x.prosceniumX?x.yMaxBs:x.yMaxAud;j.y=j8.clamp(j.y,x.yMin,m)}function Z9(j,x){if(!j||_8!=="camera"||i0.active)return;let m=2.4,M0=1.65,n0=0.95,A8=0.72,J9=24;y6.set(-Math.sin(G8),0,-Math.cos(G8)).normalize(),uJ.crossVectors(y6,T7).normalize();let T8=!1;if(j==="forward")R.position.addScaledVector(y6,m*x),U9(R.position),T8=!0;else if(j==="back")R.position.addScaledVector(y6,-m*x),U9(R.position),T8=!0;else if(j==="left")R.position.addScaledVector(uJ,-m*x),U9(R.position),T8=!0;else if(j==="right")R.position.addScaledVector(uJ,m*x),U9(R.position),T8=!0;else if(j==="up")R.position.y+=M0*x,U9(R.position),T8=!0;else if(j==="down")R.position.y-=M0*x,U9(R.position),T8=!0;else if(j==="pan_left")G8+=n0*x,T8=!0;else if(j==="pan_right")G8-=n0*x,T8=!0;else if(j==="tilt_up")K8=j8.clamp(K8+A8*x,-1.25,1.25),T8=!0;else if(j==="tilt_down")K8=j8.clamp(K8-A8*x,-1.25,1.25),T8=!0;else if(j==="zoom_in")R.fov=j8.clamp(R.fov-J9*x,C7,P7),R.updateProjectionMatrix(),X9(),T8=!0;else if(j==="zoom_out")R.fov=j8.clamp(R.fov+J9*x,C7,P7),R.updateProjectionMatrix(),X9(),T8=!0;if(T8)A9(),DJ(),d8(),n8(2)}function s8(){if(g){try{g.src="about:blank"}catch{}g=null}if(i)q.remove(i),i=null}function d8(){if(!i)return;let j=u8?.ledMeta,x=Boolean($9&&L9&&j)&&R.position.x>j.screenX+0.05;i.visible=x}function e8(){let j=u8?.ledMeta;if(!X||!j||!$9||!L9){s8();return}let x=P>0?`&start=${P}`:"",m=`https://www.youtube.com/embed/${L9}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${L9}&enablejsapi=1${x}`;if(i&&g&&g.dataset.embedUrl===m){d8();return}s8();let M0=document.createElement("div");M0.style.width="960px",M0.style.height="540px",M0.style.background="#05070a",M0.style.overflow="hidden",M0.style.pointerEvents="none";let n0=document.createElement("iframe");n0.style.width="960px",n0.style.height="540px",n0.style.border="0",n0.style.display="block",n0.style.pointerEvents="none",n0.dataset.embedUrl=m,n0.src=m,n0.setAttribute("title","LED Screen YouTube Video"),n0.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),n0.setAttribute("allow","accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"),n0.setAttribute("allowfullscreen",""),M0.appendChild(n0);let A8=new uU(M0);A8.position.set((j.screenX+0.058)*a6,j.screenCenterY*a6,0),A8.rotation.y=Math.PI/2;let J9=j.screenW*a6/960,T8=j.screenH*a6/540;A8.scale.set(J9,T8,1),q.add(A8),i=A8,g=n0,d=!0,o=!0,B9(),d8()}function n9(j){if(!g||!g.contentWindow)return;try{g.contentWindow.postMessage(JSON.stringify({event:"command",func:j,args:[]}),"*")}catch{}}function B9(){if(T0)T0.textContent=d?"Пауза":"Пуск",T0.classList.toggle("active",!d);if(Q8)Q8.textContent=o?"Звук: Выкл":"Звук: Вкл",Q8.classList.toggle("active",!o)}function t6(){if(u.forEach((j)=>{let x=j.getAttribute("data-screen-power")==="on";j.classList.toggle("active",x===$9)}),V0)V0.classList.toggle("is-hidden",!$9);if(S0)S0.classList.toggle("is-hidden",!($9&&L9));B9()}function v9(){if(h.forEach((j)=>{j.classList.toggle("active",j.getAttribute("data-time-of-day")===N9)}),l)l.classList.toggle("active",c8),l.setAttribute("aria-pressed",String(c8)),l.textContent=c8?"Ролеты: опущены":"Ролеты: подняты"}function s9(j){c.forEach((x)=>{let m=x.getAttribute("data-dmx-tab")===j;x.classList.toggle("active",m),x.setAttribute("aria-selected",String(m))}),U0.forEach((x)=>{x.classList.toggle("is-hidden",x.getAttribute("data-dmx-pane")!==j)})}function R6(){if(!A0)return;let j=Boolean(A0.hasDmxConsole);if(a)a.classList.toggle("is-hidden",!j);if(_0)_0.classList.toggle("is-hidden",j);if(!j){M6();return}if(s)s.innerHTML="",(A0.frontPresets||[]).forEach((x)=>{let m=document.createElement("button");m.type="button",m.className="chip",m.setAttribute("data-front-preset",x.id),m.textContent=x.label,m.addEventListener("click",()=>e6(x.id)),s.appendChild(m)});if(e)e.innerHTML="",(A0.backPresets||[]).forEach((x)=>{let m=document.createElement("button");m.type="button",m.className="chip",m.setAttribute("data-back-preset",x.id),m.textContent=x.label,m.addEventListener("click",()=>GJ(x.id)),e.appendChild(m)});if(L0)L0.innerHTML="",(A0.backChases||[]).forEach((x)=>{let m=document.createElement("button");m.type="button",m.className="chip chip-anim",m.setAttribute("data-back-chase",x.id),m.textContent=x.label,m.addEventListener("click",()=>Y6(x.id)),L0.appendChild(m)});if(G0)G0.innerHTML="",["all",0,1,2,3].forEach((x)=>{let m=document.createElement("button");m.type="button",m.className="fixture-chip",m.setAttribute("data-front-target",String(x)),m.textContent=x==="all"?"Все":String(x+1),m.addEventListener("click",()=>{R0.frontTarget=x,h8()}),G0.appendChild(m)});if(K0)K0.innerHTML="",["all",0,1,2,3,4,5].forEach((x)=>{let m=document.createElement("button");m.type="button",m.className="fixture-chip",m.setAttribute("data-back-target",String(x)),m.textContent=x==="all"?"Все":String(x+1),m.addEventListener("click",()=>{R0.backTarget=x,h8()}),K0.appendChild(m)});if(H0)H0.innerHTML="",z0=null,y0=null,[{id:"all",label:"Все"},{id:"aud",label:"Зал",dotId:"dot-house-aud"},{id:"stage",label:"Сцена",dotId:"dot-house-stage"}].forEach((x)=>{let m=document.createElement("button");if(m.type="button",m.className=x.dotId?"fixture-chip fixture-chip-dot":"fixture-chip",m.setAttribute("data-house-target",x.id),x.dotId){let M0=document.createElement("span");M0.className="tab-dot",M0.id=x.dotId,M0.setAttribute("aria-hidden","true"),m.appendChild(M0);let n0=document.createElement("span");if(n0.textContent=x.label,m.appendChild(n0),x.id==="aud")z0=M0;if(x.id==="stage")y0=M0}else m.textContent=x.label;m.addEventListener("click",()=>{R0.houseTarget=x.id,h8()}),H0.appendChild(m)});if(Z0)Z0.innerHTML="",(A0.houseColorPresets||[]).forEach((x)=>{let m=document.createElement("button");m.type="button",m.className="swatch-btn",m.setAttribute("data-house-color",x.id),m.innerHTML=`<span class="swatch-dot" style="background:${WO(x.r,x.g,x.b)}"></span><span>${x.label}</span>`,m.addEventListener("click",()=>{QJ({r:x.r,g:x.g,b:x.b})}),Z0.appendChild(m)});h8()}function h8(){if(!A0?.hasDmxConsole)return;let j=R0.frontPars.some((M8)=>M8>0.002),x=Boolean(R0.activeChase)||R0.backLeds.some((M8)=>(M8.dimmer??0)>0.002&&(M8.r??0)+(M8.g??0)+(M8.b??0)+(M8.w??0)>0.002),m=R0.house.aud,M0=R0.house.stage,n0=(m.dimmer??0)>0.002&&(m.r??0)+(m.g??0)+(m.b??0)>0.003,A8=(M0.dimmer??0)>0.002&&(M0.r??0)+(M0.g??0)+(M0.b??0)>0.003,J9=n0||A8;if(X0)X0.classList.toggle("is-on",j);if(O0)O0.classList.toggle("is-on",x);if(D0)D0.classList.toggle("is-on",J9);if(z0)z0.classList.toggle("is-on",n0);if(y0)y0.classList.toggle("is-on",A8);s?.querySelectorAll("[data-front-preset]").forEach((M8)=>{M8.classList.toggle("active",M8.getAttribute("data-front-preset")===R0.frontPreset)}),e?.querySelectorAll("[data-back-preset]").forEach((M8)=>{M8.classList.toggle("active",!R0.activeChase&&M8.getAttribute("data-back-preset")===R0.backPreset)}),L0?.querySelectorAll("[data-back-chase]").forEach((M8)=>{M8.classList.toggle("active",M8.getAttribute("data-back-chase")===R0.activeChase)}),G0?.querySelectorAll("[data-front-target]").forEach((M8)=>{M8.classList.toggle("active",M8.getAttribute("data-front-target")===String(R0.frontTarget))});let T8=R0.frontTarget==="all"?Math.round(R0.frontPars.reduce((M8,j7)=>M8+j7,0)/Math.max(1,R0.frontPars.length)*100):Math.round((R0.frontPars[R0.frontTarget]??0)*100);if(g0)g0.value=String(T8);if(f0)f0.textContent=`${T8}%`;K0?.querySelectorAll("[data-back-target]").forEach((M8)=>{M8.classList.toggle("active",M8.getAttribute("data-back-target")===String(R0.backTarget))});let g8=R0.backTarget==="all"?0:R0.backTarget,I8=R0.backLeds[g8]||{dimmer:0,r:0,g:0,b:0,w:1},v6=Math.round((I8.dimmer??0)*100),k9=Math.round((I8.r??0)*255),GQ=Math.round((I8.g??0)*255),VQ=Math.round((I8.b??0)*255),dJ=Math.round((I8.w??0)*255);if(t)t.value=String(v6);if(E0)E0.textContent=`${v6}%`;if(S)S.value=String(k9);if(Y0)Y0.textContent=String(k9);if(N0)N0.value=String(GQ);if(w0)w0.textContent=String(GQ);if(Q0)Q0.value=String(VQ);if(l0)l0.textContent=String(VQ);if(I0)I0.value=String(dJ);if(h0)h0.textContent=String(dJ);let S7=R0.houseTarget||"all";H0?.querySelectorAll("[data-house-target]").forEach((M8)=>{M8.classList.toggle("active",M8.getAttribute("data-house-target")===S7)});let RQ=S7==="all"?[m,M0]:[R0.house[S7]||m],Dq=S7==="all"?((m.dimmer??0)+(M0.dimmer??0))/2:RQ[0].dimmer??0,f$=S7==="all"?n0||!A8?m:M0:RQ[0],iU=Math.round(Dq*100),oU=Math.round((f$.r??1)*255),aU=Math.round((f$.g??0.945)*255),rU=Math.round((f$.b??0.863)*255);if(B)B.value=String(iU);if(n)n.textContent=`${iU}%`;if(W0)W0.value=String(oU);if(J0)J0.textContent=String(oU);if(s0)s0.value=String(aU);if(P0)P0.textContent=String(aU);if(C0)C0.value=String(rU);if(a0)a0.textContent=String(rU);v.forEach((M8)=>{let j7=parseFloat(M8.getAttribute("data-house-dim")||"0"),lJ=RQ.every((b$)=>Math.abs((b$.dimmer??0)-j7)<0.02);M8.classList.toggle("active",lJ)}),Z0?.querySelectorAll("[data-house-color]").forEach((M8)=>{let j7=M8.getAttribute("data-house-color"),lJ=(A0.houseColorPresets||[]).find((y7)=>y7.id===j7),b$=lJ&&RQ.every((y7)=>Math.abs(lJ.r-y7.r)<0.015&&Math.abs(lJ.g-y7.g)<0.015&&Math.abs(lJ.b-y7.b)<0.015);M8.classList.toggle("active",Boolean(b$))})}function M6(){let j=Math.round((F9.stageDimmer??0)*100),x=Math.round((F9.houseDimmer??0)*100);if($8)$8.value=String(j);if(r0)r0.textContent=`${j}%`;if(t0)t0.value=String(x);if(e0)e0.textContent=`${x}%`;B0.forEach((m)=>{let M0=parseFloat(m.getAttribute("data-simple-stage")||"0");m.classList.toggle("active",Math.abs(F9.stageDimmer-M0)<0.02)}),p0.forEach((m)=>{let M0=parseFloat(m.getAttribute("data-simple-house")||"0");m.classList.toggle("active",Math.abs(F9.houseDimmer-M0)<0.02)})}function l8({rebuildShadows:j=!0}={}){if(!A0||!u8)return;let x=Boolean($9&&L9&&A0.hasLedScreen),m=A0.hasDmxConsole?u8.applyState({timeOfDay:N9,blindsClosed:c8,screenEnabled:Boolean($9&&A0.hasLedScreen),screenHasVideo:x,dmxState:R0}):u8.applyState({stageDimmer:F9.stageDimmer,houseDimmer:F9.houseDimmer});if(m){if(K.toneMappingExposure=m.exposure,U.environmentIntensity=m.envIntensity,A0.hasHdri)V=m.hdriKey||"day",G=m.hdriRotationY??0,H=m.backgroundIntensity??1;D()}if(R0.activeChase&&u8.applyChase&&A0.hasDmxConsole){let M0=R0.chaseFrozen?R0.chaseFrozenSec:(performance.now()-R0.chaseStartTime)/1000;u8.applyChase(R0.activeChase,M0)}if(e8(),t6(),j)K.shadowMap.needsUpdate=!0;n8(3)}function e6(j){let x=(A0?.frontPresets||[]).find((m)=>m.id===j);if(!x)return;R0.frontPreset=x.id,R0.frontPars=[...x.values],h8(),l8({rebuildShadows:!1})}function JJ(j,x){let m=j8.clamp(x,0,1);if(R0.frontPreset=null,j==="all")R0.frontPars=[m,m,m,m];else{let M0=Math.max(0,Math.min(3,Number(j)));R0.frontPars[M0]=m}h8(),l8({rebuildShadows:!1})}function GJ(j){let x=(A0?.backPresets||[]).find((m)=>m.id===j);if(!x)return;R0.backPreset=x.id,R0.activeChase=null,R0.chaseFrozen=!1,R0.backLeds=x.leds.map((m)=>({...m})),h8(),l8({rebuildShadows:!1})}function Y6(j,x=!1,m=null){if(!j){R0.activeChase=null,R0.chaseFrozen=!1,h8(),l8({rebuildShadows:!1});return}if(R0.activeChase===j&&!x&&m===null){R0.activeChase=null,R0.chaseFrozen=!1,h8(),l8({rebuildShadows:!1});return}R0.backPreset=null,R0.activeChase=j,R0.chaseFrozen=Boolean(x),R0.chaseFrozenSec=m!==null?m:0,R0.chaseStartTime=m!==null?performance.now()-m*1000:performance.now(),h8(),l8({rebuildShadows:!1})}function VJ(j,x){R0.backPreset=null,R0.activeChase=null,R0.chaseFrozen=!1;let m=(M0)=>{if(x.dimmer!==void 0)M0.dimmer=j8.clamp(x.dimmer,0,1);if(x.r!==void 0)M0.r=j8.clamp(x.r,0,1);if(x.g!==void 0)M0.g=j8.clamp(x.g,0,1);if(x.b!==void 0)M0.b=j8.clamp(x.b,0,1);if(x.w!==void 0)M0.w=j8.clamp(x.w,0,1)};if(j==="all")R0.backLeds.forEach(m);else{let M0=Math.max(0,Math.min(5,Number(j)));m(R0.backLeds[M0])}h8(),l8({rebuildShadows:!1})}function QJ(j,x=null){let m=x||R0.houseTarget||"all",M0=(n0)=>{if(j.dimmer!==void 0)n0.dimmer=j8.clamp(j.dimmer,0,1);if(j.r!==void 0)n0.r=j8.clamp(j.r,0,1);if(j.g!==void 0)n0.g=j8.clamp(j.g,0,1);if(j.b!==void 0)n0.b=j8.clamp(j.b,0,1)};if(m==="all")M0(R0.house.aud),M0(R0.house.stage);else if(m==="aud"||m==="stage")M0(R0.house[m]);h8(),l8({rebuildShadows:!1})}function J6(j){if(j.stageDimmer!==void 0)F9.stageDimmer=j8.clamp(j.stageDimmer,0,1);if(j.houseDimmer!==void 0)F9.houseDimmer=j8.clamp(j.houseDimmer,0,1);M6(),l8({rebuildShadows:!1})}function N6(){if(!f)return;if(f.querySelectorAll("[data-camera]").forEach((j)=>{let x=!i0.active&&j.getAttribute("data-camera")===y9;j.classList.toggle("active",x)}),F0)F0.classList.toggle("active",i0.active),F0.setAttribute("aria-pressed",String(i0.active))}function Q6(){if(!b0||!o0||!c0||!Z8)return;let j=b0.offsetWidth>0?b0.offsetWidth+2:124,x=b0.offsetHeight>0?b0.offsetHeight+2:30,m=Math.max(4,j-2.5),M0=Math.max(4,x-2.5);o0.setAttribute("viewBox",`0 0 ${j} ${x}`),[c0,Z8].forEach((n0)=>{n0.setAttribute("x","1.25"),n0.setAttribute("y","1.25"),n0.setAttribute("width",String(m)),n0.setAttribute("height",String(M0)),n0.setAttribute("rx","8.5"),n0.setAttribute("ry","8.5")})}function $J(){if(b0)b0.classList.remove("is-anim-live"),delete b0.dataset.animProgress,b0.removeAttribute("title");if(o0)o0.remove();j0=null,b0=null,o0=null,c0=null,Z8=null,F8=0}function OQ(j,x,m=""){let M0=Math.max(0,Math.min(1,Number.isFinite(x)?x:0));if(!j||!f){$J();return}if(j!==j0){$J();let n0=f.querySelector(`[data-camera="${j}"]`);if(!n0)return;let A8="http://www.w3.org/2000/svg",J9=document.createElementNS(A8,"svg");J9.setAttribute("class","chip-progress-ring"),J9.setAttribute("aria-hidden","true");let T8=`anim-grad-${++b8}`,g8=document.createElementNS(A8,"defs"),I8=document.createElementNS(A8,"linearGradient");I8.setAttribute("id",T8),I8.setAttribute("x1","0%"),I8.setAttribute("y1","0%"),I8.setAttribute("x2","100%"),I8.setAttribute("y2","100%"),[["0%","#ff4d42"],["55%","#ff9944"],["100%","#ffd166"]].forEach(([GQ,VQ])=>{let dJ=document.createElementNS(A8,"stop");dJ.setAttribute("offset",GQ),dJ.setAttribute("stop-color",VQ),I8.appendChild(dJ)}),g8.appendChild(I8),J9.appendChild(g8);let v6=document.createElementNS(A8,"rect");v6.setAttribute("class","chip-progress-track"),J9.appendChild(v6);let k9=document.createElementNS(A8,"rect");if(k9.setAttribute("class","chip-progress-bar"),k9.setAttribute("pathLength","100"),k9.setAttribute("stroke-dasharray","100"),k9.setAttribute("stroke",`url(#${T8})`),J9.appendChild(k9),n0.classList.add("is-anim-live"),m)n0.setAttribute("title",m);n0.appendChild(J9),j0=j,b0=n0,o0=J9,c0=v6,Z8=k9,Q6()}if(F8=M0,Z8&&b0)Z8.style.strokeDashoffset=(100-M0*100).toFixed(2),b0.dataset.animProgress=M0.toFixed(3)}function z6({clearVeil:j=!0}={}){if(!i0.active)return;if(i0.active=!1,i0.frozen=!1,i0.fadeStartTime=-1,j)U8(0);$J(),N6(),K9()}function RJ(j){let x=A0?.animationShots;if(!x||x.length===0){z6();return}let m=x[i0.shotIndex%x.length],M0=Math.max(1000,(m.duration||6)*1000),n0=j-i0.shotStartTime;if(n0>=M0)i0.shotIndex=(i0.shotIndex+1)%x.length,i0.shotStartTime=j,i0.fadeStartTime=j,m=x[i0.shotIndex],n0=0;let A8=Math.max(1000,(m.duration||6)*1000),J9=Math.min(1,Math.max(0,n0/A8)),T8=m.type==="static"?0:XO(J9);if(OQ(m.cameraKey,J9,m.label),x9.set(m.fromPos[0],m.fromPos[1],m.fromPos[2]),j6.set(m.toPos[0],m.toPos[1],m.toPos[2]),R.position.lerpVectors(x9,j6,T8),m.arcOffset){let k9=Math.sin(Math.PI*J9);R.position.x+=m.arcOffset[0]*k9,R.position.y+=m.arcOffset[1]*k9,R.position.z+=m.arcOffset[2]*k9}x9.set(m.fromTarget[0],m.fromTarget[1],m.fromTarget[2]),j6.set(m.toTarget[0],m.toTarget[1],m.toTarget[2]),z.target.lerpVectors(x9,j6,T8);let g8=m.fromFov+(m.toFov-m.fromFov)*T8;if(Math.abs(g8-R.fov)>0.0001)R.fov=g8,R.updateProjectionMatrix();let I8=0;if(i0.fadeStartTime>=0){let k9=(j-i0.fadeStartTime)/ZO;if(k9<1)I8=Math.max(I8,(1-Kq(Math.max(0,k9)))*0.85);else i0.fadeStartTime=-1}let v6=A8-n0;if(v6<180){let k9=1-Math.max(0,v6)/180;I8=Math.max(I8,k9*0.85)}U8(I8)}function nU(j=0,x=null,m=!1){let M0=A0?.animationShots;if(!M0||M0.length===0)return;X8=null,P8=null,u0=!1,i0.active=!0,i0.frozen=Boolean(m),i0.shotIndex=(j%M0.length+M0.length)%M0.length;let n0=performance.now();if(x!==null&&Number.isFinite(x)){let A8=M0[i0.shotIndex],J9=Math.min(0.95,Math.max(0,x));i0.shotStartTime=n0-J9*A8.duration*1000,i0.fadeStartTime=-1,RJ(n0),U8(0)}else i0.shotStartTime=n0,i0.fadeStartTime=n0,RJ(n0);N6(),K9(),n8(4)}function j$(j){if(!A0)return;let x=A0.cameraPresets[j]?j:A0.defaultPreset,m=A0.cameraPresets[x];if(!m)return;if(X8=null,P8=null,u0=!1,y9=x,_8=m.orbit?"orbit":"camera",R.position.copy(m.pos),z.target.copy(m.target),R.fov=m.fov??33,R.updateProjectionMatrix(),_8==="camera")e9(R.position,m.target),A9();else z.update();DJ(),d8(),N6(),K9(),n8(3)}function HQ(j){if(!A0)return;let x=A0.cameraPresets[j];if(!x)return;z6(),P8=null,u0=!1,y9=j,_8=x.orbit?"orbit":"camera",N6(),K9(),X8={startTime:performance.now(),duration:750,fromPos:R.position.clone(),toPos:x.pos.clone(),fromTarget:z.target.clone(),toTarget:x.target.clone(),fromFov:R.fov,toFov:x.fov??33},n8(4)}function Yq(){if(L)L.textContent=`Залы · ${HJ.length}`;if(T)T.textContent=String(HJ.length);if(!w)return;w.innerHTML="";for(let j of HJ){let x=document.createElement("button");x.type="button",x.className="hall-option",x.setAttribute("role","menuitemradio"),x.setAttribute("data-hall-id",j.id),x.innerHTML=`
        <span class="hall-option-icon">${YO(j.iconType)}</span>
        <span class="hall-option-body">
          <span class="hall-option-title-row">
            <span class="hall-option-badge">${j.badge}</span>
            <span class="hall-option-name">${j.name}</span>
          </span>
          <span class="hall-option-meta">${j.meta}</span>
        </span>
        <span class="hall-option-check" aria-hidden="true">✓</span>
      `,x.addEventListener("click",()=>{if(m0(!1),!A0||A0.id!==j.id)y$(j.id,{updateUrl:!0})}),w.appendChild(x)}}function Nq(j){if(!f||!A0)return;if($J(),f.innerHTML="",F0=null,Object.entries(A0.cameraPresets).forEach(([x,m])=>{let M0=document.createElement("button");M0.type="button",M0.className=!i0.active&&x===j?"chip active":"chip",M0.setAttribute("data-camera",x),M0.textContent=m.label,M0.addEventListener("click",()=>{HQ(x)}),f.appendChild(M0)}),A0.animationShots?.length){let x=document.createElement("button");x.type="button",x.id="btn-animation",x.className=i0.active?"chip chip-anim chip-full active":"chip chip-anim chip-full",x.setAttribute("aria-pressed",String(i0.active)),x.textContent="Анимация",x.addEventListener("click",()=>{if(i0.active)if(z6(),_8==="camera")j$(y9);else n8(2);else nU(0)}),f.appendChild(x),F0=x}}function y$(j,{camKey:x=null,lightKey:m=null,envKey:M0=null,blindsKey:n0=null,updateUrl:A8=!1}={}){let J9=Jq(j);if(X8=null,P8=null,u0=!1,z6(),$J(),s8(),u8)u8.dispose(),u8=null;if(A0=J9,u8=A0.build(U),U.add(u8.root),z.minDistance=A0.controls?.minDistance??0.8,z.maxDistance=A0.controls?.maxDistance??32,C)C.textContent=A0.name;if(I)I.textContent=A0.subtitle;if(document.title=`${A0.name} — 3D-макет`,w)w.querySelectorAll("[data-hall-id]").forEach((g8)=>{let I8=g8.getAttribute("data-hall-id")===A0.id;g8.classList.toggle("active",I8),g8.setAttribute("aria-checked",String(I8))});if(p)p.classList.toggle("is-hidden",!A0.hasWindows);if(k8)k8.classList.toggle("is-hidden",!A0.hasLedScreen);if($9=!1,L9=null,P=0,d=!0,o=!0,$0)$0.value="";if(V8(""),R0=Uq(A0),F9=Zq(),m==="house")R0.house.aud.dimmer=1,R0.house.stage.dimmer=1,F9={stageDimmer:0,houseDimmer:1};else if(m==="stage"){let g8=(A0.backPresets||[]).find((I8)=>I8.id==="white")||A0.backPresets?.[0];if(R0.frontPars=[0.85,0.85,0.85,0.85],R0.frontPreset=null,R0.backPreset=g8?.id||"white",g8)R0.backLeds=g8.leds.map((I8)=>({...I8}));R0.house.aud.dimmer=0,R0.house.stage.dimmer=0,F9={stageDimmer:1,houseDimmer:0}}else if(m==="both"){let g8=(A0.backPresets||[]).find((I8)=>I8.id==="white")||A0.backPresets?.[0];if(R0.frontPars=[0.85,0.85,0.85,0.85],R0.frontPreset=null,R0.backPreset=g8?.id||"white",g8)R0.backLeds=g8.leds.map((I8)=>({...I8}));R0.house.aud.dimmer=0.85,R0.house.stage.dimmer=0.85,F9={stageDimmer:1,houseDimmer:0.85}}if(R6(),A0.hasDmxConsole)s9(m==="stage"?"front":"house");let T8=x&&A0.cameraPresets[x]?x:A0.defaultPreset;if(y9=T8,M0==="day_blackout")N9="day",c8=!0;else if(M0==="night_blackout")N9="night",c8=!0;else if(M0==="night")N9="night",c8=!1;else N9="day",c8=!1;if(n0!==null&&n0!==void 0){let g8=String(n0).toLowerCase();if(["1","true","closed","down"].includes(g8))c8=!0;else if(["0","false","open","up"].includes(g8))c8=!1}if(V=N9==="night"?"night":"day",A0.hasHdri)_("day"),_("night");if(Nq(T8),v9(),l8({rebuildShadows:!0}),j$(T8),A8){let g8=new URL(window.location.href);g8.searchParams.set("hall",A0.id),g8.searchParams.delete("cam"),window.history.replaceState({},"",g8.toString())}}window.__HALL_STATS__=()=>({hallId:A0?A0.id:null,calls:K.info.render.calls,triangles:K.info.render.triangles,geometries:K.info.memory.geometries,textures:K.info.memory.textures,programs:K.info.programs?K.info.programs.length:0,pixelRatio:K.getPixelRatio(),hasCss3dIframe:Boolean(g),iframeSrc:g?g.src:null,iframeVisible:Boolean(i?.visible)}),window.__LIST_HALLS__=()=>HJ.map((j)=>({id:j.id,name:j.name,shortName:j.shortName})),window.__SWITCH_HALL__=(j,x={})=>y$(j,{updateUrl:!1,...x}),window.__SELECT_PRESET__=(j,x=!0)=>{if(z6(),x)j$(j);else HQ(j)},window.__SET_CAMERA__=(j,x,m=35)=>{z6(),X8=null,_8="orbit",R.position.set(j[0],j[1],j[2]),z.target.set(x[0],x[1],x[2]),R.fov=m,R.updateProjectionMatrix(),z.update(),DJ(),d8(),K9(),n8(3)},window.__SET_ENV_MODE__=(j)=>{if(j==="day")N9="day";else if(j==="night")N9="night";else if(j==="day_open")N9="day",c8=!1;else if(j==="day_blackout")N9="day",c8=!0;else if(j==="night_blackout")N9="night",c8=!0;else return;v9(),l8({rebuildShadows:!0})},window.__SET_BLINDS__=(j)=>{c8=Boolean(j),v9(),l8({rebuildShadows:!0})},window.__GET_ENV_STATE__=()=>({timeOfDay:N9,blindsClosed:c8}),window.__SET_FRONT_PRESET__=(j)=>e6(j),window.__SET_FRONT_PAR__=(j,x)=>JJ(j,x),window.__SET_BACK_PRESET__=(j)=>GJ(j),window.__SET_BACK_CHASE__=(j,x=!1,m=0.8)=>Y6(j,x,m),window.__SET_BACK_LED__=(j,x)=>VJ(j,x),window.__SET_HOUSE_LIGHT__=(j,x=null)=>QJ(j,x),window.__SET_SIMPLE_LIGHT__=(j)=>J6(j),window.__GET_CUTAWAY_STATE__=()=>u8?.getCutawayState?u8.getCutawayState():null,window.__GET_DMX_STATE__=()=>A0?.hasDmxConsole?JSON.parse(JSON.stringify(R0)):{...F9},window.__SET_SCREEN__=(j,x="")=>{if($9=Boolean(j),!$9)L9=null,P=0,V8("");else if(x){let m=$q(x);if(m){if(L9=m.videoId,P=m.startSeconds,$0)$0.value=x;V8(`Видео подключено: ${m.videoId}`,"ok")}else V8("Некорректная ссылка YouTube","error")}l8({rebuildShadows:!0})},window.__SET_ANIMATION__=(j,x=0,m=0.5,M0=!1)=>{if(!j){z6(),n8(2);return}nU(x,m,M0)},window.__RIG_STEP__=(j,x=0.35)=>Z9(j,x),window.__GET_RIG_STATE__=()=>({viewportMode:_8,preset:y9,pos:R.position.toArray(),target:z.target.toArray(),fov:R.fov,yaw:G8,pitch:K8,maskVisible:v8?!v8.classList.contains("is-hidden"):!1,dockVisible:H8?!H8.classList.contains("is-hidden"):!1,hdriLoaded:Boolean(E[V]),hdriKey:V,backgroundSet:Boolean(U.background),animActive:i0.active,animCameraKey:j0,animProgress:F8}),window.__WAIT_HDRI__=()=>{if(!A0?.hasHdri)return Promise.resolve(!0);return _(V).then((j)=>Boolean(j))},window.__GET_CAM_POS__=()=>R.position.toArray(),Yq();let MJ=new URLSearchParams(window.location.search),Xq=MJ.get("hall")||HJ[0].id,Wq=MJ.get("cam"),Eq=MJ.get("light")||EO(MJ.get("mood")),Fq=MJ.get("env"),Oq=MJ.get("blinds");if(y$(Xq,{camKey:Wq,lightKey:Eq,envKey:Fq,blindsKey:Oq,updateUrl:!1}),MJ.get("clean")==="1")for(let j of["hud-header","control-panel","hud-footer"]){let x=document.getElementById(j);if(x)x.style.display="none"}if(M)M.addEventListener("click",(j)=>{j.stopPropagation();let x=k?.classList.contains("is-closed");m0(Boolean(x))});document.addEventListener("click",(j)=>{if(!b||!k||k.classList.contains("is-closed"))return;if(!b.contains(j.target))m0(!1)}),document.addEventListener("keydown",(j)=>{if(j.key==="Escape")m0(!1)}),z.addEventListener("start",()=>{if(_8!=="orbit")return;X8=null,z6(),f8=!0,n8(1)}),z.addEventListener("end",()=>{f8=!1,n8(1)}),z.addEventListener("change",()=>{if(_8==="orbit")n8(2)}),J.addEventListener("pointerdown",(j)=>{if(_8!=="camera"||i0.active||j.button!==0)return;X8=null,u0=!0,x8=j.clientX,Y8=j.clientY;try{J.setPointerCapture(j.pointerId)}catch{}}),J.addEventListener("pointermove",(j)=>{if(_8==="camera"&&u0&&!i0.active){let x=j.clientX-x8,m=j.clientY-Y8;x8=j.clientX,Y8=j.clientY;let M0=R.fov/45*0.0032;G8+=x*M0,K8=j8.clamp(K8+m*M0,-1.25,1.25),A9(),d8(),n8(2);return}if(f8)n8(1)},{passive:!0});function sU(j){if(!u0)return;if(u0=!1,j&&j.pointerId!==void 0)try{J.releasePointerCapture(j.pointerId)}catch{}}if(J.addEventListener("pointerup",sU),J.addEventListener("pointercancel",sU),J.addEventListener("wheel",(j)=>{if(_8==="camera"&&!i0.active){j.preventDefault(),X8=null,R.fov=j8.clamp(R.fov+j.deltaY*0.03,C7,P7),R.updateProjectionMatrix(),X9(),n8(2);return}n8(1)},{passive:!1}),o8.forEach((j)=>{let x=j.getAttribute("data-rig-action");if(!x)return;let m=(n0)=>{n0.preventDefault(),X8=null,P8=x,z9=performance.now(),j.classList.add("is-pressed"),Z9(x,0.12),n8(2)},M0=()=>{if(P8===x)P8=null;j.classList.remove("is-pressed")};j.addEventListener("pointerdown",m),j.addEventListener("pointerup",M0),j.addEventListener("pointerleave",M0),j.addEventListener("pointercancel",M0)}),Y9)Y9.addEventListener("input",()=>{if(_8!=="camera"||i0.active)return;X8=null;let j=parseFloat(Y9.value),x=Number.isFinite(j)?C7+P7-j:45;R.fov=j8.clamp(x,C7,P7),R.updateProjectionMatrix(),X9(),n8(2)});if(G6)G6.addEventListener("click",()=>{if(!A0)return;HQ(y9)});if(h.forEach((j)=>{j.addEventListener("click",()=>{let x=j.getAttribute("data-time-of-day");if(x!=="day"&&x!=="night")return;N9=x,v9(),l8({rebuildShadows:!0})})}),l)l.addEventListener("click",()=>{c8=!c8,v9(),l8({rebuildShadows:!0})});if(c.forEach((j)=>{j.addEventListener("click",()=>{let x=j.getAttribute("data-dmx-tab");if(x)s9(x)})}),g0)g0.addEventListener("input",()=>{JJ(R0.frontTarget,Number(g0.value)/100)});let w7=(j,x,m)=>{if(!j)return;j.addEventListener("input",()=>{VJ(R0.backTarget,{[x]:Number(j.value)/m})})};w7(t,"dimmer",100),w7(S,"r",255),w7(N0,"g",255),w7(Q0,"b",255),w7(I0,"w",255),v.forEach((j)=>{j.addEventListener("click",()=>{QJ({dimmer:parseFloat(j.getAttribute("data-house-dim")||"0")})})});let DQ=(j,x,m)=>{if(!j)return;j.addEventListener("input",()=>{QJ({[x]:Number(j.value)/m})})};if(DQ(B,"dimmer",100),DQ(W0,"r",255),DQ(s0,"g",255),DQ(C0,"b",255),B0.forEach((j)=>{j.addEventListener("click",()=>{J6({stageDimmer:parseFloat(j.getAttribute("data-simple-stage")||"0")})})}),$8)$8.addEventListener("input",()=>{J6({stageDimmer:Number($8.value)/100})});if(p0.forEach((j)=>{j.addEventListener("click",()=>{J6({houseDimmer:parseFloat(j.getAttribute("data-simple-house")||"0")})})}),t0)t0.addEventListener("input",()=>{J6({houseDimmer:Number(t0.value)/100})});if(u.forEach((j)=>{j.addEventListener("click",()=>{let x=j.getAttribute("data-screen-power")==="on";if($9===x)return;if($9=x,!$9)V8("");l8({rebuildShadows:!0})})}),q0)q0.addEventListener("submit",(j)=>{j.preventDefault();let x=$0?.value||"",m=$q(x);if(!m){V8("Вставьте корректную ссылку YouTube или 11-символьный ID.","error");return}$9=!0,L9=m.videoId,P=m.startSeconds,V8(`Воспроизводится: ${m.videoId}`,"ok"),l8({rebuildShadows:!0})});if(T0)T0.addEventListener("click",()=>{if(!g)return;d=!d,n9(d?"playVideo":"pauseVideo"),B9()});if(Q8)Q8.addEventListener("click",()=>{if(!g)return;o=!o,n9(o?"mute":"unMute"),B9()});if(j9)j9.addEventListener("click",()=>{if(!A0)return;HQ(A0.defaultPreset)});if(V6&&M9)V6.addEventListener("click",()=>{let j=M9.classList.toggle("is-collapsed");V6.setAttribute("aria-expanded",String(!j))});J.addEventListener("webglcontextlost",(j)=>{if(j.preventDefault(),W8!==null)cancelAnimationFrame(W8),W8=null;cU("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function Hq(){let{innerWidth:j,innerHeight:x}=window;if(R.aspect=j/x,R.updateProjectionMatrix(),K.setSize(j,x),X)X.setSize(j,x);if(i0.active&&b0)Q6();n8(2)}window.addEventListener("resize",Hq);function v$(j){if(W8=null,t8&&j-r8<r6){W8=requestAnimationFrame(v$);return}if(r8=j,P8&&_8==="camera"&&!i0.active){let M0=Math.min(0.08,Math.max(0.008,(j-z9)/1000));z9=j,Z9(P8,M0)}if(i0.active){if(!i0.frozen)RJ(j)}else if(X8){let M0=Math.min(1,(j-X8.startTime)/X8.duration),n0=Kq(M0);R.position.lerpVectors(X8.fromPos,X8.toPos,n0),z.target.lerpVectors(X8.fromTarget,X8.toTarget,n0);let A8=X8.fromFov+(X8.toFov-X8.fromFov)*n0;if(Math.abs(A8-R.fov)>0.0001)R.fov=A8,R.updateProjectionMatrix(),X9();if(_8==="camera")e9(R.position,z.target),A9();if(M0>=1)X8=null}let x=q6();if(x)u8.applyChase(R0.activeChase,(j-R0.chaseStartTime)/1000);if(c9.copy(R.position),A7.copy(z.target),i0.active)R.lookAt(z.target),R.updateMatrixWorld();else if(_8==="camera"){if(!X8)A9()}else z.update();if(DJ(),d8(),K.render(U,R),X&&i)Y.position.copy(R.position).multiplyScalar(a6),Y.quaternion.copy(R.quaternion),Y.fov=R.fov,Y.aspect=R.aspect,Y.near=R.near*a6,Y.far=R.far*a6,Y.updateProjectionMatrix(),X.render(q,Y);if(!t8){t8=!0;let M0=document.getElementById("loading-overlay");if(M0)M0.classList.add("is-hidden")}let m=!i0.active&&_8==="orbit"&&(c9.distanceToSquared(R.position)>0.0000001||A7.distanceToSquared(z.target)>0.0000001);if(a8>0)a8-=1;if(i0.active&&!i0.frozen||X8||P8||x||m||a8>0)W8=requestAnimationFrame(v$)}n8(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",qq);else qq();

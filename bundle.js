var tZ="172",i6={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},o6={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},eZ=0,d$=1,JU=2;var l$=1,zQ=2,N6=3,a6=0,A9=1,$9=2,W6=0,T7=1,c$=2,n$=3,s$=4,QU=5,nJ=100,$U=101,KU=102,ZU=103,UU=104,qU=200,YU=201,NU=202,WU=203,XU=204,EU=205,FU=206,OU=207,HU=208,GU=209,DU=210,VU=211,RU=212,MU=213,zU=214,kQ=0,_Q=1,IQ=2,w7=3,LQ=4,BQ=5,CQ=6,PQ=7,kU=0,_U=1,IU=2,S6=0,LU=1,BU=2,CU=3,AQ=4,PU=5,AU=6,TU=7;var sJ=301,EJ=302,iJ=303,TQ=304,S7=306,j7=1000,FJ=1001,wU=1002,oJ=1003,SU=1004;var y7=1005;var X6=1006,wQ=1007;var aJ=1008;var r6=1009,jU=1010,yU=1011,v7=1012,i$=1013,rJ=1014,n9=1015,E6=1016,o$=1017,a$=1018,tJ=1020,vU=35902,fU=1021,xU=1022,F6=1023,bU=1024,hU=1025,SQ=1026,f7=1027,gU=1028,r$=1029,pU=1030,t$=1031;var e$=1033,jQ=33776,yQ=33777,vQ=33778,fQ=33779,JK=35840,QK=35841,$K=35842,KK=35843,ZK=36196,UK=37492,qK=37496,YK=37808,NK=37809,WK=37810,XK=37811,EK=37812,FK=37813,OK=37814,HK=37815,GK=37816,DK=37817,VK=37818,RK=37819,MK=37820,zK=37821,xQ=36492,kK=36494,_K=36495,mU=36283,IK=36284,LK=36285,BK=36286;var uU=3201;var dU=0,lU=1,OJ="",O6="srgb",HJ="srgb-linear",CK="linear",f8="srgb";var cU=512,nU=513,sU=514,PK=515,iU=516,oU=517,aU=518,rU=519;var AK="300 es",tU=2000;class j6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let K=this._listeners[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,U=K.length;Z<U;Z++)K[Z].call(this,J);J.target=null}}}var R9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],PZ=1234567,k7=Math.PI/180,WJ=180/Math.PI;function GJ(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(R9[J&255]+R9[J>>8&255]+R9[J>>16&255]+R9[J>>24&255]+"-"+R9[Q&255]+R9[Q>>8&255]+"-"+R9[Q>>16&15|64]+R9[Q>>24&255]+"-"+R9[$&63|128]+R9[$>>8&255]+"-"+R9[$>>16&255]+R9[$>>24&255]+R9[K&255]+R9[K>>8&255]+R9[K>>16&255]+R9[K>>24&255]).toLowerCase()}function q8(J,Q,$){return Math.max(Q,Math.min($,J))}function TK(J,Q){return(J%Q+Q)%Q}function u5(J,Q,$,K,Z){return K+(J-Q)*(Z-K)/($-Q)}function d5(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function _7(J,Q,$){return(1-$)*J+$*Q}function l5(J,Q,$,K){return _7(J,Q,1-Math.exp(-$*K))}function c5(J,Q=1){return Q-Math.abs(TK(J,Q*2)-Q)}function n5(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function s5(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function i5(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function o5(J,Q){return J+Math.random()*(Q-J)}function a5(J){return J*(0.5-Math.random())}function r5(J){if(J!==void 0)PZ=J;let Q=PZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function t5(J){return J*k7}function e5(J){return J*WJ}function Jq(J){return(J&J-1)===0&&J!==0}function Qq(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function $q(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function Kq(J,Q,$,K,Z){let{cos:U,sin:q}=Math,Y=U($/2),W=q($/2),N=U((Q+K)/2),X=q((Q+K)/2),F=U((Q-K)/2),E=q((Q-K)/2),O=U((K-Q)/2),D=q((K-Q)/2);switch(Z){case"XYX":J.set(Y*X,W*F,W*E,Y*N);break;case"YZY":J.set(W*E,Y*X,W*F,Y*N);break;case"ZXZ":J.set(W*F,W*E,Y*X,Y*N);break;case"XZX":J.set(Y*X,W*D,W*O,Y*N);break;case"YXY":J.set(W*O,Y*X,W*D,Y*N);break;case"ZYZ":J.set(W*D,W*O,Y*X,Y*N);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function uJ(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function P9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var j8={DEG2RAD:k7,RAD2DEG:WJ,generateUUID:GJ,clamp:q8,euclideanModulo:TK,mapLinear:u5,inverseLerp:d5,lerp:_7,damp:l5,pingpong:c5,smoothstep:n5,smootherstep:s5,randInt:i5,randFloat:o5,randFloatSpread:a5,seededRandom:r5,degToRad:t5,radToDeg:e5,isPowerOfTwo:Jq,ceilPowerOfTwo:Qq,floorPowerOfTwo:$q,setQuaternionFromProperEuler:Kq,normalize:P9,denormalize:uJ};class R0{constructor(J=0,Q=0){R0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=q8(this.x,J.x,Q.x),this.y=q8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=q8(this.x,J,Q),this.y=q8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(q8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(q8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,U=this.y-J.y;return this.x=Z*$-U*K+J.x,this.y=Z*K+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class U8{constructor(J,Q,$,K,Z,U,q,Y,W){if(U8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,q,Y,W)}set(J,Q,$,K,Z,U,q,Y,W){let N=this.elements;return N[0]=J,N[1]=K,N[2]=q,N[3]=Q,N[4]=Z,N[5]=Y,N[6]=$,N[7]=U,N[8]=W,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],q=$[3],Y=$[6],W=$[1],N=$[4],X=$[7],F=$[2],E=$[5],O=$[8],D=K[0],V=K[3],H=K[6],G=K[1],_=K[4],R=K[7],k=K[2],P=K[5],L=K[8];return Z[0]=U*D+q*G+Y*k,Z[3]=U*V+q*_+Y*P,Z[6]=U*H+q*R+Y*L,Z[1]=W*D+N*G+X*k,Z[4]=W*V+N*_+X*P,Z[7]=W*H+N*R+X*L,Z[2]=F*D+E*G+O*k,Z[5]=F*V+E*_+O*P,Z[8]=F*H+E*R+O*L,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],q=J[5],Y=J[6],W=J[7],N=J[8];return Q*U*N-Q*q*W-$*Z*N+$*q*Y+K*Z*W-K*U*Y}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],q=J[5],Y=J[6],W=J[7],N=J[8],X=N*U-q*W,F=q*Y-N*Z,E=W*Z-U*Y,O=Q*X+$*F+K*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/O;return J[0]=X*D,J[1]=(K*W-N*$)*D,J[2]=(q*$-K*U)*D,J[3]=F*D,J[4]=(N*Q-K*Y)*D,J[5]=(K*Z-q*Q)*D,J[6]=E*D,J[7]=($*Y-W*Q)*D,J[8]=(U*Q-$*Z)*D,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,U,q){let Y=Math.cos(Z),W=Math.sin(Z);return this.set($*Y,$*W,-$*(Y*U+W*q)+U+J,-K*W,K*Y,-K*(-W*U+Y*q)+q+Q,0,0,1),this}scale(J,Q){return this.premultiply(G$.makeScale(J,Q)),this}rotate(J){return this.premultiply(G$.makeRotation(-J)),this}translate(J,Q){return this.premultiply(G$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var G$=new U8;function wK(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function B7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function eU(){let J=B7("canvas");return J.style.display="block",J}var AZ={};function DJ(J){if(J in AZ)return;AZ[J]=!0,console.warn(J)}function J1(J,Q,$){return new Promise(function(K,Z){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:K()}}setTimeout(U,$)})}function Q1(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function $1(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var TZ=new U8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),wZ=new U8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Zq(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,U,q){if(this.enabled===!1||U===q||!U||!q)return Z;if(this.spaces[U].transfer==="srgb")Z.r=T6(Z.r),Z.g=T6(Z.g),Z.b=T6(Z.b);if(this.spaces[U].primaries!==this.spaces[q].primaries)Z.applyMatrix3(this.spaces[U].toXYZ),Z.applyMatrix3(this.spaces[q].fromXYZ);if(this.spaces[q].transfer==="srgb")Z.r=lJ(Z.r),Z.g=lJ(Z.g),Z.b=lJ(Z.b);return Z},fromWorkingColorSpace:function(Z,U){return this.convert(Z,this.workingColorSpace,U)},toWorkingColorSpace:function(Z,U){return this.convert(Z,U,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getLuminanceCoefficients:function(Z,U=this.workingColorSpace){return Z.fromArray(this.spaces[U].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,U,q){return Z.copy(this.spaces[U].toXYZ).multiply(this.spaces[q].fromXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:TZ,fromXYZ:wZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:TZ,fromXYZ:wZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var D8=Zq();function T6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function lJ(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var wJ;class SK{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(wJ===void 0)wJ=B7("canvas");wJ.width=J.width,wJ.height=J.height;let $=wJ.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=wJ}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=B7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let U=0;U<Z.length;U++)Z[U]=T6(Z[U]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(T6(Q[$]/255)*255);else Q[$]=T6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var Uq=0;class bQ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uq++}),this.uuid=GJ(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let U=0,q=K.length;U<q;U++)if(K[U].isDataTexture)Z.push(D$(K[U].image));else Z.push(D$(K[U]))}else Z=D$(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function D$(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return SK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var qq=0;class D9 extends j6{constructor(J=D9.DEFAULT_IMAGE,Q=D9.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,U=1008,q=1023,Y=1009,W=D9.DEFAULT_ANISOTROPY,N=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:qq++}),this.uuid=GJ(),this.name="",this.source=new bQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=U,this.anisotropy=W,this.format=q,this.internalFormat=null,this.type=Y,this.offset=new R0(0,0),this.repeat=new R0(1,1),this.center=new R0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=N,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}D9.DEFAULT_IMAGE=null;D9.DEFAULT_MAPPING=300;D9.DEFAULT_ANISOTROPY=1;class T8{constructor(J=0,Q=0,$=0,K=1){T8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K+U[12]*Z,this.y=U[1]*Q+U[5]*$+U[9]*K+U[13]*Z,this.z=U[2]*Q+U[6]*$+U[10]*K+U[14]*Z,this.w=U[3]*Q+U[7]*$+U[11]*K+U[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,U=0.01,q=0.1,Y=J.elements,W=Y[0],N=Y[4],X=Y[8],F=Y[1],E=Y[5],O=Y[9],D=Y[2],V=Y[6],H=Y[10];if(Math.abs(N-F)<0.01&&Math.abs(X-D)<0.01&&Math.abs(O-V)<0.01){if(Math.abs(N+F)<0.1&&Math.abs(X+D)<0.1&&Math.abs(O+V)<0.1&&Math.abs(W+E+H-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let _=(W+1)/2,R=(E+1)/2,k=(H+1)/2,P=(N+F)/4,L=(X+D)/4,I=(O+V)/4;if(_>R&&_>k)if(_<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(_),K=P/$,Z=L/$;else if(R>k)if(R<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(R),$=P/K,Z=I/K;else if(k<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(k),$=L/Z,K=I/Z;return this.set($,K,Z,Q),this}let G=Math.sqrt((V-O)*(V-O)+(X-D)*(X-D)+(F-N)*(F-N));if(Math.abs(G)<0.001)G=1;return this.x=(V-O)/G,this.y=(X-D)/G,this.z=(F-N)/G,this.w=Math.acos((W+E+H-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=q8(this.x,J.x,Q.x),this.y=q8(this.y,J.y,Q.y),this.z=q8(this.z,J.z,Q.z),this.w=q8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=q8(this.x,J,Q),this.y=q8(this.y,J,Q),this.z=q8(this.z,J,Q),this.w=q8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(q8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jK extends j6{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new T8(0,0,J,Q),this.scissorTest=!1,this.viewport=new T8(0,0,J,Q);let K={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let Z=new D9(K,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);Z.flipY=!1,Z.generateMipmaps=$.generateMipmaps,Z.internalFormat=$.internalFormat,this.textures=[];let U=$.count;for(let q=0;q<U;q++)this.textures[q]=Z.clone(),this.textures[q].isRenderTargetTexture=!0,this.textures[q].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,Z=this.textures.length;K<Z;K++)this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,K=J.textures.length;$<K;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new bQ(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class y6 extends jK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class hQ extends D9{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class yK extends D9{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class m9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,U,q){let Y=$[K+0],W=$[K+1],N=$[K+2],X=$[K+3],F=Z[U+0],E=Z[U+1],O=Z[U+2],D=Z[U+3];if(q===0){J[Q+0]=Y,J[Q+1]=W,J[Q+2]=N,J[Q+3]=X;return}if(q===1){J[Q+0]=F,J[Q+1]=E,J[Q+2]=O,J[Q+3]=D;return}if(X!==D||Y!==F||W!==E||N!==O){let V=1-q,H=Y*F+W*E+N*O+X*D,G=H>=0?1:-1,_=1-H*H;if(_>Number.EPSILON){let k=Math.sqrt(_),P=Math.atan2(k,H*G);V=Math.sin(V*P)/k,q=Math.sin(q*P)/k}let R=q*G;if(Y=Y*V+F*R,W=W*V+E*R,N=N*V+O*R,X=X*V+D*R,V===1-q){let k=1/Math.sqrt(Y*Y+W*W+N*N+X*X);Y*=k,W*=k,N*=k,X*=k}}J[Q]=Y,J[Q+1]=W,J[Q+2]=N,J[Q+3]=X}static multiplyQuaternionsFlat(J,Q,$,K,Z,U){let q=$[K],Y=$[K+1],W=$[K+2],N=$[K+3],X=Z[U],F=Z[U+1],E=Z[U+2],O=Z[U+3];return J[Q]=q*O+N*X+Y*E-W*F,J[Q+1]=Y*O+N*F+W*X-q*E,J[Q+2]=W*O+N*E+q*F-Y*X,J[Q+3]=N*O-q*X-Y*F-W*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:U}=J,q=Math.cos,Y=Math.sin,W=q($/2),N=q(K/2),X=q(Z/2),F=Y($/2),E=Y(K/2),O=Y(Z/2);switch(U){case"XYZ":this._x=F*N*X+W*E*O,this._y=W*E*X-F*N*O,this._z=W*N*O+F*E*X,this._w=W*N*X-F*E*O;break;case"YXZ":this._x=F*N*X+W*E*O,this._y=W*E*X-F*N*O,this._z=W*N*O-F*E*X,this._w=W*N*X+F*E*O;break;case"ZXY":this._x=F*N*X-W*E*O,this._y=W*E*X+F*N*O,this._z=W*N*O+F*E*X,this._w=W*N*X-F*E*O;break;case"ZYX":this._x=F*N*X-W*E*O,this._y=W*E*X+F*N*O,this._z=W*N*O-F*E*X,this._w=W*N*X+F*E*O;break;case"YZX":this._x=F*N*X+W*E*O,this._y=W*E*X+F*N*O,this._z=W*N*O-F*E*X,this._w=W*N*X-F*E*O;break;case"XZY":this._x=F*N*X-W*E*O,this._y=W*E*X-F*N*O,this._z=W*N*O+F*E*X,this._w=W*N*X+F*E*O;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],U=Q[1],q=Q[5],Y=Q[9],W=Q[2],N=Q[6],X=Q[10],F=$+q+X;if(F>0){let E=0.5/Math.sqrt(F+1);this._w=0.25/E,this._x=(N-Y)*E,this._y=(Z-W)*E,this._z=(U-K)*E}else if($>q&&$>X){let E=2*Math.sqrt(1+$-q-X);this._w=(N-Y)/E,this._x=0.25*E,this._y=(K+U)/E,this._z=(Z+W)/E}else if(q>X){let E=2*Math.sqrt(1+q-$-X);this._w=(Z-W)/E,this._x=(K+U)/E,this._y=0.25*E,this._z=(Y+N)/E}else{let E=2*Math.sqrt(1+X-$-q);this._w=(U-K)/E,this._x=(Z+W)/E,this._y=(Y+N)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(q8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,q=Q._x,Y=Q._y,W=Q._z,N=Q._w;return this._x=$*N+U*q+K*W-Z*Y,this._y=K*N+U*Y+Z*q-$*W,this._z=Z*N+U*W+$*Y-K*q,this._w=U*N-$*q-K*Y-Z*W,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,K=this._y,Z=this._z,U=this._w,q=U*J._w+$*J._x+K*J._y+Z*J._z;if(q<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,q=-q;else this.copy(J);if(q>=1)return this._w=U,this._x=$,this._y=K,this._z=Z,this;let Y=1-q*q;if(Y<=Number.EPSILON){let E=1-Q;return this._w=E*U+Q*this._w,this._x=E*$+Q*this._x,this._y=E*K+Q*this._y,this._z=E*Z+Q*this._z,this.normalize(),this}let W=Math.sqrt(Y),N=Math.atan2(W,q),X=Math.sin((1-Q)*N)/W,F=Math.sin(Q*N)/W;return this._w=U*X+this._w*F,this._x=$*X+this._x*F,this._y=K*X+this._y*F,this._z=Z*X+this._z*F,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(J=0,Q=0,$=0){A.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(SZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(SZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,U=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*U,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*U,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,U=J.y,q=J.z,Y=J.w,W=2*(U*K-q*$),N=2*(q*Q-Z*K),X=2*(Z*$-U*Q);return this.x=Q+Y*W+U*X-q*N,this.y=$+Y*N+q*W-Z*X,this.z=K+Y*X+Z*N-U*W,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=q8(this.x,J.x,Q.x),this.y=q8(this.y,J.y,Q.y),this.z=q8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=q8(this.x,J,Q),this.y=q8(this.y,J,Q),this.z=q8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(q8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,U=Q.x,q=Q.y,Y=Q.z;return this.x=K*Y-Z*q,this.y=Z*U-$*Y,this.z=$*q-K*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return V$.copy(this).projectOnVector(J),this.sub(V$)}reflect(J){return this.sub(V$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(q8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var V$=new A,SZ=new m9;class VJ{constructor(J=new A(1/0,1/0,1/0),Q=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(r9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(r9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=r9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0)for(let U=0,q=Z.count;U<q;U++){if(J.isMesh===!0)J.getVertexPosition(U,r9);else r9.fromBufferAttribute(Z,U);r9.applyMatrix4(J.matrixWorld),this.expandByPoint(r9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();t7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();t7.copy($.boundingBox)}t7.applyMatrix4(J.matrixWorld),this.union(t7)}}let K=J.children;for(let Z=0,U=K.length;Z<U;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,r9),r9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(D7),e7.subVectors(this.max,D7),SJ.subVectors(J.a,D7),jJ.subVectors(J.b,D7),yJ.subVectors(J.c,D7),u6.subVectors(jJ,SJ),d6.subVectors(yJ,jJ),UJ.subVectors(SJ,yJ);let Q=[0,-u6.z,u6.y,0,-d6.z,d6.y,0,-UJ.z,UJ.y,u6.z,0,-u6.x,d6.z,0,-d6.x,UJ.z,0,-UJ.x,-u6.y,u6.x,0,-d6.y,d6.x,0,-UJ.y,UJ.x,0];if(!R$(Q,SJ,jJ,yJ,e7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!R$(Q,SJ,jJ,yJ,e7))return!1;return JQ.crossVectors(u6,d6),Q=[JQ.x,JQ.y,JQ.z],R$(Q,SJ,jJ,yJ,e7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,r9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(r9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return _6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),_6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),_6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),_6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),_6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),_6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),_6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),_6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(_6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var _6=[new A,new A,new A,new A,new A,new A,new A,new A],r9=new A,t7=new VJ,SJ=new A,jJ=new A,yJ=new A,u6=new A,d6=new A,UJ=new A,D7=new A,e7=new A,JQ=new A,qJ=new A;function R$(J,Q,$,K,Z){for(let U=0,q=J.length-3;U<=q;U+=3){qJ.fromArray(J,U);let Y=Z.x*Math.abs(qJ.x)+Z.y*Math.abs(qJ.y)+Z.z*Math.abs(qJ.z),W=Q.dot(qJ),N=$.dot(qJ),X=K.dot(qJ);if(Math.max(-Math.max(W,N,X),Math.min(W,N,X))>Y)return!1}return!0}var Yq=new VJ,V7=new A,M$=new A;class x7{constructor(J=new A,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else Yq.setFromPoints(J).getCenter($);let K=0;for(let Z=0,U=J.length;Z<U;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;V7.subVectors(J,this.center);let Q=V7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(V7,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else M$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(V7.copy(J.center).add(M$)),this.expandByPoint(V7.copy(J.center).sub(M$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var I6=new A,z$=new A,QQ=new A,l6=new A,k$=new A,$Q=new A,_$=new A;class b7{constructor(J=new A,Q=new A(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,I6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=I6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return I6.copy(this.origin).addScaledVector(this.direction,Q),I6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){z$.copy(J).add(Q).multiplyScalar(0.5),QQ.copy(Q).sub(J).normalize(),l6.copy(this.origin).sub(z$);let Z=J.distanceTo(Q)*0.5,U=-this.direction.dot(QQ),q=l6.dot(this.direction),Y=-l6.dot(QQ),W=l6.lengthSq(),N=Math.abs(1-U*U),X,F,E,O;if(N>0)if(X=U*Y-q,F=U*q-Y,O=Z*N,X>=0)if(F>=-O)if(F<=O){let D=1/N;X*=D,F*=D,E=X*(X+U*F+2*q)+F*(U*X+F+2*Y)+W}else F=Z,X=Math.max(0,-(U*F+q)),E=-X*X+F*(F+2*Y)+W;else F=-Z,X=Math.max(0,-(U*F+q)),E=-X*X+F*(F+2*Y)+W;else if(F<=-O)X=Math.max(0,-(-U*Z+q)),F=X>0?-Z:Math.min(Math.max(-Z,-Y),Z),E=-X*X+F*(F+2*Y)+W;else if(F<=O)X=0,F=Math.min(Math.max(-Z,-Y),Z),E=F*(F+2*Y)+W;else X=Math.max(0,-(U*Z+q)),F=X>0?Z:Math.min(Math.max(-Z,-Y),Z),E=-X*X+F*(F+2*Y)+W;else F=U>0?-Z:Z,X=Math.max(0,-(U*F+q)),E=-X*X+F*(F+2*Y)+W;if($)$.copy(this.origin).addScaledVector(this.direction,X);if(K)K.copy(z$).addScaledVector(QQ,F);return E}intersectSphere(J,Q){I6.subVectors(J.center,this.origin);let $=I6.dot(this.direction),K=I6.dot(I6)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let U=Math.sqrt(Z-K),q=$-U,Y=$+U;if(Y<0)return null;if(q<0)return this.at(Y,Q);return this.at(q,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,U,q,Y,W=1/this.direction.x,N=1/this.direction.y,X=1/this.direction.z,F=this.origin;if(W>=0)$=(J.min.x-F.x)*W,K=(J.max.x-F.x)*W;else $=(J.max.x-F.x)*W,K=(J.min.x-F.x)*W;if(N>=0)Z=(J.min.y-F.y)*N,U=(J.max.y-F.y)*N;else Z=(J.max.y-F.y)*N,U=(J.min.y-F.y)*N;if($>U||Z>K)return null;if(Z>$||isNaN($))$=Z;if(U<K||isNaN(K))K=U;if(X>=0)q=(J.min.z-F.z)*X,Y=(J.max.z-F.z)*X;else q=(J.max.z-F.z)*X,Y=(J.min.z-F.z)*X;if($>Y||q>K)return null;if(q>$||$!==$)$=q;if(Y<K||K!==K)K=Y;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,I6)!==null}intersectTriangle(J,Q,$,K,Z){k$.subVectors(Q,J),$Q.subVectors($,J),_$.crossVectors(k$,$Q);let U=this.direction.dot(_$),q;if(U>0){if(K)return null;q=1}else if(U<0)q=-1,U=-U;else return null;l6.subVectors(this.origin,J);let Y=q*this.direction.dot($Q.crossVectors(l6,$Q));if(Y<0)return null;let W=q*this.direction.dot(k$.cross(l6));if(W<0)return null;if(Y+W>U)return null;let N=-q*l6.dot(_$);if(N<0)return null;return this.at(N/U,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class C8{constructor(J,Q,$,K,Z,U,q,Y,W,N,X,F,E,O,D,V){if(C8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,q,Y,W,N,X,F,E,O,D,V)}set(J,Q,$,K,Z,U,q,Y,W,N,X,F,E,O,D,V){let H=this.elements;return H[0]=J,H[4]=Q,H[8]=$,H[12]=K,H[1]=Z,H[5]=U,H[9]=q,H[13]=Y,H[2]=W,H[6]=N,H[10]=X,H[14]=F,H[3]=E,H[7]=O,H[11]=D,H[15]=V,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new C8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,K=1/vJ.setFromMatrixColumn(J,0).length(),Z=1/vJ.setFromMatrixColumn(J,1).length(),U=1/vJ.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,U=Math.cos($),q=Math.sin($),Y=Math.cos(K),W=Math.sin(K),N=Math.cos(Z),X=Math.sin(Z);if(J.order==="XYZ"){let F=U*N,E=U*X,O=q*N,D=q*X;Q[0]=Y*N,Q[4]=-Y*X,Q[8]=W,Q[1]=E+O*W,Q[5]=F-D*W,Q[9]=-q*Y,Q[2]=D-F*W,Q[6]=O+E*W,Q[10]=U*Y}else if(J.order==="YXZ"){let F=Y*N,E=Y*X,O=W*N,D=W*X;Q[0]=F+D*q,Q[4]=O*q-E,Q[8]=U*W,Q[1]=U*X,Q[5]=U*N,Q[9]=-q,Q[2]=E*q-O,Q[6]=D+F*q,Q[10]=U*Y}else if(J.order==="ZXY"){let F=Y*N,E=Y*X,O=W*N,D=W*X;Q[0]=F-D*q,Q[4]=-U*X,Q[8]=O+E*q,Q[1]=E+O*q,Q[5]=U*N,Q[9]=D-F*q,Q[2]=-U*W,Q[6]=q,Q[10]=U*Y}else if(J.order==="ZYX"){let F=U*N,E=U*X,O=q*N,D=q*X;Q[0]=Y*N,Q[4]=O*W-E,Q[8]=F*W+D,Q[1]=Y*X,Q[5]=D*W+F,Q[9]=E*W-O,Q[2]=-W,Q[6]=q*Y,Q[10]=U*Y}else if(J.order==="YZX"){let F=U*Y,E=U*W,O=q*Y,D=q*W;Q[0]=Y*N,Q[4]=D-F*X,Q[8]=O*X+E,Q[1]=X,Q[5]=U*N,Q[9]=-q*N,Q[2]=-W*N,Q[6]=E*X+O,Q[10]=F-D*X}else if(J.order==="XZY"){let F=U*Y,E=U*W,O=q*Y,D=q*W;Q[0]=Y*N,Q[4]=-X,Q[8]=W*N,Q[1]=F*X+D,Q[5]=U*N,Q[9]=E*X-O,Q[2]=O*X-E,Q[6]=q*N,Q[10]=D*X+F}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(Nq,J,Wq)}lookAt(J,Q,$){let K=this.elements;if(g9.subVectors(J,Q),g9.lengthSq()===0)g9.z=1;if(g9.normalize(),c6.crossVectors($,g9),c6.lengthSq()===0){if(Math.abs($.z)===1)g9.x+=0.0001;else g9.z+=0.0001;g9.normalize(),c6.crossVectors($,g9)}return c6.normalize(),KQ.crossVectors(g9,c6),K[0]=c6.x,K[4]=KQ.x,K[8]=g9.x,K[1]=c6.y,K[5]=KQ.y,K[9]=g9.y,K[2]=c6.z,K[6]=KQ.z,K[10]=g9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],q=$[4],Y=$[8],W=$[12],N=$[1],X=$[5],F=$[9],E=$[13],O=$[2],D=$[6],V=$[10],H=$[14],G=$[3],_=$[7],R=$[11],k=$[15],P=K[0],L=K[4],I=K[8],T=K[12],M=K[1],z=K[5],w=K[9],f=K[13],x=K[2],d=K[6],p=K[10],u=K[14],a=K[3],c=K[7],J0=K[11],Y0=K[15];return Z[0]=U*P+q*M+Y*x+W*a,Z[4]=U*L+q*z+Y*d+W*c,Z[8]=U*I+q*w+Y*p+W*J0,Z[12]=U*T+q*f+Y*u+W*Y0,Z[1]=N*P+X*M+F*x+E*a,Z[5]=N*L+X*z+F*d+E*c,Z[9]=N*I+X*w+F*p+E*J0,Z[13]=N*T+X*f+F*u+E*Y0,Z[2]=O*P+D*M+V*x+H*a,Z[6]=O*L+D*z+V*d+H*c,Z[10]=O*I+D*w+V*p+H*J0,Z[14]=O*T+D*f+V*u+H*Y0,Z[3]=G*P+_*M+R*x+k*a,Z[7]=G*L+_*z+R*d+k*c,Z[11]=G*I+_*w+R*p+k*J0,Z[15]=G*T+_*f+R*u+k*Y0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],U=J[1],q=J[5],Y=J[9],W=J[13],N=J[2],X=J[6],F=J[10],E=J[14],O=J[3],D=J[7],V=J[11],H=J[15];return O*(+Z*Y*X-K*W*X-Z*q*F+$*W*F+K*q*E-$*Y*E)+D*(+Q*Y*E-Q*W*F+Z*U*F-K*U*E+K*W*N-Z*Y*N)+V*(+Q*W*X-Q*q*E-Z*U*X+$*U*E+Z*q*N-$*W*N)+H*(-K*q*N-Q*Y*X+Q*q*F+K*U*X-$*U*F+$*Y*N)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],q=J[5],Y=J[6],W=J[7],N=J[8],X=J[9],F=J[10],E=J[11],O=J[12],D=J[13],V=J[14],H=J[15],G=X*V*W-D*F*W+D*Y*E-q*V*E-X*Y*H+q*F*H,_=O*F*W-N*V*W-O*Y*E+U*V*E+N*Y*H-U*F*H,R=N*D*W-O*X*W+O*q*E-U*D*E-N*q*H+U*X*H,k=O*X*Y-N*D*Y-O*q*F+U*D*F+N*q*V-U*X*V,P=Q*G+$*_+K*R+Z*k;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return J[0]=G*L,J[1]=(D*F*Z-X*V*Z-D*K*E+$*V*E+X*K*H-$*F*H)*L,J[2]=(q*V*Z-D*Y*Z+D*K*W-$*V*W-q*K*H+$*Y*H)*L,J[3]=(X*Y*Z-q*F*Z-X*K*W+$*F*W+q*K*E-$*Y*E)*L,J[4]=_*L,J[5]=(N*V*Z-O*F*Z+O*K*E-Q*V*E-N*K*H+Q*F*H)*L,J[6]=(O*Y*Z-U*V*Z-O*K*W+Q*V*W+U*K*H-Q*Y*H)*L,J[7]=(U*F*Z-N*Y*Z+N*K*W-Q*F*W-U*K*E+Q*Y*E)*L,J[8]=R*L,J[9]=(O*X*Z-N*D*Z-O*$*E+Q*D*E+N*$*H-Q*X*H)*L,J[10]=(U*D*Z-O*q*Z+O*$*W-Q*D*W-U*$*H+Q*q*H)*L,J[11]=(N*q*Z-U*X*Z-N*$*W+Q*X*W+U*$*E-Q*q*E)*L,J[12]=k*L,J[13]=(N*D*K-O*X*K+O*$*F-Q*D*F-N*$*V+Q*X*V)*L,J[14]=(O*q*K-U*D*K-O*$*Y+Q*D*Y+U*$*V-Q*q*V)*L,J[15]=(U*X*K-N*q*K+N*$*Y-Q*X*Y-U*$*F+Q*q*F)*L,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,U=J.x,q=J.y,Y=J.z,W=Z*U,N=Z*q;return this.set(W*U+$,W*q-K*Y,W*Y+K*q,0,W*q+K*Y,N*q+$,N*Y-K*U,0,W*Y-K*q,N*Y+K*U,Z*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,U){return this.set(1,$,Z,0,J,1,U,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,U=Q._y,q=Q._z,Y=Q._w,W=Z+Z,N=U+U,X=q+q,F=Z*W,E=Z*N,O=Z*X,D=U*N,V=U*X,H=q*X,G=Y*W,_=Y*N,R=Y*X,k=$.x,P=$.y,L=$.z;return K[0]=(1-(D+H))*k,K[1]=(E+R)*k,K[2]=(O-_)*k,K[3]=0,K[4]=(E-R)*P,K[5]=(1-(F+H))*P,K[6]=(V+G)*P,K[7]=0,K[8]=(O+_)*L,K[9]=(V-G)*L,K[10]=(1-(F+D))*L,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements,Z=vJ.set(K[0],K[1],K[2]).length(),U=vJ.set(K[4],K[5],K[6]).length(),q=vJ.set(K[8],K[9],K[10]).length();if(this.determinant()<0)Z=-Z;J.x=K[12],J.y=K[13],J.z=K[14],t9.copy(this);let W=1/Z,N=1/U,X=1/q;return t9.elements[0]*=W,t9.elements[1]*=W,t9.elements[2]*=W,t9.elements[4]*=N,t9.elements[5]*=N,t9.elements[6]*=N,t9.elements[8]*=X,t9.elements[9]*=X,t9.elements[10]*=X,Q.setFromRotationMatrix(t9),$.x=Z,$.y=U,$.z=q,this}makePerspective(J,Q,$,K,Z,U,q=2000){let Y=this.elements,W=2*Z/(Q-J),N=2*Z/($-K),X=(Q+J)/(Q-J),F=($+K)/($-K),E,O;if(q===2000)E=-(U+Z)/(U-Z),O=-2*U*Z/(U-Z);else if(q===2001)E=-U/(U-Z),O=-U*Z/(U-Z);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+q);return Y[0]=W,Y[4]=0,Y[8]=X,Y[12]=0,Y[1]=0,Y[5]=N,Y[9]=F,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=E,Y[14]=O,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,K,Z,U,q=2000){let Y=this.elements,W=1/(Q-J),N=1/($-K),X=1/(U-Z),F=(Q+J)*W,E=($+K)*N,O,D;if(q===2000)O=(U+Z)*X,D=-2*X;else if(q===2001)O=Z*X,D=-1*X;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+q);return Y[0]=2*W,Y[4]=0,Y[8]=0,Y[12]=-F,Y[1]=0,Y[5]=2*N,Y[9]=0,Y[13]=-E,Y[2]=0,Y[6]=0,Y[10]=D,Y[14]=-O,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var vJ=new A,t9=new C8,Nq=new A(0,0,0),Wq=new A(1,1,1),c6=new A,KQ=new A,g9=new A,jZ=new C8,yZ=new m9;class Q6{constructor(J=0,Q=0,$=0,K=Q6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],U=K[4],q=K[8],Y=K[1],W=K[5],N=K[9],X=K[2],F=K[6],E=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(q8(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(-N,E),this._z=Math.atan2(-U,Z);else this._x=Math.atan2(F,W),this._z=0;break;case"YXZ":if(this._x=Math.asin(-q8(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(q,E),this._z=Math.atan2(Y,W);else this._y=Math.atan2(-X,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(q8(F,-1,1)),Math.abs(F)<0.9999999)this._y=Math.atan2(-X,E),this._z=Math.atan2(-U,W);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-q8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(F,E),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-U,W);break;case"YZX":if(this._z=Math.asin(q8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-N,W),this._y=Math.atan2(-X,Z);else this._x=0,this._y=Math.atan2(q,E);break;case"XZY":if(this._z=Math.asin(-q8(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(F,W),this._y=Math.atan2(q,Z);else this._x=Math.atan2(-N,E),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return jZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(jZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return yZ.setFromEuler(this),this.setFromQuaternion(yZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Q6.DEFAULT_ORDER="XYZ";class gQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var Xq=0,vZ=new A,fJ=new m9,L6=new C8,ZQ=new A,R7=new A,Eq=new A,Fq=new m9,fZ=new A(1,0,0),xZ=new A(0,1,0),bZ=new A(0,0,1),hZ={type:"added"},Oq={type:"removed"},xJ={type:"childadded",child:null},I$={type:"childremoved",child:null};class m8 extends j6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xq++}),this.uuid=GJ(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=m8.DEFAULT_UP.clone();let J=new A,Q=new Q6,$=new m9,K=new A(1,1,1);function Z(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new C8},normalMatrix:{value:new U8}}),this.matrix=new C8,this.matrixWorld=new C8,this.matrixAutoUpdate=m8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=m8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return fJ.setFromAxisAngle(J,Q),this.quaternion.multiply(fJ),this}rotateOnWorldAxis(J,Q){return fJ.setFromAxisAngle(J,Q),this.quaternion.premultiply(fJ),this}rotateX(J){return this.rotateOnAxis(fZ,J)}rotateY(J){return this.rotateOnAxis(xZ,J)}rotateZ(J){return this.rotateOnAxis(bZ,J)}translateOnAxis(J,Q){return vZ.copy(J).applyQuaternion(this.quaternion),this.position.add(vZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(fZ,J)}translateY(J){return this.translateOnAxis(xZ,J)}translateZ(J){return this.translateOnAxis(bZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(L6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)ZQ.copy(J);else ZQ.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),R7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)L6.lookAt(R7,ZQ,this.up);else L6.lookAt(ZQ,R7,this.up);if(this.quaternion.setFromRotationMatrix(L6),K)L6.extractRotation(K.matrixWorld),fJ.setFromRotationMatrix(L6),this.quaternion.premultiply(fJ.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(hZ),xJ.child=J,this.dispatchEvent(xJ),xJ.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(Oq),I$.child=J,this.dispatchEvent(I$),I$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),L6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),L6.multiply(J.parent.matrixWorld);return J.applyMatrix4(L6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(hZ),xJ.child=J,this.dispatchEvent(xJ),xJ.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(R7,J,Eq),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(R7,Fq,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,this.name!=="")K.name=this.name;if(this.castShadow===!0)K.castShadow=!0;if(this.receiveShadow===!0)K.receiveShadow=!0;if(this.visible===!1)K.visible=!1;if(this.frustumCulled===!1)K.frustumCulled=!1;if(this.renderOrder!==0)K.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.matrixAutoUpdate===!1)K.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.visibility=this._visibility,K.active=this._active,K.bounds=this._bounds.map((q)=>({boxInitialized:q.boxInitialized,boxMin:q.box.min.toArray(),boxMax:q.box.max.toArray(),sphereInitialized:q.sphereInitialized,sphereRadius:q.sphere.radius,sphereCenter:q.sphere.center.toArray()})),K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.geometryCount=this._geometryCount,K.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere={center:K.boundingSphere.center.toArray(),radius:K.boundingSphere.radius};if(this.boundingBox!==null)K.boundingBox={min:K.boundingBox.min.toArray(),max:K.boundingBox.max.toArray()}}function Z(q,Y){if(q[Y.uuid]===void 0)q[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let q=this.geometry.parameters;if(q!==void 0&&q.shapes!==void 0){let Y=q.shapes;if(Array.isArray(Y))for(let W=0,N=Y.length;W<N;W++){let X=Y[W];Z(J.shapes,X)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let q=[];for(let Y=0,W=this.material.length;Y<W;Y++)q.push(Z(J.materials,this.material[Y]));K.material=q}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let q=0;q<this.children.length;q++)K.children.push(this.children[q].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let q=0;q<this.animations.length;q++){let Y=this.animations[q];K.animations.push(Z(J.animations,Y))}}if(Q){let q=U(J.geometries),Y=U(J.materials),W=U(J.textures),N=U(J.images),X=U(J.shapes),F=U(J.skeletons),E=U(J.animations),O=U(J.nodes);if(q.length>0)$.geometries=q;if(Y.length>0)$.materials=Y;if(W.length>0)$.textures=W;if(N.length>0)$.images=N;if(X.length>0)$.shapes=X;if(F.length>0)$.skeletons=F;if(E.length>0)$.animations=E;if(O.length>0)$.nodes=O}return $.object=K,$;function U(q){let Y=[];for(let W in q){let N=q[W];delete N.metadata,Y.push(N)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}}m8.DEFAULT_UP=new A(0,1,0);m8.DEFAULT_MATRIX_AUTO_UPDATE=!0;m8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var e9=new A,B6=new A,L$=new A,C6=new A,bJ=new A,hJ=new A,gZ=new A,B$=new A,C$=new A,P$=new A,A$=new T8,T$=new T8,w$=new T8;class c9{constructor(J=new A,Q=new A,$=new A){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),e9.subVectors(J,Q),K.cross(e9);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){e9.subVectors(K,Q),B6.subVectors($,Q),L$.subVectors(J,Q);let U=e9.dot(e9),q=e9.dot(B6),Y=e9.dot(L$),W=B6.dot(B6),N=B6.dot(L$),X=U*W-q*q;if(X===0)return Z.set(0,0,0),null;let F=1/X,E=(W*Y-q*N)*F,O=(U*N-q*Y)*F;return Z.set(1-E-O,O,E)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,C6)===null)return!1;return C6.x>=0&&C6.y>=0&&C6.x+C6.y<=1}static getInterpolation(J,Q,$,K,Z,U,q,Y){if(this.getBarycoord(J,Q,$,K,C6)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,C6.x),Y.addScaledVector(U,C6.y),Y.addScaledVector(q,C6.z),Y}static getInterpolatedAttribute(J,Q,$,K,Z,U){return A$.setScalar(0),T$.setScalar(0),w$.setScalar(0),A$.fromBufferAttribute(J,Q),T$.fromBufferAttribute(J,$),w$.fromBufferAttribute(J,K),U.setScalar(0),U.addScaledVector(A$,Z.x),U.addScaledVector(T$,Z.y),U.addScaledVector(w$,Z.z),U}static isFrontFacing(J,Q,$,K){return e9.subVectors($,Q),B6.subVectors(J,Q),e9.cross(B6).dot(K)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return e9.subVectors(this.c,this.b),B6.subVectors(this.a,this.b),e9.cross(B6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return c9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return c9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return c9.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return c9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return c9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,U,q;bJ.subVectors(K,$),hJ.subVectors(Z,$),B$.subVectors(J,$);let Y=bJ.dot(B$),W=hJ.dot(B$);if(Y<=0&&W<=0)return Q.copy($);C$.subVectors(J,K);let N=bJ.dot(C$),X=hJ.dot(C$);if(N>=0&&X<=N)return Q.copy(K);let F=Y*X-N*W;if(F<=0&&Y>=0&&N<=0)return U=Y/(Y-N),Q.copy($).addScaledVector(bJ,U);P$.subVectors(J,Z);let E=bJ.dot(P$),O=hJ.dot(P$);if(O>=0&&E<=O)return Q.copy(Z);let D=E*W-Y*O;if(D<=0&&W>=0&&O<=0)return q=W/(W-O),Q.copy($).addScaledVector(hJ,q);let V=N*O-E*X;if(V<=0&&X-N>=0&&E-O>=0)return gZ.subVectors(Z,K),q=(X-N)/(X-N+(E-O)),Q.copy(K).addScaledVector(gZ,q);let H=1/(V+D+F);return U=D*H,q=F*H,Q.copy($).addScaledVector(bJ,U).addScaledVector(hJ,q)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var K1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},n6={h:0,s:0,l:0},UQ={h:0,s:0,l:0};function S$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class X8{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,D8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,K=D8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,D8.toWorkingColorSpace(this,K),this}setHSL(J,Q,$,K=D8.workingColorSpace){if(J=TK(J,1),Q=q8(Q,0,1),$=q8($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-Z;this.r=S$(U,Z,J+0.3333333333333333),this.g=S$(U,Z,J),this.b=S$(U,Z,J-0.3333333333333333)}return D8.toWorkingColorSpace(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,U=K[1],q=K[2];switch(U){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(Z[4]),this.setRGB(Math.min(100,parseInt(Z[1],10))/100,Math.min(100,parseInt(Z[2],10))/100,Math.min(100,parseInt(Z[3],10))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],U=Z.length;if(U===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(Z,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=K1[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=T6(J.r),this.g=T6(J.g),this.b=T6(J.b),this}copyLinearToSRGB(J){return this.r=lJ(J.r),this.g=lJ(J.g),this.b=lJ(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return D8.fromWorkingColorSpace(M9.copy(this),J),Math.round(q8(M9.r*255,0,255))*65536+Math.round(q8(M9.g*255,0,255))*256+Math.round(q8(M9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=D8.workingColorSpace){D8.fromWorkingColorSpace(M9.copy(this),Q);let{r:$,g:K,b:Z}=M9,U=Math.max($,K,Z),q=Math.min($,K,Z),Y,W,N=(q+U)/2;if(q===U)Y=0,W=0;else{let X=U-q;switch(W=N<=0.5?X/(U+q):X/(2-U-q),U){case $:Y=(K-Z)/X+(K<Z?6:0);break;case K:Y=(Z-$)/X+2;break;case Z:Y=($-K)/X+4;break}Y/=6}return J.h=Y,J.s=W,J.l=N,J}getRGB(J,Q=D8.workingColorSpace){return D8.fromWorkingColorSpace(M9.copy(this),Q),J.r=M9.r,J.g=M9.g,J.b=M9.b,J}getStyle(J="srgb"){D8.fromWorkingColorSpace(M9.copy(this),J);let{r:Q,g:$,b:K}=M9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(n6),this.setHSL(n6.h+J,n6.s+Q,n6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(n6),J.getHSL(UQ);let $=_7(n6.h,UQ.h,Q),K=_7(n6.s,UQ.s,Q),Z=_7(n6.l,UQ.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var M9=new X8;X8.NAMES=K1;var Hq=0;class RJ extends j6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hq++}),this.uuid=GJ(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X8(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let U=[];for(let q in Z){let Y=Z[q];delete Y.metadata,U.push(Y)}return U}if(Q){let Z=K(J.textures),U=K(J.images);if(Z.length>0)$.textures=Z;if(U.length>0)$.images=U}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=new Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class t6 extends RJ{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new X8(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Q6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var A6=Gq();function Gq(){let J=new ArrayBuffer(4),Q=new Float32Array(J),$=new Uint32Array(J),K=new Uint32Array(512),Z=new Uint32Array(512);for(let W=0;W<256;++W){let N=W-127;if(N<-27)K[W]=0,K[W|256]=32768,Z[W]=24,Z[W|256]=24;else if(N<-14)K[W]=1024>>-N-14,K[W|256]=1024>>-N-14|32768,Z[W]=-N-1,Z[W|256]=-N-1;else if(N<=15)K[W]=N+15<<10,K[W|256]=N+15<<10|32768,Z[W]=13,Z[W|256]=13;else if(N<128)K[W]=31744,K[W|256]=64512,Z[W]=24,Z[W|256]=24;else K[W]=31744,K[W|256]=64512,Z[W]=13,Z[W|256]=13}let U=new Uint32Array(2048),q=new Uint32Array(64),Y=new Uint32Array(64);for(let W=1;W<1024;++W){let N=W<<13,X=0;while((N&8388608)===0)N<<=1,X-=8388608;N&=-8388609,X+=947912704,U[W]=N|X}for(let W=1024;W<2048;++W)U[W]=939524096+(W-1024<<13);for(let W=1;W<31;++W)q[W]=W<<23;q[31]=1199570944,q[32]=2147483648;for(let W=33;W<63;++W)q[W]=2147483648+(W-32<<23);q[63]=3347054592;for(let W=1;W<64;++W)if(W!==32)Y[W]=1024;return{floatView:Q,uint32View:$,baseTable:K,shiftTable:Z,mantissaTable:U,exponentTable:q,offsetTable:Y}}function Dq(J){if(Math.abs(J)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");J=q8(J,-65504,65504),A6.floatView[0]=J;let Q=A6.uint32View[0],$=Q>>23&511;return A6.baseTable[$]+((Q&8388607)>>A6.shiftTable[$])}function Vq(J){let Q=J>>10;return A6.uint32View[0]=A6.mantissaTable[A6.offsetTable[Q]+(J&1023)]+A6.exponentTable[Q],A6.floatView[0]}var eJ={toHalfFloat:Dq,fromHalfFloat:Vq},r8=new A,qQ=new R0;class y9{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)qQ.fromBufferAttribute(this,Q),qQ.applyMatrix3(J),this.setXY(Q,qQ.x,qQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)r8.fromBufferAttribute(this,Q),r8.applyMatrix3(J),this.setXYZ(Q,r8.x,r8.y,r8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)r8.fromBufferAttribute(this,Q),r8.applyMatrix4(J),this.setXYZ(Q,r8.x,r8.y,r8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)r8.fromBufferAttribute(this,Q),r8.applyNormalMatrix(J),this.setXYZ(Q,r8.x,r8.y,r8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)r8.fromBufferAttribute(this,Q),r8.transformDirection(J),this.setXYZ(Q,r8.x,r8.y,r8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=uJ($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=P9($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=uJ(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=P9(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=uJ(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=P9(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=uJ(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=P9(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=uJ(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=P9(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=P9(Q,this.array),$=P9($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=P9(Q,this.array),$=P9($,this.array),K=P9(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=P9(Q,this.array),$=P9($,this.array),K=P9(K,this.array),Z=P9(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class pQ extends y9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class mQ extends y9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class W8 extends y9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var Rq=0,l9=new C8,j$=new m8,gJ=new A,p9=new VJ,M7=new VJ,X9=new A;class t8 extends j6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rq++}),this.uuid=GJ(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((wK(J))?mQ:pQ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new U8().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return l9.makeRotationFromQuaternion(J),this.applyMatrix4(l9),this}rotateX(J){return l9.makeRotationX(J),this.applyMatrix4(l9),this}rotateY(J){return l9.makeRotationY(J),this.applyMatrix4(l9),this}rotateZ(J){return l9.makeRotationZ(J),this.applyMatrix4(l9),this}translate(J,Q,$){return l9.makeTranslation(J,Q,$),this.applyMatrix4(l9),this}scale(J,Q,$){return l9.makeScale(J,Q,$),this.applyMatrix4(l9),this}lookAt(J){return j$.lookAt(J),j$.updateMatrix(),this.applyMatrix4(j$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gJ).negate(),this.translate(gJ.x,gJ.y,gJ.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new W8($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new VJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(p9.setFromBufferAttribute(Z),this.morphTargetsRelative)X9.addVectors(this.boundingBox.min,p9.min),this.boundingBox.expandByPoint(X9),X9.addVectors(this.boundingBox.max,p9.max),this.boundingBox.expandByPoint(X9);else this.boundingBox.expandByPoint(p9.min),this.boundingBox.expandByPoint(p9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new x7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(J){let $=this.boundingSphere.center;if(p9.setFromBufferAttribute(J),Q)for(let Z=0,U=Q.length;Z<U;Z++){let q=Q[Z];if(M7.setFromBufferAttribute(q),this.morphTargetsRelative)X9.addVectors(p9.min,M7.min),p9.expandByPoint(X9),X9.addVectors(p9.max,M7.max),p9.expandByPoint(X9);else p9.expandByPoint(M7.min),p9.expandByPoint(M7.max)}p9.getCenter($);let K=0;for(let Z=0,U=J.count;Z<U;Z++)X9.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(X9));if(Q)for(let Z=0,U=Q.length;Z<U;Z++){let q=Q[Z],Y=this.morphTargetsRelative;for(let W=0,N=q.count;W<N;W++){if(X9.fromBufferAttribute(q,W),Y)gJ.fromBufferAttribute(J,W),X9.add(gJ);K=Math.max(K,$.distanceToSquared(X9))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new y9(new Float32Array(4*$.count),4));let U=this.getAttribute("tangent"),q=[],Y=[];for(let I=0;I<$.count;I++)q[I]=new A,Y[I]=new A;let W=new A,N=new A,X=new A,F=new R0,E=new R0,O=new R0,D=new A,V=new A;function H(I,T,M){W.fromBufferAttribute($,I),N.fromBufferAttribute($,T),X.fromBufferAttribute($,M),F.fromBufferAttribute(Z,I),E.fromBufferAttribute(Z,T),O.fromBufferAttribute(Z,M),N.sub(W),X.sub(W),E.sub(F),O.sub(F);let z=1/(E.x*O.y-O.x*E.y);if(!isFinite(z))return;D.copy(N).multiplyScalar(O.y).addScaledVector(X,-E.y).multiplyScalar(z),V.copy(X).multiplyScalar(E.x).addScaledVector(N,-O.x).multiplyScalar(z),q[I].add(D),q[T].add(D),q[M].add(D),Y[I].add(V),Y[T].add(V),Y[M].add(V)}let G=this.groups;if(G.length===0)G=[{start:0,count:J.count}];for(let I=0,T=G.length;I<T;++I){let M=G[I],z=M.start,w=M.count;for(let f=z,x=z+w;f<x;f+=3)H(J.getX(f+0),J.getX(f+1),J.getX(f+2))}let _=new A,R=new A,k=new A,P=new A;function L(I){k.fromBufferAttribute(K,I),P.copy(k);let T=q[I];_.copy(T),_.sub(k.multiplyScalar(k.dot(T))).normalize(),R.crossVectors(P,T);let z=R.dot(Y[I])<0?-1:1;U.setXYZW(I,_.x,_.y,_.z,z)}for(let I=0,T=G.length;I<T;++I){let M=G[I],z=M.start,w=M.count;for(let f=z,x=z+w;f<x;f+=3)L(J.getX(f+0)),L(J.getX(f+1)),L(J.getX(f+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new y9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let F=0,E=$.count;F<E;F++)$.setXYZ(F,0,0,0);let K=new A,Z=new A,U=new A,q=new A,Y=new A,W=new A,N=new A,X=new A;if(J)for(let F=0,E=J.count;F<E;F+=3){let O=J.getX(F+0),D=J.getX(F+1),V=J.getX(F+2);K.fromBufferAttribute(Q,O),Z.fromBufferAttribute(Q,D),U.fromBufferAttribute(Q,V),N.subVectors(U,Z),X.subVectors(K,Z),N.cross(X),q.fromBufferAttribute($,O),Y.fromBufferAttribute($,D),W.fromBufferAttribute($,V),q.add(N),Y.add(N),W.add(N),$.setXYZ(O,q.x,q.y,q.z),$.setXYZ(D,Y.x,Y.y,Y.z),$.setXYZ(V,W.x,W.y,W.z)}else for(let F=0,E=Q.count;F<E;F+=3)K.fromBufferAttribute(Q,F+0),Z.fromBufferAttribute(Q,F+1),U.fromBufferAttribute(Q,F+2),N.subVectors(U,Z),X.subVectors(K,Z),N.cross(X),$.setXYZ(F+0,N.x,N.y,N.z),$.setXYZ(F+1,N.x,N.y,N.z),$.setXYZ(F+2,N.x,N.y,N.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)X9.fromBufferAttribute(J,Q),X9.normalize(),J.setXYZ(Q,X9.x,X9.y,X9.z)}toNonIndexed(){function J(q,Y){let{array:W,itemSize:N,normalized:X}=q,F=new W.constructor(Y.length*N),E=0,O=0;for(let D=0,V=Y.length;D<V;D++){if(q.isInterleavedBufferAttribute)E=Y[D]*q.data.stride+q.offset;else E=Y[D]*N;for(let H=0;H<N;H++)F[O++]=W[E++]}return new y9(F,N,X)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new t8,$=this.index.array,K=this.attributes;for(let q in K){let Y=K[q],W=J(Y,$);Q.setAttribute(q,W)}let Z=this.morphAttributes;for(let q in Z){let Y=[],W=Z[q];for(let N=0,X=W.length;N<X;N++){let F=W[N],E=J(F,$);Y.push(E)}Q.morphAttributes[q]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let q=0,Y=U.length;q<Y;q++){let W=U[q];Q.addGroup(W.start,W.count,W.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let Y=this.parameters;for(let W in Y)if(Y[W]!==void 0)J[W]=Y[W];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let W=$[Y];J.data.attributes[Y]=W.toJSON(J.data)}let K={},Z=!1;for(let Y in this.morphAttributes){let W=this.morphAttributes[Y],N=[];for(let X=0,F=W.length;X<F;X++){let E=W[X];N.push(E.toJSON(J.data))}if(N.length>0)K[Y]=N,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let q=this.boundingSphere;if(q!==null)J.data.boundingSphere={center:q.center.toArray(),radius:q.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let K=J.attributes;for(let W in K){let N=K[W];this.setAttribute(W,N.clone(Q))}let Z=J.morphAttributes;for(let W in Z){let N=[],X=Z[W];for(let F=0,E=X.length;F<E;F++)N.push(X[F].clone(Q));this.morphAttributes[W]=N}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let W=0,N=U.length;W<N;W++){let X=U[W];this.addGroup(X.start,X.count,X.materialIndex)}let q=J.boundingBox;if(q!==null)this.boundingBox=q.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var pZ=new C8,YJ=new b7,YQ=new x7,mZ=new A,NQ=new A,WQ=new A,XQ=new A,y$=new A,EQ=new A,uZ=new A,FQ=new A;class y extends m8{constructor(J=new t8,Q=new t6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let q=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[q]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,K=$.attributes.position,Z=$.morphAttributes.position,U=$.morphTargetsRelative;Q.fromBufferAttribute(K,J);let q=this.morphTargetInfluences;if(Z&&q){EQ.set(0,0,0);for(let Y=0,W=Z.length;Y<W;Y++){let N=q[Y],X=Z[Y];if(N===0)continue;if(y$.fromBufferAttribute(X,J),U)EQ.addScaledVector(y$,N);else EQ.addScaledVector(y$.sub(Q),N)}Q.add(EQ)}return Q}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(YQ.copy($.boundingSphere),YQ.applyMatrix4(Z),YJ.copy(J.ray).recast(J.near),YQ.containsPoint(YJ.origin)===!1){if(YJ.intersectSphere(YQ,mZ)===null)return;if(YJ.origin.distanceToSquared(mZ)>(J.far-J.near)**2)return}if(pZ.copy(Z).invert(),YJ.copy(J.ray).applyMatrix4(pZ),$.boundingBox!==null){if(YJ.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,YJ)}_computeIntersections(J,Q,$){let K,Z=this.geometry,U=this.material,q=Z.index,Y=Z.attributes.position,W=Z.attributes.uv,N=Z.attributes.uv1,X=Z.attributes.normal,F=Z.groups,E=Z.drawRange;if(q!==null)if(Array.isArray(U))for(let O=0,D=F.length;O<D;O++){let V=F[O],H=U[V.materialIndex],G=Math.max(V.start,E.start),_=Math.min(q.count,Math.min(V.start+V.count,E.start+E.count));for(let R=G,k=_;R<k;R+=3){let P=q.getX(R),L=q.getX(R+1),I=q.getX(R+2);if(K=OQ(this,H,J,$,W,N,X,P,L,I),K)K.faceIndex=Math.floor(R/3),K.face.materialIndex=V.materialIndex,Q.push(K)}}else{let O=Math.max(0,E.start),D=Math.min(q.count,E.start+E.count);for(let V=O,H=D;V<H;V+=3){let G=q.getX(V),_=q.getX(V+1),R=q.getX(V+2);if(K=OQ(this,U,J,$,W,N,X,G,_,R),K)K.faceIndex=Math.floor(V/3),Q.push(K)}}else if(Y!==void 0)if(Array.isArray(U))for(let O=0,D=F.length;O<D;O++){let V=F[O],H=U[V.materialIndex],G=Math.max(V.start,E.start),_=Math.min(Y.count,Math.min(V.start+V.count,E.start+E.count));for(let R=G,k=_;R<k;R+=3){let P=R,L=R+1,I=R+2;if(K=OQ(this,H,J,$,W,N,X,P,L,I),K)K.faceIndex=Math.floor(R/3),K.face.materialIndex=V.materialIndex,Q.push(K)}}else{let O=Math.max(0,E.start),D=Math.min(Y.count,E.start+E.count);for(let V=O,H=D;V<H;V+=3){let G=V,_=V+1,R=V+2;if(K=OQ(this,U,J,$,W,N,X,G,_,R),K)K.faceIndex=Math.floor(V/3),Q.push(K)}}}}function Mq(J,Q,$,K,Z,U,q,Y){let W;if(Q.side===1)W=K.intersectTriangle(q,U,Z,!0,Y);else W=K.intersectTriangle(Z,U,q,Q.side===0,Y);if(W===null)return null;FQ.copy(Y),FQ.applyMatrix4(J.matrixWorld);let N=$.ray.origin.distanceTo(FQ);if(N<$.near||N>$.far)return null;return{distance:N,point:FQ.clone(),object:J}}function OQ(J,Q,$,K,Z,U,q,Y,W,N){J.getVertexPosition(Y,NQ),J.getVertexPosition(W,WQ),J.getVertexPosition(N,XQ);let X=Mq(J,Q,$,K,NQ,WQ,XQ,uZ);if(X){let F=new A;if(c9.getBarycoord(uZ,NQ,WQ,XQ,F),Z)X.uv=c9.getInterpolatedAttribute(Z,Y,W,N,F,new R0);if(U)X.uv1=c9.getInterpolatedAttribute(U,Y,W,N,F,new R0);if(q){if(X.normal=c9.getInterpolatedAttribute(q,Y,W,N,F,new A),X.normal.dot(K.direction)>0)X.normal.multiplyScalar(-1)}let E={a:Y,b:W,c:N,normal:new A,materialIndex:0};c9.getNormal(NQ,WQ,XQ,E.normal),X.face=E,X.barycoord=F}return X}class r extends t8{constructor(J=1,Q=1,$=1,K=1,Z=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:U};let q=this;K=Math.floor(K),Z=Math.floor(Z),U=Math.floor(U);let Y=[],W=[],N=[],X=[],F=0,E=0;O("z","y","x",-1,-1,$,Q,J,U,Z,0),O("z","y","x",1,-1,$,Q,-J,U,Z,1),O("x","z","y",1,1,J,$,Q,K,U,2),O("x","z","y",1,-1,J,$,-Q,K,U,3),O("x","y","z",1,-1,J,Q,$,K,Z,4),O("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(Y),this.setAttribute("position",new W8(W,3)),this.setAttribute("normal",new W8(N,3)),this.setAttribute("uv",new W8(X,2));function O(D,V,H,G,_,R,k,P,L,I,T){let M=R/L,z=k/I,w=R/2,f=k/2,x=P/2,d=L+1,p=I+1,u=0,a=0,c=new A;for(let J0=0;J0<p;J0++){let Y0=J0*z-f;for(let H0=0;H0<d;H0++){let F0=H0*M-w;c[D]=F0*G,c[V]=Y0*_,c[H]=x,W.push(c.x,c.y,c.z),c[D]=0,c[V]=0,c[H]=P>0?1:-1,N.push(c.x,c.y,c.z),X.push(H0/L),X.push(1-J0/I),u+=1}}for(let J0=0;J0<I;J0++)for(let Y0=0;Y0<L;Y0++){let H0=F+Y0+d*J0,F0=F+Y0+d*(J0+1),s=F+(Y0+1)+d*(J0+1),U0=F+(Y0+1)+d*J0;Y.push(H0,F0,U0),Y.push(F0,s,U0),a+=6}q.addGroup(E,a,T),E+=a,F+=u}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function MJ(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(Z&&(Z.isColor||Z.isMatrix3||Z.isMatrix4||Z.isVector2||Z.isVector3||Z.isVector4||Z.isTexture||Z.isQuaternion))if(Z.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function z9(J){let Q={};for(let $=0;$<J.length;$++){let K=MJ(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function zq(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function vK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return D8.workingColorSpace}var Z1={clone:MJ,merge:z9},kq=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_q=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class H6 extends RJ{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kq,this.fragmentShader=_q,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=MJ(J.uniforms),this.uniformsGroups=zq(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let U=this.uniforms[K].value;if(U&&U.isTexture)Q.uniforms[K]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[K]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[K]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[K]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[K]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[K]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[K]={type:"m4",value:U.toArray()};else Q.uniforms[K]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class uQ extends m8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new C8,this.projectionMatrix=new C8,this.projectionMatrixInverse=new C8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var s6=new A,dZ=new R0,lZ=new R0;class E9 extends uQ{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=WJ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(k7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return WJ*2*Math.atan(Math.tan(k7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){s6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(s6.x,s6.y).multiplyScalar(-J/s6.z),s6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(s6.x,s6.y).multiplyScalar(-J/s6.z)}getViewSize(J,Q){return this.getViewBounds(J,dZ,lZ),Q.subVectors(lZ,dZ)}setViewOffset(J,Q,$,K,Z,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(k7*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:W}=U;Z+=U.offsetX*K/Y,Q-=U.offsetY*$/W,K*=U.width/Y,$*=U.height/W}let q=this.filmOffset;if(q!==0)Z+=J*q/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var pJ=-90,mJ=1;class fK extends m8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new E9(pJ,mJ,J,Q);K.layers=this.layers,this.add(K);let Z=new E9(pJ,mJ,J,Q);Z.layers=this.layers,this.add(Z);let U=new E9(pJ,mJ,J,Q);U.layers=this.layers,this.add(U);let q=new E9(pJ,mJ,J,Q);q.layers=this.layers,this.add(q);let Y=new E9(pJ,mJ,J,Q);Y.layers=this.layers,this.add(Y);let W=new E9(pJ,mJ,J,Q);W.layers=this.layers,this.add(W)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,U,q,Y]=Q;for(let W of Q)this.remove(W);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),q.up.set(0,1,0),q.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),q.up.set(0,-1,0),q.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let W of Q)this.add(W),W.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,U,q,Y,W,N]=this.children,X=J.getRenderTarget(),F=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let D=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,K),J.render(Q,Z),J.setRenderTarget($,1,K),J.render(Q,U),J.setRenderTarget($,2,K),J.render(Q,q),J.setRenderTarget($,3,K),J.render(Q,Y),J.setRenderTarget($,4,K),J.render(Q,W),$.texture.generateMipmaps=D,J.setRenderTarget($,5,K),J.render(Q,N),J.setRenderTarget(X,F,E),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class dQ extends D9{constructor(J,Q,$,K,Z,U,q,Y,W,N){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,K,Z,U,q,Y,W,N);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class xK extends y6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new dQ(K,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new r(5,5,5),Z=new H6({name:"CubemapFromEquirect",uniforms:MJ($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});Z.uniforms.tEquirect.value=Q;let U=new y(K,Z),q=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new fK(1,10,this).update(J,U),Q.minFilter=q,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q,$,K){let Z=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,K);J.setRenderTarget(Z)}}class h7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new X8(J),this.density=Q}clone(){return new h7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zJ extends m8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Q6,this.environmentIntensity=1,this.environmentRotation=new Q6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class bK extends D9{constructor(J=null,Q=1,$=1,K,Z,U,q,Y,W=1003,N=1003,X,F){super(null,U,q,Y,W,N,K,Z,X,F);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var v$=new A,Iq=new A,Lq=new U8;class J6{constructor(J=new A(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=v$.subVectors($,Q).cross(Iq.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(v$),K=this.normal.dot($);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let Z=-(J.start.dot(this.normal)+this.constant)/K;if(Z<0||Z>1)return null;return Q.copy(J.start).addScaledVector($,Z)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||Lq.getNormalMatrix(J),K=this.coplanarPoint(v$).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var NJ=new x7,HQ=new A;class g7{constructor(J=new J6,Q=new J6,$=new J6,K=new J6,Z=new J6,U=new J6){this.planes=[J,Q,$,K,Z,U]}set(J,Q,$,K,Z,U){let q=this.planes;return q[0].copy(J),q[1].copy(Q),q[2].copy($),q[3].copy(K),q[4].copy(Z),q[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,K=J.elements,Z=K[0],U=K[1],q=K[2],Y=K[3],W=K[4],N=K[5],X=K[6],F=K[7],E=K[8],O=K[9],D=K[10],V=K[11],H=K[12],G=K[13],_=K[14],R=K[15];if($[0].setComponents(Y-Z,F-W,V-E,R-H).normalize(),$[1].setComponents(Y+Z,F+W,V+E,R+H).normalize(),$[2].setComponents(Y+U,F+N,V+O,R+G).normalize(),$[3].setComponents(Y-U,F-N,V-O,R-G).normalize(),$[4].setComponents(Y-q,F-X,V-D,R-_).normalize(),Q===2000)$[5].setComponents(Y+q,F+X,V+D,R+_).normalize();else if(Q===2001)$[5].setComponents(q,X,D,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();NJ.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();NJ.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(NJ)}intersectsSprite(J){return NJ.center.set(0,0,0),NJ.radius=0.7071067811865476,NJ.applyMatrix4(J.matrixWorld),this.intersectsSphere(NJ)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(HQ.x=K.normal.x>0?J.max.x:J.min.x,HQ.y=K.normal.y>0?J.max.y:J.min.y,HQ.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(HQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class h0 extends m8{constructor(){super();this.isGroup=!0,this.type="Group"}}class p7 extends D9{constructor(J,Q,$,K,Z,U,q,Y,W){super(J,Q,$,K,Z,U,q,Y,W);this.isCanvasTexture=!0,this.needsUpdate=!0}}class lQ extends D9{constructor(J,Q,$,K,Z,U,q,Y,W,N=1026){if(N!==1026&&N!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&N===1026)$=1014;if($===void 0&&N===1027)$=1020;super(null,K,Z,U,q,Y,N,$,W);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=q!==void 0?q:1003,this.minFilter=Y!==void 0?Y:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class s9{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),Z=0;Q.push(0);for(let U=1;U<=J;U++)$=this.getPoint(U/J),Z+=$.distanceTo(K),Q.push(Z),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),K=0,Z=$.length,U;if(Q)U=Q;else U=J*$[Z-1];let q=0,Y=Z-1,W;while(q<=Y)if(K=Math.floor(q+(Y-q)/2),W=$[K]-U,W<0)q=K+1;else if(W>0)Y=K-1;else{Y=K;break}if(K=Y,$[K]===U)return K/(Z-1);let N=$[K],F=$[K+1]-N,E=(U-N)/F;return(K+E)/(Z-1)}getTangent(J,Q){let K=J-0.0001,Z=J+0.0001;if(K<0)K=0;if(Z>1)Z=1;let U=this.getPoint(K),q=this.getPoint(Z),Y=Q||(U.isVector2?new R0:new A);return Y.copy(q).sub(U).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new A,K=[],Z=[],U=[],q=new A,Y=new C8;for(let E=0;E<=J;E++){let O=E/J;K[E]=this.getTangentAt(O,new A)}Z[0]=new A,U[0]=new A;let W=Number.MAX_VALUE,N=Math.abs(K[0].x),X=Math.abs(K[0].y),F=Math.abs(K[0].z);if(N<=W)W=N,$.set(1,0,0);if(X<=W)W=X,$.set(0,1,0);if(F<=W)$.set(0,0,1);q.crossVectors(K[0],$).normalize(),Z[0].crossVectors(K[0],q),U[0].crossVectors(K[0],Z[0]);for(let E=1;E<=J;E++){if(Z[E]=Z[E-1].clone(),U[E]=U[E-1].clone(),q.crossVectors(K[E-1],K[E]),q.length()>Number.EPSILON){q.normalize();let O=Math.acos(q8(K[E-1].dot(K[E]),-1,1));Z[E].applyMatrix4(Y.makeRotationAxis(q,O))}U[E].crossVectors(K[E],Z[E])}if(Q===!0){let E=Math.acos(q8(Z[0].dot(Z[J]),-1,1));if(E/=J,K[0].dot(q.crossVectors(Z[0],Z[J]))>0)E=-E;for(let O=1;O<=J;O++)Z[O].applyMatrix4(Y.makeRotationAxis(K[O],E*O)),U[O].crossVectors(K[O],Z[O])}return{tangents:K,normals:Z,binormals:U}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class m7 extends s9{constructor(J=0,Q=0,$=1,K=1,Z=0,U=Math.PI*2,q=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=Z,this.aEndAngle=U,this.aClockwise=q,this.aRotation=Y}getPoint(J,Q=new R0){let $=Q,K=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,U=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=K;while(Z>K)Z-=K;if(Z<Number.EPSILON)if(U)Z=0;else Z=K;if(this.aClockwise===!0&&!U)if(Z===K)Z=-K;else Z=Z-K;let q=this.aStartAngle+J*Z,Y=this.aX+this.xRadius*Math.cos(q),W=this.aY+this.yRadius*Math.sin(q);if(this.aRotation!==0){let N=Math.cos(this.aRotation),X=Math.sin(this.aRotation),F=Y-this.aX,E=W-this.aY;Y=F*N-E*X+this.aX,W=F*X+E*N+this.aY}return $.set(Y,W)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class hK extends m7{constructor(J,Q,$,K,Z,U){super(J,Q,$,$,K,Z,U);this.isArcCurve=!0,this.type="ArcCurve"}}function gK(){let J=0,Q=0,$=0,K=0;function Z(U,q,Y,W){J=U,Q=Y,$=-3*U+3*q-2*Y-W,K=2*U-2*q+Y+W}return{initCatmullRom:function(U,q,Y,W,N){Z(q,Y,N*(Y-U),N*(W-q))},initNonuniformCatmullRom:function(U,q,Y,W,N,X,F){let E=(q-U)/N-(Y-U)/(N+X)+(Y-q)/X,O=(Y-q)/X-(W-q)/(X+F)+(W-Y)/F;E*=X,O*=X,Z(q,Y,E,O)},calc:function(U){let q=U*U,Y=q*U;return J+Q*U+$*q+K*Y}}}var GQ=new A,f$=new gK,x$=new gK,b$=new gK;class J7 extends s9{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new A){let $=Q,K=this.points,Z=K.length,U=(Z-(this.closed?0:1))*J,q=Math.floor(U),Y=U-q;if(this.closed)q+=q>0?0:(Math.floor(Math.abs(q)/Z)+1)*Z;else if(Y===0&&q===Z-1)q=Z-2,Y=1;let W,N;if(this.closed||q>0)W=K[(q-1)%Z];else GQ.subVectors(K[0],K[1]).add(K[0]),W=GQ;let X=K[q%Z],F=K[(q+1)%Z];if(this.closed||q+2<Z)N=K[(q+2)%Z];else GQ.subVectors(K[Z-1],K[Z-2]).add(K[Z-1]),N=GQ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,O=Math.pow(W.distanceToSquared(X),E),D=Math.pow(X.distanceToSquared(F),E),V=Math.pow(F.distanceToSquared(N),E);if(D<0.0001)D=1;if(O<0.0001)O=D;if(V<0.0001)V=D;f$.initNonuniformCatmullRom(W.x,X.x,F.x,N.x,O,D,V),x$.initNonuniformCatmullRom(W.y,X.y,F.y,N.y,O,D,V),b$.initNonuniformCatmullRom(W.z,X.z,F.z,N.z,O,D,V)}else if(this.curveType==="catmullrom")f$.initCatmullRom(W.x,X.x,F.x,N.x,this.tension),x$.initCatmullRom(W.y,X.y,F.y,N.y,this.tension),b$.initCatmullRom(W.z,X.z,F.z,N.z,this.tension);return $.set(f$.calc(Y),x$.calc(Y),b$.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new A().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function cZ(J,Q,$,K,Z){let U=(K-Q)*0.5,q=(Z-$)*0.5,Y=J*J,W=J*Y;return(2*$-2*K+U+q)*W+(-3*$+3*K-2*U-q)*Y+U*J+$}function Bq(J,Q){let $=1-J;return $*$*Q}function Cq(J,Q){return 2*(1-J)*J*Q}function Pq(J,Q){return J*J*Q}function I7(J,Q,$,K){return Bq(J,Q)+Cq(J,$)+Pq(J,K)}function Aq(J,Q){let $=1-J;return $*$*$*Q}function Tq(J,Q){let $=1-J;return 3*$*$*J*Q}function wq(J,Q){return 3*(1-J)*J*J*Q}function Sq(J,Q){return J*J*J*Q}function L7(J,Q,$,K,Z){return Aq(J,Q)+Tq(J,$)+wq(J,K)+Sq(J,Z)}class cQ extends s9{constructor(J=new R0,Q=new R0,$=new R0,K=new R0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new R0){let $=Q,K=this.v0,Z=this.v1,U=this.v2,q=this.v3;return $.set(L7(J,K.x,Z.x,U.x,q.x),L7(J,K.y,Z.y,U.y,q.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class pK extends s9{constructor(J=new A,Q=new A,$=new A,K=new A){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new A){let $=Q,K=this.v0,Z=this.v1,U=this.v2,q=this.v3;return $.set(L7(J,K.x,Z.x,U.x,q.x),L7(J,K.y,Z.y,U.y,q.y),L7(J,K.z,Z.z,U.z,q.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class nQ extends s9{constructor(J=new R0,Q=new R0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new R0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new R0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class mK extends s9{constructor(J=new A,Q=new A){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new A){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class sQ extends s9{constructor(J=new R0,Q=new R0,$=new R0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new R0){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(I7(J,K.x,Z.x,U.x),I7(J,K.y,Z.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class iQ extends s9{constructor(J=new A,Q=new A,$=new A){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new A){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(I7(J,K.x,Z.x,U.x),I7(J,K.y,Z.y,U.y),I7(J,K.z,Z.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class oQ extends s9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new R0){let $=Q,K=this.points,Z=(K.length-1)*J,U=Math.floor(Z),q=Z-U,Y=K[U===0?U:U-1],W=K[U],N=K[U>K.length-2?K.length-1:U+1],X=K[U>K.length-3?K.length-1:U+2];return $.set(cZ(q,Y.x,W.x,N.x,X.x),cZ(q,Y.y,W.y,N.y,X.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new R0().fromArray(K))}return this}}var MQ=Object.freeze({__proto__:null,ArcCurve:hK,CatmullRomCurve3:J7,CubicBezierCurve:cQ,CubicBezierCurve3:pK,EllipseCurve:m7,LineCurve:nQ,LineCurve3:mK,QuadraticBezierCurve:sQ,QuadraticBezierCurve3:iQ,SplineCurve:oQ});class uK extends s9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new MQ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),K=this.getCurveLengths(),Z=0;while(Z<K.length){if(K[Z]>=$){let U=K[Z]-$,q=this.curves[Z],Y=q.getLength(),W=Y===0?0:1-U/Y;return q.getPointAt(W,Q)}Z++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,K=this.curves.length;$<K;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let K=0,Z=this.curves;K<Z.length;K++){let U=Z[K],q=U.isEllipseCurve?J*2:U.isLineCurve||U.isLineCurve3?1:U.isSplineCurve?J*U.points.length:J,Y=U.getPoints(q);for(let W=0;W<Y.length;W++){let N=Y[W];if($&&$.equals(N))continue;Q.push(N),$=N}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(K.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let K=this.curves[Q];J.curves.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(new MQ[K.type]().fromJSON(K))}return this}}class cJ extends uK{constructor(J){super();if(this.type="Path",this.currentPoint=new R0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new nQ(this.currentPoint.clone(),new R0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,K){let Z=new sQ(this.currentPoint.clone(),new R0(J,Q),new R0($,K));return this.curves.push(Z),this.currentPoint.set($,K),this}bezierCurveTo(J,Q,$,K,Z,U){let q=new cQ(this.currentPoint.clone(),new R0(J,Q),new R0($,K),new R0(Z,U));return this.curves.push(q),this.currentPoint.set(Z,U),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new oQ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,K,Z,U){let q=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+q,Q+Y,$,K,Z,U),this}absarc(J,Q,$,K,Z,U){return this.absellipse(J,Q,$,$,K,Z,U),this}ellipse(J,Q,$,K,Z,U,q,Y){let W=this.currentPoint.x,N=this.currentPoint.y;return this.absellipse(J+W,Q+N,$,K,Z,U,q,Y),this}absellipse(J,Q,$,K,Z,U,q,Y){let W=new m7(J,Q,$,K,Z,U,q,Y);if(this.curves.length>0){let X=W.getPoint(0);if(!X.equals(this.currentPoint))this.lineTo(X.x,X.y)}this.curves.push(W);let N=W.getPoint(1);return this.currentPoint.copy(N),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class v6 extends t8{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let Z=[],U=[],q=[],Y=[],W=new A,N=new R0;U.push(0,0,0),q.push(0,0,1),Y.push(0.5,0.5);for(let X=0,F=3;X<=Q;X++,F+=3){let E=$+X/Q*K;W.x=J*Math.cos(E),W.y=J*Math.sin(E),U.push(W.x,W.y,W.z),q.push(0,0,1),N.x=(U[F]/J+1)/2,N.y=(U[F+1]/J+1)/2,Y.push(N.x,N.y)}for(let X=1;X<=Q;X++)Z.push(X,X+1,0);this.setIndex(Z),this.setAttribute("position",new W8(U,3)),this.setAttribute("normal",new W8(q,3)),this.setAttribute("uv",new W8(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new v6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class J8 extends t8{constructor(J=1,Q=1,$=1,K=32,Z=1,U=!1,q=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:Z,openEnded:U,thetaStart:q,thetaLength:Y};let W=this;K=Math.floor(K),Z=Math.floor(Z);let N=[],X=[],F=[],E=[],O=0,D=[],V=$/2,H=0;if(G(),U===!1){if(J>0)_(!0);if(Q>0)_(!1)}this.setIndex(N),this.setAttribute("position",new W8(X,3)),this.setAttribute("normal",new W8(F,3)),this.setAttribute("uv",new W8(E,2));function G(){let R=new A,k=new A,P=0,L=(Q-J)/$;for(let I=0;I<=Z;I++){let T=[],M=I/Z,z=M*(Q-J)+J;for(let w=0;w<=K;w++){let f=w/K,x=f*Y+q,d=Math.sin(x),p=Math.cos(x);k.x=z*d,k.y=-M*$+V,k.z=z*p,X.push(k.x,k.y,k.z),R.set(d,L,p).normalize(),F.push(R.x,R.y,R.z),E.push(f,1-M),T.push(O++)}D.push(T)}for(let I=0;I<K;I++)for(let T=0;T<Z;T++){let M=D[T][I],z=D[T+1][I],w=D[T+1][I+1],f=D[T][I+1];if(J>0||T!==0)N.push(M,z,f),P+=3;if(Q>0||T!==Z-1)N.push(z,w,f),P+=3}W.addGroup(H,P,0),H+=P}function _(R){let k=O,P=new R0,L=new A,I=0,T=R===!0?J:Q,M=R===!0?1:-1;for(let w=1;w<=K;w++)X.push(0,V*M,0),F.push(0,M,0),E.push(0.5,0.5),O++;let z=O;for(let w=0;w<=K;w++){let x=w/K*Y+q,d=Math.cos(x),p=Math.sin(x);L.x=T*p,L.y=V*M,L.z=T*d,X.push(L.x,L.y,L.z),F.push(0,M,0),P.x=d*0.5+0.5,P.y=p*0.5*M+0.5,E.push(P.x,P.y),O++}for(let w=0;w<K;w++){let f=k+w,x=z+w;if(R===!0)N.push(x,x+1,f);else N.push(x+1,x,f);I+=3}W.addGroup(H,I,R===!0?1:2),H+=I}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new J8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class n8 extends cJ{constructor(J){super(J);this.uuid=GJ(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,K=this.holes.length;$<K;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let K=this.holes[Q];J.holes.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(new cJ().fromJSON(K))}return this}}var jq={triangulate:function(J,Q,$=2){let K=Q&&Q.length,Z=K?Q[0]*$:J.length,U=U1(J,0,Z,$,!0),q=[];if(!U||U.next===U.prev)return q;let Y,W,N,X,F,E,O;if(K)U=bq(J,Q,U,$);if(J.length>80*$){Y=N=J[0],W=X=J[1];for(let D=$;D<Z;D+=$){if(F=J[D],E=J[D+1],F<Y)Y=F;if(E<W)W=E;if(F>N)N=F;if(E>X)X=E}O=Math.max(N-Y,X-W),O=O!==0?32767/O:0}return C7(U,q,$,Y,W,O,0),q}};function U1(J,Q,$,K,Z){let U,q;if(Z===iq(J,Q,$,K)>0)for(U=Q;U<$;U+=K)q=nZ(U,J[U],J[U+1],q);else for(U=$-K;U>=Q;U-=K)q=nZ(U,J[U],J[U+1],q);if(q&&aQ(q,q.next))A7(q),q=q.next;return q}function XJ(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,K;do if(K=!1,!$.steiner&&(aQ($,$.next)||g8($.prev,$,$.next)===0)){if(A7($),$=Q=$.prev,$===$.next)break;K=!0}else $=$.next;while(K||$!==Q);return Q}function C7(J,Q,$,K,Z,U,q){if(!J)return;if(!q&&U)uq(J,K,Z,U);let Y=J,W,N;while(J.prev!==J.next){if(W=J.prev,N=J.next,U?vq(J,K,Z,U):yq(J)){Q.push(W.i/$|0),Q.push(J.i/$|0),Q.push(N.i/$|0),A7(J),J=N.next,Y=N.next;continue}if(J=N,J===Y){if(!q)C7(XJ(J),Q,$,K,Z,U,1);else if(q===1)J=fq(XJ(J),Q,$),C7(J,Q,$,K,Z,U,2);else if(q===2)xq(J,Q,$,K,Z,U);break}}}function yq(J){let Q=J.prev,$=J,K=J.next;if(g8(Q,$,K)>=0)return!1;let Z=Q.x,U=$.x,q=K.x,Y=Q.y,W=$.y,N=K.y,X=Z<U?Z<q?Z:q:U<q?U:q,F=Y<W?Y<N?Y:N:W<N?W:N,E=Z>U?Z>q?Z:q:U>q?U:q,O=Y>W?Y>N?Y:N:W>N?W:N,D=K.next;while(D!==Q){if(D.x>=X&&D.x<=E&&D.y>=F&&D.y<=O&&dJ(Z,Y,U,W,q,N,D.x,D.y)&&g8(D.prev,D,D.next)>=0)return!1;D=D.next}return!0}function vq(J,Q,$,K){let Z=J.prev,U=J,q=J.next;if(g8(Z,U,q)>=0)return!1;let Y=Z.x,W=U.x,N=q.x,X=Z.y,F=U.y,E=q.y,O=Y<W?Y<N?Y:N:W<N?W:N,D=X<F?X<E?X:E:F<E?F:E,V=Y>W?Y>N?Y:N:W>N?W:N,H=X>F?X>E?X:E:F>E?F:E,G=p$(O,D,Q,$,K),_=p$(V,H,Q,$,K),R=J.prevZ,k=J.nextZ;while(R&&R.z>=G&&k&&k.z<=_){if(R.x>=O&&R.x<=V&&R.y>=D&&R.y<=H&&R!==Z&&R!==q&&dJ(Y,X,W,F,N,E,R.x,R.y)&&g8(R.prev,R,R.next)>=0)return!1;if(R=R.prevZ,k.x>=O&&k.x<=V&&k.y>=D&&k.y<=H&&k!==Z&&k!==q&&dJ(Y,X,W,F,N,E,k.x,k.y)&&g8(k.prev,k,k.next)>=0)return!1;k=k.nextZ}while(R&&R.z>=G){if(R.x>=O&&R.x<=V&&R.y>=D&&R.y<=H&&R!==Z&&R!==q&&dJ(Y,X,W,F,N,E,R.x,R.y)&&g8(R.prev,R,R.next)>=0)return!1;R=R.prevZ}while(k&&k.z<=_){if(k.x>=O&&k.x<=V&&k.y>=D&&k.y<=H&&k!==Z&&k!==q&&dJ(Y,X,W,F,N,E,k.x,k.y)&&g8(k.prev,k,k.next)>=0)return!1;k=k.nextZ}return!0}function fq(J,Q,$){let K=J;do{let Z=K.prev,U=K.next.next;if(!aQ(Z,U)&&q1(Z,K,K.next,U)&&P7(Z,U)&&P7(U,Z))Q.push(Z.i/$|0),Q.push(K.i/$|0),Q.push(U.i/$|0),A7(K),A7(K.next),K=J=U;K=K.next}while(K!==J);return XJ(K)}function xq(J,Q,$,K,Z,U){let q=J;do{let Y=q.next.next;while(Y!==q.prev){if(q.i!==Y.i&&cq(q,Y)){let W=Y1(q,Y);q=XJ(q,q.next),W=XJ(W,W.next),C7(q,Q,$,K,Z,U,0),C7(W,Q,$,K,Z,U,0);return}Y=Y.next}q=q.next}while(q!==J)}function bq(J,Q,$,K){let Z=[],U,q,Y,W,N;for(U=0,q=Q.length;U<q;U++){if(Y=Q[U]*K,W=U<q-1?Q[U+1]*K:J.length,N=U1(J,Y,W,K,!1),N===N.next)N.steiner=!0;Z.push(lq(N))}Z.sort(hq);for(U=0;U<Z.length;U++)$=gq(Z[U],$);return $}function hq(J,Q){return J.x-Q.x}function gq(J,Q){let $=pq(J,Q);if(!$)return Q;let K=Y1($,J);return XJ(K,K.next),XJ($,$.next)}function pq(J,Q){let $=Q,K=-1/0,Z,U=J.x,q=J.y;do{if(q<=$.y&&q>=$.next.y&&$.next.y!==$.y){let E=$.x+(q-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=U&&E>K){if(K=E,Z=$.x<$.next.x?$:$.next,E===U)return Z}}$=$.next}while($!==Q);if(!Z)return null;let Y=Z,W=Z.x,N=Z.y,X=1/0,F;$=Z;do{if(U>=$.x&&$.x>=W&&U!==$.x&&dJ(q<N?U:K,q,W,N,q<N?K:U,q,$.x,$.y)){if(F=Math.abs(q-$.y)/(U-$.x),P7($,J)&&(F<X||F===X&&($.x>Z.x||$.x===Z.x&&mq(Z,$))))Z=$,X=F}$=$.next}while($!==Y);return Z}function mq(J,Q){return g8(J.prev,J,Q.prev)<0&&g8(Q.next,J,J.next)<0}function uq(J,Q,$,K){let Z=J;do{if(Z.z===0)Z.z=p$(Z.x,Z.y,Q,$,K);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==J);Z.prevZ.nextZ=null,Z.prevZ=null,dq(Z)}function dq(J){let Q,$,K,Z,U,q,Y,W,N=1;do{$=J,J=null,U=null,q=0;while($){q++,K=$,Y=0;for(Q=0;Q<N;Q++)if(Y++,K=K.nextZ,!K)break;W=N;while(Y>0||W>0&&K){if(Y!==0&&(W===0||!K||$.z<=K.z))Z=$,$=$.nextZ,Y--;else Z=K,K=K.nextZ,W--;if(U)U.nextZ=Z;else J=Z;Z.prevZ=U,U=Z}$=K}U.nextZ=null,N*=2}while(q>1);return J}function p$(J,Q,$,K,Z){return J=(J-$)*Z|0,Q=(Q-K)*Z|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function lq(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function dJ(J,Q,$,K,Z,U,q,Y){return(Z-q)*(Q-Y)>=(J-q)*(U-Y)&&(J-q)*(K-Y)>=($-q)*(Q-Y)&&($-q)*(U-Y)>=(Z-q)*(K-Y)}function cq(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!nq(J,Q)&&(P7(J,Q)&&P7(Q,J)&&sq(J,Q)&&(g8(J.prev,J,Q.prev)||g8(J,Q.prev,Q))||aQ(J,Q)&&g8(J.prev,J,J.next)>0&&g8(Q.prev,Q,Q.next)>0)}function g8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function aQ(J,Q){return J.x===Q.x&&J.y===Q.y}function q1(J,Q,$,K){let Z=VQ(g8(J,Q,$)),U=VQ(g8(J,Q,K)),q=VQ(g8($,K,J)),Y=VQ(g8($,K,Q));if(Z!==U&&q!==Y)return!0;if(Z===0&&DQ(J,$,Q))return!0;if(U===0&&DQ(J,K,Q))return!0;if(q===0&&DQ($,J,K))return!0;if(Y===0&&DQ($,Q,K))return!0;return!1}function DQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function VQ(J){return J>0?1:J<0?-1:0}function nq(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&q1($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function P7(J,Q){return g8(J.prev,J,J.next)<0?g8(J,Q,J.next)>=0&&g8(J,J.prev,Q)>=0:g8(J,Q,J.prev)<0||g8(J,J.next,Q)<0}function sq(J,Q){let $=J,K=!1,Z=(J.x+Q.x)/2,U=(J.y+Q.y)/2;do{if($.y>U!==$.next.y>U&&$.next.y!==$.y&&Z<($.next.x-$.x)*(U-$.y)/($.next.y-$.y)+$.x)K=!K;$=$.next}while($!==J);return K}function Y1(J,Q){let $=new m$(J.i,J.x,J.y),K=new m$(Q.i,Q.x,Q.y),Z=J.next,U=Q.prev;return J.next=Q,Q.prev=J,$.next=Z,Z.prev=$,K.next=$,$.prev=K,U.next=K,K.prev=U,K}function nZ(J,Q,$,K){let Z=new m$(J,Q,$);if(!K)Z.prev=Z,Z.next=Z;else Z.next=K.next,Z.prev=K,K.next.prev=Z,K.next=Z;return Z}function A7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function m$(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iq(J,Q,$,K){let Z=0;for(let U=Q,q=$-K;U<$;U+=K)Z+=(J[q]-J[U])*(J[U+1]+J[q+1]),q=U;return Z}class w6{static area(J){let Q=J.length,$=0;for(let K=Q-1,Z=0;Z<Q;K=Z++)$+=J[K].x*J[Z].y-J[Z].x*J[K].y;return $*0.5}static isClockWise(J){return w6.area(J)<0}static triangulateShape(J,Q){let $=[],K=[],Z=[];sZ(J),iZ($,J);let U=J.length;Q.forEach(sZ);for(let Y=0;Y<Q.length;Y++)K.push(U),U+=Q[Y].length,iZ($,Q[Y]);let q=jq.triangulate($,K);for(let Y=0;Y<q.length;Y+=3)Z.push(q.slice(Y,Y+3));return Z}}function sZ(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function iZ(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class v9 extends t8{constructor(J=new n8([new R0(0.5,0.5),new R0(-0.5,0.5),new R0(-0.5,-0.5),new R0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,K=[],Z=[];for(let q=0,Y=J.length;q<Y;q++){let W=J[q];U(W)}this.setAttribute("position",new W8(K,3)),this.setAttribute("uv",new W8(Z,2)),this.computeVertexNormals();function U(q){let Y=[],W=Q.curveSegments!==void 0?Q.curveSegments:12,N=Q.steps!==void 0?Q.steps:1,X=Q.depth!==void 0?Q.depth:1,F=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,E=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,O=Q.bevelSize!==void 0?Q.bevelSize:E-0.1,D=Q.bevelOffset!==void 0?Q.bevelOffset:0,V=Q.bevelSegments!==void 0?Q.bevelSegments:3,H=Q.extrudePath,G=Q.UVGenerator!==void 0?Q.UVGenerator:oq,_,R=!1,k,P,L,I;if(H)_=H.getSpacedPoints(N),R=!0,F=!1,k=H.computeFrenetFrames(N,!1),P=new A,L=new A,I=new A;if(!F)V=0,E=0,O=0,D=0;let T=q.extractPoints(W),M=T.shape,z=T.holes;if(!w6.isClockWise(M)){M=M.reverse();for(let t=0,O0=z.length;t<O0;t++){let S=z[t];if(w6.isClockWise(S))z[t]=S.reverse()}}let f=w6.triangulateShape(M,z),x=M;for(let t=0,O0=z.length;t<O0;t++){let S=z[t];M=M.concat(S)}function d(t,O0,S){if(!O0)console.error("THREE.ExtrudeGeometry: vec does not exist");return t.clone().addScaledVector(O0,S)}let p=M.length,u=f.length;function a(t,O0,S){let k0,E0,j0,$0=t.x-O0.x,u0=t.y-O0.y,_0=S.x-t.x,x0=S.y-t.y,v=$0*$0+u0*u0,B=$0*x0-u0*_0;if(Math.abs(B)>Number.EPSILON){let n=Math.sqrt(v),q0=Math.sqrt(_0*_0+x0*x0),W0=O0.x-u0/n,e=O0.y+$0/n,i0=S.x-x0/q0,P0=S.y+_0/q0,A0=((i0-W0)*x0-(P0-e)*_0)/($0*x0-u0*_0);k0=W0+$0*A0-t.x,E0=e+u0*A0-t.y;let t0=k0*k0+E0*E0;if(t0<=2)return new R0(k0,E0);else j0=Math.sqrt(t0/2)}else{let n=!1;if($0>Number.EPSILON){if(_0>Number.EPSILON)n=!0}else if($0<-Number.EPSILON){if(_0<-Number.EPSILON)n=!0}else if(Math.sign(u0)===Math.sign(x0))n=!0;if(n)k0=-u0,E0=$0,j0=Math.sqrt(v);else k0=$0,E0=u0,j0=Math.sqrt(v/2)}return new R0(k0/j0,E0/j0)}let c=[];for(let t=0,O0=x.length,S=O0-1,k0=t+1;t<O0;t++,S++,k0++){if(S===O0)S=0;if(k0===O0)k0=0;c[t]=a(x[t],x[S],x[k0])}let J0=[],Y0,H0=c.concat();for(let t=0,O0=z.length;t<O0;t++){let S=z[t];Y0=[];for(let k0=0,E0=S.length,j0=E0-1,$0=k0+1;k0<E0;k0++,j0++,$0++){if(j0===E0)j0=0;if($0===E0)$0=0;Y0[k0]=a(S[k0],S[j0],S[$0])}J0.push(Y0),H0=H0.concat(Y0)}for(let t=0;t<V;t++){let O0=t/V,S=E*Math.cos(O0*Math.PI/2),k0=O*Math.sin(O0*Math.PI/2)+D;for(let E0=0,j0=x.length;E0<j0;E0++){let $0=d(x[E0],c[E0],k0);N0($0.x,$0.y,-S)}for(let E0=0,j0=z.length;E0<j0;E0++){let $0=z[E0];Y0=J0[E0];for(let u0=0,_0=$0.length;u0<_0;u0++){let x0=d($0[u0],Y0[u0],k0);N0(x0.x,x0.y,-S)}}}let F0=O+D;for(let t=0;t<p;t++){let O0=F?d(M[t],H0[t],F0):M[t];if(!R)N0(O0.x,O0.y,0);else L.copy(k.normals[0]).multiplyScalar(O0.x),P.copy(k.binormals[0]).multiplyScalar(O0.y),I.copy(_[0]).add(L).add(P),N0(I.x,I.y,I.z)}for(let t=1;t<=N;t++)for(let O0=0;O0<p;O0++){let S=F?d(M[O0],H0[O0],F0):M[O0];if(!R)N0(S.x,S.y,X/N*t);else L.copy(k.normals[t]).multiplyScalar(S.x),P.copy(k.binormals[t]).multiplyScalar(S.y),I.copy(_[t]).add(L).add(P),N0(I.x,I.y,I.z)}for(let t=V-1;t>=0;t--){let O0=t/V,S=E*Math.cos(O0*Math.PI/2),k0=O*Math.sin(O0*Math.PI/2)+D;for(let E0=0,j0=x.length;E0<j0;E0++){let $0=d(x[E0],c[E0],k0);N0($0.x,$0.y,X+S)}for(let E0=0,j0=z.length;E0<j0;E0++){let $0=z[E0];Y0=J0[E0];for(let u0=0,_0=$0.length;u0<_0;u0++){let x0=d($0[u0],Y0[u0],k0);if(!R)N0(x0.x,x0.y,X+S);else N0(x0.x,x0.y+_[N-1].y,_[N-1].x+S)}}}s(),U0();function s(){let t=K.length/3;if(F){let O0=0,S=p*O0;for(let k0=0;k0<u;k0++){let E0=f[k0];Q0(E0[2]+S,E0[1]+S,E0[0]+S)}O0=N+V*2,S=p*O0;for(let k0=0;k0<u;k0++){let E0=f[k0];Q0(E0[0]+S,E0[1]+S,E0[2]+S)}}else{for(let O0=0;O0<u;O0++){let S=f[O0];Q0(S[2],S[1],S[0])}for(let O0=0;O0<u;O0++){let S=f[O0];Q0(S[0]+p*N,S[1]+p*N,S[2]+p*N)}}$.addGroup(t,K.length/3-t,0)}function U0(){let t=K.length/3,O0=0;L0(x,O0),O0+=x.length;for(let S=0,k0=z.length;S<k0;S++){let E0=z[S];L0(E0,O0),O0+=E0.length}$.addGroup(t,K.length/3-t,1)}function L0(t,O0){let S=t.length;while(--S>=0){let k0=S,E0=S-1;if(E0<0)E0=t.length-1;for(let j0=0,$0=N+V*2;j0<$0;j0++){let u0=p*j0,_0=p*(j0+1),x0=O0+k0+u0,v=O0+E0+u0,B=O0+E0+_0,n=O0+k0+_0;z0(x0,v,B,n)}}}function N0(t,O0,S){Y.push(t),Y.push(O0),Y.push(S)}function Q0(t,O0,S){l0(t),l0(O0),l0(S);let k0=K.length/3,E0=G.generateTopUV($,K,k0-3,k0-2,k0-1);m0(E0[0]),m0(E0[1]),m0(E0[2])}function z0(t,O0,S,k0){l0(t),l0(O0),l0(k0),l0(O0),l0(S),l0(k0);let E0=K.length/3,j0=G.generateSideWallUV($,K,E0-6,E0-3,E0-2,E0-1);m0(j0[0]),m0(j0[1]),m0(j0[3]),m0(j0[1]),m0(j0[2]),m0(j0[3])}function l0(t){K.push(Y[t*3+0]),K.push(Y[t*3+1]),K.push(Y[t*3+2])}function m0(t){Z.push(t.x),Z.push(t.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return aq(Q,$,J)}static fromJSON(J,Q){let $=[];for(let Z=0,U=J.shapes.length;Z<U;Z++){let q=Q[J.shapes[Z]];$.push(q)}let K=J.options.extrudePath;if(K!==void 0)J.options.extrudePath=new MQ[K.type]().fromJSON(K);return new v9($,J.options)}}var oq={generateTopUV:function(J,Q,$,K,Z){let U=Q[$*3],q=Q[$*3+1],Y=Q[K*3],W=Q[K*3+1],N=Q[Z*3],X=Q[Z*3+1];return[new R0(U,q),new R0(Y,W),new R0(N,X)]},generateSideWallUV:function(J,Q,$,K,Z,U){let q=Q[$*3],Y=Q[$*3+1],W=Q[$*3+2],N=Q[K*3],X=Q[K*3+1],F=Q[K*3+2],E=Q[Z*3],O=Q[Z*3+1],D=Q[Z*3+2],V=Q[U*3],H=Q[U*3+1],G=Q[U*3+2];if(Math.abs(Y-X)<Math.abs(q-N))return[new R0(q,1-W),new R0(N,1-F),new R0(E,1-D),new R0(V,1-G)];else return[new R0(Y,1-W),new R0(X,1-F),new R0(O,1-D),new R0(H,1-G)]}};function aq(J,Q,$){if($.shapes=[],Array.isArray(J))for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.shapes.push(U.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class M8 extends t8{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,U=Q/2,q=Math.floor($),Y=Math.floor(K),W=q+1,N=Y+1,X=J/q,F=Q/Y,E=[],O=[],D=[],V=[];for(let H=0;H<N;H++){let G=H*F-U;for(let _=0;_<W;_++){let R=_*X-Z;O.push(R,-G,0),D.push(0,0,1),V.push(_/q),V.push(1-H/Y)}}for(let H=0;H<Y;H++)for(let G=0;G<q;G++){let _=G+W*H,R=G+W*(H+1),k=G+1+W*(H+1),P=G+1+W*H;E.push(_,R,P),E.push(R,k,P)}this.setIndex(E),this.setAttribute("position",new W8(O,3)),this.setAttribute("normal",new W8(D,3)),this.setAttribute("uv",new W8(V,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M8(J.width,J.height,J.widthSegments,J.heightSegments)}}class u7 extends t8{constructor(J=0.5,Q=1,$=32,K=1,Z=0,U=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:K,thetaStart:Z,thetaLength:U},$=Math.max(3,$),K=Math.max(1,K);let q=[],Y=[],W=[],N=[],X=J,F=(Q-J)/K,E=new A,O=new R0;for(let D=0;D<=K;D++){for(let V=0;V<=$;V++){let H=Z+V/$*U;E.x=X*Math.cos(H),E.y=X*Math.sin(H),Y.push(E.x,E.y,E.z),W.push(0,0,1),O.x=(E.x/Q+1)/2,O.y=(E.y/Q+1)/2,N.push(O.x,O.y)}X+=F}for(let D=0;D<K;D++){let V=D*($+1);for(let H=0;H<$;H++){let G=H+V,_=G,R=G+$+1,k=G+$+2,P=G+1;q.push(_,R,P),q.push(R,k,P)}}this.setIndex(q),this.setAttribute("position",new W8(Y,3)),this.setAttribute("normal",new W8(W,3)),this.setAttribute("uv",new W8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new u7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class f9 extends t8{constructor(J=new n8([new R0(0,0.5),new R0(-0.5,-0.5),new R0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],K=[],Z=[],U=[],q=0,Y=0;if(Array.isArray(J)===!1)W(J);else for(let N=0;N<J.length;N++)W(J[N]),this.addGroup(q,Y,N),q+=Y,Y=0;this.setIndex($),this.setAttribute("position",new W8(K,3)),this.setAttribute("normal",new W8(Z,3)),this.setAttribute("uv",new W8(U,2));function W(N){let X=K.length/3,F=N.extractPoints(Q),E=F.shape,O=F.holes;if(w6.isClockWise(E)===!1)E=E.reverse();for(let V=0,H=O.length;V<H;V++){let G=O[V];if(w6.isClockWise(G)===!0)O[V]=G.reverse()}let D=w6.triangulateShape(E,O);for(let V=0,H=O.length;V<H;V++){let G=O[V];E=E.concat(G)}for(let V=0,H=E.length;V<H;V++){let G=E[V];K.push(G.x,G.y,0),Z.push(0,0,1),U.push(G.x,G.y)}for(let V=0,H=D.length;V<H;V++){let G=D[V],_=G[0]+X,R=G[1]+X,k=G[2]+X;$.push(_,R,k),Y+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return rq(Q,J)}static fromJSON(J,Q){let $=[];for(let K=0,Z=J.shapes.length;K<Z;K++){let U=Q[J.shapes[K]];$.push(U)}return new f9($,J.curveSegments)}}function rq(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,K=J.length;$<K;$++){let Z=J[$];Q.shapes.push(Z.uuid)}else Q.shapes.push(J.uuid);return Q}class Q7 extends t8{constructor(J=1,Q=32,$=16,K=0,Z=Math.PI*2,U=0,q=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:Z,thetaStart:U,thetaLength:q},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(U+q,Math.PI),W=0,N=[],X=new A,F=new A,E=[],O=[],D=[],V=[];for(let H=0;H<=$;H++){let G=[],_=H/$,R=0;if(H===0&&U===0)R=0.5/Q;else if(H===$&&Y===Math.PI)R=-0.5/Q;for(let k=0;k<=Q;k++){let P=k/Q;X.x=-J*Math.cos(K+P*Z)*Math.sin(U+_*q),X.y=J*Math.cos(U+_*q),X.z=J*Math.sin(K+P*Z)*Math.sin(U+_*q),O.push(X.x,X.y,X.z),F.copy(X).normalize(),D.push(F.x,F.y,F.z),V.push(P+R,1-_),G.push(W++)}N.push(G)}for(let H=0;H<$;H++)for(let G=0;G<Q;G++){let _=N[H][G+1],R=N[H][G],k=N[H+1][G],P=N[H+1][G+1];if(H!==0||U>0)E.push(_,R,P);if(H!==$-1||Y<Math.PI)E.push(R,k,P)}this.setIndex(E),this.setAttribute("position",new W8(O,3)),this.setAttribute("normal",new W8(D,3)),this.setAttribute("uv",new W8(V,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Q7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class $6 extends t8{constructor(J=1,Q=0.4,$=12,K=48,Z=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:Z},$=Math.floor($),K=Math.floor(K);let U=[],q=[],Y=[],W=[],N=new A,X=new A,F=new A;for(let E=0;E<=$;E++)for(let O=0;O<=K;O++){let D=O/K*Z,V=E/$*Math.PI*2;X.x=(J+Q*Math.cos(V))*Math.cos(D),X.y=(J+Q*Math.cos(V))*Math.sin(D),X.z=Q*Math.sin(V),q.push(X.x,X.y,X.z),N.x=J*Math.cos(D),N.y=J*Math.sin(D),F.subVectors(X,N).normalize(),Y.push(F.x,F.y,F.z),W.push(O/K),W.push(E/$)}for(let E=1;E<=$;E++)for(let O=1;O<=K;O++){let D=(K+1)*E+O-1,V=(K+1)*(E-1)+O-1,H=(K+1)*(E-1)+O,G=(K+1)*E+O;U.push(D,V,G),U.push(V,H,G)}this.setIndex(U),this.setAttribute("position",new W8(q,3)),this.setAttribute("normal",new W8(Y,3)),this.setAttribute("uv",new W8(W,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new $6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class $7 extends t8{constructor(J=new iQ(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),Q=64,$=1,K=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:K,closed:Z};let U=J.computeFrenetFrames(Q,Z);this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals;let q=new A,Y=new A,W=new R0,N=new A,X=[],F=[],E=[],O=[];D(),this.setIndex(O),this.setAttribute("position",new W8(X,3)),this.setAttribute("normal",new W8(F,3)),this.setAttribute("uv",new W8(E,2));function D(){for(let _=0;_<Q;_++)V(_);V(Z===!1?Q:0),G(),H()}function V(_){N=J.getPointAt(_/Q,N);let R=U.normals[_],k=U.binormals[_];for(let P=0;P<=K;P++){let L=P/K*Math.PI*2,I=Math.sin(L),T=-Math.cos(L);Y.x=T*R.x+I*k.x,Y.y=T*R.y+I*k.y,Y.z=T*R.z+I*k.z,Y.normalize(),F.push(Y.x,Y.y,Y.z),q.x=N.x+$*Y.x,q.y=N.y+$*Y.y,q.z=N.z+$*Y.z,X.push(q.x,q.y,q.z)}}function H(){for(let _=1;_<=Q;_++)for(let R=1;R<=K;R++){let k=(K+1)*(_-1)+(R-1),P=(K+1)*_+(R-1),L=(K+1)*_+R,I=(K+1)*(_-1)+R;O.push(k,P,I),O.push(P,L,I)}}function G(){for(let _=0;_<=Q;_++)for(let R=0;R<=K;R++)W.x=_/Q,W.y=R/K,E.push(W.x,W.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new $7(new MQ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class p0 extends RJ{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new X8(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X8(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Q6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class dK extends RJ{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class lK extends RJ{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function RQ(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function tq(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class K7{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let U;Q:{K:if(!(J<K)){for(let q=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===q)break;if(Z=K,K=Q[++$],J<K)break J}U=Q.length;break Q}if(!(J>=Z)){let q=Q[1];if(J<q)$=2,Z=q;for(let Y=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}U=$,$=0;break Q}break $}while($<U){let q=$+U>>>1;if(J<Q[q])U=q;else $=q+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let U=0;U!==K;++U)Q[U]=$[Z+U];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class cK extends K7{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,U=J+1,q=K[Z],Y=K[U];if(q===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,q=2*Q-$;break;case 2402:Z=K.length-2,q=Q+K[Z]-K[Z+1];break;default:Z=J,q=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,Y=2*$-Q;break;case 2402:U=1,Y=$+K[1]-K[0];break;default:U=J-1,Y=Q}let W=($-Q)*0.5,N=this.valueSize;this._weightPrev=W/(Q-q),this._weightNext=W/(Y-$),this._offsetPrev=Z*N,this._offsetNext=U*N}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,q=this.valueSize,Y=J*q,W=Y-q,N=this._offsetPrev,X=this._offsetNext,F=this._weightPrev,E=this._weightNext,O=($-Q)/(K-Q),D=O*O,V=D*O,H=-F*V+2*F*D-F*O,G=(1+F)*V+(-1.5-2*F)*D+(-0.5+F)*O+1,_=(-1-E)*V+(1.5+E)*D+0.5*O,R=E*V-E*D;for(let k=0;k!==q;++k)Z[k]=H*U[N+k]+G*U[W+k]+_*U[Y+k]+R*U[X+k];return Z}}class nK extends K7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,q=this.valueSize,Y=J*q,W=Y-q,N=($-Q)/(K-Q),X=1-N;for(let F=0;F!==q;++F)Z[F]=U[W+F]*X+U[Y+F]*N;return Z}}class sK extends K7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class K6{constructor(J,Q,$,K){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=RQ(Q,this.TimeBufferType),this.values=RQ($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:RQ(J.times,Array),values:RQ(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new sK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new nK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new cK(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,U=K-1;while(Z!==K&&$[Z]<J)++Z;while(U!==-1&&$[U]>Q)--U;if(++U,Z!==0||U!==K){if(Z>=U)U=Math.max(U,1),Z=U-1;let q=this.getValueSize();this.times=$.slice(Z,U),this.values=this.values.slice(Z*q,U*q)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let q=0;q!==Z;q++){let Y=$[q];if(typeof Y==="number"&&isNaN(Y)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,q,Y),J=!1;break}if(U!==null&&U>Y){console.error("THREE.KeyframeTrack: Out of order keys.",this,q,Y,U),J=!1;break}U=Y}if(K!==void 0){if(tq(K))for(let q=0,Y=K.length;q!==Y;++q){let W=K[q];if(isNaN(W)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,q,W),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,U=1;for(let q=1;q<Z;++q){let Y=!1,W=J[q],N=J[q+1];if(W!==N&&(q!==1||W!==J[0]))if(!K){let X=q*$,F=X-$,E=X+$;for(let O=0;O!==$;++O){let D=Q[X+O];if(D!==Q[F+O]||D!==Q[E+O]){Y=!0;break}}}else Y=!0;if(Y){if(q!==U){J[U]=J[q];let X=q*$,F=U*$;for(let E=0;E!==$;++E)Q[F+E]=Q[X+E]}++U}}if(Z>0){J[U]=J[Z];for(let q=Z*$,Y=U*$,W=0;W!==$;++W)Q[Y+W]=Q[q+W];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);return K.createInterpolant=this.createInterpolant,K}}K6.prototype.TimeBufferType=Float32Array;K6.prototype.ValueBufferType=Float32Array;K6.prototype.DefaultInterpolation=2301;class kJ extends K6{constructor(J,Q,$){super(J,Q,$)}}kJ.prototype.ValueTypeName="bool";kJ.prototype.ValueBufferType=Array;kJ.prototype.DefaultInterpolation=2300;kJ.prototype.InterpolantFactoryMethodLinear=void 0;kJ.prototype.InterpolantFactoryMethodSmooth=void 0;class iK extends K6{}iK.prototype.ValueTypeName="color";class oK extends K6{}oK.prototype.ValueTypeName="number";class aK extends K7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,q=this.valueSize,Y=($-Q)/(K-Q),W=J*q;for(let N=W+q;W!==N;W+=4)m9.slerpFlat(Z,0,U,W-q,U,W,Y);return Z}}class rQ extends K6{InterpolantFactoryMethodLinear(J){return new aK(this.times,this.values,this.getValueSize(),J)}}rQ.prototype.ValueTypeName="quaternion";rQ.prototype.InterpolantFactoryMethodSmooth=void 0;class _J extends K6{constructor(J,Q,$){super(J,Q,$)}}_J.prototype.ValueTypeName="string";_J.prototype.ValueBufferType=Array;_J.prototype.DefaultInterpolation=2300;_J.prototype.InterpolantFactoryMethodLinear=void 0;_J.prototype.InterpolantFactoryMethodSmooth=void 0;class rK extends K6{}rK.prototype.ValueTypeName="vector";var u$={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};class tK{constructor(J,Q,$){let K=this,Z=!1,U=0,q=0,Y=void 0,W=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(N){if(q++,Z===!1){if(K.onStart!==void 0)K.onStart(N,U,q)}Z=!0},this.itemEnd=function(N){if(U++,K.onProgress!==void 0)K.onProgress(N,U,q);if(U===q){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(N){if(K.onError!==void 0)K.onError(N)},this.resolveURL=function(N){if(Y)return Y(N);return N},this.setURLModifier=function(N){return Y=N,this},this.addHandler=function(N,X){return W.push(N,X),this},this.removeHandler=function(N){let X=W.indexOf(N);if(X!==-1)W.splice(X,2);return this},this.getHandler=function(N){for(let X=0,F=W.length;X<F;X+=2){let E=W[X],O=W[X+1];if(E.global)E.lastIndex=0;if(E.test(N))return O}return null}}}var N1=new tK;class d7{constructor(J){this.manager=J!==void 0?J:N1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}d7.DEFAULT_MATERIAL_NAME="__DEFAULT";var P6={};class W1 extends Error{constructor(J,Q){super(J);this.response=Q}}class eK extends d7{constructor(J){super(J)}load(J,Q,$,K){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=u$.get(J);if(Z!==void 0)return this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0),Z;if(P6[J]!==void 0){P6[J].push({onLoad:Q,onProgress:$,onError:K});return}P6[J]=[],P6[J].push({onLoad:Q,onProgress:$,onError:K});let U=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),q=this.mimeType,Y=this.responseType;fetch(U).then((W)=>{if(W.status===200||W.status===0){if(W.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream==="undefined"||W.body===void 0||W.body.getReader===void 0)return W;let N=P6[J],X=W.body.getReader(),F=W.headers.get("X-File-Size")||W.headers.get("Content-Length"),E=F?parseInt(F):0,O=E!==0,D=0,V=new ReadableStream({start(H){G();function G(){X.read().then(({done:_,value:R})=>{if(_)H.close();else{D+=R.byteLength;let k=new ProgressEvent("progress",{lengthComputable:O,loaded:D,total:E});for(let P=0,L=N.length;P<L;P++){let I=N[P];if(I.onProgress)I.onProgress(k)}H.enqueue(R),G()}},(_)=>{H.error(_)})}}});return new Response(V)}else throw new W1(`fetch for "${W.url}" responded with ${W.status}: ${W.statusText}`,W)}).then((W)=>{switch(Y){case"arraybuffer":return W.arrayBuffer();case"blob":return W.blob();case"document":return W.text().then((N)=>{return new DOMParser().parseFromString(N,q)});case"json":return W.json();default:if(q===void 0)return W.text();else{let X=/charset="?([^;"\s]*)"?/i.exec(q),F=X&&X[1]?X[1].toLowerCase():void 0,E=new TextDecoder(F);return W.arrayBuffer().then((O)=>E.decode(O))}}}).then((W)=>{u$.add(J,W);let N=P6[J];delete P6[J];for(let X=0,F=N.length;X<F;X++){let E=N[X];if(E.onLoad)E.onLoad(W)}}).catch((W)=>{let N=P6[J];if(N===void 0)throw this.manager.itemError(J),W;delete P6[J];for(let X=0,F=N.length;X<F;X++){let E=N[X];if(E.onError)E.onError(W)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}}class tQ extends d7{constructor(J){super(J)}load(J,Q,$,K){let Z=this,U=new bK,q=new eK(this.manager);return q.setResponseType("arraybuffer"),q.setRequestHeader(this.requestHeader),q.setPath(this.path),q.setWithCredentials(Z.withCredentials),q.load(J,function(Y){let W;try{W=Z.parse(Y)}catch(N){if(K!==void 0)K(N);else{console.error(N);return}}if(W.image!==void 0)U.image=W.image;else if(W.data!==void 0)U.image.width=W.width,U.image.height=W.height,U.image.data=W.data;if(U.wrapS=W.wrapS!==void 0?W.wrapS:1001,U.wrapT=W.wrapT!==void 0?W.wrapT:1001,U.magFilter=W.magFilter!==void 0?W.magFilter:1006,U.minFilter=W.minFilter!==void 0?W.minFilter:1006,U.anisotropy=W.anisotropy!==void 0?W.anisotropy:1,W.colorSpace!==void 0)U.colorSpace=W.colorSpace;if(W.flipY!==void 0)U.flipY=W.flipY;if(W.format!==void 0)U.format=W.format;if(W.type!==void 0)U.type=W.type;if(W.mipmaps!==void 0)U.mipmaps=W.mipmaps,U.minFilter=1008;if(W.mipmapCount===1)U.minFilter=1006;if(W.generateMipmaps!==void 0)U.generateMipmaps=W.generateMipmaps;if(U.needsUpdate=!0,Q)Q(U,W)},$,K),U}}class Z7 extends m8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new X8(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class U7 extends Z7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(m8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X8(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var h$=new C8,oZ=new A,aZ=new A;class eQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R0(512,512),this.map=null,this.mapPass=null,this.matrix=new C8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new g7,this._frameExtents=new R0(1,1),this._viewportCount=1,this._viewports=[new T8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;oZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(oZ),aZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(aZ),Q.updateMatrixWorld(),h$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(h$),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(h$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class X1 extends eQ{constructor(){super(new E9(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=WJ*2*J.angle*this.focus,K=this.mapSize.width/this.mapSize.height,Z=J.distance||Q.far;if($!==Q.fov||K!==Q.aspect||Z!==Q.far)Q.fov=$,Q.aspect=K,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class G6 extends Z7{constructor(J,Q,$=0,K=Math.PI/3,Z=0,U=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(m8.DEFAULT_UP),this.updateMatrix(),this.target=new m8,this.distance=$,this.angle=K,this.penumbra=Z,this.decay=U,this.map=null,this.shadow=new X1}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var rZ=new C8,z7=new A,g$=new A;class E1 extends eQ{constructor(){super(new E9(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new R0(4,2),this._viewportCount=6,this._viewports=[new T8(2,1,1,1),new T8(0,1,1,1),new T8(3,1,1,1),new T8(1,1,1,1),new T8(3,0,1,1),new T8(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,K=this.matrix,Z=J.distance||$.far;if(Z!==$.far)$.far=Z,$.updateProjectionMatrix();z7.setFromMatrixPosition(J.matrixWorld),$.position.copy(z7),g$.copy($.position),g$.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(g$),$.updateMatrixWorld(),K.makeTranslation(-z7.x,-z7.y,-z7.z),rZ.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rZ)}}class f6 extends Z7{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new E1}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class J$ extends uQ{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,U=$+J,q=K+Q,Y=K-Q;if(this.view!==null&&this.view.enabled){let W=(this.right-this.left)/this.view.fullWidth/this.zoom,N=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=W*this.view.offsetX,U=Z+W*this.view.width,q-=N*this.view.offsetY,Y=q-N*this.view.height}this.projectionMatrix.makeOrthographic(Z,U,q,Y,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class F1 extends eQ{constructor(){super(new J$(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class e6 extends Z7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(m8.DEFAULT_UP),this.updateMatrix(),this.target=new m8,this.shadow=new F1}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class JZ extends E9{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var QZ="\\[\\]\\.:\\/",eq=new RegExp("["+QZ+"]","g"),$Z="[^"+QZ+"]",JY="[^"+QZ.replace("\\.","")+"]",QY=/((?:WC+[\/:])*)/.source.replace("WC",$Z),$Y=/(WCOD+)?/.source.replace("WCOD",JY),KY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$Z),ZY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$Z),UY=new RegExp("^"+QY+$Y+KY+ZY+"$"),qY=["material","materials","bones","map"];class O1{constructor(J,Q,$){let K=$||A8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class A8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||A8.parseTrackName(Q),this.node=A8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new A8(J,Q,$);else return new A8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(eq,"")}static parseTrackName(J){let Q=UY.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(qY.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let U=0;U<Z.length;U++){let q=Z[U];if(q.name===Q||q.uuid===Q)return q;let Y=$(q.children);if(Y)return Y}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=A8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let W=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let N=0;N<J.length;N++)if(J[N].name===W){W=N;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(W!==void 0){if(J[W]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[W]}}let U=J[K];if(U===void 0){let W=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+W+"."+K+" but it wasn't found.",J);return}let q=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)q=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)q=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}Y=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=Z}else if(U.fromArray!==void 0&&U.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))Y=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=K;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][q]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}A8.Composite=O1;A8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};A8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};A8.prototype.GetterByBindingType=[A8.prototype._getValue_direct,A8.prototype._getValue_array,A8.prototype._getValue_arrayElement,A8.prototype._getValue_toArray];A8.prototype.SetterByBindingTypeAndVersioning=[[A8.prototype._setValue_direct,A8.prototype._setValue_direct_setNeedsUpdate,A8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[A8.prototype._setValue_array,A8.prototype._setValue_array_setNeedsUpdate,A8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[A8.prototype._setValue_arrayElement,A8.prototype._setValue_arrayElement_setNeedsUpdate,A8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[A8.prototype._setValue_fromArray,A8.prototype._setValue_fromArray_setNeedsUpdate,A8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hF=new Float32Array(1);class l7{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=q8(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(q8(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Q$ extends j6{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function KZ(J,Q,$,K){let Z=YY(K);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function YY(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function b1(){let J=null,Q=!1,$=null,K=null;function Z(U,q){$(U,q),K=J.requestAnimationFrame(Z)}return{start:function(){if(Q===!0)return;if($===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){J.cancelAnimationFrame(K),Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function HY(J){let Q=new WeakMap;function $(Y,W){let{array:N,usage:X}=Y,F=N.byteLength,E=J.createBuffer();J.bindBuffer(W,E),J.bufferData(W,N,X),Y.onUploadCallback();let O;if(N instanceof Float32Array)O=J.FLOAT;else if(N instanceof Uint16Array)if(Y.isFloat16BufferAttribute)O=J.HALF_FLOAT;else O=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)O=J.SHORT;else if(N instanceof Uint32Array)O=J.UNSIGNED_INT;else if(N instanceof Int32Array)O=J.INT;else if(N instanceof Int8Array)O=J.BYTE;else if(N instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:E,type:O,bytesPerElement:N.BYTES_PER_ELEMENT,version:Y.version,size:F}}function K(Y,W,N){let{array:X,updateRanges:F}=W;if(J.bindBuffer(N,Y),F.length===0)J.bufferSubData(N,0,X);else{F.sort((O,D)=>O.start-D.start);let E=0;for(let O=1;O<F.length;O++){let D=F[E],V=F[O];if(V.start<=D.start+D.count+1)D.count=Math.max(D.count,V.start+V.count-D.start);else++E,F[E]=V}F.length=E+1;for(let O=0,D=F.length;O<D;O++){let V=F[O];J.bufferSubData(N,V.start*X.BYTES_PER_ELEMENT,X,V.start,V.count)}W.clearUpdateRanges()}W.onUploadCallback()}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function U(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let W=Q.get(Y);if(W)J.deleteBuffer(W.buffer),Q.delete(Y)}function q(Y,W){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let X=Q.get(Y);if(!X||X.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let N=Q.get(Y);if(N===void 0)Q.set(Y,$(Y,W));else if(N.version<Y.version){if(N.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(N.buffer,Y,W),N.version=Y.version}}return{get:Z,remove:U,update:q}}var GY=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,DY=`#ifdef USE_ALPHAHASH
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
#endif`,VY=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,RY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,MY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zY=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kY=`#ifdef USE_AOMAP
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
#endif`,_Y=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IY=`#ifdef USE_BATCHING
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
#endif`,LY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,BY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,CY=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,PY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,AY=`#ifdef USE_IRIDESCENCE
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
#endif`,TY=`#ifdef USE_BUMPMAP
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
#endif`,wY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,SY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vY=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fY=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xY=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bY=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hY=`#define PI 3.141592653589793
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
} // validated`,gY=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pY=`vec3 transformedNormal = objectNormal;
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
#endif`,mY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dY=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cY="gl_FragColor = linearToOutputTexel( gl_FragColor );",nY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sY=`#ifdef USE_ENVMAP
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
#endif`,iY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,oY=`#ifdef USE_ENVMAP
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
#endif`,aY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rY=`#ifdef USE_ENVMAP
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
#endif`,tY=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eY=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,QN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$N=`#ifdef USE_GRADIENTMAP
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
}`,KN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ZN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qN=`uniform bool receiveShadow;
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
#endif`,YN=`#ifdef USE_ENVMAP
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
#endif`,NN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,WN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,XN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,EN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FN=`PhysicalMaterial material;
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
#endif`,ON=`struct PhysicalMaterial {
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
}`,HN=`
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
#endif`,GN=`#if defined( RE_IndirectDiffuse )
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
#endif`,DN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,VN=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RN=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MN=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zN=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_N=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LN=`#if defined( USE_POINTS_UV )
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
#endif`,BN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,PN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,AN=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,TN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wN=`#ifdef USE_MORPHTARGETS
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
#endif`,SN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bN=`#ifdef USE_NORMALMAP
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
#endif`,hN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eN=`float getShadowMask() {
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
}`,JW=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QW=`#ifdef USE_SKINNING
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
#endif`,$W=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,KW=`#ifdef USE_SKINNING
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
#endif`,ZW=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UW=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qW=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YW=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,NW=`#ifdef USE_TRANSMISSION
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
#endif`,WW=`#ifdef USE_TRANSMISSION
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
#endif`,XW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OW=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,HW=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,GW=`uniform sampler2D t2D;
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
}`,DW=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VW=`#ifdef ENVMAP_TYPE_CUBE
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
}`,RW=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MW=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zW=`#include <common>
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
}`,kW=`#if DEPTH_PACKING == 3200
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
}`,_W=`#define DISTANCE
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
}`,IW=`#define DISTANCE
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
}`,LW=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BW=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CW=`uniform float scale;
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
}`,PW=`uniform vec3 diffuse;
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
}`,AW=`#include <common>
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
}`,TW=`uniform vec3 diffuse;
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
}`,wW=`#define LAMBERT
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
}`,SW=`#define LAMBERT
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
}`,jW=`#define MATCAP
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
}`,yW=`#define MATCAP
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
}`,vW=`#define NORMAL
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
}`,fW=`#define NORMAL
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
}`,xW=`#define PHONG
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
}`,bW=`#define PHONG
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
}`,hW=`#define STANDARD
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
}`,gW=`#define STANDARD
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
}`,pW=`#define TOON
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
}`,mW=`#define TOON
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
}`,uW=`uniform float size;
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
}`,dW=`uniform vec3 diffuse;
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
}`,lW=`#include <common>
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
}`,cW=`uniform vec3 color;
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
}`,nW=`uniform float rotation;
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
}`,sW=`uniform vec3 diffuse;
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
}`,Y8={alphahash_fragment:GY,alphahash_pars_fragment:DY,alphamap_fragment:VY,alphamap_pars_fragment:RY,alphatest_fragment:MY,alphatest_pars_fragment:zY,aomap_fragment:kY,aomap_pars_fragment:_Y,batching_pars_vertex:IY,batching_vertex:LY,begin_vertex:BY,beginnormal_vertex:CY,bsdfs:PY,iridescence_fragment:AY,bumpmap_pars_fragment:TY,clipping_planes_fragment:wY,clipping_planes_pars_fragment:SY,clipping_planes_pars_vertex:jY,clipping_planes_vertex:yY,color_fragment:vY,color_pars_fragment:fY,color_pars_vertex:xY,color_vertex:bY,common:hY,cube_uv_reflection_fragment:gY,defaultnormal_vertex:pY,displacementmap_pars_vertex:mY,displacementmap_vertex:uY,emissivemap_fragment:dY,emissivemap_pars_fragment:lY,colorspace_fragment:cY,colorspace_pars_fragment:nY,envmap_fragment:sY,envmap_common_pars_fragment:iY,envmap_pars_fragment:oY,envmap_pars_vertex:aY,envmap_physical_pars_fragment:YN,envmap_vertex:rY,fog_vertex:tY,fog_pars_vertex:eY,fog_fragment:JN,fog_pars_fragment:QN,gradientmap_pars_fragment:$N,lightmap_pars_fragment:KN,lights_lambert_fragment:ZN,lights_lambert_pars_fragment:UN,lights_pars_begin:qN,lights_toon_fragment:NN,lights_toon_pars_fragment:WN,lights_phong_fragment:XN,lights_phong_pars_fragment:EN,lights_physical_fragment:FN,lights_physical_pars_fragment:ON,lights_fragment_begin:HN,lights_fragment_maps:GN,lights_fragment_end:DN,logdepthbuf_fragment:VN,logdepthbuf_pars_fragment:RN,logdepthbuf_pars_vertex:MN,logdepthbuf_vertex:zN,map_fragment:kN,map_pars_fragment:_N,map_particle_fragment:IN,map_particle_pars_fragment:LN,metalnessmap_fragment:BN,metalnessmap_pars_fragment:CN,morphinstance_vertex:PN,morphcolor_vertex:AN,morphnormal_vertex:TN,morphtarget_pars_vertex:wN,morphtarget_vertex:SN,normal_fragment_begin:jN,normal_fragment_maps:yN,normal_pars_fragment:vN,normal_pars_vertex:fN,normal_vertex:xN,normalmap_pars_fragment:bN,clearcoat_normal_fragment_begin:hN,clearcoat_normal_fragment_maps:gN,clearcoat_pars_fragment:pN,iridescence_pars_fragment:mN,opaque_fragment:uN,packing:dN,premultiplied_alpha_fragment:lN,project_vertex:cN,dithering_fragment:nN,dithering_pars_fragment:sN,roughnessmap_fragment:iN,roughnessmap_pars_fragment:oN,shadowmap_pars_fragment:aN,shadowmap_pars_vertex:rN,shadowmap_vertex:tN,shadowmask_pars_fragment:eN,skinbase_vertex:JW,skinning_pars_vertex:QW,skinning_vertex:$W,skinnormal_vertex:KW,specularmap_fragment:ZW,specularmap_pars_fragment:UW,tonemapping_fragment:qW,tonemapping_pars_fragment:YW,transmission_fragment:NW,transmission_pars_fragment:WW,uv_pars_fragment:XW,uv_pars_vertex:EW,uv_vertex:FW,worldpos_vertex:OW,background_vert:HW,background_frag:GW,backgroundCube_vert:DW,backgroundCube_frag:VW,cube_vert:RW,cube_frag:MW,depth_vert:zW,depth_frag:kW,distanceRGBA_vert:_W,distanceRGBA_frag:IW,equirect_vert:LW,equirect_frag:BW,linedashed_vert:CW,linedashed_frag:PW,meshbasic_vert:AW,meshbasic_frag:TW,meshlambert_vert:wW,meshlambert_frag:SW,meshmatcap_vert:jW,meshmatcap_frag:yW,meshnormal_vert:vW,meshnormal_frag:fW,meshphong_vert:xW,meshphong_frag:bW,meshphysical_vert:hW,meshphysical_frag:gW,meshtoon_vert:pW,meshtoon_frag:mW,points_vert:uW,points_frag:dW,shadow_vert:lW,shadow_frag:cW,sprite_vert:nW,sprite_frag:sW},v0={common:{diffuse:{value:new X8(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new U8},alphaMap:{value:null},alphaMapTransform:{value:new U8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U8}},envmap:{envMap:{value:null},envMapRotation:{value:new U8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U8},normalScale:{value:new R0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new X8(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new X8(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U8},alphaTest:{value:0},uvTransform:{value:new U8}},sprite:{diffuse:{value:new X8(16777215)},opacity:{value:1},center:{value:new R0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U8},alphaMap:{value:null},alphaMapTransform:{value:new U8},alphaTest:{value:0}}},D6={basic:{uniforms:z9([v0.common,v0.specularmap,v0.envmap,v0.aomap,v0.lightmap,v0.fog]),vertexShader:Y8.meshbasic_vert,fragmentShader:Y8.meshbasic_frag},lambert:{uniforms:z9([v0.common,v0.specularmap,v0.envmap,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.fog,v0.lights,{emissive:{value:new X8(0)}}]),vertexShader:Y8.meshlambert_vert,fragmentShader:Y8.meshlambert_frag},phong:{uniforms:z9([v0.common,v0.specularmap,v0.envmap,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.fog,v0.lights,{emissive:{value:new X8(0)},specular:{value:new X8(1118481)},shininess:{value:30}}]),vertexShader:Y8.meshphong_vert,fragmentShader:Y8.meshphong_frag},standard:{uniforms:z9([v0.common,v0.envmap,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.roughnessmap,v0.metalnessmap,v0.fog,v0.lights,{emissive:{value:new X8(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y8.meshphysical_vert,fragmentShader:Y8.meshphysical_frag},toon:{uniforms:z9([v0.common,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.gradientmap,v0.fog,v0.lights,{emissive:{value:new X8(0)}}]),vertexShader:Y8.meshtoon_vert,fragmentShader:Y8.meshtoon_frag},matcap:{uniforms:z9([v0.common,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.fog,{matcap:{value:null}}]),vertexShader:Y8.meshmatcap_vert,fragmentShader:Y8.meshmatcap_frag},points:{uniforms:z9([v0.points,v0.fog]),vertexShader:Y8.points_vert,fragmentShader:Y8.points_frag},dashed:{uniforms:z9([v0.common,v0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y8.linedashed_vert,fragmentShader:Y8.linedashed_frag},depth:{uniforms:z9([v0.common,v0.displacementmap]),vertexShader:Y8.depth_vert,fragmentShader:Y8.depth_frag},normal:{uniforms:z9([v0.common,v0.bumpmap,v0.normalmap,v0.displacementmap,{opacity:{value:1}}]),vertexShader:Y8.meshnormal_vert,fragmentShader:Y8.meshnormal_frag},sprite:{uniforms:z9([v0.sprite,v0.fog]),vertexShader:Y8.sprite_vert,fragmentShader:Y8.sprite_frag},background:{uniforms:{uvTransform:{value:new U8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y8.background_vert,fragmentShader:Y8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U8}},vertexShader:Y8.backgroundCube_vert,fragmentShader:Y8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y8.cube_vert,fragmentShader:Y8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y8.equirect_vert,fragmentShader:Y8.equirect_frag},distanceRGBA:{uniforms:z9([v0.common,v0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Y8.distanceRGBA_vert,fragmentShader:Y8.distanceRGBA_frag},shadow:{uniforms:z9([v0.lights,v0.fog,{color:{value:new X8(0)},opacity:{value:1}}]),vertexShader:Y8.shadow_vert,fragmentShader:Y8.shadow_frag}};D6.physical={uniforms:z9([D6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U8},clearcoatNormalScale:{value:new R0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U8},sheen:{value:0},sheenColor:{value:new X8(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U8},transmissionSamplerSize:{value:new R0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U8},attenuationDistance:{value:0},attenuationColor:{value:new X8(0)},specularColor:{value:new X8(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U8},anisotropyVector:{value:new R0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U8}}]),vertexShader:Y8.meshphysical_vert,fragmentShader:Y8.meshphysical_frag};var $$={r:0,b:0,g:0},IJ=new Q6,iW=new C8;function oW(J,Q,$,K,Z,U,q){let Y=new X8(0),W=U===!0?0:1,N,X,F=null,E=0,O=null;function D(R){let k=R.isScene===!0?R.background:null;if(k&&k.isTexture)k=(R.backgroundBlurriness>0?$:Q).get(k);return k}function V(R){let k=!1,P=D(R);if(P===null)G(Y,W);else if(P&&P.isColor)G(P,1),k=!0;let L=J.xr.getEnvironmentBlendMode();if(L==="additive")K.buffers.color.setClear(0,0,0,1,q);else if(L==="alpha-blend")K.buffers.color.setClear(0,0,0,0,q);if(J.autoClear||k)K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function H(R,k){let P=D(k);if(P&&(P.isCubeTexture||P.mapping===S7)){if(X===void 0)X=new y(new r(1,1,1),new H6({name:"BackgroundCubeMaterial",uniforms:MJ(D6.backgroundCube.uniforms),vertexShader:D6.backgroundCube.vertexShader,fragmentShader:D6.backgroundCube.fragmentShader,side:A9,depthTest:!1,depthWrite:!1,fog:!1})),X.geometry.deleteAttribute("normal"),X.geometry.deleteAttribute("uv"),X.onBeforeRender=function(L,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(X.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(X);if(IJ.copy(k.backgroundRotation),IJ.x*=-1,IJ.y*=-1,IJ.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1)IJ.y*=-1,IJ.z*=-1;if(X.material.uniforms.envMap.value=P,X.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,X.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,X.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,X.material.uniforms.backgroundRotation.value.setFromMatrix4(iW.makeRotationFromEuler(IJ)),X.material.toneMapped=D8.getTransfer(P.colorSpace)!==f8,F!==P||E!==P.version||O!==J.toneMapping)X.material.needsUpdate=!0,F=P,E=P.version,O=J.toneMapping;X.layers.enableAll(),R.unshift(X,X.geometry,X.material,0,0,null)}else if(P&&P.isTexture){if(N===void 0)N=new y(new M8(2,2),new H6({name:"BackgroundMaterial",uniforms:MJ(D6.background.uniforms),vertexShader:D6.background.vertexShader,fragmentShader:D6.background.fragmentShader,side:a6,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),Object.defineProperty(N.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(N);if(N.material.uniforms.t2D.value=P,N.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,N.material.toneMapped=D8.getTransfer(P.colorSpace)!==f8,P.matrixAutoUpdate===!0)P.updateMatrix();if(N.material.uniforms.uvTransform.value.copy(P.matrix),F!==P||E!==P.version||O!==J.toneMapping)N.material.needsUpdate=!0,F=P,E=P.version,O=J.toneMapping;N.layers.enableAll(),R.unshift(N,N.geometry,N.material,0,0,null)}}function G(R,k){R.getRGB($$,vK(J)),K.buffers.color.setClear($$.r,$$.g,$$.b,k,q)}function _(){if(X!==void 0)X.geometry.dispose(),X.material.dispose();if(N!==void 0)N.geometry.dispose(),N.material.dispose()}return{getClearColor:function(){return Y},setClearColor:function(R,k=1){Y.set(R),W=k,G(Y,W)},getClearAlpha:function(){return W},setClearAlpha:function(R){W=R,G(Y,W)},render:V,addToRenderList:H,dispose:_}}function aW(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=E(null),U=Z,q=!1;function Y(z,w,f,x,d){let p=!1,u=F(x,f,w);if(U!==u)U=u,N(U.object);if(p=O(z,x,f,d),p)D(z,x,f,d);if(d!==null)Q.update(d,J.ELEMENT_ARRAY_BUFFER);if(p||q){if(q=!1,k(z,w,f,x),d!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(d).buffer)}}function W(){return J.createVertexArray()}function N(z){return J.bindVertexArray(z)}function X(z){return J.deleteVertexArray(z)}function F(z,w,f){let x=f.wireframe===!0,d=K[z.id];if(d===void 0)d={},K[z.id]=d;let p=d[w.id];if(p===void 0)p={},d[w.id]=p;let u=p[x];if(u===void 0)u=E(W()),p[x]=u;return u}function E(z){let w=[],f=[],x=[];for(let d=0;d<$;d++)w[d]=0,f[d]=0,x[d]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:f,attributeDivisors:x,object:z,attributes:{},index:null}}function O(z,w,f,x){let d=U.attributes,p=w.attributes,u=0,a=f.getAttributes();for(let c in a)if(a[c].location>=0){let Y0=d[c],H0=p[c];if(H0===void 0){if(c==="instanceMatrix"&&z.instanceMatrix)H0=z.instanceMatrix;if(c==="instanceColor"&&z.instanceColor)H0=z.instanceColor}if(Y0===void 0)return!0;if(Y0.attribute!==H0)return!0;if(H0&&Y0.data!==H0.data)return!0;u++}if(U.attributesNum!==u)return!0;if(U.index!==x)return!0;return!1}function D(z,w,f,x){let d={},p=w.attributes,u=0,a=f.getAttributes();for(let c in a)if(a[c].location>=0){let Y0=p[c];if(Y0===void 0){if(c==="instanceMatrix"&&z.instanceMatrix)Y0=z.instanceMatrix;if(c==="instanceColor"&&z.instanceColor)Y0=z.instanceColor}let H0={};if(H0.attribute=Y0,Y0&&Y0.data)H0.data=Y0.data;d[c]=H0,u++}U.attributes=d,U.attributesNum=u,U.index=x}function V(){let z=U.newAttributes;for(let w=0,f=z.length;w<f;w++)z[w]=0}function H(z){G(z,0)}function G(z,w){let{newAttributes:f,enabledAttributes:x,attributeDivisors:d}=U;if(f[z]=1,x[z]===0)J.enableVertexAttribArray(z),x[z]=1;if(d[z]!==w)J.vertexAttribDivisor(z,w),d[z]=w}function _(){let{newAttributes:z,enabledAttributes:w}=U;for(let f=0,x=w.length;f<x;f++)if(w[f]!==z[f])J.disableVertexAttribArray(f),w[f]=0}function R(z,w,f,x,d,p,u){if(u===!0)J.vertexAttribIPointer(z,w,f,d,p);else J.vertexAttribPointer(z,w,f,x,d,p)}function k(z,w,f,x){V();let d=x.attributes,p=f.getAttributes(),u=w.defaultAttributeValues;for(let a in p){let c=p[a];if(c.location>=0){let J0=d[a];if(J0===void 0){if(a==="instanceMatrix"&&z.instanceMatrix)J0=z.instanceMatrix;if(a==="instanceColor"&&z.instanceColor)J0=z.instanceColor}if(J0!==void 0){let{normalized:Y0,itemSize:H0}=J0,F0=Q.get(J0);if(F0===void 0)continue;let{buffer:s,type:U0,bytesPerElement:L0}=F0,N0=U0===J.INT||U0===J.UNSIGNED_INT||J0.gpuType===i$;if(J0.isInterleavedBufferAttribute){let Q0=J0.data,z0=Q0.stride,l0=J0.offset;if(Q0.isInstancedInterleavedBuffer){for(let m0=0;m0<c.locationSize;m0++)G(c.location+m0,Q0.meshPerAttribute);if(z.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=Q0.meshPerAttribute*Q0.count}else for(let m0=0;m0<c.locationSize;m0++)H(c.location+m0);J.bindBuffer(J.ARRAY_BUFFER,s);for(let m0=0;m0<c.locationSize;m0++)R(c.location+m0,H0/c.locationSize,U0,Y0,z0*L0,(l0+H0/c.locationSize*m0)*L0,N0)}else{if(J0.isInstancedBufferAttribute){for(let Q0=0;Q0<c.locationSize;Q0++)G(c.location+Q0,J0.meshPerAttribute);if(z.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=J0.meshPerAttribute*J0.count}else for(let Q0=0;Q0<c.locationSize;Q0++)H(c.location+Q0);J.bindBuffer(J.ARRAY_BUFFER,s);for(let Q0=0;Q0<c.locationSize;Q0++)R(c.location+Q0,H0/c.locationSize,U0,Y0,H0*L0,H0/c.locationSize*Q0*L0,N0)}}else if(u!==void 0){let Y0=u[a];if(Y0!==void 0)switch(Y0.length){case 2:J.vertexAttrib2fv(c.location,Y0);break;case 3:J.vertexAttrib3fv(c.location,Y0);break;case 4:J.vertexAttrib4fv(c.location,Y0);break;default:J.vertexAttrib1fv(c.location,Y0)}}}}_()}function P(){T();for(let z in K){let w=K[z];for(let f in w){let x=w[f];for(let d in x)X(x[d].object),delete x[d];delete w[f]}delete K[z]}}function L(z){if(K[z.id]===void 0)return;let w=K[z.id];for(let f in w){let x=w[f];for(let d in x)X(x[d].object),delete x[d];delete w[f]}delete K[z.id]}function I(z){for(let w in K){let f=K[w];if(f[z.id]===void 0)continue;let x=f[z.id];for(let d in x)X(x[d].object),delete x[d];delete f[z.id]}}function T(){if(M(),q=!0,U===Z)return;U=Z,N(U.object)}function M(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:T,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:V,enableAttribute:H,disableUnusedAttributes:_}}function rW(J,Q,$){let K;function Z(N){K=N}function U(N,X){J.drawArrays(K,N,X),$.update(X,K,1)}function q(N,X,F){if(F===0)return;J.drawArraysInstanced(K,N,X,F),$.update(X,K,F)}function Y(N,X,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,N,0,X,0,F);let O=0;for(let D=0;D<F;D++)O+=X[D];$.update(O,K,1)}function W(N,X,F,E){if(F===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let D=0;D<N.length;D++)q(N[D],X[D],E[D]);else{O.multiDrawArraysInstancedWEBGL(K,N,0,X,0,E,0,F);let D=0;for(let V=0;V<F;V++)D+=X[V]*E[V];$.update(D,K,1)}}this.setMode=Z,this.render=U,this.renderInstances=q,this.renderMultiDraw=Y,this.renderMultiDrawInstances=W}function tW(J,Q,$,K){let Z;function U(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let I=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function q(I){if(I!==F6&&K.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(I){let T=I===E6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(I!==r6&&K.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==n9&&!T)return!1;return!0}function W(I){if(I==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let N=$.precision!==void 0?$.precision:"highp",X=W(N);if(X!==N)console.warn("THREE.WebGLRenderer:",N,"not supported, using",X,"instead."),N=X;let F=$.logarithmicDepthBuffer===!0,E=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),D=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_TEXTURE_SIZE),H=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),G=J.getParameter(J.MAX_VERTEX_ATTRIBS),_=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),R=J.getParameter(J.MAX_VARYING_VECTORS),k=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=D>0,L=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:W,textureFormatReadable:q,textureTypeReadable:Y,precision:N,logarithmicDepthBuffer:F,reverseDepthBuffer:E,maxTextures:O,maxVertexTextures:D,maxTextureSize:V,maxCubemapSize:H,maxAttributes:G,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:k,vertexTextures:P,maxSamples:L}}function eW(J){let Q=this,$=null,K=0,Z=!1,U=!1,q=new J6,Y=new U8,W={value:null,needsUpdate:!1};this.uniform=W,this.numPlanes=0,this.numIntersection=0,this.init=function(F,E){let O=F.length!==0||E||K!==0||Z;return Z=E,K=F.length,O},this.beginShadows=function(){U=!0,X(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(F,E){$=X(F,E,0)},this.setState=function(F,E,O){let{clippingPlanes:D,clipIntersection:V,clipShadows:H}=F,G=J.get(F);if(!Z||D===null||D.length===0||U&&!H)if(U)X(null);else N();else{let _=U?0:K,R=_*4,k=G.clippingState||null;W.value=k,k=X(D,E,R,O);for(let P=0;P!==R;++P)k[P]=$[P];G.clippingState=k,this.numIntersection=V?this.numPlanes:0,this.numPlanes+=_}};function N(){if(W.value!==$)W.value=$,W.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function X(F,E,O,D){let V=F!==null?F.length:0,H=null;if(V!==0){if(H=W.value,D!==!0||H===null){let G=O+V*4,_=E.matrixWorldInverse;if(Y.getNormalMatrix(_),H===null||H.length<G)H=new Float32Array(G);for(let R=0,k=O;R!==V;++R,k+=4)q.copy(F[R]).applyMatrix4(_,Y),q.normal.toArray(H,k),H[k+3]=q.constant}W.value=H,W.needsUpdate=!0}return Q.numPlanes=V,Q.numIntersection=0,H}}function JX(J){let Q=new WeakMap;function $(q,Y){if(Y===iJ)q.mapping=sJ;else if(Y===TQ)q.mapping=EJ;return q}function K(q){if(q&&q.isTexture){let Y=q.mapping;if(Y===iJ||Y===TQ)if(Q.has(q)){let W=Q.get(q).texture;return $(W,q.mapping)}else{let W=q.image;if(W&&W.height>0){let N=new xK(W.height);return N.fromEquirectangularTexture(J,q),Q.set(q,N),q.addEventListener("dispose",Z),$(N.texture,q.mapping)}else return null}}return q}function Z(q){let Y=q.target;Y.removeEventListener("dispose",Z);let W=Q.get(Y);if(W!==void 0)Q.delete(Y),W.dispose()}function U(){Q=new WeakMap}return{get:K,dispose:U}}var Y7=4,H1=[0.125,0.215,0.35,0.446,0.526,0.582],CJ=20,ZZ=new J$,G1=new X8,UZ=null,qZ=0,YZ=0,NZ=!1,BJ=(1+Math.sqrt(5))/2,q7=1/BJ,D1=[new A(-BJ,q7,0),new A(BJ,q7,0),new A(-q7,0,BJ),new A(q7,0,BJ),new A(0,BJ,-q7),new A(0,BJ,q7),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class s7{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,K=100){UZ=this._renderer.getRenderTarget(),qZ=this._renderer.getActiveCubeFace(),YZ=this._renderer.getActiveMipmapLevel(),NZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let Z=this._allocateTargets();if(Z.depthBuffer=!0,this._sceneToCubeUV(J,$,K,Z),Q>0)this._blur(Z,0,0,Q);return this._applyPMREM(Z),this._cleanup(Z),Z}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=M1(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=R1(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(UZ,qZ,YZ),this._renderer.xr.enabled=NZ,J.scissorTest=!1,K$(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===sJ||J.mapping===EJ)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);UZ=this._renderer.getRenderTarget(),qZ=this._renderer.getActiveCubeFace(),YZ=this._renderer.getActiveMipmapLevel(),NZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:X6,minFilter:X6,generateMipmaps:!1,type:E6,format:F6,colorSpace:HJ,depthBuffer:!1},K=V1(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=V1(J,Q,$);let{_lodMax:Z}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=QX(Z)),this._blurMaterial=$X(Z,J,Q)}return K}_compileMaterial(J){let Q=new y(this._lodPlanes[0],J);this._renderer.compile(Q,ZZ)}_sceneToCubeUV(J,Q,$,K){let q=new E9(90,1,Q,$),Y=[1,-1,1,1,1,1],W=[1,1,1,-1,-1,-1],N=this._renderer,X=N.autoClear,F=N.toneMapping;N.getClearColor(G1),N.toneMapping=S6,N.autoClear=!1;let E=new t6({name:"PMREM.Background",side:A9,depthWrite:!1,depthTest:!1}),O=new y(new r,E),D=!1,V=J.background;if(V){if(V.isColor)E.color.copy(V),J.background=null,D=!0}else E.color.copy(G1),D=!0;for(let H=0;H<6;H++){let G=H%3;if(G===0)q.up.set(0,Y[H],0),q.lookAt(W[H],0,0);else if(G===1)q.up.set(0,0,Y[H]),q.lookAt(0,W[H],0);else q.up.set(0,Y[H],0),q.lookAt(0,0,W[H]);let _=this._cubeSize;if(K$(K,G*_,H>2?_:0,_,_),N.setRenderTarget(K),D)N.render(O,q);N.render(J,q)}O.geometry.dispose(),O.material.dispose(),N.toneMapping=F,N.autoClear=X,J.background=V}_textureToCubeUV(J,Q){let $=this._renderer,K=J.mapping===sJ||J.mapping===EJ;if(K){if(this._cubemapMaterial===null)this._cubemapMaterial=M1();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=R1();let Z=K?this._cubemapMaterial:this._equirectMaterial,U=new y(this._lodPlanes[0],Z),q=Z.uniforms;q.envMap.value=J;let Y=this._cubeSize;K$(Q,0,0,3*Y,2*Y),$.setRenderTarget(Q),$.render(U,ZZ)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let K=this._lodPlanes.length;for(let Z=1;Z<K;Z++){let U=Math.sqrt(this._sigmas[Z]*this._sigmas[Z]-this._sigmas[Z-1]*this._sigmas[Z-1]),q=D1[(K-Z-1)%D1.length];this._blur(J,Z-1,Z,U,q)}Q.autoClear=$}_blur(J,Q,$,K,Z){let U=this._pingPongRenderTarget;this._halfBlur(J,U,Q,$,K,"latitudinal",Z),this._halfBlur(U,J,$,$,K,"longitudinal",Z)}_halfBlur(J,Q,$,K,Z,U,q){let Y=this._renderer,W=this._blurMaterial;if(U!=="latitudinal"&&U!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let N=3,X=new y(this._lodPlanes[K],W),F=W.uniforms,E=this._sizeLods[$]-1,O=isFinite(Z)?Math.PI/(2*E):2*Math.PI/(2*CJ-1),D=Z/O,V=isFinite(Z)?1+Math.floor(N*D):CJ;if(V>CJ)console.warn(`sigmaRadians, ${Z}, is too large and will clip, as it requested ${V} samples when the maximum is set to ${CJ}`);let H=[],G=0;for(let L=0;L<CJ;++L){let I=L/D,T=Math.exp(-I*I/2);if(H.push(T),L===0)G+=T;else if(L<V)G+=2*T}for(let L=0;L<H.length;L++)H[L]=H[L]/G;if(F.envMap.value=J.texture,F.samples.value=V,F.weights.value=H,F.latitudinal.value=U==="latitudinal",q)F.poleAxis.value=q;let{_lodMax:_}=this;F.dTheta.value=O,F.mipInt.value=_-$;let R=this._sizeLods[K],k=3*R*(K>_-Y7?K-_+Y7:0),P=4*(this._cubeSize-R);K$(Q,k,P,3*R,2*R),Y.setRenderTarget(Q),Y.render(X,ZZ)}}function QX(J){let Q=[],$=[],K=[],Z=J,U=J-Y7+1+H1.length;for(let q=0;q<U;q++){let Y=Math.pow(2,Z);$.push(Y);let W=1/Y;if(q>J-Y7)W=H1[q-J+Y7-1];else if(q===0)W=0;K.push(W);let N=1/(Y-2),X=-N,F=1+N,E=[X,X,F,X,F,F,X,X,F,F,X,F],O=6,D=6,V=3,H=2,G=1,_=new Float32Array(V*D*O),R=new Float32Array(H*D*O),k=new Float32Array(G*D*O);for(let L=0;L<O;L++){let I=L%3*2/3-1,T=L>2?0:-1,M=[I,T,0,I+0.6666666666666666,T,0,I+0.6666666666666666,T+1,0,I,T,0,I+0.6666666666666666,T+1,0,I,T+1,0];_.set(M,V*D*L),R.set(E,H*D*L);let z=[L,L,L,L,L,L];k.set(z,G*D*L)}let P=new t8;if(P.setAttribute("position",new y9(_,V)),P.setAttribute("uv",new y9(R,H)),P.setAttribute("faceIndex",new y9(k,G)),Q.push(P),Z>Y7)Z--}return{lodPlanes:Q,sizeLods:$,sigmas:K}}function V1(J,Q,$){let K=new y6(J,Q,$);return K.texture.mapping=S7,K.texture.name="PMREM.cubeUv",K.scissorTest=!0,K}function K$(J,Q,$,K,Z){J.viewport.set(Q,$,K,Z),J.scissor.set(Q,$,K,Z)}function $X(J,Q,$){let K=new Float32Array(CJ),Z=new A(0,1,0);return new H6({name:"SphericalGaussianBlur",defines:{n:CJ,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:K},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:Z}},vertexShader:EZ(),fragmentShader:`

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
		`,blending:W6,depthTest:!1,depthWrite:!1})}function R1(){return new H6({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:EZ(),fragmentShader:`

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
		`,blending:W6,depthTest:!1,depthWrite:!1})}function M1(){return new H6({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:EZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:W6,depthTest:!1,depthWrite:!1})}function EZ(){return`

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
	`}function KX(J){let Q=new WeakMap,$=null;function K(Y){if(Y&&Y.isTexture){let W=Y.mapping,N=W===iJ||W===TQ,X=W===sJ||W===EJ;if(N||X){let F=Q.get(Y),E=F!==void 0?F.texture.pmremVersion:0;if(Y.isRenderTargetTexture&&Y.pmremVersion!==E){if($===null)$=new s7(J);return F=N?$.fromEquirectangular(Y,F):$.fromCubemap(Y,F),F.texture.pmremVersion=Y.pmremVersion,Q.set(Y,F),F.texture}else if(F!==void 0)return F.texture;else{let O=Y.image;if(N&&O&&O.height>0||X&&O&&Z(O)){if($===null)$=new s7(J);return F=N?$.fromEquirectangular(Y):$.fromCubemap(Y),F.texture.pmremVersion=Y.pmremVersion,Q.set(Y,F),Y.addEventListener("dispose",U),F.texture}else return null}}}return Y}function Z(Y){let W=0,N=6;for(let X=0;X<N;X++)if(Y[X]!==void 0)W++;return W===N}function U(Y){let W=Y.target;W.removeEventListener("dispose",U);let N=Q.get(W);if(N!==void 0)Q.delete(W),N.dispose()}function q(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:K,dispose:q}}function ZX(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z;switch(K){case"WEBGL_depth_texture":Z=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":Z=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":Z=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":Z=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:Z=J.getExtension(K)}return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)DJ("THREE.WebGLRenderer: "+K+" extension not supported.");return Z}}}function UX(J,Q,$,K){let Z={},U=new WeakMap;function q(F){let E=F.target;if(E.index!==null)Q.remove(E.index);for(let D in E.attributes)Q.remove(E.attributes[D]);E.removeEventListener("dispose",q),delete Z[E.id];let O=U.get(E);if(O)Q.remove(O),U.delete(E);if(K.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;$.memory.geometries--}function Y(F,E){if(Z[E.id]===!0)return E;return E.addEventListener("dispose",q),Z[E.id]=!0,$.memory.geometries++,E}function W(F){let E=F.attributes;for(let O in E)Q.update(E[O],J.ARRAY_BUFFER)}function N(F){let E=[],O=F.index,D=F.attributes.position,V=0;if(O!==null){let _=O.array;V=O.version;for(let R=0,k=_.length;R<k;R+=3){let P=_[R+0],L=_[R+1],I=_[R+2];E.push(P,L,L,I,I,P)}}else if(D!==void 0){let _=D.array;V=D.version;for(let R=0,k=_.length/3-1;R<k;R+=3){let P=R+0,L=R+1,I=R+2;E.push(P,L,L,I,I,P)}}else return;let H=new((wK(E))?mQ:pQ)(E,1);H.version=V;let G=U.get(F);if(G)Q.remove(G);U.set(F,H)}function X(F){let E=U.get(F);if(E){let O=F.index;if(O!==null){if(E.version<O.version)N(F)}}else N(F);return U.get(F)}return{get:Y,update:W,getWireframeAttribute:X}}function qX(J,Q,$){let K;function Z(E){K=E}let U,q;function Y(E){U=E.type,q=E.bytesPerElement}function W(E,O){J.drawElements(K,O,U,E*q),$.update(O,K,1)}function N(E,O,D){if(D===0)return;J.drawElementsInstanced(K,O,U,E*q,D),$.update(O,K,D)}function X(E,O,D){if(D===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,O,0,U,E,0,D);let H=0;for(let G=0;G<D;G++)H+=O[G];$.update(H,K,1)}function F(E,O,D,V){if(D===0)return;let H=Q.get("WEBGL_multi_draw");if(H===null)for(let G=0;G<E.length;G++)N(E[G]/q,O[G],V[G]);else{H.multiDrawElementsInstancedWEBGL(K,O,0,U,E,0,V,0,D);let G=0;for(let _=0;_<D;_++)G+=O[_]*V[_];$.update(G,K,1)}}this.setMode=Z,this.setIndex=Y,this.render=W,this.renderInstances=N,this.renderMultiDraw=X,this.renderMultiDrawInstances=F}function YX(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(U,q,Y){switch($.calls++,q){case J.TRIANGLES:$.triangles+=Y*(U/3);break;case J.LINES:$.lines+=Y*(U/2);break;case J.LINE_STRIP:$.lines+=Y*(U-1);break;case J.LINE_LOOP:$.lines+=Y*U;break;case J.POINTS:$.points+=Y*U;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",q);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function NX(J,Q,$){let K=new WeakMap,Z=new T8;function U(q,Y,W){let N=q.morphTargetInfluences,X=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,F=X!==void 0?X.length:0,E=K.get(Y);if(E===void 0||E.count!==F){let M=function(){I.dispose(),K.delete(Y),Y.removeEventListener("dispose",M)};if(E!==void 0)E.texture.dispose();let O=Y.morphAttributes.position!==void 0,D=Y.morphAttributes.normal!==void 0,V=Y.morphAttributes.color!==void 0,H=Y.morphAttributes.position||[],G=Y.morphAttributes.normal||[],_=Y.morphAttributes.color||[],R=0;if(O===!0)R=1;if(D===!0)R=2;if(V===!0)R=3;let k=Y.attributes.position.count*R,P=1;if(k>Q.maxTextureSize)P=Math.ceil(k/Q.maxTextureSize),k=Q.maxTextureSize;let L=new Float32Array(k*P*4*F),I=new hQ(L,k,P,F);I.type=n9,I.needsUpdate=!0;let T=R*4;for(let z=0;z<F;z++){let w=H[z],f=G[z],x=_[z],d=k*P*4*z;for(let p=0;p<w.count;p++){let u=p*T;if(O===!0)Z.fromBufferAttribute(w,p),L[d+u+0]=Z.x,L[d+u+1]=Z.y,L[d+u+2]=Z.z,L[d+u+3]=0;if(D===!0)Z.fromBufferAttribute(f,p),L[d+u+4]=Z.x,L[d+u+5]=Z.y,L[d+u+6]=Z.z,L[d+u+7]=0;if(V===!0)Z.fromBufferAttribute(x,p),L[d+u+8]=Z.x,L[d+u+9]=Z.y,L[d+u+10]=Z.z,L[d+u+11]=x.itemSize===4?Z.w:1}}E={count:F,texture:I,size:new R0(k,P)},K.set(Y,E),Y.addEventListener("dispose",M)}if(q.isInstancedMesh===!0&&q.morphTexture!==null)W.getUniforms().setValue(J,"morphTexture",q.morphTexture,$);else{let O=0;for(let V=0;V<N.length;V++)O+=N[V];let D=Y.morphTargetsRelative?1:1-O;W.getUniforms().setValue(J,"morphTargetBaseInfluence",D),W.getUniforms().setValue(J,"morphTargetInfluences",N)}W.getUniforms().setValue(J,"morphTargetsTexture",E.texture,$),W.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:U}}function WX(J,Q,$,K){let Z=new WeakMap;function U(W){let N=K.render.frame,X=W.geometry,F=Q.get(W,X);if(Z.get(F)!==N)Q.update(F),Z.set(F,N);if(W.isInstancedMesh){if(W.hasEventListener("dispose",Y)===!1)W.addEventListener("dispose",Y);if(Z.get(W)!==N){if($.update(W.instanceMatrix,J.ARRAY_BUFFER),W.instanceColor!==null)$.update(W.instanceColor,J.ARRAY_BUFFER);Z.set(W,N)}}if(W.isSkinnedMesh){let E=W.skeleton;if(Z.get(E)!==N)E.update(),Z.set(E,N)}return F}function q(){Z=new WeakMap}function Y(W){let N=W.target;if(N.removeEventListener("dispose",Y),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:U,dispose:q}}var h1=new D9,z1=new lQ(1,1),g1=new hQ,p1=new yK,m1=new dQ,k1=[],_1=[],I1=new Float32Array(16),L1=new Float32Array(9),B1=new Float32Array(4);function N7(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,U=k1[Z];if(U===void 0)U=new Float32Array(Z),k1[Z]=U;if(Q!==0){K.toArray(U,0);for(let q=1,Y=0;q!==Q;++q)Y+=$,J[q].toArray(U,Y)}return U}function K9(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function Z9(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function q$(J,Q){let $=_1[Q];if($===void 0)$=new Int32Array(Q),_1[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function XX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function EX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(K9($,Q))return;J.uniform2fv(this.addr,Q),Z9($,Q)}}function FX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(K9($,Q))return;J.uniform3fv(this.addr,Q),Z9($,Q)}}function OX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(K9($,Q))return;J.uniform4fv(this.addr,Q),Z9($,Q)}}function HX(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(K9($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),Z9($,Q)}else{if(K9($,K))return;B1.set(K),J.uniformMatrix2fv(this.addr,!1,B1),Z9($,K)}}function GX(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(K9($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),Z9($,Q)}else{if(K9($,K))return;L1.set(K),J.uniformMatrix3fv(this.addr,!1,L1),Z9($,K)}}function DX(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(K9($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),Z9($,Q)}else{if(K9($,K))return;I1.set(K),J.uniformMatrix4fv(this.addr,!1,I1),Z9($,K)}}function VX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function RX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(K9($,Q))return;J.uniform2iv(this.addr,Q),Z9($,Q)}}function MX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(K9($,Q))return;J.uniform3iv(this.addr,Q),Z9($,Q)}}function zX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(K9($,Q))return;J.uniform4iv(this.addr,Q),Z9($,Q)}}function kX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function _X(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(K9($,Q))return;J.uniform2uiv(this.addr,Q),Z9($,Q)}}function IX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(K9($,Q))return;J.uniform3uiv(this.addr,Q),Z9($,Q)}}function LX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(K9($,Q))return;J.uniform4uiv(this.addr,Q),Z9($,Q)}}function BX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_2D_SHADOW)z1.compareFunction=PK,U=z1;else U=h1;$.setTexture2D(Q||U,Z)}function CX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||p1,Z)}function PX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTextureCube(Q||m1,Z)}function AX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||g1,Z)}function TX(J){switch(J){case 5126:return XX;case 35664:return EX;case 35665:return FX;case 35666:return OX;case 35674:return HX;case 35675:return GX;case 35676:return DX;case 5124:case 35670:return VX;case 35667:case 35671:return RX;case 35668:case 35672:return MX;case 35669:case 35673:return zX;case 5125:return kX;case 36294:return _X;case 36295:return IX;case 36296:return LX;case 35678:case 36198:case 36298:case 36306:case 35682:return BX;case 35679:case 36299:case 36307:return CX;case 35680:case 36300:case 36308:case 36293:return PX;case 36289:case 36303:case 36311:case 36292:return AX}}function wX(J,Q){J.uniform1fv(this.addr,Q)}function SX(J,Q){let $=N7(Q,this.size,2);J.uniform2fv(this.addr,$)}function jX(J,Q){let $=N7(Q,this.size,3);J.uniform3fv(this.addr,$)}function yX(J,Q){let $=N7(Q,this.size,4);J.uniform4fv(this.addr,$)}function vX(J,Q){let $=N7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function fX(J,Q){let $=N7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function xX(J,Q){let $=N7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function bX(J,Q){J.uniform1iv(this.addr,Q)}function hX(J,Q){J.uniform2iv(this.addr,Q)}function gX(J,Q){J.uniform3iv(this.addr,Q)}function pX(J,Q){J.uniform4iv(this.addr,Q)}function mX(J,Q){J.uniform1uiv(this.addr,Q)}function uX(J,Q){J.uniform2uiv(this.addr,Q)}function dX(J,Q){J.uniform3uiv(this.addr,Q)}function lX(J,Q){J.uniform4uiv(this.addr,Q)}function cX(J,Q,$){let K=this.cache,Z=Q.length,U=q$($,Z);if(!K9(K,U))J.uniform1iv(this.addr,U),Z9(K,U);for(let q=0;q!==Z;++q)$.setTexture2D(Q[q]||h1,U[q])}function nX(J,Q,$){let K=this.cache,Z=Q.length,U=q$($,Z);if(!K9(K,U))J.uniform1iv(this.addr,U),Z9(K,U);for(let q=0;q!==Z;++q)$.setTexture3D(Q[q]||p1,U[q])}function sX(J,Q,$){let K=this.cache,Z=Q.length,U=q$($,Z);if(!K9(K,U))J.uniform1iv(this.addr,U),Z9(K,U);for(let q=0;q!==Z;++q)$.setTextureCube(Q[q]||m1,U[q])}function iX(J,Q,$){let K=this.cache,Z=Q.length,U=q$($,Z);if(!K9(K,U))J.uniform1iv(this.addr,U),Z9(K,U);for(let q=0;q!==Z;++q)$.setTexture2DArray(Q[q]||g1,U[q])}function oX(J){switch(J){case 5126:return wX;case 35664:return SX;case 35665:return jX;case 35666:return yX;case 35674:return vX;case 35675:return fX;case 35676:return xX;case 5124:case 35670:return bX;case 35667:case 35671:return hX;case 35668:case 35672:return gX;case 35669:case 35673:return pX;case 5125:return mX;case 36294:return uX;case 36295:return dX;case 36296:return lX;case 35678:case 36198:case 36298:case 36306:case 35682:return cX;case 35679:case 36299:case 36307:return nX;case 35680:case 36300:case 36308:case 36293:return sX;case 36289:case 36303:case 36311:case 36292:return iX}}class u1{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=TX(Q.type)}}class d1{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=oX(Q.type)}}class l1{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,U=K.length;Z!==U;++Z){let q=K[Z];q.setValue(J,Q[q.id],$)}}}var WZ=/(\w+)(\])?(\[|\.)?/g;function C1(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function aX(J,Q,$){let K=J.name,Z=K.length;WZ.lastIndex=0;while(!0){let U=WZ.exec(K),q=WZ.lastIndex,Y=U[1],W=U[2]==="]",N=U[3];if(W)Y=Y|0;if(N===void 0||N==="["&&q+2===Z){C1($,N===void 0?new u1(Y,J,Q):new d1(Y,J,Q));break}else{let F=$.map[Y];if(F===void 0)F=new l1(Y),C1($,F);$=F}}}class n7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let Z=J.getActiveUniform(Q,K),U=J.getUniformLocation(Q,Z.name);aX(Z,U,this)}}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,U=Q.length;Z!==U;++Z){let q=Q[Z],Y=$[q.id];if(Y.needsUpdate!==!1)q.setValue(J,Y.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let U=J[K];if(U.id in Q)$.push(U)}return $}}function P1(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var rX=37297,tX=0;function eX(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let q=Z;q<U;q++){let Y=q+1;K.push(`${Y===Q?">":" "} ${Y}: ${$[q]}`)}return K.join(`
`)}var A1=new U8;function JE(J){D8._getMatrix(A1,D8.workingColorSpace,J);let Q=`mat3( ${A1.elements.map(($)=>$.toFixed(4))} )`;switch(D8.getTransfer(J)){case CK:return[Q,"LinearTransferOETF"];case f8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function T1(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),Z=J.getShaderInfoLog(Q).trim();if(K&&Z==="")return"";let U=/ERROR: 0:(\d+)/.exec(Z);if(U){let q=parseInt(U[1]);return $.toUpperCase()+`

`+Z+`

`+eX(J.getShaderSource(Q),q)}else return Z}function QE(J,Q){let $=JE(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function $E(J,Q){let $;switch(Q){case LU:$="Linear";break;case BU:$="Reinhard";break;case CU:$="Cineon";break;case AQ:$="ACESFilmic";break;case AU:$="AgX";break;case TU:$="Neutral";break;case PU:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var Z$=new A;function KE(){D8.getLuminanceCoefficients(Z$);let J=Z$.x.toFixed(4),Q=Z$.y.toFixed(4),$=Z$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ZE(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(c7).join(`
`)}function UE(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function qE(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let U=J.getActiveAttrib(Q,Z),q=U.name,Y=1;if(U.type===J.FLOAT_MAT2)Y=2;if(U.type===J.FLOAT_MAT3)Y=3;if(U.type===J.FLOAT_MAT4)Y=4;$[q]={type:U.type,location:J.getAttribLocation(Q,q),locationSize:Y}}return $}function c7(J){return J!==""}function w1(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function S1(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var YE=/^[ \t]*#include +<([\w\d./]+)>/gm;function XZ(J){return J.replace(YE,WE)}var NE=new Map;function WE(J,Q){let $=Y8[Q];if($===void 0){let K=NE.get(Q);if(K!==void 0)$=Y8[K],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,K);else throw new Error("Can not resolve #include <"+Q+">")}return XZ($)}var XE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j1(J){return J.replace(XE,EE)}function EE(J,Q,$,K){let Z="";for(let U=parseInt(Q);U<parseInt($);U++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return Z}function y1(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function FE(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===l$)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===zQ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===N6)Q="SHADOWMAP_TYPE_VSM";return Q}function OE(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case sJ:case EJ:Q="ENVMAP_TYPE_CUBE";break;case S7:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function HE(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case EJ:Q="ENVMAP_MODE_REFRACTION";break}return Q}function GE(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case kU:Q="ENVMAP_BLENDING_MULTIPLY";break;case _U:Q="ENVMAP_BLENDING_MIX";break;case IU:Q="ENVMAP_BLENDING_ADD";break}return Q}function DE(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,K=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:K,maxMip:$}}function VE(J,Q,$,K){let Z=J.getContext(),U=$.defines,q=$.vertexShader,Y=$.fragmentShader,W=FE($),N=OE($),X=HE($),F=GE($),E=DE($),O=ZE($),D=UE(U),V=Z.createProgram(),H,G,_=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(H=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(c7).join(`
`),H.length>0)H+=`
`;if(G=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(c7).join(`
`),G.length>0)G+=`
`}else H=[y1($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+X:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+W:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(c7).join(`
`),G=[y1($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.envMap?"#define "+X:"",$.envMap?"#define "+F:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+W:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==S6?"#define TONE_MAPPING":"",$.toneMapping!==S6?Y8.tonemapping_pars_fragment:"",$.toneMapping!==S6?$E("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",Y8.colorspace_pars_fragment,QE("linearToOutputTexel",$.outputColorSpace),KE(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(c7).join(`
`);if(q=XZ(q),q=w1(q,$),q=S1(q,$),Y=XZ(Y),Y=w1(Y,$),Y=S1(Y,$),q=j1(q),Y=j1(Y),$.isRawShaderMaterial!==!0)_=`#version 300 es
`,H=[O,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+H,G=["#define varying in",$.glslVersion===AK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===AK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+G;let R=_+H+q,k=_+G+Y,P=P1(Z,Z.VERTEX_SHADER,R),L=P1(Z,Z.FRAGMENT_SHADER,k);if(Z.attachShader(V,P),Z.attachShader(V,L),$.index0AttributeName!==void 0)Z.bindAttribLocation(V,0,$.index0AttributeName);else if($.morphTargets===!0)Z.bindAttribLocation(V,0,"position");Z.linkProgram(V);function I(w){if(J.debug.checkShaderErrors){let f=Z.getProgramInfoLog(V).trim(),x=Z.getShaderInfoLog(P).trim(),d=Z.getShaderInfoLog(L).trim(),p=!0,u=!0;if(Z.getProgramParameter(V,Z.LINK_STATUS)===!1)if(p=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,V,P,L);else{let a=T1(Z,P,"vertex"),c=T1(Z,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(V,Z.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+f+`
`+a+`
`+c)}else if(f!=="")console.warn("THREE.WebGLProgram: Program Info Log:",f);else if(x===""||d==="")u=!1;if(u)w.diagnostics={runnable:p,programLog:f,vertexShader:{log:x,prefix:H},fragmentShader:{log:d,prefix:G}}}Z.deleteShader(P),Z.deleteShader(L),T=new n7(Z,V),M=qE(Z,V)}let T;this.getUniforms=function(){if(T===void 0)I(this);return T};let M;this.getAttributes=function(){if(M===void 0)I(this);return M};let z=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(z===!1)z=Z.getProgramParameter(V,rX);return z},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=tX++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=P,this.fragmentShader=L,this}var RE=0;class c1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,K=this._getShaderStage(Q),Z=this._getShaderStage($),U=this._getShaderCacheForMaterial(J);if(U.has(K)===!1)U.add(K),K.usedTimes++;if(U.has(Z)===!1)U.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new n1(J),Q.set(J,$);return $}}class n1{constructor(J){this.id=RE++,this.code=J,this.usedTimes=0}}function ME(J,Q,$,K,Z,U,q){let Y=new gQ,W=new c1,N=new Set,X=[],F=Z.logarithmicDepthBuffer,E=Z.vertexTextures,O=Z.precision,D={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function V(M){if(N.add(M),M===0)return"uv";return`uv${M}`}function H(M,z,w,f,x){let d=f.fog,p=x.geometry,u=M.isMeshStandardMaterial?f.environment:null,a=(M.isMeshStandardMaterial?$:Q).get(M.envMap||u),c=!!a&&a.mapping===S7?a.image.height:null,J0=D[M.type];if(M.precision!==null){if(O=Z.getMaxPrecision(M.precision),O!==M.precision)console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",O,"instead.")}let Y0=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,H0=Y0!==void 0?Y0.length:0,F0=0;if(p.morphAttributes.position!==void 0)F0=1;if(p.morphAttributes.normal!==void 0)F0=2;if(p.morphAttributes.color!==void 0)F0=3;let s,U0,L0,N0;if(J0){let F8=D6[J0];s=F8.vertexShader,U0=F8.fragmentShader}else s=M.vertexShader,U0=M.fragmentShader,W.update(M),L0=W.getVertexShaderID(M),N0=W.getFragmentShaderID(M);let Q0=J.getRenderTarget(),z0=J.state.buffers.depth.getReversed(),l0=x.isInstancedMesh===!0,m0=x.isBatchedMesh===!0,t=!!M.map,O0=!!M.matcap,S=!!a,k0=!!M.aoMap,E0=!!M.lightMap,j0=!!M.bumpMap,$0=!!M.normalMap,u0=!!M.displacementMap,_0=!!M.emissiveMap,x0=!!M.metalnessMap,v=!!M.roughnessMap,B=M.anisotropy>0,n=M.clearcoat>0,q0=M.dispersion>0,W0=M.iridescence>0,e=M.sheen>0,i0=M.transmission>0,P0=B&&!!M.anisotropyMap,A0=n&&!!M.clearcoatMap,t0=n&&!!M.clearcoatNormalMap,D0=n&&!!M.clearcoatRoughnessMap,C0=W0&&!!M.iridescenceMap,Z8=W0&&!!M.iridescenceThicknessMap,r0=e&&!!M.sheenColorMap,b0=e&&!!M.sheenRoughnessMap,$8=!!M.specularMap,e0=!!M.specularColorMap,_8=!!M.specularIntensityMap,h=i0&&!!M.transmissionMap,G0=i0&&!!M.thicknessMap,Z0=!!M.gradientMap,K0=!!M.alphaMap,T0=M.alphaTest>0,w0=!!M.alphaHash,Q8=!!M.extensions,P8=S6;if(M.toneMapped){if(Q0===null||Q0.isXRRenderTarget===!0)P8=J.toneMapping}let w8={shaderID:J0,shaderType:M.type,shaderName:M.name,vertexShader:s,fragmentShader:U0,defines:M.defines,customVertexShaderID:L0,customFragmentShaderID:N0,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:O,batching:m0,batchingColor:m0&&x._colorsTexture!==null,instancing:l0,instancingColor:l0&&x.instanceColor!==null,instancingMorph:l0&&x.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:Q0===null?J.outputColorSpace:Q0.isXRRenderTarget===!0?Q0.texture.colorSpace:HJ,alphaToCoverage:!!M.alphaToCoverage,map:t,matcap:O0,envMap:S,envMapMode:S&&a.mapping,envMapCubeUVHeight:c,aoMap:k0,lightMap:E0,bumpMap:j0,normalMap:$0,displacementMap:E&&u0,emissiveMap:_0,normalMapObjectSpace:$0&&M.normalMapType===lU,normalMapTangentSpace:$0&&M.normalMapType===dU,metalnessMap:x0,roughnessMap:v,anisotropy:B,anisotropyMap:P0,clearcoat:n,clearcoatMap:A0,clearcoatNormalMap:t0,clearcoatRoughnessMap:D0,dispersion:q0,iridescence:W0,iridescenceMap:C0,iridescenceThicknessMap:Z8,sheen:e,sheenColorMap:r0,sheenRoughnessMap:b0,specularMap:$8,specularColorMap:e0,specularIntensityMap:_8,transmission:i0,transmissionMap:h,thicknessMap:G0,gradientMap:Z0,opaque:M.transparent===!1&&M.blending===T7&&M.alphaToCoverage===!1,alphaMap:K0,alphaTest:T0,alphaHash:w0,combine:M.combine,mapUv:t&&V(M.map.channel),aoMapUv:k0&&V(M.aoMap.channel),lightMapUv:E0&&V(M.lightMap.channel),bumpMapUv:j0&&V(M.bumpMap.channel),normalMapUv:$0&&V(M.normalMap.channel),displacementMapUv:u0&&V(M.displacementMap.channel),emissiveMapUv:_0&&V(M.emissiveMap.channel),metalnessMapUv:x0&&V(M.metalnessMap.channel),roughnessMapUv:v&&V(M.roughnessMap.channel),anisotropyMapUv:P0&&V(M.anisotropyMap.channel),clearcoatMapUv:A0&&V(M.clearcoatMap.channel),clearcoatNormalMapUv:t0&&V(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D0&&V(M.clearcoatRoughnessMap.channel),iridescenceMapUv:C0&&V(M.iridescenceMap.channel),iridescenceThicknessMapUv:Z8&&V(M.iridescenceThicknessMap.channel),sheenColorMapUv:r0&&V(M.sheenColorMap.channel),sheenRoughnessMapUv:b0&&V(M.sheenRoughnessMap.channel),specularMapUv:$8&&V(M.specularMap.channel),specularColorMapUv:e0&&V(M.specularColorMap.channel),specularIntensityMapUv:_8&&V(M.specularIntensityMap.channel),transmissionMapUv:h&&V(M.transmissionMap.channel),thicknessMapUv:G0&&V(M.thicknessMap.channel),alphaMapUv:K0&&V(M.alphaMap.channel),vertexTangents:!!p.attributes.tangent&&($0||B),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!p.attributes.color&&p.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!p.attributes.uv&&(t||K0),fog:!!d,useFog:M.fog===!0,fogExp2:!!d&&d.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:F,reverseDepthBuffer:z0,skinning:x.isSkinnedMesh===!0,morphTargets:p.morphAttributes.position!==void 0,morphNormals:p.morphAttributes.normal!==void 0,morphColors:p.morphAttributes.color!==void 0,morphTargetsCount:H0,morphTextureStride:F0,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numClippingPlanes:q.numPlanes,numClipIntersection:q.numIntersection,dithering:M.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:P8,decodeVideoTexture:t&&M.map.isVideoTexture===!0&&D8.getTransfer(M.map.colorSpace)===f8,decodeVideoTextureEmissive:_0&&M.emissiveMap.isVideoTexture===!0&&D8.getTransfer(M.emissiveMap.colorSpace)===f8,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$9,flipSided:M.side===A9,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Q8&&M.extensions.clipCullDistance===!0&&K.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q8&&M.extensions.multiDraw===!0||m0)&&K.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:K.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return w8.vertexUv1s=N.has(1),w8.vertexUv2s=N.has(2),w8.vertexUv3s=N.has(3),N.clear(),w8}function G(M){let z=[];if(M.shaderID)z.push(M.shaderID);else z.push(M.customVertexShaderID),z.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let w in M.defines)z.push(w),z.push(M.defines[w]);if(M.isRawShaderMaterial===!1)_(z,M),R(z,M),z.push(J.outputColorSpace);return z.push(M.customProgramCacheKey),z.join()}function _(M,z){M.push(z.precision),M.push(z.outputColorSpace),M.push(z.envMapMode),M.push(z.envMapCubeUVHeight),M.push(z.mapUv),M.push(z.alphaMapUv),M.push(z.lightMapUv),M.push(z.aoMapUv),M.push(z.bumpMapUv),M.push(z.normalMapUv),M.push(z.displacementMapUv),M.push(z.emissiveMapUv),M.push(z.metalnessMapUv),M.push(z.roughnessMapUv),M.push(z.anisotropyMapUv),M.push(z.clearcoatMapUv),M.push(z.clearcoatNormalMapUv),M.push(z.clearcoatRoughnessMapUv),M.push(z.iridescenceMapUv),M.push(z.iridescenceThicknessMapUv),M.push(z.sheenColorMapUv),M.push(z.sheenRoughnessMapUv),M.push(z.specularMapUv),M.push(z.specularColorMapUv),M.push(z.specularIntensityMapUv),M.push(z.transmissionMapUv),M.push(z.thicknessMapUv),M.push(z.combine),M.push(z.fogExp2),M.push(z.sizeAttenuation),M.push(z.morphTargetsCount),M.push(z.morphAttributeCount),M.push(z.numDirLights),M.push(z.numPointLights),M.push(z.numSpotLights),M.push(z.numSpotLightMaps),M.push(z.numHemiLights),M.push(z.numRectAreaLights),M.push(z.numDirLightShadows),M.push(z.numPointLightShadows),M.push(z.numSpotLightShadows),M.push(z.numSpotLightShadowsWithMaps),M.push(z.numLightProbes),M.push(z.shadowMapType),M.push(z.toneMapping),M.push(z.numClippingPlanes),M.push(z.numClipIntersection),M.push(z.depthPacking)}function R(M,z){if(Y.disableAll(),z.supportsVertexTextures)Y.enable(0);if(z.instancing)Y.enable(1);if(z.instancingColor)Y.enable(2);if(z.instancingMorph)Y.enable(3);if(z.matcap)Y.enable(4);if(z.envMap)Y.enable(5);if(z.normalMapObjectSpace)Y.enable(6);if(z.normalMapTangentSpace)Y.enable(7);if(z.clearcoat)Y.enable(8);if(z.iridescence)Y.enable(9);if(z.alphaTest)Y.enable(10);if(z.vertexColors)Y.enable(11);if(z.vertexAlphas)Y.enable(12);if(z.vertexUv1s)Y.enable(13);if(z.vertexUv2s)Y.enable(14);if(z.vertexUv3s)Y.enable(15);if(z.vertexTangents)Y.enable(16);if(z.anisotropy)Y.enable(17);if(z.alphaHash)Y.enable(18);if(z.batching)Y.enable(19);if(z.dispersion)Y.enable(20);if(z.batchingColor)Y.enable(21);if(M.push(Y.mask),Y.disableAll(),z.fog)Y.enable(0);if(z.useFog)Y.enable(1);if(z.flatShading)Y.enable(2);if(z.logarithmicDepthBuffer)Y.enable(3);if(z.reverseDepthBuffer)Y.enable(4);if(z.skinning)Y.enable(5);if(z.morphTargets)Y.enable(6);if(z.morphNormals)Y.enable(7);if(z.morphColors)Y.enable(8);if(z.premultipliedAlpha)Y.enable(9);if(z.shadowMapEnabled)Y.enable(10);if(z.doubleSided)Y.enable(11);if(z.flipSided)Y.enable(12);if(z.useDepthPacking)Y.enable(13);if(z.dithering)Y.enable(14);if(z.transmission)Y.enable(15);if(z.sheen)Y.enable(16);if(z.opaque)Y.enable(17);if(z.pointsUvs)Y.enable(18);if(z.decodeVideoTexture)Y.enable(19);if(z.decodeVideoTextureEmissive)Y.enable(20);if(z.alphaToCoverage)Y.enable(21);M.push(Y.mask)}function k(M){let z=D[M.type],w;if(z){let f=D6[z];w=Z1.clone(f.uniforms)}else w=M.uniforms;return w}function P(M,z){let w;for(let f=0,x=X.length;f<x;f++){let d=X[f];if(d.cacheKey===z){w=d,++w.usedTimes;break}}if(w===void 0)w=new VE(J,z,M,U),X.push(w);return w}function L(M){if(--M.usedTimes===0){let z=X.indexOf(M);X[z]=X[X.length-1],X.pop(),M.destroy()}}function I(M){W.remove(M)}function T(){W.dispose()}return{getParameters:H,getProgramCacheKey:G,getUniforms:k,acquireProgram:P,releaseProgram:L,releaseShaderCache:I,programs:X,dispose:T}}function zE(){let J=new WeakMap;function Q(q){return J.has(q)}function $(q){let Y=J.get(q);if(Y===void 0)Y={},J.set(q,Y);return Y}function K(q){J.delete(q)}function Z(q,Y,W){J.get(q)[Y]=W}function U(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:U}}function kE(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function v1(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function f1(){let J=[],Q=0,$=[],K=[],Z=[];function U(){Q=0,$.length=0,K.length=0,Z.length=0}function q(F,E,O,D,V,H){let G=J[Q];if(G===void 0)G={id:F.id,object:F,geometry:E,material:O,groupOrder:D,renderOrder:F.renderOrder,z:V,group:H},J[Q]=G;else G.id=F.id,G.object=F,G.geometry=E,G.material=O,G.groupOrder=D,G.renderOrder=F.renderOrder,G.z=V,G.group=H;return Q++,G}function Y(F,E,O,D,V,H){let G=q(F,E,O,D,V,H);if(O.transmission>0)K.push(G);else if(O.transparent===!0)Z.push(G);else $.push(G)}function W(F,E,O,D,V,H){let G=q(F,E,O,D,V,H);if(O.transmission>0)K.unshift(G);else if(O.transparent===!0)Z.unshift(G);else $.unshift(G)}function N(F,E){if($.length>1)$.sort(F||kE);if(K.length>1)K.sort(E||v1);if(Z.length>1)Z.sort(E||v1)}function X(){for(let F=Q,E=J.length;F<E;F++){let O=J[F];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:U,push:Y,unshift:W,finish:X,sort:N}}function _E(){let J=new WeakMap;function Q(K,Z){let U=J.get(K),q;if(U===void 0)q=new f1,J.set(K,[q]);else if(Z>=U.length)q=new f1,U.push(q);else q=U[Z];return q}function $(){J=new WeakMap}return{get:Q,dispose:$}}function IE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new A,color:new X8};break;case"SpotLight":$={position:new A,direction:new A,color:new X8,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new A,color:new X8,distance:0,decay:0};break;case"HemisphereLight":$={direction:new A,skyColor:new X8,groundColor:new X8};break;case"RectAreaLight":$={color:new X8,position:new A,halfWidth:new A,halfHeight:new A};break}return J[Q.id]=$,$}}}function LE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var BE=0;function CE(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function PE(J){let Q=new IE,$=LE(),K={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let N=0;N<9;N++)K.probe.push(new A);let Z=new A,U=new C8,q=new C8;function Y(N){let X=0,F=0,E=0;for(let M=0;M<9;M++)K.probe[M].set(0,0,0);let O=0,D=0,V=0,H=0,G=0,_=0,R=0,k=0,P=0,L=0,I=0;N.sort(CE);for(let M=0,z=N.length;M<z;M++){let w=N[M],f=w.color,x=w.intensity,d=w.distance,p=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)X+=f.r*x,F+=f.g*x,E+=f.b*x;else if(w.isLightProbe){for(let u=0;u<9;u++)K.probe[u].addScaledVector(w.sh.coefficients[u],x);I++}else if(w.isDirectionalLight){let u=Q.get(w);if(u.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let a=w.shadow,c=$.get(w);c.shadowIntensity=a.intensity,c.shadowBias=a.bias,c.shadowNormalBias=a.normalBias,c.shadowRadius=a.radius,c.shadowMapSize=a.mapSize,K.directionalShadow[O]=c,K.directionalShadowMap[O]=p,K.directionalShadowMatrix[O]=w.shadow.matrix,_++}K.directional[O]=u,O++}else if(w.isSpotLight){let u=Q.get(w);u.position.setFromMatrixPosition(w.matrixWorld),u.color.copy(f).multiplyScalar(x),u.distance=d,u.coneCos=Math.cos(w.angle),u.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),u.decay=w.decay,K.spot[V]=u;let a=w.shadow;if(w.map){if(K.spotLightMap[P]=w.map,P++,a.updateMatrices(w),w.castShadow)L++}if(K.spotLightMatrix[V]=a.matrix,w.castShadow){let c=$.get(w);c.shadowIntensity=a.intensity,c.shadowBias=a.bias,c.shadowNormalBias=a.normalBias,c.shadowRadius=a.radius,c.shadowMapSize=a.mapSize,K.spotShadow[V]=c,K.spotShadowMap[V]=p,k++}V++}else if(w.isRectAreaLight){let u=Q.get(w);u.color.copy(f).multiplyScalar(x),u.halfWidth.set(w.width*0.5,0,0),u.halfHeight.set(0,w.height*0.5,0),K.rectArea[H]=u,H++}else if(w.isPointLight){let u=Q.get(w);if(u.color.copy(w.color).multiplyScalar(w.intensity),u.distance=w.distance,u.decay=w.decay,w.castShadow){let a=w.shadow,c=$.get(w);c.shadowIntensity=a.intensity,c.shadowBias=a.bias,c.shadowNormalBias=a.normalBias,c.shadowRadius=a.radius,c.shadowMapSize=a.mapSize,c.shadowCameraNear=a.camera.near,c.shadowCameraFar=a.camera.far,K.pointShadow[D]=c,K.pointShadowMap[D]=p,K.pointShadowMatrix[D]=w.shadow.matrix,R++}K.point[D]=u,D++}else if(w.isHemisphereLight){let u=Q.get(w);u.skyColor.copy(w.color).multiplyScalar(x),u.groundColor.copy(w.groundColor).multiplyScalar(x),K.hemi[G]=u,G++}}if(H>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=v0.LTC_FLOAT_1,K.rectAreaLTC2=v0.LTC_FLOAT_2;else K.rectAreaLTC1=v0.LTC_HALF_1,K.rectAreaLTC2=v0.LTC_HALF_2;K.ambient[0]=X,K.ambient[1]=F,K.ambient[2]=E;let T=K.hash;if(T.directionalLength!==O||T.pointLength!==D||T.spotLength!==V||T.rectAreaLength!==H||T.hemiLength!==G||T.numDirectionalShadows!==_||T.numPointShadows!==R||T.numSpotShadows!==k||T.numSpotMaps!==P||T.numLightProbes!==I)K.directional.length=O,K.spot.length=V,K.rectArea.length=H,K.point.length=D,K.hemi.length=G,K.directionalShadow.length=_,K.directionalShadowMap.length=_,K.pointShadow.length=R,K.pointShadowMap.length=R,K.spotShadow.length=k,K.spotShadowMap.length=k,K.directionalShadowMatrix.length=_,K.pointShadowMatrix.length=R,K.spotLightMatrix.length=k+P-L,K.spotLightMap.length=P,K.numSpotLightShadowsWithMaps=L,K.numLightProbes=I,T.directionalLength=O,T.pointLength=D,T.spotLength=V,T.rectAreaLength=H,T.hemiLength=G,T.numDirectionalShadows=_,T.numPointShadows=R,T.numSpotShadows=k,T.numSpotMaps=P,T.numLightProbes=I,K.version=BE++}function W(N,X){let F=0,E=0,O=0,D=0,V=0,H=X.matrixWorldInverse;for(let G=0,_=N.length;G<_;G++){let R=N[G];if(R.isDirectionalLight){let k=K.directional[F];k.direction.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(R.target.matrixWorld),k.direction.sub(Z),k.direction.transformDirection(H),F++}else if(R.isSpotLight){let k=K.spot[O];k.position.setFromMatrixPosition(R.matrixWorld),k.position.applyMatrix4(H),k.direction.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(R.target.matrixWorld),k.direction.sub(Z),k.direction.transformDirection(H),O++}else if(R.isRectAreaLight){let k=K.rectArea[D];k.position.setFromMatrixPosition(R.matrixWorld),k.position.applyMatrix4(H),q.identity(),U.copy(R.matrixWorld),U.premultiply(H),q.extractRotation(U),k.halfWidth.set(R.width*0.5,0,0),k.halfHeight.set(0,R.height*0.5,0),k.halfWidth.applyMatrix4(q),k.halfHeight.applyMatrix4(q),D++}else if(R.isPointLight){let k=K.point[E];k.position.setFromMatrixPosition(R.matrixWorld),k.position.applyMatrix4(H),E++}else if(R.isHemisphereLight){let k=K.hemi[V];k.direction.setFromMatrixPosition(R.matrixWorld),k.direction.transformDirection(H),V++}}}return{setup:Y,setupView:W,state:K}}function x1(J){let Q=new PE(J),$=[],K=[];function Z(X){N.camera=X,$.length=0,K.length=0}function U(X){$.push(X)}function q(X){K.push(X)}function Y(){Q.setup($)}function W(X){Q.setupView($,X)}let N={lightsArray:$,shadowsArray:K,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:Z,state:N,setupLights:Y,setupLightsView:W,pushLight:U,pushShadow:q}}function AE(J){let Q=new WeakMap;function $(Z,U=0){let q=Q.get(Z),Y;if(q===void 0)Y=new x1(J),Q.set(Z,[Y]);else if(U>=q.length)Y=new x1(J),q.push(Y);else Y=q[U];return Y}function K(){Q=new WeakMap}return{get:$,dispose:K}}var TE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wE=`uniform sampler2D shadow_pass;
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
}`;function SE(J,Q,$){let K=new g7,Z=new R0,U=new R0,q=new T8,Y=new dK({depthPacking:uU}),W=new lK,N={},X=$.maxTextureSize,F={[a6]:A9,[A9]:a6,[$9]:$9},E=new H6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R0},radius:{value:4}},vertexShader:TE,fragmentShader:wE}),O=E.clone();O.defines.HORIZONTAL_PASS=1;let D=new t8;D.setAttribute("position",new y9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let V=new y(D,E),H=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=l$;let G=this.type;this.render=function(L,I,T){if(H.enabled===!1)return;if(H.autoUpdate===!1&&H.needsUpdate===!1)return;if(L.length===0)return;let M=J.getRenderTarget(),z=J.getActiveCubeFace(),w=J.getActiveMipmapLevel(),f=J.state;f.setBlending(W6),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let x=G!==N6&&this.type===N6,d=G===N6&&this.type!==N6;for(let p=0,u=L.length;p<u;p++){let a=L[p],c=a.shadow;if(c===void 0){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(c.autoUpdate===!1&&c.needsUpdate===!1)continue;Z.copy(c.mapSize);let J0=c.getFrameExtents();if(Z.multiply(J0),U.copy(c.mapSize),Z.x>X||Z.y>X){if(Z.x>X)U.x=Math.floor(X/J0.x),Z.x=U.x*J0.x,c.mapSize.x=U.x;if(Z.y>X)U.y=Math.floor(X/J0.y),Z.y=U.y*J0.y,c.mapSize.y=U.y}if(c.map===null||x===!0||d===!0){let H0=this.type!==N6?{minFilter:oJ,magFilter:oJ}:{};if(c.map!==null)c.map.dispose();c.map=new y6(Z.x,Z.y,H0),c.map.texture.name=a.name+".shadowMap",c.camera.updateProjectionMatrix()}J.setRenderTarget(c.map),J.clear();let Y0=c.getViewportCount();for(let H0=0;H0<Y0;H0++){let F0=c.getViewport(H0);q.set(U.x*F0.x,U.y*F0.y,U.x*F0.z,U.y*F0.w),f.viewport(q),c.updateMatrices(a,H0),K=c.getFrustum(),k(I,T,c.camera,a,this.type)}if(c.isPointLightShadow!==!0&&this.type===N6)_(c,T);c.needsUpdate=!1}G=this.type,H.needsUpdate=!1,J.setRenderTarget(M,z,w)};function _(L,I){let T=Q.update(V);if(E.defines.VSM_SAMPLES!==L.blurSamples)E.defines.VSM_SAMPLES=L.blurSamples,O.defines.VSM_SAMPLES=L.blurSamples,E.needsUpdate=!0,O.needsUpdate=!0;if(L.mapPass===null)L.mapPass=new y6(Z.x,Z.y);E.uniforms.shadow_pass.value=L.map.texture,E.uniforms.resolution.value=L.mapSize,E.uniforms.radius.value=L.radius,J.setRenderTarget(L.mapPass),J.clear(),J.renderBufferDirect(I,null,T,E,V,null),O.uniforms.shadow_pass.value=L.mapPass.texture,O.uniforms.resolution.value=L.mapSize,O.uniforms.radius.value=L.radius,J.setRenderTarget(L.map),J.clear(),J.renderBufferDirect(I,null,T,O,V,null)}function R(L,I,T,M){let z=null,w=T.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(w!==void 0)z=w;else if(z=T.isPointLight===!0?W:Y,J.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let f=z.uuid,x=I.uuid,d=N[f];if(d===void 0)d={},N[f]=d;let p=d[x];if(p===void 0)p=z.clone(),d[x]=p,I.addEventListener("dispose",P);z=p}if(z.visible=I.visible,z.wireframe=I.wireframe,M===N6)z.side=I.shadowSide!==null?I.shadowSide:I.side;else z.side=I.shadowSide!==null?I.shadowSide:F[I.side];if(z.alphaMap=I.alphaMap,z.alphaTest=I.alphaTest,z.map=I.map,z.clipShadows=I.clipShadows,z.clippingPlanes=I.clippingPlanes,z.clipIntersection=I.clipIntersection,z.displacementMap=I.displacementMap,z.displacementScale=I.displacementScale,z.displacementBias=I.displacementBias,z.wireframeLinewidth=I.wireframeLinewidth,z.linewidth=I.linewidth,T.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let f=J.properties.get(z);f.light=T}return z}function k(L,I,T,M,z){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)){if((L.castShadow||L.receiveShadow&&z===N6)&&(!L.frustumCulled||K.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,L.matrixWorld);let x=Q.update(L),d=L.material;if(Array.isArray(d)){let p=x.groups;for(let u=0,a=p.length;u<a;u++){let c=p[u],J0=d[c.materialIndex];if(J0&&J0.visible){let Y0=R(L,J0,M,z);L.onBeforeShadow(J,L,I,T,x,Y0,c),J.renderBufferDirect(T,null,x,Y0,L,c),L.onAfterShadow(J,L,I,T,x,Y0,c)}}}else if(d.visible){let p=R(L,d,M,z);L.onBeforeShadow(J,L,I,T,x,p,null),J.renderBufferDirect(T,null,x,p,L,null),L.onAfterShadow(J,L,I,T,x,p,null)}}}let f=L.children;for(let x=0,d=f.length;x<d;x++)k(f[x],I,T,M,z)}function P(L){L.target.removeEventListener("dispose",P);for(let T in N){let M=N[T],z=L.target.uuid;if(z in M)M[z].dispose(),delete M[z]}}}var jE={[kQ]:_Q,[IQ]:CQ,[LQ]:PQ,[w7]:BQ,[_Q]:kQ,[CQ]:IQ,[PQ]:LQ,[BQ]:w7};function yE(J,Q){function $(){let h=!1,G0=new T8,Z0=null,K0=new T8(0,0,0,0);return{setMask:function(T0){if(Z0!==T0&&!h)J.colorMask(T0,T0,T0,T0),Z0=T0},setLocked:function(T0){h=T0},setClear:function(T0,w0,Q8,P8,w8){if(w8===!0)T0*=P8,w0*=P8,Q8*=P8;if(G0.set(T0,w0,Q8,P8),K0.equals(G0)===!1)J.clearColor(T0,w0,Q8,P8),K0.copy(G0)},reset:function(){h=!1,Z0=null,K0.set(-1,0,0,0)}}}function K(){let h=!1,G0=!1,Z0=null,K0=null,T0=null;return{setReversed:function(w0){if(G0!==w0){let Q8=Q.get("EXT_clip_control");if(G0)Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.ZERO_TO_ONE_EXT);else Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.NEGATIVE_ONE_TO_ONE_EXT);let P8=T0;T0=null,this.setClear(P8)}G0=w0},getReversed:function(){return G0},setTest:function(w0){if(w0)Q0(J.DEPTH_TEST);else z0(J.DEPTH_TEST)},setMask:function(w0){if(Z0!==w0&&!h)J.depthMask(w0),Z0=w0},setFunc:function(w0){if(G0)w0=jE[w0];if(K0!==w0){switch(w0){case kQ:J.depthFunc(J.NEVER);break;case _Q:J.depthFunc(J.ALWAYS);break;case IQ:J.depthFunc(J.LESS);break;case w7:J.depthFunc(J.LEQUAL);break;case LQ:J.depthFunc(J.EQUAL);break;case BQ:J.depthFunc(J.GEQUAL);break;case CQ:J.depthFunc(J.GREATER);break;case PQ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}K0=w0}},setLocked:function(w0){h=w0},setClear:function(w0){if(T0!==w0){if(G0)w0=1-w0;J.clearDepth(w0),T0=w0}},reset:function(){h=!1,Z0=null,K0=null,T0=null,G0=!1}}}function Z(){let h=!1,G0=null,Z0=null,K0=null,T0=null,w0=null,Q8=null,P8=null,w8=null;return{setTest:function(F8){if(!h)if(F8)Q0(J.STENCIL_TEST);else z0(J.STENCIL_TEST)},setMask:function(F8){if(G0!==F8&&!h)J.stencilMask(F8),G0=F8},setFunc:function(F8,F9,O9){if(Z0!==F8||K0!==F9||T0!==O9)J.stencilFunc(F8,F9,O9),Z0=F8,K0=F9,T0=O9},setOp:function(F8,F9,O9){if(w0!==F8||Q8!==F9||P8!==O9)J.stencilOp(F8,F9,O9),w0=F8,Q8=F9,P8=O9},setLocked:function(F8){h=F8},setClear:function(F8){if(w8!==F8)J.clearStencil(F8),w8=F8},reset:function(){h=!1,G0=null,Z0=null,K0=null,T0=null,w0=null,Q8=null,P8=null,w8=null}}}let U=new $,q=new K,Y=new Z,W=new WeakMap,N=new WeakMap,X={},F={},E=new WeakMap,O=[],D=null,V=!1,H=null,G=null,_=null,R=null,k=null,P=null,L=null,I=new X8(0,0,0),T=0,M=!1,z=null,w=null,f=null,x=null,d=null,p=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),u=!1,a=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)a=parseFloat(/^WebGL (\d)/.exec(c)[1]),u=a>=1;else if(c.indexOf("OpenGL ES")!==-1)a=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),u=a>=2;let J0=null,Y0={},H0=J.getParameter(J.SCISSOR_BOX),F0=J.getParameter(J.VIEWPORT),s=new T8().fromArray(H0),U0=new T8().fromArray(F0);function L0(h,G0,Z0,K0){let T0=new Uint8Array(4),w0=J.createTexture();J.bindTexture(h,w0),J.texParameteri(h,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(h,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let Q8=0;Q8<Z0;Q8++)if(h===J.TEXTURE_3D||h===J.TEXTURE_2D_ARRAY)J.texImage3D(G0,0,J.RGBA,1,1,K0,0,J.RGBA,J.UNSIGNED_BYTE,T0);else J.texImage2D(G0+Q8,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,T0);return w0}let N0={};N0[J.TEXTURE_2D]=L0(J.TEXTURE_2D,J.TEXTURE_2D,1),N0[J.TEXTURE_CUBE_MAP]=L0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),N0[J.TEXTURE_2D_ARRAY]=L0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),N0[J.TEXTURE_3D]=L0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),q.setClear(1),Y.setClear(0),Q0(J.DEPTH_TEST),q.setFunc(w7),j0(!1),$0(d$),Q0(J.CULL_FACE),k0(W6);function Q0(h){if(X[h]!==!0)J.enable(h),X[h]=!0}function z0(h){if(X[h]!==!1)J.disable(h),X[h]=!1}function l0(h,G0){if(F[h]!==G0){if(J.bindFramebuffer(h,G0),F[h]=G0,h===J.DRAW_FRAMEBUFFER)F[J.FRAMEBUFFER]=G0;if(h===J.FRAMEBUFFER)F[J.DRAW_FRAMEBUFFER]=G0;return!0}return!1}function m0(h,G0){let Z0=O,K0=!1;if(h){if(Z0=E.get(G0),Z0===void 0)Z0=[],E.set(G0,Z0);let T0=h.textures;if(Z0.length!==T0.length||Z0[0]!==J.COLOR_ATTACHMENT0){for(let w0=0,Q8=T0.length;w0<Q8;w0++)Z0[w0]=J.COLOR_ATTACHMENT0+w0;Z0.length=T0.length,K0=!0}}else if(Z0[0]!==J.BACK)Z0[0]=J.BACK,K0=!0;if(K0)J.drawBuffers(Z0)}function t(h){if(D!==h)return J.useProgram(h),D=h,!0;return!1}let O0={[nJ]:J.FUNC_ADD,[$U]:J.FUNC_SUBTRACT,[KU]:J.FUNC_REVERSE_SUBTRACT};O0[ZU]=J.MIN,O0[UU]=J.MAX;let S={[qU]:J.ZERO,[YU]:J.ONE,[NU]:J.SRC_COLOR,[XU]:J.SRC_ALPHA,[DU]:J.SRC_ALPHA_SATURATE,[HU]:J.DST_COLOR,[FU]:J.DST_ALPHA,[WU]:J.ONE_MINUS_SRC_COLOR,[EU]:J.ONE_MINUS_SRC_ALPHA,[GU]:J.ONE_MINUS_DST_COLOR,[OU]:J.ONE_MINUS_DST_ALPHA,[VU]:J.CONSTANT_COLOR,[RU]:J.ONE_MINUS_CONSTANT_COLOR,[MU]:J.CONSTANT_ALPHA,[zU]:J.ONE_MINUS_CONSTANT_ALPHA};function k0(h,G0,Z0,K0,T0,w0,Q8,P8,w8,F8){if(h===W6){if(V===!0)z0(J.BLEND),V=!1;return}if(V===!1)Q0(J.BLEND),V=!0;if(h!==QU){if(h!==H||F8!==M){if(G!==nJ||k!==nJ)J.blendEquation(J.FUNC_ADD),G=nJ,k=nJ;if(F8)switch(h){case T7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case c$:J.blendFunc(J.ONE,J.ONE);break;case n$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case s$:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",h);break}else switch(h){case T7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case c$:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case n$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case s$:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",h);break}_=null,R=null,P=null,L=null,I.set(0,0,0),T=0,H=h,M=F8}return}if(T0=T0||G0,w0=w0||Z0,Q8=Q8||K0,G0!==G||T0!==k)J.blendEquationSeparate(O0[G0],O0[T0]),G=G0,k=T0;if(Z0!==_||K0!==R||w0!==P||Q8!==L)J.blendFuncSeparate(S[Z0],S[K0],S[w0],S[Q8]),_=Z0,R=K0,P=w0,L=Q8;if(P8.equals(I)===!1||w8!==T)J.blendColor(P8.r,P8.g,P8.b,w8),I.copy(P8),T=w8;H=h,M=!1}function E0(h,G0){h.side===$9?z0(J.CULL_FACE):Q0(J.CULL_FACE);let Z0=h.side===A9;if(G0)Z0=!Z0;j0(Z0),h.blending===T7&&h.transparent===!1?k0(W6):k0(h.blending,h.blendEquation,h.blendSrc,h.blendDst,h.blendEquationAlpha,h.blendSrcAlpha,h.blendDstAlpha,h.blendColor,h.blendAlpha,h.premultipliedAlpha),q.setFunc(h.depthFunc),q.setTest(h.depthTest),q.setMask(h.depthWrite),U.setMask(h.colorWrite);let K0=h.stencilWrite;if(Y.setTest(K0),K0)Y.setMask(h.stencilWriteMask),Y.setFunc(h.stencilFunc,h.stencilRef,h.stencilFuncMask),Y.setOp(h.stencilFail,h.stencilZFail,h.stencilZPass);_0(h.polygonOffset,h.polygonOffsetFactor,h.polygonOffsetUnits),h.alphaToCoverage===!0?Q0(J.SAMPLE_ALPHA_TO_COVERAGE):z0(J.SAMPLE_ALPHA_TO_COVERAGE)}function j0(h){if(z!==h){if(h)J.frontFace(J.CW);else J.frontFace(J.CCW);z=h}}function $0(h){if(h!==eZ){if(Q0(J.CULL_FACE),h!==w)if(h===d$)J.cullFace(J.BACK);else if(h===JU)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else z0(J.CULL_FACE);w=h}function u0(h){if(h!==f){if(u)J.lineWidth(h);f=h}}function _0(h,G0,Z0){if(h){if(Q0(J.POLYGON_OFFSET_FILL),x!==G0||d!==Z0)J.polygonOffset(G0,Z0),x=G0,d=Z0}else z0(J.POLYGON_OFFSET_FILL)}function x0(h){if(h)Q0(J.SCISSOR_TEST);else z0(J.SCISSOR_TEST)}function v(h){if(h===void 0)h=J.TEXTURE0+p-1;if(J0!==h)J.activeTexture(h),J0=h}function B(h,G0,Z0){if(Z0===void 0)if(J0===null)Z0=J.TEXTURE0+p-1;else Z0=J0;let K0=Y0[Z0];if(K0===void 0)K0={type:void 0,texture:void 0},Y0[Z0]=K0;if(K0.type!==h||K0.texture!==G0){if(J0!==Z0)J.activeTexture(Z0),J0=Z0;J.bindTexture(h,G0||N0[h]),K0.type=h,K0.texture=G0}}function n(){let h=Y0[J0];if(h!==void 0&&h.type!==void 0)J.bindTexture(h.type,null),h.type=void 0,h.texture=void 0}function q0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(h){console.error("THREE.WebGLState:",h)}}function W0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(h){console.error("THREE.WebGLState:",h)}}function e(){try{J.texSubImage2D.apply(J,arguments)}catch(h){console.error("THREE.WebGLState:",h)}}function i0(){try{J.texSubImage3D.apply(J,arguments)}catch(h){console.error("THREE.WebGLState:",h)}}function P0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(h){console.error("THREE.WebGLState:",h)}}function A0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(h){console.error("THREE.WebGLState:",h)}}function t0(){try{J.texStorage2D.apply(J,arguments)}catch(h){console.error("THREE.WebGLState:",h)}}function D0(){try{J.texStorage3D.apply(J,arguments)}catch(h){console.error("THREE.WebGLState:",h)}}function C0(){try{J.texImage2D.apply(J,arguments)}catch(h){console.error("THREE.WebGLState:",h)}}function Z8(){try{J.texImage3D.apply(J,arguments)}catch(h){console.error("THREE.WebGLState:",h)}}function r0(h){if(s.equals(h)===!1)J.scissor(h.x,h.y,h.z,h.w),s.copy(h)}function b0(h){if(U0.equals(h)===!1)J.viewport(h.x,h.y,h.z,h.w),U0.copy(h)}function $8(h,G0){let Z0=N.get(G0);if(Z0===void 0)Z0=new WeakMap,N.set(G0,Z0);let K0=Z0.get(h);if(K0===void 0)K0=J.getUniformBlockIndex(G0,h.name),Z0.set(h,K0)}function e0(h,G0){let K0=N.get(G0).get(h);if(W.get(G0)!==K0)J.uniformBlockBinding(G0,K0,h.__bindingPointIndex),W.set(G0,K0)}function _8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),q.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),X={},J0=null,Y0={},F={},E=new WeakMap,O=[],D=null,V=!1,H=null,G=null,_=null,R=null,k=null,P=null,L=null,I=new X8(0,0,0),T=0,M=!1,z=null,w=null,f=null,x=null,d=null,s.set(0,0,J.canvas.width,J.canvas.height),U0.set(0,0,J.canvas.width,J.canvas.height),U.reset(),q.reset(),Y.reset()}return{buffers:{color:U,depth:q,stencil:Y},enable:Q0,disable:z0,bindFramebuffer:l0,drawBuffers:m0,useProgram:t,setBlending:k0,setMaterial:E0,setFlipSided:j0,setCullFace:$0,setLineWidth:u0,setPolygonOffset:_0,setScissorTest:x0,activeTexture:v,bindTexture:B,unbindTexture:n,compressedTexImage2D:q0,compressedTexImage3D:W0,texImage2D:C0,texImage3D:Z8,updateUBOMapping:$8,uniformBlockBinding:e0,texStorage2D:t0,texStorage3D:D0,texSubImage2D:e,texSubImage3D:i0,compressedTexSubImage2D:P0,compressedTexSubImage3D:A0,scissor:r0,viewport:b0,reset:_8}}function vE(J,Q,$,K,Z,U,q){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,W=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),N=new R0,X=new WeakMap,F,E=new WeakMap,O=!1;try{O=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(v){}function D(v,B){return O?new OffscreenCanvas(v,B):B7("canvas")}function V(v,B,n){let q0=1,W0=x0(v);if(W0.width>n||W0.height>n)q0=n/Math.max(W0.width,W0.height);if(q0<1)if(typeof HTMLImageElement!=="undefined"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&v instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&v instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&v instanceof VideoFrame){let e=Math.floor(q0*W0.width),i0=Math.floor(q0*W0.height);if(F===void 0)F=D(e,i0);let P0=B?D(e,i0):F;return P0.width=e,P0.height=i0,P0.getContext("2d").drawImage(v,0,0,e,i0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W0.width+"x"+W0.height+") to ("+e+"x"+i0+")."),P0}else{if("data"in v)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W0.width+"x"+W0.height+").");return v}return v}function H(v){return v.generateMipmaps}function G(v){J.generateMipmap(v)}function _(v){if(v.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(v.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function R(v,B,n,q0,W0=!1){if(v!==null){if(J[v]!==void 0)return J[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let e=B;if(B===J.RED){if(n===J.FLOAT)e=J.R32F;if(n===J.HALF_FLOAT)e=J.R16F;if(n===J.UNSIGNED_BYTE)e=J.R8}if(B===J.RED_INTEGER){if(n===J.UNSIGNED_BYTE)e=J.R8UI;if(n===J.UNSIGNED_SHORT)e=J.R16UI;if(n===J.UNSIGNED_INT)e=J.R32UI;if(n===J.BYTE)e=J.R8I;if(n===J.SHORT)e=J.R16I;if(n===J.INT)e=J.R32I}if(B===J.RG){if(n===J.FLOAT)e=J.RG32F;if(n===J.HALF_FLOAT)e=J.RG16F;if(n===J.UNSIGNED_BYTE)e=J.RG8}if(B===J.RG_INTEGER){if(n===J.UNSIGNED_BYTE)e=J.RG8UI;if(n===J.UNSIGNED_SHORT)e=J.RG16UI;if(n===J.UNSIGNED_INT)e=J.RG32UI;if(n===J.BYTE)e=J.RG8I;if(n===J.SHORT)e=J.RG16I;if(n===J.INT)e=J.RG32I}if(B===J.RGB_INTEGER){if(n===J.UNSIGNED_BYTE)e=J.RGB8UI;if(n===J.UNSIGNED_SHORT)e=J.RGB16UI;if(n===J.UNSIGNED_INT)e=J.RGB32UI;if(n===J.BYTE)e=J.RGB8I;if(n===J.SHORT)e=J.RGB16I;if(n===J.INT)e=J.RGB32I}if(B===J.RGBA_INTEGER){if(n===J.UNSIGNED_BYTE)e=J.RGBA8UI;if(n===J.UNSIGNED_SHORT)e=J.RGBA16UI;if(n===J.UNSIGNED_INT)e=J.RGBA32UI;if(n===J.BYTE)e=J.RGBA8I;if(n===J.SHORT)e=J.RGBA16I;if(n===J.INT)e=J.RGBA32I}if(B===J.RGB){if(n===J.UNSIGNED_INT_5_9_9_9_REV)e=J.RGB9_E5}if(B===J.RGBA){let i0=W0?CK:D8.getTransfer(q0);if(n===J.FLOAT)e=J.RGBA32F;if(n===J.HALF_FLOAT)e=J.RGBA16F;if(n===J.UNSIGNED_BYTE)e=i0===f8?J.SRGB8_ALPHA8:J.RGBA8;if(n===J.UNSIGNED_SHORT_4_4_4_4)e=J.RGBA4;if(n===J.UNSIGNED_SHORT_5_5_5_1)e=J.RGB5_A1}if(e===J.R16F||e===J.R32F||e===J.RG16F||e===J.RG32F||e===J.RGBA16F||e===J.RGBA32F)Q.get("EXT_color_buffer_float");return e}function k(v,B){let n;if(v){if(B===null||B===rJ||B===tJ)n=J.DEPTH24_STENCIL8;else if(B===n9)n=J.DEPTH32F_STENCIL8;else if(B===v7)n=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(B===null||B===rJ||B===tJ)n=J.DEPTH_COMPONENT24;else if(B===n9)n=J.DEPTH_COMPONENT32F;else if(B===v7)n=J.DEPTH_COMPONENT16;return n}function P(v,B){if(H(v)===!0||v.isFramebufferTexture&&v.minFilter!==oJ&&v.minFilter!==X6)return Math.log2(Math.max(B.width,B.height))+1;else if(v.mipmaps!==void 0&&v.mipmaps.length>0)return v.mipmaps.length;else if(v.isCompressedTexture&&Array.isArray(v.image))return B.mipmaps.length;else return 1}function L(v){let B=v.target;if(B.removeEventListener("dispose",L),T(B),B.isVideoTexture)X.delete(B)}function I(v){let B=v.target;B.removeEventListener("dispose",I),z(B)}function T(v){let B=K.get(v);if(B.__webglInit===void 0)return;let n=v.source,q0=E.get(n);if(q0){let W0=q0[B.__cacheKey];if(W0.usedTimes--,W0.usedTimes===0)M(v);if(Object.keys(q0).length===0)E.delete(n)}K.remove(v)}function M(v){let B=K.get(v);J.deleteTexture(B.__webglTexture);let n=v.source,q0=E.get(n);delete q0[B.__cacheKey],q.memory.textures--}function z(v){let B=K.get(v);if(v.depthTexture)v.depthTexture.dispose(),K.remove(v.depthTexture);if(v.isWebGLCubeRenderTarget)for(let q0=0;q0<6;q0++){if(Array.isArray(B.__webglFramebuffer[q0]))for(let W0=0;W0<B.__webglFramebuffer[q0].length;W0++)J.deleteFramebuffer(B.__webglFramebuffer[q0][W0]);else J.deleteFramebuffer(B.__webglFramebuffer[q0]);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer[q0])}else{if(Array.isArray(B.__webglFramebuffer))for(let q0=0;q0<B.__webglFramebuffer.length;q0++)J.deleteFramebuffer(B.__webglFramebuffer[q0]);else J.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer);if(B.__webglMultisampledFramebuffer)J.deleteFramebuffer(B.__webglMultisampledFramebuffer);if(B.__webglColorRenderbuffer){for(let q0=0;q0<B.__webglColorRenderbuffer.length;q0++)if(B.__webglColorRenderbuffer[q0])J.deleteRenderbuffer(B.__webglColorRenderbuffer[q0])}if(B.__webglDepthRenderbuffer)J.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let n=v.textures;for(let q0=0,W0=n.length;q0<W0;q0++){let e=K.get(n[q0]);if(e.__webglTexture)J.deleteTexture(e.__webglTexture),q.memory.textures--;K.remove(n[q0])}K.remove(v)}let w=0;function f(){w=0}function x(){let v=w;if(v>=Z.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+Z.maxTextures);return w+=1,v}function d(v){let B=[];return B.push(v.wrapS),B.push(v.wrapT),B.push(v.wrapR||0),B.push(v.magFilter),B.push(v.minFilter),B.push(v.anisotropy),B.push(v.internalFormat),B.push(v.format),B.push(v.type),B.push(v.generateMipmaps),B.push(v.premultiplyAlpha),B.push(v.flipY),B.push(v.unpackAlignment),B.push(v.colorSpace),B.join()}function p(v,B){let n=K.get(v);if(v.isVideoTexture)u0(v);if(v.isRenderTargetTexture===!1&&v.version>0&&n.__version!==v.version){let q0=v.image;if(q0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U0(n,v,B);return}}$.bindTexture(J.TEXTURE_2D,n.__webglTexture,J.TEXTURE0+B)}function u(v,B){let n=K.get(v);if(v.version>0&&n.__version!==v.version){U0(n,v,B);return}$.bindTexture(J.TEXTURE_2D_ARRAY,n.__webglTexture,J.TEXTURE0+B)}function a(v,B){let n=K.get(v);if(v.version>0&&n.__version!==v.version){U0(n,v,B);return}$.bindTexture(J.TEXTURE_3D,n.__webglTexture,J.TEXTURE0+B)}function c(v,B){let n=K.get(v);if(v.version>0&&n.__version!==v.version){L0(n,v,B);return}$.bindTexture(J.TEXTURE_CUBE_MAP,n.__webglTexture,J.TEXTURE0+B)}let J0={[j7]:J.REPEAT,[FJ]:J.CLAMP_TO_EDGE,[wU]:J.MIRRORED_REPEAT},Y0={[oJ]:J.NEAREST,[SU]:J.NEAREST_MIPMAP_NEAREST,[y7]:J.NEAREST_MIPMAP_LINEAR,[X6]:J.LINEAR,[wQ]:J.LINEAR_MIPMAP_NEAREST,[aJ]:J.LINEAR_MIPMAP_LINEAR},H0={[cU]:J.NEVER,[rU]:J.ALWAYS,[nU]:J.LESS,[PK]:J.LEQUAL,[sU]:J.EQUAL,[aU]:J.GEQUAL,[iU]:J.GREATER,[oU]:J.NOTEQUAL};function F0(v,B){if(B.type===n9&&Q.has("OES_texture_float_linear")===!1&&(B.magFilter===X6||B.magFilter===wQ||B.magFilter===y7||B.magFilter===aJ||B.minFilter===X6||B.minFilter===wQ||B.minFilter===y7||B.minFilter===aJ))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(v,J.TEXTURE_WRAP_S,J0[B.wrapS]),J.texParameteri(v,J.TEXTURE_WRAP_T,J0[B.wrapT]),v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texParameteri(v,J.TEXTURE_WRAP_R,J0[B.wrapR]);if(J.texParameteri(v,J.TEXTURE_MAG_FILTER,Y0[B.magFilter]),J.texParameteri(v,J.TEXTURE_MIN_FILTER,Y0[B.minFilter]),B.compareFunction)J.texParameteri(v,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(v,J.TEXTURE_COMPARE_FUNC,H0[B.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===oJ)return;if(B.minFilter!==y7&&B.minFilter!==aJ)return;if(B.type===n9&&Q.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||K.get(B).__currentAnisotropy){let n=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(v,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,Z.getMaxAnisotropy())),K.get(B).__currentAnisotropy=B.anisotropy}}}function s(v,B){let n=!1;if(v.__webglInit===void 0)v.__webglInit=!0,B.addEventListener("dispose",L);let q0=B.source,W0=E.get(q0);if(W0===void 0)W0={},E.set(q0,W0);let e=d(B);if(e!==v.__cacheKey){if(W0[e]===void 0)W0[e]={texture:J.createTexture(),usedTimes:0},q.memory.textures++,n=!0;W0[e].usedTimes++;let i0=W0[v.__cacheKey];if(i0!==void 0){if(W0[v.__cacheKey].usedTimes--,i0.usedTimes===0)M(B)}v.__cacheKey=e,v.__webglTexture=W0[e].texture}return n}function U0(v,B,n){let q0=J.TEXTURE_2D;if(B.isDataArrayTexture||B.isCompressedArrayTexture)q0=J.TEXTURE_2D_ARRAY;if(B.isData3DTexture)q0=J.TEXTURE_3D;let W0=s(v,B),e=B.source;$.bindTexture(q0,v.__webglTexture,J.TEXTURE0+n);let i0=K.get(e);if(e.version!==i0.__version||W0===!0){$.activeTexture(J.TEXTURE0+n);let P0=D8.getPrimaries(D8.workingColorSpace),A0=B.colorSpace===OJ?null:D8.getPrimaries(B.colorSpace),t0=B.colorSpace===OJ||P0===A0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,t0);let D0=V(B.image,!1,Z.maxTextureSize);D0=_0(B,D0);let C0=U.convert(B.format,B.colorSpace),Z8=U.convert(B.type),r0=R(B.internalFormat,C0,Z8,B.colorSpace,B.isVideoTexture);F0(q0,B);let b0,$8=B.mipmaps,e0=B.isVideoTexture!==!0,_8=i0.__version===void 0||W0===!0,h=e.dataReady,G0=P(B,D0);if(B.isDepthTexture){if(r0=k(B.format===f7,B.type),_8)if(e0)$.texStorage2D(J.TEXTURE_2D,1,r0,D0.width,D0.height);else $.texImage2D(J.TEXTURE_2D,0,r0,D0.width,D0.height,0,C0,Z8,null)}else if(B.isDataTexture)if($8.length>0){if(e0&&_8)$.texStorage2D(J.TEXTURE_2D,G0,r0,$8[0].width,$8[0].height);for(let Z0=0,K0=$8.length;Z0<K0;Z0++)if(b0=$8[Z0],e0){if(h)$.texSubImage2D(J.TEXTURE_2D,Z0,0,0,b0.width,b0.height,C0,Z8,b0.data)}else $.texImage2D(J.TEXTURE_2D,Z0,r0,b0.width,b0.height,0,C0,Z8,b0.data);B.generateMipmaps=!1}else if(e0){if(_8)$.texStorage2D(J.TEXTURE_2D,G0,r0,D0.width,D0.height);if(h)$.texSubImage2D(J.TEXTURE_2D,0,0,0,D0.width,D0.height,C0,Z8,D0.data)}else $.texImage2D(J.TEXTURE_2D,0,r0,D0.width,D0.height,0,C0,Z8,D0.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){if(e0&&_8)$.texStorage3D(J.TEXTURE_2D_ARRAY,G0,r0,$8[0].width,$8[0].height,D0.depth);for(let Z0=0,K0=$8.length;Z0<K0;Z0++)if(b0=$8[Z0],B.format!==F6)if(C0!==null)if(e0){if(h)if(B.layerUpdates.size>0){let T0=KZ(b0.width,b0.height,B.format,B.type);for(let w0 of B.layerUpdates){let Q8=b0.data.subarray(w0*T0/b0.data.BYTES_PER_ELEMENT,(w0+1)*T0/b0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Z0,0,0,w0,b0.width,b0.height,1,C0,Q8)}B.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Z0,0,0,0,b0.width,b0.height,D0.depth,C0,b0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,Z0,r0,b0.width,b0.height,D0.depth,0,b0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(e0){if(h)$.texSubImage3D(J.TEXTURE_2D_ARRAY,Z0,0,0,0,b0.width,b0.height,D0.depth,C0,Z8,b0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,Z0,r0,b0.width,b0.height,D0.depth,0,C0,Z8,b0.data)}else{if(e0&&_8)$.texStorage2D(J.TEXTURE_2D,G0,r0,$8[0].width,$8[0].height);for(let Z0=0,K0=$8.length;Z0<K0;Z0++)if(b0=$8[Z0],B.format!==F6)if(C0!==null)if(e0){if(h)$.compressedTexSubImage2D(J.TEXTURE_2D,Z0,0,0,b0.width,b0.height,C0,b0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,Z0,r0,b0.width,b0.height,0,b0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(e0){if(h)$.texSubImage2D(J.TEXTURE_2D,Z0,0,0,b0.width,b0.height,C0,Z8,b0.data)}else $.texImage2D(J.TEXTURE_2D,Z0,r0,b0.width,b0.height,0,C0,Z8,b0.data)}else if(B.isDataArrayTexture)if(e0){if(_8)$.texStorage3D(J.TEXTURE_2D_ARRAY,G0,r0,D0.width,D0.height,D0.depth);if(h)if(B.layerUpdates.size>0){let Z0=KZ(D0.width,D0.height,B.format,B.type);for(let K0 of B.layerUpdates){let T0=D0.data.subarray(K0*Z0/D0.data.BYTES_PER_ELEMENT,(K0+1)*Z0/D0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,K0,D0.width,D0.height,1,C0,Z8,T0)}B.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,D0.width,D0.height,D0.depth,C0,Z8,D0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,r0,D0.width,D0.height,D0.depth,0,C0,Z8,D0.data);else if(B.isData3DTexture)if(e0){if(_8)$.texStorage3D(J.TEXTURE_3D,G0,r0,D0.width,D0.height,D0.depth);if(h)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,D0.width,D0.height,D0.depth,C0,Z8,D0.data)}else $.texImage3D(J.TEXTURE_3D,0,r0,D0.width,D0.height,D0.depth,0,C0,Z8,D0.data);else if(B.isFramebufferTexture){if(_8)if(e0)$.texStorage2D(J.TEXTURE_2D,G0,r0,D0.width,D0.height);else{let{width:Z0,height:K0}=D0;for(let T0=0;T0<G0;T0++)$.texImage2D(J.TEXTURE_2D,T0,r0,Z0,K0,0,C0,Z8,null),Z0>>=1,K0>>=1}}else if($8.length>0){if(e0&&_8){let Z0=x0($8[0]);$.texStorage2D(J.TEXTURE_2D,G0,r0,Z0.width,Z0.height)}for(let Z0=0,K0=$8.length;Z0<K0;Z0++)if(b0=$8[Z0],e0){if(h)$.texSubImage2D(J.TEXTURE_2D,Z0,0,0,C0,Z8,b0)}else $.texImage2D(J.TEXTURE_2D,Z0,r0,C0,Z8,b0);B.generateMipmaps=!1}else if(e0){if(_8){let Z0=x0(D0);$.texStorage2D(J.TEXTURE_2D,G0,r0,Z0.width,Z0.height)}if(h)$.texSubImage2D(J.TEXTURE_2D,0,0,0,C0,Z8,D0)}else $.texImage2D(J.TEXTURE_2D,0,r0,C0,Z8,D0);if(H(B))G(q0);if(i0.__version=e.version,B.onUpdate)B.onUpdate(B)}v.__version=B.version}function L0(v,B,n){if(B.image.length!==6)return;let q0=s(v,B),W0=B.source;$.bindTexture(J.TEXTURE_CUBE_MAP,v.__webglTexture,J.TEXTURE0+n);let e=K.get(W0);if(W0.version!==e.__version||q0===!0){$.activeTexture(J.TEXTURE0+n);let i0=D8.getPrimaries(D8.workingColorSpace),P0=B.colorSpace===OJ?null:D8.getPrimaries(B.colorSpace),A0=B.colorSpace===OJ||i0===P0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,A0);let t0=B.isCompressedTexture||B.image[0].isCompressedTexture,D0=B.image[0]&&B.image[0].isDataTexture,C0=[];for(let K0=0;K0<6;K0++){if(!t0&&!D0)C0[K0]=V(B.image[K0],!0,Z.maxCubemapSize);else C0[K0]=D0?B.image[K0].image:B.image[K0];C0[K0]=_0(B,C0[K0])}let Z8=C0[0],r0=U.convert(B.format,B.colorSpace),b0=U.convert(B.type),$8=R(B.internalFormat,r0,b0,B.colorSpace),e0=B.isVideoTexture!==!0,_8=e.__version===void 0||q0===!0,h=W0.dataReady,G0=P(B,Z8);F0(J.TEXTURE_CUBE_MAP,B);let Z0;if(t0){if(e0&&_8)$.texStorage2D(J.TEXTURE_CUBE_MAP,G0,$8,Z8.width,Z8.height);for(let K0=0;K0<6;K0++){Z0=C0[K0].mipmaps;for(let T0=0;T0<Z0.length;T0++){let w0=Z0[T0];if(B.format!==F6)if(r0!==null)if(e0){if(h)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,T0,0,0,w0.width,w0.height,r0,w0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,T0,$8,w0.width,w0.height,0,w0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(e0){if(h)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,T0,0,0,w0.width,w0.height,r0,b0,w0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,T0,$8,w0.width,w0.height,0,r0,b0,w0.data)}}}else{if(Z0=B.mipmaps,e0&&_8){if(Z0.length>0)G0++;let K0=x0(C0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,G0,$8,K0.width,K0.height)}for(let K0=0;K0<6;K0++)if(D0){if(e0){if(h)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,0,0,C0[K0].width,C0[K0].height,r0,b0,C0[K0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,$8,C0[K0].width,C0[K0].height,0,r0,b0,C0[K0].data);for(let T0=0;T0<Z0.length;T0++){let Q8=Z0[T0].image[K0].image;if(e0){if(h)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,T0+1,0,0,Q8.width,Q8.height,r0,b0,Q8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,T0+1,$8,Q8.width,Q8.height,0,r0,b0,Q8.data)}}else{if(e0){if(h)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,0,0,r0,b0,C0[K0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,$8,r0,b0,C0[K0]);for(let T0=0;T0<Z0.length;T0++){let w0=Z0[T0];if(e0){if(h)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,T0+1,0,0,r0,b0,w0.image[K0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,T0+1,$8,r0,b0,w0.image[K0])}}}if(H(B))G(J.TEXTURE_CUBE_MAP);if(e.__version=W0.version,B.onUpdate)B.onUpdate(B)}v.__version=B.version}function N0(v,B,n,q0,W0,e){let i0=U.convert(n.format,n.colorSpace),P0=U.convert(n.type),A0=R(n.internalFormat,i0,P0,n.colorSpace),t0=K.get(B),D0=K.get(n);if(D0.__renderTarget=B,!t0.__hasExternalTextures){let C0=Math.max(1,B.width>>e),Z8=Math.max(1,B.height>>e);if(W0===J.TEXTURE_3D||W0===J.TEXTURE_2D_ARRAY)$.texImage3D(W0,e,A0,C0,Z8,B.depth,0,i0,P0,null);else $.texImage2D(W0,e,A0,C0,Z8,0,i0,P0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,v),$0(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,q0,W0,D0.__webglTexture,0,j0(B));else if(W0===J.TEXTURE_2D||W0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&W0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,q0,W0,D0.__webglTexture,e);$.bindFramebuffer(J.FRAMEBUFFER,null)}function Q0(v,B,n){if(J.bindRenderbuffer(J.RENDERBUFFER,v),B.depthBuffer){let q0=B.depthTexture,W0=q0&&q0.isDepthTexture?q0.type:null,e=k(B.stencilBuffer,W0),i0=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,P0=j0(B);if($0(B))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,P0,e,B.width,B.height);else if(n)J.renderbufferStorageMultisample(J.RENDERBUFFER,P0,e,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,e,B.width,B.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,i0,J.RENDERBUFFER,v)}else{let q0=B.textures;for(let W0=0;W0<q0.length;W0++){let e=q0[W0],i0=U.convert(e.format,e.colorSpace),P0=U.convert(e.type),A0=R(e.internalFormat,i0,P0,e.colorSpace),t0=j0(B);if(n&&$0(B)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,t0,A0,B.width,B.height);else if($0(B))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,t0,A0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,A0,B.width,B.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function z0(v,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,v),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q0=K.get(B.depthTexture);if(q0.__renderTarget=B,!q0.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0;p(B.depthTexture,0);let W0=q0.__webglTexture,e=j0(B);if(B.depthTexture.format===SQ)if($0(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,W0,0,e);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,W0,0);else if(B.depthTexture.format===f7)if($0(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,W0,0,e);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,W0,0);else throw new Error("Unknown depthTexture format")}function l0(v){let B=K.get(v),n=v.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==v.depthTexture){let q0=v.depthTexture;if(B.__depthDisposeCallback)B.__depthDisposeCallback();if(q0){let W0=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,q0.removeEventListener("dispose",W0)};q0.addEventListener("dispose",W0),B.__depthDisposeCallback=W0}B.__boundDepthTexture=q0}if(v.depthTexture&&!B.__autoAllocateDepthBuffer){if(n)throw new Error("target.depthTexture not supported in Cube render targets");z0(B.__webglFramebuffer,v)}else if(n){B.__webglDepthbuffer=[];for(let q0=0;q0<6;q0++)if($.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[q0]),B.__webglDepthbuffer[q0]===void 0)B.__webglDepthbuffer[q0]=J.createRenderbuffer(),Q0(B.__webglDepthbuffer[q0],v,!1);else{let W0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,e=B.__webglDepthbuffer[q0];J.bindRenderbuffer(J.RENDERBUFFER,e),J.framebufferRenderbuffer(J.FRAMEBUFFER,W0,J.RENDERBUFFER,e)}}else if($.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=J.createRenderbuffer(),Q0(B.__webglDepthbuffer,v,!1);else{let q0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,W0=B.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,W0),J.framebufferRenderbuffer(J.FRAMEBUFFER,q0,J.RENDERBUFFER,W0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function m0(v,B,n){let q0=K.get(v);if(B!==void 0)N0(q0.__webglFramebuffer,v,v.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(n!==void 0)l0(v)}function t(v){let B=v.texture,n=K.get(v),q0=K.get(B);v.addEventListener("dispose",I);let W0=v.textures,e=v.isWebGLCubeRenderTarget===!0,i0=W0.length>1;if(!i0){if(q0.__webglTexture===void 0)q0.__webglTexture=J.createTexture();q0.__version=B.version,q.memory.textures++}if(e){n.__webglFramebuffer=[];for(let P0=0;P0<6;P0++)if(B.mipmaps&&B.mipmaps.length>0){n.__webglFramebuffer[P0]=[];for(let A0=0;A0<B.mipmaps.length;A0++)n.__webglFramebuffer[P0][A0]=J.createFramebuffer()}else n.__webglFramebuffer[P0]=J.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){n.__webglFramebuffer=[];for(let P0=0;P0<B.mipmaps.length;P0++)n.__webglFramebuffer[P0]=J.createFramebuffer()}else n.__webglFramebuffer=J.createFramebuffer();if(i0)for(let P0=0,A0=W0.length;P0<A0;P0++){let t0=K.get(W0[P0]);if(t0.__webglTexture===void 0)t0.__webglTexture=J.createTexture(),q.memory.textures++}if(v.samples>0&&$0(v)===!1){n.__webglMultisampledFramebuffer=J.createFramebuffer(),n.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let P0=0;P0<W0.length;P0++){let A0=W0[P0];n.__webglColorRenderbuffer[P0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,n.__webglColorRenderbuffer[P0]);let t0=U.convert(A0.format,A0.colorSpace),D0=U.convert(A0.type),C0=R(A0.internalFormat,t0,D0,A0.colorSpace,v.isXRRenderTarget===!0),Z8=j0(v);J.renderbufferStorageMultisample(J.RENDERBUFFER,Z8,C0,v.width,v.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.RENDERBUFFER,n.__webglColorRenderbuffer[P0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),v.depthBuffer)n.__webglDepthRenderbuffer=J.createRenderbuffer(),Q0(n.__webglDepthRenderbuffer,v,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(e){$.bindTexture(J.TEXTURE_CUBE_MAP,q0.__webglTexture),F0(J.TEXTURE_CUBE_MAP,B);for(let P0=0;P0<6;P0++)if(B.mipmaps&&B.mipmaps.length>0)for(let A0=0;A0<B.mipmaps.length;A0++)N0(n.__webglFramebuffer[P0][A0],v,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,A0);else N0(n.__webglFramebuffer[P0],v,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0);if(H(B))G(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(i0){for(let P0=0,A0=W0.length;P0<A0;P0++){let t0=W0[P0],D0=K.get(t0);if($.bindTexture(J.TEXTURE_2D,D0.__webglTexture),F0(J.TEXTURE_2D,t0),N0(n.__webglFramebuffer,v,t0,J.COLOR_ATTACHMENT0+P0,J.TEXTURE_2D,0),H(t0))G(J.TEXTURE_2D)}$.unbindTexture()}else{let P0=J.TEXTURE_2D;if(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)P0=v.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(P0,q0.__webglTexture),F0(P0,B),B.mipmaps&&B.mipmaps.length>0)for(let A0=0;A0<B.mipmaps.length;A0++)N0(n.__webglFramebuffer[A0],v,B,J.COLOR_ATTACHMENT0,P0,A0);else N0(n.__webglFramebuffer,v,B,J.COLOR_ATTACHMENT0,P0,0);if(H(B))G(P0);$.unbindTexture()}if(v.depthBuffer)l0(v)}function O0(v){let B=v.textures;for(let n=0,q0=B.length;n<q0;n++){let W0=B[n];if(H(W0)){let e=_(v),i0=K.get(W0).__webglTexture;$.bindTexture(e,i0),G(e),$.unbindTexture()}}}let S=[],k0=[];function E0(v){if(v.samples>0){if($0(v)===!1){let{textures:B,width:n,height:q0}=v,W0=J.COLOR_BUFFER_BIT,e=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,i0=K.get(v),P0=B.length>1;if(P0)for(let A0=0;A0<B.length;A0++)$.bindFramebuffer(J.FRAMEBUFFER,i0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,i0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,i0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,i0.__webglFramebuffer);for(let A0=0;A0<B.length;A0++){if(v.resolveDepthBuffer){if(v.depthBuffer)W0|=J.DEPTH_BUFFER_BIT;if(v.stencilBuffer&&v.resolveStencilBuffer)W0|=J.STENCIL_BUFFER_BIT}if(P0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,i0.__webglColorRenderbuffer[A0]);let t0=K.get(B[A0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,t0,0)}if(J.blitFramebuffer(0,0,n,q0,0,0,n,q0,W0,J.NEAREST),W===!0){if(S.length=0,k0.length=0,S.push(J.COLOR_ATTACHMENT0+A0),v.depthBuffer&&v.resolveDepthBuffer===!1)S.push(e),k0.push(e),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,k0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,S)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),P0)for(let A0=0;A0<B.length;A0++){$.bindFramebuffer(J.FRAMEBUFFER,i0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.RENDERBUFFER,i0.__webglColorRenderbuffer[A0]);let t0=K.get(B[A0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,i0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.TEXTURE_2D,t0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,i0.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&W){let B=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[B])}}}function j0(v){return Math.min(Z.maxSamples,v.samples)}function $0(v){let B=K.get(v);return v.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function u0(v){let B=q.render.frame;if(X.get(v)!==B)X.set(v,B),v.update()}function _0(v,B){let{colorSpace:n,format:q0,type:W0}=v;if(v.isCompressedTexture===!0||v.isVideoTexture===!0)return B;if(n!==HJ&&n!==OJ)if(D8.getTransfer(n)===f8){if(q0!==F6||W0!==r6)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",n);return B}function x0(v){if(typeof HTMLImageElement!=="undefined"&&v instanceof HTMLImageElement)N.width=v.naturalWidth||v.width,N.height=v.naturalHeight||v.height;else if(typeof VideoFrame!=="undefined"&&v instanceof VideoFrame)N.width=v.displayWidth,N.height=v.displayHeight;else N.width=v.width,N.height=v.height;return N}this.allocateTextureUnit=x,this.resetTextureUnits=f,this.setTexture2D=p,this.setTexture2DArray=u,this.setTexture3D=a,this.setTextureCube=c,this.rebindTextures=m0,this.setupRenderTarget=t,this.updateRenderTargetMipmap=O0,this.updateMultisampleRenderTarget=E0,this.setupDepthRenderbuffer=l0,this.setupFrameBufferTexture=N0,this.useMultisampledRTT=$0}function fE(J,Q){function $(K,Z=OJ){let U,q=D8.getTransfer(Z);if(K===r6)return J.UNSIGNED_BYTE;if(K===o$)return J.UNSIGNED_SHORT_4_4_4_4;if(K===a$)return J.UNSIGNED_SHORT_5_5_5_1;if(K===vU)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===jU)return J.BYTE;if(K===yU)return J.SHORT;if(K===v7)return J.UNSIGNED_SHORT;if(K===i$)return J.INT;if(K===rJ)return J.UNSIGNED_INT;if(K===n9)return J.FLOAT;if(K===E6)return J.HALF_FLOAT;if(K===fU)return J.ALPHA;if(K===xU)return J.RGB;if(K===F6)return J.RGBA;if(K===bU)return J.LUMINANCE;if(K===hU)return J.LUMINANCE_ALPHA;if(K===SQ)return J.DEPTH_COMPONENT;if(K===f7)return J.DEPTH_STENCIL;if(K===gU)return J.RED;if(K===r$)return J.RED_INTEGER;if(K===pU)return J.RG;if(K===t$)return J.RG_INTEGER;if(K===e$)return J.RGBA_INTEGER;if(K===jQ||K===yQ||K===vQ||K===fQ)if(q===f8)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(K===jQ)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===yQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===vQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===fQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(K===jQ)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===yQ)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===vQ)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===fQ)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===JK||K===QK||K===$K||K===KK)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(K===JK)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===QK)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===$K)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===KK)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===ZK||K===UK||K===qK)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(K===ZK||K===UK)return q===f8?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(K===qK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(K===YK||K===NK||K===WK||K===XK||K===EK||K===FK||K===OK||K===HK||K===GK||K===DK||K===VK||K===RK||K===MK||K===zK)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(K===YK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===NK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===WK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===XK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===EK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===FK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===OK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===HK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===GK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===DK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===VK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===RK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===MK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===zK)return q===f8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===xQ||K===kK||K===_K)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(K===xQ)return q===f8?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===kK)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===_K)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===mU||K===IK||K===LK||K===BK)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(K===xQ)return U.COMPRESSED_RED_RGTC1_EXT;if(K===IK)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===LK)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===BK)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===tJ)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var xE={type:"move"};class U${constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new h0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new h0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new h0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,U=null,q=this._targetRay,Y=this._grip,W=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(W&&J.hand){U=!0;for(let D of J.hand.values()){let V=Q.getJointPose(D,$),H=this._getHandJoint(W,D);if(V!==null)H.matrix.fromArray(V.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,H.jointRadius=V.radius;H.visible=V!==null}let N=W.joints["index-finger-tip"],X=W.joints["thumb-tip"],F=N.position.distanceTo(X.position),E=0.02,O=0.005;if(W.inputState.pinching&&F>E+O)W.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!W.inputState.pinching&&F<=E-O)W.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1}}if(q!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(q.matrix.fromArray(K.transform.matrix),q.matrix.decompose(q.position,q.rotation,q.scale),q.matrixWorldNeedsUpdate=!0,K.linearVelocity)q.hasLinearVelocity=!0,q.linearVelocity.copy(K.linearVelocity);else q.hasLinearVelocity=!1;if(K.angularVelocity)q.hasAngularVelocity=!0,q.angularVelocity.copy(K.angularVelocity);else q.hasAngularVelocity=!1;this.dispatchEvent(xE)}}}if(q!==null)q.visible=K!==null;if(Y!==null)Y.visible=Z!==null;if(W!==null)W.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new h0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var bE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hE=`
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

}`;class s1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let K=new D9,Z=J.properties.get(K);if(Z.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=K}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new H6({vertexShader:bE,fragmentShader:hE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new y(new M8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i1 extends j6{constructor(J,Q){super();let $=this,K=null,Z=1,U=null,q="local-floor",Y=1,W=null,N=null,X=null,F=null,E=null,O=null,D=new s1,V=Q.getContextAttributes(),H=null,G=null,_=[],R=[],k=new R0,P=null,L=new E9;L.viewport=new T8;let I=new E9;I.viewport=new T8;let T=[L,I],M=new JZ,z=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(s){let U0=_[s];if(U0===void 0)U0=new U$,_[s]=U0;return U0.getTargetRaySpace()},this.getControllerGrip=function(s){let U0=_[s];if(U0===void 0)U0=new U$,_[s]=U0;return U0.getGripSpace()},this.getHand=function(s){let U0=_[s];if(U0===void 0)U0=new U$,_[s]=U0;return U0.getHandSpace()};function f(s){let U0=R.indexOf(s.inputSource);if(U0===-1)return;let L0=_[U0];if(L0!==void 0)L0.update(s.inputSource,s.frame,W||U),L0.dispatchEvent({type:s.type,data:s.inputSource})}function x(){K.removeEventListener("select",f),K.removeEventListener("selectstart",f),K.removeEventListener("selectend",f),K.removeEventListener("squeeze",f),K.removeEventListener("squeezestart",f),K.removeEventListener("squeezeend",f),K.removeEventListener("end",x),K.removeEventListener("inputsourceschange",d);for(let s=0;s<_.length;s++){let U0=R[s];if(U0===null)continue;R[s]=null,_[s].disconnect(U0)}z=null,w=null,D.reset(),J.setRenderTarget(H),E=null,F=null,X=null,K=null,G=null,F0.stop(),$.isPresenting=!1,J.setPixelRatio(P),J.setSize(k.width,k.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(s){if(Z=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(s){if(q=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return W||U},this.setReferenceSpace=function(s){W=s},this.getBaseLayer=function(){return F!==null?F:E},this.getBinding=function(){return X},this.getFrame=function(){return O},this.getSession=function(){return K},this.setSession=async function(s){if(K=s,K!==null){if(H=J.getRenderTarget(),K.addEventListener("select",f),K.addEventListener("selectstart",f),K.addEventListener("selectend",f),K.addEventListener("squeeze",f),K.addEventListener("squeezestart",f),K.addEventListener("squeezeend",f),K.addEventListener("end",x),K.addEventListener("inputsourceschange",d),V.xrCompatible!==!0)await Q.makeXRCompatible();if(P=J.getPixelRatio(),J.getSize(k),!(K.enabledFeatures!==void 0&&K.enabledFeatures.includes("layers"))){let L0={antialias:V.antialias,alpha:!0,depth:V.depth,stencil:V.stencil,framebufferScaleFactor:Z};E=new XRWebGLLayer(K,Q,L0),K.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),G=new y6(E.framebufferWidth,E.framebufferHeight,{format:F6,type:r6,colorSpace:J.outputColorSpace,stencilBuffer:V.stencil})}else{let L0=null,N0=null,Q0=null;if(V.depth)Q0=V.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,L0=V.stencil?f7:SQ,N0=V.stencil?tJ:rJ;let z0={colorFormat:Q.RGBA8,depthFormat:Q0,scaleFactor:Z};X=new XRWebGLBinding(K,Q),F=X.createProjectionLayer(z0),K.updateRenderState({layers:[F]}),J.setPixelRatio(1),J.setSize(F.textureWidth,F.textureHeight,!1),G=new y6(F.textureWidth,F.textureHeight,{format:F6,type:r6,depthTexture:new lQ(F.textureWidth,F.textureHeight,N0,void 0,void 0,void 0,void 0,void 0,void 0,L0),stencilBuffer:V.stencil,colorSpace:J.outputColorSpace,samples:V.antialias?4:0,resolveDepthBuffer:F.ignoreDepthValues===!1})}G.isXRRenderTarget=!0,this.setFoveation(Y),W=null,U=await K.requestReferenceSpace(q),F0.setContext(K),F0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return D.getDepthTexture()};function d(s){for(let U0=0;U0<s.removed.length;U0++){let L0=s.removed[U0],N0=R.indexOf(L0);if(N0>=0)R[N0]=null,_[N0].disconnect(L0)}for(let U0=0;U0<s.added.length;U0++){let L0=s.added[U0],N0=R.indexOf(L0);if(N0===-1){for(let z0=0;z0<_.length;z0++)if(z0>=R.length){R.push(L0),N0=z0;break}else if(R[z0]===null){R[z0]=L0,N0=z0;break}if(N0===-1)break}let Q0=_[N0];if(Q0)Q0.connect(L0)}}let p=new A,u=new A;function a(s,U0,L0){p.setFromMatrixPosition(U0.matrixWorld),u.setFromMatrixPosition(L0.matrixWorld);let N0=p.distanceTo(u),Q0=U0.projectionMatrix.elements,z0=L0.projectionMatrix.elements,l0=Q0[14]/(Q0[10]-1),m0=Q0[14]/(Q0[10]+1),t=(Q0[9]+1)/Q0[5],O0=(Q0[9]-1)/Q0[5],S=(Q0[8]-1)/Q0[0],k0=(z0[8]+1)/z0[0],E0=l0*S,j0=l0*k0,$0=N0/(-S+k0),u0=$0*-S;if(U0.matrixWorld.decompose(s.position,s.quaternion,s.scale),s.translateX(u0),s.translateZ($0),s.matrixWorld.compose(s.position,s.quaternion,s.scale),s.matrixWorldInverse.copy(s.matrixWorld).invert(),Q0[10]===-1)s.projectionMatrix.copy(U0.projectionMatrix),s.projectionMatrixInverse.copy(U0.projectionMatrixInverse);else{let _0=l0+$0,x0=m0+$0,v=E0-u0,B=j0+(N0-u0),n=t*m0/x0*_0,q0=O0*m0/x0*_0;s.projectionMatrix.makePerspective(v,B,n,q0,_0,x0),s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}}function c(s,U0){if(U0===null)s.matrixWorld.copy(s.matrix);else s.matrixWorld.multiplyMatrices(U0.matrixWorld,s.matrix);s.matrixWorldInverse.copy(s.matrixWorld).invert()}this.updateCamera=function(s){if(K===null)return;let{near:U0,far:L0}=s;if(D.texture!==null){if(D.depthNear>0)U0=D.depthNear;if(D.depthFar>0)L0=D.depthFar}if(M.near=I.near=L.near=U0,M.far=I.far=L.far=L0,z!==M.near||w!==M.far)K.updateRenderState({depthNear:M.near,depthFar:M.far}),z=M.near,w=M.far;L.layers.mask=s.layers.mask|2,I.layers.mask=s.layers.mask|4,M.layers.mask=L.layers.mask|I.layers.mask;let N0=s.parent,Q0=M.cameras;c(M,N0);for(let z0=0;z0<Q0.length;z0++)c(Q0[z0],N0);if(Q0.length===2)a(M,L,I);else M.projectionMatrix.copy(L.projectionMatrix);J0(s,M,N0)};function J0(s,U0,L0){if(L0===null)s.matrix.copy(U0.matrixWorld);else s.matrix.copy(L0.matrixWorld),s.matrix.invert(),s.matrix.multiply(U0.matrixWorld);if(s.matrix.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0),s.projectionMatrix.copy(U0.projectionMatrix),s.projectionMatrixInverse.copy(U0.projectionMatrixInverse),s.isPerspectiveCamera)s.fov=WJ*2*Math.atan(1/s.projectionMatrix.elements[5]),s.zoom=1}this.getCamera=function(){return M},this.getFoveation=function(){if(F===null&&E===null)return;return Y},this.setFoveation=function(s){if(Y=s,F!==null)F.fixedFoveation=s;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=s},this.hasDepthSensing=function(){return D.texture!==null},this.getDepthSensingMesh=function(){return D.getMesh(M)};let Y0=null;function H0(s,U0){if(N=U0.getViewerPose(W||U),O=U0,N!==null){let L0=N.views;if(E!==null)J.setRenderTargetFramebuffer(G,E.framebuffer),J.setRenderTarget(G);let N0=!1;if(L0.length!==M.cameras.length)M.cameras.length=0,N0=!0;for(let z0=0;z0<L0.length;z0++){let l0=L0[z0],m0=null;if(E!==null)m0=E.getViewport(l0);else{let O0=X.getViewSubImage(F,l0);if(m0=O0.viewport,z0===0)J.setRenderTargetTextures(G,O0.colorTexture,F.ignoreDepthValues?void 0:O0.depthStencilTexture),J.setRenderTarget(G)}let t=T[z0];if(t===void 0)t=new E9,t.layers.enable(z0),t.viewport=new T8,T[z0]=t;if(t.matrix.fromArray(l0.transform.matrix),t.matrix.decompose(t.position,t.quaternion,t.scale),t.projectionMatrix.fromArray(l0.projectionMatrix),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.viewport.set(m0.x,m0.y,m0.width,m0.height),z0===0)M.matrix.copy(t.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale);if(N0===!0)M.cameras.push(t)}let Q0=K.enabledFeatures;if(Q0&&Q0.includes("depth-sensing")){let z0=X.getDepthInformation(L0[0]);if(z0&&z0.isValid&&z0.texture)D.init(J,z0,K.renderState)}}for(let L0=0;L0<_.length;L0++){let N0=R[L0],Q0=_[L0];if(N0!==null&&Q0!==void 0)Q0.update(N0,U0,W||U)}if(Y0)Y0(s,U0);if(U0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:U0});O=null}let F0=new b1;F0.setAnimationLoop(H0),this.setAnimationLoop=function(s){Y0=s},this.dispose=function(){}}}var LJ=new Q6,gE=new C8;function pE(J,Q){function $(H,G){if(H.matrixAutoUpdate===!0)H.updateMatrix();G.value.copy(H.matrix)}function K(H,G){if(G.color.getRGB(H.fogColor.value,vK(J)),G.isFog)H.fogNear.value=G.near,H.fogFar.value=G.far;else if(G.isFogExp2)H.fogDensity.value=G.density}function Z(H,G,_,R,k){if(G.isMeshBasicMaterial)U(H,G);else if(G.isMeshLambertMaterial)U(H,G);else if(G.isMeshToonMaterial)U(H,G),F(H,G);else if(G.isMeshPhongMaterial)U(H,G),X(H,G);else if(G.isMeshStandardMaterial){if(U(H,G),E(H,G),G.isMeshPhysicalMaterial)O(H,G,k)}else if(G.isMeshMatcapMaterial)U(H,G),D(H,G);else if(G.isMeshDepthMaterial)U(H,G);else if(G.isMeshDistanceMaterial)U(H,G),V(H,G);else if(G.isMeshNormalMaterial)U(H,G);else if(G.isLineBasicMaterial){if(q(H,G),G.isLineDashedMaterial)Y(H,G)}else if(G.isPointsMaterial)W(H,G,_,R);else if(G.isSpriteMaterial)N(H,G);else if(G.isShadowMaterial)H.color.value.copy(G.color),H.opacity.value=G.opacity;else if(G.isShaderMaterial)G.uniformsNeedUpdate=!1}function U(H,G){if(H.opacity.value=G.opacity,G.color)H.diffuse.value.copy(G.color);if(G.emissive)H.emissive.value.copy(G.emissive).multiplyScalar(G.emissiveIntensity);if(G.map)H.map.value=G.map,$(G.map,H.mapTransform);if(G.alphaMap)H.alphaMap.value=G.alphaMap,$(G.alphaMap,H.alphaMapTransform);if(G.bumpMap){if(H.bumpMap.value=G.bumpMap,$(G.bumpMap,H.bumpMapTransform),H.bumpScale.value=G.bumpScale,G.side===A9)H.bumpScale.value*=-1}if(G.normalMap){if(H.normalMap.value=G.normalMap,$(G.normalMap,H.normalMapTransform),H.normalScale.value.copy(G.normalScale),G.side===A9)H.normalScale.value.negate()}if(G.displacementMap)H.displacementMap.value=G.displacementMap,$(G.displacementMap,H.displacementMapTransform),H.displacementScale.value=G.displacementScale,H.displacementBias.value=G.displacementBias;if(G.emissiveMap)H.emissiveMap.value=G.emissiveMap,$(G.emissiveMap,H.emissiveMapTransform);if(G.specularMap)H.specularMap.value=G.specularMap,$(G.specularMap,H.specularMapTransform);if(G.alphaTest>0)H.alphaTest.value=G.alphaTest;let _=Q.get(G),R=_.envMap,k=_.envMapRotation;if(R){if(H.envMap.value=R,LJ.copy(k),LJ.x*=-1,LJ.y*=-1,LJ.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)LJ.y*=-1,LJ.z*=-1;H.envMapRotation.value.setFromMatrix4(gE.makeRotationFromEuler(LJ)),H.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,H.reflectivity.value=G.reflectivity,H.ior.value=G.ior,H.refractionRatio.value=G.refractionRatio}if(G.lightMap)H.lightMap.value=G.lightMap,H.lightMapIntensity.value=G.lightMapIntensity,$(G.lightMap,H.lightMapTransform);if(G.aoMap)H.aoMap.value=G.aoMap,H.aoMapIntensity.value=G.aoMapIntensity,$(G.aoMap,H.aoMapTransform)}function q(H,G){if(H.diffuse.value.copy(G.color),H.opacity.value=G.opacity,G.map)H.map.value=G.map,$(G.map,H.mapTransform)}function Y(H,G){H.dashSize.value=G.dashSize,H.totalSize.value=G.dashSize+G.gapSize,H.scale.value=G.scale}function W(H,G,_,R){if(H.diffuse.value.copy(G.color),H.opacity.value=G.opacity,H.size.value=G.size*_,H.scale.value=R*0.5,G.map)H.map.value=G.map,$(G.map,H.uvTransform);if(G.alphaMap)H.alphaMap.value=G.alphaMap,$(G.alphaMap,H.alphaMapTransform);if(G.alphaTest>0)H.alphaTest.value=G.alphaTest}function N(H,G){if(H.diffuse.value.copy(G.color),H.opacity.value=G.opacity,H.rotation.value=G.rotation,G.map)H.map.value=G.map,$(G.map,H.mapTransform);if(G.alphaMap)H.alphaMap.value=G.alphaMap,$(G.alphaMap,H.alphaMapTransform);if(G.alphaTest>0)H.alphaTest.value=G.alphaTest}function X(H,G){H.specular.value.copy(G.specular),H.shininess.value=Math.max(G.shininess,0.0001)}function F(H,G){if(G.gradientMap)H.gradientMap.value=G.gradientMap}function E(H,G){if(H.metalness.value=G.metalness,G.metalnessMap)H.metalnessMap.value=G.metalnessMap,$(G.metalnessMap,H.metalnessMapTransform);if(H.roughness.value=G.roughness,G.roughnessMap)H.roughnessMap.value=G.roughnessMap,$(G.roughnessMap,H.roughnessMapTransform);if(G.envMap)H.envMapIntensity.value=G.envMapIntensity}function O(H,G,_){if(H.ior.value=G.ior,G.sheen>0){if(H.sheenColor.value.copy(G.sheenColor).multiplyScalar(G.sheen),H.sheenRoughness.value=G.sheenRoughness,G.sheenColorMap)H.sheenColorMap.value=G.sheenColorMap,$(G.sheenColorMap,H.sheenColorMapTransform);if(G.sheenRoughnessMap)H.sheenRoughnessMap.value=G.sheenRoughnessMap,$(G.sheenRoughnessMap,H.sheenRoughnessMapTransform)}if(G.clearcoat>0){if(H.clearcoat.value=G.clearcoat,H.clearcoatRoughness.value=G.clearcoatRoughness,G.clearcoatMap)H.clearcoatMap.value=G.clearcoatMap,$(G.clearcoatMap,H.clearcoatMapTransform);if(G.clearcoatRoughnessMap)H.clearcoatRoughnessMap.value=G.clearcoatRoughnessMap,$(G.clearcoatRoughnessMap,H.clearcoatRoughnessMapTransform);if(G.clearcoatNormalMap){if(H.clearcoatNormalMap.value=G.clearcoatNormalMap,$(G.clearcoatNormalMap,H.clearcoatNormalMapTransform),H.clearcoatNormalScale.value.copy(G.clearcoatNormalScale),G.side===A9)H.clearcoatNormalScale.value.negate()}}if(G.dispersion>0)H.dispersion.value=G.dispersion;if(G.iridescence>0){if(H.iridescence.value=G.iridescence,H.iridescenceIOR.value=G.iridescenceIOR,H.iridescenceThicknessMinimum.value=G.iridescenceThicknessRange[0],H.iridescenceThicknessMaximum.value=G.iridescenceThicknessRange[1],G.iridescenceMap)H.iridescenceMap.value=G.iridescenceMap,$(G.iridescenceMap,H.iridescenceMapTransform);if(G.iridescenceThicknessMap)H.iridescenceThicknessMap.value=G.iridescenceThicknessMap,$(G.iridescenceThicknessMap,H.iridescenceThicknessMapTransform)}if(G.transmission>0){if(H.transmission.value=G.transmission,H.transmissionSamplerMap.value=_.texture,H.transmissionSamplerSize.value.set(_.width,_.height),G.transmissionMap)H.transmissionMap.value=G.transmissionMap,$(G.transmissionMap,H.transmissionMapTransform);if(H.thickness.value=G.thickness,G.thicknessMap)H.thicknessMap.value=G.thicknessMap,$(G.thicknessMap,H.thicknessMapTransform);H.attenuationDistance.value=G.attenuationDistance,H.attenuationColor.value.copy(G.attenuationColor)}if(G.anisotropy>0){if(H.anisotropyVector.value.set(G.anisotropy*Math.cos(G.anisotropyRotation),G.anisotropy*Math.sin(G.anisotropyRotation)),G.anisotropyMap)H.anisotropyMap.value=G.anisotropyMap,$(G.anisotropyMap,H.anisotropyMapTransform)}if(H.specularIntensity.value=G.specularIntensity,H.specularColor.value.copy(G.specularColor),G.specularColorMap)H.specularColorMap.value=G.specularColorMap,$(G.specularColorMap,H.specularColorMapTransform);if(G.specularIntensityMap)H.specularIntensityMap.value=G.specularIntensityMap,$(G.specularIntensityMap,H.specularIntensityMapTransform)}function D(H,G){if(G.matcap)H.matcap.value=G.matcap}function V(H,G){let _=Q.get(G).light;H.referencePosition.value.setFromMatrixPosition(_.matrixWorld),H.nearDistance.value=_.shadow.camera.near,H.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function mE(J,Q,$,K){let Z={},U={},q=[],Y=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function W(_,R){let k=R.program;K.uniformBlockBinding(_,k)}function N(_,R){let k=Z[_.id];if(k===void 0)D(_),k=X(_),Z[_.id]=k,_.addEventListener("dispose",H);let P=R.program;K.updateUBOMapping(_,P);let L=Q.render.frame;if(U[_.id]!==L)E(_),U[_.id]=L}function X(_){let R=F();_.__bindingPointIndex=R;let k=J.createBuffer(),P=_.__size,L=_.usage;return J.bindBuffer(J.UNIFORM_BUFFER,k),J.bufferData(J.UNIFORM_BUFFER,P,L),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,R,k),k}function F(){for(let _=0;_<Y;_++)if(q.indexOf(_)===-1)return q.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(_){let R=Z[_.id],k=_.uniforms,P=_.__cache;J.bindBuffer(J.UNIFORM_BUFFER,R);for(let L=0,I=k.length;L<I;L++){let T=Array.isArray(k[L])?k[L]:[k[L]];for(let M=0,z=T.length;M<z;M++){let w=T[M];if(O(w,L,M,P)===!0){let f=w.__offset,x=Array.isArray(w.value)?w.value:[w.value],d=0;for(let p=0;p<x.length;p++){let u=x[p],a=V(u);if(typeof u==="number"||typeof u==="boolean")w.__data[0]=u,J.bufferSubData(J.UNIFORM_BUFFER,f+d,w.__data);else if(u.isMatrix3)w.__data[0]=u.elements[0],w.__data[1]=u.elements[1],w.__data[2]=u.elements[2],w.__data[3]=0,w.__data[4]=u.elements[3],w.__data[5]=u.elements[4],w.__data[6]=u.elements[5],w.__data[7]=0,w.__data[8]=u.elements[6],w.__data[9]=u.elements[7],w.__data[10]=u.elements[8],w.__data[11]=0;else u.toArray(w.__data,d),d+=a.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,f,w.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function O(_,R,k,P){let L=_.value,I=R+"_"+k;if(P[I]===void 0){if(typeof L==="number"||typeof L==="boolean")P[I]=L;else P[I]=L.clone();return!0}else{let T=P[I];if(typeof L==="number"||typeof L==="boolean"){if(T!==L)return P[I]=L,!0}else if(T.equals(L)===!1)return T.copy(L),!0}return!1}function D(_){let R=_.uniforms,k=0,P=16;for(let I=0,T=R.length;I<T;I++){let M=Array.isArray(R[I])?R[I]:[R[I]];for(let z=0,w=M.length;z<w;z++){let f=M[z],x=Array.isArray(f.value)?f.value:[f.value];for(let d=0,p=x.length;d<p;d++){let u=x[d],a=V(u),c=k%P,J0=c%a.boundary,Y0=c+J0;if(k+=J0,Y0!==0&&P-Y0<a.storage)k+=P-Y0;f.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),f.__offset=k,k+=a.storage}}}let L=k%P;if(L>0)k+=P-L;return _.__size=k,_.__cache={},this}function V(_){let R={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")R.boundary=4,R.storage=4;else if(_.isVector2)R.boundary=8,R.storage=8;else if(_.isVector3||_.isColor)R.boundary=16,R.storage=12;else if(_.isVector4)R.boundary=16,R.storage=16;else if(_.isMatrix3)R.boundary=48,R.storage=48;else if(_.isMatrix4)R.boundary=64,R.storage=64;else if(_.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_);return R}function H(_){let R=_.target;R.removeEventListener("dispose",H);let k=q.indexOf(R.__bindingPointIndex);q.splice(k,1),J.deleteBuffer(Z[R.id]),delete Z[R.id],delete U[R.id]}function G(){for(let _ in Z)J.deleteBuffer(Z[_]);q=[],Z={},U={}}return{bind:W,update:N,dispose:G}}class FZ{constructor(J={}){let{canvas:Q=eU(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:U=!1,antialias:q=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:W=!1,powerPreference:N="default",failIfMajorPerformanceCaveat:X=!1,reverseDepthBuffer:F=!1}=J;this.isWebGLRenderer=!0;let E;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=$.getContextAttributes().alpha}else E=U;let O=new Uint32Array(4),D=new Int32Array(4),V=null,H=null,G=[],_=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=O6,this.toneMapping=S6,this.toneMappingExposure=1;let R=this,k=!1,P=0,L=0,I=null,T=-1,M=null,z=new T8,w=new T8,f=null,x=new X8(0),d=0,p=Q.width,u=Q.height,a=1,c=null,J0=null,Y0=new T8(0,0,p,u),H0=new T8(0,0,p,u),F0=!1,s=new g7,U0=!1,L0=!1;this.transmissionResolutionScale=1;let N0=new C8,Q0=new C8,z0=new A,l0=new T8,m0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},t=!1;function O0(){return I===null?a:1}let S=$;function k0(C,g){return Q.getContext(C,g)}try{let C={alpha:!0,depth:K,stencil:Z,antialias:q,premultipliedAlpha:Y,preserveDrawingBuffer:W,powerPreference:N,failIfMajorPerformanceCaveat:X};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${tZ}`);if(Q.addEventListener("webglcontextlost",Z0,!1),Q.addEventListener("webglcontextrestored",K0,!1),Q.addEventListener("webglcontextcreationerror",T0,!1),S===null){if(S=k0("webgl2",C),S===null)if(k0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let E0,j0,$0,u0,_0,x0,v,B,n,q0,W0,e,i0,P0,A0,t0,D0,C0,Z8,r0,b0,$8,e0,_8;function h(){if(E0=new ZX(S),E0.init(),$8=new fE(S,E0),j0=new tW(S,E0,J,$8),$0=new yE(S,E0),j0.reverseDepthBuffer&&F)$0.buffers.depth.setReversed(!0);u0=new YX(S),_0=new zE,x0=new vE(S,E0,$0,_0,j0,$8,u0),v=new JX(R),B=new KX(R),n=new HY(S),e0=new aW(S,n),q0=new UX(S,n,u0,e0),W0=new WX(S,q0,n,u0),Z8=new NX(S,j0,x0),t0=new eW(_0),e=new ME(R,v,B,E0,j0,e0,t0),i0=new pE(R,_0),P0=new _E,A0=new AE(E0),C0=new oW(R,v,B,$0,W0,E,Y),D0=new SE(R,W0,j0),_8=new mE(S,u0,j0,$0),r0=new rW(S,E0,u0),b0=new qX(S,E0,u0),u0.programs=e.programs,R.capabilities=j0,R.extensions=E0,R.properties=_0,R.renderLists=P0,R.shadowMap=D0,R.state=$0,R.info=u0}h();let G0=new i1(R,S);this.xr=G0,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let C=E0.get("WEBGL_lose_context");if(C)C.loseContext()},this.forceContextRestore=function(){let C=E0.get("WEBGL_lose_context");if(C)C.restoreContext()},this.getPixelRatio=function(){return a},this.setPixelRatio=function(C){if(C===void 0)return;a=C,this.setSize(p,u,!1)},this.getSize=function(C){return C.set(p,u)},this.setSize=function(C,g,i=!0){if(G0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(p=C,u=g,Q.width=Math.floor(C*a),Q.height=Math.floor(g*a),i===!0)Q.style.width=C+"px",Q.style.height=g+"px";this.setViewport(0,0,C,g)},this.getDrawingBufferSize=function(C){return C.set(p*a,u*a).floor()},this.setDrawingBufferSize=function(C,g,i){p=C,u=g,a=i,Q.width=Math.floor(C*i),Q.height=Math.floor(g*i),this.setViewport(0,0,C,g)},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(Y0)},this.setViewport=function(C,g,i,l){if(C.isVector4)Y0.set(C.x,C.y,C.z,C.w);else Y0.set(C,g,i,l);$0.viewport(z.copy(Y0).multiplyScalar(a).round())},this.getScissor=function(C){return C.copy(H0)},this.setScissor=function(C,g,i,l){if(C.isVector4)H0.set(C.x,C.y,C.z,C.w);else H0.set(C,g,i,l);$0.scissor(w.copy(H0).multiplyScalar(a).round())},this.getScissorTest=function(){return F0},this.setScissorTest=function(C){$0.setScissorTest(F0=C)},this.setOpaqueSort=function(C){c=C},this.setTransparentSort=function(C){J0=C},this.getClearColor=function(C){return C.copy(C0.getClearColor())},this.setClearColor=function(){C0.setClearColor.apply(C0,arguments)},this.getClearAlpha=function(){return C0.getClearAlpha()},this.setClearAlpha=function(){C0.setClearAlpha.apply(C0,arguments)},this.clear=function(C=!0,g=!0,i=!0){let l=0;if(C){let m=!1;if(I!==null){let X0=I.texture.format;m=X0===e$||X0===t$||X0===r$}if(m){let X0=I.texture.type,V0=X0===r6||X0===rJ||X0===v7||X0===tJ||X0===o$||X0===a$,S0=C0.getClearColor(),f0=C0.getClearAlpha(),c0=S0.r,o0=S0.g,n0=S0.b;if(V0)O[0]=c0,O[1]=o0,O[2]=n0,O[3]=f0,S.clearBufferuiv(S.COLOR,0,O);else D[0]=c0,D[1]=o0,D[2]=n0,D[3]=f0,S.clearBufferiv(S.COLOR,0,D)}else l|=S.COLOR_BUFFER_BIT}if(g)l|=S.DEPTH_BUFFER_BIT;if(i)l|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);S.clear(l)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",Z0,!1),Q.removeEventListener("webglcontextrestored",K0,!1),Q.removeEventListener("webglcontextcreationerror",T0,!1),C0.dispose(),P0.dispose(),A0.dispose(),_0.dispose(),v.dispose(),B.dispose(),W0.dispose(),e0.dispose(),_8.dispose(),e.dispose(),G0.dispose(),G0.removeEventListener("sessionstart",O9),G0.removeEventListener("sessionend",U6),h8.stop()};function Z0(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function K0(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let C=u0.autoReset,g=D0.enabled,i=D0.autoUpdate,l=D0.needsUpdate,m=D0.type;h(),u0.autoReset=C,D0.enabled=g,D0.autoUpdate=i,D0.needsUpdate=l,D0.type=m}function T0(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function w0(C){let g=C.target;g.removeEventListener("dispose",w0),Q8(g)}function Q8(C){P8(C),_0.remove(C)}function P8(C){let g=_0.get(C).programs;if(g!==void 0){if(g.forEach(function(i){e.releaseProgram(i)}),C.isShaderMaterial)e.releaseShaderCache(C)}}this.renderBufferDirect=function(C,g,i,l,m,X0){if(g===null)g=m0;let V0=m.isMesh&&m.matrixWorld.determinant()<0,S0=d9(C,g,i,l,m);$0.setMaterial(l,V0);let f0=i.index,c0=1;if(l.wireframe===!0){if(f0=q0.getWireframeAttribute(i),f0===void 0)return;c0=2}let o0=i.drawRange,n0=i.attributes.position,s0=o0.start*c0,B0=(o0.start+o0.count)*c0;if(X0!==null)s0=Math.max(s0,X0.start*c0),B0=Math.min(B0,(X0.start+X0.count)*c0);if(f0!==null)s0=Math.max(s0,0),B0=Math.min(B0,f0.count);else if(n0!==void 0&&n0!==null)s0=Math.max(s0,0),B0=Math.min(B0,n0.count);let H8=B0-s0;if(H8<0||H8===1/0)return;e0.setup(m,l,S0,i,f0);let L8,K8=r0;if(f0!==null)L8=n.get(f0),K8=b0,K8.setIndex(L8);if(m.isMesh)if(l.wireframe===!0)$0.setLineWidth(l.wireframeLinewidth*O0()),K8.setMode(S.LINES);else K8.setMode(S.TRIANGLES);else if(m.isLine){let d0=l.linewidth;if(d0===void 0)d0=1;if($0.setLineWidth(d0*O0()),m.isLineSegments)K8.setMode(S.LINES);else if(m.isLineLoop)K8.setMode(S.LINE_LOOP);else K8.setMode(S.LINE_STRIP)}else if(m.isPoints)K8.setMode(S.POINTS);else if(m.isSprite)K8.setMode(S.TRIANGLES);if(m.isBatchedMesh)if(m._multiDrawInstances!==null)K8.renderMultiDrawInstances(m._multiDrawStarts,m._multiDrawCounts,m._multiDrawCount,m._multiDrawInstances);else if(!E0.get("WEBGL_multi_draw")){let{_multiDrawStarts:d0,_multiDrawCounts:V8,_multiDrawCount:E8}=m,u8=f0?n.get(f0).bytesPerElement:1,T9=_0.get(l).currentProgram.getUniforms();for(let S8=0;S8<E8;S8++)T9.setValue(S,"_gl_DrawID",S8),K8.render(d0[S8]/u8,V8[S8])}else K8.renderMultiDraw(m._multiDrawStarts,m._multiDrawCounts,m._multiDrawCount);else if(m.isInstancedMesh)K8.renderInstances(s0,H8,m.count);else if(i.isInstancedBufferGeometry){let d0=i._maxInstanceCount!==void 0?i._maxInstanceCount:1/0,V8=Math.min(i.instanceCount,d0);K8.renderInstances(s0,H8,V8)}else K8.render(s0,H8)};function w8(C,g,i){if(C.transparent===!0&&C.side===$9&&C.forceSinglePass===!1)C.side=A9,C.needsUpdate=!0,x8(C,g,i),C.side=a6,C.needsUpdate=!0,x8(C,g,i),C.side=$9;else x8(C,g,i)}this.compile=function(C,g,i=null){if(i===null)i=C;if(H=A0.get(i),H.init(g),_.push(H),i.traverseVisible(function(m){if(m.isLight&&m.layers.test(g.layers)){if(H.pushLight(m),m.castShadow)H.pushShadow(m)}}),C!==i)C.traverseVisible(function(m){if(m.isLight&&m.layers.test(g.layers)){if(H.pushLight(m),m.castShadow)H.pushShadow(m)}});H.setupLights();let l=new Set;return C.traverse(function(m){if(!(m.isMesh||m.isPoints||m.isLine||m.isSprite))return;let X0=m.material;if(X0)if(Array.isArray(X0))for(let V0=0;V0<X0.length;V0++){let S0=X0[V0];w8(S0,i,m),l.add(S0)}else w8(X0,i,m),l.add(X0)}),_.pop(),H=null,l},this.compileAsync=function(C,g,i=null){let l=this.compile(C,g,i);return new Promise((m)=>{function X0(){if(l.forEach(function(V0){if(_0.get(V0).currentProgram.isReady())l.delete(V0)}),l.size===0){m(C);return}setTimeout(X0,10)}if(E0.get("KHR_parallel_shader_compile")!==null)X0();else setTimeout(X0,10)})};let F8=null;function F9(C){if(F8)F8(C)}function O9(){h8.stop()}function U6(){h8.start()}let h8=new b1;if(h8.setAnimationLoop(F9),typeof self!=="undefined")h8.setContext(self);this.setAnimationLoop=function(C){F8=C,G0.setAnimationLoop(C),C===null?h8.stop():h8.start()},G0.addEventListener("sessionstart",O9),G0.addEventListener("sessionend",U6),this.render=function(C,g){if(g!==void 0&&g.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(C.matrixWorldAutoUpdate===!0)C.updateMatrixWorld();if(g.parent===null&&g.matrixWorldAutoUpdate===!0)g.updateMatrixWorld();if(G0.enabled===!0&&G0.isPresenting===!0){if(G0.cameraAutoUpdate===!0)G0.updateCamera(g);g=G0.getCamera()}if(C.isScene===!0)C.onBeforeRender(R,C,g,I);if(H=A0.get(C,_.length),H.init(g),_.push(H),Q0.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),s.setFromProjectionMatrix(Q0),L0=this.localClippingEnabled,U0=t0.init(this.clippingPlanes,L0),V=P0.get(C,G.length),V.init(),G.push(V),G0.enabled===!0&&G0.isPresenting===!0){let X0=R.xr.getDepthSensingMesh();if(X0!==null)V9(X0,g,-1/0,R.sortObjects)}if(V9(C,g,0,R.sortObjects),V.finish(),R.sortObjects===!0)V.sort(c,J0);if(t=G0.enabled===!1||G0.isPresenting===!1||G0.hasDepthSensing()===!1,t)C0.addToRenderList(V,C);if(this.info.render.frame++,U0===!0)t0.beginShadows();let i=H.state.shadowsArray;if(D0.render(i,C,g),U0===!0)t0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:l,transmissive:m}=V;if(H.setupLights(),g.isArrayCamera){let X0=g.cameras;if(m.length>0)for(let V0=0,S0=X0.length;V0<S0;V0++){let f0=X0[V0];q6(l,m,C,f0)}if(t)C0.render(C);for(let V0=0,S0=X0.length;V0<S0;V0++){let f0=X0[V0];k9(V,C,f0,f0.viewport)}}else{if(m.length>0)q6(l,m,C,g);if(t)C0.render(C);k9(V,C,g)}if(I!==null&&L===0)x0.updateMultisampleRenderTarget(I),x0.updateRenderTargetMipmap(I);if(C.isScene===!0)C.onAfterRender(R,C,g);if(e0.resetDefaultState(),T=-1,M=null,_.pop(),_.length>0){if(H=_[_.length-1],U0===!0)t0.setGlobalState(R.clippingPlanes,H.state.camera)}else H=null;if(G.pop(),G.length>0)V=G[G.length-1];else V=null};function V9(C,g,i,l){if(C.visible===!1)return;if(C.layers.test(g.layers)){if(C.isGroup)i=C.renderOrder;else if(C.isLOD){if(C.autoUpdate===!0)C.update(g)}else if(C.isLight){if(H.pushLight(C),C.castShadow)H.pushShadow(C)}else if(C.isSprite){if(!C.frustumCulled||s.intersectsSprite(C)){if(l)l0.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q0);let V0=W0.update(C),S0=C.material;if(S0.visible)V.push(C,V0,S0,i,l0.z,null)}}else if(C.isMesh||C.isLine||C.isPoints){if(!C.frustumCulled||s.intersectsObject(C)){let V0=W0.update(C),S0=C.material;if(l){if(C.boundingSphere!==void 0){if(C.boundingSphere===null)C.computeBoundingSphere();l0.copy(C.boundingSphere.center)}else{if(V0.boundingSphere===null)V0.computeBoundingSphere();l0.copy(V0.boundingSphere.center)}l0.applyMatrix4(C.matrixWorld).applyMatrix4(Q0)}if(Array.isArray(S0)){let f0=V0.groups;for(let c0=0,o0=f0.length;c0<o0;c0++){let n0=f0[c0],s0=S0[n0.materialIndex];if(s0&&s0.visible)V.push(C,V0,s0,i,l0.z,n0)}}else if(S0.visible)V.push(C,V0,S0,i,l0.z,null)}}}let X0=C.children;for(let V0=0,S0=X0.length;V0<S0;V0++)V9(X0[V0],g,i,l)}function k9(C,g,i,l){let{opaque:m,transmissive:X0,transparent:V0}=C;if(H.setupLightsView(i),U0===!0)t0.setGlobalState(R.clippingPlanes,i);if(l)$0.viewport(z.copy(l));if(m.length>0)q9(m,g,i);if(X0.length>0)q9(X0,g,i);if(V0.length>0)q9(V0,g,i);$0.buffers.depth.setTest(!0),$0.buffers.depth.setMask(!0),$0.buffers.color.setMask(!0),$0.setPolygonOffset(!1)}function q6(C,g,i,l){if((i.isScene===!0?i.overrideMaterial:null)!==null)return;if(H.state.transmissionRenderTarget[l.id]===void 0)H.state.transmissionRenderTarget[l.id]=new y6(1,1,{generateMipmaps:!0,type:E0.has("EXT_color_buffer_half_float")||E0.has("EXT_color_buffer_float")?E6:r6,minFilter:aJ,samples:4,stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:D8.workingColorSpace});let X0=H.state.transmissionRenderTarget[l.id],V0=l.viewport||z;X0.setSize(V0.z*R.transmissionResolutionScale,V0.w*R.transmissionResolutionScale);let S0=R.getRenderTarget();if(R.setRenderTarget(X0),R.getClearColor(x),d=R.getClearAlpha(),d<1)R.setClearColor(16777215,0.5);if(R.clear(),t)C0.render(i);let f0=R.toneMapping;R.toneMapping=S6;let c0=l.viewport;if(l.viewport!==void 0)l.viewport=void 0;if(H.setupLightsView(l),U0===!0)t0.setGlobalState(R.clippingPlanes,l);if(q9(C,i,l),x0.updateMultisampleRenderTarget(X0),x0.updateRenderTargetMipmap(X0),E0.has("WEBGL_multisampled_render_to_texture")===!1){let o0=!1;for(let n0=0,s0=g.length;n0<s0;n0++){let B0=g[n0],H8=B0.object,L8=B0.geometry,K8=B0.material,d0=B0.group;if(K8.side===$9&&H8.layers.test(l.layers)){let V8=K8.side;K8.side=A9,K8.needsUpdate=!0,y0(H8,i,l,L8,K8,d0),K8.side=V8,K8.needsUpdate=!0,o0=!0}}if(o0===!0)x0.updateMultisampleRenderTarget(X0),x0.updateRenderTargetMipmap(X0)}if(R.setRenderTarget(S0),R.setClearColor(x,d),c0!==void 0)l.viewport=c0;R.toneMapping=f0}function q9(C,g,i){let l=g.isScene===!0?g.overrideMaterial:null;for(let m=0,X0=C.length;m<X0;m++){let V0=C[m],S0=V0.object,f0=V0.geometry,c0=l===null?V0.material:l,o0=V0.group;if(S0.layers.test(i.layers))y0(S0,g,i,f0,c0,o0)}}function y0(C,g,i,l,m,X0){if(C.onBeforeRender(R,g,i,l,m,X0),C.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),m.onBeforeRender(R,g,i,l,C,X0),m.transparent===!0&&m.side===$9&&m.forceSinglePass===!1)m.side=A9,m.needsUpdate=!0,R.renderBufferDirect(i,g,l,m,C,X0),m.side=a6,m.needsUpdate=!0,R.renderBufferDirect(i,g,l,m,C,X0),m.side=$9;else R.renderBufferDirect(i,g,l,m,C,X0);C.onAfterRender(R,g,i,l,m,X0)}function x8(C,g,i){if(g.isScene!==!0)g=m0;let l=_0.get(C),m=H.state.lights,X0=H.state.shadowsArray,V0=m.state.version,S0=e.getParameters(C,m.state,X0,g,i),f0=e.getProgramCacheKey(S0),c0=l.programs;if(l.environment=C.isMeshStandardMaterial?g.environment:null,l.fog=g.fog,l.envMap=(C.isMeshStandardMaterial?B:v).get(C.envMap||l.environment),l.envMapRotation=l.environment!==null&&C.envMap===null?g.environmentRotation:C.envMapRotation,c0===void 0)C.addEventListener("dispose",w0),c0=new Map,l.programs=c0;let o0=c0.get(f0);if(o0!==void 0){if(l.currentProgram===o0&&l.lightsStateVersion===V0)return I8(C,S0),o0}else S0.uniforms=e.getUniforms(C),C.onBeforeCompile(S0,R),o0=e.acquireProgram(S0,f0),c0.set(f0,o0),l.uniforms=S0.uniforms;let n0=l.uniforms;if(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)n0.clippingPlanes=t0.uniform;if(I8(C,S0),l.needsLights=v8(C),l.lightsStateVersion=V0,l.needsLights)n0.ambientLightColor.value=m.state.ambient,n0.lightProbe.value=m.state.probe,n0.directionalLights.value=m.state.directional,n0.directionalLightShadows.value=m.state.directionalShadow,n0.spotLights.value=m.state.spot,n0.spotLightShadows.value=m.state.spotShadow,n0.rectAreaLights.value=m.state.rectArea,n0.ltc_1.value=m.state.rectAreaLTC1,n0.ltc_2.value=m.state.rectAreaLTC2,n0.pointLights.value=m.state.point,n0.pointLightShadows.value=m.state.pointShadow,n0.hemisphereLights.value=m.state.hemi,n0.directionalShadowMap.value=m.state.directionalShadowMap,n0.directionalShadowMatrix.value=m.state.directionalShadowMatrix,n0.spotShadowMap.value=m.state.spotShadowMap,n0.spotLightMatrix.value=m.state.spotLightMatrix,n0.spotLightMap.value=m.state.spotLightMap,n0.pointShadowMap.value=m.state.pointShadowMap,n0.pointShadowMatrix.value=m.state.pointShadowMatrix;return l.currentProgram=o0,l.uniformsList=null,o0}function _9(C){if(C.uniformsList===null){let g=C.currentProgram.getUniforms();C.uniformsList=n7.seqWithValue(g.seq,C.uniforms)}return C.uniformsList}function I8(C,g){let i=_0.get(C);i.outputColorSpace=g.outputColorSpace,i.batching=g.batching,i.batchingColor=g.batchingColor,i.instancing=g.instancing,i.instancingColor=g.instancingColor,i.instancingMorph=g.instancingMorph,i.skinning=g.skinning,i.morphTargets=g.morphTargets,i.morphNormals=g.morphNormals,i.morphColors=g.morphColors,i.morphTargetsCount=g.morphTargetsCount,i.numClippingPlanes=g.numClippingPlanes,i.numIntersection=g.numClipIntersection,i.vertexAlphas=g.vertexAlphas,i.vertexTangents=g.vertexTangents,i.toneMapping=g.toneMapping}function d9(C,g,i,l,m){if(g.isScene!==!0)g=m0;x0.resetTextureUnits();let X0=g.fog,V0=l.isMeshStandardMaterial?g.environment:null,S0=I===null?R.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:HJ,f0=(l.isMeshStandardMaterial?B:v).get(l.envMap||V0),c0=l.vertexColors===!0&&!!i.attributes.color&&i.attributes.color.itemSize===4,o0=!!i.attributes.tangent&&(!!l.normalMap||l.anisotropy>0),n0=!!i.morphAttributes.position,s0=!!i.morphAttributes.normal,B0=!!i.morphAttributes.color,H8=S6;if(l.toneMapped){if(I===null||I.isXRRenderTarget===!0)H8=R.toneMapping}let L8=i.morphAttributes.position||i.morphAttributes.normal||i.morphAttributes.color,K8=L8!==void 0?L8.length:0,d0=_0.get(l),V8=H.state.lights;if(U0===!0){if(L0===!0||C!==M){let M0=C===M&&l.id===T;t0.setState(l,C,M0)}}let E8=!1;if(l.version===d0.__version){if(d0.needsLights&&d0.lightsStateVersion!==V8.state.version)E8=!0;else if(d0.outputColorSpace!==S0)E8=!0;else if(m.isBatchedMesh&&d0.batching===!1)E8=!0;else if(!m.isBatchedMesh&&d0.batching===!0)E8=!0;else if(m.isBatchedMesh&&d0.batchingColor===!0&&m.colorTexture===null)E8=!0;else if(m.isBatchedMesh&&d0.batchingColor===!1&&m.colorTexture!==null)E8=!0;else if(m.isInstancedMesh&&d0.instancing===!1)E8=!0;else if(!m.isInstancedMesh&&d0.instancing===!0)E8=!0;else if(m.isSkinnedMesh&&d0.skinning===!1)E8=!0;else if(!m.isSkinnedMesh&&d0.skinning===!0)E8=!0;else if(m.isInstancedMesh&&d0.instancingColor===!0&&m.instanceColor===null)E8=!0;else if(m.isInstancedMesh&&d0.instancingColor===!1&&m.instanceColor!==null)E8=!0;else if(m.isInstancedMesh&&d0.instancingMorph===!0&&m.morphTexture===null)E8=!0;else if(m.isInstancedMesh&&d0.instancingMorph===!1&&m.morphTexture!==null)E8=!0;else if(d0.envMap!==f0)E8=!0;else if(l.fog===!0&&d0.fog!==X0)E8=!0;else if(d0.numClippingPlanes!==void 0&&(d0.numClippingPlanes!==t0.numPlanes||d0.numIntersection!==t0.numIntersection))E8=!0;else if(d0.vertexAlphas!==c0)E8=!0;else if(d0.vertexTangents!==o0)E8=!0;else if(d0.morphTargets!==n0)E8=!0;else if(d0.morphNormals!==s0)E8=!0;else if(d0.morphColors!==B0)E8=!0;else if(d0.toneMapping!==H8)E8=!0;else if(d0.morphTargetsCount!==K8)E8=!0}else E8=!0,d0.__version=l.version;let u8=d0.currentProgram;if(E8===!0)u8=x8(l,g,m);let T9=!1,S8=!1,w9=!1,O8=u8.getUniforms(),i8=d0.uniforms;if($0.useProgram(u8.program))T9=!0,S8=!0,w9=!0;if(l.id!==T)T=l.id,S8=!0;if(T9||M!==C){if($0.buffers.depth.getReversed())N0.copy(C.projectionMatrix),Q1(N0),$1(N0),O8.setValue(S,"projectionMatrix",N0);else O8.setValue(S,"projectionMatrix",C.projectionMatrix);O8.setValue(S,"viewMatrix",C.matrixWorldInverse);let a0=O8.map.cameraPosition;if(a0!==void 0)a0.setValue(S,z0.setFromMatrixPosition(C.matrixWorld));if(j0.logarithmicDepthBuffer)O8.setValue(S,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2));if(l.isMeshPhongMaterial||l.isMeshToonMaterial||l.isMeshLambertMaterial||l.isMeshBasicMaterial||l.isMeshStandardMaterial||l.isShaderMaterial)O8.setValue(S,"isOrthographic",C.isOrthographicCamera===!0);if(M!==C)M=C,S8=!0,w9=!0}if(m.isSkinnedMesh){O8.setOptional(S,m,"bindMatrix"),O8.setOptional(S,m,"bindMatrixInverse");let M0=m.skeleton;if(M0){if(M0.boneTexture===null)M0.computeBoneTexture();O8.setValue(S,"boneTexture",M0.boneTexture,x0)}}if(m.isBatchedMesh){if(O8.setOptional(S,m,"batchingTexture"),O8.setValue(S,"batchingTexture",m._matricesTexture,x0),O8.setOptional(S,m,"batchingIdTexture"),O8.setValue(S,"batchingIdTexture",m._indirectTexture,x0),O8.setOptional(S,m,"batchingColorTexture"),m._colorsTexture!==null)O8.setValue(S,"batchingColorTexture",m._colorsTexture,x0)}let e8=i.morphAttributes;if(e8.position!==void 0||e8.normal!==void 0||e8.color!==void 0)Z8.update(m,i,u8);if(S8||d0.receiveShadow!==m.receiveShadow)d0.receiveShadow=m.receiveShadow,O8.setValue(S,"receiveShadow",m.receiveShadow);if(l.isMeshGouraudMaterial&&l.envMap!==null)i8.envMap.value=f0,i8.flipEnvMap.value=f0.isCubeTexture&&f0.isRenderTargetTexture===!1?-1:1;if(l.isMeshStandardMaterial&&l.envMap===null&&g.environment!==null)i8.envMapIntensity.value=g.environmentIntensity;if(S8){if(O8.setValue(S,"toneMappingExposure",R.toneMappingExposure),d0.needsLights)I0(i8,w9);if(X0&&l.fog===!0)i0.refreshFogUniforms(i8,X0);i0.refreshMaterialUniforms(i8,l,a,u,H.state.transmissionRenderTarget[C.id]),n7.upload(S,_9(d0),i8,x0)}if(l.isShaderMaterial&&l.uniformsNeedUpdate===!0)n7.upload(S,_9(d0),i8,x0),l.uniformsNeedUpdate=!1;if(l.isSpriteMaterial)O8.setValue(S,"center",m.center);if(O8.setValue(S,"modelViewMatrix",m.modelViewMatrix),O8.setValue(S,"normalMatrix",m.normalMatrix),O8.setValue(S,"modelMatrix",m.matrixWorld),l.isShaderMaterial||l.isRawShaderMaterial){let M0=l.uniformsGroups;for(let a0=0,G8=M0.length;a0<G8;a0++){let o8=M0[a0];_8.update(o8,u8),_8.bind(o8,u8)}}return u8}function I0(C,g){C.ambientLightColor.needsUpdate=g,C.lightProbe.needsUpdate=g,C.directionalLights.needsUpdate=g,C.directionalLightShadows.needsUpdate=g,C.pointLights.needsUpdate=g,C.pointLightShadows.needsUpdate=g,C.spotLights.needsUpdate=g,C.spotLightShadows.needsUpdate=g,C.rectAreaLights.needsUpdate=g,C.hemisphereLights.needsUpdate=g}function v8(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,g,i){_0.get(C.texture).__webglTexture=g,_0.get(C.depthTexture).__webglTexture=i;let l=_0.get(C);if(l.__hasExternalTextures=!0,l.__autoAllocateDepthBuffer=i===void 0,!l.__autoAllocateDepthBuffer){if(E0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),l.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(C,g){let i=_0.get(C);i.__webglFramebuffer=g,i.__useDefaultFramebuffer=g===void 0};let s8=S.createFramebuffer();this.setRenderTarget=function(C,g=0,i=0){I=C,P=g,L=i;let l=!0,m=null,X0=!1,V0=!1;if(C){let f0=_0.get(C);if(f0.__useDefaultFramebuffer!==void 0)$0.bindFramebuffer(S.FRAMEBUFFER,null),l=!1;else if(f0.__webglFramebuffer===void 0)x0.setupRenderTarget(C);else if(f0.__hasExternalTextures)x0.rebindTextures(C,_0.get(C.texture).__webglTexture,_0.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let n0=C.depthTexture;if(f0.__boundDepthTexture!==n0){if(n0!==null&&_0.has(n0)&&(C.width!==n0.image.width||C.height!==n0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x0.setupDepthRenderbuffer(C)}}let c0=C.texture;if(c0.isData3DTexture||c0.isDataArrayTexture||c0.isCompressedArrayTexture)V0=!0;let o0=_0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget){if(Array.isArray(o0[g]))m=o0[g][i];else m=o0[g];X0=!0}else if(C.samples>0&&x0.useMultisampledRTT(C)===!1)m=_0.get(C).__webglMultisampledFramebuffer;else if(Array.isArray(o0))m=o0[i];else m=o0;z.copy(C.viewport),w.copy(C.scissor),f=C.scissorTest}else z.copy(Y0).multiplyScalar(a).floor(),w.copy(H0).multiplyScalar(a).floor(),f=F0;if(i!==0)m=s8;if($0.bindFramebuffer(S.FRAMEBUFFER,m)&&l)$0.drawBuffers(C,m);if($0.viewport(z),$0.scissor(w),$0.setScissorTest(f),X0){let f0=_0.get(C.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+g,f0.__webglTexture,i)}else if(V0){let f0=_0.get(C.texture),c0=g;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,f0.__webglTexture,i,c0)}else if(C!==null&&i!==0){let f0=_0.get(C.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,f0.__webglTexture,i)}T=-1},this.readRenderTargetPixels=function(C,g,i,l,m,X0,V0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let S0=_0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&V0!==void 0)S0=S0[V0];if(S0){$0.bindFramebuffer(S.FRAMEBUFFER,S0);try{let f0=C.texture,c0=f0.format,o0=f0.type;if(!j0.textureFormatReadable(c0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j0.textureTypeReadable(o0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(g>=0&&g<=C.width-l&&(i>=0&&i<=C.height-m))S.readPixels(g,i,l,m,$8.convert(c0),$8.convert(o0),X0)}finally{let f0=I!==null?_0.get(I).__webglFramebuffer:null;$0.bindFramebuffer(S.FRAMEBUFFER,f0)}}},this.readRenderTargetPixelsAsync=async function(C,g,i,l,m,X0,V0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let S0=_0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&V0!==void 0)S0=S0[V0];if(S0){let f0=C.texture,c0=f0.format,o0=f0.type;if(!j0.textureFormatReadable(c0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j0.textureTypeReadable(o0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(g>=0&&g<=C.width-l&&(i>=0&&i<=C.height-m)){$0.bindFramebuffer(S.FRAMEBUFFER,S0);let n0=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,n0),S.bufferData(S.PIXEL_PACK_BUFFER,X0.byteLength,S.STREAM_READ),S.readPixels(g,i,l,m,$8.convert(c0),$8.convert(o0),0);let s0=I!==null?_0.get(I).__webglFramebuffer:null;$0.bindFramebuffer(S.FRAMEBUFFER,s0);let B0=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await J1(S,B0,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,n0),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,X0),S.deleteBuffer(n0),S.deleteSync(B0),X0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,g=null,i=0){if(C.isTexture!==!0)DJ("WebGLRenderer: copyFramebufferToTexture function signature has changed."),g=arguments[0]||null,C=arguments[1];let l=Math.pow(2,-i),m=Math.floor(C.image.width*l),X0=Math.floor(C.image.height*l),V0=g!==null?g.x:0,S0=g!==null?g.y:0;x0.setTexture2D(C,0),S.copyTexSubImage2D(S.TEXTURE_2D,i,0,0,V0,S0,m,X0),$0.unbindTexture()};let H9=S.createFramebuffer(),h9=S.createFramebuffer();if(this.copyTextureToTexture=function(C,g,i=null,l=null,m=0,X0=null){if(C.isTexture!==!0)DJ("WebGLRenderer: copyTextureToTexture function signature has changed."),l=arguments[0]||null,C=arguments[1],g=arguments[2],X0=arguments[3]||0,i=null;if(X0===null)if(m!==0)DJ("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),X0=m,m=0;else X0=0;let V0,S0,f0,c0,o0,n0,s0,B0,H8,L8=C.isCompressedTexture?C.mipmaps[X0]:C.image;if(i!==null)V0=i.max.x-i.min.x,S0=i.max.y-i.min.y,f0=i.isBox3?i.max.z-i.min.z:1,c0=i.min.x,o0=i.min.y,n0=i.isBox3?i.min.z:0;else{let e8=Math.pow(2,-m);if(V0=Math.floor(L8.width*e8),S0=Math.floor(L8.height*e8),C.isDataArrayTexture)f0=L8.depth;else if(C.isData3DTexture)f0=Math.floor(L8.depth*e8);else f0=1;c0=0,o0=0,n0=0}if(l!==null)s0=l.x,B0=l.y,H8=l.z;else s0=0,B0=0,H8=0;let K8=$8.convert(g.format),d0=$8.convert(g.type),V8;if(g.isData3DTexture)x0.setTexture3D(g,0),V8=S.TEXTURE_3D;else if(g.isDataArrayTexture||g.isCompressedArrayTexture)x0.setTexture2DArray(g,0),V8=S.TEXTURE_2D_ARRAY;else x0.setTexture2D(g,0),V8=S.TEXTURE_2D;S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,g.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,g.unpackAlignment);let E8=S.getParameter(S.UNPACK_ROW_LENGTH),u8=S.getParameter(S.UNPACK_IMAGE_HEIGHT),T9=S.getParameter(S.UNPACK_SKIP_PIXELS),S8=S.getParameter(S.UNPACK_SKIP_ROWS),w9=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,L8.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,L8.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,c0),S.pixelStorei(S.UNPACK_SKIP_ROWS,o0),S.pixelStorei(S.UNPACK_SKIP_IMAGES,n0);let O8=C.isDataArrayTexture||C.isData3DTexture,i8=g.isDataArrayTexture||g.isData3DTexture;if(C.isDepthTexture){let e8=_0.get(C),M0=_0.get(g),a0=_0.get(e8.__renderTarget),G8=_0.get(M0.__renderTarget);$0.bindFramebuffer(S.READ_FRAMEBUFFER,a0.__webglFramebuffer),$0.bindFramebuffer(S.DRAW_FRAMEBUFFER,G8.__webglFramebuffer);for(let o8=0;o8<f0;o8++){if(O8)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,_0.get(C).__webglTexture,m,n0+o8),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,_0.get(g).__webglTexture,X0,H8+o8);S.blitFramebuffer(c0,o0,V0,S0,s0,B0,V0,S0,S.DEPTH_BUFFER_BIT,S.NEAREST)}$0.bindFramebuffer(S.READ_FRAMEBUFFER,null),$0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(m!==0||C.isRenderTargetTexture||_0.has(C)){let e8=_0.get(C),M0=_0.get(g);$0.bindFramebuffer(S.READ_FRAMEBUFFER,H9),$0.bindFramebuffer(S.DRAW_FRAMEBUFFER,h9);for(let a0=0;a0<f0;a0++){if(O8)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,e8.__webglTexture,m,n0+a0);else S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,e8.__webglTexture,m);if(i8)S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,M0.__webglTexture,X0,H8+a0);else S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,M0.__webglTexture,X0);if(m!==0)S.blitFramebuffer(c0,o0,V0,S0,s0,B0,V0,S0,S.COLOR_BUFFER_BIT,S.NEAREST);else if(i8)S.copyTexSubImage3D(V8,X0,s0,B0,H8+a0,c0,o0,V0,S0);else S.copyTexSubImage2D(V8,X0,s0,B0,c0,o0,V0,S0)}$0.bindFramebuffer(S.READ_FRAMEBUFFER,null),$0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(i8)if(C.isDataTexture||C.isData3DTexture)S.texSubImage3D(V8,X0,s0,B0,H8,V0,S0,f0,K8,d0,L8.data);else if(g.isCompressedArrayTexture)S.compressedTexSubImage3D(V8,X0,s0,B0,H8,V0,S0,f0,K8,L8.data);else S.texSubImage3D(V8,X0,s0,B0,H8,V0,S0,f0,K8,d0,L8);else if(C.isDataTexture)S.texSubImage2D(S.TEXTURE_2D,X0,s0,B0,V0,S0,K8,d0,L8.data);else if(C.isCompressedTexture)S.compressedTexSubImage2D(S.TEXTURE_2D,X0,s0,B0,L8.width,L8.height,K8,L8.data);else S.texSubImage2D(S.TEXTURE_2D,X0,s0,B0,V0,S0,K8,d0,L8);if(S.pixelStorei(S.UNPACK_ROW_LENGTH,E8),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,u8),S.pixelStorei(S.UNPACK_SKIP_PIXELS,T9),S.pixelStorei(S.UNPACK_SKIP_ROWS,S8),S.pixelStorei(S.UNPACK_SKIP_IMAGES,w9),X0===0&&g.generateMipmaps)S.generateMipmap(V8);$0.unbindTexture()},this.copyTextureToTexture3D=function(C,g,i=null,l=null,m=0){if(C.isTexture!==!0)DJ("WebGLRenderer: copyTextureToTexture3D function signature has changed."),i=arguments[0]||null,l=arguments[1]||null,C=arguments[2],g=arguments[3],m=arguments[4]||0;return DJ('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,g,i,l,m)},this.initRenderTarget=function(C){if(_0.get(C).__webglFramebuffer===void 0)x0.setupRenderTarget(C)},this.initTexture=function(C){if(C.isCubeTexture)x0.setTextureCube(C,0);else if(C.isData3DTexture)x0.setTexture3D(C,0);else if(C.isDataArrayTexture||C.isCompressedArrayTexture)x0.setTexture2DArray(C,0);else x0.setTexture2D(C,0);$0.unbindTexture()},this.resetState=function(){P=0,L=0,I=null,$0.reset(),e0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tU}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=D8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=D8._getUnpackColorSpace()}}var o1={type:"change"},HZ={type:"start"},r1={type:"end"},Y$=new b7,a1=new J6,uE=Math.cos(70*j8.DEG2RAD),U9=new A,x9=2*Math.PI,y8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},OZ=0.000001;class GZ extends Q${constructor(J,Q=null){super(J,Q);if(this.state=y8.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:i6.ROTATE,MIDDLE:i6.DOLLY,RIGHT:i6.PAN},this.touches={ONE:o6.ROTATE,TWO:o6.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new m9,this._lastTargetPosition=new A,this._quat=new m9().setFromUnitVectors(J.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new l7,this._sphericalDelta=new l7,this._scale=1,this._panOffset=new A,this._rotateStart=new R0,this._rotateEnd=new R0,this._rotateDelta=new R0,this._panStart=new R0,this._panEnd=new R0,this._panDelta=new R0,this._dollyStart=new R0,this._dollyEnd=new R0,this._dollyDelta=new R0,this._dollyDirection=new A,this._mouse=new R0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=lE.bind(this),this._onPointerDown=dE.bind(this),this._onPointerUp=cE.bind(this),this._onContextMenu=tE.bind(this),this._onMouseWheel=iE.bind(this),this._onKeyDown=oE.bind(this),this._onTouchStart=aE.bind(this),this._onTouchMove=rE.bind(this),this._onMouseDown=nE.bind(this),this._onMouseMove=sE.bind(this),this._interceptControlDown=eE.bind(this),this._interceptControlUp=JF.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(o1),this.update(),this.state=y8.NONE}update(J=null){let Q=this.object.position;if(U9.copy(Q).sub(this.target),U9.applyQuaternion(this._quat),this._spherical.setFromVector3(U9),this.autoRotate&&this.state===y8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,K=this.maxAzimuthAngle;if(isFinite($)&&isFinite(K)){if($<-Math.PI)$+=x9;else if($>Math.PI)$-=x9;if(K<-Math.PI)K+=x9;else if(K>Math.PI)K-=x9;if($<=K)this._spherical.theta=Math.max($,Math.min(K,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+K)/2?Math.max($,this._spherical.theta):Math.min(K,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let Z=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let U=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),Z=U!=this._spherical.radius}if(U9.setFromSpherical(this._spherical),U9.applyQuaternion(this._quatInverse),Q.copy(this.target).add(U9),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let U=null;if(this.object.isPerspectiveCamera){let q=U9.length();U=this._clampDistance(q*this._scale);let Y=q-U;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),Z=!!Y}else if(this.object.isOrthographicCamera){let q=new A(this._mouse.x,this._mouse.y,0);q.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),Z=Y!==this.object.zoom;let W=new A(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(q),this.object.updateMatrixWorld(),U=U9.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(U!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(U).add(this.object.position);else if(Y$.origin.copy(this.object.position),Y$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Y$.direction))<uE)this.object.lookAt(this.target);else a1.setFromNormalAndCoplanarPoint(this.object.up,this.target),Y$.intersectPlane(a1,this.target)}else if(this.object.isOrthographicCamera){let U=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),U!==this.object.zoom)this.object.updateProjectionMatrix(),Z=!0}if(this._scale=1,this._performCursorZoom=!1,Z||this._lastPosition.distanceToSquared(this.object.position)>OZ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>OZ||this._lastTargetPosition.distanceToSquared(this.target)>OZ)return this.dispatchEvent(o1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return x9/60*this.autoRotateSpeed*J;else return x9/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){U9.setFromMatrixColumn(Q,0),U9.multiplyScalar(-J),this._panOffset.add(U9)}_panUp(J,Q){if(this.screenSpacePanning===!0)U9.setFromMatrixColumn(Q,1);else U9.setFromMatrixColumn(Q,0),U9.crossVectors(this.object.up,U9);U9.multiplyScalar(J),this._panOffset.add(U9)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let K=this.object.position;U9.copy(K).sub(this.target);let Z=U9.length();Z*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*Z/$.clientHeight,this.object.matrix),this._panUp(2*Q*Z/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),K=J-$.left,Z=Q-$.top,U=$.width,q=$.height;this._mouse.x=K/U*2-1,this._mouse.y=-(Z/q)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(x9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(x9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(x9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-x9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(x9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-x9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._rotateStart.set($,K)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panStart.set($,K)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,Z=Math.sqrt($*$+K*K);this._dollyStart.set(0,Z)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),K=0.5*(J.pageX+$.x),Z=0.5*(J.pageY+$.y);this._rotateEnd.set(K,Z)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(x9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(x9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panEnd.set($,K)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,Z=Math.sqrt($*$+K*K);this._dollyEnd.set(0,Z),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let U=(J.pageX+Q.x)*0.5,q=(J.pageY+Q.y)*0.5;this._updateZoomParameters(U,q)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new R0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function dE(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function lE(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function cE(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(r1),this.state=y8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function nE(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case i6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=y8.DOLLY;break;case i6.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=y8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=y8.ROTATE}break;case i6.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=y8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=y8.PAN}break;default:this.state=y8.NONE}if(this.state!==y8.NONE)this.dispatchEvent(HZ)}function sE(J){switch(this.state){case y8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case y8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case y8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function iE(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==y8.NONE)return;J.preventDefault(),this.dispatchEvent(HZ),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(r1)}function oE(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function aE(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case o6.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=y8.TOUCH_ROTATE;break;case o6.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=y8.TOUCH_PAN;break;default:this.state=y8.NONE}break;case 2:switch(this.touches.TWO){case o6.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=y8.TOUCH_DOLLY_PAN;break;case o6.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=y8.TOUCH_DOLLY_ROTATE;break;default:this.state=y8.NONE}break;default:this.state=y8.NONE}if(this.state!==y8.NONE)this.dispatchEvent(HZ)}function rE(J){switch(this._trackPointer(J),this.state){case y8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case y8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case y8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case y8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=y8.NONE}}function tE(J){if(this.enabled===!1)return;J.preventDefault()}function eE(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function JF(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class DZ extends zJ{constructor(){super();let J=new r;J.deleteAttribute("uv");let Q=new p0({side:A9}),$=new p0,K=new f6(16777215,900,28,2);K.position.set(0.418,16.199,0.3),this.add(K);let Z=new y(J,Q);Z.position.set(-0.757,13.219,0.717),Z.scale.set(31.713,28.305,28.591),this.add(Z);let U=new y(J,$);U.position.set(-10.906,2.009,1.846),U.rotation.set(0,-0.195,0),U.scale.set(2.328,7.905,4.651),this.add(U);let q=new y(J,$);q.position.set(-5.607,-0.754,-0.758),q.rotation.set(0,0.994,0),q.scale.set(1.97,1.534,3.955),this.add(q);let Y=new y(J,$);Y.position.set(6.167,0.857,7.803),Y.rotation.set(0,0.561,0),Y.scale.set(3.927,6.285,3.687),this.add(Y);let W=new y(J,$);W.position.set(-2.017,0.018,6.124),W.rotation.set(0,0.333,0),W.scale.set(2.002,4.566,2.064),this.add(W);let N=new y(J,$);N.position.set(2.291,-0.756,-2.621),N.rotation.set(0,-0.286,0),N.scale.set(1.546,1.552,1.496),this.add(N);let X=new y(J,$);X.position.set(-2.193,-0.369,-5.547),X.rotation.set(0,0.516,0),X.scale.set(3.875,3.487,2.986),this.add(X);let F=new y(J,W7(50));F.position.set(-16.116,14.37,8.208),F.scale.set(0.1,2.428,2.739),this.add(F);let E=new y(J,W7(50));E.position.set(-16.109,18.021,-8.207),E.scale.set(0.1,2.425,2.751),this.add(E);let O=new y(J,W7(17));O.position.set(14.904,12.198,-1.832),O.scale.set(0.15,4.265,6.331),this.add(O);let D=new y(J,W7(43));D.position.set(-0.462,8.89,14.52),D.scale.set(4.38,5.441,0.088),this.add(D);let V=new y(J,W7(20));V.position.set(3.235,11.486,-12.541),V.scale.set(2.5,2,0.1),this.add(V);let H=new y(J,W7(100));H.position.set(0,20,0),H.scale.set(1,0.1,1),this.add(H)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function W7(J){let Q=new t6;return Q.color.setScalar(J),Q}class VZ extends tQ{constructor(J){super(J);this.type=E6}parse(J){let U=function(I,T){switch(I){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(T||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(T||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(T||""))}},X=function(I,T,M){T=!T?1024:T;let w=I.pos,f=-1,x=0,d="",p=String.fromCharCode.apply(null,new Uint16Array(I.subarray(w,w+128)));while(0>(f=p.indexOf(`
`))&&x<T&&w<I.byteLength)d+=p,x+=p.length,w+=128,p+=String.fromCharCode.apply(null,new Uint16Array(I.subarray(w,w+128)));if(-1<f){if(M!==!1)I.pos+=x+f+1;return d+p.slice(0,f)}return!1},F=function(I){let T=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,z=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,w=/^\s*FORMAT=(\S+)\s*$/,f=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,x={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},d,p;if(I.pos>=I.byteLength||!(d=X(I)))U(1,"no header found");if(!(p=d.match(T)))U(3,"bad initial token");x.valid|=1,x.programtype=p[1],x.string+=d+`
`;while(!0){if(d=X(I),d===!1)break;if(x.string+=d+`
`,d.charAt(0)==="#"){x.comments+=d+`
`;continue}if(p=d.match(M))x.gamma=parseFloat(p[1]);if(p=d.match(z))x.exposure=parseFloat(p[1]);if(p=d.match(w))x.valid|=2,x.format=p[1];if(p=d.match(f))x.valid|=4,x.height=parseInt(p[1],10),x.width=parseInt(p[2],10);if(x.valid&2&&x.valid&4)break}if(!(x.valid&2))U(3,"missing format specifier");if(!(x.valid&4))U(3,"missing image size specifier");return x},E=function(I,T,M){let z=T;if(z<8||z>32767||(I[0]!==2||I[1]!==2||I[2]&128))return new Uint8Array(I);if(z!==(I[2]<<8|I[3]))U(3,"wrong scanline width");let w=new Uint8Array(4*T*M);if(!w.length)U(4,"unable to allocate buffer space");let f=0,x=0,d=4*z,p=new Uint8Array(4),u=new Uint8Array(d),a=M;while(a>0&&x<I.byteLength){if(x+4>I.byteLength)U(1);if(p[0]=I[x++],p[1]=I[x++],p[2]=I[x++],p[3]=I[x++],p[0]!=2||p[1]!=2||(p[2]<<8|p[3])!=z)U(3,"bad rgbe scanline format");let c=0,J0;while(c<d&&x<I.byteLength){J0=I[x++];let H0=J0>128;if(H0)J0-=128;if(J0===0||c+J0>d)U(3,"bad scanline data");if(H0){let F0=I[x++];for(let s=0;s<J0;s++)u[c++]=F0}else u.set(I.subarray(x,x+J0),c),c+=J0,x+=J0}let Y0=z;for(let H0=0;H0<Y0;H0++){let F0=0;w[f]=u[H0+F0],F0+=z,w[f+1]=u[H0+F0],F0+=z,w[f+2]=u[H0+F0],F0+=z,w[f+3]=u[H0+F0],f+=4}a--}return w},O=function(I,T,M,z){let w=I[T+3],f=Math.pow(2,w-128)/255;M[z+0]=I[T+0]*f,M[z+1]=I[T+1]*f,M[z+2]=I[T+2]*f,M[z+3]=1},D=function(I,T,M,z){let w=I[T+3],f=Math.pow(2,w-128)/255;M[z+0]=eJ.toHalfFloat(Math.min(I[T+0]*f,65504)),M[z+1]=eJ.toHalfFloat(Math.min(I[T+1]*f,65504)),M[z+2]=eJ.toHalfFloat(Math.min(I[T+2]*f,65504)),M[z+3]=eJ.toHalfFloat(1)},V=new Uint8Array(J);V.pos=0;let H=F(V),G=H.width,_=H.height,R=E(V.subarray(V.pos),G,_),k,P,L;switch(this.type){case n9:L=R.length/4;let I=new Float32Array(L*4);for(let M=0;M<L;M++)O(R,M*4,I,M*4);k=I,P=n9;break;case E6:L=R.length/4;let T=new Uint16Array(L*4);for(let M=0;M<L;M++)D(R,M*4,T,M*4);k=T,P=E6;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:G,height:_,data:k,header:H.string,gamma:H.gamma,exposure:H.exposure,type:P}}setDataType(J){return this.type=J,this}load(J,Q,$,K){function Z(U,q){switch(U.type){case n9:case E6:U.colorSpace=HJ,U.minFilter=X6,U.magFilter=X6,U.generateMipmaps=!1,U.flipY=!0;break}if(Q)Q(U,q)}return super.load(J,Z,$,K)}}var t1=new A,QF=new m9,e1=new A;class RZ extends m8{constructor(J=document.createElement("div")){super();this.isCSS3DObject=!0,this.element=J,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(Q){if(Q.element instanceof Q.element.ownerDocument.defaultView.Element&&Q.element.parentNode!==null)Q.element.remove()})})}copy(J,Q){return super.copy(J,Q),this.element=J.element.cloneNode(!0),this}}var V6=new C8,$F=new C8;class MZ{constructor(J={}){let Q=this,$,K,Z,U,q={camera:{style:""},objects:new WeakMap},Y=J.element!==void 0?J.element:document.createElement("div");Y.style.overflow="hidden",this.domElement=Y;let W=document.createElement("div");W.style.transformOrigin="0 0",W.style.pointerEvents="none",Y.appendChild(W);let N=document.createElement("div");N.style.transformStyle="preserve-3d",W.appendChild(N),this.getSize=function(){return{width:$,height:K}},this.render=function(V,H){let G=H.projectionMatrix.elements[5]*U;if(H.view&&H.view.enabled)W.style.transform=`translate( ${-H.view.offsetX*($/H.view.width)}px, ${-H.view.offsetY*(K/H.view.height)}px )`,W.style.transform+=`scale( ${H.view.fullWidth/H.view.width}, ${H.view.fullHeight/H.view.height} )`;else W.style.transform="";if(V.matrixWorldAutoUpdate===!0)V.updateMatrixWorld();if(H.parent===null&&H.matrixWorldAutoUpdate===!0)H.updateMatrixWorld();let _,R;if(H.isOrthographicCamera)_=-(H.right+H.left)/2,R=(H.top+H.bottom)/2;let k=H.view&&H.view.enabled?H.view.height/H.view.fullHeight:1,P=H.isOrthographicCamera?`scale( ${k} )scale(`+G+")translate("+X(_)+"px,"+X(R)+"px)"+F(H.matrixWorldInverse):`scale( ${k} )translateZ(`+G+"px)"+F(H.matrixWorldInverse),I=(H.isPerspectiveCamera?"perspective("+G+"px) ":"")+P+"translate("+Z+"px,"+U+"px)";if(q.camera.style!==I)N.style.transform=I,q.camera.style=I;D(V,V,H,P)},this.setSize=function(V,H){$=V,K=H,Z=$/2,U=K/2,Y.style.width=V+"px",Y.style.height=H+"px",W.style.width=V+"px",W.style.height=H+"px",N.style.width=V+"px",N.style.height=H+"px"};function X(V){return Math.abs(V)<0.0000000001?0:V}function F(V){let H=V.elements;return"matrix3d("+X(H[0])+","+X(-H[1])+","+X(H[2])+","+X(H[3])+","+X(H[4])+","+X(-H[5])+","+X(H[6])+","+X(H[7])+","+X(H[8])+","+X(-H[9])+","+X(H[10])+","+X(H[11])+","+X(H[12])+","+X(-H[13])+","+X(H[14])+","+X(H[15])+")"}function E(V){let H=V.elements;return"translate(-50%,-50%)"+("matrix3d("+X(H[0])+","+X(H[1])+","+X(H[2])+","+X(H[3])+","+X(-H[4])+","+X(-H[5])+","+X(-H[6])+","+X(-H[7])+","+X(H[8])+","+X(H[9])+","+X(H[10])+","+X(H[11])+","+X(H[12])+","+X(H[13])+","+X(H[14])+","+X(H[15])+")")}function O(V){if(V.isCSS3DObject)V.element.style.display="none";for(let H=0,G=V.children.length;H<G;H++)O(V.children[H])}function D(V,H,G,_){if(V.visible===!1){O(V);return}if(V.isCSS3DObject){let R=V.layers.test(G.layers)===!0,k=V.element;if(k.style.display=R===!0?"":"none",R===!0){V.onBeforeRender(Q,H,G);let P;if(V.isCSS3DSprite){if(V6.copy(G.matrixWorldInverse),V6.transpose(),V.rotation2D!==0)V6.multiply($F.makeRotationZ(V.rotation2D));V.matrixWorld.decompose(t1,QF,e1),V6.setPosition(t1),V6.scale(e1),V6.elements[3]=0,V6.elements[7]=0,V6.elements[11]=0,V6.elements[15]=1,P=E(V6)}else P=E(V.matrixWorld);let L=q.objects.get(V);if(L===void 0||L.style!==P){k.style.transform=P;let I={style:P};q.objects.set(V,I)}if(k.parentNode!==N)N.appendChild(k);V.onAfterRender(Q,H,G)}}for(let R=0,k=V.children.length;R<k;R++)D(V.children[R],H,G,_)}}}function N$(J,Q){let{halfL:$,halfW:K,wallThick:Z=0.2,audHeight:U,bsHeight:q=U,prosceniumX:Y=-1/0,centerY:W=U*0.5}=Q,N=J.x<Y?q:U,X=J.x>=-$-0.04&&J.x<=$+0.04,F=J.z>=-K-0.04&&J.z<=K+0.04,E=J.y>=-0.25&&J.y<=N+0.04;if(X&&F&&E)return{inside:!0,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,nx:0,nz:0};let O=J.x,D=J.y-W,V=J.z,H=Math.hypot(O,V),G=Math.max(0.001,H),_=O/G,R=V/G,k=Math.atan2(D,G),P=0.375,L=0.46,I=1.18,T=J.x>=-$-Z&&J.x<=$+Z&&J.z>=-K-Z&&J.z<=K+Z&&J.y>N,M=T||J.y>q+0.35&&k>L;if(T||k>I)return{inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!1,nx:_,nz:R};let z=J.x>$+0.04&&_>P,w=J.x<-$-0.04&&_<-P,f=J.z>K+0.04&&R>P,x=J.z<-K-0.04&&R<-P;if(!z&&!w&&!f&&!x){if(J.z>K+0.04)f=!0;else if(J.z<-K-0.04)x=!0;else if(J.x>$+0.04)z=!0;else if(J.x<-$-0.04)w=!0}return{inside:!1,posX:!z,negX:!w,posZ:!f,negZ:!x,roof:!M,nx:_,nz:R}}function Q5(J,Q=!1){let $=J[0].index!==null,K=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),U={},q={},Y=J[0].morphTargetsRelative,W=new t8,N=0;for(let X=0;X<J.length;++X){let F=J[X],E=0;if($!==(F.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let O in F.attributes){if(!K.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+'. All geometries must have compatible attributes; make sure "'+O+'" attribute exists among all geometries, or in none of them.'),null;if(U[O]===void 0)U[O]=[];U[O].push(F.attributes[O]),E++}if(E!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". Make sure all geometries have the same number of attributes."),null;if(Y!==F.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let O in F.morphAttributes){if(!Z.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+".  .morphAttributes must be consistent throughout all geometries."),null;if(q[O]===void 0)q[O]=[];q[O].push(F.morphAttributes[O])}if(Q){let O;if($)O=F.index.count;else if(F.attributes.position!==void 0)O=F.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". The geometry must have either an index or a position attribute"),null;W.addGroup(N,O,X),N+=O}}if($){let X=0,F=[];for(let E=0;E<J.length;++E){let O=J[E].index;for(let D=0;D<O.count;++D)F.push(O.getX(D)+X);X+=J[E].attributes.position.count}W.setIndex(F)}for(let X in U){let F=J5(U[X]);if(!F)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+X+" attribute."),null;W.setAttribute(X,F)}for(let X in q){let F=q[X][0].length;if(F===0)break;W.morphAttributes=W.morphAttributes||{},W.morphAttributes[X]=[];for(let E=0;E<F;++E){let O=[];for(let V=0;V<q[X].length;++V)O.push(q[X][V][E]);let D=J5(O);if(!D)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+X+" morphAttribute."),null;W.morphAttributes[X].push(D)}}return W}function J5(J){let Q,$,K,Z=-1,U=0;for(let N=0;N<J.length;++N){let X=J[N];if(Q===void 0)Q=X.array.constructor;if(Q!==X.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=X.itemSize;if($!==X.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(K===void 0)K=X.normalized;if(K!==X.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(Z===-1)Z=X.gpuType;if(Z!==X.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;U+=X.count*$}let q=new Q(U),Y=new y9(q,$,K),W=0;for(let N=0;N<J.length;++N){let X=J[N];if(X.isInterleavedBufferAttribute){let F=W/$;for(let E=0,O=X.count;E<O;E++)for(let D=0;D<$;D++){let V=X.getComponent(E,D);Y.setComponent(E+F,D,V)}}else q.set(X.array,W);W+=X.count*$}if(Z!==void 0)Y.gpuType=Z;return Y}function b9(J,Q=[]){J.updateMatrixWorld(!0);let $=J.matrixWorld.clone().invert(),K=new Set;for(let X of Q){if(!X)continue;X.traverse((F)=>K.add(F))}let Z=new Map;J.traverse((X)=>{if(!X.isMesh||K.has(X))return;if(Array.isArray(X.material))return;if(X.matrixWorld.determinant()<0)return;let F=`${X.material.uuid}|${X.castShadow?1:0}|${X.receiveShadow?1:0}`,E=Z.get(F);if(!E)E={material:X.material,castShadow:X.castShadow,receiveShadow:X.receiveShadow,meshes:[]},Z.set(F,E);E.meshes.push(X)});let U=new h0;U.name="MergedStaticGeometry",J.add(U);let q=new Set,Y=new C8;for(let X of Z.values()){if(X.meshes.length<2)continue;let F=[],E=!0;for(let V of X.meshes){if(!V.geometry||!V.geometry.attributes?.position){E=!1;break}let H=V.geometry.index?V.geometry.toNonIndexed():V.geometry.clone();if(!H.attributes.normal)H.computeVertexNormals();if(!H.attributes.uv)H.setAttribute("uv",new W8(new Float32Array(H.attributes.position.count*2),2));for(let G of Object.keys(H.attributes))if(G!=="position"&&G!=="normal"&&G!=="uv")H.deleteAttribute(G);H.morphAttributes={},Y.multiplyMatrices($,V.matrixWorld),H.applyMatrix4(Y),F.push(H)}if(!E||F.length<2){for(let V of F)V.dispose();continue}let O=Q5(F,!1);for(let V of F)V.dispose();if(!O)continue;let D=new y(O,X.material);D.castShadow=X.castShadow,D.receiveShadow=X.receiveShadow,U.add(D);for(let V of X.meshes)V.parent?.remove(V),q.add(V.geometry)}let W=new Set;J.traverse((X)=>{if(X.isMesh&&X.geometry)W.add(X.geometry)});for(let X of q)if(!W.has(X))X.dispose();function N(X){if(!X.children||X.children.length===0)return;for(let F=X.children.length-1;F>=0;F--){let E=X.children[F];if(N(E),E.isGroup&&E!==U&&!K.has(E)&&E.children.length===0)X.remove(E)}}N(J),J.updateMatrixWorld(!0),J.traverse((X)=>{if(X.isMesh||X.isGroup)X.matrixAutoUpdate=!1})}var KF=["map","bumpMap","roughnessMap","normalMap","emissiveMap","alphaMap"];function W$(J){if(!J)return;let Q=new Set,$=new Set,K=new Set;J.traverse((Z)=>{if(Z.geometry)Q.add(Z.geometry);if(Z.material){let U=Array.isArray(Z.material)?Z.material:[Z.material];for(let q of U){if(!q)continue;$.add(q);for(let Y of KF)if(q[Y]&&typeof q[Y].dispose==="function")K.add(q[Y])}}if(Z.isLight&&Z.shadow&&Z.shadow.map)Z.shadow.map.dispose(),Z.shadow.map=null}),J.parent?.remove(J);for(let Z of K)Z.dispose();for(let Z of $)Z.dispose();for(let Z of Q)Z.dispose()}function Z6(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function p8(J,Q=1,$=1,K=!0){let Z=new p7(J);if(Z.wrapS=j7,Z.wrapT=j7,Z.repeat.set(Q,$),Z.anisotropy=8,K)Z.colorSpace=O6;return Z.needsUpdate=!0,Z}function $5(){let $=document.createElement("canvas");$.width=1024,$.height=512;let K=$.getContext("2d"),Z=document.createElement("canvas");Z.width=1024,Z.height=512;let U=Z.getContext("2d"),q=Z6(4021),Y=K.createLinearGradient(0,0,1024,512);Y.addColorStop(0,"#9c5227"),Y.addColorStop(0.28,"#be6b35"),Y.addColorStop(0.55,"#8e451e"),Y.addColorStop(0.82,"#c57239"),Y.addColorStop(1,"#984d23"),K.fillStyle=Y,K.fillRect(0,0,1024,512),U.fillStyle="#4c4c4c",U.fillRect(0,0,1024,512);for(let W=0;W<4;W++){let N=W*512/4,X=128,F=(q()-0.5)*26;K.fillStyle=F>0?`rgba(255,180,105,${F/255})`:`rgba(38,14,4,${-F/255})`,K.fillRect(0,N,1024,128)}for(let W=0;W<512;W+=2){let N=0.005+q()*0.004,X=2+q()*6,F=q()*Math.PI*2,E=q()>0.42,O=0.05+q()*0.16;K.strokeStyle=E?`rgba(42, 16, 6, ${O})`:`rgba(240, 158, 86, ${O*0.85})`,K.lineWidth=1+q()*2.2,K.beginPath();for(let D=0;D<=1024;D+=24){let V=W+Math.sin(D*N+F)*X;if(D===0)K.moveTo(D,V);else K.lineTo(D,V)}K.stroke(),U.strokeStyle=E?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",U.lineWidth=1.5,U.beginPath();for(let D=0;D<=1024;D+=32){let V=W+Math.sin(D*N+F)*X;if(D===0)U.moveTo(D,V);else U.lineTo(D,V)}U.stroke()}for(let W=0;W<7;W++){let N=80+q()*864,X=40+q()*432,F=18+q()*34,E=7+q()*13,O=K.createRadialGradient(N,X,1,N,X,F);O.addColorStop(0,"rgba(34, 12, 4, 0.72)"),O.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),O.addColorStop(1,"rgba(66, 26, 9, 0)"),K.save(),K.translate(N,X),K.scale(1,E/F),K.fillStyle=O,K.beginPath(),K.arc(0,0,F,0,Math.PI*2),K.fill(),K.restore()}return{map:p8($,1,1,!0),roughnessMap:p8(Z,1,1,!1)}}function X$(){let $=document.createElement("canvas");$.width=512,$.height=512;let K=$.getContext("2d"),Z=Z6(8842),U=K.createLinearGradient(0,0,512,512);U.addColorStop(0,"#c8b6a2"),U.addColorStop(0.5,"#d5c4b0"),U.addColorStop(1,"#bda893"),K.fillStyle=U,K.fillRect(0,0,512,512);for(let W=0;W<240;W++){let N=Z()*512,X=0.04+Z()*0.1;K.strokeStyle=Z()>0.45?`rgba(115, 92, 70, ${X})`:`rgba(248, 238, 224, ${X})`,K.lineWidth=0.8+Z()*2.5,K.beginPath(),K.moveTo(0,N),K.bezierCurveTo(168.96,N+(Z()-0.5)*14,337.92,N+(Z()-0.5)*14,512,N+(Z()-0.5)*6),K.stroke()}let q=K.getImageData(0,0,512,512),Y=q.data;for(let W=0;W<2800;W++){let N=Math.floor(Z()*511),X=Math.floor(Z()*511),F=Z()>0.5,E=F?255:95,O=F?248:78,D=F?238:62,V=F?0.05:0.06,H=1-V;for(let G=0;G<2;G++)for(let _=0;_<2;_++){let R=((X+G)*512+(N+_))*4;Y[R]=Y[R]*H+E*V,Y[R+1]=Y[R+1]*H+O*V,Y[R+2]=Y[R+2]*H+D*V}}return K.putImageData(q,0,0),{map:p8($,2,2,!0)}}function K5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let Z=K.getContext("2d"),U=Z6(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let X=0;X<60;X++){let F=U()*512,E=U()*512,O=36+U()*90,D=$.createRadialGradient(F,E,2,F,E,O),V=U()>0.45;D.addColorStop(0,V?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),D.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=D,$.beginPath(),$.arc(F,E,O,0,Math.PI*2),$.fill()}Z.fillStyle="#808080",Z.fillRect(0,0,512,512);let q=$.getImageData(0,0,512,512),Y=Z.getImageData(0,0,512,512),W=q.data,N=Y.data;for(let X=0;X<24000;X++){let F=Math.floor(U()*511),E=Math.floor(U()*511),O=U(),D=O>0.52,V=D?116:16,H=D?148:28,G=D?126:20,_=D?0.12:0.16,R=1-_,k=Math.floor(95+O*75);for(let P=0;P<2;P++)for(let L=0;L<2;L++){let I=((E+P)*512+(F+L))*4;W[I]=W[I]*R+V*_,W[I+1]=W[I+1]*R+H*_,W[I+2]=W[I+2]*R+G*_,N[I]=k,N[I+1]=k,N[I+2]=k}}return $.putImageData(q,0,0),Z.putImageData(Y,0,0),{map:p8(Q,4,3,!0),bumpMap:p8(K,6,4,!1)}}function Z5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=Z6(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let q=0;q<90;q++){let Y=K()*512,W=K()*512,N=45+K()*120,X=K(),F=X<0.42?"rgba(38, 46, 36, 0.19)":X<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let E of[-512,0,512])for(let O of[-512,0,512]){let D=Y+E,V=W+O;if(D+N<0||D-N>512||V+N<0||V-N>512)continue;let H=$.createRadialGradient(D,V,4,D,V,N);H.addColorStop(0,F),H.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=H,$.beginPath(),$.arc(D,V,N,0,Math.PI*2),$.fill()}}let Z=$.getImageData(0,0,512,512),U=Z.data;for(let q=0;q<14000;q++){let Y=Math.floor(K()*511),W=Math.floor(K()*511),N=K()>0.5,X=N?255:0,F=N?255:0,E=N?245:0,O=N?0.022:0.05,D=1-O;for(let V=0;V<2;V++)for(let H=0;H<2;H++){let G=((W+V)*512+(Y+H))*4;U[G]=U[G]*D+X*O,U[G+1]=U[G+1]*D+F*O,U[G+2]=U[G+2]*D+E*O}}return $.putImageData(Z,0,0),p8(Q,1,1,!0)}function U5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let K=8;for(let Z=0;Z<256;Z+=K){let U=Z/K%2===0?0:K/2;for(let q=0;q<256;q+=K)$.fillStyle="#070809",$.beginPath(),$.arc(q+U,Z,2.3,0,Math.PI*2),$.fill()}return p8(Q,3,2,!0)}function q5(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),K=Z6(9921),Z=$.createRadialGradient(512,512,40,512,512,512);Z.addColorStop(0,"#222526"),Z.addColorStop(0.45,"#151718"),Z.addColorStop(0.85,"#0d0e10"),Z.addColorStop(1,"#090a0b"),$.fillStyle=Z,$.fillRect(0,0,1024,1024);for(let U=0;U<90;U++){let q=K()*1024,Y=K()*1024,W=40+K()*140,N=$.createRadialGradient(q,Y,2,q,Y,W);N.addColorStop(0,K()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),N.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=N,$.beginPath(),$.arc(q,Y,W,0,Math.PI*2),$.fill()}return p8(Q,1,1,!0)}function Y5(){let $=document.createElement("canvas");$.width=512,$.height=256;let K=$.getContext("2d");K.fillStyle="#141618",K.fillRect(0,0,512,256),K.strokeStyle="rgba(255,255,255,0.03)",K.lineWidth=1;for(let Z=0;Z<512;Z+=8)K.beginPath(),K.moveTo(Z,0),K.lineTo(Z,256),K.stroke();for(let Z=0;Z<256;Z+=8)K.beginPath(),K.moveTo(0,Z),K.lineTo(512,Z),K.stroke();return K.fillStyle="rgba(210, 214, 218, 0.55)",K.font="bold 20px sans-serif",K.textAlign="center",K.fillText("STUDIO PRO",256,222),K.fillStyle="rgba(180, 184, 188, 0.35)",K.font="11px sans-serif",K.fillText("SOFTBOX 90×60",256,238),p8($,1,1,!0)}function N5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=128,Z=128;$.fillStyle="#111315",$.fillRect(0,0,256,256);let U=$.createRadialGradient(K,Z,104.96,K,Z,125.44);U.addColorStop(0,"#181a1d"),U.addColorStop(0.7,"#262a2e"),U.addColorStop(1,"#0c0d0e"),$.fillStyle=U,$.beginPath(),$.arc(K,Z,125.44,0,Math.PI*2),$.fill(),$.fillStyle="#121417",$.beginPath(),$.arc(K,Z,112.64,0,Math.PI*2),$.fill();let q=[{x:K,y:Z,tint:"rgba(255, 253, 247, 0.96)"}],Y=["rgba(255, 252, 244, 0.95)","rgba(248, 250, 255, 0.95)","rgba(255, 253, 247, 0.96)"];for(let W=0;W<6;W++){let N=W*Math.PI*2/6;q.push({x:K+Math.cos(N)*44,y:Z+Math.sin(N)*44,tint:Y[W%Y.length]})}for(let W=0;W<11;W++){let N=W*Math.PI*2/11+0.14;q.push({x:K+Math.cos(N)*84,y:Z+Math.sin(N)*84,tint:W%3===0?"rgba(255, 252, 244, 0.95)":"rgba(248, 250, 255, 0.95)"})}for(let W of q){$.fillStyle="#9aa0a6",$.beginPath(),$.arc(W.x,W.y,17,0,Math.PI*2),$.fill(),$.fillStyle="#242629",$.beginPath(),$.arc(W.x,W.y,15,0,Math.PI*2),$.fill();let N=$.createRadialGradient(W.x,W.y,1.5,W.x,W.y,14.5);N.addColorStop(0,"#ffffff"),N.addColorStop(0.32,W.tint),N.addColorStop(0.72,"rgba(148, 150, 154, 0.85)"),N.addColorStop(1,"#242629"),$.fillStyle=N,$.beginPath(),$.arc(W.x,W.y,14.2,0,Math.PI*2),$.fill(),$.strokeStyle="rgba(255, 255, 255, 0.52)",$.lineWidth=1,$.beginPath(),$.arc(W.x,W.y,8.5,0,Math.PI*2),$.stroke()}$.fillStyle="#4f5458";for(let W=0;W<4;W++){let N=Math.PI/4+W*Math.PI/2;$.beginPath(),$.arc(K+Math.cos(N)*104,Z+Math.sin(N)*104,3,0,Math.PI*2),$.fill()}return p8(Q,1,1,!0)}function W5(){let $=document.createElement("canvas");$.width=128,$.height=64;let K=$.getContext("2d");K.fillStyle="#f2f4f7",K.fillRect(0,0,128,64);let Z=28,U=32;K.fillStyle="#2563c9";for(let q=0;q<8;q++){let Y=q*Math.PI/4;K.save(),K.translate(Z+Math.cos(Y)*11,U+Math.sin(Y)*11),K.rotate(Y),K.fillRect(-3,-2.5,6,5),K.restore()}return K.beginPath(),K.arc(Z,U,10,0,Math.PI*2),K.fill(),K.fillStyle="#f2f4f7",K.beginPath(),K.arc(Z,U,5,0,Math.PI*2),K.fill(),K.fillStyle="#181a1d",K.font="bold 15px sans-serif",K.textBaseline="middle",K.fillText("Free",48,22),K.font="bold 18px sans-serif",K.fillText("COLOR",48,42),p8($,1,1,!0)}function X5(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),Z=K.createLinearGradient(0,0,0,576);Z.addColorStop(0,"#0a1526"),Z.addColorStop(0.55,"#132844"),Z.addColorStop(0.84,"#1f3b5c"),Z.addColorStop(1,"#2b323b"),K.fillStyle=Z,K.fillRect(0,0,1024,576);let U=K.createRadialGradient(512,357.12,24,512,357.12,471.04);U.addColorStop(0,"rgba(130, 178, 224, 0.34)"),U.addColorStop(0.55,"rgba(72, 122, 176, 0.16)"),U.addColorStop(1,"rgba(10, 21, 38, 0)"),K.fillStyle=U,K.fillRect(0,0,1024,576);let q=K.createRadialGradient(512,552.96,12,512,552.96,389.12);q.addColorStop(0,"rgba(232, 168, 108, 0.32)"),q.addColorStop(0.5,"rgba(200, 130, 76, 0.1)"),q.addColorStop(1,"rgba(200, 130, 76, 0)"),K.fillStyle=q,K.fillRect(0,0,1024,576),K.fillStyle="rgba(0, 0, 0, 0.14)";for(let F=0;F<576;F+=6)K.fillRect(0,F,1024,1.5);K.fillStyle="rgba(0, 0, 0, 0.08)";for(let F=0;F<1024;F+=6)K.fillRect(F,0,1,576);let Y=8,W=5;K.strokeStyle="rgba(6, 10, 16, 0.42)",K.lineWidth=2;for(let F=1;F<Y;F++){let E=Math.round(F*1024/Y);K.beginPath(),K.moveTo(E,0),K.lineTo(E,576),K.stroke()}for(let F=1;F<W;F++){let E=Math.round(F*576/W);K.beginPath(),K.moveTo(0,E),K.lineTo(1024,E),K.stroke()}let N=K.createRadialGradient(512,288,184.32,512,288,634.88);N.addColorStop(0,"rgba(0, 0, 0, 0)"),N.addColorStop(1,"rgba(4, 8, 14, 0.45)"),K.fillStyle=N,K.fillRect(0,0,1024,576);let X=p8($,1,1,!0);return X.wrapS=FJ,X.wrapT=FJ,X}function E5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let Z=K.getContext("2d"),U=Z6(91427);$.fillStyle="#8b867e",$.fillRect(0,0,512,512),Z.fillStyle="#808080",Z.fillRect(0,0,512,512);for(let X=0;X<64;X++){let F=U()*512,E=U()*512,O=36+U()*96,D=U(),V=D<0.36?"rgba(156, 150, 141, 0.14)":D<0.72?"rgba(120, 115, 107, 0.14)":"rgba(163, 157, 147, 0.12)";for(let H of[-512,0,512])for(let G of[-512,0,512]){let _=F+H,R=E+G;if(_+O<0||_-O>512||R+O<0||R-O>512)continue;let k=$.createRadialGradient(_,R,4,_,R,O);k.addColorStop(0,V),k.addColorStop(1,"rgba(139, 134, 126, 0)"),$.fillStyle=k,$.beginPath(),$.arc(_,R,O,0,Math.PI*2),$.fill()}}let q=$.getImageData(0,0,512,512),Y=Z.getImageData(0,0,512,512),W=q.data,N=Y.data;for(let X=0;X<512;X++){let F=X%4===0?-5:X%2===0?3:0;for(let E=0;E<512;E++){let O=(X*512+E)*4,D=E%3===0?-4:2,H=(U()-0.5)*18+F+D;W[O]=Math.max(85,Math.min(182,W[O]+H)),W[O+1]=Math.max(82,Math.min(176,W[O+1]+H*0.98)),W[O+2]=Math.max(76,Math.min(168,W[O+2]+H*0.94));let G=Math.max(60,Math.min(200,Math.round(128+H*2.2)));N[O]=G,N[O+1]=G,N[O+2]=G}}return $.putImageData(q,0,0),Z.putImageData(Y,0,0),{map:p8(Q,5,4,!0),bumpMap:p8(K,8,6,!1)}}function F5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let Z=K.getContext("2d"),U=Z6(73519);$.fillStyle="#67452a",$.fillRect(0,0,512,512),Z.fillStyle="#888888",Z.fillRect(0,0,512,512);let q=12,Y=512/q;for(let W=0;W<q;W++){let N=W*Y,X=(U()-0.5)*34,F=Math.max(82,Math.min(128,Math.round(103+X))),E=Math.max(52,Math.min(90,Math.round(69+X*0.72))),O=Math.max(28,Math.min(60,Math.round(42+X*0.52)));$.fillStyle=`rgb(${F},${E},${O})`,$.fillRect(N,0,Y-1.2,512);let D=Math.round(126+(U()-0.5)*20);Z.fillStyle=`rgb(${D},${D},${D})`,Z.fillRect(N,0,Y-1.2,512);for(let H=0;H<16;H++){let G=N+2+U()*(Y-5),_=U()>0.42,R=_?0.12+U()*0.16:0.08+U()*0.12;$.strokeStyle=_?`rgba(34, 19, 10, ${R})`:`rgba(164, 118, 72, ${R})`,$.lineWidth=0.7+U()*1.6;let k=(U()-0.5)*7,P=(U()-0.5)*7,L=G+(U()-0.5)*3;$.beginPath(),$.moveTo(G,0),$.bezierCurveTo(G+k,174.08,G+P,348.16,L,512),$.stroke(),Z.strokeStyle=_?"rgba(92, 92, 92, 0.38)":"rgba(154, 154, 154, 0.25)",Z.lineWidth=0.8+U()*1.1,Z.beginPath(),Z.moveTo(G,0),Z.bezierCurveTo(G+k,174.08,G+P,348.16,L,512),Z.stroke()}let V=Math.floor((W*0.37+U()*0.25)%1*512);$.fillStyle="rgba(24, 14, 8, 0.62)",$.fillRect(N,V,Y,1.3),Z.fillStyle="#383838",Z.fillRect(N,V,Y,1.5),$.fillStyle="rgba(24, 14, 8, 0.65)",$.fillRect(N+Y-1.2,0,1.2,512),Z.fillStyle="#303030",Z.fillRect(N+Y-1.2,0,1.4,512)}return{map:p8(Q,3,3,!0),bumpMap:p8(K,3,3,!1)}}function O5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=Z6(82163);$.fillStyle="#54361f",$.fillRect(0,0,512,512);let Z=8,U=512/Z;for(let q=0;q<Z;q++){let Y=q*U,W=(K()-0.5)*20,N=Math.max(66,Math.min(104,Math.round(84+W))),X=Math.max(42,Math.min(72,Math.round(54+W*0.72))),F=Math.max(22,Math.min(44,Math.round(31+W*0.5)));$.fillStyle=`rgb(${N},${X},${F})`,$.fillRect(Y,0,U,512);for(let E=0;E<18;E++){let O=Y+K()*U,D=K()>0.44,V=0.08+K()*0.14;$.strokeStyle=D?`rgba(26, 15, 8, ${V})`:`rgba(138, 96, 58, ${V*0.85})`,$.lineWidth=0.8+K()*1.6,$.beginPath(),$.moveTo(O,0),$.bezierCurveTo(O+(K()-0.5)*6,168.96,O+(K()-0.5)*6,343.04,O+(K()-0.5)*3,512),$.stroke()}$.fillStyle="rgba(22, 12, 6, 0.25)",$.fillRect(Y+U-1,0,1,512)}return p8(Q,2,1,!0)}function H5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=Z6(92319);$.fillStyle="#2d3138",$.fillRect(0,0,256,256);for(let Z=0;Z<256;Z+=2){let U=(K()-0.5)*6,q=Z%4===0?5:-4,Y=Math.round(45+q+U),W=Math.round(49+q+U),N=Math.round(56+q+U);$.fillStyle=`rgb(${Y},${W},${N})`,$.fillRect(0,Z,256,1.5)}for(let Z=0;Z<256;Z+=6){let U=0.04+K()*0.05;$.fillStyle=K()>0.5?`rgba(255,255,255,${U})`:`rgba(0,0,0,${U*1.3})`,$.fillRect(Z,0,1,256)}return p8(Q,2,4,!0)}function G5(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),Z=K.createRadialGradient(512,288,40,512,288,634.88);Z.addColorStop(0,"#181e28"),Z.addColorStop(1,"#0f1319"),K.fillStyle=Z,K.fillRect(0,0,1024,576);let U=8,q=5;K.strokeStyle="rgba(255, 255, 255, 0.055)",K.lineWidth=1.5;for(let Y=1;Y<U;Y++){let W=Y*1024/U;K.beginPath(),K.moveTo(W,0),K.lineTo(W,576),K.stroke()}for(let Y=1;Y<q;Y++){let W=Y*576/q;K.beginPath(),K.moveTo(0,W),K.lineTo(1024,W),K.stroke()}return K.strokeStyle="rgba(214, 152, 92, 0.55)",K.lineWidth=2.5,K.strokeRect(470,212,84,52),K.fillStyle="rgba(232, 186, 138, 0.85)",K.beginPath(),K.moveTo(502,227),K.lineTo(527,238),K.lineTo(502,249),K.closePath(),K.fill(),K.fillStyle="rgba(235, 232, 226, 0.88)",K.font='600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.textAlign="center",K.textBaseline="middle",K.fillText("LED 16:9 · Вставьте ссылку YouTube",512,306),K.fillStyle="rgba(167, 161, 150, 0.65)",K.font='400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.fillText("Управление в панели справа",512,342),p8($,1,1,!0)}function D5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let Z=K.getContext("2d"),U=Z6(91207);$.fillStyle="#4b5c34",$.fillRect(0,0,512,512),Z.fillStyle="#808080",Z.fillRect(0,0,512,512);let q=[[62,77,44,0.24],[90,103,60,0.22],[72,86,48,0.2],[82,78,52,0.14]];for(let F=0;F<85;F++){let E=U()*512,O=U()*512,D=28+U()*88,[V,H,G,_]=q[Math.floor(U()*q.length)];for(let R of[-512,0,512])for(let k of[-512,0,512]){let P=E+R,L=O+k;if(P<-D||P>512+D||L<-D||L>512+D)continue;let I=$.createRadialGradient(P,L,4,P,L,D);I.addColorStop(0,`rgba(${V},${H},${G},${_})`),I.addColorStop(1,`rgba(${V},${H},${G},0)`),$.fillStyle=I,$.beginPath(),$.arc(P,L,D,0,Math.PI*2),$.fill()}}let Y=$.getImageData(0,0,512,512),W=Z.getImageData(0,0,512,512),N=Y.data,X=W.data;for(let F=0;F<24000;F++){let E=Math.floor(U()*511),O=Math.floor(U()*511),D=U()>0.48,V=D?116:44,H=D?132:52,G=D?74:28,_=0.08+U()*0.12,R=1-_,k=Math.floor(D?140+U()*85:55+U()*65),P=(O*512+E)*4;N[P]=N[P]*R+V*_,N[P+1]=N[P+1]*R+H*_,N[P+2]=N[P+2]*R+G*_,X[P]=k,X[P+1]=k,X[P+2]=k;let L=P+4;N[L]=N[L]*R+V*_*0.6,N[L+1]=N[L+1]*R+H*_*0.6,N[L+2]=N[L+2]*R+G*_*0.6}return $.putImageData(Y,0,0),Z.putImageData(W,0,0),{map:p8(Q,26,26,!0),bumpMap:p8(K,26,26,!1)}}function V5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let Z=K.getContext("2d"),U=Z6(73411);$.fillStyle="#a8a49b",$.fillRect(0,0,512,512),Z.fillStyle="#929292",Z.fillRect(0,0,512,512);let q=4,Y=4,W=512/q,N=512/Y,X=3;for(let V=0;V<Y;V++){let H=V%2===1?W*0.5:0;for(let G=-1;G<=q;G++){let _=G*W+H,R=V*N,k=(U()-0.5)*18,P=Math.round(168+k),L=Math.round(164+k*0.96),I=Math.round(155+k*0.92);$.fillStyle=`rgb(${P},${L},${I})`,$.fillRect(_+X*0.5,R+X*0.5,W-X,N-X);let T=Math.round(146+(U()-0.5)*18);Z.fillStyle=`rgb(${T},${T},${T})`,Z.fillRect(_+X*0.5,R+X*0.5,W-X,N-X)}}$.fillStyle="rgba(72, 68, 62, 0.52)",Z.fillStyle="#2e2e2e";for(let V=0;V<Y;V++){let H=V*N;$.fillRect(0,H-1,512,2.5),Z.fillRect(0,H-1,512,3);let G=V%2===1?W*0.5:0;for(let _=0;_<=q;_++){let R=(_*W+G)%512;$.fillRect(R-1,H,2.5,N),Z.fillRect(R-1,H,3,N)}}let F=$.getImageData(0,0,512,512),E=Z.getImageData(0,0,512,512),O=F.data,D=E.data;for(let V=0;V<16000;V++){let H=Math.floor(U()*511),G=Math.floor(U()*511),_=U()>0.5,R=_?212:98,k=0.06,P=0.94,L=(G*512+H)*4;O[L]=O[L]*0.94+R*0.06,O[L+1]=O[L+1]*0.94+R*0.06,O[L+2]=O[L+2]*0.94+(R-4)*0.06,D[L]=_?168:112,D[L+1]=D[L],D[L+2]=D[L]}return $.putImageData(F,0,0),Z.putImageData(E,0,0),{map:p8(Q,7,5,!0),bumpMap:p8(K,7,5,!1)}}function R5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=$.createImageData(256,256),Z=K.data,U=128;for(let Y=0;Y<256;Y++)for(let W=0;W<256;W++){let N=(W+0.5-U)/U,X=(Y+0.5-U)/U,F=Math.hypot(N,X),E=1;if(F>=0.98)E=0;else if(F>0.48){let V=(F-0.48)/0.5;E=0.5*(1+Math.cos(Math.PI*V))}let O=Math.round(E*255),D=(Y*256+W)*4;Z[D]=O,Z[D+1]=O,Z[D+2]=O,Z[D+3]=255}$.putImageData(K,0,0);let q=new p7(Q);return q.wrapS=FJ,q.wrapT=FJ,q.needsUpdate=!0,q}var z8={length:10.8,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function ZF(J){let Q=new h0;Q.name="WorshipHallDiorama",J.add(Q);let $=$5(),K=X$(),Z=K5(),U=Z5(),q=U5(),Y=q5(),W=Y5(),N={birch:new p0({map:K.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new p0({map:K.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new p0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new p0({map:U,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new p0({map:U,color:13159878,roughness:0.95,metalness:0.02}),carpet:new p0({map:Z.map,bumpMap:Z.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new p0({map:Z.map,bumpMap:Z.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new p0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new p0({color:855822,roughness:0.96,metalness:0}),pewWood:new p0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new p0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new p0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new p0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new p0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new p0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new p0({map:q,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new p0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new p0({map:q,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new p0({map:W,color:16777215,roughness:0.82,metalness:0.05,side:$9}),softboxPlain:new p0({color:1316376,roughness:0.84,metalness:0.05,side:$9}),softboxDiffuser:new p0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:$9}),ledTube:new p0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new p0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new p0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new p0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new p0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new p0({map:Y,color:16777215,roughness:0.9,metalness:0.04})},X=new y(new v6(46,64),N.studioFloor);X.rotation.x=-Math.PI/2,X.position.y=-(z8.plinthHeight+0.08),X.receiveShadow=!0,Q.add(X);let{wallNegX:F,wallPosX:E,wallNegZ:O,wallPosZ:D,roofGroup:V}=UF(Q,N);qF(Q,N),YF(Q,N);let H=NF(F,N,V),G=XF(V,N);EF(O,N,G),FF(V,N);let _=OF(V,N);GF(Q,N),b9(F,[]),b9(E,[]),b9(O,[]),b9(D,[]),b9(V,[]),b9(Q,[F,E,O,D,V]);let R=DF(J,Q,G,_,H);return{root:Q,lights:R,materials:N,softboxParts:G,ceilingParts:_,crossGlowParts:H,wallNegX:F,wallPosX:E,wallNegZ:O,wallPosZ:D,roofGroup:V}}function UF(J,Q){let{length:$,width:K,height:Z,eaveHeight:U,bevelStartZ:q,wallThick:Y,plinthHeight:W,plinthOverhang:N}=z8,X=$/2,F=K/2,E=new h0;E.name="DioramaShell",J.add(E);let O=new y(new r($+2*(Y+N),W,K+2*(Y+N)),Q.birch);O.position.set(0,-W/2-0.08,0),O.castShadow=!0,O.receiveShadow=!0,E.add(O);let D=new y(new r($+2*Y,0.1,K+2*Y),Q.birchDarker);D.position.set(0,-0.05,0),D.castShadow=!0,D.receiveShadow=!0,E.add(D);let V=new y(new M8($,K),Q.carpet);V.rotation.x=-Math.PI/2,V.position.set(0,0.002,0),V.receiveShadow=!0,E.add(V);let H=new n8;H.moveTo(-(F+Y),0),H.lineTo(F+Y,0),H.lineTo(F+Y,U+0.06),H.lineTo(-q,Z+Y),H.lineTo(q,Z+Y),H.lineTo(-(F+Y),U+0.06),H.closePath();let G=new n8;G.moveTo(-F,0),G.lineTo(F,0),G.lineTo(F,U),G.lineTo(-q,Z),G.lineTo(q,Z),G.lineTo(-F,U),G.closePath();function _(S){let k0=new f9(G);k0.rotateY(S);let E0=k0.attributes.position,j0=k0.attributes.uv;for(let $0=0;$0<E0.count;$0++)j0.setXY($0,(E0.getZ($0)+F)/K,E0.getY($0)/Z);return j0.needsUpdate=!0,k0}let R=new h0;R.name="Hall1WallNegX",E.add(R);let k=new v9(H,{depth:Y,bevelEnabled:!1});k.rotateY(Math.PI/2);let P=new y(k,Q.exteriorShell);P.position.set(-X-Y,0,0),P.castShadow=!0,P.receiveShadow=!0,R.add(P);let L=new y(_(Math.PI/2),Q.interiorWall);L.position.set(-X+0.005,0,0),L.receiveShadow=!0,R.add(L);let I=new h0;I.name="Hall1WallPosX",E.add(I);let T=new v9(H,{depth:Y,bevelEnabled:!1});T.rotateY(-Math.PI/2);let M=new y(T,Q.exteriorShell);M.position.set(X+Y,0,0),M.castShadow=!0,M.receiveShadow=!0,I.add(M);let z=new y(_(-Math.PI/2),Q.interiorWall);z.position.set(X-0.005,0,0),z.receiveShadow=!0,I.add(z);let w=q- -F,f=Z-U,x=Math.hypot(w,f),d=Math.atan2(f,w),p=(-F+q)/2,u=(U+Z)/2,a=new h0;a.name="Hall1WallNegZ",E.add(a);let c=new y(new r($+2*Y,U+0.06,Y),Q.exteriorShell);c.position.set(0,(U+0.06)/2,-F-Y/2),c.castShadow=!0,c.receiveShadow=!0,a.add(c);let J0=new y(new M8($+0.04,U),Q.interiorWall);J0.position.set(0,U/2,-F+0.004),J0.receiveShadow=!0,a.add(J0);let Y0=new h0;Y0.position.set(0,u,p),Y0.rotation.x=-d;let H0=new y(new r($+2*Y,Y,x+0.14),Q.exteriorShell);H0.position.set(0,Y/2,0),H0.castShadow=!0,H0.receiveShadow=!0,Y0.add(H0);let F0=new y(new M8($+0.04,x+0.04),Q.ceilingDark);F0.rotation.x=Math.PI/2,F0.position.set(0,-0.003,0),F0.receiveShadow=!0,Y0.add(F0),a.add(Y0);let s=new h0;s.name="Hall1WallPosZ",E.add(s);let U0=new y(new r($+2*Y,U+0.06,Y),Q.exteriorShell);U0.position.set(0,(U+0.06)/2,F+Y/2),U0.castShadow=!0,U0.receiveShadow=!0,s.add(U0);let L0=new y(new M8($+0.04,U),Q.interiorWall);L0.rotation.y=Math.PI,L0.position.set(0,U/2,F-0.004),L0.receiveShadow=!0,s.add(L0);let N0=new h0;N0.position.set(0,u,-p),N0.rotation.x=d;let Q0=new y(new r($+2*Y,Y,x+0.14),Q.exteriorShell);Q0.position.set(0,Y/2,0),Q0.castShadow=!0,Q0.receiveShadow=!0,N0.add(Q0);let z0=new y(new M8($+0.04,x+0.04),Q.ceilingDark);z0.rotation.x=Math.PI/2,z0.position.set(0,-0.003,0),z0.receiveShadow=!0,N0.add(z0),s.add(N0);let l0=new h0;l0.name="Hall1RoofGroup",E.add(l0);let m0=-2*q,t=new y(new r($+2*Y,Y,m0+0.12),Q.exteriorShell);t.position.set(0,Z+Y/2,0),t.castShadow=!0,t.receiveShadow=!0,l0.add(t);let O0=new y(new M8($+0.04,m0+0.04),Q.ceilingDark);return O0.rotation.x=Math.PI/2,O0.position.set(0,Z-0.003,0),O0.receiveShadow=!0,l0.add(O0),{wallNegX:R,wallPosX:I,wallNegZ:a,wallPosZ:s,roofGroup:l0}}function qF(J,Q){let{length:$,width:K}=z8,Z=$/2,U=K/2,q=new h0;q.name="CurvedStage",J.add(q);function Y(F,E,O,D,V){let H=new n8,G=40;H.moveTo(-Z,-U),H.lineTo(-Z,U);for(let L=0;L<=40;L++){let I=L/40,T=U-I*K,M=T/U,z=F+E*Math.cos(M*(Math.PI/2));H.lineTo(z,T)}H.closePath();let _=new v9(H,{depth:O,bevelEnabled:!1,curveSegments:32});_.rotateX(-Math.PI/2);let R=_.attributes.position,k=_.attributes.uv;for(let L=0;L<R.count;L++)k.setXY(L,(R.getX(L)+Z)*0.18,(R.getZ(L)+U)*0.18);k.needsUpdate=!0;let P=new y(_,[V,Q.stepTrim]);return P.position.y=D,P.castShadow=!0,P.receiveShadow=!0,P}let W=Y(-2.42,0.42,0.2,0.001,Q.carpet);q.add(W);let N=Y(-2.82,0.4,0.21,0.201,Q.stageCarpet);q.add(N);function X(F,E,O){let D=[],V=36;for(let _=0;_<=36;_++){let R=_/36,k=-U+R*K,P=k/U,L=F+E*Math.cos(P*(Math.PI/2))+0.008;D.push(new A(L,O,k))}let H=new J7(D),G=new y(new $7(H,44,0.014,8,!1),Q.stepTrim);G.castShadow=!0,q.add(G)}X(-2.42,0.42,0.198),X(-2.82,0.4,0.408)}function M5(J){let Q=new h0,$=new n8;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let K=new v9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});K.translate(-0.21,0,-0.31);let Z=new y(K,J.speakerBox);Z.castShadow=!0,Z.receiveShadow=!0,Q.add(Z);let U=Math.atan2(0.23000000000000004,0.27999999999999997),q=Math.hypot(0.27999999999999997,0.23000000000000004),Y=new y(new r(q*0.88,0.014,0.54),J.speakerGrille);Y.position.set(0.075,0.228,0),Y.rotation.z=-U,Y.castShadow=!0,Q.add(Y);let W=new r(0.12,0.06,0.018);for(let N of[-1,1]){let X=new y(W,J.darkMetal);X.position.set(-0.02,0.13,N*0.315),Q.add(X)}return Q}function YF(J,Q){let K=M5(Q);K.position.set(-3.12,0.412,2.02),K.rotation.y=Math.PI-0.32,J.add(K);let Z=M5(Q);Z.position.set(-3.08,0.412,-1.68),Z.rotation.y=Math.PI+0.36,J.add(Z)}function NF(J,Q,$=J){let K=-z8.length/2,Z=z8.width/2,U=0.41,q=new h0;q.name="StageCurtains";let Y=-Z+0.03,N=Z-0.03-Y,X=44,F=X*4,O=new M8(N,1,F,6),D=O.attributes.position;for(let F0=0;F0<D.count;F0++){let s=D.getX(F0),U0=D.getY(F0)+0.5,L0=-s,N0=z8.height-0.025;if(L0<z8.bevelStartZ){let m0=(z8.bevelStartZ-L0)/(z8.bevelStartZ- -Z);N0=z8.height-0.025-m0*(z8.height-z8.eaveHeight)}let Q0=0.41+U0*(N0-0.41),z0=0.048*(0.72+0.28*(1-U0)),l0=Math.sin(s/N*X*Math.PI*2)*z0+Math.sin(s/N*(X*0.37)*Math.PI*2)*0.012;D.setY(F0,Q0),D.setZ(F0,l0)}O.computeVertexNormals();let V=new y(O,Q.curtain);V.rotation.y=Math.PI/2,V.position.set(K+0.09,0,0),V.castShadow=!0,V.receiveShadow=!0,q.add(V),J.add(q);let H=new h0;H.position.set(K+0.21,2.02,0);let G=new y(new r(0.055,1.32,0.068),Q.crossMetal);G.castShadow=!0,H.add(G);let _=new y(new r(0.055,0.068,0.78),Q.crossMetal);_.position.set(0,0.24,0),_.castShadow=!0,H.add(_);let R=new y(new r(0.018,1.34,0.088),Q.crossGlow);R.position.set(-0.032,0,0),H.add(R);let k=new y(new r(0.018,0.088,0.8),Q.crossGlow);k.position.set(-0.032,0.24,0),H.add(k);for(let F0 of[-0.42,0.24]){let s=new y(new J8(0.012,0.012,0.16,8),Q.darkMetal);s.rotation.z=Math.PI/2,s.position.set(-0.1,F0,0),H.add(s)}J.add(H);let P=-2.45,L=0,I=3.08,T=new h0;T.name="CeilingSuspendedTV",T.position.set(P,I,L);let M=z8.height-I,z=new y(new r(0.24,0.024,0.24),Q.darkMetal);z.position.set(-0.08,M-0.014,0),T.add(z);let w=new J8(0.008,0.008,0.018,8);for(let F0 of[-0.08,0.08])for(let s of[-0.08,0.08]){let U0=new y(w,Q.aluminum);U0.position.set(-0.08+F0,M-0.026,s),T.add(U0)}let f=M*0.55,x=M-f+0.04,d=new y(new J8(0.026,0.026,f,14),Q.darkMetal);d.position.set(-0.08,M-f/2,0),d.castShadow=!0,T.add(d);let p=new y(new J8(0.034,0.034,0.05,14),Q.aluminum);p.position.set(-0.08,M-f,0),T.add(p);let u=new y(new J8(0.02,0.02,x,14),Q.darkMetal);u.position.set(-0.08,x/2-0.02,0),u.castShadow=!0,T.add(u);let a=new h0;a.rotation.z=-0.09,T.add(a);let c=new y(new r(0.07,0.16,0.14),Q.darkMetal);c.position.set(-0.055,0,0),a.add(c);let J0=new y(new r(0.025,0.06,0.58),Q.darkMetal);J0.position.set(-0.035,0,0),a.add(J0);for(let F0 of[-0.24,0.24]){let s=new y(new r(0.022,0.42,0.035),Q.darkMetal);s.position.set(-0.025,0,F0),a.add(s)}let Y0=new y(new r(0.048,0.78,1.36),Q.tvBezel);Y0.castShadow=!0,Y0.receiveShadow=!0,a.add(Y0);let H0=new y(new M8(1.31,0.73),Q.tvScreen);return H0.rotation.y=Math.PI/2,H0.position.set(0.026,0,0),a.add(H0),$.add(T),{glowMeshes:[R,k],crossPosition:H.position.clone()}}function WF(J,Q=0.018){let $=new h0;$.name="HalfCouplerClamp";let K=Q+0.017,Z=0.046,U=new y(new $6(Q+0.009,0.011,10,22),J.aluminum);U.scale.set(1,1,1.85),U.castShadow=!0,$.add(U);let q=new y(new r(0.026,0.024,Z),J.aluminum);q.position.set(-K-0.004,0,0),$.add(q);let Y=new y(new J8(0.0055,0.0055,Z+0.01,8),J.darkMetal);Y.rotation.x=Math.PI/2,Y.position.set(-K-0.008,0,0),$.add(Y);let W=new y(new r(0.032,0.028,Z*0.85),J.aluminum);W.position.set(K+0.006,0.004,0),$.add(W);let N=new y(new J8(0.0055,0.0055,0.075,8),J.aluminum);N.rotation.z=Math.PI/2,N.position.set(K+0.026,0.006,0),$.add(N);let X=new y(new J8(0.013,0.013,0.02,12),J.darkMetal);X.rotation.z=Math.PI/2,X.position.set(K+0.056,0.006,0),$.add(X);let F=new y(new r(0.014,0.068,0.018),J.darkMetal);F.position.set(K+0.062,0.006,0),F.rotation.x=0.35,$.add(F);let E=new y(new r(0.034,0.026,0.042),J.aluminum);E.position.set(0,-K-0.004,0),$.add(E);let O=0.11,D=new y(new J8(0.0095,0.0095,O,12),J.aluminum);D.position.set(0,-K-0.014-O/2,0),D.castShadow=!0,$.add(D);let V=new y(new J8(0.013,0.013,0.012,12),J.darkMetal);return V.position.set(0,-K-0.022,0),$.add(V),{group:$,pinTipY:-K-0.014-O}}function z5(J,Q,$,K,Z){let U=J/2,q=Q/2,Y=$/2,W=K/2,N=-Z/2,X=Z/2,F=[],E=[];function O(I,T,M,z,w=!1){if(F.push(...I,...T,...M,...I,...M,...z),w)E.push(1,0,0,0,0,1,1,0,0,1,1,1);else E.push(0,0,1,0,1,1,0,0,1,1,0,1)}let D=[-U,q,N],V=[U,q,N],H=[U,-q,N],G=[-U,-q,N],_=[-Y,W,X],R=[Y,W,X],k=[Y,-W,X],P=[-Y,-W,X];O(D,V,R,_),O(G,D,_,P),O(V,H,k,R),O(k,P,G,H,!1);let L=new t8;return L.setAttribute("position",new W8(F,3)),L.setAttribute("uv",new W8(E,2)),L.addGroup(0,18,0),L.addGroup(18,6,1),L.computeVertexNormals(),L}function XF(J,Q){let $=new h0;$.name="LightingTruss",J.add($);let K=-0.42,Z=3.36,U=-1.68,q=1.68,Y=q-U,W=(U+q)/2,N=0.125,X=0.018,F=new J8(X,X,Y,10);F.rotateX(Math.PI/2);let E=[[-N,-N],[N,-N],[-N,N],[N,N]];for(let[T,M]of E){let z=new y(F,Q.aluminum);z.position.set(K+T,Z+M,W),z.castShadow=!0,$.add(z)}let O=new A(0,1,0);function D(T,M,z=0.009){let w=new A().subVectors(M,T),f=w.length(),x=new y(new J8(z,z,f,6),Q.aluminum);x.position.copy(T).add(M).multiplyScalar(0.5),x.quaternion.setFromUnitVectors(O,w.normalize()),$.add(x)}let V=15,H=Y/V;for(let T=0;T<=V;T++){let M=U+T*H;if(T===0||T===V||T%2===0){let z=new A(K-N,Z-N,M),w=new A(K+N,Z-N,M),f=new A(K+N,Z+N,M),x=new A(K-N,Z+N,M);D(z,w,0.011),D(w,f,0.011),D(f,x,0.011),D(x,z,0.011)}if(T<V){let z=M+H,w=T%2===0;D(new A(K+N,Z+(w?-N:N),M),new A(K+N,Z+(w?N:-N),z)),D(new A(K-N,Z+(w?N:-N),M),new A(K-N,Z+(w?-N:N),z)),D(new A(K+(w?-N:N),Z+N,M),new A(K+(w?N:-N),Z+N,z)),D(new A(K+(w?N:-N),Z-N,M),new A(K+(w?-N:N),Z-N,z))}}let G=[-1.46,0,1.46];for(let T of G){let M=z8.height-(Z+N),z=new y(new J8(0.014,0.014,M,8),Q.darkMetal);z.position.set(K,Z+N+M/2,T),$.add(z);let w=new y(new r(0.18,0.025,0.18),Q.darkMetal);w.position.set(K,z8.height-0.014,T),$.add(w)}let _=z5(0.24,0.22,0.94,0.48,0.44),R=[Q.softboxPlain,Q.softboxHood],k=new A(-4.05,1.32,0),P=[],L=[];function I(T,M=1){let z=K+M*N,w=Z-N,f=new h0;f.position.set(z,w,T),$.add(f);let{group:x,pinTipY:d}=WF(Q,X);if(M<0)x.rotation.y=Math.PI;f.add(x);let p=w+d-0.16,u=new A(z,p,T),a=new A().subVectors(k,u),c=Math.hypot(a.x,a.z),J0=Math.atan2(a.x,a.z),Y0=Math.atan2(-a.y,c),H0=new h0;H0.position.set(0,d,0),H0.rotation.y=J0,f.add(H0);let F0=new y(new J8(0.019,0.022,0.072,14),Q.darkMetal);F0.position.set(0,0.018,0),H0.add(F0);let s=new y(new J8(0.005,0.005,0.045,8),Q.aluminum);s.rotation.z=Math.PI/2,s.position.set(0.024,0.022,0),H0.add(s);let U0=new y(new r(0.012,0.036,0.014),Q.darkMetal);U0.position.set(0.046,0.022,0),H0.add(U0);let L0=new y(new r(0.31,0.026,0.034),Q.darkMetal);L0.position.set(0,-0.022,0),L0.castShadow=!0,H0.add(L0);for(let j0 of[-1,1]){let $0=new y(new r(0.024,0.165,0.034),Q.darkMetal);$0.position.set(j0*0.145,-0.095,0),$0.castShadow=!0,H0.add($0);let u0=new y(new J8(0.024,0.024,0.02,14),Q.aluminum);if(u0.rotation.z=Math.PI/2,u0.position.set(j0*0.164,-0.16,0),H0.add(u0),j0===1){let _0=new y(new r(0.014,0.068,0.018),Q.darkMetal);_0.position.set(0.18,-0.175,-0.018),_0.rotation.x=0.5,H0.add(_0)}}let N0=new h0;N0.position.set(0,-0.16,0),N0.rotation.x=Y0,H0.add(N0);let Q0=new y(new J8(0.11,0.118,0.28,18),Q.darkMetal);Q0.rotation.x=Math.PI/2,Q0.position.set(0,0,-0.02),Q0.castShadow=!0,N0.add(Q0);let z0=new y(new J8(0.125,0.125,0.04,18),Q.aluminum);z0.rotation.x=Math.PI/2,z0.position.set(0,0,0.11),N0.add(z0);let l0=new y(new J8(0.082,0.102,0.055,16),Q.aluminum);l0.rotation.x=Math.PI/2,l0.position.set(0,0,-0.175),N0.add(l0);let m0=new y(new $6(0.052,0.008,8,16,Math.PI),Q.darkMetal);m0.position.set(0,0.095,-0.11),m0.rotation.y=Math.PI/2,N0.add(m0);let t=new y(_,R);t.position.set(0,0,0.34),t.castShadow=!0,N0.add(t);let O0=new y(new M8(0.88,0.43),Q.softboxDiffuser);O0.position.set(0,0,0.545),N0.add(O0),P.push(O0);let S=new J7([new A(-M*N*0.2,2*N,0.08),new A(0.06*M,N,0.11),new A(0.08*M,-0.06,0.05),new A(0,d-0.03,0)]),k0=new y(new $7(S,18,0.0038,6,!1),Q.aluminum);f.add(k0);let E0=a.clone().normalize();L.push(u.clone().addScaledVector(E0,0.56))}return I(1.32,1),I(-1.32,-1),{diffuserMeshes:P,lampPositions:L,stageAimCenter:k}}function EF(J,Q,$){let K=new h0;K.name="WallMountedSquareSoftbox",J.add(K);let Z=z8.width/2,U=z8.bevelStartZ- -Z,q=z8.height-z8.eaveHeight,Y=Math.atan2(q,U),W=0.78,N=2.45,X=-Z+W*U,F=z8.eaveHeight+W*q,E=-Math.cos(Y),O=Math.sin(Y),D=0.14,V=new h0;V.position.set(N,F,X),V.rotation.x=-Y,K.add(V);let H=new y(new r(0.16,0.016,0.26),Q.darkMetal);H.position.set(0,-0.01,0),H.castShadow=!0,H.receiveShadow=!0,V.add(H);let G=new J8(0.007,0.007,0.014,6);for(let $0 of[-0.055,0.055])for(let u0 of[-0.095,0.095]){let _0=new y(G,Q.aluminum);_0.position.set($0,-0.02,u0),V.add(_0)}let _=new y(new r(0.036,D,0.036),Q.darkMetal);_.position.set(0,-0.01-D/2,0),_.castShadow=!0,V.add(_);let R=new A(0,-0.012,0.095),k=new A(0,-0.1,0),P=new A().subVectors(k,R),L=new y(new r(0.024,P.length(),0.024),Q.darkMetal);L.position.copy(R).add(k).multiplyScalar(0.5),L.quaternion.setFromUnitVectors(new A(0,1,0),P.clone().normalize()),L.castShadow=!0,V.add(L);let I=F+E*D,T=X+O*D,M=new y(new r(0.044,0.044,0.044),Q.darkMetal);M.position.set(N,I,T),K.add(M);let z=0.065,w=I-0.022,f=w-z,x=new y(new J8(0.0095,0.0095,z,12),Q.aluminum);x.position.set(N,w-z/2,T),x.castShadow=!0,K.add(x);let d=new y(new J8(0.013,0.013,0.012,12),Q.darkMetal);d.position.set(N,w-0.016,T),K.add(d);let p=T,u=f-0.14,a=new A(N,u,p),c=new A(-1.05,1.1,0.15),J0=new A().subVectors(c,a),Y0=Math.hypot(J0.x,J0.z),H0=Math.atan2(J0.x,J0.z),F0=Math.atan2(-J0.y,Y0),s=new h0;s.position.set(N,f,p),s.rotation.y=H0,K.add(s);let U0=new y(new J8(0.019,0.022,0.072,14),Q.darkMetal);U0.position.set(0,0.018,0),s.add(U0);let L0=new y(new J8(0.005,0.005,0.045,8),Q.aluminum);L0.rotation.z=Math.PI/2,L0.position.set(0.024,0.022,0),s.add(L0);let N0=new y(new r(0.012,0.036,0.014),Q.darkMetal);N0.position.set(0.046,0.022,0),s.add(N0);let Q0=new y(new r(0.31,0.026,0.034),Q.darkMetal);Q0.position.set(0,-0.022,0),Q0.castShadow=!0,s.add(Q0);for(let $0 of[-1,1]){let u0=new y(new r(0.024,0.145,0.034),Q.darkMetal);u0.position.set($0*0.145,-0.088,0),u0.castShadow=!0,s.add(u0);let _0=new y(new J8(0.024,0.024,0.02,14),Q.aluminum);if(_0.rotation.z=Math.PI/2,_0.position.set($0*0.164,-0.14,0),s.add(_0),$0===1){let x0=new y(new r(0.014,0.068,0.018),Q.darkMetal);x0.position.set(0.18,-0.155,-0.018),x0.rotation.x=0.5,s.add(x0)}}let z0=new h0;z0.position.set(0,-0.14,0),z0.rotation.x=F0,s.add(z0);let l0=new y(new J8(0.11,0.118,0.28,18),Q.darkMetal);l0.rotation.x=Math.PI/2,l0.position.set(0,0,-0.02),l0.castShadow=!0,z0.add(l0);let m0=new y(new J8(0.125,0.125,0.04,18),Q.aluminum);m0.rotation.x=Math.PI/2,m0.position.set(0,0,0.11),z0.add(m0);let t=new y(new J8(0.082,0.102,0.055,16),Q.aluminum);t.rotation.x=Math.PI/2,t.position.set(0,0,-0.175),z0.add(t);let O0=new y(new $6(0.052,0.008,8,16,Math.PI),Q.darkMetal);O0.position.set(0,0.095,-0.11),O0.rotation.y=Math.PI/2,z0.add(O0);let S=z5(0.22,0.22,0.62,0.62,0.42),k0=new y(S,[Q.softboxPlain,Q.softboxHood]);k0.position.set(0,0,0.33),k0.castShadow=!0,z0.add(k0);let E0=new y(new M8(0.57,0.57),Q.softboxDiffuser);E0.position.set(0,0,0.525),z0.add(E0),$.diffuserMeshes.push(E0);let j0=J0.clone().normalize();$.wallSpotInfo={pos:a.clone().addScaledVector(j0,0.54),target:new A(-1.05,0.55,0.15)}}function FF(J,Q){let $=new h0;$.name="SuspendedPASpeakers",J.add($);let K=new n8;K.moveTo(-0.17,-0.13),K.lineTo(0.17,-0.175),K.lineTo(0.17,0.175),K.lineTo(-0.17,0.13),K.closePath();let Z=0.56,U=new v9(K,{depth:Z,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});U.translate(0,0,-Z/2);function q(){let N=new h0,X=z8.height-3.28,F=0.23,E=Math.max(0.05,X-0.23-0.015),O=new y(new J8(0.017,0.017,E,10),Q.darkMetal);O.position.set(0,0.23+E/2,0),N.add(O);let D=new y(new r(0.16,0.022,0.16),Q.darkMetal);D.position.set(0,X-0.014,0),N.add(D);let V=new y(new r(0.032,0.022,Z+0.09),Q.darkMetal);V.position.set(0,0.23,0),N.add(V);for(let R of[-1,1]){let k=new y(new r(0.032,0.25,0.02),Q.darkMetal);k.position.set(0,0.10500000000000001,R*(Z/2+0.038)),N.add(k);let P=new y(new J8(0.015,0.015,0.028,10),Q.darkMetal);P.rotation.x=Math.PI/2,P.position.set(0,0,R*(Z/2+0.032)),N.add(P)}let H=new h0;H.rotation.z=-0.22,N.add(H);let G=new y(U,Q.paCabinet);G.castShadow=!0,G.receiveShadow=!0,H.add(G);let _=new y(new r(0.014,0.325,Z-0.025),Q.paGrille);return _.position.set(0.18,0,0),H.add(_),N}let Y=q();Y.position.set(-2.45,3.28,1.38),Y.rotation.y=-0.16,$.add(Y);let W=q();W.position.set(-2.45,3.28,-1.38),W.rotation.y=0.16,$.add(W)}function OF(J,Q){let $=new h0;$.name="CeilingLEDs",J.add($);let K=[],Z=[{x:-3.95,z:0,len:1.15},{x:-1.45,z:0,len:1.05},{x:1.45,z:0,len:1.18},{x:3.75,z:0,len:1.18}];for(let U of Z){let q=new h0;q.position.set(U.x,z8.height-0.032,U.z);let Y=new y(new r(U.len+0.08,0.028,0.09),Q.darkMetal);Y.position.y=0.014,q.add(Y);let W=new y(new r(U.len,0.028,0.068),Q.ledTube);W.position.y=-0.008,q.add(W),K.push(W);for(let N of[-1,1]){let X=new y(new r(0.03,0.04,0.094),Q.aluminum);X.position.set(N*(U.len/2+0.02),0.004,0),q.add(X)}$.add(q)}return{tubeMeshes:K,fixturePositions:Z}}function HF(J,Q=0){let $=new h0,K=2.28,Z=0.45,U=0.42,q=0.032,Y=new y(new r(0.42,0.055,2.28),J.pewSeat);Y.position.set(0,0.45,0),Y.castShadow=!0,Y.receiveShadow=!0,$.add(Y);let W=new y(new r(0.39,0.016,2.25),J.pewSeat);W.position.set(0,0.481,0),$.add(W);let N=-0.17,X=new h0;X.position.set(0.245,0.72,0),X.rotation.z=N;let F=J.pewWood,E=new r(0.036,0.165,2.2399999999999998),O=new r(0.036,0.155,2.2399999999999998);for(let _ of[E,O]){let R=_.attributes.uv;for(let k=0;k<R.count;k++)R.setXY(k,R.getX(k)+Q*0.17,R.getY(k)+Q*0.23);R.needsUpdate=!0}let D=new y(E,F);D.position.set(0,0.095,0),D.castShadow=!0,D.receiveShadow=!0,X.add(D);let V=new y(O,F);V.position.set(0,-0.085,0),V.castShadow=!0,V.receiveShadow=!0,X.add(V);for(let _ of[-1.1219999999999999,1.1219999999999999]){let R=new y(new r(0.044,0.44,0.03),J.pewMetal);R.position.set(0.004,-0.02,_),R.castShadow=!0,X.add(R)}$.add(X);let H=[-1.0799999999999998,0,1.0799999999999998];for(let _ of H){let R=new y(new r(0.032,0.45,0.032),J.pewMetal);R.position.set(-0.16999999999999998,0.225,_),R.castShadow=!0,$.add(R);let k=new y(new r(0.032,0.47000000000000003,0.032),J.pewMetal);k.position.set(0.19,0.225,_),k.rotation.z=-0.08,k.castShadow=!0,$.add(k);let P=new y(new r(0.39999999999999997,0.032,0.032),J.pewMetal);P.position.set(0.01,0.41200000000000003,_),$.add(P);let L=new y(new r(0.39999999999999997,0.022,0.022),J.pewMetal);L.position.set(0.01,0.14,_),$.add(L)}let G=new y(new r(0.024,0.024,2.1599999999999997),J.pewMetal);return G.position.set(0.04,0.14,0),$.add(G),$}function GF(J,Q){let $=new h0;$.name="SeatingPews",J.add($);let K=5,Z=0.5,U=0.96,q=[1.58,-1.58],Y=0;for(let W=0;W<K;W++){let N=Z+W*U;for(let X=0;X<q.length;X++){let F=HF(Q,Y++);F.position.set(N,0.002,q[X]),$.add(F)}}}function DF(J,Q,$,K,Z){let U=new U7(14477024,1975840,0.42);Q.add(U);let q=new e6(16774374,1.35);q.position.set(9.5,11.5,10.5),q.castShadow=!0,q.shadow.mapSize.set(2048,2048),q.shadow.camera.near=2,q.shadow.camera.far=34,q.shadow.camera.left=-9.5,q.shadow.camera.right=9.5,q.shadow.camera.top=9.5,q.shadow.camera.bottom=-9.5,q.shadow.bias=-0.0004,q.shadow.normalBias=0.025,Q.add(q);let Y=new e6(13359332,0.36);Y.position.set(-8,6.5,-9),Q.add(Y);let W=[],N=$.stageAimCenter||new A(-4.05,1,0);if($.lampPositions.forEach((O)=>{let D=new G6(16773596,44,16,Math.PI/3.1,0.65,1.45);D.position.copy(O),D.target.position.set(N.x,0.72,N.z),D.castShadow=!0,D.shadow.mapSize.set(1024,1024),D.shadow.bias=-0.0006,D.shadow.normalBias=0.02,D.userData.baseIntensity=44,Q.add(D),Q.add(D.target),W.push(D)}),$.wallSpotInfo){let O=new G6(16773596,38,16,Math.PI/3.1,0.65,1.45);O.position.copy($.wallSpotInfo.pos),O.target.position.copy($.wallSpotInfo.target),O.castShadow=!0,O.shadow.mapSize.set(1024,1024),O.shadow.bias=-0.0006,O.shadow.normalBias=0.02,O.userData.baseIntensity=38,Q.add(O),Q.add(O.target),W.push(O)}let X=[],F=[{x:-3.95,y:z8.height-0.22,z:0,intensity:9},{x:-1.45,y:z8.height-0.22,z:0,intensity:11.5},{x:1.45,y:z8.height-0.22,z:0,intensity:12.5},{x:3.75,y:z8.height-0.22,z:0,intensity:11.5}];for(let O of F){let D=new f6(16185596,O.intensity,13.5,1.6);D.position.set(O.x,O.y,O.z),D.userData.baseIntensity=O.intensity,Q.add(D),X.push(D)}let E=new f6(14477536,2.8,3.6,1.8);return E.position.set(Z.crossPosition.x+0.35,Z.crossPosition.y+0.15,Z.crossPosition.z),Q.add(E),{hemiLight:U,studioKey:q,studioRim:Y,softboxLights:W,ceilingLights:X,crossLight:E}}var k5={id:"hall-1",name:"Камерный зал",shortName:"Зал 1",subtitle:"Архитектурный разрез · масштаб 1:1",meta:"10.8×6.5×3.6 м · сцена, ферма, скамьи",badge:"01",iconType:"chamber",hasWindows:!1,hasLedScreen:!1,hasHdri:!1,hasDmxConsole:!1,fogDensity:0.022,cameraBounds:{xMin:-5,xMax:5,zMin:-2.9,zMax:2.9,yMin:0.65,yMaxAud:3.35,yMaxBs:3.35,prosceniumX:-5.4},controls:{minDistance:0.8,maxDistance:28},defaultPreset:"hero",cameraPresets:{hero:{label:"3D-модель",pos:new A(12.2,2.55,11.9),target:new A(-0.2,1.32,-0.25),fov:33},cam1:{label:"Камера 1",pos:new A(4.85,1.86,0),target:new A(-3.4,1.82,0),fov:38},cam2:{label:"Камера 2",pos:new A(2.45,1.98,-2.94),target:new A(-3.65,1.78,0.12),fov:45},cam3:{label:"Камера 3",pos:new A(2.8,1.88,2.55),target:new A(-4.1,1.65,0),fov:35},cam4:{label:"Камера 4",pos:new A(-0.65,3.02,0),target:new A(-4.3,1.45,0),fov:50}},animationShots:[{id:"crane_left",label:"Кран слева",duration:7,type:"crane",fromPos:[2.4,1.3,2.55],toPos:[0.8,2.75,2.05],arcOffset:[0.25,0.25,0.2],fromTarget:[-3.6,1.55,-0.25],toTarget:[-4.05,1.55,0.1],fromFov:40,toFov:38},{id:"truss_front",label:"Ферма",duration:4.5,type:"static",fromPos:[-0.65,3.02,0],toPos:[-0.65,3.02,0],fromTarget:[-4.3,1.45,0],toTarget:[-4.3,1.45,0],fromFov:50,toFov:50},{id:"dolly_rear",label:"Тележка сзади",duration:7,type:"dolly",fromPos:[4.85,1.86,-1.75],toPos:[4.85,1.86,1.75],fromTarget:[-3.5,1.65,0.25],toTarget:[-3.5,1.65,-0.25],fromFov:40,toFov:40},{id:"crane_right",label:"Кран справа (дальний)",duration:7.5,type:"crane",fromPos:[4.1,1.25,-2.75],toPos:[2.25,2.85,-1.75],arcOffset:[0.3,0.25,-0.25],fromTarget:[-3.6,1.5,0.25],toTarget:[-4.05,1.55,-0.15],fromFov:43,toFov:39}],build(J){let Q=ZF(J),{root:$,lights:K,materials:Z,wallNegX:U,wallPosX:q,wallNegZ:Y,wallPosZ:W,roofGroup:N}=Q,X={halfL:z8.length/2,halfW:z8.width/2,wallThick:z8.wallThick,audHeight:z8.height,bsHeight:z8.height,prosceniumX:-999,centerY:z8.height*0.5},F={inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0};return{root:$,lights:K,materials:Z,applyState({stageDimmer:E=1,houseDimmer:O=0}){let D=Math.max(0,Math.min(1,E)),V=Math.max(0,Math.min(1,O)),H=D>0.002,G=V>0.002,_=0.98+V*0.14,R=0.2+V*0.24,k=0.22+V*0.36,P=0.65+V*0.78+(1-V)*0.18*D,L=0.26+V*0.18,I=1.45-V*0.42,T=1.32-D*0.24,M=1.65-V*0.55;return K.hemiLight.intensity=k,K.studioKey.intensity=P,K.studioRim.intensity=L,K.softboxLights.forEach((z)=>{let w=z.userData.baseIntensity||44;z.visible=H,z.intensity=H?w*I*D:0}),Z.softboxDiffuser.emissiveIntensity=H?2.2*I*D:0.02,K.ceilingLights.forEach((z)=>{z.visible=G,z.intensity=G?z.userData.baseIntensity*T*V:0}),Z.ledTube.emissiveIntensity=G?3.4*Math.max(0.45,T)*V:0.04,K.crossLight.visible=H,K.crossLight.intensity=H?2.8*M*D:0,Z.crossGlow.emissiveIntensity=H?0.9*M*D:0,{exposure:_,envIntensity:R}},updateVisibility(E){let O=N$(E,X),D=O.negZ&&!Y.visible||O.posZ&&!W.visible||O.posX&&!q.visible||O.negX&&!U.visible||O.roof&&!N.visible;return U.visible=O.negX,q.visible=O.posX,Y.visible=O.negZ,W.visible=O.posZ,N.visible=O.roof,F={inside:O.inside,posX:O.posX,negX:O.negX,posZ:O.posZ,negZ:O.negZ,roof:O.roof},D},getCutawayState(){return{...F}},dispose(){W$($)}}}};var u9={length:19.2,width:9,backstageEndX:-3.4,prosceniumFrontX:-2.85,stageApronEndX:-0.85,auditoriumHeight:5.2,backstageHeight:6.7,stageHeight:1.05,wallThick:0.36,plinthHeight:0.32,plinthOverhang:0.32};function X7(J,Q,$,K){let Z=K/2,U=new cJ;return U.moveTo(J-Z,Q),U.lineTo(J-Z,$),U.lineTo(J+Z,$),U.lineTo(J+Z,Q),U.closePath(),U}function JJ(J,Q,$,K,Z){let U=J.attributes.position,q=J.attributes.uv;for(let Y=0;Y<U.count;Y++)q.setXY(Y,(U.getX(Y)-Q)/$,(U.getY(Y)-K)/Z);q.needsUpdate=!0}function _5(J,Q,$,K,Z=28,U=!1){let q=K-$,Y=(Q*Q+q*q)/(2*q),W=K-Y;for(let N=0;N<=Z;N++){let X=U?1-N/Z:N/Z,F=-Q+X*(2*Q),E=W+Math.sqrt(Math.max(0,Y*Y-F*F));J.lineTo(F,E)}}function VF(){let J=new h0;J.name="AuditoriumHallDiorama";let Q=X$(),$=E5(),K=F5(),Z=O5(),U=N5(),q=W5(),Y=X5(),W=G5(),N=H5(),X=D5(),F=V5(),E=R5(),O={birch:new p0({map:Q.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new p0({map:Q.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new p0({color:1447961,roughness:0.88,metalness:0.05}),interiorWhite:new p0({color:16053489,roughness:0.92,metalness:0,envMapIntensity:0.14,shadowSide:$9}),auditoriumCarpet:new p0({map:$.map,bumpMap:$.bumpMap,bumpScale:0.012,color:15921130,roughness:0.94,metalness:0}),stageWalnut:new p0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.006,color:16777215,roughness:0.58,metalness:0.04}),stageFasciaWood:new p0({map:Z,color:15919326,roughness:0.54,metalness:0.03}),stageEdgeTrim:new p0({color:4533016,roughness:0.42,metalness:0.06}),windowFrame:new p0({color:5979944,roughness:0.72,metalness:0.04}),creamDoor:new p0({map:Q.map,color:10912608,roughness:0.64,metalness:0.03}),doorRail:new p0({color:8019007,roughness:0.58,metalness:0.03}),doorFrameDark:new p0({color:2106408,roughness:0.36,metalness:0.68}),windowGlass:new p0({color:15135482,roughness:0.05,metalness:0.14,transparent:!0,opacity:0.2,depthWrite:!1,envMapIntensity:1.6,side:$9}),techDoor:new p0({color:15132386,roughness:0.66,metalness:0.04}),techDoorFrame:new p0({color:13619146,roughness:0.62,metalness:0.08}),foyerFloor:new p0({color:13157048,roughness:0.85,metalness:0}),foyerWall:new p0({color:15526887,emissive:16774628,emissiveIntensity:0.22,roughness:0.9}),blindCassette:new p0({color:15395558,roughness:0.45,metalness:0.18}),blindFabric:new p0({map:N,color:16777215,roughness:0.92,metalness:0,side:$9}),darkMetal:new p0({color:1777185,roughness:0.46,metalness:0.72}),darkMetalDouble:new p0({color:1777185,roughness:0.46,metalness:0.72,side:$9}),aluminum:new p0({color:13685976,roughness:0.28,metalness:0.88}),freeColorBadge:new p0({map:q,color:16777215,roughness:0.45,metalness:0.05}),ledScreenOffMat:new p0({map:Y,color:1448222,emissive:0,emissiveIntensity:0,roughness:0.84,metalness:0.06}),ledScreenStandbyMat:new p0({map:W,emissiveMap:W,color:16777215,emissive:16777215,emissiveIntensity:0.85,roughness:0.7,metalness:0.02}),ledScreenHoleMat:new t6({color:0,opacity:0,transparent:!1,blending:W6,fog:!1,toneMapped:!1,side:a6}),downlightTrim:new p0({color:15790316,roughness:0.42,metalness:0.12}),houseLightLens:new p0({color:5593180,emissive:0,emissiveIntensity:0,roughness:0.22}),groundGrass:new p0({map:X.map,bumpMap:X.bumpMap,bumpScale:0.03,color:16777215,roughness:0.96,metalness:0}),groundHorizon:new p0({map:X.map,alphaMap:E,color:16777215,roughness:0.98,metalness:0,transparent:!0,depthWrite:!1}),courtyardPaving:new p0({map:F.map,bumpMap:F.bumpMap,bumpScale:0.014,color:16777215,roughness:0.88,metalness:0.02}),concreteCurb:new p0({color:9473156,roughness:0.86,metalness:0.02})},D=Array.from({length:4},()=>new p0({color:16774365,emissive:16765580,emissiveIntensity:2.6,roughness:0.16,metalness:0.08})),V=Array.from({length:6},()=>new p0({map:U,emissiveMap:U,color:16777215,emissive:16776696,emissiveIntensity:1.5,roughness:0.24,metalness:0.22}));RF(J,O);let{wallNegX:H,wallPosX:G,wallNegZ:_,wallPosZ:R,roofGroup:k,ceilingAttachments:P,rightDynamicWindows:L,leftDynamicWindows:I,blinds:T}=MF(J,O);zF(J,O);let M=kF(P,O),z=LF(P,O,D,V),w=BF(J,O,z);b9(H,[]),b9(G,[]),b9(_,[L]),b9(R,[I]),b9(k,[]),b9(J,[H,G,_,R,k,w.displayMesh]);let f=wF(J,M,z,w);return{root:J,lights:f,materials:O,par64LensMats:D,freeColorFaceMats:V,wallNegX:H,wallPosX:G,wallNegZ:_,wallPosZ:R,roofGroup:k,blinds:T,ledMeta:w}}function RF(J,Q){let $=new h0;$.name="Hall2Ground",J.add($);let K=-0.42,Z=new y(new v6(78,72),Q.groundGrass);Z.rotation.x=-Math.PI/2,Z.position.y=K,Z.receiveShadow=!0,$.add(Z);let U=new y(new u7(77.5,148,72),Q.groundHorizon);U.rotation.x=-Math.PI/2,U.position.y=K-0.005,$.add(U);let q=25.4,Y=18.8,W=0.9,N=-1.6,X=0.03,F=new y(new r(q,X,Y),Q.courtyardPaving);F.position.set(W,K+X/2,N),F.receiveShadow=!0,$.add(F);let E=0.14,O=0.048;for(let R of[-1,1]){let k=new y(new r(q+E*2,O,E),Q.concreteCurb);k.position.set(W,K+O/2,N+R*(Y/2+E/2)),k.receiveShadow=!0,$.add(k);let P=new y(new r(E,O,Y),Q.concreteCurb);P.position.set(W+R*(q/2+E/2),K+O/2,N),P.receiveShadow=!0,$.add(P)}let D=1.85,V=2.8,H=(R,k,P)=>{let L=Math.abs(k-R),I=P-(K+X),T=new y(new r(V,I,L),Q.concreteCurb);T.position.set(D,K+X+I/2,(R+k)/2),T.castShadow=!0,T.receiveShadow=!0,$.add(T)};H(-4.86,-5.6,-0.02),H(-5.6,-5.95,-0.15),H(-5.95,-6.3,-0.28);let G=-0.1-(K+X),_=new y(new r(1.4,G,0.89),Q.concreteCurb);_.position.set(1.85,K+X+G/2,5.305),_.castShadow=!0,_.receiveShadow=!0,$.add(_)}function MF(J,Q){let{length:$,width:K,backstageEndX:Z,prosceniumFrontX:U,auditoriumHeight:q,backstageHeight:Y,stageHeight:W,wallThick:N,plinthHeight:X,plinthOverhang:F}=u9,E=$/2,O=K/2,D=new h0;D.name="Hall2Shell",J.add(D);let V=new y(new r($+2*(N+F),X,K+2*(N+F)),Q.birch);V.position.set(0,-X/2-0.1,0),V.castShadow=!0,V.receiveShadow=!0,D.add(V);let H=new y(new r($+2*N,0.12,K+2*N),Q.birchDarker);H.position.set(0,-0.06,0),H.castShadow=!0,H.receiveShadow=!0,D.add(H);let G=E-U,_=new y(new M8(G,K),Q.auditoriumCarpet);_.rotation.x=-Math.PI/2,_.position.set((U+E)/2,0.003,0),_.receiveShadow=!0,D.add(_);function R(M0=0.94,a0=2.1){let G8=new h0,o8=0.05,a8=0.085,I9=new y(new r(M0+0.05,0.05,0.085),Q.techDoorFrame);I9.position.set(0,a0-0.025,0),I9.castShadow=!0,G8.add(I9);for(let M6 of[-1,1]){let Q9=new y(new r(0.05,a0,0.085),Q.techDoorFrame);Q9.position.set(M6*(M0/2-0.025),a0/2,0),Q9.castShadow=!0,G8.add(Q9)}let L9=M0-0.1,S9=a0-0.05-0.01,B9=new y(new r(L9,S9,0.048),Q.techDoor);B9.position.set(0,S9/2,0.004),B9.castShadow=!0,B9.receiveShadow=!0,G8.add(B9);let d8=new y(new r(L9-0.04,0.18,0.008),Q.aluminum);d8.position.set(0,0.095,0.03),G8.add(d8);let l8=-L9/2+0.11,J9=1.02,Y9=new y(new r(0.036,0.16,0.012),Q.aluminum);Y9.position.set(l8,J9,0.033),G8.add(Y9);let N9=new y(new r(0.11,0.018,0.02),Q.aluminum);N9.position.set(l8+0.045,J9+0.022,0.055),G8.add(N9);let j9=new y(new J8(0.009,0.009,0.032,8),Q.aluminum);return j9.rotation.x=Math.PI/2,j9.position.set(l8,J9+0.022,0.042),G8.add(j9),G8}function k(M0,a0,G8,{handleLen:o8=0.85,handleY:a8=1.25}={}){let I9=new h0,L9=0.055,S9=0.09,B9=new y(new r(M0,0.055,0.09),Q.doorFrameDark);B9.position.set(0,a0-0.0275,0),B9.castShadow=!0,I9.add(B9);for(let Q9 of[-1,1]){let Y6=new y(new r(0.055,a0,0.09),Q.doorFrameDark);Y6.position.set(Q9*(M0/2-0.0275),a0/2,0),Y6.castShadow=!0,I9.add(Y6)}let d8=(M0-0.11-0.012)/2,l8=a0-0.055-0.01,J9=0.052,Y9=0.042,N9=0.075,j9=0.14,M6=0.036;for(let Q9 of[-1,1]){let Y6=Q9*(d8/2+0.004),G9=new h0;G9.position.set(Y6,0,0.005),I9.add(G9);let b6=new y(new r(J9,l8,0.052),Q.doorFrameDark);b6.position.set(Q9*(d8/2-J9/2),l8/2,0),b6.castShadow=!0,G9.add(b6);let z6=new y(new r(Y9,l8,0.052),Q.doorFrameDark);z6.position.set(-Q9*(d8/2-Y9/2),l8/2,0),z6.castShadow=!0,G9.add(z6);let W9=new y(new r(d8,N9,0.052),Q.doorFrameDark);W9.position.set(0,l8-N9/2,0),G9.add(W9);let h6=new y(new r(d8,j9,0.052),Q.doorFrameDark);h6.position.set(0,j9/2,0),G9.add(h6);let c8=new y(new r(d8-0.04,M6,0.046),Q.doorFrameDark);c8.position.set(0,G8,0),G9.add(c8);let PJ=d8-J9-Y9+0.01,i9=l8-N9-j9+0.01,$J=j9+(l8-N9-j9)/2,KJ=new y(new M8(PJ,i9),Q.windowGlass);KJ.position.set(Q9*(Y9-J9)/2,$J,0.004),G9.add(KJ);let k6=-Q9*(d8/2-0.085),o9=new y(new J8(0.014,0.014,o8,12),Q.aluminum);o9.position.set(k6,a8,0.055),G9.add(o9);let C9=o8*0.36;for(let AJ of[a8-C9,a8+C9]){let ZJ=new y(new J8(0.009,0.009,0.052,8),Q.aluminum);ZJ.rotation.x=Math.PI/2,ZJ.position.set(k6,AJ,0.032),G9.add(ZJ)}}return I9}let P=[-8.25,-6.5,-4.75],L=[-1.05,4.5,6.25,8],I=[...P,...L],T=0.98,M=2.05,z=4.2,w=[];function f(M0,a0,G8,o8,a8){let I9=z-M,L9=(M+z)/2,S9=N-0.02,B9=o8+a8*(S9/2),d8=new y(new r(T+0.02,0.04,S9),Q.interiorWhite);d8.position.set(G8,M+0.015,B9),d8.receiveShadow=!0,M0.add(d8);let l8=new y(new r(T+0.02,0.04,S9),Q.interiorWhite);l8.position.set(G8,z-0.015,B9),M0.add(l8);for(let o9 of[-1,1]){let C9=new y(new r(0.04,I9,S9),Q.interiorWhite);C9.position.set(G8+o9*(T/2-0.015),L9,B9),C9.receiveShadow=!0,M0.add(C9)}let J9=o8+a8*(N-0.1),Y9=0.055,N9=new y(new r(T,Y9,0.07),Q.windowFrame);N9.position.set(G8,z-Y9/2,J9),M0.add(N9);let j9=new y(new r(T,Y9,0.07),Q.windowFrame);j9.position.set(G8,M+Y9/2,J9),M0.add(j9);for(let o9 of[-1,1]){let C9=new y(new r(Y9,I9,0.07),Q.windowFrame);C9.position.set(G8+o9*(T/2-Y9/2),L9,J9),M0.add(C9)}let M6=3.55,Q9=new y(new r(T-0.08,0.05,0.06),Q.windowFrame);Q9.position.set(G8,M6,J9),M0.add(Q9);let Y6=M6-M,G9=new y(new r(0.045,Y6,0.055),Q.windowFrame);G9.position.set(G8,M+Y6/2,J9),M0.add(G9);let b6=new y(new r(T-0.08,0.032,0.045),Q.windowFrame);b6.position.set(G8,2.8,J9),M0.add(b6);let z6=new y(new M8(T-0.02,I9-0.02),Q.windowGlass);if(z6.position.set(G8,L9,o8+a8*(N-0.095)),a8>0)z6.rotation.y=Math.PI;M0.add(z6);let W9=o8+a8*0.135,h6=new y(new r(T-0.04,0.075,0.072),Q.blindCassette);h6.position.set(G8,z-0.055,W9),M0.add(h6);let c8=I9-0.115,PJ=M+0.03+c8/2,i9=new y(new M8(T-0.055,c8),Q.blindFabric);i9.position.set(G8,PJ,W9-a8*0.008),i9.castShadow=!0,i9.receiveShadow=!0,i9.visible=!1,a0.add(i9);let $J=z-0.105,KJ=M+0.042,k6=new y(new r(T-0.05,0.024,0.022),Q.aluminum);k6.position.set(G8,$J,W9-a8*0.012),a0.add(k6),w.push({fabricMesh:i9,bottomBar:k6,openBarY:$J,closedBarY:KJ})}let x=new h0;x.name="Hall2WallNegX",D.add(x);let d=new y(new r(N-0.08,Y,K),Q.exteriorShell);d.position.set(-E-0.08-(N-0.08)/2,Y/2,0),d.castShadow=!0,d.receiveShadow=!0,x.add(d);let p=0.94,u=2.1,a=new n8;a.moveTo(-O,W),a.lineTo(-p/2,W),a.lineTo(-p/2,W+u),a.lineTo(p/2,W+u),a.lineTo(p/2,W),a.lineTo(O,W),a.lineTo(O,Y),a.lineTo(-O,Y),a.closePath();let c=new f9(a);JJ(c,-O,K,W,Y-W),c.rotateY(Math.PI/2);let J0=new y(c,Q.interiorWhite);J0.position.set(-E+0.006,0,0),J0.receiveShadow=!0,x.add(J0);for(let M0 of[-1,1]){let a0=new y(new r(0.09,u,0.03),Q.interiorWhite);a0.position.set(-E-0.038,W+u/2,M0*(p/2)),a0.receiveShadow=!0,x.add(a0)}let Y0=new y(new r(0.09,0.03,p+0.03),Q.interiorWhite);Y0.position.set(-E-0.038,W+u,0),x.add(Y0);let H0=R(p,u);H0.rotation.y=Math.PI/2,H0.position.set(-E-0.04,W,0),x.add(H0);let F0=new h0;F0.name="Hall2WallNegZ",D.add(F0);let s=0.8,U0=2.9,L0=U0-s,N0=(s+U0)/2,Q0=2.95,z0=new n8;z0.moveTo(-E-N,0),z0.lineTo(s,0),z0.lineTo(s,Q0),z0.lineTo(U0,Q0),z0.lineTo(U0,0),z0.lineTo(E+N,0),z0.lineTo(E+N,q),z0.lineTo(U,q),z0.lineTo(U,Y),z0.lineTo(-E-N,Y),z0.closePath();for(let M0 of I)z0.holes.push(X7(M0,M,z,T));let l0=new v9(z0,{depth:N,bevelEnabled:!1}),m0=new y(l0,Q.exteriorShell);m0.position.set(0,0,-O-N),m0.castShadow=!0,m0.receiveShadow=!0,F0.add(m0);let t=new n8;t.moveTo(-E,W),t.lineTo(Z,W),t.lineTo(Z,Y),t.lineTo(-E,Y),t.closePath();for(let M0 of P)t.holes.push(X7(M0,M,z,T));let O0=new f9(t);JJ(O0,-E,Z- -E,W,Y-W);let S=new y(O0,Q.interiorWhite);S.position.set(0,0,-O+0.006),S.receiveShadow=!0,F0.add(S);let k0=new n8;k0.moveTo(U,0),k0.lineTo(s,0),k0.lineTo(s,Q0),k0.lineTo(U0,Q0),k0.lineTo(U0,0),k0.lineTo(E,0),k0.lineTo(E,q),k0.lineTo(U,q),k0.closePath();for(let M0 of L)k0.holes.push(X7(M0,M,z,T));let E0=new f9(k0);JJ(E0,U,G,0,q);let j0=new y(E0,Q.interiorWhite);j0.position.set(0,0,-O+0.006),j0.receiveShadow=!0,F0.add(j0);let $0=new h0;$0.name="Hall2RightDynamicWindows",F0.add($0);for(let M0 of I)f(F0,$0,M0,-O,-1);let u0=N-0.02;for(let M0 of[s+0.015,U0-0.015]){let a0=new y(new r(0.03,Q0,u0),Q.interiorWhite);a0.position.set(M0,Q0/2,-O-u0/2),a0.receiveShadow=!0,F0.add(a0)}let _0=new y(new r(L0,0.03,u0),Q.interiorWhite);_0.position.set(N0,Q0-0.015,-O-u0/2),F0.add(_0);let x0=k(L0,Q0,2.32,{handleLen:0.85,handleY:1.25});x0.position.set(N0,0,-O-0.22),F0.add(x0);let v=-O-0.095,B=new y(new r(L0-0.04,0.08,0.075),Q.blindCassette);B.position.set(N0,Q0-0.055,v),F0.add(B);let n=Q0-0.11,q0=new y(new M8(L0-0.05,n),Q.blindFabric);q0.position.set(N0,0.03+n/2,v+0.008),q0.castShadow=!0,q0.receiveShadow=!0,q0.visible=!1,$0.add(q0);let W0=Q0-0.1,e=0.042,i0=new y(new r(L0-0.045,0.026,0.024),Q.aluminum);i0.position.set(N0,W0,v+0.012),$0.add(i0),w.push({fabricMesh:q0,bottomBar:i0,openBarY:W0,closedBarY:e});let P0=U-Z,A0=2.95,t0=4.02,D0=4.58,C0=new n8;C0.moveTo(-O,W),C0.lineTo(-A0,W),C0.lineTo(-A0,t0),_5(C0,A0,t0,D0,28,!1),C0.lineTo(A0,W),C0.lineTo(O,W),C0.lineTo(O,Y),C0.lineTo(-O,Y),C0.closePath();let Z8=new v9(C0,{depth:P0,bevelEnabled:!1});Z8.rotateY(Math.PI/2);let r0=Z8.attributes.position,b0=Z8.attributes.uv;for(let M0=0;M0<r0.count;M0++)b0.setXY(M0,(r0.getZ(M0)+O)/K,(r0.getY(M0)-W)/(Y-W));b0.needsUpdate=!0;let $8=new y(Z8,Q.interiorWhite);$8.position.set(Z,0,0),$8.castShadow=!0,$8.receiveShadow=!0,D.add($8);let e0=new n8;e0.moveTo(-O,W),e0.lineTo(-A0,W),e0.lineTo(-A0,t0),_5(e0,A0,t0,D0,28,!1),e0.lineTo(A0,W),e0.lineTo(O,W),e0.lineTo(O,q),e0.lineTo(-O,q),e0.closePath();let _8=new f9(e0);JJ(_8,-O,K,W,q-W),_8.rotateY(Math.PI/2);let h=new y(_8,Q.interiorWhite);h.position.set(U+0.006,0,0),h.receiveShadow=!0,D.add(h);let G0=new f9(C0);JJ(G0,-O,K,W,Y-W),G0.rotateY(-Math.PI/2);let Z0=new y(G0,Q.interiorWhite);Z0.position.set(Z-0.006,0,0),Z0.receiveShadow=!0,D.add(Z0);let K0=new h0;K0.name="Hall2RoofCutaway",D.add(K0);let T0=new h0;T0.name="Hall2CeilingAttachments",K0.add(T0);let w0=U+0.048-(-E-N),Q8=new y(new r(w0,N,K+2*N),Q.exteriorShell);Q8.position.set((-E-N+U+0.048)/2,Y+N/2,0),Q8.castShadow=!0,Q8.receiveShadow=!0,K0.add(Q8);let P8=Z- -E,w8=new y(new M8(P8,K),Q.interiorWhite);w8.rotation.x=Math.PI/2,w8.position.set((-E+Z)/2,Y-0.005,0),w8.receiveShadow=!0,K0.add(w8);let F8=E+N-U,F9=new y(new r(F8,N,K+2*N),Q.exteriorShell);F9.position.set((U+E+N)/2,q+N/2,0),F9.castShadow=!0,F9.receiveShadow=!0,K0.add(F9);let O9=new y(new M8(G,K),Q.interiorWhite);O9.rotation.x=Math.PI/2,O9.position.set((U+E)/2,q-0.005,0),O9.receiveShadow=!0,K0.add(O9);let U6=new y(new r(0.044,Y-(q+N),K+2*N),Q.exteriorShell);U6.position.set(U+0.026,(q+N+Y)/2,0),U6.castShadow=!0,U6.receiveShadow=!0,K0.add(U6);let h8=new h0;h8.name="Hall2WallPosZ",D.add(h8);let V9=1.38,k9=2.32,q6=(V9+k9)/2,q9=2.1,y0=new n8;y0.moveTo(-E-N,0),y0.lineTo(V9,0),y0.lineTo(V9,q9),y0.lineTo(k9,q9),y0.lineTo(k9,0),y0.lineTo(E+N,0),y0.lineTo(E+N,q),y0.lineTo(U,q),y0.lineTo(U,Y),y0.lineTo(-E-N,Y),y0.closePath();for(let M0 of I)y0.holes.push(X7(M0,M,z,T));let x8=new v9(y0,{depth:N,bevelEnabled:!1}),_9=new y(x8,Q.exteriorShell);_9.position.set(0,0,O),_9.castShadow=!0,_9.receiveShadow=!0,h8.add(_9);let I8=new n8;I8.moveTo(-Z,W),I8.lineTo(E,W),I8.lineTo(E,Y),I8.lineTo(-Z,Y),I8.closePath();for(let M0 of P)I8.holes.push(X7(-M0,M,z,T));let d9=new f9(I8);JJ(d9,-Z,E- -Z,W,Y-W),d9.rotateY(Math.PI);let I0=new y(d9,Q.interiorWhite);I0.position.set(0,0,O-0.008),I0.castShadow=!0,I0.receiveShadow=!0,h8.add(I0);let v8=new n8;v8.moveTo(-E,0),v8.lineTo(-k9,0),v8.lineTo(-k9,q9),v8.lineTo(-V9,q9),v8.lineTo(-V9,0),v8.lineTo(-U,0),v8.lineTo(-U,q),v8.lineTo(-E,q),v8.closePath();for(let M0 of L)v8.holes.push(X7(-M0,M,z,T));let s8=new f9(v8);JJ(s8,-E,G,0,q),s8.rotateY(Math.PI);let H9=new y(s8,Q.interiorWhite);H9.position.set(0,0,O-0.008),H9.castShadow=!0,H9.receiveShadow=!0,h8.add(H9);let h9=new h0;h9.name="Hall2LeftDynamicWindows",h8.add(h9);for(let M0 of I)f(h8,h9,M0,O-0.008,1);for(let M0 of[V9,k9]){let a0=new y(new r(0.04,q9,0.2),Q.interiorWhite);a0.position.set(M0,q9/2,O+0.08),a0.castShadow=!0,h8.add(a0)}let C=new y(new r(k9-V9+0.04,0.04,0.2),Q.interiorWhite);C.position.set(q6,q9,O+0.08),C.castShadow=!0,h8.add(C);let g=new y(new r(k9-V9+0.08,q9+0.06,0.05),Q.darkMetal);g.position.set(q6,q9/2,O+N-0.04),g.castShadow=!0,h8.add(g);let i=R(k9-V9,q9);i.rotation.y=Math.PI,i.position.set(q6,0,O+0.08),h8.add(i);let l=new h0;l.name="Hall2WallPosX",D.add(l);let m=-0.8,X0=0.8,V0=(m+X0)/2,S0=X0-m,f0=2.25,c0=new n8;c0.moveTo(-O,0),c0.lineTo(m,0),c0.lineTo(m,f0),c0.lineTo(X0,f0),c0.lineTo(X0,0),c0.lineTo(O,0),c0.lineTo(O,q),c0.lineTo(-O,q),c0.closePath();let o0=new v9(c0,{depth:N,bevelEnabled:!1});o0.rotateY(-Math.PI/2);let n0=new y(o0,Q.exteriorShell);n0.position.set(E+N,0,0),n0.castShadow=!0,n0.receiveShadow=!0,l.add(n0);let s0=new f9(c0);JJ(s0,-O,K,0,q),s0.rotateY(-Math.PI/2);let B0=new y(s0,Q.interiorWhite);B0.position.set(E-0.008,0,0),B0.castShadow=!0,B0.receiveShadow=!0,l.add(B0);for(let M0 of[m,X0]){let a0=new y(new r(N+0.02,f0,0.04),Q.interiorWhite);a0.position.set(E+N/2,f0/2,M0),a0.castShadow=!0,l.add(a0)}let H8=new y(new r(N+0.02,0.04,S0+0.04),Q.interiorWhite);H8.position.set(E+N/2,f0,V0),H8.castShadow=!0,l.add(H8);let L8=k(S0,f0,1.82,{handleLen:0.65,handleY:1.05});L8.rotation.y=-Math.PI/2,L8.position.set(E+0.14,0,V0),l.add(L8);let K8=2,d0=2.6,V8=3.1,E8=E+N,u8=E8+K8/2,T9=new y(new M8(K8+0.24,d0),Q.foyerFloor);T9.rotation.x=-Math.PI/2,T9.position.set(u8-0.12,0.005,V0),T9.receiveShadow=!0,l.add(T9);let S8=new y(new M8(K8+0.24,d0),Q.foyerWall);S8.rotation.x=Math.PI/2,S8.position.set(u8-0.12,V8-0.02,V0),l.add(S8);let w9=new y(new M8(d0,V8),Q.foyerWall);w9.rotation.y=-Math.PI/2,w9.position.set(E8+K8-0.02,V8/2,V0),l.add(w9);for(let M0 of[-1,1]){let a0=new y(new M8(K8+0.24,V8),Q.foyerWall);a0.rotation.y=M0<0?0:Math.PI,a0.position.set(u8-0.12,V8/2,V0+M0*(d0/2-0.02)),l.add(a0)}let O8=new y(new r(0.12,V8+0.14,d0+0.24),Q.exteriorShell);O8.position.set(E8+K8+0.06,V8/2,V0),O8.castShadow=!0,l.add(O8);let i8=new y(new r(K8+0.24,0.14,d0+0.24),Q.exteriorShell);i8.position.set(u8,V8+0.07,V0),i8.castShadow=!0,l.add(i8);for(let M0 of[-1,1]){let a0=new y(new r(K8+0.24,V8+0.14,0.12),Q.exteriorShell);a0.position.set(u8,V8/2,V0+M0*(d0/2+0.06)),a0.castShadow=!0,l.add(a0)}let e8=new y(new r(K8+0.24,0.42,d0+0.24),Q.concreteCurb);return e8.position.set(u8,-0.21,V0),e8.castShadow=!0,e8.receiveShadow=!0,l.add(e8),{wallNegX:x,wallPosX:l,wallNegZ:F0,wallPosZ:h8,roofGroup:K0,ceilingAttachments:T0,rightDynamicWindows:$0,leftDynamicWindows:h9,blinds:w}}function zF(J,Q){let{length:$,width:K,prosceniumFrontX:Z,stageApronEndX:U,stageHeight:q,wallThick:Y}=u9,W=$/2,N=K/2,X=new h0;X.name="Hall2Stage",J.add(X);let F=Z- -W,E=new y(new r(F,q,K),Q.exteriorShell);E.position.set((-W+Z)/2,q/2,0),E.castShadow=!0,E.receiveShadow=!0,X.add(E);let O=new y(new M8(F,K),Q.stageWalnut);O.rotation.x=-Math.PI/2,O.position.set((-W+Z)/2,q+0.003,0),O.receiveShadow=!0,X.add(O);function D(w,f,x,d,p){let u=new M8(w,f);u.rotateX(-Math.PI/2);let a=u.attributes.position,c=u.attributes.uv;for(let Y0=0;Y0<a.count;Y0++){let H0=x+a.getX(Y0),F0=d+a.getZ(Y0);c.setXY(Y0,(H0+W)/F,(F0+N)/K)}c.needsUpdate=!0;let J0=new y(u,Q.stageWalnut);return J0.position.set(x,p+0.003,d),J0.receiveShadow=!0,J0}let V=U-Z,H=6.04,G=(Z+U)/2,_=new y(new r(V,q,H),Q.stageFasciaWood);_.position.set(G,q/2,0),_.castShadow=!0,_.receiveShadow=!0,X.add(_),X.add(D(V,H,G,0,q));let R=new y(new r(0.055,0.042,H+0.05),Q.stageEdgeTrim);R.position.set(U+0.014,q-0.016,0),R.castShadow=!0,R.receiveShadow=!0,X.add(R);for(let w of[-1,1]){let f=new y(new r(V+0.02,0.042,0.042),Q.stageEdgeTrim);f.position.set(G,q-0.016,w*(H/2+0.008)),f.castShadow=!0,f.receiveShadow=!0,X.add(f)}let k=new y(new r(0.028,0.095,H+0.02),Q.stageEdgeTrim);k.position.set(U+0.014,0.0475,0),k.receiveShadow=!0,X.add(k);let P=new y(new r(0.02,0.065,H),Q.stageEdgeTrim);P.position.set(U+0.01,q-0.072,0),P.receiveShadow=!0,X.add(P);let L=q-0.18;for(let w of[-2.97,-1.5,0,1.5,2.97]){let f=new y(new r(0.022,L,0.075),Q.stageEdgeTrim);f.position.set(U+0.011,0.095+L/2,w),f.castShadow=!0,f.receiveShadow=!0,X.add(f)}let I=6,T=q/I,M=0.28,z=N-3.02;for(let w of[-1,1]){let f=w*(3.02+z/2);for(let x=0;x<I;x++){let d=(x+1)*T,p=U-x*M,u=p-Z,a=new y(new r(u,d,z),Q.stageFasciaWood);a.position.set(Z+u/2,d/2,f),a.castShadow=!0,a.receiveShadow=!0,X.add(a),X.add(D(u,z,Z+u/2,f,d));let c=new y(new r(0.036,0.028,z+0.012),Q.stageEdgeTrim);c.position.set(p+0.006,d-0.011,f),c.castShadow=!0,c.receiveShadow=!0,X.add(c)}}}function kF(J,Q){let{auditoriumHeight:$,backstageHeight:K}=u9,Z=new h0;Z.name="Hall2CeilingFixtures",J.add(Z);let U=new J8(0.135,0.142,0.014,18),q=new J8(0.096,0.104,0.018,16),Y=new v6(0.092,16);function W(V,H,G){let _=new y(U,Q.downlightTrim);_.position.set(V,H-0.009,G),Z.add(_);let R=new y(q,Q.darkMetal);R.position.set(V,H-0.012,G),Z.add(R);let k=new y(Y,Q.houseLightLens);k.rotation.x=Math.PI/2,k.position.set(V,H-0.022,G),Z.add(k)}let N=[-0.65,3.65,7.85],X=[-2.85,0,2.85],F=[];for(let V of N)for(let H of X)W(V,$,H),F.push({x:V,y:$-0.04,z:H});let E=[-7.6,-4.6],O=[0],D=[];for(let V of E)for(let H of O)W(V,K,H),D.push({x:V,y:K-0.04,z:H});return{audDownlights:F,bsDownlights:D}}function I5(J,Q=0.018){let $=new h0,K=Q+0.016,Z=new y(new $6(Q+0.008,0.01,8,18),J.aluminum);Z.scale.set(1,1,1.75),$.add(Z);let U=new y(new r(0.026,0.024,0.036),J.aluminum);U.position.set(K+0.004,0.004,0),$.add(U);let q=new y(new r(0.014,0.056,0.016),J.darkMetal);q.position.set(K+0.028,0.004,0),q.rotation.x=0.35,$.add(q);let Y=0.075,W=new y(new J8(0.009,0.009,Y,10),J.aluminum);return W.position.set(0,-K-Y/2,0),$.add(W),{group:$,pinTipY:-K-Y}}function L5(J,Q,$,K,Z,U,q=18){let Y=new h0;J.add(Y);let W=-K/2,N=0.13,X=0.018,F=new J8(X,X,K,10);F.rotateX(Math.PI/2);for(let[G,_]of[[-N,-N],[N,-N],[-N,N],[N,N]]){let R=new y(F,U.aluminum);R.position.set(Q+G,$+_,0),R.castShadow=!0,Y.add(R)}let E=new A(0,1,0);function O(G,_,R=0.009){let k=new A().subVectors(_,G),P=k.length(),L=new y(new J8(R,R,P,6),U.aluminum);L.position.copy(G).add(_).multiplyScalar(0.5),L.quaternion.setFromUnitVectors(E,k.normalize()),Y.add(L)}let D=K/q;for(let G=0;G<=q;G++){let _=W+G*D;if(G===0||G===q||G%2===0){let R=new A(Q-N,$-N,_),k=new A(Q+N,$-N,_),P=new A(Q+N,$+N,_),L=new A(Q-N,$+N,_);O(R,k,0.011),O(k,P,0.011),O(P,L,0.011),O(L,R,0.011)}if(G<q){let R=_+D,k=G%2===0;O(new A(Q+N,$+(k?-N:N),_),new A(Q+N,$+(k?N:-N),R)),O(new A(Q-N,$+(k?N:-N),_),new A(Q-N,$+(k?-N:N),R)),O(new A(Q+(k?-N:N),$+N,_),new A(Q+(k?N:-N),$+N,R)),O(new A(Q+(k?N:-N),$-N,_),new A(Q+(k?-N:N),$-N,R))}}let V=Math.max(0.08,Z-($+N)),H=Math.min(K*0.42,K/2-0.35);for(let G of[-H,0,H]){let _=new y(new J8(0.015,0.015,V,8),U.darkMetal);_.position.set(Q,$+N+V/2,G),Y.add(_);let R=new y(new r(0.18,0.025,0.18),U.darkMetal);R.position.set(Q,Z-0.014,G),Y.add(R)}return{group:Y,halfBox:N,chordRadius:X}}function _F(J,Q){let $=new h0,K=new y(new J8(0.082,0.082,0.255,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,0.0025),K.castShadow=!0,$.add(K);let Z=new y(new J8(0.082,0.082,0.072,18,1,!0),J.darkMetalDouble);Z.rotation.x=Math.PI/2,Z.position.set(0,0,0.164),Z.castShadow=!0,$.add(Z);let U=new y(new J8(0.088,0.088,0.04,18),J.darkMetal);U.rotation.x=Math.PI/2,U.position.set(0,0,-0.085),$.add(U);let q=new y(new Q7(0.082,16,10,0,Math.PI*2,0,Math.PI/2),J.darkMetal);q.rotation.x=-Math.PI/2,q.position.set(0,0,-0.125),q.castShadow=!0,$.add(q);let Y=new y(new $6(0.081,0.007,8,20),J.darkMetal);Y.position.set(0,0,0.198),$.add(Y);let W=new y(new Q7(0.074,16,10,0,Math.PI*2,0,Math.PI*0.48),Q);W.rotation.x=Math.PI/2,W.scale.set(1,1,0.34),W.position.set(0,0,0.156),$.add(W);let N=0.202,X=0.195,F=0.018;for(let E of[-1,1]){let O=new y(new r(X,F,0.006),J.darkMetal);O.position.set(0,E*(X/2-F/2),N),$.add(O);let D=new y(new r(F,X,0.006),J.darkMetal);D.position.set(E*(X/2-F/2),0,N),$.add(D);let V=new y(new r(0.028,0.014,0.018),J.aluminum);V.position.set(0,E*(X/2+0.004),N-0.004),$.add(V)}return $}function IF(J,Q){let $=new h0,K=new y(new J8(0.12,0.118,0.125,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,0),K.castShadow=!0,$.add(K);for(let W=0;W<12;W++){let N=W*Math.PI*2/12,X=new y(new r(0.012,0.016,0.11),J.darkMetal);X.position.set(Math.cos(N)*0.122,Math.sin(N)*0.122,-0.004),X.rotation.z=N,$.add(X)}let Z=new y(new J8(0.116,0.095,0.04,16),J.darkMetal);Z.rotation.x=Math.PI/2,Z.position.set(0,0,-0.08),Z.castShadow=!0,$.add(Z);let U=new M8(0.078,0.04);for(let W of[-1,1]){let N=new y(U,J.freeColorBadge);N.position.set(W*0.128,0.018,0.004),N.rotation.y=W>0?Math.PI/2:-Math.PI/2,$.add(N)}let q=new y(new $6(0.116,0.01,8,22),J.darkMetal);q.position.set(0,0,0.062),$.add(q);let Y=new y(new v6(0.11,20),Q);return Y.position.set(0,0,0.065),$.add(Y),$}function LF(J,Q,$,K){let Z=new h0;Z.name="Hall2TrussesAndLights",J.add(Z);let U=2.35,q=4.58,Y=L5(Z,U,q,6.4,u9.auditoriumHeight,Q,18),W=[-2.4,-0.8,0.8,2.4],N=[],X=U-Y.halfBox,F=q-Y.halfBox;W.forEach((k,P)=>{let L=new h0;L.position.set(X,F,k),Z.add(L);let{group:I,pinTipY:T}=I5(Q,Y.chordRadius);I.rotation.y=Math.PI,L.add(I);let M=-0.145,z=new A(X,F+T+M,k),w=new A(-2.4,2.15,k*0.72),f=new A().subVectors(w,z),x=Math.hypot(f.x,f.z),d=f.clone().normalize();N.push(z.clone().addScaledVector(d,0.25));let p=new h0;p.position.set(0,T,0),p.rotation.y=Math.atan2(f.x,f.z),L.add(p);let u=new y(new r(0.228,0.018,0.024),Q.darkMetal);u.position.set(0,-0.011,0),p.add(u);for(let c of[-1,1]){let J0=new y(new r(0.018,0.145,0.024),Q.darkMetal);J0.position.set(c*0.105,-0.078,0),p.add(J0);let Y0=new y(new J8(0.021,0.021,0.022,10),Q.darkMetal);Y0.rotation.z=Math.PI/2,Y0.position.set(c*0.122,M,0),p.add(Y0)}let a=_F(Q,$[P]);a.position.set(0,M,0),a.rotation.x=Math.atan2(-f.y,x),p.add(a)});let E=-6.1,O=4.62,D=L5(Z,E,O,6,u9.backstageHeight,Q,18),V=[-2.5,-1.5,-0.5,0.5,1.5,2.5],H=[],G=E+D.halfBox,_=O-D.halfBox;V.forEach((k,P)=>{let L=new h0;L.position.set(G,_,k),Z.add(L);let{group:I,pinTipY:T}=I5(Q,D.chordRadius);L.add(I);let M=-0.175,z=new A(G,_+T+M,k),w=new A(-2.2,1.85,k*0.85),f=new A().subVectors(w,z),x=Math.hypot(f.x,f.z),d=f.clone().normalize();H.push(z.clone().addScaledVector(d,0.14));let p=new h0;p.position.set(0,T,0),p.rotation.y=Math.atan2(f.x,f.z),L.add(p);let u=new y(new r(0.325,0.02,0.026),Q.darkMetal);u.position.set(0,-0.012,0),p.add(u);let a=new y(new r(0.3,0.018,0.024),Q.darkMetal);a.position.set(0,-0.036,-0.058),a.rotation.x=0.25,p.add(a);for(let J0 of[-1,1]){let Y0=new y(new r(0.018,0.175,0.026),Q.darkMetal);Y0.position.set(J0*0.154,-0.095,0),p.add(Y0);let H0=new y(new r(0.016,0.155,0.024),Q.darkMetal);H0.position.set(J0*0.142,-0.105,-0.028),H0.rotation.x=-0.3,p.add(H0);let F0=new y(new J8(0.028,0.028,0.026,10),Q.darkMetal);F0.rotation.z=Math.PI/2,F0.position.set(J0*0.172,M,0),p.add(F0)}let c=IF(Q,K[P]);c.position.set(0,M,0),c.rotation.x=Math.atan2(-f.y,x),p.add(c)});function R(k,P,L){let I=new h0;I.position.set(k,P,0);let T=new y(new r(0.06,0.08,0.06),Q.darkMetal);T.position.set(0,0.09,0),I.add(T);let M=new y(new r(0.11,0.085,0.09),Q.darkMetal);I.add(M);let z=new y(new J8(0.028,0.032,0.055,14),Q.darkMetal);z.rotation.z=Math.PI/2,z.position.set(L*0.075,0,0),I.add(z),Z.add(I)}return R(U-0.11,q-0.22,-1),R(E+0.11,O-0.22,1),{frontTrussX:U,frontTrussY:q,backTrussX:E,backTrussY:O,frontParZs:W,backParZs:V,frontParTips:N,backParTips:H}}function BF(J,Q,$){let K=new h0;K.name="Hall2LedScreen16x9",J.add(K);let Z=u9.stageHeight,U=$.backTrussX,q=4.8,Y=2.7,W=Z+0.032,N=W+Y/2,X=new y(new r(0.11,Y+0.06,q+0.06),Q.darkMetal);X.position.set(U,N,0),X.castShadow=!0,X.receiveShadow=!0,K.add(X);let F=new y(new M8(q,Y),Q.ledScreenOffMat);F.name="Hall2LedDisplayFace",F.rotation.y=Math.PI/2,F.position.set(U+0.058,N,0),K.add(F);let E=U-0.062;for(let G=0;G<=8;G++){let _=-q/2+G*q/8,R=new y(new r(0.025,Y,0.024),Q.exteriorShell);R.position.set(E,N,_),K.add(R)}for(let G=0;G<=5;G++){let _=W+G*Y/5,R=new y(new r(0.025,0.024,q),Q.exteriorShell);R.position.set(E,_,0),K.add(R)}let O=new y(new r(0.09,0.42,0.64),Q.exteriorShell);O.position.set(U-0.1,W+0.55,0),K.add(O);let D=U-0.17,H=W+Y-0.22-Z;for(let G of[-1.85,0,1.85]){let _=new y(new r(0.065,H,0.065),Q.darkMetal);_.position.set(D,Z+H/2,G),_.castShadow=!0,K.add(_);let R=new y(new r(0.62,0.045,0.12),Q.darkMetal);R.position.set(U-0.35,Z+0.0225,G),R.castShadow=!0,K.add(R);for(let T of[Z+0.55,Z+2.15]){let M=new y(new r(0.11,0.04,0.04),Q.darkMetal);M.position.set(U-0.115,T,G),M.castShadow=!0,K.add(M)}let k=new A(D,Z+1.05,G),P=new A(U-0.61,Z+0.04,G),L=new A().subVectors(P,k),I=new y(new r(0.036,L.length(),0.036),Q.darkMetal);I.position.copy(k).add(P).multiplyScalar(0.5),I.quaternion.setFromUnitVectors(new A(0,1,0),L.clone().normalize()),I.castShadow=!0,K.add(I)}return{screenX:U,screenCenterY:N,screenW:q,screenH:Y,displayMesh:F}}var CF=[{id:"warm",label:"Тёплый",r:1,g:0.945,b:0.863},{id:"neutral",label:"Белый",r:1,g:1,b:1},{id:"amber",label:"Янтарь",r:1,g:0.667,b:0.267},{id:"blue",label:"Синий",r:0.231,g:0.486,b:1},{id:"purple",label:"Пурпур",r:0.659,g:0.298,b:1},{id:"teal",label:"Бирюза",r:0.18,g:0.902,b:0.773}],PF=[{id:"off",label:"Выкл",values:[0,0,0,0]},{id:"dim",label:"50%",values:[0.5,0.5,0.5,0.5]},{id:"center",label:"Центр",values:[0.45,1,1,0.45]},{id:"full",label:"100%",values:[1,1,1,1]}],zZ=[{id:"off",label:"Выкл",leds:Array.from({length:6},()=>({dimmer:0,r:0,g:0,b:0,w:1}))},{id:"white",label:"Белый",leds:Array.from({length:6},()=>({dimmer:1,r:0,g:0,b:0,w:1}))},{id:"worship",label:"Поклонение",leds:[{dimmer:1,r:0.1,g:0.25,b:1,w:0.04},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.1,g:0.25,b:1,w:0.04}]},{id:"sunset",label:"Закат",leds:[{dimmer:1,r:0.95,g:0.18,b:0.12,w:0.04},{dimmer:1,r:1,g:0.42,b:0.06,w:0.08},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.36,b:0.14,w:0.06},{dimmer:1,r:0.86,g:0.12,b:0.28,w:0.04}]}],AF=[{id:"chase_wave",label:"Волна"},{id:"chase_runner",label:"Бегущий"},{id:"chase_spectrum",label:"Радуга"},{id:"chase_pulse",label:"Пульс"}],R6=new X8;function TF(J,Q,$,K,Z){let U=Math.max(0,Q)+Math.max(0,Z),q=Math.max(0,$)+Math.max(0,Z)*0.985,Y=Math.max(0,K)+Math.max(0,Z)*0.95,W=Math.max(U,q,Y);if(W<=0.0001)return J.setRGB(0,0,0,O6),0;let N=W>1?1/W:1;return J.setRGB(U*N,q*N,Y*N,O6),Math.min(1.45,Math.min(1,W)+Math.max(0,W-1)*0.22)}function wF(J,Q,$,K){let Z=new U7(16054008,12894392,0.34);J.add(Z);let U=new e6(16774368,2.1);U.position.set(5,14.5,-19.5),U.target.position.set(0,1,0),U.castShadow=!0,U.shadow.mapSize.set(2048,2048),U.shadow.camera.near=2,U.shadow.camera.far=52,U.shadow.camera.left=-16,U.shadow.camera.right=16,U.shadow.camera.top=16,U.shadow.camera.bottom=-16,U.shadow.bias=-0.0006,U.shadow.normalBias=0.025,J.add(U),J.add(U.target);let q=new e6(16774890,0.55);q.position.set(16,15,16),q.castShadow=!1,J.add(q);let Y=[];for(let F of Q.audDownlights){let E=new G6(16773596,18,11.5,Math.PI/2.65,0.78,1.55);E.position.set(F.x,F.y,F.z),E.target.position.set(F.x,0,F.z),E.castShadow=!1,E.userData.baseIntensity=18,J.add(E),J.add(E.target),Y.push(E)}for(let F of Q.bsDownlights){let E=new G6(16773596,24,12.5,Math.PI/2.65,0.78,1.55);E.position.set(F.x,F.y,F.z),E.target.position.set(F.x,u9.stageHeight,F.z),E.castShadow=!1,E.userData.baseIntensity=24,J.add(E),J.add(E.target),Y.push(E)}let W=[];$.frontParZs.forEach((F,E)=>{let O=$.frontParTips?.[E],D=new G6(16770236,54,15.5,Math.PI/7.5,0.56,1.42);if(O)D.position.copy(O);else D.position.set(2.02,4.2,F);D.target.position.set(-2.15,1.35,F*0.78),D.castShadow=!0,D.shadow.mapSize.set(512,512),D.shadow.camera.near=0.35,D.shadow.bias=-0.0006,D.shadow.normalBias=0.025,D.userData.baseIntensity=54,J.add(D),J.add(D.target),W.push(D)});let N=[];$.backParZs.forEach((F,E)=>{let O=$.backParTips?.[E],D=new G6(16776952,34,8.6,Math.PI/5.4,0.78,1.5);if(O)D.position.copy(O);else D.position.set($.backTrussX+0.25,$.backTrussY-0.3,F);if(D.target.position.set(-3.6,1.05,F*0.62),D.castShadow=E===1||E===4,D.castShadow)D.shadow.mapSize.set(512,512),D.shadow.camera.near=0.4,D.shadow.camera.far=10,D.shadow.bias=-0.0005,D.shadow.normalBias=0.025;D.userData.baseIntensity=34,J.add(D),J.add(D.target),N.push(D)});let X=new f6(13687012,7.5,8.5,1.65);return X.position.set(K.screenX+1.85,K.screenCenterY-0.65,0),X.visible=!1,J.add(X),{hemiLight:Z,outdoorSun:U,cutawayFill:q,houseLights:Y,frontParLights:W,backLedLights:N,ledScreenLight:X}}var B5={id:"hall-2",name:"Актовый зал",shortName:"Зал 2",subtitle:"Архитектурный разрез · по видеообзору",meta:"19.2×9.0×6.7 м · арка, фермы, LED-экран",badge:"02",iconType:"auditorium",hasWindows:!0,hasLedScreen:!0,hasHdri:!0,hasDmxConsole:!0,frontPresets:PF,backPresets:zZ,backChases:AF,houseColorPresets:CF,fogDensity:0,cameraBounds:{xMin:-9.15,xMax:9.15,zMin:-4.1,zMax:4.1,yMin:0.65,yMaxAud:4.9,yMaxBs:6.3,prosceniumX:-3.1},controls:{minDistance:0.8,maxDistance:52},defaultPreset:"hero",cameraPresets:{hero:{label:"3D-модель",pos:new A(22,5.1,21.5),target:new A(0.8,2.35,-0.35),fov:34},cam1:{label:"Камера 1",pos:new A(7.8,2.05,0),target:new A(-5.5,2.45,0),fov:45},cam2:{label:"Камера 2",pos:new A(3.4,2.05,0),target:new A(-5.6,2.45,0),fov:42},cam3:{label:"Камера 3",pos:new A(4.6,2.1,3.35),target:new A(-4.5,2.3,-0.45),fov:44},cam4:{label:"Камера 4",pos:new A(4.6,2.1,-3.35),target:new A(-4.5,2.3,0.45),fov:44},cam5:{label:"Камера 5",pos:new A(2.05,4.3,0),target:new A(-5.6,1.75,0),fov:50},cam6:{label:"Камера 6",pos:new A(-5.78,4.34,0),target:new A(-0.85,1.05,0),fov:58}},animationShots:[{id:"crane_left",label:"Кран слева",duration:7.5,type:"crane",fromPos:[2.6,1.55,3.45],toPos:[0.9,3.55,2.55],arcOffset:[0.35,0.35,0.35],fromTarget:[-4.2,2.25,-0.35],toTarget:[-4.8,2.35,0.15],fromFov:44,toFov:42},{id:"truss_front",label:"Передняя ферма",duration:4.5,type:"static",fromPos:[2.05,4.3,0],toPos:[2.05,4.3,0],fromTarget:[-5.6,1.75,0],toTarget:[-5.6,1.75,0],fromFov:50,toFov:50},{id:"dolly_rear",label:"Тележка сзади",duration:7.5,type:"dolly",fromPos:[7.95,1.95,-2.55],toPos:[7.95,1.95,2.55],fromTarget:[-4.8,2.35,0.35],toTarget:[-4.8,2.35,-0.35],fromFov:45,toFov:45},{id:"truss_back",label:"Задняя ферма",duration:4.5,type:"static",fromPos:[-5.78,4.34,0],toPos:[-5.78,4.34,0],fromTarget:[-0.85,1.05,0],toTarget:[-0.85,1.05,0],fromFov:58,toFov:58},{id:"crane_right",label:"Кран справа (дальний)",duration:8.5,type:"crane",fromPos:[6.45,1.35,-3.65],toPos:[3.65,4.2,-2.15],arcOffset:[0.45,0.45,-0.45],fromTarget:[-4.4,2.25,0.45],toTarget:[-5,2.35,-0.2],fromFov:46,toFov:42}],build(){let J=VF(),{root:Q,lights:$,materials:K,par64LensMats:Z,freeColorFaceMats:U,wallNegX:q,wallPosX:Y,wallNegZ:W,wallPosZ:N,roofGroup:X,blinds:F,ledMeta:E}=J,O=1.2,D=1.45,V={inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0},H={halfL:u9.length/2,halfW:u9.width/2,wallThick:u9.wallThick,audHeight:u9.auditoriumHeight,bsHeight:u9.backstageHeight,prosceniumX:u9.prosceniumFrontX,centerY:2.5};function G(k,P,L){let I=$.frontParLights[k],T=Z[k],M=Math.max(0,Math.min(1,P)),z=M>0.002;if(I)I.visible=z,I.intensity=z?I.userData.baseIntensity*L*M:0;if(T)if(z)T.color.setHex(16774365),T.emissive.setHex(16765580),T.emissiveIntensity=0.65+3.2*M,T.envMapIntensity=1;else T.color.setHex(2631723),T.emissive.setHex(0),T.emissiveIntensity=0,T.envMapIntensity=0.1}function _(k,P,L){let I=$.backLedLights[k],T=U[k],M=Math.max(0,Math.min(1,P?.dimmer??0)),z=TF(R6,P?.r??0,P?.g??0,P?.b??0,P?.w??0),w=M>0.002&&z>0.002;if(I)if(I.visible=w,w)I.color.copy(R6),I.intensity=I.userData.baseIntensity*L*M*z;else I.intensity=0;if(T)if(w)T.color.setHex(16777215),T.emissive.copy(R6),T.emissiveIntensity=(0.45+1.85*M)*Math.max(0.7,L*0.85);else T.color.setHex(3685442),T.emissive.setHex(0),T.emissiveIntensity=0}function R(k,P){let L=Math.max(0,Math.min(1,k?.dimmer??0)),I=Math.max(0,Math.min(1,k?.r??1)),T=Math.max(0,Math.min(1,k?.g??0.945)),M=Math.max(0,Math.min(1,k?.b??0.863));R6.setRGB(I,T,M,O6);let z=L>0.002&&I+T+M>0.003;if($.houseLights.forEach((w)=>{if(w.visible=z,z)w.color.copy(R6),w.intensity=w.userData.baseIntensity*P*L;else w.intensity=0}),z)K.houseLightLens.color.setHex(16775920),K.houseLightLens.emissive.copy(R6),K.houseLightLens.emissiveIntensity=0.35+2.25*L;else K.houseLightLens.color.setHex(5593180),K.houseLightLens.emissive.setHex(0),K.houseLightLens.emissiveIntensity=0}return{root:Q,lights:$,materials:K,ledMeta:E,applyState({envMode:k="day_open",screenEnabled:P=!1,screenHasVideo:L=!1,dmxState:I=null}){let T=k==="day_blackout",M=k==="night",z=I?.frontPars||[0.85,0.85,0.85,0.85],w=I?.backLeds||zZ[1].leds,f=I?.house||{dimmer:0,r:1,g:0.945,b:0.863},x=z.reduce((N0,Q0)=>N0+Math.max(0,Math.min(1,Q0??0)),0)/4,d=I?.activeChase?0.85:w.reduce((N0,Q0)=>{let z0=Math.max((Q0?.r??0)+(Q0?.w??0),(Q0?.g??0)+(Q0?.w??0),(Q0?.b??0)+(Q0?.w??0));return N0+Math.max(0,Math.min(1,Q0?.dimmer??0))*Math.min(1,z0)},0)/6,p=Math.max(x,d),u=Math.max(0,Math.min(1,f.dimmer??0)),a=Math.min(1,p*0.65+u*0.75),c=0.96+u*0.05,J0,Y0,H0,F0;if(k==="day_open")J0=0.24+u*0.16,Y0=0.94+u*0.1,$.hemiLight.color.setHex(16054008),$.hemiLight.groundColor.setHex(13157564),H0=0.34+u*0.22,F0=0.44+u*0.2;else if(T)J0=0.06+u*0.11,Y0=0.36,$.hemiLight.color.setHex(14542060),$.hemiLight.groundColor.setHex(6446938),H0=0.1+u*0.18,F0=0.2+u*0.24;else J0=0.07+u*0.11,Y0=0.8,$.hemiLight.color.setHex(9085636),$.hemiLight.groundColor.setHex(4870236),H0=0.1+u*0.18,F0=0.22+u*0.22;let s=1.38-u*0.42,U0=1.65-u*0.48,L0=1.25-p*0.22;if(O=s,D=U0,$.hemiLight.intensity=H0,$.cutawayFill.intensity=F0+(1-a)*0.06,T)$.outdoorSun.visible=!1,$.outdoorSun.intensity=0;else if(M)$.outdoorSun.visible=!0,$.outdoorSun.color.setHex(8168668),$.outdoorSun.intensity=0.2;else $.outdoorSun.visible=!0,$.outdoorSun.color.setHex(16774368),$.outdoorSun.intensity=1.85+u*0.35;for(let N0 of F)N0.fabricMesh.visible=T,N0.bottomBar.position.y=T?N0.closedBarY:N0.openBarY,N0.bottomBar.updateMatrix();if(M)K.foyerWall.color.setHex(13160152),K.foyerWall.emissive.setHex(3818064),K.foyerWall.emissiveIntensity=0.12;else if(T)K.foyerWall.color.setHex(14474968),K.foyerWall.emissive.setHex(16774368),K.foyerWall.emissiveIntensity=0.18;else K.foyerWall.color.setHex(15855593),K.foyerWall.emissive.setHex(16775146),K.foyerWall.emissiveIntensity=0.28;R(f,L0);for(let N0=0;N0<4;N0++)G(N0,z[N0]??0,s);if(!I?.activeChase)for(let N0=0;N0<6;N0++)_(N0,w[N0]||zZ[0].leds[N0],U0);if(!P)E.displayMesh.material=K.ledScreenOffMat,$.ledScreenLight.visible=!1,$.ledScreenLight.intensity=0;else if(!L)E.displayMesh.material=K.ledScreenStandbyMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=3.5;else E.displayMesh.material=K.ledScreenHoleMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=7.5;return{exposure:c,envIntensity:J0,backgroundIntensity:Y0,hdriKey:M?"night":"day",hdriRotationY:M?0.35:-0.65}},applyChase(k,P){let L=D;if(k==="chase_wave")for(let I=0;I<6;I++){let T=P*2.1-I*0.65,M=0.5+0.5*Math.sin(T);_(I,{dimmer:0.35+0.65*M,r:0.08+0.52*M,g:0.25+0.22*(1-M),b:1,w:0.05+0.12*M},L)}else if(k==="chase_runner"){let I=(P*2.8%6+6)%6;for(let T=0;T<6;T++){let M=Math.min(Math.abs(T-I),6-Math.abs(T-I)),z=Math.max(0.08,1-M*0.65);_(T,{dimmer:z,r:1,g:0.48*z+0.12,b:0.08,w:0.45*z*z},L)}}else if(k==="chase_spectrum")for(let I=0;I<6;I++){let T=((P*0.18+I/6)%1+1)%1;R6.setHSL(T,0.92,0.52),_(I,{dimmer:1,r:R6.r,g:R6.g,b:R6.b,w:0.04},L)}else if(k==="chase_pulse"){let I=0.5+0.5*Math.sin(P*2.2),T=0.5+0.5*Math.sin(P*2.2+Math.PI);for(let M=0;M<6;M++){let z=M%2===0?I:T;_(M,{dimmer:0.35+0.65*z,r:0.92*z+0.08,g:0.25*(1-z),b:0.95*(1-z)+0.18,w:0.18*z},L)}}},updateVisibility(k){let P=N$(k,H),L=P.negZ&&!W.visible||P.posZ&&!N.visible||P.posX&&!Y.visible||P.negX&&!q.visible||P.roof&&!X.visible;if(q.visible=P.negX,Y.visible=P.posX,W.visible=P.negZ,N.visible=P.posZ,X.visible=P.roof,$.cutawayFill){if($.cutawayFill.visible=!P.inside,!P.inside)$.cutawayFill.position.set(P.nx*16,15,P.nz*16)}return V={inside:P.inside,posX:P.posX,negX:P.negX,posZ:P.posZ,negZ:P.negZ,roof:P.roof},L},getCutawayState(){return{...V}},dispose(){W$(Q)}}}};var QJ=[k5,B5];function C5(J){return QJ.find((Q)=>Q.id===J)||QJ[0]}var x6=100,SF=380,P5="20261231-hall2-cutaway-ground",jF={day:`./assets/hdri/day.hdr?v=${P5}`,night:`./assets/hdri/night.hdr?v=${P5}`},E7=14,F7=75;function yF(J){if(J==="auditorium")return`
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
  `}function kZ(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function vF(J){if(!J)return 0;if(/^\d+$/.test(J))return parseInt(J,10);let Q=0,$=J.match(/(\d+)h/i),K=J.match(/(\d+)m/i),Z=J.match(/(\d+)s/i);if($)Q+=parseInt($[1],10)*3600;if(K)Q+=parseInt(K[1],10)*60;if(Z)Q+=parseInt(Z[1],10);return Q}function A5(J){let Q=(J||"").trim();if(!Q)return null;if(/^[A-Za-z0-9_-]{11}$/.test(Q))return{videoId:Q,startSeconds:0};let $;try{$=new URL(Q.startsWith("http://")||Q.startsWith("https://")?Q:`https://${Q}`)}catch{return null}let K=$.hostname.replace(/^www\./i,"").toLowerCase(),Z=vF($.searchParams.get("t")||$.searchParams.get("start")),U="";if(K==="youtu.be")U=$.pathname.split("/").filter(Boolean)[0]||"";else if(K==="youtube.com"||K==="m.youtube.com"||K==="music.youtube.com"||K==="youtube-nocookie.com")if($.pathname==="/watch")U=$.searchParams.get("v")||"";else{let q=$.pathname.split("/").filter(Boolean);if(q.length>=2&&["embed","live","shorts","v"].includes(q[0]))U=q[1]}if(!/^[A-Za-z0-9_-]{11}$/.test(U))return null;return{videoId:U,startSeconds:Z}}function T5(J){return 1-Math.pow(1-J,3)}function fF(J){return-(Math.cos(Math.PI*J)-1)/2}function xF(J,Q,$){let K=(Z)=>Math.max(0,Math.min(255,Math.round(Z*255)));return"#"+[K(J),K(Q),K($)].map((Z)=>Z.toString(16).padStart(2,"0")).join("")}function w5(J){let Q=(J?.backPresets||[]).find((K)=>K.id==="white")||J?.backPresets?.[0],$=J?.houseColorPresets?.[0]||{r:1,g:0.945,b:0.863};return{frontPreset:null,backPreset:Q?.id||"white",activeChase:null,chaseStartTime:0,chaseFrozen:!1,chaseFrozenSec:0,frontTarget:"all",backTarget:"all",frontPars:[0.85,0.85,0.85,0.85],backLeds:Q?Q.leds.map((K)=>({...K})):Array.from({length:6},()=>({dimmer:1,r:0,g:0,b:0,w:1})),house:{dimmer:0,r:$.r,g:$.g,b:$.b}}}function S5(){return{stageDimmer:1,houseDimmer:0}}function bF(J){if(J==="worship")return"stage";if(J==="inspect")return"house";if(J==="studio")return"both";return null}function j5(){let J=document.getElementById("scene-canvas"),Q=document.getElementById("css3d-layer"),$=document.getElementById("camera-cut-veil");if(!J){kZ("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let K;try{K=new FZ({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1})}catch(j){kZ(`Ваш браузер не поддерживает WebGL: ${j?.message||j}`);return}K.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),K.setSize(window.innerWidth,window.innerHeight),K.setClearColor(723981,1),K.outputColorSpace=O6,K.toneMapping=AQ,K.shadowMap.enabled=!0,K.shadowMap.type=zQ,K.shadowMap.autoUpdate=!1,K.shadowMap.needsUpdate=!0;let Z=new zJ,U=new h7(723981,0.022);Z.background=null,Z.fog=U;let q=new zJ,Y=new E9(33,window.innerWidth/window.innerHeight,0.1*x6,180*x6),W=Q?new MZ({element:Q}):null;if(W)W.setSize(window.innerWidth,window.innerHeight);let N=new s7(K),X=N.fromScene(new DZ,0.04).texture;Z.environment=X,N.dispose();let F=new VZ,E={day:null,night:null},O={day:null,night:null},D="day",V=-0.65,H=1;function G(){if(!y0)return;if(y0.hasHdri){Z.fog=null;let j=E[D];if(j){if(Z.environment=j,Z.background=j,Z.backgroundIntensity=H,Z.backgroundRotation)Z.backgroundRotation.y=V;if(Z.environmentRotation)Z.environmentRotation.y=V}else Z.environment=X,Z.background=null,_(D)}else{if(Z.fog=U,Z.fog.density=y0.fogDensity??0.022,Z.environment=X,Z.background=null,Z.backgroundRotation)Z.backgroundRotation.y=0;if(Z.environmentRotation)Z.environmentRotation.y=0}}function _(j){if(E[j])return Promise.resolve(E[j]);if(O[j])return O[j];let b=jF[j];if(!b)return Promise.resolve(null);return O[j]=new Promise((o)=>{F.load(b,(g0)=>{if(g0.mapping=iJ,E[j]=g0,y0?.hasHdri&&D===j)G(),K.shadowMap.needsUpdate=!0,M0(3);o(g0)},void 0,(g0)=>{console.warn(`Failed to load HDRI "${j}"`,g0),O[j]=null,o(null)})}),O[j]}let R=new E9(33,window.innerWidth/window.innerHeight,0.1,180);R.rotation.order="YXZ";let k=new GZ(R,J);k.enableDamping=!0,k.dampingFactor=0.08,k.rotateSpeed=0.72,k.zoomSpeed=0.85,k.panSpeed=0.7,k.maxPolarAngle=Math.PI*0.495,k.autoRotate=!1;let P=document.getElementById("hall-title"),L=document.getElementById("hall-subtitle"),I=document.getElementById("hall-count-label"),T=document.getElementById("hall-menu-count"),M=document.getElementById("btn-hall-menu"),z=document.getElementById("hall-menu"),w=document.getElementById("hall-menu-list"),f=document.getElementById("hall-switcher"),x=document.getElementById("camera-preset-grid"),d=document.getElementById("section-windows"),p=document.querySelectorAll("[data-env-mode]"),u=document.getElementById("section-dmx"),a=document.querySelectorAll("[data-dmx-tab]"),c=document.querySelectorAll("[data-dmx-pane]"),J0=document.getElementById("dot-front"),Y0=document.getElementById("dot-back"),H0=document.getElementById("dot-house"),F0=document.getElementById("front-presets-grid"),s=document.getElementById("back-presets-grid"),U0=document.getElementById("back-chases-grid"),L0=document.getElementById("front-par-selector"),N0=document.getElementById("back-led-selector"),Q0=document.getElementById("slider-front-dim"),z0=document.getElementById("val-front-dim"),l0=document.getElementById("slider-back-dim"),m0=document.getElementById("val-back-dim"),t=document.getElementById("slider-back-r"),O0=document.getElementById("val-back-r"),S=document.getElementById("slider-back-g"),k0=document.getElementById("val-back-g"),E0=document.getElementById("slider-back-b"),j0=document.getElementById("val-back-b"),$0=document.getElementById("slider-back-w"),u0=document.getElementById("val-back-w"),_0=document.querySelectorAll("[data-house-dim]"),x0=document.getElementById("slider-house-dim"),v=document.getElementById("val-house-dim"),B=document.getElementById("house-color-presets"),n=document.getElementById("slider-house-r"),q0=document.getElementById("val-house-r"),W0=document.getElementById("slider-house-g"),e=document.getElementById("val-house-g"),i0=document.getElementById("slider-house-b"),P0=document.getElementById("val-house-b"),A0=document.getElementById("section-simple-lights"),t0=document.querySelectorAll("[data-simple-stage]"),D0=document.getElementById("slider-simple-stage"),C0=document.getElementById("val-simple-stage"),Z8=document.querySelectorAll("[data-simple-house]"),r0=document.getElementById("slider-simple-house"),b0=document.getElementById("val-simple-house"),$8=document.getElementById("section-led-screen"),e0=document.querySelectorAll("[data-screen-power]"),_8=document.getElementById("screen-controls"),h=document.getElementById("led-url-form"),G0=document.getElementById("led-youtube-url"),Z0=document.getElementById("led-playback-row"),K0=document.getElementById("btn-led-playpause"),T0=document.getElementById("btn-led-mute"),w0=document.getElementById("led-url-status"),Q8=document.getElementById("aspect-mask-overlay"),P8=document.getElementById("camera-rig-dock"),w8=document.getElementById("rig-fov-slider"),F8=document.getElementById("rig-fov-val"),F9=document.getElementById("btn-rig-reset"),O9=document.querySelectorAll("[data-rig-action]"),U6=document.getElementById("hud-footer"),h8=document.getElementById("anim-status-pill"),V9=document.getElementById("anim-status-text"),k9=document.getElementById("btn-reset"),q6=document.getElementById("btn-toggle-panel"),q9=document.getElementById("control-panel"),y0=null,x8=null,_9="hero",I8="orbit",d9="day_open",I0=w5(null),v8=S5(),s8=!1,H9=null,h9=0,C=!0,g=!0,i=null,l=null,m=null,X0=0,V0=0,S0=!1,f0=0,c0=0,o0=null,n0=0,s0=null,B0={active:!1,frozen:!1,shotIndex:0,shotStartTime:0,fadeStartTime:-1},H8=null,L8=!1,K8=0,d0=0,V8=!1,E8=14,u8=new A,T9=new A,S8=new A,w9=new A,O8=new A,i8=new A,e8=new A(0,1,0);function M0(j=2){if(K8=Math.max(K8,j),H8===null)H8=requestAnimationFrame(H$)}function a0(){if(!x8)return;if(x8.updateVisibility(R.position))K.shadowMap.needsUpdate=!0}function G8(j){if(!z||!M)return;z.classList.toggle("is-closed",!j),M.setAttribute("aria-expanded",String(j))}function o8(j){if($)$.style.opacity=j>0.004?j.toFixed(3):"0"}function a8(j,b=""){if(!w0)return;w0.textContent=j,w0.classList.toggle("is-error",b==="error"),w0.classList.toggle("is-ok",b==="ok")}function I9(){return Boolean(x8?.applyChase&&y0?.hasDmxConsole&&I0.activeChase&&!I0.chaseFrozen)}function L9(){let j=Math.round(R.fov);if(w8)w8.value=String((E7+F7-R.fov).toFixed(1));if(F8)F8.textContent=`${j}°`}function S9(){let j=I8==="camera"&&!B0.active,b=I8==="camera"||B0.active;if(k.enabled=!j&&!B0.active,J.classList.toggle("is-camera-mode",j),Q8)Q8.classList.toggle("is-hidden",!b);if(P8)P8.classList.toggle("is-hidden",!j);if(U6)U6.classList.toggle("is-hidden",j||B0.active);L9()}function B9(j,b){if(S8.subVectors(b,j),S8.lengthSq()<0.00000001)return;S8.normalize(),V0=j8.clamp(Math.asin(j8.clamp(S8.y,-0.99,0.99)),-1.25,1.25),X0=Math.atan2(-S8.x,-S8.z)}function d8(){R.rotation.order="YXZ",R.rotation.set(V0,X0,0),O8.set(0,0,-1).applyEuler(R.rotation).normalize(),k.target.copy(R.position).addScaledVector(O8,5),R.updateMatrixWorld()}function l8(j){let b=y0?.cameraBounds;if(!b)return;j.x=j8.clamp(j.x,b.xMin,b.xMax),j.z=j8.clamp(j.z,b.zMin,b.zMax);let o=j.x<b.prosceniumX?b.yMaxBs:b.yMaxAud;j.y=j8.clamp(j.y,b.yMin,o)}function J9(j,b){if(!j||I8!=="camera"||B0.active)return;let o=2.4,g0=1.65,N8=0.95,k8=0.72,b8=24;O8.set(-Math.sin(X0),0,-Math.cos(X0)).normalize(),i8.crossVectors(O8,e8).normalize();let R8=!1;if(j==="forward")R.position.addScaledVector(O8,o*b),l8(R.position),R8=!0;else if(j==="back")R.position.addScaledVector(O8,-o*b),l8(R.position),R8=!0;else if(j==="left")R.position.addScaledVector(i8,-o*b),l8(R.position),R8=!0;else if(j==="right")R.position.addScaledVector(i8,o*b),l8(R.position),R8=!0;else if(j==="up")R.position.y+=g0*b,l8(R.position),R8=!0;else if(j==="down")R.position.y-=g0*b,l8(R.position),R8=!0;else if(j==="pan_left")X0+=N8*b,R8=!0;else if(j==="pan_right")X0-=N8*b,R8=!0;else if(j==="tilt_up")V0=j8.clamp(V0+k8*b,-1.25,1.25),R8=!0;else if(j==="tilt_down")V0=j8.clamp(V0-k8*b,-1.25,1.25),R8=!0;else if(j==="zoom_in")R.fov=j8.clamp(R.fov-b8*b,E7,F7),R.updateProjectionMatrix(),L9(),R8=!0;else if(j==="zoom_out")R.fov=j8.clamp(R.fov+b8*b,E7,F7),R.updateProjectionMatrix(),L9(),R8=!0;if(R8)d8(),a0(),N9(),M0(2)}function Y9(){if(l){try{l.src="about:blank"}catch{}l=null}if(i)q.remove(i),i=null}function N9(){if(!i)return;let j=x8?.ledMeta,b=Boolean(s8&&H9&&j)&&R.position.x>j.screenX+0.05;i.visible=b}function j9(){let j=x8?.ledMeta;if(!W||!j||!s8||!H9){Y9();return}let b=h9>0?`&start=${h9}`:"",o=`https://www.youtube.com/embed/${H9}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${H9}&enablejsapi=1${b}`;if(i&&l&&l.dataset.embedUrl===o){N9();return}Y9();let g0=document.createElement("div");g0.style.width="960px",g0.style.height="540px",g0.style.background="#05070a",g0.style.overflow="hidden",g0.style.pointerEvents="none";let N8=document.createElement("iframe");N8.style.width="960px",N8.style.height="540px",N8.style.border="0",N8.style.display="block",N8.style.pointerEvents="none",N8.dataset.embedUrl=o,N8.src=o,N8.setAttribute("title","LED Screen YouTube Video"),N8.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),N8.setAttribute("allow","accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"),N8.setAttribute("allowfullscreen",""),g0.appendChild(N8);let k8=new RZ(g0);k8.position.set((j.screenX+0.058)*x6,j.screenCenterY*x6,0),k8.rotation.y=Math.PI/2;let b8=j.screenW*x6/960,R8=j.screenH*x6/540;k8.scale.set(b8,R8,1),q.add(k8),i=k8,l=N8,C=!0,g=!0,Q9(),N9()}function M6(j){if(!l||!l.contentWindow)return;try{l.contentWindow.postMessage(JSON.stringify({event:"command",func:j,args:[]}),"*")}catch{}}function Q9(){if(K0)K0.textContent=C?"Пауза":"Пуск",K0.classList.toggle("active",!C);if(T0)T0.textContent=g?"Звук: Выкл":"Звук: Вкл",T0.classList.toggle("active",!g)}function Y6(){if(e0.forEach((j)=>{let b=j.getAttribute("data-screen-power")==="on";j.classList.toggle("active",b===s8)}),_8)_8.classList.toggle("is-hidden",!s8);if(Z0)Z0.classList.toggle("is-hidden",!(s8&&H9));Q9()}function G9(){p.forEach((j)=>{j.classList.toggle("active",j.getAttribute("data-env-mode")===d9)})}function b6(j){a.forEach((b)=>{let o=b.getAttribute("data-dmx-tab")===j;b.classList.toggle("active",o),b.setAttribute("aria-selected",String(o))}),c.forEach((b)=>{b.classList.toggle("is-hidden",b.getAttribute("data-dmx-pane")!==j)})}function z6(){if(!y0)return;let j=Boolean(y0.hasDmxConsole);if(u)u.classList.toggle("is-hidden",!j);if(A0)A0.classList.toggle("is-hidden",j);if(!j){h6();return}if(F0)F0.innerHTML="",(y0.frontPresets||[]).forEach((b)=>{let o=document.createElement("button");o.type="button",o.className="chip",o.setAttribute("data-front-preset",b.id),o.textContent=b.label,o.addEventListener("click",()=>PJ(b.id)),F0.appendChild(o)});if(s)s.innerHTML="",(y0.backPresets||[]).forEach((b)=>{let o=document.createElement("button");o.type="button",o.className="chip",o.setAttribute("data-back-preset",b.id),o.textContent=b.label,o.addEventListener("click",()=>$J(b.id)),s.appendChild(o)});if(U0)U0.innerHTML="",(y0.backChases||[]).forEach((b)=>{let o=document.createElement("button");o.type="button",o.className="chip chip-anim",o.setAttribute("data-back-chase",b.id),o.textContent=b.label,o.addEventListener("click",()=>KJ(b.id)),U0.appendChild(o)});if(L0)L0.innerHTML="",["all",0,1,2,3].forEach((b)=>{let o=document.createElement("button");o.type="button",o.className="fixture-chip",o.setAttribute("data-front-target",String(b)),o.textContent=b==="all"?"Все":String(b+1),o.addEventListener("click",()=>{I0.frontTarget=b,W9()}),L0.appendChild(o)});if(N0)N0.innerHTML="",["all",0,1,2,3,4,5].forEach((b)=>{let o=document.createElement("button");o.type="button",o.className="fixture-chip",o.setAttribute("data-back-target",String(b)),o.textContent=b==="all"?"Все":String(b+1),o.addEventListener("click",()=>{I0.backTarget=b,W9()}),N0.appendChild(o)});if(B)B.innerHTML="",(y0.houseColorPresets||[]).forEach((b)=>{let o=document.createElement("button");o.type="button",o.className="swatch-btn",o.setAttribute("data-house-color",b.id),o.innerHTML=`<span class="swatch-dot" style="background:${xF(b.r,b.g,b.b)}"></span><span>${b.label}</span>`,o.addEventListener("click",()=>{o9({r:b.r,g:b.g,b:b.b})}),B.appendChild(o)});W9()}function W9(){if(!y0?.hasDmxConsole)return;let j=I0.frontPars.some((B8)=>B8>0.002),b=Boolean(I0.activeChase)||I0.backLeds.some((B8)=>(B8.dimmer??0)>0.002&&(B8.r??0)+(B8.g??0)+(B8.b??0)+(B8.w??0)>0.002),o=(I0.house.dimmer??0)>0.002&&(I0.house.r??0)+(I0.house.g??0)+(I0.house.b??0)>0.002;if(J0)J0.classList.toggle("is-on",j);if(Y0)Y0.classList.toggle("is-on",b);if(H0)H0.classList.toggle("is-on",o);F0?.querySelectorAll("[data-front-preset]").forEach((B8)=>{B8.classList.toggle("active",B8.getAttribute("data-front-preset")===I0.frontPreset)}),s?.querySelectorAll("[data-back-preset]").forEach((B8)=>{B8.classList.toggle("active",!I0.activeChase&&B8.getAttribute("data-back-preset")===I0.backPreset)}),U0?.querySelectorAll("[data-back-chase]").forEach((B8)=>{B8.classList.toggle("active",B8.getAttribute("data-back-chase")===I0.activeChase)}),L0?.querySelectorAll("[data-front-target]").forEach((B8)=>{B8.classList.toggle("active",B8.getAttribute("data-front-target")===String(I0.frontTarget))});let g0=I0.frontTarget==="all"?Math.round(I0.frontPars.reduce((B8,G7)=>B8+G7,0)/Math.max(1,I0.frontPars.length)*100):Math.round((I0.frontPars[I0.frontTarget]??0)*100);if(Q0)Q0.value=String(g0);if(z0)z0.textContent=`${g0}%`;N0?.querySelectorAll("[data-back-target]").forEach((B8)=>{B8.classList.toggle("active",B8.getAttribute("data-back-target")===String(I0.backTarget))});let N8=I0.backTarget==="all"?0:I0.backTarget,k8=I0.backLeds[N8]||{dimmer:1,r:0,g:0,b:0,w:1},b8=Math.round((k8.dimmer??0)*100),R8=Math.round((k8.r??0)*255),p6=Math.round((k8.g??0)*255),m6=Math.round((k8.b??0)*255),H7=Math.round((k8.w??0)*255);if(l0)l0.value=String(b8);if(m0)m0.textContent=`${b8}%`;if(t)t.value=String(R8);if(O0)O0.textContent=String(R8);if(S)S.value=String(p6);if(k0)k0.textContent=String(p6);if(E0)E0.value=String(m6);if(j0)j0.textContent=String(m6);if($0)$0.value=String(H7);if(u0)u0.textContent=String(H7);let a9=Math.round((I0.house.dimmer??0)*100),LZ=Math.round((I0.house.r??1)*255),BZ=Math.round((I0.house.g??0.945)*255),CZ=Math.round((I0.house.b??0.863)*255);if(x0)x0.value=String(a9);if(v)v.textContent=`${a9}%`;if(n)n.value=String(LZ);if(q0)q0.textContent=String(LZ);if(W0)W0.value=String(BZ);if(e)e.textContent=String(BZ);if(i0)i0.value=String(CZ);if(P0)P0.textContent=String(CZ);_0.forEach((B8)=>{let G7=parseFloat(B8.getAttribute("data-house-dim")||"0");B8.classList.toggle("active",Math.abs(I0.house.dimmer-G7)<0.02)}),B?.querySelectorAll("[data-house-color]").forEach((B8)=>{let G7=B8.getAttribute("data-house-color"),r7=(y0.houseColorPresets||[]).find((m5)=>m5.id===G7),p5=r7&&Math.abs(r7.r-I0.house.r)<0.015&&Math.abs(r7.g-I0.house.g)<0.015&&Math.abs(r7.b-I0.house.b)<0.015;B8.classList.toggle("active",Boolean(p5))})}function h6(){let j=Math.round((v8.stageDimmer??0)*100),b=Math.round((v8.houseDimmer??0)*100);if(D0)D0.value=String(j);if(C0)C0.textContent=`${j}%`;if(r0)r0.value=String(b);if(b0)b0.textContent=`${b}%`;t0.forEach((o)=>{let g0=parseFloat(o.getAttribute("data-simple-stage")||"0");o.classList.toggle("active",Math.abs(v8.stageDimmer-g0)<0.02)}),Z8.forEach((o)=>{let g0=parseFloat(o.getAttribute("data-simple-house")||"0");o.classList.toggle("active",Math.abs(v8.houseDimmer-g0)<0.02)})}function c8({rebuildShadows:j=!0}={}){if(!y0||!x8)return;let b=Boolean(s8&&H9&&y0.hasLedScreen),o=y0.hasDmxConsole?x8.applyState({envMode:d9,screenEnabled:Boolean(s8&&y0.hasLedScreen),screenHasVideo:b,dmxState:I0}):x8.applyState({stageDimmer:v8.stageDimmer,houseDimmer:v8.houseDimmer});if(o){if(K.toneMappingExposure=o.exposure,Z.environmentIntensity=o.envIntensity,y0.hasHdri)D=o.hdriKey||"day",V=o.hdriRotationY??0,H=o.backgroundIntensity??1;G()}if(I0.activeChase&&x8.applyChase&&y0.hasDmxConsole){let g0=I0.chaseFrozen?I0.chaseFrozenSec:(performance.now()-I0.chaseStartTime)/1000;x8.applyChase(I0.activeChase,g0)}if(j9(),Y6(),j)K.shadowMap.needsUpdate=!0;M0(3)}function PJ(j){let b=(y0?.frontPresets||[]).find((o)=>o.id===j);if(!b)return;I0.frontPreset=b.id,I0.frontPars=[...b.values],W9(),c8({rebuildShadows:!1})}function i9(j,b){let o=j8.clamp(b,0,1);if(I0.frontPreset=null,j==="all")I0.frontPars=[o,o,o,o];else{let g0=Math.max(0,Math.min(3,Number(j)));I0.frontPars[g0]=o}W9(),c8({rebuildShadows:!1})}function $J(j){let b=(y0?.backPresets||[]).find((o)=>o.id===j);if(!b)return;I0.backPreset=b.id,I0.activeChase=null,I0.chaseFrozen=!1,I0.backLeds=b.leds.map((o)=>({...o})),W9(),c8({rebuildShadows:!1})}function KJ(j,b=!1,o=null){if(!j){I0.activeChase=null,I0.chaseFrozen=!1,W9(),c8({rebuildShadows:!1});return}if(I0.activeChase===j&&!b&&o===null){I0.activeChase=null,I0.chaseFrozen=!1,W9(),c8({rebuildShadows:!1});return}I0.backPreset=null,I0.activeChase=j,I0.chaseFrozen=Boolean(b),I0.chaseFrozenSec=o!==null?o:0,I0.chaseStartTime=o!==null?performance.now()-o*1000:performance.now(),W9(),c8({rebuildShadows:!1})}function k6(j,b){I0.backPreset=null,I0.activeChase=null,I0.chaseFrozen=!1;let o=(g0)=>{if(b.dimmer!==void 0)g0.dimmer=j8.clamp(b.dimmer,0,1);if(b.r!==void 0)g0.r=j8.clamp(b.r,0,1);if(b.g!==void 0)g0.g=j8.clamp(b.g,0,1);if(b.b!==void 0)g0.b=j8.clamp(b.b,0,1);if(b.w!==void 0)g0.w=j8.clamp(b.w,0,1)};if(j==="all")I0.backLeds.forEach(o);else{let g0=Math.max(0,Math.min(5,Number(j)));o(I0.backLeds[g0])}W9(),c8({rebuildShadows:!1})}function o9(j){if(j.dimmer!==void 0)I0.house.dimmer=j8.clamp(j.dimmer,0,1);if(j.r!==void 0)I0.house.r=j8.clamp(j.r,0,1);if(j.g!==void 0)I0.house.g=j8.clamp(j.g,0,1);if(j.b!==void 0)I0.house.b=j8.clamp(j.b,0,1);W9(),c8({rebuildShadows:!1})}function C9(j){if(j.stageDimmer!==void 0)v8.stageDimmer=j8.clamp(j.stageDimmer,0,1);if(j.houseDimmer!==void 0)v8.houseDimmer=j8.clamp(j.houseDimmer,0,1);h6(),c8({rebuildShadows:!1})}function AJ(){if(!x)return;if(x.querySelectorAll("[data-camera]").forEach((j)=>{let b=!B0.active&&j.getAttribute("data-camera")===_9;j.classList.toggle("active",b)}),m)m.classList.toggle("active",B0.active),m.setAttribute("aria-pressed",String(B0.active))}function ZJ(){if(!h8||!V9)return;let j=y0?.animationShots||[];if(!B0.active||j.length===0){h8.classList.add("is-hidden");return}let b=j[B0.shotIndex%j.length];V9.textContent=`${b.label} (${B0.shotIndex%j.length+1}/${j.length})`,h8.classList.remove("is-hidden")}function g6({clearVeil:j=!0}={}){if(!B0.active)return;if(B0.active=!1,B0.frozen=!1,B0.fadeStartTime=-1,j)o8(0);ZJ(),AJ(),S9()}function E$(j){let b=y0?.animationShots;if(!b||b.length===0){g6();return}let o=b[B0.shotIndex%b.length],g0=Math.max(1000,(o.duration||6)*1000),N8=j-B0.shotStartTime;if(N8>=g0)B0.shotIndex=(B0.shotIndex+1)%b.length,B0.shotStartTime=j,B0.fadeStartTime=j,o=b[B0.shotIndex],N8=0,ZJ();let k8=Math.max(1000,(o.duration||6)*1000),b8=Math.min(1,Math.max(0,N8/k8)),R8=o.type==="static"?0:fF(b8);if(S8.set(o.fromPos[0],o.fromPos[1],o.fromPos[2]),w9.set(o.toPos[0],o.toPos[1],o.toPos[2]),R.position.lerpVectors(S8,w9,R8),o.arcOffset){let a9=Math.sin(Math.PI*b8);R.position.x+=o.arcOffset[0]*a9,R.position.y+=o.arcOffset[1]*a9,R.position.z+=o.arcOffset[2]*a9}S8.set(o.fromTarget[0],o.fromTarget[1],o.fromTarget[2]),w9.set(o.toTarget[0],o.toTarget[1],o.toTarget[2]),k.target.lerpVectors(S8,w9,R8);let p6=o.fromFov+(o.toFov-o.fromFov)*R8;if(Math.abs(p6-R.fov)>0.0001)R.fov=p6,R.updateProjectionMatrix();let m6=0;if(B0.fadeStartTime>=0){let a9=(j-B0.fadeStartTime)/SF;if(a9<1)m6=Math.max(m6,(1-T5(Math.max(0,a9)))*0.85);else B0.fadeStartTime=-1}let H7=k8-N8;if(H7<180){let a9=1-Math.max(0,H7)/180;m6=Math.max(m6,a9*0.85)}o8(m6)}function _Z(j=0,b=null,o=!1){let g0=y0?.animationShots;if(!g0||g0.length===0)return;s0=null,o0=null,S0=!1,B0.active=!0,B0.frozen=Boolean(o),B0.shotIndex=(j%g0.length+g0.length)%g0.length;let N8=performance.now();if(b!==null&&Number.isFinite(b)){let k8=g0[B0.shotIndex],b8=Math.min(0.95,Math.max(0,b));B0.shotStartTime=N8-b8*k8.duration*1000,B0.fadeStartTime=-1,E$(N8),o8(0)}else B0.shotStartTime=N8,B0.fadeStartTime=N8,E$(N8);ZJ(),AJ(),S9(),M0(4)}function F$(j){if(!y0)return;let b=y0.cameraPresets[j]?j:y0.defaultPreset,o=y0.cameraPresets[b];if(!o)return;if(s0=null,o0=null,S0=!1,_9=b,I8=b==="hero"?"orbit":"camera",R.position.copy(o.pos),k.target.copy(o.target),R.fov=o.fov??33,R.updateProjectionMatrix(),I8==="camera")B9(R.position,o.target),d8();else k.update();a0(),N9(),AJ(),S9(),M0(3)}function o7(j){if(!y0)return;let b=y0.cameraPresets[j];if(!b)return;g6(),o0=null,S0=!1,_9=j,I8=j==="hero"?"orbit":"camera",AJ(),S9(),s0={startTime:performance.now(),duration:750,fromPos:R.position.clone(),toPos:b.pos.clone(),fromTarget:k.target.clone(),toTarget:b.target.clone(),fromFov:R.fov,toFov:b.fov??33},M0(4)}function y5(){if(I)I.textContent=`Залы · ${QJ.length}`;if(T)T.textContent=String(QJ.length);if(!w)return;w.innerHTML="";for(let j of QJ){let b=document.createElement("button");b.type="button",b.className="hall-option",b.setAttribute("role","menuitemradio"),b.setAttribute("data-hall-id",j.id),b.innerHTML=`
        <span class="hall-option-icon">${yF(j.iconType)}</span>
        <span class="hall-option-body">
          <span class="hall-option-title-row">
            <span class="hall-option-badge">${j.badge}</span>
            <span class="hall-option-name">${j.name}</span>
          </span>
          <span class="hall-option-meta">${j.meta}</span>
        </span>
        <span class="hall-option-check" aria-hidden="true">✓</span>
      `,b.addEventListener("click",()=>{if(G8(!1),!y0||y0.id!==j.id)O$(j.id,{updateUrl:!0})}),w.appendChild(b)}}function v5(j){if(!x||!y0)return;x.innerHTML="",m=null,Object.entries(y0.cameraPresets).forEach(([o,g0],N8)=>{let k8=document.createElement("button");if(k8.type="button",k8.className=!B0.active&&o===j?"chip active":"chip",k8.setAttribute("data-camera",o),k8.textContent=g0.label,k8.addEventListener("click",()=>{o7(o)}),x.appendChild(k8),N8===0&&y0.animationShots?.length){let b8=document.createElement("button");b8.type="button",b8.id="btn-animation",b8.className=B0.active?"chip chip-anim active":"chip chip-anim",b8.setAttribute("aria-pressed",String(B0.active)),b8.textContent="Анимация",b8.addEventListener("click",()=>{if(B0.active)if(g6(),I8==="camera")F$(_9);else M0(2);else _Z(0)}),x.appendChild(b8),m=b8}})}function O$(j,{camKey:b=null,lightKey:o=null,envKey:g0=null,updateUrl:N8=!1}={}){let k8=C5(j);if(s0=null,o0=null,S0=!1,g6(),Y9(),x8)x8.dispose(),x8=null;if(y0=k8,x8=y0.build(Z),Z.add(x8.root),k.minDistance=y0.controls?.minDistance??0.8,k.maxDistance=y0.controls?.maxDistance??32,P)P.textContent=y0.name;if(L)L.textContent=y0.subtitle;if(document.title=`${y0.name} — 3D-макет`,w)w.querySelectorAll("[data-hall-id]").forEach((R8)=>{let p6=R8.getAttribute("data-hall-id")===y0.id;R8.classList.toggle("active",p6),R8.setAttribute("aria-checked",String(p6))});if(d)d.classList.toggle("is-hidden",!y0.hasWindows);if($8)$8.classList.toggle("is-hidden",!y0.hasLedScreen);if(s8=!1,H9=null,h9=0,C=!0,g=!0,G0)G0.value="";if(a8(""),I0=w5(y0),v8=S5(),o==="house")I0.frontPars=[0,0,0,0],I0.frontPreset="off",I0.backPreset="off",I0.backLeds=I0.backLeds.map((R8)=>({...R8,dimmer:0})),I0.house.dimmer=1,v8={stageDimmer:0,houseDimmer:1};else if(o==="both")I0.house.dimmer=0.85,v8={stageDimmer:1,houseDimmer:0.85};z6();let b8=b&&y0.cameraPresets[b]?b:y0.defaultPreset;if(_9=b8,d9=g0&&["day_open","day_blackout","night"].includes(g0)?g0:"day_open",D=d9==="night"?"night":"day",y0.hasHdri)_("day"),_("night");if(v5(b8),G9(),c8({rebuildShadows:!0}),F$(b8),N8){let R8=new URL(window.location.href);R8.searchParams.set("hall",y0.id),R8.searchParams.delete("cam"),window.history.replaceState({},"",R8.toString())}}window.__HALL_STATS__=()=>({hallId:y0?y0.id:null,calls:K.info.render.calls,triangles:K.info.render.triangles,geometries:K.info.memory.geometries,textures:K.info.memory.textures,programs:K.info.programs?K.info.programs.length:0,pixelRatio:K.getPixelRatio(),hasCss3dIframe:Boolean(l),iframeSrc:l?l.src:null,iframeVisible:Boolean(i?.visible)}),window.__LIST_HALLS__=()=>QJ.map((j)=>({id:j.id,name:j.name,shortName:j.shortName})),window.__SWITCH_HALL__=(j,b={})=>O$(j,{updateUrl:!1,...b}),window.__SELECT_PRESET__=(j,b=!0)=>{if(g6(),b)F$(j);else o7(j)},window.__SET_CAMERA__=(j,b,o=35)=>{g6(),s0=null,I8="orbit",R.position.set(j[0],j[1],j[2]),k.target.set(b[0],b[1],b[2]),R.fov=o,R.updateProjectionMatrix(),k.update(),a0(),N9(),S9(),M0(3)},window.__SET_ENV_MODE__=(j)=>{if(!["day_open","day_blackout","night"].includes(j))return;d9=j,G9(),c8({rebuildShadows:!0})},window.__SET_FRONT_PRESET__=(j)=>PJ(j),window.__SET_FRONT_PAR__=(j,b)=>i9(j,b),window.__SET_BACK_PRESET__=(j)=>$J(j),window.__SET_BACK_CHASE__=(j,b=!1,o=0.8)=>KJ(j,b,o),window.__SET_BACK_LED__=(j,b)=>k6(j,b),window.__SET_HOUSE_LIGHT__=(j)=>o9(j),window.__SET_SIMPLE_LIGHT__=(j)=>C9(j),window.__GET_CUTAWAY_STATE__=()=>x8?.getCutawayState?x8.getCutawayState():null,window.__GET_DMX_STATE__=()=>y0?.hasDmxConsole?JSON.parse(JSON.stringify(I0)):{...v8},window.__SET_SCREEN__=(j,b="")=>{if(s8=Boolean(j),!s8)H9=null,h9=0,a8("");else if(b){let o=A5(b);if(o){if(H9=o.videoId,h9=o.startSeconds,G0)G0.value=b;a8(`Видео подключено: ${o.videoId}`,"ok")}else a8("Некорректная ссылка YouTube","error")}c8({rebuildShadows:!0})},window.__SET_ANIMATION__=(j,b=0,o=0.5,g0=!1)=>{if(!j){g6(),M0(2);return}_Z(b,o,g0)},window.__RIG_STEP__=(j,b=0.35)=>J9(j,b),window.__GET_RIG_STATE__=()=>({viewportMode:I8,preset:_9,pos:R.position.toArray(),target:k.target.toArray(),fov:R.fov,yaw:X0,pitch:V0,maskVisible:Q8?!Q8.classList.contains("is-hidden"):!1,dockVisible:P8?!P8.classList.contains("is-hidden"):!1,hdriLoaded:Boolean(E[D]),hdriKey:D,backgroundSet:Boolean(Z.background)}),window.__WAIT_HDRI__=()=>{if(!y0?.hasHdri)return Promise.resolve(!0);return _(D).then((j)=>Boolean(j))},window.__GET_CAM_POS__=()=>R.position.toArray(),y5();let TJ=new URLSearchParams(window.location.search),f5=TJ.get("hall")||QJ[0].id,x5=TJ.get("cam"),b5=TJ.get("light")||bF(TJ.get("mood")),h5=TJ.get("env");if(O$(f5,{camKey:x5,lightKey:b5,envKey:h5,updateUrl:!1}),TJ.get("clean")==="1")for(let j of["hud-header","control-panel","hud-footer"]){let b=document.getElementById(j);if(b)b.style.display="none"}if(M)M.addEventListener("click",(j)=>{j.stopPropagation();let b=z?.classList.contains("is-closed");G8(Boolean(b))});document.addEventListener("click",(j)=>{if(!f||!z||z.classList.contains("is-closed"))return;if(!f.contains(j.target))G8(!1)}),document.addEventListener("keydown",(j)=>{if(j.key==="Escape")G8(!1)}),k.addEventListener("start",()=>{if(I8!=="orbit")return;s0=null,g6(),L8=!0,M0(1)}),k.addEventListener("end",()=>{L8=!1,M0(1)}),k.addEventListener("change",()=>{if(I8==="orbit")M0(2)}),J.addEventListener("pointerdown",(j)=>{if(I8!=="camera"||B0.active||j.button!==0)return;s0=null,S0=!0,f0=j.clientX,c0=j.clientY;try{J.setPointerCapture(j.pointerId)}catch{}}),J.addEventListener("pointermove",(j)=>{if(I8==="camera"&&S0&&!B0.active){let b=j.clientX-f0,o=j.clientY-c0;f0=j.clientX,c0=j.clientY;let g0=R.fov/45*0.0032;X0+=b*g0,V0=j8.clamp(V0+o*g0,-1.25,1.25),d8(),N9(),M0(2);return}if(L8)M0(1)},{passive:!0});function IZ(j){if(!S0)return;if(S0=!1,j&&j.pointerId!==void 0)try{J.releasePointerCapture(j.pointerId)}catch{}}if(J.addEventListener("pointerup",IZ),J.addEventListener("pointercancel",IZ),J.addEventListener("wheel",(j)=>{if(I8==="camera"&&!B0.active){j.preventDefault(),s0=null,R.fov=j8.clamp(R.fov+j.deltaY*0.03,E7,F7),R.updateProjectionMatrix(),L9(),M0(2);return}M0(1)},{passive:!1}),O9.forEach((j)=>{let b=j.getAttribute("data-rig-action");if(!b)return;let o=(N8)=>{N8.preventDefault(),s0=null,o0=b,n0=performance.now(),j.classList.add("is-pressed"),J9(b,0.12),M0(2)},g0=()=>{if(o0===b)o0=null;j.classList.remove("is-pressed")};j.addEventListener("pointerdown",o),j.addEventListener("pointerup",g0),j.addEventListener("pointerleave",g0),j.addEventListener("pointercancel",g0)}),w8)w8.addEventListener("input",()=>{if(I8!=="camera"||B0.active)return;s0=null;let j=parseFloat(w8.value),b=Number.isFinite(j)?E7+F7-j:45;R.fov=j8.clamp(b,E7,F7),R.updateProjectionMatrix(),L9(),M0(2)});if(F9)F9.addEventListener("click",()=>{if(!y0)return;o7(_9)});if(p.forEach((j)=>{j.addEventListener("click",()=>{let b=j.getAttribute("data-env-mode");if(!b)return;d9=b,G9(),c8({rebuildShadows:!0})})}),a.forEach((j)=>{j.addEventListener("click",()=>{let b=j.getAttribute("data-dmx-tab");if(b)b6(b)})}),Q0)Q0.addEventListener("input",()=>{i9(I0.frontTarget,Number(Q0.value)/100)});let O7=(j,b,o)=>{if(!j)return;j.addEventListener("input",()=>{k6(I0.backTarget,{[b]:Number(j.value)/o})})};O7(l0,"dimmer",100),O7(t,"r",255),O7(S,"g",255),O7(E0,"b",255),O7($0,"w",255),_0.forEach((j)=>{j.addEventListener("click",()=>{o9({dimmer:parseFloat(j.getAttribute("data-house-dim")||"0")})})});let a7=(j,b,o)=>{if(!j)return;j.addEventListener("input",()=>{o9({[b]:Number(j.value)/o})})};if(a7(x0,"dimmer",100),a7(n,"r",255),a7(W0,"g",255),a7(i0,"b",255),t0.forEach((j)=>{j.addEventListener("click",()=>{C9({stageDimmer:parseFloat(j.getAttribute("data-simple-stage")||"0")})})}),D0)D0.addEventListener("input",()=>{C9({stageDimmer:Number(D0.value)/100})});if(Z8.forEach((j)=>{j.addEventListener("click",()=>{C9({houseDimmer:parseFloat(j.getAttribute("data-simple-house")||"0")})})}),r0)r0.addEventListener("input",()=>{C9({houseDimmer:Number(r0.value)/100})});if(e0.forEach((j)=>{j.addEventListener("click",()=>{let b=j.getAttribute("data-screen-power")==="on";if(s8===b)return;if(s8=b,!s8)a8("");c8({rebuildShadows:!0})})}),h)h.addEventListener("submit",(j)=>{j.preventDefault();let b=G0?.value||"",o=A5(b);if(!o){a8("Вставьте корректную ссылку YouTube или 11-символьный ID.","error");return}s8=!0,H9=o.videoId,h9=o.startSeconds,a8(`Воспроизводится: ${o.videoId}`,"ok"),c8({rebuildShadows:!0})});if(K0)K0.addEventListener("click",()=>{if(!l)return;C=!C,M6(C?"playVideo":"pauseVideo"),Q9()});if(T0)T0.addEventListener("click",()=>{if(!l)return;g=!g,M6(g?"mute":"unMute"),Q9()});if(k9)k9.addEventListener("click",()=>{if(!y0)return;o7(y0.defaultPreset)});if(q6&&q9)q6.addEventListener("click",()=>{let j=q9.classList.toggle("is-collapsed");q6.setAttribute("aria-expanded",String(!j))});J.addEventListener("webglcontextlost",(j)=>{if(j.preventDefault(),H8!==null)cancelAnimationFrame(H8),H8=null;kZ("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function g5(){let{innerWidth:j,innerHeight:b}=window;if(R.aspect=j/b,R.updateProjectionMatrix(),K.setSize(j,b),W)W.setSize(j,b);M0(2)}window.addEventListener("resize",g5);function H$(j){if(H8=null,V8&&j-d0<E8){H8=requestAnimationFrame(H$);return}if(d0=j,o0&&I8==="camera"&&!B0.active){let g0=Math.min(0.08,Math.max(0.008,(j-n0)/1000));n0=j,J9(o0,g0)}if(B0.active){if(!B0.frozen)E$(j)}else if(s0){let g0=Math.min(1,(j-s0.startTime)/s0.duration),N8=T5(g0);R.position.lerpVectors(s0.fromPos,s0.toPos,N8),k.target.lerpVectors(s0.fromTarget,s0.toTarget,N8);let k8=s0.fromFov+(s0.toFov-s0.fromFov)*N8;if(Math.abs(k8-R.fov)>0.0001)R.fov=k8,R.updateProjectionMatrix(),L9();if(I8==="camera")B9(R.position,k.target),d8();if(g0>=1)s0=null}let b=I9();if(b)x8.applyChase(I0.activeChase,(j-I0.chaseStartTime)/1000);if(u8.copy(R.position),T9.copy(k.target),B0.active)R.lookAt(k.target),R.updateMatrixWorld();else if(I8==="camera"){if(!s0)d8()}else k.update();if(a0(),N9(),K.render(Z,R),W&&i)Y.position.copy(R.position).multiplyScalar(x6),Y.quaternion.copy(R.quaternion),Y.fov=R.fov,Y.aspect=R.aspect,Y.near=R.near*x6,Y.far=R.far*x6,Y.updateProjectionMatrix(),W.render(q,Y);if(!V8){V8=!0;let g0=document.getElementById("loading-overlay");if(g0)g0.classList.add("is-hidden")}let o=!B0.active&&I8==="orbit"&&(u8.distanceToSquared(R.position)>0.0000001||T9.distanceToSquared(k.target)>0.0000001);if(K8>0)K8-=1;if(B0.active&&!B0.frozen||s0||o0||b||o||K8>0)H8=requestAnimationFrame(H$)}M0(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",j5);else j5();

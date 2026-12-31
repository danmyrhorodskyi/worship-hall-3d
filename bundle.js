var XU="172",a6={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},r6={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},EU=0,r$=1,FU=2;var t$=1,BQ=2,X6=3,t6=0,w9=1,K9=2,E6=0,j7=1,e$=2,JK=3,QK=4,OU=5,nJ=100,HU=101,GU=102,DU=103,VU=104,RU=200,MU=201,zU=202,kU=203,_U=204,IU=205,LU=206,BU=207,CU=208,PU=209,AU=210,TU=211,wU=212,SU=213,jU=214,CQ=0,PQ=1,AQ=2,y7=3,TQ=4,wQ=5,SQ=6,jQ=7,yU=0,vU=1,fU=2,f6=0,xU=1,bU=2,hU=3,yQ=4,gU=5,pU=6,mU=7;var sJ=301,FJ=302,iJ=303,vQ=304,v7=306,f7=1000,OJ=1001,uU=1002,oJ=1003,dU=1004;var x7=1005;var F6=1006,fQ=1007;var aJ=1008;var e6=1009,lU=1010,cU=1011,b7=1012,$K=1013,rJ=1014,s9=1015,O6=1016,KK=1017,ZK=1018,tJ=1020,nU=35902,sU=1021,iU=1022,H6=1023,oU=1024,aU=1025,xQ=1026,h7=1027,rU=1028,UK=1029,tU=1030,qK=1031;var YK=1033,bQ=33776,hQ=33777,gQ=33778,pQ=33779,NK=35840,WK=35841,XK=35842,EK=35843,FK=36196,OK=37492,HK=37496,GK=37808,DK=37809,VK=37810,RK=37811,MK=37812,zK=37813,kK=37814,_K=37815,IK=37816,LK=37817,BK=37818,CK=37819,PK=37820,AK=37821,mQ=36492,TK=36494,wK=36495,eU=36283,SK=36284,jK=36285,yK=36286;var J1=3201;var Q1=0,$1=1,HJ="",G6="srgb",GJ="srgb-linear",vK="linear",v8="srgb";var K1=512,Z1=513,U1=514,fK=515,q1=516,Y1=517,N1=518,W1=519;var xK="300 es",X1=2000;class x6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let K=this._listeners[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,U=K.length;Z<U;Z++)K[Z].call(this,J);J.target=null}}}var I9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gZ=1234567,L7=Math.PI/180,XJ=180/Math.PI;function DJ(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(I9[J&255]+I9[J>>8&255]+I9[J>>16&255]+I9[J>>24&255]+"-"+I9[Q&255]+I9[Q>>8&255]+"-"+I9[Q>>16&15|64]+I9[Q>>24&255]+"-"+I9[$&63|128]+I9[$>>8&255]+"-"+I9[$>>16&255]+I9[$>>24&255]+I9[K&255]+I9[K>>8&255]+I9[K>>16&255]+I9[K>>24&255]).toLowerCase()}function W8(J,Q,$){return Math.max(Q,Math.min($,J))}function bK(J,Q){return(J%Q+Q)%Q}function e5(J,Q,$,K,Z){return K+(J-Q)*(Z-K)/($-Q)}function Jq(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function B7(J,Q,$){return(1-$)*J+$*Q}function Qq(J,Q,$,K){return B7(J,Q,1-Math.exp(-$*K))}function $q(J,Q=1){return Q-Math.abs(bK(J,Q*2)-Q)}function Kq(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function Zq(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function Uq(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function qq(J,Q){return J+Math.random()*(Q-J)}function Yq(J){return J*(0.5-Math.random())}function Nq(J){if(J!==void 0)gZ=J;let Q=gZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function Wq(J){return J*L7}function Xq(J){return J*XJ}function Eq(J){return(J&J-1)===0&&J!==0}function Fq(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function Oq(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function Hq(J,Q,$,K,Z){let{cos:U,sin:q}=Math,Y=U($/2),W=q($/2),N=U((Q+K)/2),X=q((Q+K)/2),F=U((Q-K)/2),E=q((Q-K)/2),O=U((K-Q)/2),V=q((K-Q)/2);switch(Z){case"XYX":J.set(Y*X,W*F,W*E,Y*N);break;case"YZY":J.set(W*E,Y*X,W*F,Y*N);break;case"ZXZ":J.set(W*F,W*E,Y*X,Y*N);break;case"XZX":J.set(Y*X,W*V,W*O,Y*N);break;case"YXY":J.set(W*O,Y*X,W*V,Y*N);break;case"ZYZ":J.set(W*V,W*O,Y*X,Y*N);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function uJ(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function T9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var T8={DEG2RAD:L7,RAD2DEG:XJ,generateUUID:DJ,clamp:W8,euclideanModulo:bK,mapLinear:e5,inverseLerp:Jq,lerp:B7,damp:Qq,pingpong:$q,smoothstep:Kq,smootherstep:Zq,randInt:Uq,randFloat:qq,randFloatSpread:Yq,seededRandom:Nq,degToRad:Wq,radToDeg:Xq,isPowerOfTwo:Eq,ceilPowerOfTwo:Fq,floorPowerOfTwo:Oq,setQuaternionFromProperEuler:Hq,normalize:T9,denormalize:uJ};class R0{constructor(J=0,Q=0){R0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=W8(this.x,J.x,Q.x),this.y=W8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=W8(this.x,J,Q),this.y=W8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(W8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(W8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,U=this.y-J.y;return this.x=Z*$-U*K+J.x,this.y=Z*K+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Y8{constructor(J,Q,$,K,Z,U,q,Y,W){if(Y8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,q,Y,W)}set(J,Q,$,K,Z,U,q,Y,W){let N=this.elements;return N[0]=J,N[1]=K,N[2]=q,N[3]=Q,N[4]=Z,N[5]=Y,N[6]=$,N[7]=U,N[8]=W,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],q=$[3],Y=$[6],W=$[1],N=$[4],X=$[7],F=$[2],E=$[5],O=$[8],V=K[0],D=K[3],H=K[6],G=K[1],_=K[4],R=K[7],k=K[2],C=K[5],L=K[8];return Z[0]=U*V+q*G+Y*k,Z[3]=U*D+q*_+Y*C,Z[6]=U*H+q*R+Y*L,Z[1]=W*V+N*G+X*k,Z[4]=W*D+N*_+X*C,Z[7]=W*H+N*R+X*L,Z[2]=F*V+E*G+O*k,Z[5]=F*D+E*_+O*C,Z[8]=F*H+E*R+O*L,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],q=J[5],Y=J[6],W=J[7],N=J[8];return Q*U*N-Q*q*W-$*Z*N+$*q*Y+K*Z*W-K*U*Y}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],q=J[5],Y=J[6],W=J[7],N=J[8],X=N*U-q*W,F=q*Y-N*Z,E=W*Z-U*Y,O=Q*X+$*F+K*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/O;return J[0]=X*V,J[1]=(K*W-N*$)*V,J[2]=(q*$-K*U)*V,J[3]=F*V,J[4]=(N*Q-K*Y)*V,J[5]=(K*Z-q*Q)*V,J[6]=E*V,J[7]=($*Y-W*Q)*V,J[8]=(U*Q-$*Z)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,U,q){let Y=Math.cos(Z),W=Math.sin(Z);return this.set($*Y,$*W,-$*(Y*U+W*q)+U+J,-K*W,K*Y,-K*(-W*U+Y*q)+q+Q,0,0,1),this}scale(J,Q){return this.premultiply(I$.makeScale(J,Q)),this}rotate(J){return this.premultiply(I$.makeRotation(-J)),this}translate(J,Q){return this.premultiply(I$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var I$=new Y8;function hK(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function A7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function E1(){let J=A7("canvas");return J.style.display="block",J}var pZ={};function VJ(J){if(J in pZ)return;pZ[J]=!0,console.warn(J)}function F1(J,Q,$){return new Promise(function(K,Z){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:K()}}setTimeout(U,$)})}function O1(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function H1(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var mZ=new Y8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),uZ=new Y8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Gq(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,U,q){if(this.enabled===!1||U===q||!U||!q)return Z;if(this.spaces[U].transfer==="srgb")Z.r=y6(Z.r),Z.g=y6(Z.g),Z.b=y6(Z.b);if(this.spaces[U].primaries!==this.spaces[q].primaries)Z.applyMatrix3(this.spaces[U].toXYZ),Z.applyMatrix3(this.spaces[q].fromXYZ);if(this.spaces[q].transfer==="srgb")Z.r=lJ(Z.r),Z.g=lJ(Z.g),Z.b=lJ(Z.b);return Z},fromWorkingColorSpace:function(Z,U){return this.convert(Z,this.workingColorSpace,U)},toWorkingColorSpace:function(Z,U){return this.convert(Z,U,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getLuminanceCoefficients:function(Z,U=this.workingColorSpace){return Z.fromArray(this.spaces[U].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,U,q){return Z.copy(this.spaces[U].toXYZ).multiply(this.spaces[q].fromXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:mZ,fromXYZ:uZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:mZ,fromXYZ:uZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var V8=Gq();function y6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function lJ(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var wJ;class gK{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(wJ===void 0)wJ=A7("canvas");wJ.width=J.width,wJ.height=J.height;let $=wJ.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=wJ}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=A7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let U=0;U<Z.length;U++)Z[U]=y6(Z[U]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(y6(Q[$]/255)*255);else Q[$]=y6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var Dq=0;class uQ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dq++}),this.uuid=DJ(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let U=0,q=K.length;U<q;U++)if(K[U].isDataTexture)Z.push(L$(K[U].image));else Z.push(L$(K[U]))}else Z=L$(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function L$(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return gK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Vq=0;class R9 extends x6{constructor(J=R9.DEFAULT_IMAGE,Q=R9.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,U=1008,q=1023,Y=1009,W=R9.DEFAULT_ANISOTROPY,N=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Vq++}),this.uuid=DJ(),this.name="",this.source=new uQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=U,this.anisotropy=W,this.format=q,this.internalFormat=null,this.type=Y,this.offset=new R0(0,0),this.repeat=new R0(1,1),this.center=new R0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=N,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}R9.DEFAULT_IMAGE=null;R9.DEFAULT_MAPPING=300;R9.DEFAULT_ANISOTROPY=1;class P8{constructor(J=0,Q=0,$=0,K=1){P8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K+U[12]*Z,this.y=U[1]*Q+U[5]*$+U[9]*K+U[13]*Z,this.z=U[2]*Q+U[6]*$+U[10]*K+U[14]*Z,this.w=U[3]*Q+U[7]*$+U[11]*K+U[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,U=0.01,q=0.1,Y=J.elements,W=Y[0],N=Y[4],X=Y[8],F=Y[1],E=Y[5],O=Y[9],V=Y[2],D=Y[6],H=Y[10];if(Math.abs(N-F)<0.01&&Math.abs(X-V)<0.01&&Math.abs(O-D)<0.01){if(Math.abs(N+F)<0.1&&Math.abs(X+V)<0.1&&Math.abs(O+D)<0.1&&Math.abs(W+E+H-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let _=(W+1)/2,R=(E+1)/2,k=(H+1)/2,C=(N+F)/4,L=(X+V)/4,I=(O+D)/4;if(_>R&&_>k)if(_<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(_),K=C/$,Z=L/$;else if(R>k)if(R<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(R),$=C/K,Z=I/K;else if(k<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(k),$=L/Z,K=I/Z;return this.set($,K,Z,Q),this}let G=Math.sqrt((D-O)*(D-O)+(X-V)*(X-V)+(F-N)*(F-N));if(Math.abs(G)<0.001)G=1;return this.x=(D-O)/G,this.y=(X-V)/G,this.z=(F-N)/G,this.w=Math.acos((W+E+H-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=W8(this.x,J.x,Q.x),this.y=W8(this.y,J.y,Q.y),this.z=W8(this.z,J.z,Q.z),this.w=W8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=W8(this.x,J,Q),this.y=W8(this.y,J,Q),this.z=W8(this.z,J,Q),this.w=W8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(W8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pK extends x6{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new P8(0,0,J,Q),this.scissorTest=!1,this.viewport=new P8(0,0,J,Q);let K={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let Z=new R9(K,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);Z.flipY=!1,Z.generateMipmaps=$.generateMipmaps,Z.internalFormat=$.internalFormat,this.textures=[];let U=$.count;for(let q=0;q<U;q++)this.textures[q]=Z.clone(),this.textures[q].isRenderTargetTexture=!0,this.textures[q].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,Z=this.textures.length;K<Z;K++)this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,K=J.textures.length;$<K;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new uQ(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class b6 extends pK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class dQ extends R9{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class mK extends R9{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class p9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,U,q){let Y=$[K+0],W=$[K+1],N=$[K+2],X=$[K+3],F=Z[U+0],E=Z[U+1],O=Z[U+2],V=Z[U+3];if(q===0){J[Q+0]=Y,J[Q+1]=W,J[Q+2]=N,J[Q+3]=X;return}if(q===1){J[Q+0]=F,J[Q+1]=E,J[Q+2]=O,J[Q+3]=V;return}if(X!==V||Y!==F||W!==E||N!==O){let D=1-q,H=Y*F+W*E+N*O+X*V,G=H>=0?1:-1,_=1-H*H;if(_>Number.EPSILON){let k=Math.sqrt(_),C=Math.atan2(k,H*G);D=Math.sin(D*C)/k,q=Math.sin(q*C)/k}let R=q*G;if(Y=Y*D+F*R,W=W*D+E*R,N=N*D+O*R,X=X*D+V*R,D===1-q){let k=1/Math.sqrt(Y*Y+W*W+N*N+X*X);Y*=k,W*=k,N*=k,X*=k}}J[Q]=Y,J[Q+1]=W,J[Q+2]=N,J[Q+3]=X}static multiplyQuaternionsFlat(J,Q,$,K,Z,U){let q=$[K],Y=$[K+1],W=$[K+2],N=$[K+3],X=Z[U],F=Z[U+1],E=Z[U+2],O=Z[U+3];return J[Q]=q*O+N*X+Y*E-W*F,J[Q+1]=Y*O+N*F+W*X-q*E,J[Q+2]=W*O+N*E+q*F-Y*X,J[Q+3]=N*O-q*X-Y*F-W*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:U}=J,q=Math.cos,Y=Math.sin,W=q($/2),N=q(K/2),X=q(Z/2),F=Y($/2),E=Y(K/2),O=Y(Z/2);switch(U){case"XYZ":this._x=F*N*X+W*E*O,this._y=W*E*X-F*N*O,this._z=W*N*O+F*E*X,this._w=W*N*X-F*E*O;break;case"YXZ":this._x=F*N*X+W*E*O,this._y=W*E*X-F*N*O,this._z=W*N*O-F*E*X,this._w=W*N*X+F*E*O;break;case"ZXY":this._x=F*N*X-W*E*O,this._y=W*E*X+F*N*O,this._z=W*N*O+F*E*X,this._w=W*N*X-F*E*O;break;case"ZYX":this._x=F*N*X-W*E*O,this._y=W*E*X+F*N*O,this._z=W*N*O-F*E*X,this._w=W*N*X+F*E*O;break;case"YZX":this._x=F*N*X+W*E*O,this._y=W*E*X+F*N*O,this._z=W*N*O-F*E*X,this._w=W*N*X-F*E*O;break;case"XZY":this._x=F*N*X-W*E*O,this._y=W*E*X-F*N*O,this._z=W*N*O+F*E*X,this._w=W*N*X+F*E*O;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],U=Q[1],q=Q[5],Y=Q[9],W=Q[2],N=Q[6],X=Q[10],F=$+q+X;if(F>0){let E=0.5/Math.sqrt(F+1);this._w=0.25/E,this._x=(N-Y)*E,this._y=(Z-W)*E,this._z=(U-K)*E}else if($>q&&$>X){let E=2*Math.sqrt(1+$-q-X);this._w=(N-Y)/E,this._x=0.25*E,this._y=(K+U)/E,this._z=(Z+W)/E}else if(q>X){let E=2*Math.sqrt(1+q-$-X);this._w=(Z-W)/E,this._x=(K+U)/E,this._y=0.25*E,this._z=(Y+N)/E}else{let E=2*Math.sqrt(1+X-$-q);this._w=(U-K)/E,this._x=(Z+W)/E,this._y=(Y+N)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(W8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,q=Q._x,Y=Q._y,W=Q._z,N=Q._w;return this._x=$*N+U*q+K*W-Z*Y,this._y=K*N+U*Y+Z*q-$*W,this._z=Z*N+U*W+$*Y-K*q,this._w=U*N-$*q-K*Y-Z*W,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,K=this._y,Z=this._z,U=this._w,q=U*J._w+$*J._x+K*J._y+Z*J._z;if(q<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,q=-q;else this.copy(J);if(q>=1)return this._w=U,this._x=$,this._y=K,this._z=Z,this;let Y=1-q*q;if(Y<=Number.EPSILON){let E=1-Q;return this._w=E*U+Q*this._w,this._x=E*$+Q*this._x,this._y=E*K+Q*this._y,this._z=E*Z+Q*this._z,this.normalize(),this}let W=Math.sqrt(Y),N=Math.atan2(W,q),X=Math.sin((1-Q)*N)/W,F=Math.sin(Q*N)/W;return this._w=U*X+this._w*F,this._x=$*X+this._x*F,this._y=K*X+this._y*F,this._z=Z*X+this._z*F,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(J=0,Q=0,$=0){A.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(dZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(dZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,U=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*U,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*U,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,U=J.y,q=J.z,Y=J.w,W=2*(U*K-q*$),N=2*(q*Q-Z*K),X=2*(Z*$-U*Q);return this.x=Q+Y*W+U*X-q*N,this.y=$+Y*N+q*W-Z*X,this.z=K+Y*X+Z*N-U*W,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=W8(this.x,J.x,Q.x),this.y=W8(this.y,J.y,Q.y),this.z=W8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=W8(this.x,J,Q),this.y=W8(this.y,J,Q),this.z=W8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(W8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,U=Q.x,q=Q.y,Y=Q.z;return this.x=K*Y-Z*q,this.y=Z*U-$*Y,this.z=$*q-K*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return B$.copy(this).projectOnVector(J),this.sub(B$)}reflect(J){return this.sub(B$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(W8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var B$=new A,dZ=new p9;class RJ{constructor(J=new A(1/0,1/0,1/0),Q=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(e9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(e9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=e9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0)for(let U=0,q=Z.count;U<q;U++){if(J.isMesh===!0)J.getVertexPosition(U,e9);else e9.fromBufferAttribute(Z,U);e9.applyMatrix4(J.matrixWorld),this.expandByPoint(e9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();KQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();KQ.copy($.boundingBox)}KQ.applyMatrix4(J.matrixWorld),this.union(KQ)}}let K=J.children;for(let Z=0,U=K.length;Z<U;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,e9),e9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(M7),ZQ.subVectors(this.max,M7),SJ.subVectors(J.a,M7),jJ.subVectors(J.b,M7),yJ.subVectors(J.c,M7),l6.subVectors(jJ,SJ),c6.subVectors(yJ,jJ),qJ.subVectors(SJ,yJ);let Q=[0,-l6.z,l6.y,0,-c6.z,c6.y,0,-qJ.z,qJ.y,l6.z,0,-l6.x,c6.z,0,-c6.x,qJ.z,0,-qJ.x,-l6.y,l6.x,0,-c6.y,c6.x,0,-qJ.y,qJ.x,0];if(!C$(Q,SJ,jJ,yJ,ZQ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!C$(Q,SJ,jJ,yJ,ZQ))return!1;return UQ.crossVectors(l6,c6),Q=[UQ.x,UQ.y,UQ.z],C$(Q,SJ,jJ,yJ,ZQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,e9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(e9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return C6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),C6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),C6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),C6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),C6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),C6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),C6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),C6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(C6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var C6=[new A,new A,new A,new A,new A,new A,new A,new A],e9=new A,KQ=new RJ,SJ=new A,jJ=new A,yJ=new A,l6=new A,c6=new A,qJ=new A,M7=new A,ZQ=new A,UQ=new A,YJ=new A;function C$(J,Q,$,K,Z){for(let U=0,q=J.length-3;U<=q;U+=3){YJ.fromArray(J,U);let Y=Z.x*Math.abs(YJ.x)+Z.y*Math.abs(YJ.y)+Z.z*Math.abs(YJ.z),W=Q.dot(YJ),N=$.dot(YJ),X=K.dot(YJ);if(Math.max(-Math.max(W,N,X),Math.min(W,N,X))>Y)return!1}return!0}var Rq=new RJ,z7=new A,P$=new A;class g7{constructor(J=new A,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else Rq.setFromPoints(J).getCenter($);let K=0;for(let Z=0,U=J.length;Z<U;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;z7.subVectors(J,this.center);let Q=z7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(z7,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else P$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(z7.copy(J.center).add(P$)),this.expandByPoint(z7.copy(J.center).sub(P$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var P6=new A,A$=new A,qQ=new A,n6=new A,T$=new A,YQ=new A,w$=new A;class p7{constructor(J=new A,Q=new A(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,P6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=P6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return P6.copy(this.origin).addScaledVector(this.direction,Q),P6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){A$.copy(J).add(Q).multiplyScalar(0.5),qQ.copy(Q).sub(J).normalize(),n6.copy(this.origin).sub(A$);let Z=J.distanceTo(Q)*0.5,U=-this.direction.dot(qQ),q=n6.dot(this.direction),Y=-n6.dot(qQ),W=n6.lengthSq(),N=Math.abs(1-U*U),X,F,E,O;if(N>0)if(X=U*Y-q,F=U*q-Y,O=Z*N,X>=0)if(F>=-O)if(F<=O){let V=1/N;X*=V,F*=V,E=X*(X+U*F+2*q)+F*(U*X+F+2*Y)+W}else F=Z,X=Math.max(0,-(U*F+q)),E=-X*X+F*(F+2*Y)+W;else F=-Z,X=Math.max(0,-(U*F+q)),E=-X*X+F*(F+2*Y)+W;else if(F<=-O)X=Math.max(0,-(-U*Z+q)),F=X>0?-Z:Math.min(Math.max(-Z,-Y),Z),E=-X*X+F*(F+2*Y)+W;else if(F<=O)X=0,F=Math.min(Math.max(-Z,-Y),Z),E=F*(F+2*Y)+W;else X=Math.max(0,-(U*Z+q)),F=X>0?Z:Math.min(Math.max(-Z,-Y),Z),E=-X*X+F*(F+2*Y)+W;else F=U>0?-Z:Z,X=Math.max(0,-(U*F+q)),E=-X*X+F*(F+2*Y)+W;if($)$.copy(this.origin).addScaledVector(this.direction,X);if(K)K.copy(A$).addScaledVector(qQ,F);return E}intersectSphere(J,Q){P6.subVectors(J.center,this.origin);let $=P6.dot(this.direction),K=P6.dot(P6)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let U=Math.sqrt(Z-K),q=$-U,Y=$+U;if(Y<0)return null;if(q<0)return this.at(Y,Q);return this.at(q,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,U,q,Y,W=1/this.direction.x,N=1/this.direction.y,X=1/this.direction.z,F=this.origin;if(W>=0)$=(J.min.x-F.x)*W,K=(J.max.x-F.x)*W;else $=(J.max.x-F.x)*W,K=(J.min.x-F.x)*W;if(N>=0)Z=(J.min.y-F.y)*N,U=(J.max.y-F.y)*N;else Z=(J.max.y-F.y)*N,U=(J.min.y-F.y)*N;if($>U||Z>K)return null;if(Z>$||isNaN($))$=Z;if(U<K||isNaN(K))K=U;if(X>=0)q=(J.min.z-F.z)*X,Y=(J.max.z-F.z)*X;else q=(J.max.z-F.z)*X,Y=(J.min.z-F.z)*X;if($>Y||q>K)return null;if(q>$||$!==$)$=q;if(Y<K||K!==K)K=Y;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,P6)!==null}intersectTriangle(J,Q,$,K,Z){T$.subVectors(Q,J),YQ.subVectors($,J),w$.crossVectors(T$,YQ);let U=this.direction.dot(w$),q;if(U>0){if(K)return null;q=1}else if(U<0)q=-1,U=-U;else return null;n6.subVectors(this.origin,J);let Y=q*this.direction.dot(YQ.crossVectors(n6,YQ));if(Y<0)return null;let W=q*this.direction.dot(T$.cross(n6));if(W<0)return null;if(Y+W>U)return null;let N=-q*n6.dot(w$);if(N<0)return null;return this.at(N/U,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class I8{constructor(J,Q,$,K,Z,U,q,Y,W,N,X,F,E,O,V,D){if(I8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,q,Y,W,N,X,F,E,O,V,D)}set(J,Q,$,K,Z,U,q,Y,W,N,X,F,E,O,V,D){let H=this.elements;return H[0]=J,H[4]=Q,H[8]=$,H[12]=K,H[1]=Z,H[5]=U,H[9]=q,H[13]=Y,H[2]=W,H[6]=N,H[10]=X,H[14]=F,H[3]=E,H[7]=O,H[11]=V,H[15]=D,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new I8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,K=1/vJ.setFromMatrixColumn(J,0).length(),Z=1/vJ.setFromMatrixColumn(J,1).length(),U=1/vJ.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,U=Math.cos($),q=Math.sin($),Y=Math.cos(K),W=Math.sin(K),N=Math.cos(Z),X=Math.sin(Z);if(J.order==="XYZ"){let F=U*N,E=U*X,O=q*N,V=q*X;Q[0]=Y*N,Q[4]=-Y*X,Q[8]=W,Q[1]=E+O*W,Q[5]=F-V*W,Q[9]=-q*Y,Q[2]=V-F*W,Q[6]=O+E*W,Q[10]=U*Y}else if(J.order==="YXZ"){let F=Y*N,E=Y*X,O=W*N,V=W*X;Q[0]=F+V*q,Q[4]=O*q-E,Q[8]=U*W,Q[1]=U*X,Q[5]=U*N,Q[9]=-q,Q[2]=E*q-O,Q[6]=V+F*q,Q[10]=U*Y}else if(J.order==="ZXY"){let F=Y*N,E=Y*X,O=W*N,V=W*X;Q[0]=F-V*q,Q[4]=-U*X,Q[8]=O+E*q,Q[1]=E+O*q,Q[5]=U*N,Q[9]=V-F*q,Q[2]=-U*W,Q[6]=q,Q[10]=U*Y}else if(J.order==="ZYX"){let F=U*N,E=U*X,O=q*N,V=q*X;Q[0]=Y*N,Q[4]=O*W-E,Q[8]=F*W+V,Q[1]=Y*X,Q[5]=V*W+F,Q[9]=E*W-O,Q[2]=-W,Q[6]=q*Y,Q[10]=U*Y}else if(J.order==="YZX"){let F=U*Y,E=U*W,O=q*Y,V=q*W;Q[0]=Y*N,Q[4]=V-F*X,Q[8]=O*X+E,Q[1]=X,Q[5]=U*N,Q[9]=-q*N,Q[2]=-W*N,Q[6]=E*X+O,Q[10]=F-V*X}else if(J.order==="XZY"){let F=U*Y,E=U*W,O=q*Y,V=q*W;Q[0]=Y*N,Q[4]=-X,Q[8]=W*N,Q[1]=F*X+V,Q[5]=U*N,Q[9]=E*X-O,Q[2]=O*X-E,Q[6]=q*N,Q[10]=V*X+F}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(Mq,J,zq)}lookAt(J,Q,$){let K=this.elements;if(h9.subVectors(J,Q),h9.lengthSq()===0)h9.z=1;if(h9.normalize(),s6.crossVectors($,h9),s6.lengthSq()===0){if(Math.abs($.z)===1)h9.x+=0.0001;else h9.z+=0.0001;h9.normalize(),s6.crossVectors($,h9)}return s6.normalize(),NQ.crossVectors(h9,s6),K[0]=s6.x,K[4]=NQ.x,K[8]=h9.x,K[1]=s6.y,K[5]=NQ.y,K[9]=h9.y,K[2]=s6.z,K[6]=NQ.z,K[10]=h9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],q=$[4],Y=$[8],W=$[12],N=$[1],X=$[5],F=$[9],E=$[13],O=$[2],V=$[6],D=$[10],H=$[14],G=$[3],_=$[7],R=$[11],k=$[15],C=K[0],L=K[4],I=K[8],T=K[12],M=K[1],z=K[5],S=K[9],x=K[13],f=K[2],u=K[6],g=K[10],c=K[14],a=K[3],l=K[7],$0=K[11],N0=K[15];return Z[0]=U*C+q*M+Y*f+W*a,Z[4]=U*L+q*z+Y*u+W*l,Z[8]=U*I+q*S+Y*g+W*$0,Z[12]=U*T+q*x+Y*c+W*N0,Z[1]=N*C+X*M+F*f+E*a,Z[5]=N*L+X*z+F*u+E*l,Z[9]=N*I+X*S+F*g+E*$0,Z[13]=N*T+X*x+F*c+E*N0,Z[2]=O*C+V*M+D*f+H*a,Z[6]=O*L+V*z+D*u+H*l,Z[10]=O*I+V*S+D*g+H*$0,Z[14]=O*T+V*x+D*c+H*N0,Z[3]=G*C+_*M+R*f+k*a,Z[7]=G*L+_*z+R*u+k*l,Z[11]=G*I+_*S+R*g+k*$0,Z[15]=G*T+_*x+R*c+k*N0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],U=J[1],q=J[5],Y=J[9],W=J[13],N=J[2],X=J[6],F=J[10],E=J[14],O=J[3],V=J[7],D=J[11],H=J[15];return O*(+Z*Y*X-K*W*X-Z*q*F+$*W*F+K*q*E-$*Y*E)+V*(+Q*Y*E-Q*W*F+Z*U*F-K*U*E+K*W*N-Z*Y*N)+D*(+Q*W*X-Q*q*E-Z*U*X+$*U*E+Z*q*N-$*W*N)+H*(-K*q*N-Q*Y*X+Q*q*F+K*U*X-$*U*F+$*Y*N)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],q=J[5],Y=J[6],W=J[7],N=J[8],X=J[9],F=J[10],E=J[11],O=J[12],V=J[13],D=J[14],H=J[15],G=X*D*W-V*F*W+V*Y*E-q*D*E-X*Y*H+q*F*H,_=O*F*W-N*D*W-O*Y*E+U*D*E+N*Y*H-U*F*H,R=N*V*W-O*X*W+O*q*E-U*V*E-N*q*H+U*X*H,k=O*X*Y-N*V*Y-O*q*F+U*V*F+N*q*D-U*X*D,C=Q*G+$*_+K*R+Z*k;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return J[0]=G*L,J[1]=(V*F*Z-X*D*Z-V*K*E+$*D*E+X*K*H-$*F*H)*L,J[2]=(q*D*Z-V*Y*Z+V*K*W-$*D*W-q*K*H+$*Y*H)*L,J[3]=(X*Y*Z-q*F*Z-X*K*W+$*F*W+q*K*E-$*Y*E)*L,J[4]=_*L,J[5]=(N*D*Z-O*F*Z+O*K*E-Q*D*E-N*K*H+Q*F*H)*L,J[6]=(O*Y*Z-U*D*Z-O*K*W+Q*D*W+U*K*H-Q*Y*H)*L,J[7]=(U*F*Z-N*Y*Z+N*K*W-Q*F*W-U*K*E+Q*Y*E)*L,J[8]=R*L,J[9]=(O*X*Z-N*V*Z-O*$*E+Q*V*E+N*$*H-Q*X*H)*L,J[10]=(U*V*Z-O*q*Z+O*$*W-Q*V*W-U*$*H+Q*q*H)*L,J[11]=(N*q*Z-U*X*Z-N*$*W+Q*X*W+U*$*E-Q*q*E)*L,J[12]=k*L,J[13]=(N*V*K-O*X*K+O*$*F-Q*V*F-N*$*D+Q*X*D)*L,J[14]=(O*q*K-U*V*K-O*$*Y+Q*V*Y+U*$*D-Q*q*D)*L,J[15]=(U*X*K-N*q*K+N*$*Y-Q*X*Y-U*$*F+Q*q*F)*L,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,U=J.x,q=J.y,Y=J.z,W=Z*U,N=Z*q;return this.set(W*U+$,W*q-K*Y,W*Y+K*q,0,W*q+K*Y,N*q+$,N*Y-K*U,0,W*Y-K*q,N*Y+K*U,Z*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,U){return this.set(1,$,Z,0,J,1,U,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,U=Q._y,q=Q._z,Y=Q._w,W=Z+Z,N=U+U,X=q+q,F=Z*W,E=Z*N,O=Z*X,V=U*N,D=U*X,H=q*X,G=Y*W,_=Y*N,R=Y*X,k=$.x,C=$.y,L=$.z;return K[0]=(1-(V+H))*k,K[1]=(E+R)*k,K[2]=(O-_)*k,K[3]=0,K[4]=(E-R)*C,K[5]=(1-(F+H))*C,K[6]=(D+G)*C,K[7]=0,K[8]=(O+_)*L,K[9]=(D-G)*L,K[10]=(1-(F+V))*L,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements,Z=vJ.set(K[0],K[1],K[2]).length(),U=vJ.set(K[4],K[5],K[6]).length(),q=vJ.set(K[8],K[9],K[10]).length();if(this.determinant()<0)Z=-Z;J.x=K[12],J.y=K[13],J.z=K[14],J6.copy(this);let W=1/Z,N=1/U,X=1/q;return J6.elements[0]*=W,J6.elements[1]*=W,J6.elements[2]*=W,J6.elements[4]*=N,J6.elements[5]*=N,J6.elements[6]*=N,J6.elements[8]*=X,J6.elements[9]*=X,J6.elements[10]*=X,Q.setFromRotationMatrix(J6),$.x=Z,$.y=U,$.z=q,this}makePerspective(J,Q,$,K,Z,U,q=2000){let Y=this.elements,W=2*Z/(Q-J),N=2*Z/($-K),X=(Q+J)/(Q-J),F=($+K)/($-K),E,O;if(q===2000)E=-(U+Z)/(U-Z),O=-2*U*Z/(U-Z);else if(q===2001)E=-U/(U-Z),O=-U*Z/(U-Z);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+q);return Y[0]=W,Y[4]=0,Y[8]=X,Y[12]=0,Y[1]=0,Y[5]=N,Y[9]=F,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=E,Y[14]=O,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,K,Z,U,q=2000){let Y=this.elements,W=1/(Q-J),N=1/($-K),X=1/(U-Z),F=(Q+J)*W,E=($+K)*N,O,V;if(q===2000)O=(U+Z)*X,V=-2*X;else if(q===2001)O=Z*X,V=-1*X;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+q);return Y[0]=2*W,Y[4]=0,Y[8]=0,Y[12]=-F,Y[1]=0,Y[5]=2*N,Y[9]=0,Y[13]=-E,Y[2]=0,Y[6]=0,Y[10]=V,Y[14]=-O,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var vJ=new A,J6=new I8,Mq=new A(0,0,0),zq=new A(1,1,1),s6=new A,NQ=new A,h9=new A,lZ=new I8,cZ=new p9;class K6{constructor(J=0,Q=0,$=0,K=K6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],U=K[4],q=K[8],Y=K[1],W=K[5],N=K[9],X=K[2],F=K[6],E=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(W8(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(-N,E),this._z=Math.atan2(-U,Z);else this._x=Math.atan2(F,W),this._z=0;break;case"YXZ":if(this._x=Math.asin(-W8(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(q,E),this._z=Math.atan2(Y,W);else this._y=Math.atan2(-X,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(W8(F,-1,1)),Math.abs(F)<0.9999999)this._y=Math.atan2(-X,E),this._z=Math.atan2(-U,W);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-W8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(F,E),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-U,W);break;case"YZX":if(this._z=Math.asin(W8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-N,W),this._y=Math.atan2(-X,Z);else this._x=0,this._y=Math.atan2(q,E);break;case"XZY":if(this._z=Math.asin(-W8(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(F,W),this._y=Math.atan2(q,Z);else this._x=Math.atan2(-N,E),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return lZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(lZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return cZ.setFromEuler(this),this.setFromQuaternion(cZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}K6.DEFAULT_ORDER="XYZ";class lQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var kq=0,nZ=new A,fJ=new p9,A6=new I8,WQ=new A,k7=new A,_q=new A,Iq=new p9,sZ=new A(1,0,0),iZ=new A(0,1,0),oZ=new A(0,0,1),aZ={type:"added"},Lq={type:"removed"},xJ={type:"childadded",child:null},S$={type:"childremoved",child:null};class l8 extends x6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:kq++}),this.uuid=DJ(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=l8.DEFAULT_UP.clone();let J=new A,Q=new K6,$=new p9,K=new A(1,1,1);function Z(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new I8},normalMatrix:{value:new Y8}}),this.matrix=new I8,this.matrixWorld=new I8,this.matrixAutoUpdate=l8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=l8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return fJ.setFromAxisAngle(J,Q),this.quaternion.multiply(fJ),this}rotateOnWorldAxis(J,Q){return fJ.setFromAxisAngle(J,Q),this.quaternion.premultiply(fJ),this}rotateX(J){return this.rotateOnAxis(sZ,J)}rotateY(J){return this.rotateOnAxis(iZ,J)}rotateZ(J){return this.rotateOnAxis(oZ,J)}translateOnAxis(J,Q){return nZ.copy(J).applyQuaternion(this.quaternion),this.position.add(nZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(sZ,J)}translateY(J){return this.translateOnAxis(iZ,J)}translateZ(J){return this.translateOnAxis(oZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(A6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)WQ.copy(J);else WQ.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),k7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)A6.lookAt(k7,WQ,this.up);else A6.lookAt(WQ,k7,this.up);if(this.quaternion.setFromRotationMatrix(A6),K)A6.extractRotation(K.matrixWorld),fJ.setFromRotationMatrix(A6),this.quaternion.premultiply(fJ.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(aZ),xJ.child=J,this.dispatchEvent(xJ),xJ.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(Lq),S$.child=J,this.dispatchEvent(S$),S$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),A6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),A6.multiply(J.parent.matrixWorld);return J.applyMatrix4(A6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(aZ),xJ.child=J,this.dispatchEvent(xJ),xJ.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(k7,J,_q),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(k7,Iq,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,this.name!=="")K.name=this.name;if(this.castShadow===!0)K.castShadow=!0;if(this.receiveShadow===!0)K.receiveShadow=!0;if(this.visible===!1)K.visible=!1;if(this.frustumCulled===!1)K.frustumCulled=!1;if(this.renderOrder!==0)K.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.matrixAutoUpdate===!1)K.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.visibility=this._visibility,K.active=this._active,K.bounds=this._bounds.map((q)=>({boxInitialized:q.boxInitialized,boxMin:q.box.min.toArray(),boxMax:q.box.max.toArray(),sphereInitialized:q.sphereInitialized,sphereRadius:q.sphere.radius,sphereCenter:q.sphere.center.toArray()})),K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.geometryCount=this._geometryCount,K.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere={center:K.boundingSphere.center.toArray(),radius:K.boundingSphere.radius};if(this.boundingBox!==null)K.boundingBox={min:K.boundingBox.min.toArray(),max:K.boundingBox.max.toArray()}}function Z(q,Y){if(q[Y.uuid]===void 0)q[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let q=this.geometry.parameters;if(q!==void 0&&q.shapes!==void 0){let Y=q.shapes;if(Array.isArray(Y))for(let W=0,N=Y.length;W<N;W++){let X=Y[W];Z(J.shapes,X)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let q=[];for(let Y=0,W=this.material.length;Y<W;Y++)q.push(Z(J.materials,this.material[Y]));K.material=q}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let q=0;q<this.children.length;q++)K.children.push(this.children[q].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let q=0;q<this.animations.length;q++){let Y=this.animations[q];K.animations.push(Z(J.animations,Y))}}if(Q){let q=U(J.geometries),Y=U(J.materials),W=U(J.textures),N=U(J.images),X=U(J.shapes),F=U(J.skeletons),E=U(J.animations),O=U(J.nodes);if(q.length>0)$.geometries=q;if(Y.length>0)$.materials=Y;if(W.length>0)$.textures=W;if(N.length>0)$.images=N;if(X.length>0)$.shapes=X;if(F.length>0)$.skeletons=F;if(E.length>0)$.animations=E;if(O.length>0)$.nodes=O}return $.object=K,$;function U(q){let Y=[];for(let W in q){let N=q[W];delete N.metadata,Y.push(N)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}}l8.DEFAULT_UP=new A(0,1,0);l8.DEFAULT_MATRIX_AUTO_UPDATE=!0;l8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Q6=new A,T6=new A,j$=new A,w6=new A,bJ=new A,hJ=new A,rZ=new A,y$=new A,v$=new A,f$=new A,x$=new P8,b$=new P8,h$=new P8;class n9{constructor(J=new A,Q=new A,$=new A){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),Q6.subVectors(J,Q),K.cross(Q6);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){Q6.subVectors(K,Q),T6.subVectors($,Q),j$.subVectors(J,Q);let U=Q6.dot(Q6),q=Q6.dot(T6),Y=Q6.dot(j$),W=T6.dot(T6),N=T6.dot(j$),X=U*W-q*q;if(X===0)return Z.set(0,0,0),null;let F=1/X,E=(W*Y-q*N)*F,O=(U*N-q*Y)*F;return Z.set(1-E-O,O,E)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,w6)===null)return!1;return w6.x>=0&&w6.y>=0&&w6.x+w6.y<=1}static getInterpolation(J,Q,$,K,Z,U,q,Y){if(this.getBarycoord(J,Q,$,K,w6)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,w6.x),Y.addScaledVector(U,w6.y),Y.addScaledVector(q,w6.z),Y}static getInterpolatedAttribute(J,Q,$,K,Z,U){return x$.setScalar(0),b$.setScalar(0),h$.setScalar(0),x$.fromBufferAttribute(J,Q),b$.fromBufferAttribute(J,$),h$.fromBufferAttribute(J,K),U.setScalar(0),U.addScaledVector(x$,Z.x),U.addScaledVector(b$,Z.y),U.addScaledVector(h$,Z.z),U}static isFrontFacing(J,Q,$,K){return Q6.subVectors($,Q),T6.subVectors(J,Q),Q6.cross(T6).dot(K)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return Q6.subVectors(this.c,this.b),T6.subVectors(this.a,this.b),Q6.cross(T6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return n9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return n9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return n9.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return n9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return n9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,U,q;bJ.subVectors(K,$),hJ.subVectors(Z,$),y$.subVectors(J,$);let Y=bJ.dot(y$),W=hJ.dot(y$);if(Y<=0&&W<=0)return Q.copy($);v$.subVectors(J,K);let N=bJ.dot(v$),X=hJ.dot(v$);if(N>=0&&X<=N)return Q.copy(K);let F=Y*X-N*W;if(F<=0&&Y>=0&&N<=0)return U=Y/(Y-N),Q.copy($).addScaledVector(bJ,U);f$.subVectors(J,Z);let E=bJ.dot(f$),O=hJ.dot(f$);if(O>=0&&E<=O)return Q.copy(Z);let V=E*W-Y*O;if(V<=0&&W>=0&&O<=0)return q=W/(W-O),Q.copy($).addScaledVector(hJ,q);let D=N*O-E*X;if(D<=0&&X-N>=0&&E-O>=0)return rZ.subVectors(Z,K),q=(X-N)/(X-N+(E-O)),Q.copy(K).addScaledVector(rZ,q);let H=1/(D+V+F);return U=V*H,q=F*H,Q.copy($).addScaledVector(bJ,U).addScaledVector(hJ,q)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var G1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},i6={h:0,s:0,l:0},XQ={h:0,s:0,l:0};function g$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class G8{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,V8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,K=V8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,V8.toWorkingColorSpace(this,K),this}setHSL(J,Q,$,K=V8.workingColorSpace){if(J=bK(J,1),Q=W8(Q,0,1),$=W8($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-Z;this.r=g$(U,Z,J+0.3333333333333333),this.g=g$(U,Z,J),this.b=g$(U,Z,J-0.3333333333333333)}return V8.toWorkingColorSpace(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,U=K[1],q=K[2];switch(U){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(Z[4]),this.setRGB(Math.min(100,parseInt(Z[1],10))/100,Math.min(100,parseInt(Z[2],10))/100,Math.min(100,parseInt(Z[3],10))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],U=Z.length;if(U===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(Z,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=G1[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=y6(J.r),this.g=y6(J.g),this.b=y6(J.b),this}copyLinearToSRGB(J){return this.r=lJ(J.r),this.g=lJ(J.g),this.b=lJ(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return V8.fromWorkingColorSpace(L9.copy(this),J),Math.round(W8(L9.r*255,0,255))*65536+Math.round(W8(L9.g*255,0,255))*256+Math.round(W8(L9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=V8.workingColorSpace){V8.fromWorkingColorSpace(L9.copy(this),Q);let{r:$,g:K,b:Z}=L9,U=Math.max($,K,Z),q=Math.min($,K,Z),Y,W,N=(q+U)/2;if(q===U)Y=0,W=0;else{let X=U-q;switch(W=N<=0.5?X/(U+q):X/(2-U-q),U){case $:Y=(K-Z)/X+(K<Z?6:0);break;case K:Y=(Z-$)/X+2;break;case Z:Y=($-K)/X+4;break}Y/=6}return J.h=Y,J.s=W,J.l=N,J}getRGB(J,Q=V8.workingColorSpace){return V8.fromWorkingColorSpace(L9.copy(this),Q),J.r=L9.r,J.g=L9.g,J.b=L9.b,J}getStyle(J="srgb"){V8.fromWorkingColorSpace(L9.copy(this),J);let{r:Q,g:$,b:K}=L9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(i6),this.setHSL(i6.h+J,i6.s+Q,i6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(i6),J.getHSL(XQ);let $=B7(i6.h,XQ.h,Q),K=B7(i6.s,XQ.s,Q),Z=B7(i6.l,XQ.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var L9=new G8;G8.NAMES=G1;var Bq=0;class MJ extends x6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bq++}),this.uuid=DJ(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G8(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let U=[];for(let q in Z){let Y=Z[q];delete Y.metadata,U.push(Y)}return U}if(Q){let Z=K(J.textures),U=K(J.images);if(Z.length>0)$.textures=Z;if(U.length>0)$.images=U}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=new Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class JJ extends MJ{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new G8(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new K6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var j6=Cq();function Cq(){let J=new ArrayBuffer(4),Q=new Float32Array(J),$=new Uint32Array(J),K=new Uint32Array(512),Z=new Uint32Array(512);for(let W=0;W<256;++W){let N=W-127;if(N<-27)K[W]=0,K[W|256]=32768,Z[W]=24,Z[W|256]=24;else if(N<-14)K[W]=1024>>-N-14,K[W|256]=1024>>-N-14|32768,Z[W]=-N-1,Z[W|256]=-N-1;else if(N<=15)K[W]=N+15<<10,K[W|256]=N+15<<10|32768,Z[W]=13,Z[W|256]=13;else if(N<128)K[W]=31744,K[W|256]=64512,Z[W]=24,Z[W|256]=24;else K[W]=31744,K[W|256]=64512,Z[W]=13,Z[W|256]=13}let U=new Uint32Array(2048),q=new Uint32Array(64),Y=new Uint32Array(64);for(let W=1;W<1024;++W){let N=W<<13,X=0;while((N&8388608)===0)N<<=1,X-=8388608;N&=-8388609,X+=947912704,U[W]=N|X}for(let W=1024;W<2048;++W)U[W]=939524096+(W-1024<<13);for(let W=1;W<31;++W)q[W]=W<<23;q[31]=1199570944,q[32]=2147483648;for(let W=33;W<63;++W)q[W]=2147483648+(W-32<<23);q[63]=3347054592;for(let W=1;W<64;++W)if(W!==32)Y[W]=1024;return{floatView:Q,uint32View:$,baseTable:K,shiftTable:Z,mantissaTable:U,exponentTable:q,offsetTable:Y}}function Pq(J){if(Math.abs(J)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");J=W8(J,-65504,65504),j6.floatView[0]=J;let Q=j6.uint32View[0],$=Q>>23&511;return j6.baseTable[$]+((Q&8388607)>>j6.shiftTable[$])}function Aq(J){let Q=J>>10;return j6.uint32View[0]=j6.mantissaTable[j6.offsetTable[Q]+(J&1023)]+j6.exponentTable[Q],j6.floatView[0]}var eJ={toHalfFloat:Pq,fromHalfFloat:Aq},r8=new A,EQ=new R0;class j9{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)EQ.fromBufferAttribute(this,Q),EQ.applyMatrix3(J),this.setXY(Q,EQ.x,EQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)r8.fromBufferAttribute(this,Q),r8.applyMatrix3(J),this.setXYZ(Q,r8.x,r8.y,r8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)r8.fromBufferAttribute(this,Q),r8.applyMatrix4(J),this.setXYZ(Q,r8.x,r8.y,r8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)r8.fromBufferAttribute(this,Q),r8.applyNormalMatrix(J),this.setXYZ(Q,r8.x,r8.y,r8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)r8.fromBufferAttribute(this,Q),r8.transformDirection(J),this.setXYZ(Q,r8.x,r8.y,r8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=uJ($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=T9($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=uJ(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=T9(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=uJ(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=T9(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=uJ(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=T9(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=uJ(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=T9(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=T9(Q,this.array),$=T9($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=T9(Q,this.array),$=T9($,this.array),K=T9(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=T9(Q,this.array),$=T9($,this.array),K=T9(K,this.array),Z=T9(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class cQ extends j9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class nQ extends j9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class O8 extends j9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var Tq=0,c9=new I8,p$=new l8,gJ=new A,g9=new RJ,_7=new RJ,E9=new A;class t8 extends x6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tq++}),this.uuid=DJ(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((hK(J))?nQ:cQ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new Y8().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return c9.makeRotationFromQuaternion(J),this.applyMatrix4(c9),this}rotateX(J){return c9.makeRotationX(J),this.applyMatrix4(c9),this}rotateY(J){return c9.makeRotationY(J),this.applyMatrix4(c9),this}rotateZ(J){return c9.makeRotationZ(J),this.applyMatrix4(c9),this}translate(J,Q,$){return c9.makeTranslation(J,Q,$),this.applyMatrix4(c9),this}scale(J,Q,$){return c9.makeScale(J,Q,$),this.applyMatrix4(c9),this}lookAt(J){return p$.lookAt(J),p$.updateMatrix(),this.applyMatrix4(p$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gJ).negate(),this.translate(gJ.x,gJ.y,gJ.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new O8($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new RJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(g9.setFromBufferAttribute(Z),this.morphTargetsRelative)E9.addVectors(this.boundingBox.min,g9.min),this.boundingBox.expandByPoint(E9),E9.addVectors(this.boundingBox.max,g9.max),this.boundingBox.expandByPoint(E9);else this.boundingBox.expandByPoint(g9.min),this.boundingBox.expandByPoint(g9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new g7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(J){let $=this.boundingSphere.center;if(g9.setFromBufferAttribute(J),Q)for(let Z=0,U=Q.length;Z<U;Z++){let q=Q[Z];if(_7.setFromBufferAttribute(q),this.morphTargetsRelative)E9.addVectors(g9.min,_7.min),g9.expandByPoint(E9),E9.addVectors(g9.max,_7.max),g9.expandByPoint(E9);else g9.expandByPoint(_7.min),g9.expandByPoint(_7.max)}g9.getCenter($);let K=0;for(let Z=0,U=J.count;Z<U;Z++)E9.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(E9));if(Q)for(let Z=0,U=Q.length;Z<U;Z++){let q=Q[Z],Y=this.morphTargetsRelative;for(let W=0,N=q.count;W<N;W++){if(E9.fromBufferAttribute(q,W),Y)gJ.fromBufferAttribute(J,W),E9.add(gJ);K=Math.max(K,$.distanceToSquared(E9))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new j9(new Float32Array(4*$.count),4));let U=this.getAttribute("tangent"),q=[],Y=[];for(let I=0;I<$.count;I++)q[I]=new A,Y[I]=new A;let W=new A,N=new A,X=new A,F=new R0,E=new R0,O=new R0,V=new A,D=new A;function H(I,T,M){W.fromBufferAttribute($,I),N.fromBufferAttribute($,T),X.fromBufferAttribute($,M),F.fromBufferAttribute(Z,I),E.fromBufferAttribute(Z,T),O.fromBufferAttribute(Z,M),N.sub(W),X.sub(W),E.sub(F),O.sub(F);let z=1/(E.x*O.y-O.x*E.y);if(!isFinite(z))return;V.copy(N).multiplyScalar(O.y).addScaledVector(X,-E.y).multiplyScalar(z),D.copy(X).multiplyScalar(E.x).addScaledVector(N,-O.x).multiplyScalar(z),q[I].add(V),q[T].add(V),q[M].add(V),Y[I].add(D),Y[T].add(D),Y[M].add(D)}let G=this.groups;if(G.length===0)G=[{start:0,count:J.count}];for(let I=0,T=G.length;I<T;++I){let M=G[I],z=M.start,S=M.count;for(let x=z,f=z+S;x<f;x+=3)H(J.getX(x+0),J.getX(x+1),J.getX(x+2))}let _=new A,R=new A,k=new A,C=new A;function L(I){k.fromBufferAttribute(K,I),C.copy(k);let T=q[I];_.copy(T),_.sub(k.multiplyScalar(k.dot(T))).normalize(),R.crossVectors(C,T);let z=R.dot(Y[I])<0?-1:1;U.setXYZW(I,_.x,_.y,_.z,z)}for(let I=0,T=G.length;I<T;++I){let M=G[I],z=M.start,S=M.count;for(let x=z,f=z+S;x<f;x+=3)L(J.getX(x+0)),L(J.getX(x+1)),L(J.getX(x+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new j9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let F=0,E=$.count;F<E;F++)$.setXYZ(F,0,0,0);let K=new A,Z=new A,U=new A,q=new A,Y=new A,W=new A,N=new A,X=new A;if(J)for(let F=0,E=J.count;F<E;F+=3){let O=J.getX(F+0),V=J.getX(F+1),D=J.getX(F+2);K.fromBufferAttribute(Q,O),Z.fromBufferAttribute(Q,V),U.fromBufferAttribute(Q,D),N.subVectors(U,Z),X.subVectors(K,Z),N.cross(X),q.fromBufferAttribute($,O),Y.fromBufferAttribute($,V),W.fromBufferAttribute($,D),q.add(N),Y.add(N),W.add(N),$.setXYZ(O,q.x,q.y,q.z),$.setXYZ(V,Y.x,Y.y,Y.z),$.setXYZ(D,W.x,W.y,W.z)}else for(let F=0,E=Q.count;F<E;F+=3)K.fromBufferAttribute(Q,F+0),Z.fromBufferAttribute(Q,F+1),U.fromBufferAttribute(Q,F+2),N.subVectors(U,Z),X.subVectors(K,Z),N.cross(X),$.setXYZ(F+0,N.x,N.y,N.z),$.setXYZ(F+1,N.x,N.y,N.z),$.setXYZ(F+2,N.x,N.y,N.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)E9.fromBufferAttribute(J,Q),E9.normalize(),J.setXYZ(Q,E9.x,E9.y,E9.z)}toNonIndexed(){function J(q,Y){let{array:W,itemSize:N,normalized:X}=q,F=new W.constructor(Y.length*N),E=0,O=0;for(let V=0,D=Y.length;V<D;V++){if(q.isInterleavedBufferAttribute)E=Y[V]*q.data.stride+q.offset;else E=Y[V]*N;for(let H=0;H<N;H++)F[O++]=W[E++]}return new j9(F,N,X)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new t8,$=this.index.array,K=this.attributes;for(let q in K){let Y=K[q],W=J(Y,$);Q.setAttribute(q,W)}let Z=this.morphAttributes;for(let q in Z){let Y=[],W=Z[q];for(let N=0,X=W.length;N<X;N++){let F=W[N],E=J(F,$);Y.push(E)}Q.morphAttributes[q]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let q=0,Y=U.length;q<Y;q++){let W=U[q];Q.addGroup(W.start,W.count,W.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let Y=this.parameters;for(let W in Y)if(Y[W]!==void 0)J[W]=Y[W];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let W=$[Y];J.data.attributes[Y]=W.toJSON(J.data)}let K={},Z=!1;for(let Y in this.morphAttributes){let W=this.morphAttributes[Y],N=[];for(let X=0,F=W.length;X<F;X++){let E=W[X];N.push(E.toJSON(J.data))}if(N.length>0)K[Y]=N,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let q=this.boundingSphere;if(q!==null)J.data.boundingSphere={center:q.center.toArray(),radius:q.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let K=J.attributes;for(let W in K){let N=K[W];this.setAttribute(W,N.clone(Q))}let Z=J.morphAttributes;for(let W in Z){let N=[],X=Z[W];for(let F=0,E=X.length;F<E;F++)N.push(X[F].clone(Q));this.morphAttributes[W]=N}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let W=0,N=U.length;W<N;W++){let X=U[W];this.addGroup(X.start,X.count,X.materialIndex)}let q=J.boundingBox;if(q!==null)this.boundingBox=q.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var tZ=new I8,NJ=new p7,FQ=new g7,eZ=new A,OQ=new A,HQ=new A,GQ=new A,m$=new A,DQ=new A,JU=new A,VQ=new A;class y extends l8{constructor(J=new t8,Q=new JJ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let q=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[q]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,K=$.attributes.position,Z=$.morphAttributes.position,U=$.morphTargetsRelative;Q.fromBufferAttribute(K,J);let q=this.morphTargetInfluences;if(Z&&q){DQ.set(0,0,0);for(let Y=0,W=Z.length;Y<W;Y++){let N=q[Y],X=Z[Y];if(N===0)continue;if(m$.fromBufferAttribute(X,J),U)DQ.addScaledVector(m$,N);else DQ.addScaledVector(m$.sub(Q),N)}Q.add(DQ)}return Q}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(FQ.copy($.boundingSphere),FQ.applyMatrix4(Z),NJ.copy(J.ray).recast(J.near),FQ.containsPoint(NJ.origin)===!1){if(NJ.intersectSphere(FQ,eZ)===null)return;if(NJ.origin.distanceToSquared(eZ)>(J.far-J.near)**2)return}if(tZ.copy(Z).invert(),NJ.copy(J.ray).applyMatrix4(tZ),$.boundingBox!==null){if(NJ.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,NJ)}_computeIntersections(J,Q,$){let K,Z=this.geometry,U=this.material,q=Z.index,Y=Z.attributes.position,W=Z.attributes.uv,N=Z.attributes.uv1,X=Z.attributes.normal,F=Z.groups,E=Z.drawRange;if(q!==null)if(Array.isArray(U))for(let O=0,V=F.length;O<V;O++){let D=F[O],H=U[D.materialIndex],G=Math.max(D.start,E.start),_=Math.min(q.count,Math.min(D.start+D.count,E.start+E.count));for(let R=G,k=_;R<k;R+=3){let C=q.getX(R),L=q.getX(R+1),I=q.getX(R+2);if(K=RQ(this,H,J,$,W,N,X,C,L,I),K)K.faceIndex=Math.floor(R/3),K.face.materialIndex=D.materialIndex,Q.push(K)}}else{let O=Math.max(0,E.start),V=Math.min(q.count,E.start+E.count);for(let D=O,H=V;D<H;D+=3){let G=q.getX(D),_=q.getX(D+1),R=q.getX(D+2);if(K=RQ(this,U,J,$,W,N,X,G,_,R),K)K.faceIndex=Math.floor(D/3),Q.push(K)}}else if(Y!==void 0)if(Array.isArray(U))for(let O=0,V=F.length;O<V;O++){let D=F[O],H=U[D.materialIndex],G=Math.max(D.start,E.start),_=Math.min(Y.count,Math.min(D.start+D.count,E.start+E.count));for(let R=G,k=_;R<k;R+=3){let C=R,L=R+1,I=R+2;if(K=RQ(this,H,J,$,W,N,X,C,L,I),K)K.faceIndex=Math.floor(R/3),K.face.materialIndex=D.materialIndex,Q.push(K)}}else{let O=Math.max(0,E.start),V=Math.min(Y.count,E.start+E.count);for(let D=O,H=V;D<H;D+=3){let G=D,_=D+1,R=D+2;if(K=RQ(this,U,J,$,W,N,X,G,_,R),K)K.faceIndex=Math.floor(D/3),Q.push(K)}}}}function wq(J,Q,$,K,Z,U,q,Y){let W;if(Q.side===1)W=K.intersectTriangle(q,U,Z,!0,Y);else W=K.intersectTriangle(Z,U,q,Q.side===0,Y);if(W===null)return null;VQ.copy(Y),VQ.applyMatrix4(J.matrixWorld);let N=$.ray.origin.distanceTo(VQ);if(N<$.near||N>$.far)return null;return{distance:N,point:VQ.clone(),object:J}}function RQ(J,Q,$,K,Z,U,q,Y,W,N){J.getVertexPosition(Y,OQ),J.getVertexPosition(W,HQ),J.getVertexPosition(N,GQ);let X=wq(J,Q,$,K,OQ,HQ,GQ,JU);if(X){let F=new A;if(n9.getBarycoord(JU,OQ,HQ,GQ,F),Z)X.uv=n9.getInterpolatedAttribute(Z,Y,W,N,F,new R0);if(U)X.uv1=n9.getInterpolatedAttribute(U,Y,W,N,F,new R0);if(q){if(X.normal=n9.getInterpolatedAttribute(q,Y,W,N,F,new A),X.normal.dot(K.direction)>0)X.normal.multiplyScalar(-1)}let E={a:Y,b:W,c:N,normal:new A,materialIndex:0};n9.getNormal(OQ,HQ,GQ,E.normal),X.face=E,X.barycoord=F}return X}class r extends t8{constructor(J=1,Q=1,$=1,K=1,Z=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:U};let q=this;K=Math.floor(K),Z=Math.floor(Z),U=Math.floor(U);let Y=[],W=[],N=[],X=[],F=0,E=0;O("z","y","x",-1,-1,$,Q,J,U,Z,0),O("z","y","x",1,-1,$,Q,-J,U,Z,1),O("x","z","y",1,1,J,$,Q,K,U,2),O("x","z","y",1,-1,J,$,-Q,K,U,3),O("x","y","z",1,-1,J,Q,$,K,Z,4),O("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(Y),this.setAttribute("position",new O8(W,3)),this.setAttribute("normal",new O8(N,3)),this.setAttribute("uv",new O8(X,2));function O(V,D,H,G,_,R,k,C,L,I,T){let M=R/L,z=k/I,S=R/2,x=k/2,f=C/2,u=L+1,g=I+1,c=0,a=0,l=new A;for(let $0=0;$0<g;$0++){let N0=$0*z-x;for(let H0=0;H0<u;H0++){let W0=H0*M-S;l[V]=W0*G,l[D]=N0*_,l[H]=f,W.push(l.x,l.y,l.z),l[V]=0,l[D]=0,l[H]=C>0?1:-1,N.push(l.x,l.y,l.z),X.push(H0/L),X.push(1-$0/I),c+=1}}for(let $0=0;$0<I;$0++)for(let N0=0;N0<L;N0++){let H0=F+N0+u*$0,W0=F+N0+u*($0+1),i=F+(N0+1)+u*($0+1),Y0=F+(N0+1)+u*$0;Y.push(H0,W0,Y0),Y.push(W0,i,Y0),a+=6}q.addGroup(E,a,T),E+=a,F+=c}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function zJ(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(Z&&(Z.isColor||Z.isMatrix3||Z.isMatrix4||Z.isVector2||Z.isVector3||Z.isVector4||Z.isTexture||Z.isQuaternion))if(Z.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function B9(J){let Q={};for(let $=0;$<J.length;$++){let K=zJ(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function Sq(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function uK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return V8.workingColorSpace}var D1={clone:zJ,merge:B9},jq=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yq=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class D6 extends MJ{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jq,this.fragmentShader=yq,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=zJ(J.uniforms),this.uniformsGroups=Sq(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let U=this.uniforms[K].value;if(U&&U.isTexture)Q.uniforms[K]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[K]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[K]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[K]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[K]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[K]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[K]={type:"m4",value:U.toArray()};else Q.uniforms[K]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class sQ extends l8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new I8,this.projectionMatrix=new I8,this.projectionMatrixInverse=new I8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var o6=new A,QU=new R0,$U=new R0;class F9 extends sQ{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=XJ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(L7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return XJ*2*Math.atan(Math.tan(L7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){o6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(o6.x,o6.y).multiplyScalar(-J/o6.z),o6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(o6.x,o6.y).multiplyScalar(-J/o6.z)}getViewSize(J,Q){return this.getViewBounds(J,QU,$U),Q.subVectors($U,QU)}setViewOffset(J,Q,$,K,Z,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(L7*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:W}=U;Z+=U.offsetX*K/Y,Q-=U.offsetY*$/W,K*=U.width/Y,$*=U.height/W}let q=this.filmOffset;if(q!==0)Z+=J*q/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var pJ=-90,mJ=1;class dK extends l8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new F9(pJ,mJ,J,Q);K.layers=this.layers,this.add(K);let Z=new F9(pJ,mJ,J,Q);Z.layers=this.layers,this.add(Z);let U=new F9(pJ,mJ,J,Q);U.layers=this.layers,this.add(U);let q=new F9(pJ,mJ,J,Q);q.layers=this.layers,this.add(q);let Y=new F9(pJ,mJ,J,Q);Y.layers=this.layers,this.add(Y);let W=new F9(pJ,mJ,J,Q);W.layers=this.layers,this.add(W)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,U,q,Y]=Q;for(let W of Q)this.remove(W);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),q.up.set(0,1,0),q.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),q.up.set(0,-1,0),q.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let W of Q)this.add(W),W.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,U,q,Y,W,N]=this.children,X=J.getRenderTarget(),F=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,K),J.render(Q,Z),J.setRenderTarget($,1,K),J.render(Q,U),J.setRenderTarget($,2,K),J.render(Q,q),J.setRenderTarget($,3,K),J.render(Q,Y),J.setRenderTarget($,4,K),J.render(Q,W),$.texture.generateMipmaps=V,J.setRenderTarget($,5,K),J.render(Q,N),J.setRenderTarget(X,F,E),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class iQ extends R9{constructor(J,Q,$,K,Z,U,q,Y,W,N){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,K,Z,U,q,Y,W,N);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class lK extends b6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new iQ(K,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new r(5,5,5),Z=new D6({name:"CubemapFromEquirect",uniforms:zJ($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});Z.uniforms.tEquirect.value=Q;let U=new y(K,Z),q=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new dK(1,10,this).update(J,U),Q.minFilter=q,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q,$,K){let Z=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,K);J.setRenderTarget(Z)}}class m7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new G8(J),this.density=Q}clone(){return new m7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class kJ extends l8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new K6,this.environmentIntensity=1,this.environmentRotation=new K6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class cK extends R9{constructor(J=null,Q=1,$=1,K,Z,U,q,Y,W=1003,N=1003,X,F){super(null,U,q,Y,W,N,K,Z,X,F);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var u$=new A,vq=new A,fq=new Y8;class $6{constructor(J=new A(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=u$.subVectors($,Q).cross(vq.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(u$),K=this.normal.dot($);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let Z=-(J.start.dot(this.normal)+this.constant)/K;if(Z<0||Z>1)return null;return Q.copy(J.start).addScaledVector($,Z)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||fq.getNormalMatrix(J),K=this.coplanarPoint(u$).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var WJ=new g7,MQ=new A;class u7{constructor(J=new $6,Q=new $6,$=new $6,K=new $6,Z=new $6,U=new $6){this.planes=[J,Q,$,K,Z,U]}set(J,Q,$,K,Z,U){let q=this.planes;return q[0].copy(J),q[1].copy(Q),q[2].copy($),q[3].copy(K),q[4].copy(Z),q[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,K=J.elements,Z=K[0],U=K[1],q=K[2],Y=K[3],W=K[4],N=K[5],X=K[6],F=K[7],E=K[8],O=K[9],V=K[10],D=K[11],H=K[12],G=K[13],_=K[14],R=K[15];if($[0].setComponents(Y-Z,F-W,D-E,R-H).normalize(),$[1].setComponents(Y+Z,F+W,D+E,R+H).normalize(),$[2].setComponents(Y+U,F+N,D+O,R+G).normalize(),$[3].setComponents(Y-U,F-N,D-O,R-G).normalize(),$[4].setComponents(Y-q,F-X,D-V,R-_).normalize(),Q===2000)$[5].setComponents(Y+q,F+X,D+V,R+_).normalize();else if(Q===2001)$[5].setComponents(q,X,V,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();WJ.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();WJ.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(WJ)}intersectsSprite(J){return WJ.center.set(0,0,0),WJ.radius=0.7071067811865476,WJ.applyMatrix4(J.matrixWorld),this.intersectsSphere(WJ)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(MQ.x=K.normal.x>0?J.max.x:J.min.x,MQ.y=K.normal.y>0?J.max.y:J.min.y,MQ.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(MQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class m0 extends l8{constructor(){super();this.isGroup=!0,this.type="Group"}}class d7 extends R9{constructor(J,Q,$,K,Z,U,q,Y,W){super(J,Q,$,K,Z,U,q,Y,W);this.isCanvasTexture=!0,this.needsUpdate=!0}}class oQ extends R9{constructor(J,Q,$,K,Z,U,q,Y,W,N=1026){if(N!==1026&&N!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&N===1026)$=1014;if($===void 0&&N===1027)$=1020;super(null,K,Z,U,q,Y,N,$,W);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=q!==void 0?q:1003,this.minFilter=Y!==void 0?Y:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class i9{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),Z=0;Q.push(0);for(let U=1;U<=J;U++)$=this.getPoint(U/J),Z+=$.distanceTo(K),Q.push(Z),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),K=0,Z=$.length,U;if(Q)U=Q;else U=J*$[Z-1];let q=0,Y=Z-1,W;while(q<=Y)if(K=Math.floor(q+(Y-q)/2),W=$[K]-U,W<0)q=K+1;else if(W>0)Y=K-1;else{Y=K;break}if(K=Y,$[K]===U)return K/(Z-1);let N=$[K],F=$[K+1]-N,E=(U-N)/F;return(K+E)/(Z-1)}getTangent(J,Q){let K=J-0.0001,Z=J+0.0001;if(K<0)K=0;if(Z>1)Z=1;let U=this.getPoint(K),q=this.getPoint(Z),Y=Q||(U.isVector2?new R0:new A);return Y.copy(q).sub(U).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new A,K=[],Z=[],U=[],q=new A,Y=new I8;for(let E=0;E<=J;E++){let O=E/J;K[E]=this.getTangentAt(O,new A)}Z[0]=new A,U[0]=new A;let W=Number.MAX_VALUE,N=Math.abs(K[0].x),X=Math.abs(K[0].y),F=Math.abs(K[0].z);if(N<=W)W=N,$.set(1,0,0);if(X<=W)W=X,$.set(0,1,0);if(F<=W)$.set(0,0,1);q.crossVectors(K[0],$).normalize(),Z[0].crossVectors(K[0],q),U[0].crossVectors(K[0],Z[0]);for(let E=1;E<=J;E++){if(Z[E]=Z[E-1].clone(),U[E]=U[E-1].clone(),q.crossVectors(K[E-1],K[E]),q.length()>Number.EPSILON){q.normalize();let O=Math.acos(W8(K[E-1].dot(K[E]),-1,1));Z[E].applyMatrix4(Y.makeRotationAxis(q,O))}U[E].crossVectors(K[E],Z[E])}if(Q===!0){let E=Math.acos(W8(Z[0].dot(Z[J]),-1,1));if(E/=J,K[0].dot(q.crossVectors(Z[0],Z[J]))>0)E=-E;for(let O=1;O<=J;O++)Z[O].applyMatrix4(Y.makeRotationAxis(K[O],E*O)),U[O].crossVectors(K[O],Z[O])}return{tangents:K,normals:Z,binormals:U}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class l7 extends i9{constructor(J=0,Q=0,$=1,K=1,Z=0,U=Math.PI*2,q=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=Z,this.aEndAngle=U,this.aClockwise=q,this.aRotation=Y}getPoint(J,Q=new R0){let $=Q,K=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,U=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=K;while(Z>K)Z-=K;if(Z<Number.EPSILON)if(U)Z=0;else Z=K;if(this.aClockwise===!0&&!U)if(Z===K)Z=-K;else Z=Z-K;let q=this.aStartAngle+J*Z,Y=this.aX+this.xRadius*Math.cos(q),W=this.aY+this.yRadius*Math.sin(q);if(this.aRotation!==0){let N=Math.cos(this.aRotation),X=Math.sin(this.aRotation),F=Y-this.aX,E=W-this.aY;Y=F*N-E*X+this.aX,W=F*X+E*N+this.aY}return $.set(Y,W)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class nK extends l7{constructor(J,Q,$,K,Z,U){super(J,Q,$,$,K,Z,U);this.isArcCurve=!0,this.type="ArcCurve"}}function sK(){let J=0,Q=0,$=0,K=0;function Z(U,q,Y,W){J=U,Q=Y,$=-3*U+3*q-2*Y-W,K=2*U-2*q+Y+W}return{initCatmullRom:function(U,q,Y,W,N){Z(q,Y,N*(Y-U),N*(W-q))},initNonuniformCatmullRom:function(U,q,Y,W,N,X,F){let E=(q-U)/N-(Y-U)/(N+X)+(Y-q)/X,O=(Y-q)/X-(W-q)/(X+F)+(W-Y)/F;E*=X,O*=X,Z(q,Y,E,O)},calc:function(U){let q=U*U,Y=q*U;return J+Q*U+$*q+K*Y}}}var zQ=new A,d$=new sK,l$=new sK,c$=new sK;class J7 extends i9{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new A){let $=Q,K=this.points,Z=K.length,U=(Z-(this.closed?0:1))*J,q=Math.floor(U),Y=U-q;if(this.closed)q+=q>0?0:(Math.floor(Math.abs(q)/Z)+1)*Z;else if(Y===0&&q===Z-1)q=Z-2,Y=1;let W,N;if(this.closed||q>0)W=K[(q-1)%Z];else zQ.subVectors(K[0],K[1]).add(K[0]),W=zQ;let X=K[q%Z],F=K[(q+1)%Z];if(this.closed||q+2<Z)N=K[(q+2)%Z];else zQ.subVectors(K[Z-1],K[Z-2]).add(K[Z-1]),N=zQ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,O=Math.pow(W.distanceToSquared(X),E),V=Math.pow(X.distanceToSquared(F),E),D=Math.pow(F.distanceToSquared(N),E);if(V<0.0001)V=1;if(O<0.0001)O=V;if(D<0.0001)D=V;d$.initNonuniformCatmullRom(W.x,X.x,F.x,N.x,O,V,D),l$.initNonuniformCatmullRom(W.y,X.y,F.y,N.y,O,V,D),c$.initNonuniformCatmullRom(W.z,X.z,F.z,N.z,O,V,D)}else if(this.curveType==="catmullrom")d$.initCatmullRom(W.x,X.x,F.x,N.x,this.tension),l$.initCatmullRom(W.y,X.y,F.y,N.y,this.tension),c$.initCatmullRom(W.z,X.z,F.z,N.z,this.tension);return $.set(d$.calc(Y),l$.calc(Y),c$.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new A().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function KU(J,Q,$,K,Z){let U=(K-Q)*0.5,q=(Z-$)*0.5,Y=J*J,W=J*Y;return(2*$-2*K+U+q)*W+(-3*$+3*K-2*U-q)*Y+U*J+$}function xq(J,Q){let $=1-J;return $*$*Q}function bq(J,Q){return 2*(1-J)*J*Q}function hq(J,Q){return J*J*Q}function C7(J,Q,$,K){return xq(J,Q)+bq(J,$)+hq(J,K)}function gq(J,Q){let $=1-J;return $*$*$*Q}function pq(J,Q){let $=1-J;return 3*$*$*J*Q}function mq(J,Q){return 3*(1-J)*J*J*Q}function uq(J,Q){return J*J*J*Q}function P7(J,Q,$,K,Z){return gq(J,Q)+pq(J,$)+mq(J,K)+uq(J,Z)}class aQ extends i9{constructor(J=new R0,Q=new R0,$=new R0,K=new R0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new R0){let $=Q,K=this.v0,Z=this.v1,U=this.v2,q=this.v3;return $.set(P7(J,K.x,Z.x,U.x,q.x),P7(J,K.y,Z.y,U.y,q.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class iK extends i9{constructor(J=new A,Q=new A,$=new A,K=new A){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new A){let $=Q,K=this.v0,Z=this.v1,U=this.v2,q=this.v3;return $.set(P7(J,K.x,Z.x,U.x,q.x),P7(J,K.y,Z.y,U.y,q.y),P7(J,K.z,Z.z,U.z,q.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class rQ extends i9{constructor(J=new R0,Q=new R0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new R0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new R0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class oK extends i9{constructor(J=new A,Q=new A){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new A){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class tQ extends i9{constructor(J=new R0,Q=new R0,$=new R0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new R0){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(C7(J,K.x,Z.x,U.x),C7(J,K.y,Z.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class eQ extends i9{constructor(J=new A,Q=new A,$=new A){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new A){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(C7(J,K.x,Z.x,U.x),C7(J,K.y,Z.y,U.y),C7(J,K.z,Z.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class J$ extends i9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new R0){let $=Q,K=this.points,Z=(K.length-1)*J,U=Math.floor(Z),q=Z-U,Y=K[U===0?U:U-1],W=K[U],N=K[U>K.length-2?K.length-1:U+1],X=K[U>K.length-3?K.length-1:U+2];return $.set(KU(q,Y.x,W.x,N.x,X.x),KU(q,Y.y,W.y,N.y,X.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new R0().fromArray(K))}return this}}var LQ=Object.freeze({__proto__:null,ArcCurve:nK,CatmullRomCurve3:J7,CubicBezierCurve:aQ,CubicBezierCurve3:iK,EllipseCurve:l7,LineCurve:rQ,LineCurve3:oK,QuadraticBezierCurve:tQ,QuadraticBezierCurve3:eQ,SplineCurve:J$});class aK extends i9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new LQ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),K=this.getCurveLengths(),Z=0;while(Z<K.length){if(K[Z]>=$){let U=K[Z]-$,q=this.curves[Z],Y=q.getLength(),W=Y===0?0:1-U/Y;return q.getPointAt(W,Q)}Z++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,K=this.curves.length;$<K;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let K=0,Z=this.curves;K<Z.length;K++){let U=Z[K],q=U.isEllipseCurve?J*2:U.isLineCurve||U.isLineCurve3?1:U.isSplineCurve?J*U.points.length:J,Y=U.getPoints(q);for(let W=0;W<Y.length;W++){let N=Y[W];if($&&$.equals(N))continue;Q.push(N),$=N}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(K.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let K=this.curves[Q];J.curves.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(new LQ[K.type]().fromJSON(K))}return this}}class cJ extends aK{constructor(J){super();if(this.type="Path",this.currentPoint=new R0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new rQ(this.currentPoint.clone(),new R0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,K){let Z=new tQ(this.currentPoint.clone(),new R0(J,Q),new R0($,K));return this.curves.push(Z),this.currentPoint.set($,K),this}bezierCurveTo(J,Q,$,K,Z,U){let q=new aQ(this.currentPoint.clone(),new R0(J,Q),new R0($,K),new R0(Z,U));return this.curves.push(q),this.currentPoint.set(Z,U),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new J$(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,K,Z,U){let q=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+q,Q+Y,$,K,Z,U),this}absarc(J,Q,$,K,Z,U){return this.absellipse(J,Q,$,$,K,Z,U),this}ellipse(J,Q,$,K,Z,U,q,Y){let W=this.currentPoint.x,N=this.currentPoint.y;return this.absellipse(J+W,Q+N,$,K,Z,U,q,Y),this}absellipse(J,Q,$,K,Z,U,q,Y){let W=new l7(J,Q,$,K,Z,U,q,Y);if(this.curves.length>0){let X=W.getPoint(0);if(!X.equals(this.currentPoint))this.lineTo(X.x,X.y)}this.curves.push(W);let N=W.getPoint(1);return this.currentPoint.copy(N),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class h6 extends t8{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let Z=[],U=[],q=[],Y=[],W=new A,N=new R0;U.push(0,0,0),q.push(0,0,1),Y.push(0.5,0.5);for(let X=0,F=3;X<=Q;X++,F+=3){let E=$+X/Q*K;W.x=J*Math.cos(E),W.y=J*Math.sin(E),U.push(W.x,W.y,W.z),q.push(0,0,1),N.x=(U[F]/J+1)/2,N.y=(U[F+1]/J+1)/2,Y.push(N.x,N.y)}for(let X=1;X<=Q;X++)Z.push(X,X+1,0);this.setIndex(Z),this.setAttribute("position",new O8(U,3)),this.setAttribute("normal",new O8(q,3)),this.setAttribute("uv",new O8(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new h6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class e0 extends t8{constructor(J=1,Q=1,$=1,K=32,Z=1,U=!1,q=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:Z,openEnded:U,thetaStart:q,thetaLength:Y};let W=this;K=Math.floor(K),Z=Math.floor(Z);let N=[],X=[],F=[],E=[],O=0,V=[],D=$/2,H=0;if(G(),U===!1){if(J>0)_(!0);if(Q>0)_(!1)}this.setIndex(N),this.setAttribute("position",new O8(X,3)),this.setAttribute("normal",new O8(F,3)),this.setAttribute("uv",new O8(E,2));function G(){let R=new A,k=new A,C=0,L=(Q-J)/$;for(let I=0;I<=Z;I++){let T=[],M=I/Z,z=M*(Q-J)+J;for(let S=0;S<=K;S++){let x=S/K,f=x*Y+q,u=Math.sin(f),g=Math.cos(f);k.x=z*u,k.y=-M*$+D,k.z=z*g,X.push(k.x,k.y,k.z),R.set(u,L,g).normalize(),F.push(R.x,R.y,R.z),E.push(x,1-M),T.push(O++)}V.push(T)}for(let I=0;I<K;I++)for(let T=0;T<Z;T++){let M=V[T][I],z=V[T+1][I],S=V[T+1][I+1],x=V[T][I+1];if(J>0||T!==0)N.push(M,z,x),C+=3;if(Q>0||T!==Z-1)N.push(z,S,x),C+=3}W.addGroup(H,C,0),H+=C}function _(R){let k=O,C=new R0,L=new A,I=0,T=R===!0?J:Q,M=R===!0?1:-1;for(let S=1;S<=K;S++)X.push(0,D*M,0),F.push(0,M,0),E.push(0.5,0.5),O++;let z=O;for(let S=0;S<=K;S++){let f=S/K*Y+q,u=Math.cos(f),g=Math.sin(f);L.x=T*g,L.y=D*M,L.z=T*u,X.push(L.x,L.y,L.z),F.push(0,M,0),C.x=u*0.5+0.5,C.y=g*0.5*M+0.5,E.push(C.x,C.y),O++}for(let S=0;S<K;S++){let x=k+S,f=z+S;if(R===!0)N.push(f,f+1,x);else N.push(f+1,f,x);I+=3}W.addGroup(H,I,R===!0?1:2),H+=I}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new e0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class s8 extends cJ{constructor(J){super(J);this.uuid=DJ(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,K=this.holes.length;$<K;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let K=this.holes[Q];J.holes.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(new cJ().fromJSON(K))}return this}}var dq={triangulate:function(J,Q,$=2){let K=Q&&Q.length,Z=K?Q[0]*$:J.length,U=V1(J,0,Z,$,!0),q=[];if(!U||U.next===U.prev)return q;let Y,W,N,X,F,E,O;if(K)U=iq(J,Q,U,$);if(J.length>80*$){Y=N=J[0],W=X=J[1];for(let V=$;V<Z;V+=$){if(F=J[V],E=J[V+1],F<Y)Y=F;if(E<W)W=E;if(F>N)N=F;if(E>X)X=E}O=Math.max(N-Y,X-W),O=O!==0?32767/O:0}return T7(U,q,$,Y,W,O,0),q}};function V1(J,Q,$,K,Z){let U,q;if(Z===UY(J,Q,$,K)>0)for(U=Q;U<$;U+=K)q=ZU(U,J[U],J[U+1],q);else for(U=$-K;U>=Q;U-=K)q=ZU(U,J[U],J[U+1],q);if(q&&Q$(q,q.next))S7(q),q=q.next;return q}function EJ(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,K;do if(K=!1,!$.steiner&&(Q$($,$.next)||h8($.prev,$,$.next)===0)){if(S7($),$=Q=$.prev,$===$.next)break;K=!0}else $=$.next;while(K||$!==Q);return Q}function T7(J,Q,$,K,Z,U,q){if(!J)return;if(!q&&U)eq(J,K,Z,U);let Y=J,W,N;while(J.prev!==J.next){if(W=J.prev,N=J.next,U?cq(J,K,Z,U):lq(J)){Q.push(W.i/$|0),Q.push(J.i/$|0),Q.push(N.i/$|0),S7(J),J=N.next,Y=N.next;continue}if(J=N,J===Y){if(!q)T7(EJ(J),Q,$,K,Z,U,1);else if(q===1)J=nq(EJ(J),Q,$),T7(J,Q,$,K,Z,U,2);else if(q===2)sq(J,Q,$,K,Z,U);break}}}function lq(J){let Q=J.prev,$=J,K=J.next;if(h8(Q,$,K)>=0)return!1;let Z=Q.x,U=$.x,q=K.x,Y=Q.y,W=$.y,N=K.y,X=Z<U?Z<q?Z:q:U<q?U:q,F=Y<W?Y<N?Y:N:W<N?W:N,E=Z>U?Z>q?Z:q:U>q?U:q,O=Y>W?Y>N?Y:N:W>N?W:N,V=K.next;while(V!==Q){if(V.x>=X&&V.x<=E&&V.y>=F&&V.y<=O&&dJ(Z,Y,U,W,q,N,V.x,V.y)&&h8(V.prev,V,V.next)>=0)return!1;V=V.next}return!0}function cq(J,Q,$,K){let Z=J.prev,U=J,q=J.next;if(h8(Z,U,q)>=0)return!1;let Y=Z.x,W=U.x,N=q.x,X=Z.y,F=U.y,E=q.y,O=Y<W?Y<N?Y:N:W<N?W:N,V=X<F?X<E?X:E:F<E?F:E,D=Y>W?Y>N?Y:N:W>N?W:N,H=X>F?X>E?X:E:F>E?F:E,G=i$(O,V,Q,$,K),_=i$(D,H,Q,$,K),R=J.prevZ,k=J.nextZ;while(R&&R.z>=G&&k&&k.z<=_){if(R.x>=O&&R.x<=D&&R.y>=V&&R.y<=H&&R!==Z&&R!==q&&dJ(Y,X,W,F,N,E,R.x,R.y)&&h8(R.prev,R,R.next)>=0)return!1;if(R=R.prevZ,k.x>=O&&k.x<=D&&k.y>=V&&k.y<=H&&k!==Z&&k!==q&&dJ(Y,X,W,F,N,E,k.x,k.y)&&h8(k.prev,k,k.next)>=0)return!1;k=k.nextZ}while(R&&R.z>=G){if(R.x>=O&&R.x<=D&&R.y>=V&&R.y<=H&&R!==Z&&R!==q&&dJ(Y,X,W,F,N,E,R.x,R.y)&&h8(R.prev,R,R.next)>=0)return!1;R=R.prevZ}while(k&&k.z<=_){if(k.x>=O&&k.x<=D&&k.y>=V&&k.y<=H&&k!==Z&&k!==q&&dJ(Y,X,W,F,N,E,k.x,k.y)&&h8(k.prev,k,k.next)>=0)return!1;k=k.nextZ}return!0}function nq(J,Q,$){let K=J;do{let Z=K.prev,U=K.next.next;if(!Q$(Z,U)&&R1(Z,K,K.next,U)&&w7(Z,U)&&w7(U,Z))Q.push(Z.i/$|0),Q.push(K.i/$|0),Q.push(U.i/$|0),S7(K),S7(K.next),K=J=U;K=K.next}while(K!==J);return EJ(K)}function sq(J,Q,$,K,Z,U){let q=J;do{let Y=q.next.next;while(Y!==q.prev){if(q.i!==Y.i&&$Y(q,Y)){let W=M1(q,Y);q=EJ(q,q.next),W=EJ(W,W.next),T7(q,Q,$,K,Z,U,0),T7(W,Q,$,K,Z,U,0);return}Y=Y.next}q=q.next}while(q!==J)}function iq(J,Q,$,K){let Z=[],U,q,Y,W,N;for(U=0,q=Q.length;U<q;U++){if(Y=Q[U]*K,W=U<q-1?Q[U+1]*K:J.length,N=V1(J,Y,W,K,!1),N===N.next)N.steiner=!0;Z.push(QY(N))}Z.sort(oq);for(U=0;U<Z.length;U++)$=aq(Z[U],$);return $}function oq(J,Q){return J.x-Q.x}function aq(J,Q){let $=rq(J,Q);if(!$)return Q;let K=M1($,J);return EJ(K,K.next),EJ($,$.next)}function rq(J,Q){let $=Q,K=-1/0,Z,U=J.x,q=J.y;do{if(q<=$.y&&q>=$.next.y&&$.next.y!==$.y){let E=$.x+(q-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=U&&E>K){if(K=E,Z=$.x<$.next.x?$:$.next,E===U)return Z}}$=$.next}while($!==Q);if(!Z)return null;let Y=Z,W=Z.x,N=Z.y,X=1/0,F;$=Z;do{if(U>=$.x&&$.x>=W&&U!==$.x&&dJ(q<N?U:K,q,W,N,q<N?K:U,q,$.x,$.y)){if(F=Math.abs(q-$.y)/(U-$.x),w7($,J)&&(F<X||F===X&&($.x>Z.x||$.x===Z.x&&tq(Z,$))))Z=$,X=F}$=$.next}while($!==Y);return Z}function tq(J,Q){return h8(J.prev,J,Q.prev)<0&&h8(Q.next,J,J.next)<0}function eq(J,Q,$,K){let Z=J;do{if(Z.z===0)Z.z=i$(Z.x,Z.y,Q,$,K);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==J);Z.prevZ.nextZ=null,Z.prevZ=null,JY(Z)}function JY(J){let Q,$,K,Z,U,q,Y,W,N=1;do{$=J,J=null,U=null,q=0;while($){q++,K=$,Y=0;for(Q=0;Q<N;Q++)if(Y++,K=K.nextZ,!K)break;W=N;while(Y>0||W>0&&K){if(Y!==0&&(W===0||!K||$.z<=K.z))Z=$,$=$.nextZ,Y--;else Z=K,K=K.nextZ,W--;if(U)U.nextZ=Z;else J=Z;Z.prevZ=U,U=Z}$=K}U.nextZ=null,N*=2}while(q>1);return J}function i$(J,Q,$,K,Z){return J=(J-$)*Z|0,Q=(Q-K)*Z|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function QY(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function dJ(J,Q,$,K,Z,U,q,Y){return(Z-q)*(Q-Y)>=(J-q)*(U-Y)&&(J-q)*(K-Y)>=($-q)*(Q-Y)&&($-q)*(U-Y)>=(Z-q)*(K-Y)}function $Y(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!KY(J,Q)&&(w7(J,Q)&&w7(Q,J)&&ZY(J,Q)&&(h8(J.prev,J,Q.prev)||h8(J,Q.prev,Q))||Q$(J,Q)&&h8(J.prev,J,J.next)>0&&h8(Q.prev,Q,Q.next)>0)}function h8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function Q$(J,Q){return J.x===Q.x&&J.y===Q.y}function R1(J,Q,$,K){let Z=_Q(h8(J,Q,$)),U=_Q(h8(J,Q,K)),q=_Q(h8($,K,J)),Y=_Q(h8($,K,Q));if(Z!==U&&q!==Y)return!0;if(Z===0&&kQ(J,$,Q))return!0;if(U===0&&kQ(J,K,Q))return!0;if(q===0&&kQ($,J,K))return!0;if(Y===0&&kQ($,Q,K))return!0;return!1}function kQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function _Q(J){return J>0?1:J<0?-1:0}function KY(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&R1($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function w7(J,Q){return h8(J.prev,J,J.next)<0?h8(J,Q,J.next)>=0&&h8(J,J.prev,Q)>=0:h8(J,Q,J.prev)<0||h8(J,J.next,Q)<0}function ZY(J,Q){let $=J,K=!1,Z=(J.x+Q.x)/2,U=(J.y+Q.y)/2;do{if($.y>U!==$.next.y>U&&$.next.y!==$.y&&Z<($.next.x-$.x)*(U-$.y)/($.next.y-$.y)+$.x)K=!K;$=$.next}while($!==J);return K}function M1(J,Q){let $=new o$(J.i,J.x,J.y),K=new o$(Q.i,Q.x,Q.y),Z=J.next,U=Q.prev;return J.next=Q,Q.prev=J,$.next=Z,Z.prev=$,K.next=$,$.prev=K,U.next=K,K.prev=U,K}function ZU(J,Q,$,K){let Z=new o$(J,Q,$);if(!K)Z.prev=Z,Z.next=Z;else Z.next=K.next,Z.prev=K,K.next.prev=Z,K.next=Z;return Z}function S7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function o$(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function UY(J,Q,$,K){let Z=0;for(let U=Q,q=$-K;U<$;U+=K)Z+=(J[q]-J[U])*(J[U+1]+J[q+1]),q=U;return Z}class v6{static area(J){let Q=J.length,$=0;for(let K=Q-1,Z=0;Z<Q;K=Z++)$+=J[K].x*J[Z].y-J[Z].x*J[K].y;return $*0.5}static isClockWise(J){return v6.area(J)<0}static triangulateShape(J,Q){let $=[],K=[],Z=[];UU(J),qU($,J);let U=J.length;Q.forEach(UU);for(let Y=0;Y<Q.length;Y++)K.push(U),U+=Q[Y].length,qU($,Q[Y]);let q=dq.triangulate($,K);for(let Y=0;Y<q.length;Y+=3)Z.push(q.slice(Y,Y+3));return Z}}function UU(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function qU(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class y9 extends t8{constructor(J=new s8([new R0(0.5,0.5),new R0(-0.5,0.5),new R0(-0.5,-0.5),new R0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,K=[],Z=[];for(let q=0,Y=J.length;q<Y;q++){let W=J[q];U(W)}this.setAttribute("position",new O8(K,3)),this.setAttribute("uv",new O8(Z,2)),this.computeVertexNormals();function U(q){let Y=[],W=Q.curveSegments!==void 0?Q.curveSegments:12,N=Q.steps!==void 0?Q.steps:1,X=Q.depth!==void 0?Q.depth:1,F=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,E=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,O=Q.bevelSize!==void 0?Q.bevelSize:E-0.1,V=Q.bevelOffset!==void 0?Q.bevelOffset:0,D=Q.bevelSegments!==void 0?Q.bevelSegments:3,H=Q.extrudePath,G=Q.UVGenerator!==void 0?Q.UVGenerator:qY,_,R=!1,k,C,L,I;if(H)_=H.getSpacedPoints(N),R=!0,F=!1,k=H.computeFrenetFrames(N,!1),C=new A,L=new A,I=new A;if(!F)D=0,E=0,O=0,V=0;let T=q.extractPoints(W),M=T.shape,z=T.holes;if(!v6.isClockWise(M)){M=M.reverse();for(let t=0,e=z.length;t<e;t++){let w=z[t];if(v6.isClockWise(w))z[t]=w.reverse()}}let x=v6.triangulateShape(M,z),f=M;for(let t=0,e=z.length;t<e;t++){let w=z[t];M=M.concat(w)}function u(t,e,w){if(!e)console.error("THREE.ExtrudeGeometry: vec does not exist");return t.clone().addScaledVector(e,w)}let g=M.length,c=x.length;function a(t,e,w){let M0,F0,y0,Q0=t.x-e.x,l0=t.y-e.y,L0=w.x-t.x,h0=w.y-t.y,v=Q0*Q0+l0*l0,B=Q0*h0-l0*L0;if(Math.abs(B)>Number.EPSILON){let s=Math.sqrt(v),q0=Math.sqrt(L0*L0+h0*h0),X0=e.x-l0/s,J0=e.y+Q0/s,s0=w.x-h0/q0,P0=w.y+L0/q0,A0=((s0-X0)*h0-(P0-J0)*L0)/(Q0*h0-l0*L0);M0=X0+Q0*A0-t.x,F0=J0+l0*A0-t.y;let a0=M0*M0+F0*F0;if(a0<=2)return new R0(M0,F0);else y0=Math.sqrt(a0/2)}else{let s=!1;if(Q0>Number.EPSILON){if(L0>Number.EPSILON)s=!0}else if(Q0<-Number.EPSILON){if(L0<-Number.EPSILON)s=!0}else if(Math.sign(l0)===Math.sign(h0))s=!0;if(s)M0=-l0,F0=Q0,y0=Math.sqrt(v);else M0=Q0,F0=l0,y0=Math.sqrt(v/2)}return new R0(M0/y0,F0/y0)}let l=[];for(let t=0,e=f.length,w=e-1,M0=t+1;t<e;t++,w++,M0++){if(w===e)w=0;if(M0===e)M0=0;l[t]=a(f[t],f[w],f[M0])}let $0=[],N0,H0=l.concat();for(let t=0,e=z.length;t<e;t++){let w=z[t];N0=[];for(let M0=0,F0=w.length,y0=F0-1,Q0=M0+1;M0<F0;M0++,y0++,Q0++){if(y0===F0)y0=0;if(Q0===F0)Q0=0;N0[M0]=a(w[M0],w[y0],w[Q0])}$0.push(N0),H0=H0.concat(N0)}for(let t=0;t<D;t++){let e=t/D,w=E*Math.cos(e*Math.PI/2),M0=O*Math.sin(e*Math.PI/2)+V;for(let F0=0,y0=f.length;F0<y0;F0++){let Q0=u(f[F0],l[F0],M0);O0(Q0.x,Q0.y,-w)}for(let F0=0,y0=z.length;F0<y0;F0++){let Q0=z[F0];N0=$0[F0];for(let l0=0,L0=Q0.length;l0<L0;l0++){let h0=u(Q0[l0],N0[l0],M0);O0(h0.x,h0.y,-w)}}}let W0=O+V;for(let t=0;t<g;t++){let e=F?u(M[t],H0[t],W0):M[t];if(!R)O0(e.x,e.y,0);else L.copy(k.normals[0]).multiplyScalar(e.x),C.copy(k.binormals[0]).multiplyScalar(e.y),I.copy(_[0]).add(L).add(C),O0(I.x,I.y,I.z)}for(let t=1;t<=N;t++)for(let e=0;e<g;e++){let w=F?u(M[e],H0[e],W0):M[e];if(!R)O0(w.x,w.y,X/N*t);else L.copy(k.normals[t]).multiplyScalar(w.x),C.copy(k.binormals[t]).multiplyScalar(w.y),I.copy(_[t]).add(L).add(C),O0(I.x,I.y,I.z)}for(let t=D-1;t>=0;t--){let e=t/D,w=E*Math.cos(e*Math.PI/2),M0=O*Math.sin(e*Math.PI/2)+V;for(let F0=0,y0=f.length;F0<y0;F0++){let Q0=u(f[F0],l[F0],M0);O0(Q0.x,Q0.y,X+w)}for(let F0=0,y0=z.length;F0<y0;F0++){let Q0=z[F0];N0=$0[F0];for(let l0=0,L0=Q0.length;l0<L0;l0++){let h0=u(Q0[l0],N0[l0],M0);if(!R)O0(h0.x,h0.y,X+w);else O0(h0.x,h0.y+_[N-1].y,_[N-1].x+w)}}}i(),Y0();function i(){let t=K.length/3;if(F){let e=0,w=g*e;for(let M0=0;M0<c;M0++){let F0=x[M0];U0(F0[2]+w,F0[1]+w,F0[0]+w)}e=N+D*2,w=g*e;for(let M0=0;M0<c;M0++){let F0=x[M0];U0(F0[0]+w,F0[1]+w,F0[2]+w)}}else{for(let e=0;e<c;e++){let w=x[e];U0(w[2],w[1],w[0])}for(let e=0;e<c;e++){let w=x[e];U0(w[0]+g*N,w[1]+g*N,w[2]+g*N)}}$.addGroup(t,K.length/3-t,0)}function Y0(){let t=K.length/3,e=0;_0(f,e),e+=f.length;for(let w=0,M0=z.length;w<M0;w++){let F0=z[w];_0(F0,e),e+=F0.length}$.addGroup(t,K.length/3-t,1)}function _0(t,e){let w=t.length;while(--w>=0){let M0=w,F0=w-1;if(F0<0)F0=t.length-1;for(let y0=0,Q0=N+D*2;y0<Q0;y0++){let l0=g*y0,L0=g*(y0+1),h0=e+M0+l0,v=e+F0+l0,B=e+F0+L0,s=e+M0+L0;G0(h0,v,B,s)}}}function O0(t,e,w){Y.push(t),Y.push(e),Y.push(w)}function U0(t,e,w){c0(t),c0(e),c0(w);let M0=K.length/3,F0=G.generateTopUV($,K,M0-3,M0-2,M0-1);b0(F0[0]),b0(F0[1]),b0(F0[2])}function G0(t,e,w,M0){c0(t),c0(e),c0(M0),c0(e),c0(w),c0(M0);let F0=K.length/3,y0=G.generateSideWallUV($,K,F0-6,F0-3,F0-2,F0-1);b0(y0[0]),b0(y0[1]),b0(y0[3]),b0(y0[1]),b0(y0[2]),b0(y0[3])}function c0(t){K.push(Y[t*3+0]),K.push(Y[t*3+1]),K.push(Y[t*3+2])}function b0(t){Z.push(t.x),Z.push(t.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return YY(Q,$,J)}static fromJSON(J,Q){let $=[];for(let Z=0,U=J.shapes.length;Z<U;Z++){let q=Q[J.shapes[Z]];$.push(q)}let K=J.options.extrudePath;if(K!==void 0)J.options.extrudePath=new LQ[K.type]().fromJSON(K);return new y9($,J.options)}}var qY={generateTopUV:function(J,Q,$,K,Z){let U=Q[$*3],q=Q[$*3+1],Y=Q[K*3],W=Q[K*3+1],N=Q[Z*3],X=Q[Z*3+1];return[new R0(U,q),new R0(Y,W),new R0(N,X)]},generateSideWallUV:function(J,Q,$,K,Z,U){let q=Q[$*3],Y=Q[$*3+1],W=Q[$*3+2],N=Q[K*3],X=Q[K*3+1],F=Q[K*3+2],E=Q[Z*3],O=Q[Z*3+1],V=Q[Z*3+2],D=Q[U*3],H=Q[U*3+1],G=Q[U*3+2];if(Math.abs(Y-X)<Math.abs(q-N))return[new R0(q,1-W),new R0(N,1-F),new R0(E,1-V),new R0(D,1-G)];else return[new R0(Y,1-W),new R0(X,1-F),new R0(O,1-V),new R0(H,1-G)]}};function YY(J,Q,$){if($.shapes=[],Array.isArray(J))for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.shapes.push(U.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class M8 extends t8{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,U=Q/2,q=Math.floor($),Y=Math.floor(K),W=q+1,N=Y+1,X=J/q,F=Q/Y,E=[],O=[],V=[],D=[];for(let H=0;H<N;H++){let G=H*F-U;for(let _=0;_<W;_++){let R=_*X-Z;O.push(R,-G,0),V.push(0,0,1),D.push(_/q),D.push(1-H/Y)}}for(let H=0;H<Y;H++)for(let G=0;G<q;G++){let _=G+W*H,R=G+W*(H+1),k=G+1+W*(H+1),C=G+1+W*H;E.push(_,R,C),E.push(R,k,C)}this.setIndex(E),this.setAttribute("position",new O8(O,3)),this.setAttribute("normal",new O8(V,3)),this.setAttribute("uv",new O8(D,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M8(J.width,J.height,J.widthSegments,J.heightSegments)}}class c7 extends t8{constructor(J=0.5,Q=1,$=32,K=1,Z=0,U=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:K,thetaStart:Z,thetaLength:U},$=Math.max(3,$),K=Math.max(1,K);let q=[],Y=[],W=[],N=[],X=J,F=(Q-J)/K,E=new A,O=new R0;for(let V=0;V<=K;V++){for(let D=0;D<=$;D++){let H=Z+D/$*U;E.x=X*Math.cos(H),E.y=X*Math.sin(H),Y.push(E.x,E.y,E.z),W.push(0,0,1),O.x=(E.x/Q+1)/2,O.y=(E.y/Q+1)/2,N.push(O.x,O.y)}X+=F}for(let V=0;V<K;V++){let D=V*($+1);for(let H=0;H<$;H++){let G=H+D,_=G,R=G+$+1,k=G+$+2,C=G+1;q.push(_,R,C),q.push(R,k,C)}}this.setIndex(q),this.setAttribute("position",new O8(Y,3)),this.setAttribute("normal",new O8(W,3)),this.setAttribute("uv",new O8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new c7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class v9 extends t8{constructor(J=new s8([new R0(0,0.5),new R0(-0.5,-0.5),new R0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],K=[],Z=[],U=[],q=0,Y=0;if(Array.isArray(J)===!1)W(J);else for(let N=0;N<J.length;N++)W(J[N]),this.addGroup(q,Y,N),q+=Y,Y=0;this.setIndex($),this.setAttribute("position",new O8(K,3)),this.setAttribute("normal",new O8(Z,3)),this.setAttribute("uv",new O8(U,2));function W(N){let X=K.length/3,F=N.extractPoints(Q),E=F.shape,O=F.holes;if(v6.isClockWise(E)===!1)E=E.reverse();for(let D=0,H=O.length;D<H;D++){let G=O[D];if(v6.isClockWise(G)===!0)O[D]=G.reverse()}let V=v6.triangulateShape(E,O);for(let D=0,H=O.length;D<H;D++){let G=O[D];E=E.concat(G)}for(let D=0,H=E.length;D<H;D++){let G=E[D];K.push(G.x,G.y,0),Z.push(0,0,1),U.push(G.x,G.y)}for(let D=0,H=V.length;D<H;D++){let G=V[D],_=G[0]+X,R=G[1]+X,k=G[2]+X;$.push(_,R,k),Y+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return NY(Q,J)}static fromJSON(J,Q){let $=[];for(let K=0,Z=J.shapes.length;K<Z;K++){let U=Q[J.shapes[K]];$.push(U)}return new v9($,J.curveSegments)}}function NY(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,K=J.length;$<K;$++){let Z=J[$];Q.shapes.push(Z.uuid)}else Q.shapes.push(J.uuid);return Q}class Q7 extends t8{constructor(J=1,Q=32,$=16,K=0,Z=Math.PI*2,U=0,q=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:Z,thetaStart:U,thetaLength:q},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(U+q,Math.PI),W=0,N=[],X=new A,F=new A,E=[],O=[],V=[],D=[];for(let H=0;H<=$;H++){let G=[],_=H/$,R=0;if(H===0&&U===0)R=0.5/Q;else if(H===$&&Y===Math.PI)R=-0.5/Q;for(let k=0;k<=Q;k++){let C=k/Q;X.x=-J*Math.cos(K+C*Z)*Math.sin(U+_*q),X.y=J*Math.cos(U+_*q),X.z=J*Math.sin(K+C*Z)*Math.sin(U+_*q),O.push(X.x,X.y,X.z),F.copy(X).normalize(),V.push(F.x,F.y,F.z),D.push(C+R,1-_),G.push(W++)}N.push(G)}for(let H=0;H<$;H++)for(let G=0;G<Q;G++){let _=N[H][G+1],R=N[H][G],k=N[H+1][G],C=N[H+1][G+1];if(H!==0||U>0)E.push(_,R,C);if(H!==$-1||Y<Math.PI)E.push(R,k,C)}this.setIndex(E),this.setAttribute("position",new O8(O,3)),this.setAttribute("normal",new O8(V,3)),this.setAttribute("uv",new O8(D,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Q7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class Z6 extends t8{constructor(J=1,Q=0.4,$=12,K=48,Z=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:Z},$=Math.floor($),K=Math.floor(K);let U=[],q=[],Y=[],W=[],N=new A,X=new A,F=new A;for(let E=0;E<=$;E++)for(let O=0;O<=K;O++){let V=O/K*Z,D=E/$*Math.PI*2;X.x=(J+Q*Math.cos(D))*Math.cos(V),X.y=(J+Q*Math.cos(D))*Math.sin(V),X.z=Q*Math.sin(D),q.push(X.x,X.y,X.z),N.x=J*Math.cos(V),N.y=J*Math.sin(V),F.subVectors(X,N).normalize(),Y.push(F.x,F.y,F.z),W.push(O/K),W.push(E/$)}for(let E=1;E<=$;E++)for(let O=1;O<=K;O++){let V=(K+1)*E+O-1,D=(K+1)*(E-1)+O-1,H=(K+1)*(E-1)+O,G=(K+1)*E+O;U.push(V,D,G),U.push(D,H,G)}this.setIndex(U),this.setAttribute("position",new O8(q,3)),this.setAttribute("normal",new O8(Y,3)),this.setAttribute("uv",new O8(W,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Z6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class $7 extends t8{constructor(J=new eQ(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),Q=64,$=1,K=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:K,closed:Z};let U=J.computeFrenetFrames(Q,Z);this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals;let q=new A,Y=new A,W=new R0,N=new A,X=[],F=[],E=[],O=[];V(),this.setIndex(O),this.setAttribute("position",new O8(X,3)),this.setAttribute("normal",new O8(F,3)),this.setAttribute("uv",new O8(E,2));function V(){for(let _=0;_<Q;_++)D(_);D(Z===!1?Q:0),G(),H()}function D(_){N=J.getPointAt(_/Q,N);let R=U.normals[_],k=U.binormals[_];for(let C=0;C<=K;C++){let L=C/K*Math.PI*2,I=Math.sin(L),T=-Math.cos(L);Y.x=T*R.x+I*k.x,Y.y=T*R.y+I*k.y,Y.z=T*R.z+I*k.z,Y.normalize(),F.push(Y.x,Y.y,Y.z),q.x=N.x+$*Y.x,q.y=N.y+$*Y.y,q.z=N.z+$*Y.z,X.push(q.x,q.y,q.z)}}function H(){for(let _=1;_<=Q;_++)for(let R=1;R<=K;R++){let k=(K+1)*(_-1)+(R-1),C=(K+1)*_+(R-1),L=(K+1)*_+R,I=(K+1)*(_-1)+R;O.push(k,C,I),O.push(C,L,I)}}function G(){for(let _=0;_<=Q;_++)for(let R=0;R<=K;R++)W.x=_/Q,W.y=R/K,E.push(W.x,W.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new $7(new LQ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class u0 extends MJ{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new G8(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G8(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new K6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class rK extends MJ{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class tK extends MJ{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function IQ(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function WY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class K7{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let U;Q:{K:if(!(J<K)){for(let q=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===q)break;if(Z=K,K=Q[++$],J<K)break J}U=Q.length;break Q}if(!(J>=Z)){let q=Q[1];if(J<q)$=2,Z=q;for(let Y=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}U=$,$=0;break Q}break $}while($<U){let q=$+U>>>1;if(J<Q[q])U=q;else $=q+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let U=0;U!==K;++U)Q[U]=$[Z+U];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class eK extends K7{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,U=J+1,q=K[Z],Y=K[U];if(q===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,q=2*Q-$;break;case 2402:Z=K.length-2,q=Q+K[Z]-K[Z+1];break;default:Z=J,q=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,Y=2*$-Q;break;case 2402:U=1,Y=$+K[1]-K[0];break;default:U=J-1,Y=Q}let W=($-Q)*0.5,N=this.valueSize;this._weightPrev=W/(Q-q),this._weightNext=W/(Y-$),this._offsetPrev=Z*N,this._offsetNext=U*N}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,q=this.valueSize,Y=J*q,W=Y-q,N=this._offsetPrev,X=this._offsetNext,F=this._weightPrev,E=this._weightNext,O=($-Q)/(K-Q),V=O*O,D=V*O,H=-F*D+2*F*V-F*O,G=(1+F)*D+(-1.5-2*F)*V+(-0.5+F)*O+1,_=(-1-E)*D+(1.5+E)*V+0.5*O,R=E*D-E*V;for(let k=0;k!==q;++k)Z[k]=H*U[N+k]+G*U[W+k]+_*U[Y+k]+R*U[X+k];return Z}}class JZ extends K7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,q=this.valueSize,Y=J*q,W=Y-q,N=($-Q)/(K-Q),X=1-N;for(let F=0;F!==q;++F)Z[F]=U[W+F]*X+U[Y+F]*N;return Z}}class QZ extends K7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class U6{constructor(J,Q,$,K){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=IQ(Q,this.TimeBufferType),this.values=IQ($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:IQ(J.times,Array),values:IQ(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new QZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new JZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new eK(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,U=K-1;while(Z!==K&&$[Z]<J)++Z;while(U!==-1&&$[U]>Q)--U;if(++U,Z!==0||U!==K){if(Z>=U)U=Math.max(U,1),Z=U-1;let q=this.getValueSize();this.times=$.slice(Z,U),this.values=this.values.slice(Z*q,U*q)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let q=0;q!==Z;q++){let Y=$[q];if(typeof Y==="number"&&isNaN(Y)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,q,Y),J=!1;break}if(U!==null&&U>Y){console.error("THREE.KeyframeTrack: Out of order keys.",this,q,Y,U),J=!1;break}U=Y}if(K!==void 0){if(WY(K))for(let q=0,Y=K.length;q!==Y;++q){let W=K[q];if(isNaN(W)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,q,W),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,U=1;for(let q=1;q<Z;++q){let Y=!1,W=J[q],N=J[q+1];if(W!==N&&(q!==1||W!==J[0]))if(!K){let X=q*$,F=X-$,E=X+$;for(let O=0;O!==$;++O){let V=Q[X+O];if(V!==Q[F+O]||V!==Q[E+O]){Y=!0;break}}}else Y=!0;if(Y){if(q!==U){J[U]=J[q];let X=q*$,F=U*$;for(let E=0;E!==$;++E)Q[F+E]=Q[X+E]}++U}}if(Z>0){J[U]=J[Z];for(let q=Z*$,Y=U*$,W=0;W!==$;++W)Q[Y+W]=Q[q+W];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);return K.createInterpolant=this.createInterpolant,K}}U6.prototype.TimeBufferType=Float32Array;U6.prototype.ValueBufferType=Float32Array;U6.prototype.DefaultInterpolation=2301;class _J extends U6{constructor(J,Q,$){super(J,Q,$)}}_J.prototype.ValueTypeName="bool";_J.prototype.ValueBufferType=Array;_J.prototype.DefaultInterpolation=2300;_J.prototype.InterpolantFactoryMethodLinear=void 0;_J.prototype.InterpolantFactoryMethodSmooth=void 0;class $Z extends U6{}$Z.prototype.ValueTypeName="color";class KZ extends U6{}KZ.prototype.ValueTypeName="number";class ZZ extends K7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,q=this.valueSize,Y=($-Q)/(K-Q),W=J*q;for(let N=W+q;W!==N;W+=4)p9.slerpFlat(Z,0,U,W-q,U,W,Y);return Z}}class $$ extends U6{InterpolantFactoryMethodLinear(J){return new ZZ(this.times,this.values,this.getValueSize(),J)}}$$.prototype.ValueTypeName="quaternion";$$.prototype.InterpolantFactoryMethodSmooth=void 0;class IJ extends U6{constructor(J,Q,$){super(J,Q,$)}}IJ.prototype.ValueTypeName="string";IJ.prototype.ValueBufferType=Array;IJ.prototype.DefaultInterpolation=2300;IJ.prototype.InterpolantFactoryMethodLinear=void 0;IJ.prototype.InterpolantFactoryMethodSmooth=void 0;class UZ extends U6{}UZ.prototype.ValueTypeName="vector";var a$={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};class qZ{constructor(J,Q,$){let K=this,Z=!1,U=0,q=0,Y=void 0,W=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(N){if(q++,Z===!1){if(K.onStart!==void 0)K.onStart(N,U,q)}Z=!0},this.itemEnd=function(N){if(U++,K.onProgress!==void 0)K.onProgress(N,U,q);if(U===q){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(N){if(K.onError!==void 0)K.onError(N)},this.resolveURL=function(N){if(Y)return Y(N);return N},this.setURLModifier=function(N){return Y=N,this},this.addHandler=function(N,X){return W.push(N,X),this},this.removeHandler=function(N){let X=W.indexOf(N);if(X!==-1)W.splice(X,2);return this},this.getHandler=function(N){for(let X=0,F=W.length;X<F;X+=2){let E=W[X],O=W[X+1];if(E.global)E.lastIndex=0;if(E.test(N))return O}return null}}}var z1=new qZ;class n7{constructor(J){this.manager=J!==void 0?J:z1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}n7.DEFAULT_MATERIAL_NAME="__DEFAULT";var S6={};class k1 extends Error{constructor(J,Q){super(J);this.response=Q}}class YZ extends n7{constructor(J){super(J)}load(J,Q,$,K){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=a$.get(J);if(Z!==void 0)return this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0),Z;if(S6[J]!==void 0){S6[J].push({onLoad:Q,onProgress:$,onError:K});return}S6[J]=[],S6[J].push({onLoad:Q,onProgress:$,onError:K});let U=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),q=this.mimeType,Y=this.responseType;fetch(U).then((W)=>{if(W.status===200||W.status===0){if(W.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream==="undefined"||W.body===void 0||W.body.getReader===void 0)return W;let N=S6[J],X=W.body.getReader(),F=W.headers.get("X-File-Size")||W.headers.get("Content-Length"),E=F?parseInt(F):0,O=E!==0,V=0,D=new ReadableStream({start(H){G();function G(){X.read().then(({done:_,value:R})=>{if(_)H.close();else{V+=R.byteLength;let k=new ProgressEvent("progress",{lengthComputable:O,loaded:V,total:E});for(let C=0,L=N.length;C<L;C++){let I=N[C];if(I.onProgress)I.onProgress(k)}H.enqueue(R),G()}},(_)=>{H.error(_)})}}});return new Response(D)}else throw new k1(`fetch for "${W.url}" responded with ${W.status}: ${W.statusText}`,W)}).then((W)=>{switch(Y){case"arraybuffer":return W.arrayBuffer();case"blob":return W.blob();case"document":return W.text().then((N)=>{return new DOMParser().parseFromString(N,q)});case"json":return W.json();default:if(q===void 0)return W.text();else{let X=/charset="?([^;"\s]*)"?/i.exec(q),F=X&&X[1]?X[1].toLowerCase():void 0,E=new TextDecoder(F);return W.arrayBuffer().then((O)=>E.decode(O))}}}).then((W)=>{a$.add(J,W);let N=S6[J];delete S6[J];for(let X=0,F=N.length;X<F;X++){let E=N[X];if(E.onLoad)E.onLoad(W)}}).catch((W)=>{let N=S6[J];if(N===void 0)throw this.manager.itemError(J),W;delete S6[J];for(let X=0,F=N.length;X<F;X++){let E=N[X];if(E.onError)E.onError(W)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}}class K$ extends n7{constructor(J){super(J)}load(J,Q,$,K){let Z=this,U=new cK,q=new YZ(this.manager);return q.setResponseType("arraybuffer"),q.setRequestHeader(this.requestHeader),q.setPath(this.path),q.setWithCredentials(Z.withCredentials),q.load(J,function(Y){let W;try{W=Z.parse(Y)}catch(N){if(K!==void 0)K(N);else{console.error(N);return}}if(W.image!==void 0)U.image=W.image;else if(W.data!==void 0)U.image.width=W.width,U.image.height=W.height,U.image.data=W.data;if(U.wrapS=W.wrapS!==void 0?W.wrapS:1001,U.wrapT=W.wrapT!==void 0?W.wrapT:1001,U.magFilter=W.magFilter!==void 0?W.magFilter:1006,U.minFilter=W.minFilter!==void 0?W.minFilter:1006,U.anisotropy=W.anisotropy!==void 0?W.anisotropy:1,W.colorSpace!==void 0)U.colorSpace=W.colorSpace;if(W.flipY!==void 0)U.flipY=W.flipY;if(W.format!==void 0)U.format=W.format;if(W.type!==void 0)U.type=W.type;if(W.mipmaps!==void 0)U.mipmaps=W.mipmaps,U.minFilter=1008;if(W.mipmapCount===1)U.minFilter=1006;if(W.generateMipmaps!==void 0)U.generateMipmaps=W.generateMipmaps;if(U.needsUpdate=!0,Q)Q(U,W)},$,K),U}}class Z7 extends l8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new G8(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class U7 extends Z7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(l8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G8(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var n$=new I8,YU=new A,NU=new A;class Z${constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R0(512,512),this.map=null,this.mapPass=null,this.matrix=new I8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new u7,this._frameExtents=new R0(1,1),this._viewportCount=1,this._viewports=[new P8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;YU.setFromMatrixPosition(J.matrixWorld),Q.position.copy(YU),NU.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(NU),Q.updateMatrixWorld(),n$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(n$),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(n$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class _1 extends Z${constructor(){super(new F9(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=XJ*2*J.angle*this.focus,K=this.mapSize.width/this.mapSize.height,Z=J.distance||Q.far;if($!==Q.fov||K!==Q.aspect||Z!==Q.far)Q.fov=$,Q.aspect=K,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class V6 extends Z7{constructor(J,Q,$=0,K=Math.PI/3,Z=0,U=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(l8.DEFAULT_UP),this.updateMatrix(),this.target=new l8,this.distance=$,this.angle=K,this.penumbra=Z,this.decay=U,this.map=null,this.shadow=new _1}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var WU=new I8,I7=new A,s$=new A;class I1 extends Z${constructor(){super(new F9(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new R0(4,2),this._viewportCount=6,this._viewports=[new P8(2,1,1,1),new P8(0,1,1,1),new P8(3,1,1,1),new P8(1,1,1,1),new P8(3,0,1,1),new P8(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,K=this.matrix,Z=J.distance||$.far;if(Z!==$.far)$.far=Z,$.updateProjectionMatrix();I7.setFromMatrixPosition(J.matrixWorld),$.position.copy(I7),s$.copy($.position),s$.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(s$),$.updateMatrixWorld(),K.makeTranslation(-I7.x,-I7.y,-I7.z),WU.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(WU)}}class g6 extends Z7{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new I1}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class U$ extends sQ{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,U=$+J,q=K+Q,Y=K-Q;if(this.view!==null&&this.view.enabled){let W=(this.right-this.left)/this.view.fullWidth/this.zoom,N=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=W*this.view.offsetX,U=Z+W*this.view.width,q-=N*this.view.offsetY,Y=q-N*this.view.height}this.projectionMatrix.makeOrthographic(Z,U,q,Y,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class L1 extends Z${constructor(){super(new U$(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class QJ extends Z7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(l8.DEFAULT_UP),this.updateMatrix(),this.target=new l8,this.shadow=new L1}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class NZ extends F9{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var WZ="\\[\\]\\.:\\/",XY=new RegExp("["+WZ+"]","g"),XZ="[^"+WZ+"]",EY="[^"+WZ.replace("\\.","")+"]",FY=/((?:WC+[\/:])*)/.source.replace("WC",XZ),OY=/(WCOD+)?/.source.replace("WCOD",EY),HY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",XZ),GY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",XZ),DY=new RegExp("^"+FY+OY+HY+GY+"$"),VY=["material","materials","bones","map"];class B1{constructor(J,Q,$){let K=$||C8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class C8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||C8.parseTrackName(Q),this.node=C8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new C8(J,Q,$);else return new C8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(XY,"")}static parseTrackName(J){let Q=DY.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(VY.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let U=0;U<Z.length;U++){let q=Z[U];if(q.name===Q||q.uuid===Q)return q;let Y=$(q.children);if(Y)return Y}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=C8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let W=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let N=0;N<J.length;N++)if(J[N].name===W){W=N;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(W!==void 0){if(J[W]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[W]}}let U=J[K];if(U===void 0){let W=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+W+"."+K+" but it wasn't found.",J);return}let q=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)q=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)q=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}Y=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=Z}else if(U.fromArray!==void 0&&U.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))Y=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=K;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][q]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}C8.Composite=B1;C8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};C8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};C8.prototype.GetterByBindingType=[C8.prototype._getValue_direct,C8.prototype._getValue_array,C8.prototype._getValue_arrayElement,C8.prototype._getValue_toArray];C8.prototype.SetterByBindingTypeAndVersioning=[[C8.prototype._setValue_direct,C8.prototype._setValue_direct_setNeedsUpdate,C8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[C8.prototype._setValue_array,C8.prototype._setValue_array_setNeedsUpdate,C8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[C8.prototype._setValue_arrayElement,C8.prototype._setValue_arrayElement_setNeedsUpdate,C8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[C8.prototype._setValue_fromArray,C8.prototype._setValue_fromArray_setNeedsUpdate,C8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oF=new Float32Array(1);class s7{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=W8(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(W8(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class q$ extends x6{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function EZ(J,Q,$,K){let Z=RY(K);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function RY(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function o1(){let J=null,Q=!1,$=null,K=null;function Z(U,q){$(U,q),K=J.requestAnimationFrame(Z)}return{start:function(){if(Q===!0)return;if($===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){J.cancelAnimationFrame(K),Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function BY(J){let Q=new WeakMap;function $(Y,W){let{array:N,usage:X}=Y,F=N.byteLength,E=J.createBuffer();J.bindBuffer(W,E),J.bufferData(W,N,X),Y.onUploadCallback();let O;if(N instanceof Float32Array)O=J.FLOAT;else if(N instanceof Uint16Array)if(Y.isFloat16BufferAttribute)O=J.HALF_FLOAT;else O=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)O=J.SHORT;else if(N instanceof Uint32Array)O=J.UNSIGNED_INT;else if(N instanceof Int32Array)O=J.INT;else if(N instanceof Int8Array)O=J.BYTE;else if(N instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:E,type:O,bytesPerElement:N.BYTES_PER_ELEMENT,version:Y.version,size:F}}function K(Y,W,N){let{array:X,updateRanges:F}=W;if(J.bindBuffer(N,Y),F.length===0)J.bufferSubData(N,0,X);else{F.sort((O,V)=>O.start-V.start);let E=0;for(let O=1;O<F.length;O++){let V=F[E],D=F[O];if(D.start<=V.start+V.count+1)V.count=Math.max(V.count,D.start+D.count-V.start);else++E,F[E]=D}F.length=E+1;for(let O=0,V=F.length;O<V;O++){let D=F[O];J.bufferSubData(N,D.start*X.BYTES_PER_ELEMENT,X,D.start,D.count)}W.clearUpdateRanges()}W.onUploadCallback()}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function U(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let W=Q.get(Y);if(W)J.deleteBuffer(W.buffer),Q.delete(Y)}function q(Y,W){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let X=Q.get(Y);if(!X||X.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let N=Q.get(Y);if(N===void 0)Q.set(Y,$(Y,W));else if(N.version<Y.version){if(N.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(N.buffer,Y,W),N.version=Y.version}}return{get:Z,remove:U,update:q}}var CY=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,PY=`#ifdef USE_ALPHAHASH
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
#endif`,AY=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,SY=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jY=`#ifdef USE_AOMAP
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
#endif`,yY=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vY=`#ifdef USE_BATCHING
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
#endif`,fY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bY=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gY=`#ifdef USE_IRIDESCENCE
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
#endif`,pY=`#ifdef USE_BUMPMAP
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
#endif`,mY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cY=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nY=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sY=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iY=`#if defined( USE_COLOR_ALPHA )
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
#endif`,oY=`#define PI 3.141592653589793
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
} // validated`,aY=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rY=`vec3 transformedNormal = objectNormal;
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
#endif`,tY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JN=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,QN=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$N="gl_FragColor = linearToOutputTexel( gl_FragColor );",KN=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ZN=`#ifdef USE_ENVMAP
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
#endif`,UN=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qN=`#ifdef USE_ENVMAP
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
#endif`,YN=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NN=`#ifdef USE_ENVMAP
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
#endif`,WN=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,XN=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,EN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ON=`#ifdef USE_GRADIENTMAP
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
}`,HN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,DN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VN=`uniform bool receiveShadow;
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
#endif`,MN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_N=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IN=`PhysicalMaterial material;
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
#endif`,LN=`struct PhysicalMaterial {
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
}`,BN=`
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
#endif`,CN=`#if defined( RE_IndirectDiffuse )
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
#endif`,PN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AN=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TN=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wN=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SN=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fN=`#if defined( USE_POINTS_UV )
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
#endif`,xN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gN=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mN=`#ifdef USE_MORPHTARGETS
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
#endif`,uN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iN=`#ifdef USE_NORMALMAP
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
#endif`,oN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,JW=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,QW=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$W=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KW=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZW=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UW=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qW=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YW=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NW=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WW=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,XW=`float getShadowMask() {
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
}`,EW=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FW=`#ifdef USE_SKINNING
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
#endif`,OW=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HW=`#ifdef USE_SKINNING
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
#endif`,GW=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DW=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VW=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RW=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MW=`#ifdef USE_TRANSMISSION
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
#endif`,zW=`#ifdef USE_TRANSMISSION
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
#endif`,kW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_W=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LW=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,BW=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CW=`uniform sampler2D t2D;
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
}`,PW=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AW=`#ifdef ENVMAP_TYPE_CUBE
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
}`,TW=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wW=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SW=`#include <common>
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
}`,jW=`#if DEPTH_PACKING == 3200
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
}`,yW=`#define DISTANCE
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
}`,vW=`#define DISTANCE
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
}`,fW=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xW=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bW=`uniform float scale;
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
}`,hW=`uniform vec3 diffuse;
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
}`,gW=`#include <common>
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
}`,pW=`uniform vec3 diffuse;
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
}`,mW=`#define LAMBERT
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
}`,uW=`#define LAMBERT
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
}`,dW=`#define MATCAP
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
}`,lW=`#define MATCAP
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
}`,cW=`#define NORMAL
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
}`,nW=`#define NORMAL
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
}`,sW=`#define PHONG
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
}`,iW=`#define PHONG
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
}`,oW=`#define STANDARD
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
}`,aW=`#define STANDARD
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
}`,rW=`#define TOON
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
}`,tW=`#define TOON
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
}`,eW=`uniform float size;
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
}`,JX=`uniform vec3 diffuse;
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
}`,QX=`#include <common>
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
}`,$X=`uniform vec3 color;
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
}`,KX=`uniform float rotation;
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
}`,ZX=`uniform vec3 diffuse;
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
}`,E8={alphahash_fragment:CY,alphahash_pars_fragment:PY,alphamap_fragment:AY,alphamap_pars_fragment:TY,alphatest_fragment:wY,alphatest_pars_fragment:SY,aomap_fragment:jY,aomap_pars_fragment:yY,batching_pars_vertex:vY,batching_vertex:fY,begin_vertex:xY,beginnormal_vertex:bY,bsdfs:hY,iridescence_fragment:gY,bumpmap_pars_fragment:pY,clipping_planes_fragment:mY,clipping_planes_pars_fragment:uY,clipping_planes_pars_vertex:dY,clipping_planes_vertex:lY,color_fragment:cY,color_pars_fragment:nY,color_pars_vertex:sY,color_vertex:iY,common:oY,cube_uv_reflection_fragment:aY,defaultnormal_vertex:rY,displacementmap_pars_vertex:tY,displacementmap_vertex:eY,emissivemap_fragment:JN,emissivemap_pars_fragment:QN,colorspace_fragment:$N,colorspace_pars_fragment:KN,envmap_fragment:ZN,envmap_common_pars_fragment:UN,envmap_pars_fragment:qN,envmap_pars_vertex:YN,envmap_physical_pars_fragment:RN,envmap_vertex:NN,fog_vertex:WN,fog_pars_vertex:XN,fog_fragment:EN,fog_pars_fragment:FN,gradientmap_pars_fragment:ON,lightmap_pars_fragment:HN,lights_lambert_fragment:GN,lights_lambert_pars_fragment:DN,lights_pars_begin:VN,lights_toon_fragment:MN,lights_toon_pars_fragment:zN,lights_phong_fragment:kN,lights_phong_pars_fragment:_N,lights_physical_fragment:IN,lights_physical_pars_fragment:LN,lights_fragment_begin:BN,lights_fragment_maps:CN,lights_fragment_end:PN,logdepthbuf_fragment:AN,logdepthbuf_pars_fragment:TN,logdepthbuf_pars_vertex:wN,logdepthbuf_vertex:SN,map_fragment:jN,map_pars_fragment:yN,map_particle_fragment:vN,map_particle_pars_fragment:fN,metalnessmap_fragment:xN,metalnessmap_pars_fragment:bN,morphinstance_vertex:hN,morphcolor_vertex:gN,morphnormal_vertex:pN,morphtarget_pars_vertex:mN,morphtarget_vertex:uN,normal_fragment_begin:dN,normal_fragment_maps:lN,normal_pars_fragment:cN,normal_pars_vertex:nN,normal_vertex:sN,normalmap_pars_fragment:iN,clearcoat_normal_fragment_begin:oN,clearcoat_normal_fragment_maps:aN,clearcoat_pars_fragment:rN,iridescence_pars_fragment:tN,opaque_fragment:eN,packing:JW,premultiplied_alpha_fragment:QW,project_vertex:$W,dithering_fragment:KW,dithering_pars_fragment:ZW,roughnessmap_fragment:UW,roughnessmap_pars_fragment:qW,shadowmap_pars_fragment:YW,shadowmap_pars_vertex:NW,shadowmap_vertex:WW,shadowmask_pars_fragment:XW,skinbase_vertex:EW,skinning_pars_vertex:FW,skinning_vertex:OW,skinnormal_vertex:HW,specularmap_fragment:GW,specularmap_pars_fragment:DW,tonemapping_fragment:VW,tonemapping_pars_fragment:RW,transmission_fragment:MW,transmission_pars_fragment:zW,uv_pars_fragment:kW,uv_pars_vertex:_W,uv_vertex:IW,worldpos_vertex:LW,background_vert:BW,background_frag:CW,backgroundCube_vert:PW,backgroundCube_frag:AW,cube_vert:TW,cube_frag:wW,depth_vert:SW,depth_frag:jW,distanceRGBA_vert:yW,distanceRGBA_frag:vW,equirect_vert:fW,equirect_frag:xW,linedashed_vert:bW,linedashed_frag:hW,meshbasic_vert:gW,meshbasic_frag:pW,meshlambert_vert:mW,meshlambert_frag:uW,meshmatcap_vert:dW,meshmatcap_frag:lW,meshnormal_vert:cW,meshnormal_frag:nW,meshphong_vert:sW,meshphong_frag:iW,meshphysical_vert:oW,meshphysical_frag:aW,meshtoon_vert:rW,meshtoon_frag:tW,points_vert:eW,points_frag:JX,shadow_vert:QX,shadow_frag:$X,sprite_vert:KX,sprite_frag:ZX},v0={common:{diffuse:{value:new G8(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y8},alphaMap:{value:null},alphaMapTransform:{value:new Y8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y8}},envmap:{envMap:{value:null},envMapRotation:{value:new Y8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y8},normalScale:{value:new R0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new G8(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new G8(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y8},alphaTest:{value:0},uvTransform:{value:new Y8}},sprite:{diffuse:{value:new G8(16777215)},opacity:{value:1},center:{value:new R0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y8},alphaMap:{value:null},alphaMapTransform:{value:new Y8},alphaTest:{value:0}}},R6={basic:{uniforms:B9([v0.common,v0.specularmap,v0.envmap,v0.aomap,v0.lightmap,v0.fog]),vertexShader:E8.meshbasic_vert,fragmentShader:E8.meshbasic_frag},lambert:{uniforms:B9([v0.common,v0.specularmap,v0.envmap,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.fog,v0.lights,{emissive:{value:new G8(0)}}]),vertexShader:E8.meshlambert_vert,fragmentShader:E8.meshlambert_frag},phong:{uniforms:B9([v0.common,v0.specularmap,v0.envmap,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.fog,v0.lights,{emissive:{value:new G8(0)},specular:{value:new G8(1118481)},shininess:{value:30}}]),vertexShader:E8.meshphong_vert,fragmentShader:E8.meshphong_frag},standard:{uniforms:B9([v0.common,v0.envmap,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.roughnessmap,v0.metalnessmap,v0.fog,v0.lights,{emissive:{value:new G8(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:E8.meshphysical_vert,fragmentShader:E8.meshphysical_frag},toon:{uniforms:B9([v0.common,v0.aomap,v0.lightmap,v0.emissivemap,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.gradientmap,v0.fog,v0.lights,{emissive:{value:new G8(0)}}]),vertexShader:E8.meshtoon_vert,fragmentShader:E8.meshtoon_frag},matcap:{uniforms:B9([v0.common,v0.bumpmap,v0.normalmap,v0.displacementmap,v0.fog,{matcap:{value:null}}]),vertexShader:E8.meshmatcap_vert,fragmentShader:E8.meshmatcap_frag},points:{uniforms:B9([v0.points,v0.fog]),vertexShader:E8.points_vert,fragmentShader:E8.points_frag},dashed:{uniforms:B9([v0.common,v0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:E8.linedashed_vert,fragmentShader:E8.linedashed_frag},depth:{uniforms:B9([v0.common,v0.displacementmap]),vertexShader:E8.depth_vert,fragmentShader:E8.depth_frag},normal:{uniforms:B9([v0.common,v0.bumpmap,v0.normalmap,v0.displacementmap,{opacity:{value:1}}]),vertexShader:E8.meshnormal_vert,fragmentShader:E8.meshnormal_frag},sprite:{uniforms:B9([v0.sprite,v0.fog]),vertexShader:E8.sprite_vert,fragmentShader:E8.sprite_frag},background:{uniforms:{uvTransform:{value:new Y8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:E8.background_vert,fragmentShader:E8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y8}},vertexShader:E8.backgroundCube_vert,fragmentShader:E8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:E8.cube_vert,fragmentShader:E8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:E8.equirect_vert,fragmentShader:E8.equirect_frag},distanceRGBA:{uniforms:B9([v0.common,v0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:E8.distanceRGBA_vert,fragmentShader:E8.distanceRGBA_frag},shadow:{uniforms:B9([v0.lights,v0.fog,{color:{value:new G8(0)},opacity:{value:1}}]),vertexShader:E8.shadow_vert,fragmentShader:E8.shadow_frag}};R6.physical={uniforms:B9([R6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y8},clearcoatNormalScale:{value:new R0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y8},sheen:{value:0},sheenColor:{value:new G8(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y8},transmissionSamplerSize:{value:new R0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y8},attenuationDistance:{value:0},attenuationColor:{value:new G8(0)},specularColor:{value:new G8(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y8},anisotropyVector:{value:new R0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y8}}]),vertexShader:E8.meshphysical_vert,fragmentShader:E8.meshphysical_frag};var Y$={r:0,b:0,g:0},LJ=new K6,UX=new I8;function qX(J,Q,$,K,Z,U,q){let Y=new G8(0),W=U===!0?0:1,N,X,F=null,E=0,O=null;function V(R){let k=R.isScene===!0?R.background:null;if(k&&k.isTexture)k=(R.backgroundBlurriness>0?$:Q).get(k);return k}function D(R){let k=!1,C=V(R);if(C===null)G(Y,W);else if(C&&C.isColor)G(C,1),k=!0;let L=J.xr.getEnvironmentBlendMode();if(L==="additive")K.buffers.color.setClear(0,0,0,1,q);else if(L==="alpha-blend")K.buffers.color.setClear(0,0,0,0,q);if(J.autoClear||k)K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function H(R,k){let C=V(k);if(C&&(C.isCubeTexture||C.mapping===v7)){if(X===void 0)X=new y(new r(1,1,1),new D6({name:"BackgroundCubeMaterial",uniforms:zJ(R6.backgroundCube.uniforms),vertexShader:R6.backgroundCube.vertexShader,fragmentShader:R6.backgroundCube.fragmentShader,side:w9,depthTest:!1,depthWrite:!1,fog:!1})),X.geometry.deleteAttribute("normal"),X.geometry.deleteAttribute("uv"),X.onBeforeRender=function(L,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(X.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(X);if(LJ.copy(k.backgroundRotation),LJ.x*=-1,LJ.y*=-1,LJ.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1)LJ.y*=-1,LJ.z*=-1;if(X.material.uniforms.envMap.value=C,X.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,X.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,X.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,X.material.uniforms.backgroundRotation.value.setFromMatrix4(UX.makeRotationFromEuler(LJ)),X.material.toneMapped=V8.getTransfer(C.colorSpace)!==v8,F!==C||E!==C.version||O!==J.toneMapping)X.material.needsUpdate=!0,F=C,E=C.version,O=J.toneMapping;X.layers.enableAll(),R.unshift(X,X.geometry,X.material,0,0,null)}else if(C&&C.isTexture){if(N===void 0)N=new y(new M8(2,2),new D6({name:"BackgroundMaterial",uniforms:zJ(R6.background.uniforms),vertexShader:R6.background.vertexShader,fragmentShader:R6.background.fragmentShader,side:t6,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),Object.defineProperty(N.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(N);if(N.material.uniforms.t2D.value=C,N.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,N.material.toneMapped=V8.getTransfer(C.colorSpace)!==v8,C.matrixAutoUpdate===!0)C.updateMatrix();if(N.material.uniforms.uvTransform.value.copy(C.matrix),F!==C||E!==C.version||O!==J.toneMapping)N.material.needsUpdate=!0,F=C,E=C.version,O=J.toneMapping;N.layers.enableAll(),R.unshift(N,N.geometry,N.material,0,0,null)}}function G(R,k){R.getRGB(Y$,uK(J)),K.buffers.color.setClear(Y$.r,Y$.g,Y$.b,k,q)}function _(){if(X!==void 0)X.geometry.dispose(),X.material.dispose();if(N!==void 0)N.geometry.dispose(),N.material.dispose()}return{getClearColor:function(){return Y},setClearColor:function(R,k=1){Y.set(R),W=k,G(Y,W)},getClearAlpha:function(){return W},setClearAlpha:function(R){W=R,G(Y,W)},render:D,addToRenderList:H,dispose:_}}function YX(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=E(null),U=Z,q=!1;function Y(z,S,x,f,u){let g=!1,c=F(f,x,S);if(U!==c)U=c,N(U.object);if(g=O(z,f,x,u),g)V(z,f,x,u);if(u!==null)Q.update(u,J.ELEMENT_ARRAY_BUFFER);if(g||q){if(q=!1,k(z,S,x,f),u!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(u).buffer)}}function W(){return J.createVertexArray()}function N(z){return J.bindVertexArray(z)}function X(z){return J.deleteVertexArray(z)}function F(z,S,x){let f=x.wireframe===!0,u=K[z.id];if(u===void 0)u={},K[z.id]=u;let g=u[S.id];if(g===void 0)g={},u[S.id]=g;let c=g[f];if(c===void 0)c=E(W()),g[f]=c;return c}function E(z){let S=[],x=[],f=[];for(let u=0;u<$;u++)S[u]=0,x[u]=0,f[u]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:x,attributeDivisors:f,object:z,attributes:{},index:null}}function O(z,S,x,f){let u=U.attributes,g=S.attributes,c=0,a=x.getAttributes();for(let l in a)if(a[l].location>=0){let N0=u[l],H0=g[l];if(H0===void 0){if(l==="instanceMatrix"&&z.instanceMatrix)H0=z.instanceMatrix;if(l==="instanceColor"&&z.instanceColor)H0=z.instanceColor}if(N0===void 0)return!0;if(N0.attribute!==H0)return!0;if(H0&&N0.data!==H0.data)return!0;c++}if(U.attributesNum!==c)return!0;if(U.index!==f)return!0;return!1}function V(z,S,x,f){let u={},g=S.attributes,c=0,a=x.getAttributes();for(let l in a)if(a[l].location>=0){let N0=g[l];if(N0===void 0){if(l==="instanceMatrix"&&z.instanceMatrix)N0=z.instanceMatrix;if(l==="instanceColor"&&z.instanceColor)N0=z.instanceColor}let H0={};if(H0.attribute=N0,N0&&N0.data)H0.data=N0.data;u[l]=H0,c++}U.attributes=u,U.attributesNum=c,U.index=f}function D(){let z=U.newAttributes;for(let S=0,x=z.length;S<x;S++)z[S]=0}function H(z){G(z,0)}function G(z,S){let{newAttributes:x,enabledAttributes:f,attributeDivisors:u}=U;if(x[z]=1,f[z]===0)J.enableVertexAttribArray(z),f[z]=1;if(u[z]!==S)J.vertexAttribDivisor(z,S),u[z]=S}function _(){let{newAttributes:z,enabledAttributes:S}=U;for(let x=0,f=S.length;x<f;x++)if(S[x]!==z[x])J.disableVertexAttribArray(x),S[x]=0}function R(z,S,x,f,u,g,c){if(c===!0)J.vertexAttribIPointer(z,S,x,u,g);else J.vertexAttribPointer(z,S,x,f,u,g)}function k(z,S,x,f){D();let u=f.attributes,g=x.getAttributes(),c=S.defaultAttributeValues;for(let a in g){let l=g[a];if(l.location>=0){let $0=u[a];if($0===void 0){if(a==="instanceMatrix"&&z.instanceMatrix)$0=z.instanceMatrix;if(a==="instanceColor"&&z.instanceColor)$0=z.instanceColor}if($0!==void 0){let{normalized:N0,itemSize:H0}=$0,W0=Q.get($0);if(W0===void 0)continue;let{buffer:i,type:Y0,bytesPerElement:_0}=W0,O0=Y0===J.INT||Y0===J.UNSIGNED_INT||$0.gpuType===$K;if($0.isInterleavedBufferAttribute){let U0=$0.data,G0=U0.stride,c0=$0.offset;if(U0.isInstancedInterleavedBuffer){for(let b0=0;b0<l.locationSize;b0++)G(l.location+b0,U0.meshPerAttribute);if(z.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=U0.meshPerAttribute*U0.count}else for(let b0=0;b0<l.locationSize;b0++)H(l.location+b0);J.bindBuffer(J.ARRAY_BUFFER,i);for(let b0=0;b0<l.locationSize;b0++)R(l.location+b0,H0/l.locationSize,Y0,N0,G0*_0,(c0+H0/l.locationSize*b0)*_0,O0)}else{if($0.isInstancedBufferAttribute){for(let U0=0;U0<l.locationSize;U0++)G(l.location+U0,$0.meshPerAttribute);if(z.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=$0.meshPerAttribute*$0.count}else for(let U0=0;U0<l.locationSize;U0++)H(l.location+U0);J.bindBuffer(J.ARRAY_BUFFER,i);for(let U0=0;U0<l.locationSize;U0++)R(l.location+U0,H0/l.locationSize,Y0,N0,H0*_0,H0/l.locationSize*U0*_0,O0)}}else if(c!==void 0){let N0=c[a];if(N0!==void 0)switch(N0.length){case 2:J.vertexAttrib2fv(l.location,N0);break;case 3:J.vertexAttrib3fv(l.location,N0);break;case 4:J.vertexAttrib4fv(l.location,N0);break;default:J.vertexAttrib1fv(l.location,N0)}}}}_()}function C(){T();for(let z in K){let S=K[z];for(let x in S){let f=S[x];for(let u in f)X(f[u].object),delete f[u];delete S[x]}delete K[z]}}function L(z){if(K[z.id]===void 0)return;let S=K[z.id];for(let x in S){let f=S[x];for(let u in f)X(f[u].object),delete f[u];delete S[x]}delete K[z.id]}function I(z){for(let S in K){let x=K[S];if(x[z.id]===void 0)continue;let f=x[z.id];for(let u in f)X(f[u].object),delete f[u];delete x[z.id]}}function T(){if(M(),q=!0,U===Z)return;U=Z,N(U.object)}function M(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:T,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:D,enableAttribute:H,disableUnusedAttributes:_}}function NX(J,Q,$){let K;function Z(N){K=N}function U(N,X){J.drawArrays(K,N,X),$.update(X,K,1)}function q(N,X,F){if(F===0)return;J.drawArraysInstanced(K,N,X,F),$.update(X,K,F)}function Y(N,X,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,N,0,X,0,F);let O=0;for(let V=0;V<F;V++)O+=X[V];$.update(O,K,1)}function W(N,X,F,E){if(F===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let V=0;V<N.length;V++)q(N[V],X[V],E[V]);else{O.multiDrawArraysInstancedWEBGL(K,N,0,X,0,E,0,F);let V=0;for(let D=0;D<F;D++)V+=X[D]*E[D];$.update(V,K,1)}}this.setMode=Z,this.render=U,this.renderInstances=q,this.renderMultiDraw=Y,this.renderMultiDrawInstances=W}function WX(J,Q,$,K){let Z;function U(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let I=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function q(I){if(I!==H6&&K.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(I){let T=I===O6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(I!==e6&&K.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==s9&&!T)return!1;return!0}function W(I){if(I==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let N=$.precision!==void 0?$.precision:"highp",X=W(N);if(X!==N)console.warn("THREE.WebGLRenderer:",N,"not supported, using",X,"instead."),N=X;let F=$.logarithmicDepthBuffer===!0,E=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=J.getParameter(J.MAX_TEXTURE_SIZE),H=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),G=J.getParameter(J.MAX_VERTEX_ATTRIBS),_=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),R=J.getParameter(J.MAX_VARYING_VECTORS),k=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),C=V>0,L=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:W,textureFormatReadable:q,textureTypeReadable:Y,precision:N,logarithmicDepthBuffer:F,reverseDepthBuffer:E,maxTextures:O,maxVertexTextures:V,maxTextureSize:D,maxCubemapSize:H,maxAttributes:G,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:k,vertexTextures:C,maxSamples:L}}function XX(J){let Q=this,$=null,K=0,Z=!1,U=!1,q=new $6,Y=new Y8,W={value:null,needsUpdate:!1};this.uniform=W,this.numPlanes=0,this.numIntersection=0,this.init=function(F,E){let O=F.length!==0||E||K!==0||Z;return Z=E,K=F.length,O},this.beginShadows=function(){U=!0,X(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(F,E){$=X(F,E,0)},this.setState=function(F,E,O){let{clippingPlanes:V,clipIntersection:D,clipShadows:H}=F,G=J.get(F);if(!Z||V===null||V.length===0||U&&!H)if(U)X(null);else N();else{let _=U?0:K,R=_*4,k=G.clippingState||null;W.value=k,k=X(V,E,R,O);for(let C=0;C!==R;++C)k[C]=$[C];G.clippingState=k,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=_}};function N(){if(W.value!==$)W.value=$,W.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function X(F,E,O,V){let D=F!==null?F.length:0,H=null;if(D!==0){if(H=W.value,V!==!0||H===null){let G=O+D*4,_=E.matrixWorldInverse;if(Y.getNormalMatrix(_),H===null||H.length<G)H=new Float32Array(G);for(let R=0,k=O;R!==D;++R,k+=4)q.copy(F[R]).applyMatrix4(_,Y),q.normal.toArray(H,k),H[k+3]=q.constant}W.value=H,W.needsUpdate=!0}return Q.numPlanes=D,Q.numIntersection=0,H}}function EX(J){let Q=new WeakMap;function $(q,Y){if(Y===iJ)q.mapping=sJ;else if(Y===vQ)q.mapping=FJ;return q}function K(q){if(q&&q.isTexture){let Y=q.mapping;if(Y===iJ||Y===vQ)if(Q.has(q)){let W=Q.get(q).texture;return $(W,q.mapping)}else{let W=q.image;if(W&&W.height>0){let N=new lK(W.height);return N.fromEquirectangularTexture(J,q),Q.set(q,N),q.addEventListener("dispose",Z),$(N.texture,q.mapping)}else return null}}return q}function Z(q){let Y=q.target;Y.removeEventListener("dispose",Z);let W=Q.get(Y);if(W!==void 0)Q.delete(Y),W.dispose()}function U(){Q=new WeakMap}return{get:K,dispose:U}}var Y7=4,C1=[0.125,0.215,0.35,0.446,0.526,0.582],PJ=20,FZ=new U$,P1=new G8,OZ=null,HZ=0,GZ=0,DZ=!1,CJ=(1+Math.sqrt(5))/2,q7=1/CJ,A1=[new A(-CJ,q7,0),new A(CJ,q7,0),new A(-q7,0,CJ),new A(q7,0,CJ),new A(0,CJ,-q7),new A(0,CJ,q7),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class a7{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,K=100){OZ=this._renderer.getRenderTarget(),HZ=this._renderer.getActiveCubeFace(),GZ=this._renderer.getActiveMipmapLevel(),DZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let Z=this._allocateTargets();if(Z.depthBuffer=!0,this._sceneToCubeUV(J,$,K,Z),Q>0)this._blur(Z,0,0,Q);return this._applyPMREM(Z),this._cleanup(Z),Z}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=S1(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=w1(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(OZ,HZ,GZ),this._renderer.xr.enabled=DZ,J.scissorTest=!1,N$(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===sJ||J.mapping===FJ)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);OZ=this._renderer.getRenderTarget(),HZ=this._renderer.getActiveCubeFace(),GZ=this._renderer.getActiveMipmapLevel(),DZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:F6,minFilter:F6,generateMipmaps:!1,type:O6,format:H6,colorSpace:GJ,depthBuffer:!1},K=T1(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=T1(J,Q,$);let{_lodMax:Z}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=FX(Z)),this._blurMaterial=OX(Z,J,Q)}return K}_compileMaterial(J){let Q=new y(this._lodPlanes[0],J);this._renderer.compile(Q,FZ)}_sceneToCubeUV(J,Q,$,K){let q=new F9(90,1,Q,$),Y=[1,-1,1,1,1,1],W=[1,1,1,-1,-1,-1],N=this._renderer,X=N.autoClear,F=N.toneMapping;N.getClearColor(P1),N.toneMapping=f6,N.autoClear=!1;let E=new JJ({name:"PMREM.Background",side:w9,depthWrite:!1,depthTest:!1}),O=new y(new r,E),V=!1,D=J.background;if(D){if(D.isColor)E.color.copy(D),J.background=null,V=!0}else E.color.copy(P1),V=!0;for(let H=0;H<6;H++){let G=H%3;if(G===0)q.up.set(0,Y[H],0),q.lookAt(W[H],0,0);else if(G===1)q.up.set(0,0,Y[H]),q.lookAt(0,W[H],0);else q.up.set(0,Y[H],0),q.lookAt(0,0,W[H]);let _=this._cubeSize;if(N$(K,G*_,H>2?_:0,_,_),N.setRenderTarget(K),V)N.render(O,q);N.render(J,q)}O.geometry.dispose(),O.material.dispose(),N.toneMapping=F,N.autoClear=X,J.background=D}_textureToCubeUV(J,Q){let $=this._renderer,K=J.mapping===sJ||J.mapping===FJ;if(K){if(this._cubemapMaterial===null)this._cubemapMaterial=S1();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=w1();let Z=K?this._cubemapMaterial:this._equirectMaterial,U=new y(this._lodPlanes[0],Z),q=Z.uniforms;q.envMap.value=J;let Y=this._cubeSize;N$(Q,0,0,3*Y,2*Y),$.setRenderTarget(Q),$.render(U,FZ)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let K=this._lodPlanes.length;for(let Z=1;Z<K;Z++){let U=Math.sqrt(this._sigmas[Z]*this._sigmas[Z]-this._sigmas[Z-1]*this._sigmas[Z-1]),q=A1[(K-Z-1)%A1.length];this._blur(J,Z-1,Z,U,q)}Q.autoClear=$}_blur(J,Q,$,K,Z){let U=this._pingPongRenderTarget;this._halfBlur(J,U,Q,$,K,"latitudinal",Z),this._halfBlur(U,J,$,$,K,"longitudinal",Z)}_halfBlur(J,Q,$,K,Z,U,q){let Y=this._renderer,W=this._blurMaterial;if(U!=="latitudinal"&&U!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let N=3,X=new y(this._lodPlanes[K],W),F=W.uniforms,E=this._sizeLods[$]-1,O=isFinite(Z)?Math.PI/(2*E):2*Math.PI/(2*PJ-1),V=Z/O,D=isFinite(Z)?1+Math.floor(N*V):PJ;if(D>PJ)console.warn(`sigmaRadians, ${Z}, is too large and will clip, as it requested ${D} samples when the maximum is set to ${PJ}`);let H=[],G=0;for(let L=0;L<PJ;++L){let I=L/V,T=Math.exp(-I*I/2);if(H.push(T),L===0)G+=T;else if(L<D)G+=2*T}for(let L=0;L<H.length;L++)H[L]=H[L]/G;if(F.envMap.value=J.texture,F.samples.value=D,F.weights.value=H,F.latitudinal.value=U==="latitudinal",q)F.poleAxis.value=q;let{_lodMax:_}=this;F.dTheta.value=O,F.mipInt.value=_-$;let R=this._sizeLods[K],k=3*R*(K>_-Y7?K-_+Y7:0),C=4*(this._cubeSize-R);N$(Q,k,C,3*R,2*R),Y.setRenderTarget(Q),Y.render(X,FZ)}}function FX(J){let Q=[],$=[],K=[],Z=J,U=J-Y7+1+C1.length;for(let q=0;q<U;q++){let Y=Math.pow(2,Z);$.push(Y);let W=1/Y;if(q>J-Y7)W=C1[q-J+Y7-1];else if(q===0)W=0;K.push(W);let N=1/(Y-2),X=-N,F=1+N,E=[X,X,F,X,F,F,X,X,F,F,X,F],O=6,V=6,D=3,H=2,G=1,_=new Float32Array(D*V*O),R=new Float32Array(H*V*O),k=new Float32Array(G*V*O);for(let L=0;L<O;L++){let I=L%3*2/3-1,T=L>2?0:-1,M=[I,T,0,I+0.6666666666666666,T,0,I+0.6666666666666666,T+1,0,I,T,0,I+0.6666666666666666,T+1,0,I,T+1,0];_.set(M,D*V*L),R.set(E,H*V*L);let z=[L,L,L,L,L,L];k.set(z,G*V*L)}let C=new t8;if(C.setAttribute("position",new j9(_,D)),C.setAttribute("uv",new j9(R,H)),C.setAttribute("faceIndex",new j9(k,G)),Q.push(C),Z>Y7)Z--}return{lodPlanes:Q,sizeLods:$,sigmas:K}}function T1(J,Q,$){let K=new b6(J,Q,$);return K.texture.mapping=v7,K.texture.name="PMREM.cubeUv",K.scissorTest=!0,K}function N$(J,Q,$,K,Z){J.viewport.set(Q,$,K,Z),J.scissor.set(Q,$,K,Z)}function OX(J,Q,$){let K=new Float32Array(PJ),Z=new A(0,1,0);return new D6({name:"SphericalGaussianBlur",defines:{n:PJ,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:K},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:Z}},vertexShader:MZ(),fragmentShader:`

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
		`,blending:E6,depthTest:!1,depthWrite:!1})}function w1(){return new D6({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:MZ(),fragmentShader:`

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
		`,blending:E6,depthTest:!1,depthWrite:!1})}function S1(){return new D6({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:MZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:E6,depthTest:!1,depthWrite:!1})}function MZ(){return`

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
	`}function HX(J){let Q=new WeakMap,$=null;function K(Y){if(Y&&Y.isTexture){let W=Y.mapping,N=W===iJ||W===vQ,X=W===sJ||W===FJ;if(N||X){let F=Q.get(Y),E=F!==void 0?F.texture.pmremVersion:0;if(Y.isRenderTargetTexture&&Y.pmremVersion!==E){if($===null)$=new a7(J);return F=N?$.fromEquirectangular(Y,F):$.fromCubemap(Y,F),F.texture.pmremVersion=Y.pmremVersion,Q.set(Y,F),F.texture}else if(F!==void 0)return F.texture;else{let O=Y.image;if(N&&O&&O.height>0||X&&O&&Z(O)){if($===null)$=new a7(J);return F=N?$.fromEquirectangular(Y):$.fromCubemap(Y),F.texture.pmremVersion=Y.pmremVersion,Q.set(Y,F),Y.addEventListener("dispose",U),F.texture}else return null}}}return Y}function Z(Y){let W=0,N=6;for(let X=0;X<N;X++)if(Y[X]!==void 0)W++;return W===N}function U(Y){let W=Y.target;W.removeEventListener("dispose",U);let N=Q.get(W);if(N!==void 0)Q.delete(W),N.dispose()}function q(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:K,dispose:q}}function GX(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z;switch(K){case"WEBGL_depth_texture":Z=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":Z=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":Z=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":Z=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:Z=J.getExtension(K)}return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)VJ("THREE.WebGLRenderer: "+K+" extension not supported.");return Z}}}function DX(J,Q,$,K){let Z={},U=new WeakMap;function q(F){let E=F.target;if(E.index!==null)Q.remove(E.index);for(let V in E.attributes)Q.remove(E.attributes[V]);E.removeEventListener("dispose",q),delete Z[E.id];let O=U.get(E);if(O)Q.remove(O),U.delete(E);if(K.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;$.memory.geometries--}function Y(F,E){if(Z[E.id]===!0)return E;return E.addEventListener("dispose",q),Z[E.id]=!0,$.memory.geometries++,E}function W(F){let E=F.attributes;for(let O in E)Q.update(E[O],J.ARRAY_BUFFER)}function N(F){let E=[],O=F.index,V=F.attributes.position,D=0;if(O!==null){let _=O.array;D=O.version;for(let R=0,k=_.length;R<k;R+=3){let C=_[R+0],L=_[R+1],I=_[R+2];E.push(C,L,L,I,I,C)}}else if(V!==void 0){let _=V.array;D=V.version;for(let R=0,k=_.length/3-1;R<k;R+=3){let C=R+0,L=R+1,I=R+2;E.push(C,L,L,I,I,C)}}else return;let H=new((hK(E))?nQ:cQ)(E,1);H.version=D;let G=U.get(F);if(G)Q.remove(G);U.set(F,H)}function X(F){let E=U.get(F);if(E){let O=F.index;if(O!==null){if(E.version<O.version)N(F)}}else N(F);return U.get(F)}return{get:Y,update:W,getWireframeAttribute:X}}function VX(J,Q,$){let K;function Z(E){K=E}let U,q;function Y(E){U=E.type,q=E.bytesPerElement}function W(E,O){J.drawElements(K,O,U,E*q),$.update(O,K,1)}function N(E,O,V){if(V===0)return;J.drawElementsInstanced(K,O,U,E*q,V),$.update(O,K,V)}function X(E,O,V){if(V===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,O,0,U,E,0,V);let H=0;for(let G=0;G<V;G++)H+=O[G];$.update(H,K,1)}function F(E,O,V,D){if(V===0)return;let H=Q.get("WEBGL_multi_draw");if(H===null)for(let G=0;G<E.length;G++)N(E[G]/q,O[G],D[G]);else{H.multiDrawElementsInstancedWEBGL(K,O,0,U,E,0,D,0,V);let G=0;for(let _=0;_<V;_++)G+=O[_]*D[_];$.update(G,K,1)}}this.setMode=Z,this.setIndex=Y,this.render=W,this.renderInstances=N,this.renderMultiDraw=X,this.renderMultiDrawInstances=F}function RX(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(U,q,Y){switch($.calls++,q){case J.TRIANGLES:$.triangles+=Y*(U/3);break;case J.LINES:$.lines+=Y*(U/2);break;case J.LINE_STRIP:$.lines+=Y*(U-1);break;case J.LINE_LOOP:$.lines+=Y*U;break;case J.POINTS:$.points+=Y*U;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",q);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function MX(J,Q,$){let K=new WeakMap,Z=new P8;function U(q,Y,W){let N=q.morphTargetInfluences,X=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,F=X!==void 0?X.length:0,E=K.get(Y);if(E===void 0||E.count!==F){let M=function(){I.dispose(),K.delete(Y),Y.removeEventListener("dispose",M)};if(E!==void 0)E.texture.dispose();let O=Y.morphAttributes.position!==void 0,V=Y.morphAttributes.normal!==void 0,D=Y.morphAttributes.color!==void 0,H=Y.morphAttributes.position||[],G=Y.morphAttributes.normal||[],_=Y.morphAttributes.color||[],R=0;if(O===!0)R=1;if(V===!0)R=2;if(D===!0)R=3;let k=Y.attributes.position.count*R,C=1;if(k>Q.maxTextureSize)C=Math.ceil(k/Q.maxTextureSize),k=Q.maxTextureSize;let L=new Float32Array(k*C*4*F),I=new dQ(L,k,C,F);I.type=s9,I.needsUpdate=!0;let T=R*4;for(let z=0;z<F;z++){let S=H[z],x=G[z],f=_[z],u=k*C*4*z;for(let g=0;g<S.count;g++){let c=g*T;if(O===!0)Z.fromBufferAttribute(S,g),L[u+c+0]=Z.x,L[u+c+1]=Z.y,L[u+c+2]=Z.z,L[u+c+3]=0;if(V===!0)Z.fromBufferAttribute(x,g),L[u+c+4]=Z.x,L[u+c+5]=Z.y,L[u+c+6]=Z.z,L[u+c+7]=0;if(D===!0)Z.fromBufferAttribute(f,g),L[u+c+8]=Z.x,L[u+c+9]=Z.y,L[u+c+10]=Z.z,L[u+c+11]=f.itemSize===4?Z.w:1}}E={count:F,texture:I,size:new R0(k,C)},K.set(Y,E),Y.addEventListener("dispose",M)}if(q.isInstancedMesh===!0&&q.morphTexture!==null)W.getUniforms().setValue(J,"morphTexture",q.morphTexture,$);else{let O=0;for(let D=0;D<N.length;D++)O+=N[D];let V=Y.morphTargetsRelative?1:1-O;W.getUniforms().setValue(J,"morphTargetBaseInfluence",V),W.getUniforms().setValue(J,"morphTargetInfluences",N)}W.getUniforms().setValue(J,"morphTargetsTexture",E.texture,$),W.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:U}}function zX(J,Q,$,K){let Z=new WeakMap;function U(W){let N=K.render.frame,X=W.geometry,F=Q.get(W,X);if(Z.get(F)!==N)Q.update(F),Z.set(F,N);if(W.isInstancedMesh){if(W.hasEventListener("dispose",Y)===!1)W.addEventListener("dispose",Y);if(Z.get(W)!==N){if($.update(W.instanceMatrix,J.ARRAY_BUFFER),W.instanceColor!==null)$.update(W.instanceColor,J.ARRAY_BUFFER);Z.set(W,N)}}if(W.isSkinnedMesh){let E=W.skeleton;if(Z.get(E)!==N)E.update(),Z.set(E,N)}return F}function q(){Z=new WeakMap}function Y(W){let N=W.target;if(N.removeEventListener("dispose",Y),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:U,dispose:q}}var a1=new R9,j1=new oQ(1,1),r1=new dQ,t1=new mK,e1=new iQ,y1=[],v1=[],f1=new Float32Array(16),x1=new Float32Array(9),b1=new Float32Array(4);function N7(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,U=y1[Z];if(U===void 0)U=new Float32Array(Z),y1[Z]=U;if(Q!==0){K.toArray(U,0);for(let q=1,Y=0;q!==Q;++q)Y+=$,J[q].toArray(U,Y)}return U}function Z9(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function U9(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function E$(J,Q){let $=v1[Q];if($===void 0)$=new Int32Array(Q),v1[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function kX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function _X(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(Z9($,Q))return;J.uniform2fv(this.addr,Q),U9($,Q)}}function IX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(Z9($,Q))return;J.uniform3fv(this.addr,Q),U9($,Q)}}function LX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(Z9($,Q))return;J.uniform4fv(this.addr,Q),U9($,Q)}}function BX(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(Z9($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),U9($,Q)}else{if(Z9($,K))return;b1.set(K),J.uniformMatrix2fv(this.addr,!1,b1),U9($,K)}}function CX(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(Z9($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),U9($,Q)}else{if(Z9($,K))return;x1.set(K),J.uniformMatrix3fv(this.addr,!1,x1),U9($,K)}}function PX(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(Z9($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),U9($,Q)}else{if(Z9($,K))return;f1.set(K),J.uniformMatrix4fv(this.addr,!1,f1),U9($,K)}}function AX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function TX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(Z9($,Q))return;J.uniform2iv(this.addr,Q),U9($,Q)}}function wX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(Z9($,Q))return;J.uniform3iv(this.addr,Q),U9($,Q)}}function SX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(Z9($,Q))return;J.uniform4iv(this.addr,Q),U9($,Q)}}function jX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function yX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(Z9($,Q))return;J.uniform2uiv(this.addr,Q),U9($,Q)}}function vX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(Z9($,Q))return;J.uniform3uiv(this.addr,Q),U9($,Q)}}function fX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(Z9($,Q))return;J.uniform4uiv(this.addr,Q),U9($,Q)}}function xX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_2D_SHADOW)j1.compareFunction=fK,U=j1;else U=a1;$.setTexture2D(Q||U,Z)}function bX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||t1,Z)}function hX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTextureCube(Q||e1,Z)}function gX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||r1,Z)}function pX(J){switch(J){case 5126:return kX;case 35664:return _X;case 35665:return IX;case 35666:return LX;case 35674:return BX;case 35675:return CX;case 35676:return PX;case 5124:case 35670:return AX;case 35667:case 35671:return TX;case 35668:case 35672:return wX;case 35669:case 35673:return SX;case 5125:return jX;case 36294:return yX;case 36295:return vX;case 36296:return fX;case 35678:case 36198:case 36298:case 36306:case 35682:return xX;case 35679:case 36299:case 36307:return bX;case 35680:case 36300:case 36308:case 36293:return hX;case 36289:case 36303:case 36311:case 36292:return gX}}function mX(J,Q){J.uniform1fv(this.addr,Q)}function uX(J,Q){let $=N7(Q,this.size,2);J.uniform2fv(this.addr,$)}function dX(J,Q){let $=N7(Q,this.size,3);J.uniform3fv(this.addr,$)}function lX(J,Q){let $=N7(Q,this.size,4);J.uniform4fv(this.addr,$)}function cX(J,Q){let $=N7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function nX(J,Q){let $=N7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function sX(J,Q){let $=N7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function iX(J,Q){J.uniform1iv(this.addr,Q)}function oX(J,Q){J.uniform2iv(this.addr,Q)}function aX(J,Q){J.uniform3iv(this.addr,Q)}function rX(J,Q){J.uniform4iv(this.addr,Q)}function tX(J,Q){J.uniform1uiv(this.addr,Q)}function eX(J,Q){J.uniform2uiv(this.addr,Q)}function JE(J,Q){J.uniform3uiv(this.addr,Q)}function QE(J,Q){J.uniform4uiv(this.addr,Q)}function $E(J,Q,$){let K=this.cache,Z=Q.length,U=E$($,Z);if(!Z9(K,U))J.uniform1iv(this.addr,U),U9(K,U);for(let q=0;q!==Z;++q)$.setTexture2D(Q[q]||a1,U[q])}function KE(J,Q,$){let K=this.cache,Z=Q.length,U=E$($,Z);if(!Z9(K,U))J.uniform1iv(this.addr,U),U9(K,U);for(let q=0;q!==Z;++q)$.setTexture3D(Q[q]||t1,U[q])}function ZE(J,Q,$){let K=this.cache,Z=Q.length,U=E$($,Z);if(!Z9(K,U))J.uniform1iv(this.addr,U),U9(K,U);for(let q=0;q!==Z;++q)$.setTextureCube(Q[q]||e1,U[q])}function UE(J,Q,$){let K=this.cache,Z=Q.length,U=E$($,Z);if(!Z9(K,U))J.uniform1iv(this.addr,U),U9(K,U);for(let q=0;q!==Z;++q)$.setTexture2DArray(Q[q]||r1,U[q])}function qE(J){switch(J){case 5126:return mX;case 35664:return uX;case 35665:return dX;case 35666:return lX;case 35674:return cX;case 35675:return nX;case 35676:return sX;case 5124:case 35670:return iX;case 35667:case 35671:return oX;case 35668:case 35672:return aX;case 35669:case 35673:return rX;case 5125:return tX;case 36294:return eX;case 36295:return JE;case 36296:return QE;case 35678:case 36198:case 36298:case 36306:case 35682:return $E;case 35679:case 36299:case 36307:return KE;case 35680:case 36300:case 36308:case 36293:return ZE;case 36289:case 36303:case 36311:case 36292:return UE}}class J5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=pX(Q.type)}}class Q5{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=qE(Q.type)}}class $5{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,U=K.length;Z!==U;++Z){let q=K[Z];q.setValue(J,Q[q.id],$)}}}var VZ=/(\w+)(\])?(\[|\.)?/g;function h1(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function YE(J,Q,$){let K=J.name,Z=K.length;VZ.lastIndex=0;while(!0){let U=VZ.exec(K),q=VZ.lastIndex,Y=U[1],W=U[2]==="]",N=U[3];if(W)Y=Y|0;if(N===void 0||N==="["&&q+2===Z){h1($,N===void 0?new J5(Y,J,Q):new Q5(Y,J,Q));break}else{let F=$.map[Y];if(F===void 0)F=new $5(Y),h1($,F);$=F}}}class o7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let Z=J.getActiveUniform(Q,K),U=J.getUniformLocation(Q,Z.name);YE(Z,U,this)}}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,U=Q.length;Z!==U;++Z){let q=Q[Z],Y=$[q.id];if(Y.needsUpdate!==!1)q.setValue(J,Y.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let U=J[K];if(U.id in Q)$.push(U)}return $}}function g1(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var NE=37297,WE=0;function XE(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let q=Z;q<U;q++){let Y=q+1;K.push(`${Y===Q?">":" "} ${Y}: ${$[q]}`)}return K.join(`
`)}var p1=new Y8;function EE(J){V8._getMatrix(p1,V8.workingColorSpace,J);let Q=`mat3( ${p1.elements.map(($)=>$.toFixed(4))} )`;switch(V8.getTransfer(J)){case vK:return[Q,"LinearTransferOETF"];case v8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function m1(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),Z=J.getShaderInfoLog(Q).trim();if(K&&Z==="")return"";let U=/ERROR: 0:(\d+)/.exec(Z);if(U){let q=parseInt(U[1]);return $.toUpperCase()+`

`+Z+`

`+XE(J.getShaderSource(Q),q)}else return Z}function FE(J,Q){let $=EE(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function OE(J,Q){let $;switch(Q){case xU:$="Linear";break;case bU:$="Reinhard";break;case hU:$="Cineon";break;case yQ:$="ACESFilmic";break;case pU:$="AgX";break;case mU:$="Neutral";break;case gU:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var W$=new A;function HE(){V8.getLuminanceCoefficients(W$);let J=W$.x.toFixed(4),Q=W$.y.toFixed(4),$=W$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function GE(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(i7).join(`
`)}function DE(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function VE(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let U=J.getActiveAttrib(Q,Z),q=U.name,Y=1;if(U.type===J.FLOAT_MAT2)Y=2;if(U.type===J.FLOAT_MAT3)Y=3;if(U.type===J.FLOAT_MAT4)Y=4;$[q]={type:U.type,location:J.getAttribLocation(Q,q),locationSize:Y}}return $}function i7(J){return J!==""}function u1(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function d1(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var RE=/^[ \t]*#include +<([\w\d./]+)>/gm;function RZ(J){return J.replace(RE,zE)}var ME=new Map;function zE(J,Q){let $=E8[Q];if($===void 0){let K=ME.get(Q);if(K!==void 0)$=E8[K],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,K);else throw new Error("Can not resolve #include <"+Q+">")}return RZ($)}var kE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l1(J){return J.replace(kE,_E)}function _E(J,Q,$,K){let Z="";for(let U=parseInt(Q);U<parseInt($);U++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return Z}function c1(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function IE(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===t$)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===BQ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===X6)Q="SHADOWMAP_TYPE_VSM";return Q}function LE(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case sJ:case FJ:Q="ENVMAP_TYPE_CUBE";break;case v7:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function BE(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case FJ:Q="ENVMAP_MODE_REFRACTION";break}return Q}function CE(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case yU:Q="ENVMAP_BLENDING_MULTIPLY";break;case vU:Q="ENVMAP_BLENDING_MIX";break;case fU:Q="ENVMAP_BLENDING_ADD";break}return Q}function PE(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,K=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:K,maxMip:$}}function AE(J,Q,$,K){let Z=J.getContext(),U=$.defines,q=$.vertexShader,Y=$.fragmentShader,W=IE($),N=LE($),X=BE($),F=CE($),E=PE($),O=GE($),V=DE(U),D=Z.createProgram(),H,G,_=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(H=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,V].filter(i7).join(`
`),H.length>0)H+=`
`;if(G=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,V].filter(i7).join(`
`),G.length>0)G+=`
`}else H=[c1($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,V,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+X:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+W:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(i7).join(`
`),G=[c1($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,V,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.envMap?"#define "+X:"",$.envMap?"#define "+F:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+W:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==f6?"#define TONE_MAPPING":"",$.toneMapping!==f6?E8.tonemapping_pars_fragment:"",$.toneMapping!==f6?OE("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",E8.colorspace_pars_fragment,FE("linearToOutputTexel",$.outputColorSpace),HE(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(i7).join(`
`);if(q=RZ(q),q=u1(q,$),q=d1(q,$),Y=RZ(Y),Y=u1(Y,$),Y=d1(Y,$),q=l1(q),Y=l1(Y),$.isRawShaderMaterial!==!0)_=`#version 300 es
`,H=[O,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+H,G=["#define varying in",$.glslVersion===xK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===xK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+G;let R=_+H+q,k=_+G+Y,C=g1(Z,Z.VERTEX_SHADER,R),L=g1(Z,Z.FRAGMENT_SHADER,k);if(Z.attachShader(D,C),Z.attachShader(D,L),$.index0AttributeName!==void 0)Z.bindAttribLocation(D,0,$.index0AttributeName);else if($.morphTargets===!0)Z.bindAttribLocation(D,0,"position");Z.linkProgram(D);function I(S){if(J.debug.checkShaderErrors){let x=Z.getProgramInfoLog(D).trim(),f=Z.getShaderInfoLog(C).trim(),u=Z.getShaderInfoLog(L).trim(),g=!0,c=!0;if(Z.getProgramParameter(D,Z.LINK_STATUS)===!1)if(g=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,D,C,L);else{let a=m1(Z,C,"vertex"),l=m1(Z,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(D,Z.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+x+`
`+a+`
`+l)}else if(x!=="")console.warn("THREE.WebGLProgram: Program Info Log:",x);else if(f===""||u==="")c=!1;if(c)S.diagnostics={runnable:g,programLog:x,vertexShader:{log:f,prefix:H},fragmentShader:{log:u,prefix:G}}}Z.deleteShader(C),Z.deleteShader(L),T=new o7(Z,D),M=VE(Z,D)}let T;this.getUniforms=function(){if(T===void 0)I(this);return T};let M;this.getAttributes=function(){if(M===void 0)I(this);return M};let z=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(z===!1)z=Z.getProgramParameter(D,NE);return z},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(D),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=WE++,this.cacheKey=Q,this.usedTimes=1,this.program=D,this.vertexShader=C,this.fragmentShader=L,this}var TE=0;class K5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,K=this._getShaderStage(Q),Z=this._getShaderStage($),U=this._getShaderCacheForMaterial(J);if(U.has(K)===!1)U.add(K),K.usedTimes++;if(U.has(Z)===!1)U.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new Z5(J),Q.set(J,$);return $}}class Z5{constructor(J){this.id=TE++,this.code=J,this.usedTimes=0}}function wE(J,Q,$,K,Z,U,q){let Y=new lQ,W=new K5,N=new Set,X=[],F=Z.logarithmicDepthBuffer,E=Z.vertexTextures,O=Z.precision,V={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(M){if(N.add(M),M===0)return"uv";return`uv${M}`}function H(M,z,S,x,f){let u=x.fog,g=f.geometry,c=M.isMeshStandardMaterial?x.environment:null,a=(M.isMeshStandardMaterial?$:Q).get(M.envMap||c),l=!!a&&a.mapping===v7?a.image.height:null,$0=V[M.type];if(M.precision!==null){if(O=Z.getMaxPrecision(M.precision),O!==M.precision)console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",O,"instead.")}let N0=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,H0=N0!==void 0?N0.length:0,W0=0;if(g.morphAttributes.position!==void 0)W0=1;if(g.morphAttributes.normal!==void 0)W0=2;if(g.morphAttributes.color!==void 0)W0=3;let i,Y0,_0,O0;if($0){let F8=R6[$0];i=F8.vertexShader,Y0=F8.fragmentShader}else i=M.vertexShader,Y0=M.fragmentShader,W.update(M),_0=W.getVertexShaderID(M),O0=W.getFragmentShaderID(M);let U0=J.getRenderTarget(),G0=J.state.buffers.depth.getReversed(),c0=f.isInstancedMesh===!0,b0=f.isBatchedMesh===!0,t=!!M.map,e=!!M.matcap,w=!!a,M0=!!M.aoMap,F0=!!M.lightMap,y0=!!M.bumpMap,Q0=!!M.normalMap,l0=!!M.displacementMap,L0=!!M.emissiveMap,h0=!!M.metalnessMap,v=!!M.roughnessMap,B=M.anisotropy>0,s=M.clearcoat>0,q0=M.dispersion>0,X0=M.iridescence>0,J0=M.sheen>0,s0=M.transmission>0,P0=B&&!!M.anisotropyMap,A0=s&&!!M.clearcoatMap,a0=s&&!!M.clearcoatNormalMap,z0=s&&!!M.clearcoatRoughnessMap,C0=X0&&!!M.iridescenceMap,q8=X0&&!!M.iridescenceThicknessMap,r0=J0&&!!M.sheenColorMap,x0=J0&&!!M.sheenRoughnessMap,K8=!!M.specularMap,t0=!!M.specularColorMap,k8=!!M.specularIntensityMap,p=s0&&!!M.transmissionMap,D0=s0&&!!M.thicknessMap,K0=!!M.gradientMap,Z0=!!M.alphaMap,T0=M.alphaTest>0,S0=!!M.alphaHash,Q8=!!M.extensions,B8=f6;if(M.toneMapped){if(U0===null||U0.isXRRenderTarget===!0)B8=J.toneMapping}let S8={shaderID:$0,shaderType:M.type,shaderName:M.name,vertexShader:i,fragmentShader:Y0,defines:M.defines,customVertexShaderID:_0,customFragmentShaderID:O0,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:O,batching:b0,batchingColor:b0&&f._colorsTexture!==null,instancing:c0,instancingColor:c0&&f.instanceColor!==null,instancingMorph:c0&&f.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:U0===null?J.outputColorSpace:U0.isXRRenderTarget===!0?U0.texture.colorSpace:GJ,alphaToCoverage:!!M.alphaToCoverage,map:t,matcap:e,envMap:w,envMapMode:w&&a.mapping,envMapCubeUVHeight:l,aoMap:M0,lightMap:F0,bumpMap:y0,normalMap:Q0,displacementMap:E&&l0,emissiveMap:L0,normalMapObjectSpace:Q0&&M.normalMapType===$1,normalMapTangentSpace:Q0&&M.normalMapType===Q1,metalnessMap:h0,roughnessMap:v,anisotropy:B,anisotropyMap:P0,clearcoat:s,clearcoatMap:A0,clearcoatNormalMap:a0,clearcoatRoughnessMap:z0,dispersion:q0,iridescence:X0,iridescenceMap:C0,iridescenceThicknessMap:q8,sheen:J0,sheenColorMap:r0,sheenRoughnessMap:x0,specularMap:K8,specularColorMap:t0,specularIntensityMap:k8,transmission:s0,transmissionMap:p,thicknessMap:D0,gradientMap:K0,opaque:M.transparent===!1&&M.blending===j7&&M.alphaToCoverage===!1,alphaMap:Z0,alphaTest:T0,alphaHash:S0,combine:M.combine,mapUv:t&&D(M.map.channel),aoMapUv:M0&&D(M.aoMap.channel),lightMapUv:F0&&D(M.lightMap.channel),bumpMapUv:y0&&D(M.bumpMap.channel),normalMapUv:Q0&&D(M.normalMap.channel),displacementMapUv:l0&&D(M.displacementMap.channel),emissiveMapUv:L0&&D(M.emissiveMap.channel),metalnessMapUv:h0&&D(M.metalnessMap.channel),roughnessMapUv:v&&D(M.roughnessMap.channel),anisotropyMapUv:P0&&D(M.anisotropyMap.channel),clearcoatMapUv:A0&&D(M.clearcoatMap.channel),clearcoatNormalMapUv:a0&&D(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z0&&D(M.clearcoatRoughnessMap.channel),iridescenceMapUv:C0&&D(M.iridescenceMap.channel),iridescenceThicknessMapUv:q8&&D(M.iridescenceThicknessMap.channel),sheenColorMapUv:r0&&D(M.sheenColorMap.channel),sheenRoughnessMapUv:x0&&D(M.sheenRoughnessMap.channel),specularMapUv:K8&&D(M.specularMap.channel),specularColorMapUv:t0&&D(M.specularColorMap.channel),specularIntensityMapUv:k8&&D(M.specularIntensityMap.channel),transmissionMapUv:p&&D(M.transmissionMap.channel),thicknessMapUv:D0&&D(M.thicknessMap.channel),alphaMapUv:Z0&&D(M.alphaMap.channel),vertexTangents:!!g.attributes.tangent&&(Q0||B),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!g.attributes.uv&&(t||Z0),fog:!!u,useFog:M.fog===!0,fogExp2:!!u&&u.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:F,reverseDepthBuffer:G0,skinning:f.isSkinnedMesh===!0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:H0,morphTextureStride:W0,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numClippingPlanes:q.numPlanes,numClipIntersection:q.numIntersection,dithering:M.dithering,shadowMapEnabled:J.shadowMap.enabled&&S.length>0,shadowMapType:J.shadowMap.type,toneMapping:B8,decodeVideoTexture:t&&M.map.isVideoTexture===!0&&V8.getTransfer(M.map.colorSpace)===v8,decodeVideoTextureEmissive:L0&&M.emissiveMap.isVideoTexture===!0&&V8.getTransfer(M.emissiveMap.colorSpace)===v8,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===K9,flipSided:M.side===w9,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Q8&&M.extensions.clipCullDistance===!0&&K.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q8&&M.extensions.multiDraw===!0||b0)&&K.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:K.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return S8.vertexUv1s=N.has(1),S8.vertexUv2s=N.has(2),S8.vertexUv3s=N.has(3),N.clear(),S8}function G(M){let z=[];if(M.shaderID)z.push(M.shaderID);else z.push(M.customVertexShaderID),z.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let S in M.defines)z.push(S),z.push(M.defines[S]);if(M.isRawShaderMaterial===!1)_(z,M),R(z,M),z.push(J.outputColorSpace);return z.push(M.customProgramCacheKey),z.join()}function _(M,z){M.push(z.precision),M.push(z.outputColorSpace),M.push(z.envMapMode),M.push(z.envMapCubeUVHeight),M.push(z.mapUv),M.push(z.alphaMapUv),M.push(z.lightMapUv),M.push(z.aoMapUv),M.push(z.bumpMapUv),M.push(z.normalMapUv),M.push(z.displacementMapUv),M.push(z.emissiveMapUv),M.push(z.metalnessMapUv),M.push(z.roughnessMapUv),M.push(z.anisotropyMapUv),M.push(z.clearcoatMapUv),M.push(z.clearcoatNormalMapUv),M.push(z.clearcoatRoughnessMapUv),M.push(z.iridescenceMapUv),M.push(z.iridescenceThicknessMapUv),M.push(z.sheenColorMapUv),M.push(z.sheenRoughnessMapUv),M.push(z.specularMapUv),M.push(z.specularColorMapUv),M.push(z.specularIntensityMapUv),M.push(z.transmissionMapUv),M.push(z.thicknessMapUv),M.push(z.combine),M.push(z.fogExp2),M.push(z.sizeAttenuation),M.push(z.morphTargetsCount),M.push(z.morphAttributeCount),M.push(z.numDirLights),M.push(z.numPointLights),M.push(z.numSpotLights),M.push(z.numSpotLightMaps),M.push(z.numHemiLights),M.push(z.numRectAreaLights),M.push(z.numDirLightShadows),M.push(z.numPointLightShadows),M.push(z.numSpotLightShadows),M.push(z.numSpotLightShadowsWithMaps),M.push(z.numLightProbes),M.push(z.shadowMapType),M.push(z.toneMapping),M.push(z.numClippingPlanes),M.push(z.numClipIntersection),M.push(z.depthPacking)}function R(M,z){if(Y.disableAll(),z.supportsVertexTextures)Y.enable(0);if(z.instancing)Y.enable(1);if(z.instancingColor)Y.enable(2);if(z.instancingMorph)Y.enable(3);if(z.matcap)Y.enable(4);if(z.envMap)Y.enable(5);if(z.normalMapObjectSpace)Y.enable(6);if(z.normalMapTangentSpace)Y.enable(7);if(z.clearcoat)Y.enable(8);if(z.iridescence)Y.enable(9);if(z.alphaTest)Y.enable(10);if(z.vertexColors)Y.enable(11);if(z.vertexAlphas)Y.enable(12);if(z.vertexUv1s)Y.enable(13);if(z.vertexUv2s)Y.enable(14);if(z.vertexUv3s)Y.enable(15);if(z.vertexTangents)Y.enable(16);if(z.anisotropy)Y.enable(17);if(z.alphaHash)Y.enable(18);if(z.batching)Y.enable(19);if(z.dispersion)Y.enable(20);if(z.batchingColor)Y.enable(21);if(M.push(Y.mask),Y.disableAll(),z.fog)Y.enable(0);if(z.useFog)Y.enable(1);if(z.flatShading)Y.enable(2);if(z.logarithmicDepthBuffer)Y.enable(3);if(z.reverseDepthBuffer)Y.enable(4);if(z.skinning)Y.enable(5);if(z.morphTargets)Y.enable(6);if(z.morphNormals)Y.enable(7);if(z.morphColors)Y.enable(8);if(z.premultipliedAlpha)Y.enable(9);if(z.shadowMapEnabled)Y.enable(10);if(z.doubleSided)Y.enable(11);if(z.flipSided)Y.enable(12);if(z.useDepthPacking)Y.enable(13);if(z.dithering)Y.enable(14);if(z.transmission)Y.enable(15);if(z.sheen)Y.enable(16);if(z.opaque)Y.enable(17);if(z.pointsUvs)Y.enable(18);if(z.decodeVideoTexture)Y.enable(19);if(z.decodeVideoTextureEmissive)Y.enable(20);if(z.alphaToCoverage)Y.enable(21);M.push(Y.mask)}function k(M){let z=V[M.type],S;if(z){let x=R6[z];S=D1.clone(x.uniforms)}else S=M.uniforms;return S}function C(M,z){let S;for(let x=0,f=X.length;x<f;x++){let u=X[x];if(u.cacheKey===z){S=u,++S.usedTimes;break}}if(S===void 0)S=new AE(J,z,M,U),X.push(S);return S}function L(M){if(--M.usedTimes===0){let z=X.indexOf(M);X[z]=X[X.length-1],X.pop(),M.destroy()}}function I(M){W.remove(M)}function T(){W.dispose()}return{getParameters:H,getProgramCacheKey:G,getUniforms:k,acquireProgram:C,releaseProgram:L,releaseShaderCache:I,programs:X,dispose:T}}function SE(){let J=new WeakMap;function Q(q){return J.has(q)}function $(q){let Y=J.get(q);if(Y===void 0)Y={},J.set(q,Y);return Y}function K(q){J.delete(q)}function Z(q,Y,W){J.get(q)[Y]=W}function U(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:U}}function jE(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function n1(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function s1(){let J=[],Q=0,$=[],K=[],Z=[];function U(){Q=0,$.length=0,K.length=0,Z.length=0}function q(F,E,O,V,D,H){let G=J[Q];if(G===void 0)G={id:F.id,object:F,geometry:E,material:O,groupOrder:V,renderOrder:F.renderOrder,z:D,group:H},J[Q]=G;else G.id=F.id,G.object=F,G.geometry=E,G.material=O,G.groupOrder=V,G.renderOrder=F.renderOrder,G.z=D,G.group=H;return Q++,G}function Y(F,E,O,V,D,H){let G=q(F,E,O,V,D,H);if(O.transmission>0)K.push(G);else if(O.transparent===!0)Z.push(G);else $.push(G)}function W(F,E,O,V,D,H){let G=q(F,E,O,V,D,H);if(O.transmission>0)K.unshift(G);else if(O.transparent===!0)Z.unshift(G);else $.unshift(G)}function N(F,E){if($.length>1)$.sort(F||jE);if(K.length>1)K.sort(E||n1);if(Z.length>1)Z.sort(E||n1)}function X(){for(let F=Q,E=J.length;F<E;F++){let O=J[F];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:U,push:Y,unshift:W,finish:X,sort:N}}function yE(){let J=new WeakMap;function Q(K,Z){let U=J.get(K),q;if(U===void 0)q=new s1,J.set(K,[q]);else if(Z>=U.length)q=new s1,U.push(q);else q=U[Z];return q}function $(){J=new WeakMap}return{get:Q,dispose:$}}function vE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new A,color:new G8};break;case"SpotLight":$={position:new A,direction:new A,color:new G8,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new A,color:new G8,distance:0,decay:0};break;case"HemisphereLight":$={direction:new A,skyColor:new G8,groundColor:new G8};break;case"RectAreaLight":$={color:new G8,position:new A,halfWidth:new A,halfHeight:new A};break}return J[Q.id]=$,$}}}function fE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var xE=0;function bE(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function hE(J){let Q=new vE,$=fE(),K={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let N=0;N<9;N++)K.probe.push(new A);let Z=new A,U=new I8,q=new I8;function Y(N){let X=0,F=0,E=0;for(let M=0;M<9;M++)K.probe[M].set(0,0,0);let O=0,V=0,D=0,H=0,G=0,_=0,R=0,k=0,C=0,L=0,I=0;N.sort(bE);for(let M=0,z=N.length;M<z;M++){let S=N[M],x=S.color,f=S.intensity,u=S.distance,g=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)X+=x.r*f,F+=x.g*f,E+=x.b*f;else if(S.isLightProbe){for(let c=0;c<9;c++)K.probe[c].addScaledVector(S.sh.coefficients[c],f);I++}else if(S.isDirectionalLight){let c=Q.get(S);if(c.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let a=S.shadow,l=$.get(S);l.shadowIntensity=a.intensity,l.shadowBias=a.bias,l.shadowNormalBias=a.normalBias,l.shadowRadius=a.radius,l.shadowMapSize=a.mapSize,K.directionalShadow[O]=l,K.directionalShadowMap[O]=g,K.directionalShadowMatrix[O]=S.shadow.matrix,_++}K.directional[O]=c,O++}else if(S.isSpotLight){let c=Q.get(S);c.position.setFromMatrixPosition(S.matrixWorld),c.color.copy(x).multiplyScalar(f),c.distance=u,c.coneCos=Math.cos(S.angle),c.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),c.decay=S.decay,K.spot[D]=c;let a=S.shadow;if(S.map){if(K.spotLightMap[C]=S.map,C++,a.updateMatrices(S),S.castShadow)L++}if(K.spotLightMatrix[D]=a.matrix,S.castShadow){let l=$.get(S);l.shadowIntensity=a.intensity,l.shadowBias=a.bias,l.shadowNormalBias=a.normalBias,l.shadowRadius=a.radius,l.shadowMapSize=a.mapSize,K.spotShadow[D]=l,K.spotShadowMap[D]=g,k++}D++}else if(S.isRectAreaLight){let c=Q.get(S);c.color.copy(x).multiplyScalar(f),c.halfWidth.set(S.width*0.5,0,0),c.halfHeight.set(0,S.height*0.5,0),K.rectArea[H]=c,H++}else if(S.isPointLight){let c=Q.get(S);if(c.color.copy(S.color).multiplyScalar(S.intensity),c.distance=S.distance,c.decay=S.decay,S.castShadow){let a=S.shadow,l=$.get(S);l.shadowIntensity=a.intensity,l.shadowBias=a.bias,l.shadowNormalBias=a.normalBias,l.shadowRadius=a.radius,l.shadowMapSize=a.mapSize,l.shadowCameraNear=a.camera.near,l.shadowCameraFar=a.camera.far,K.pointShadow[V]=l,K.pointShadowMap[V]=g,K.pointShadowMatrix[V]=S.shadow.matrix,R++}K.point[V]=c,V++}else if(S.isHemisphereLight){let c=Q.get(S);c.skyColor.copy(S.color).multiplyScalar(f),c.groundColor.copy(S.groundColor).multiplyScalar(f),K.hemi[G]=c,G++}}if(H>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=v0.LTC_FLOAT_1,K.rectAreaLTC2=v0.LTC_FLOAT_2;else K.rectAreaLTC1=v0.LTC_HALF_1,K.rectAreaLTC2=v0.LTC_HALF_2;K.ambient[0]=X,K.ambient[1]=F,K.ambient[2]=E;let T=K.hash;if(T.directionalLength!==O||T.pointLength!==V||T.spotLength!==D||T.rectAreaLength!==H||T.hemiLength!==G||T.numDirectionalShadows!==_||T.numPointShadows!==R||T.numSpotShadows!==k||T.numSpotMaps!==C||T.numLightProbes!==I)K.directional.length=O,K.spot.length=D,K.rectArea.length=H,K.point.length=V,K.hemi.length=G,K.directionalShadow.length=_,K.directionalShadowMap.length=_,K.pointShadow.length=R,K.pointShadowMap.length=R,K.spotShadow.length=k,K.spotShadowMap.length=k,K.directionalShadowMatrix.length=_,K.pointShadowMatrix.length=R,K.spotLightMatrix.length=k+C-L,K.spotLightMap.length=C,K.numSpotLightShadowsWithMaps=L,K.numLightProbes=I,T.directionalLength=O,T.pointLength=V,T.spotLength=D,T.rectAreaLength=H,T.hemiLength=G,T.numDirectionalShadows=_,T.numPointShadows=R,T.numSpotShadows=k,T.numSpotMaps=C,T.numLightProbes=I,K.version=xE++}function W(N,X){let F=0,E=0,O=0,V=0,D=0,H=X.matrixWorldInverse;for(let G=0,_=N.length;G<_;G++){let R=N[G];if(R.isDirectionalLight){let k=K.directional[F];k.direction.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(R.target.matrixWorld),k.direction.sub(Z),k.direction.transformDirection(H),F++}else if(R.isSpotLight){let k=K.spot[O];k.position.setFromMatrixPosition(R.matrixWorld),k.position.applyMatrix4(H),k.direction.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(R.target.matrixWorld),k.direction.sub(Z),k.direction.transformDirection(H),O++}else if(R.isRectAreaLight){let k=K.rectArea[V];k.position.setFromMatrixPosition(R.matrixWorld),k.position.applyMatrix4(H),q.identity(),U.copy(R.matrixWorld),U.premultiply(H),q.extractRotation(U),k.halfWidth.set(R.width*0.5,0,0),k.halfHeight.set(0,R.height*0.5,0),k.halfWidth.applyMatrix4(q),k.halfHeight.applyMatrix4(q),V++}else if(R.isPointLight){let k=K.point[E];k.position.setFromMatrixPosition(R.matrixWorld),k.position.applyMatrix4(H),E++}else if(R.isHemisphereLight){let k=K.hemi[D];k.direction.setFromMatrixPosition(R.matrixWorld),k.direction.transformDirection(H),D++}}}return{setup:Y,setupView:W,state:K}}function i1(J){let Q=new hE(J),$=[],K=[];function Z(X){N.camera=X,$.length=0,K.length=0}function U(X){$.push(X)}function q(X){K.push(X)}function Y(){Q.setup($)}function W(X){Q.setupView($,X)}let N={lightsArray:$,shadowsArray:K,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:Z,state:N,setupLights:Y,setupLightsView:W,pushLight:U,pushShadow:q}}function gE(J){let Q=new WeakMap;function $(Z,U=0){let q=Q.get(Z),Y;if(q===void 0)Y=new i1(J),Q.set(Z,[Y]);else if(U>=q.length)Y=new i1(J),q.push(Y);else Y=q[U];return Y}function K(){Q=new WeakMap}return{get:$,dispose:K}}var pE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mE=`uniform sampler2D shadow_pass;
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
}`;function uE(J,Q,$){let K=new u7,Z=new R0,U=new R0,q=new P8,Y=new rK({depthPacking:J1}),W=new tK,N={},X=$.maxTextureSize,F={[t6]:w9,[w9]:t6,[K9]:K9},E=new D6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R0},radius:{value:4}},vertexShader:pE,fragmentShader:mE}),O=E.clone();O.defines.HORIZONTAL_PASS=1;let V=new t8;V.setAttribute("position",new j9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let D=new y(V,E),H=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=t$;let G=this.type;this.render=function(L,I,T){if(H.enabled===!1)return;if(H.autoUpdate===!1&&H.needsUpdate===!1)return;if(L.length===0)return;let M=J.getRenderTarget(),z=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),x=J.state;x.setBlending(E6),x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let f=G!==X6&&this.type===X6,u=G===X6&&this.type!==X6;for(let g=0,c=L.length;g<c;g++){let a=L[g],l=a.shadow;if(l===void 0){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(l.autoUpdate===!1&&l.needsUpdate===!1)continue;Z.copy(l.mapSize);let $0=l.getFrameExtents();if(Z.multiply($0),U.copy(l.mapSize),Z.x>X||Z.y>X){if(Z.x>X)U.x=Math.floor(X/$0.x),Z.x=U.x*$0.x,l.mapSize.x=U.x;if(Z.y>X)U.y=Math.floor(X/$0.y),Z.y=U.y*$0.y,l.mapSize.y=U.y}if(l.map===null||f===!0||u===!0){let H0=this.type!==X6?{minFilter:oJ,magFilter:oJ}:{};if(l.map!==null)l.map.dispose();l.map=new b6(Z.x,Z.y,H0),l.map.texture.name=a.name+".shadowMap",l.camera.updateProjectionMatrix()}J.setRenderTarget(l.map),J.clear();let N0=l.getViewportCount();for(let H0=0;H0<N0;H0++){let W0=l.getViewport(H0);q.set(U.x*W0.x,U.y*W0.y,U.x*W0.z,U.y*W0.w),x.viewport(q),l.updateMatrices(a,H0),K=l.getFrustum(),k(I,T,l.camera,a,this.type)}if(l.isPointLightShadow!==!0&&this.type===X6)_(l,T);l.needsUpdate=!1}G=this.type,H.needsUpdate=!1,J.setRenderTarget(M,z,S)};function _(L,I){let T=Q.update(D);if(E.defines.VSM_SAMPLES!==L.blurSamples)E.defines.VSM_SAMPLES=L.blurSamples,O.defines.VSM_SAMPLES=L.blurSamples,E.needsUpdate=!0,O.needsUpdate=!0;if(L.mapPass===null)L.mapPass=new b6(Z.x,Z.y);E.uniforms.shadow_pass.value=L.map.texture,E.uniforms.resolution.value=L.mapSize,E.uniforms.radius.value=L.radius,J.setRenderTarget(L.mapPass),J.clear(),J.renderBufferDirect(I,null,T,E,D,null),O.uniforms.shadow_pass.value=L.mapPass.texture,O.uniforms.resolution.value=L.mapSize,O.uniforms.radius.value=L.radius,J.setRenderTarget(L.map),J.clear(),J.renderBufferDirect(I,null,T,O,D,null)}function R(L,I,T,M){let z=null,S=T.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(S!==void 0)z=S;else if(z=T.isPointLight===!0?W:Y,J.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let x=z.uuid,f=I.uuid,u=N[x];if(u===void 0)u={},N[x]=u;let g=u[f];if(g===void 0)g=z.clone(),u[f]=g,I.addEventListener("dispose",C);z=g}if(z.visible=I.visible,z.wireframe=I.wireframe,M===X6)z.side=I.shadowSide!==null?I.shadowSide:I.side;else z.side=I.shadowSide!==null?I.shadowSide:F[I.side];if(z.alphaMap=I.alphaMap,z.alphaTest=I.alphaTest,z.map=I.map,z.clipShadows=I.clipShadows,z.clippingPlanes=I.clippingPlanes,z.clipIntersection=I.clipIntersection,z.displacementMap=I.displacementMap,z.displacementScale=I.displacementScale,z.displacementBias=I.displacementBias,z.wireframeLinewidth=I.wireframeLinewidth,z.linewidth=I.linewidth,T.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let x=J.properties.get(z);x.light=T}return z}function k(L,I,T,M,z){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)){if((L.castShadow||L.receiveShadow&&z===X6)&&(!L.frustumCulled||K.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,L.matrixWorld);let f=Q.update(L),u=L.material;if(Array.isArray(u)){let g=f.groups;for(let c=0,a=g.length;c<a;c++){let l=g[c],$0=u[l.materialIndex];if($0&&$0.visible){let N0=R(L,$0,M,z);L.onBeforeShadow(J,L,I,T,f,N0,l),J.renderBufferDirect(T,null,f,N0,L,l),L.onAfterShadow(J,L,I,T,f,N0,l)}}}else if(u.visible){let g=R(L,u,M,z);L.onBeforeShadow(J,L,I,T,f,g,null),J.renderBufferDirect(T,null,f,g,L,null),L.onAfterShadow(J,L,I,T,f,g,null)}}}let x=L.children;for(let f=0,u=x.length;f<u;f++)k(x[f],I,T,M,z)}function C(L){L.target.removeEventListener("dispose",C);for(let T in N){let M=N[T],z=L.target.uuid;if(z in M)M[z].dispose(),delete M[z]}}}var dE={[CQ]:PQ,[AQ]:SQ,[TQ]:jQ,[y7]:wQ,[PQ]:CQ,[SQ]:AQ,[jQ]:TQ,[wQ]:y7};function lE(J,Q){function $(){let p=!1,D0=new P8,K0=null,Z0=new P8(0,0,0,0);return{setMask:function(T0){if(K0!==T0&&!p)J.colorMask(T0,T0,T0,T0),K0=T0},setLocked:function(T0){p=T0},setClear:function(T0,S0,Q8,B8,S8){if(S8===!0)T0*=B8,S0*=B8,Q8*=B8;if(D0.set(T0,S0,Q8,B8),Z0.equals(D0)===!1)J.clearColor(T0,S0,Q8,B8),Z0.copy(D0)},reset:function(){p=!1,K0=null,Z0.set(-1,0,0,0)}}}function K(){let p=!1,D0=!1,K0=null,Z0=null,T0=null;return{setReversed:function(S0){if(D0!==S0){let Q8=Q.get("EXT_clip_control");if(D0)Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.ZERO_TO_ONE_EXT);else Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.NEGATIVE_ONE_TO_ONE_EXT);let B8=T0;T0=null,this.setClear(B8)}D0=S0},getReversed:function(){return D0},setTest:function(S0){if(S0)U0(J.DEPTH_TEST);else G0(J.DEPTH_TEST)},setMask:function(S0){if(K0!==S0&&!p)J.depthMask(S0),K0=S0},setFunc:function(S0){if(D0)S0=dE[S0];if(Z0!==S0){switch(S0){case CQ:J.depthFunc(J.NEVER);break;case PQ:J.depthFunc(J.ALWAYS);break;case AQ:J.depthFunc(J.LESS);break;case y7:J.depthFunc(J.LEQUAL);break;case TQ:J.depthFunc(J.EQUAL);break;case wQ:J.depthFunc(J.GEQUAL);break;case SQ:J.depthFunc(J.GREATER);break;case jQ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Z0=S0}},setLocked:function(S0){p=S0},setClear:function(S0){if(T0!==S0){if(D0)S0=1-S0;J.clearDepth(S0),T0=S0}},reset:function(){p=!1,K0=null,Z0=null,T0=null,D0=!1}}}function Z(){let p=!1,D0=null,K0=null,Z0=null,T0=null,S0=null,Q8=null,B8=null,S8=null;return{setTest:function(F8){if(!p)if(F8)U0(J.STENCIL_TEST);else G0(J.STENCIL_TEST)},setMask:function(F8){if(D0!==F8&&!p)J.stencilMask(F8),D0=F8},setFunc:function(F8,O9,Y9){if(K0!==F8||Z0!==O9||T0!==Y9)J.stencilFunc(F8,O9,Y9),K0=F8,Z0=O9,T0=Y9},setOp:function(F8,O9,Y9){if(S0!==F8||Q8!==O9||B8!==Y9)J.stencilOp(F8,O9,Y9),S0=F8,Q8=O9,B8=Y9},setLocked:function(F8){p=F8},setClear:function(F8){if(S8!==F8)J.clearStencil(F8),S8=F8},reset:function(){p=!1,D0=null,K0=null,Z0=null,T0=null,S0=null,Q8=null,B8=null,S8=null}}}let U=new $,q=new K,Y=new Z,W=new WeakMap,N=new WeakMap,X={},F={},E=new WeakMap,O=[],V=null,D=!1,H=null,G=null,_=null,R=null,k=null,C=null,L=null,I=new G8(0,0,0),T=0,M=!1,z=null,S=null,x=null,f=null,u=null,g=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),c=!1,a=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)a=parseFloat(/^WebGL (\d)/.exec(l)[1]),c=a>=1;else if(l.indexOf("OpenGL ES")!==-1)a=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),c=a>=2;let $0=null,N0={},H0=J.getParameter(J.SCISSOR_BOX),W0=J.getParameter(J.VIEWPORT),i=new P8().fromArray(H0),Y0=new P8().fromArray(W0);function _0(p,D0,K0,Z0){let T0=new Uint8Array(4),S0=J.createTexture();J.bindTexture(p,S0),J.texParameteri(p,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(p,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let Q8=0;Q8<K0;Q8++)if(p===J.TEXTURE_3D||p===J.TEXTURE_2D_ARRAY)J.texImage3D(D0,0,J.RGBA,1,1,Z0,0,J.RGBA,J.UNSIGNED_BYTE,T0);else J.texImage2D(D0+Q8,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,T0);return S0}let O0={};O0[J.TEXTURE_2D]=_0(J.TEXTURE_2D,J.TEXTURE_2D,1),O0[J.TEXTURE_CUBE_MAP]=_0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),O0[J.TEXTURE_2D_ARRAY]=_0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),O0[J.TEXTURE_3D]=_0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),q.setClear(1),Y.setClear(0),U0(J.DEPTH_TEST),q.setFunc(y7),y0(!1),Q0(r$),U0(J.CULL_FACE),M0(E6);function U0(p){if(X[p]!==!0)J.enable(p),X[p]=!0}function G0(p){if(X[p]!==!1)J.disable(p),X[p]=!1}function c0(p,D0){if(F[p]!==D0){if(J.bindFramebuffer(p,D0),F[p]=D0,p===J.DRAW_FRAMEBUFFER)F[J.FRAMEBUFFER]=D0;if(p===J.FRAMEBUFFER)F[J.DRAW_FRAMEBUFFER]=D0;return!0}return!1}function b0(p,D0){let K0=O,Z0=!1;if(p){if(K0=E.get(D0),K0===void 0)K0=[],E.set(D0,K0);let T0=p.textures;if(K0.length!==T0.length||K0[0]!==J.COLOR_ATTACHMENT0){for(let S0=0,Q8=T0.length;S0<Q8;S0++)K0[S0]=J.COLOR_ATTACHMENT0+S0;K0.length=T0.length,Z0=!0}}else if(K0[0]!==J.BACK)K0[0]=J.BACK,Z0=!0;if(Z0)J.drawBuffers(K0)}function t(p){if(V!==p)return J.useProgram(p),V=p,!0;return!1}let e={[nJ]:J.FUNC_ADD,[HU]:J.FUNC_SUBTRACT,[GU]:J.FUNC_REVERSE_SUBTRACT};e[DU]=J.MIN,e[VU]=J.MAX;let w={[RU]:J.ZERO,[MU]:J.ONE,[zU]:J.SRC_COLOR,[_U]:J.SRC_ALPHA,[AU]:J.SRC_ALPHA_SATURATE,[CU]:J.DST_COLOR,[LU]:J.DST_ALPHA,[kU]:J.ONE_MINUS_SRC_COLOR,[IU]:J.ONE_MINUS_SRC_ALPHA,[PU]:J.ONE_MINUS_DST_COLOR,[BU]:J.ONE_MINUS_DST_ALPHA,[TU]:J.CONSTANT_COLOR,[wU]:J.ONE_MINUS_CONSTANT_COLOR,[SU]:J.CONSTANT_ALPHA,[jU]:J.ONE_MINUS_CONSTANT_ALPHA};function M0(p,D0,K0,Z0,T0,S0,Q8,B8,S8,F8){if(p===E6){if(D===!0)G0(J.BLEND),D=!1;return}if(D===!1)U0(J.BLEND),D=!0;if(p!==OU){if(p!==H||F8!==M){if(G!==nJ||k!==nJ)J.blendEquation(J.FUNC_ADD),G=nJ,k=nJ;if(F8)switch(p){case j7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case e$:J.blendFunc(J.ONE,J.ONE);break;case JK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case QK:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",p);break}else switch(p){case j7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case e$:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case JK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case QK:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",p);break}_=null,R=null,C=null,L=null,I.set(0,0,0),T=0,H=p,M=F8}return}if(T0=T0||D0,S0=S0||K0,Q8=Q8||Z0,D0!==G||T0!==k)J.blendEquationSeparate(e[D0],e[T0]),G=D0,k=T0;if(K0!==_||Z0!==R||S0!==C||Q8!==L)J.blendFuncSeparate(w[K0],w[Z0],w[S0],w[Q8]),_=K0,R=Z0,C=S0,L=Q8;if(B8.equals(I)===!1||S8!==T)J.blendColor(B8.r,B8.g,B8.b,S8),I.copy(B8),T=S8;H=p,M=!1}function F0(p,D0){p.side===K9?G0(J.CULL_FACE):U0(J.CULL_FACE);let K0=p.side===w9;if(D0)K0=!K0;y0(K0),p.blending===j7&&p.transparent===!1?M0(E6):M0(p.blending,p.blendEquation,p.blendSrc,p.blendDst,p.blendEquationAlpha,p.blendSrcAlpha,p.blendDstAlpha,p.blendColor,p.blendAlpha,p.premultipliedAlpha),q.setFunc(p.depthFunc),q.setTest(p.depthTest),q.setMask(p.depthWrite),U.setMask(p.colorWrite);let Z0=p.stencilWrite;if(Y.setTest(Z0),Z0)Y.setMask(p.stencilWriteMask),Y.setFunc(p.stencilFunc,p.stencilRef,p.stencilFuncMask),Y.setOp(p.stencilFail,p.stencilZFail,p.stencilZPass);L0(p.polygonOffset,p.polygonOffsetFactor,p.polygonOffsetUnits),p.alphaToCoverage===!0?U0(J.SAMPLE_ALPHA_TO_COVERAGE):G0(J.SAMPLE_ALPHA_TO_COVERAGE)}function y0(p){if(z!==p){if(p)J.frontFace(J.CW);else J.frontFace(J.CCW);z=p}}function Q0(p){if(p!==EU){if(U0(J.CULL_FACE),p!==S)if(p===r$)J.cullFace(J.BACK);else if(p===FU)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else G0(J.CULL_FACE);S=p}function l0(p){if(p!==x){if(c)J.lineWidth(p);x=p}}function L0(p,D0,K0){if(p){if(U0(J.POLYGON_OFFSET_FILL),f!==D0||u!==K0)J.polygonOffset(D0,K0),f=D0,u=K0}else G0(J.POLYGON_OFFSET_FILL)}function h0(p){if(p)U0(J.SCISSOR_TEST);else G0(J.SCISSOR_TEST)}function v(p){if(p===void 0)p=J.TEXTURE0+g-1;if($0!==p)J.activeTexture(p),$0=p}function B(p,D0,K0){if(K0===void 0)if($0===null)K0=J.TEXTURE0+g-1;else K0=$0;let Z0=N0[K0];if(Z0===void 0)Z0={type:void 0,texture:void 0},N0[K0]=Z0;if(Z0.type!==p||Z0.texture!==D0){if($0!==K0)J.activeTexture(K0),$0=K0;J.bindTexture(p,D0||O0[p]),Z0.type=p,Z0.texture=D0}}function s(){let p=N0[$0];if(p!==void 0&&p.type!==void 0)J.bindTexture(p.type,null),p.type=void 0,p.texture=void 0}function q0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function X0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function J0(){try{J.texSubImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function s0(){try{J.texSubImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function P0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function A0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function a0(){try{J.texStorage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function z0(){try{J.texStorage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function C0(){try{J.texImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function q8(){try{J.texImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function r0(p){if(i.equals(p)===!1)J.scissor(p.x,p.y,p.z,p.w),i.copy(p)}function x0(p){if(Y0.equals(p)===!1)J.viewport(p.x,p.y,p.z,p.w),Y0.copy(p)}function K8(p,D0){let K0=N.get(D0);if(K0===void 0)K0=new WeakMap,N.set(D0,K0);let Z0=K0.get(p);if(Z0===void 0)Z0=J.getUniformBlockIndex(D0,p.name),K0.set(p,Z0)}function t0(p,D0){let Z0=N.get(D0).get(p);if(W.get(D0)!==Z0)J.uniformBlockBinding(D0,Z0,p.__bindingPointIndex),W.set(D0,Z0)}function k8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),q.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),X={},$0=null,N0={},F={},E=new WeakMap,O=[],V=null,D=!1,H=null,G=null,_=null,R=null,k=null,C=null,L=null,I=new G8(0,0,0),T=0,M=!1,z=null,S=null,x=null,f=null,u=null,i.set(0,0,J.canvas.width,J.canvas.height),Y0.set(0,0,J.canvas.width,J.canvas.height),U.reset(),q.reset(),Y.reset()}return{buffers:{color:U,depth:q,stencil:Y},enable:U0,disable:G0,bindFramebuffer:c0,drawBuffers:b0,useProgram:t,setBlending:M0,setMaterial:F0,setFlipSided:y0,setCullFace:Q0,setLineWidth:l0,setPolygonOffset:L0,setScissorTest:h0,activeTexture:v,bindTexture:B,unbindTexture:s,compressedTexImage2D:q0,compressedTexImage3D:X0,texImage2D:C0,texImage3D:q8,updateUBOMapping:K8,uniformBlockBinding:t0,texStorage2D:a0,texStorage3D:z0,texSubImage2D:J0,texSubImage3D:s0,compressedTexSubImage2D:P0,compressedTexSubImage3D:A0,scissor:r0,viewport:x0,reset:k8}}function cE(J,Q,$,K,Z,U,q){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,W=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),N=new R0,X=new WeakMap,F,E=new WeakMap,O=!1;try{O=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(v){}function V(v,B){return O?new OffscreenCanvas(v,B):A7("canvas")}function D(v,B,s){let q0=1,X0=h0(v);if(X0.width>s||X0.height>s)q0=s/Math.max(X0.width,X0.height);if(q0<1)if(typeof HTMLImageElement!=="undefined"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&v instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&v instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&v instanceof VideoFrame){let J0=Math.floor(q0*X0.width),s0=Math.floor(q0*X0.height);if(F===void 0)F=V(J0,s0);let P0=B?V(J0,s0):F;return P0.width=J0,P0.height=s0,P0.getContext("2d").drawImage(v,0,0,J0,s0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X0.width+"x"+X0.height+") to ("+J0+"x"+s0+")."),P0}else{if("data"in v)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X0.width+"x"+X0.height+").");return v}return v}function H(v){return v.generateMipmaps}function G(v){J.generateMipmap(v)}function _(v){if(v.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(v.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function R(v,B,s,q0,X0=!1){if(v!==null){if(J[v]!==void 0)return J[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let J0=B;if(B===J.RED){if(s===J.FLOAT)J0=J.R32F;if(s===J.HALF_FLOAT)J0=J.R16F;if(s===J.UNSIGNED_BYTE)J0=J.R8}if(B===J.RED_INTEGER){if(s===J.UNSIGNED_BYTE)J0=J.R8UI;if(s===J.UNSIGNED_SHORT)J0=J.R16UI;if(s===J.UNSIGNED_INT)J0=J.R32UI;if(s===J.BYTE)J0=J.R8I;if(s===J.SHORT)J0=J.R16I;if(s===J.INT)J0=J.R32I}if(B===J.RG){if(s===J.FLOAT)J0=J.RG32F;if(s===J.HALF_FLOAT)J0=J.RG16F;if(s===J.UNSIGNED_BYTE)J0=J.RG8}if(B===J.RG_INTEGER){if(s===J.UNSIGNED_BYTE)J0=J.RG8UI;if(s===J.UNSIGNED_SHORT)J0=J.RG16UI;if(s===J.UNSIGNED_INT)J0=J.RG32UI;if(s===J.BYTE)J0=J.RG8I;if(s===J.SHORT)J0=J.RG16I;if(s===J.INT)J0=J.RG32I}if(B===J.RGB_INTEGER){if(s===J.UNSIGNED_BYTE)J0=J.RGB8UI;if(s===J.UNSIGNED_SHORT)J0=J.RGB16UI;if(s===J.UNSIGNED_INT)J0=J.RGB32UI;if(s===J.BYTE)J0=J.RGB8I;if(s===J.SHORT)J0=J.RGB16I;if(s===J.INT)J0=J.RGB32I}if(B===J.RGBA_INTEGER){if(s===J.UNSIGNED_BYTE)J0=J.RGBA8UI;if(s===J.UNSIGNED_SHORT)J0=J.RGBA16UI;if(s===J.UNSIGNED_INT)J0=J.RGBA32UI;if(s===J.BYTE)J0=J.RGBA8I;if(s===J.SHORT)J0=J.RGBA16I;if(s===J.INT)J0=J.RGBA32I}if(B===J.RGB){if(s===J.UNSIGNED_INT_5_9_9_9_REV)J0=J.RGB9_E5}if(B===J.RGBA){let s0=X0?vK:V8.getTransfer(q0);if(s===J.FLOAT)J0=J.RGBA32F;if(s===J.HALF_FLOAT)J0=J.RGBA16F;if(s===J.UNSIGNED_BYTE)J0=s0===v8?J.SRGB8_ALPHA8:J.RGBA8;if(s===J.UNSIGNED_SHORT_4_4_4_4)J0=J.RGBA4;if(s===J.UNSIGNED_SHORT_5_5_5_1)J0=J.RGB5_A1}if(J0===J.R16F||J0===J.R32F||J0===J.RG16F||J0===J.RG32F||J0===J.RGBA16F||J0===J.RGBA32F)Q.get("EXT_color_buffer_float");return J0}function k(v,B){let s;if(v){if(B===null||B===rJ||B===tJ)s=J.DEPTH24_STENCIL8;else if(B===s9)s=J.DEPTH32F_STENCIL8;else if(B===b7)s=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(B===null||B===rJ||B===tJ)s=J.DEPTH_COMPONENT24;else if(B===s9)s=J.DEPTH_COMPONENT32F;else if(B===b7)s=J.DEPTH_COMPONENT16;return s}function C(v,B){if(H(v)===!0||v.isFramebufferTexture&&v.minFilter!==oJ&&v.minFilter!==F6)return Math.log2(Math.max(B.width,B.height))+1;else if(v.mipmaps!==void 0&&v.mipmaps.length>0)return v.mipmaps.length;else if(v.isCompressedTexture&&Array.isArray(v.image))return B.mipmaps.length;else return 1}function L(v){let B=v.target;if(B.removeEventListener("dispose",L),T(B),B.isVideoTexture)X.delete(B)}function I(v){let B=v.target;B.removeEventListener("dispose",I),z(B)}function T(v){let B=K.get(v);if(B.__webglInit===void 0)return;let s=v.source,q0=E.get(s);if(q0){let X0=q0[B.__cacheKey];if(X0.usedTimes--,X0.usedTimes===0)M(v);if(Object.keys(q0).length===0)E.delete(s)}K.remove(v)}function M(v){let B=K.get(v);J.deleteTexture(B.__webglTexture);let s=v.source,q0=E.get(s);delete q0[B.__cacheKey],q.memory.textures--}function z(v){let B=K.get(v);if(v.depthTexture)v.depthTexture.dispose(),K.remove(v.depthTexture);if(v.isWebGLCubeRenderTarget)for(let q0=0;q0<6;q0++){if(Array.isArray(B.__webglFramebuffer[q0]))for(let X0=0;X0<B.__webglFramebuffer[q0].length;X0++)J.deleteFramebuffer(B.__webglFramebuffer[q0][X0]);else J.deleteFramebuffer(B.__webglFramebuffer[q0]);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer[q0])}else{if(Array.isArray(B.__webglFramebuffer))for(let q0=0;q0<B.__webglFramebuffer.length;q0++)J.deleteFramebuffer(B.__webglFramebuffer[q0]);else J.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer);if(B.__webglMultisampledFramebuffer)J.deleteFramebuffer(B.__webglMultisampledFramebuffer);if(B.__webglColorRenderbuffer){for(let q0=0;q0<B.__webglColorRenderbuffer.length;q0++)if(B.__webglColorRenderbuffer[q0])J.deleteRenderbuffer(B.__webglColorRenderbuffer[q0])}if(B.__webglDepthRenderbuffer)J.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let s=v.textures;for(let q0=0,X0=s.length;q0<X0;q0++){let J0=K.get(s[q0]);if(J0.__webglTexture)J.deleteTexture(J0.__webglTexture),q.memory.textures--;K.remove(s[q0])}K.remove(v)}let S=0;function x(){S=0}function f(){let v=S;if(v>=Z.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+Z.maxTextures);return S+=1,v}function u(v){let B=[];return B.push(v.wrapS),B.push(v.wrapT),B.push(v.wrapR||0),B.push(v.magFilter),B.push(v.minFilter),B.push(v.anisotropy),B.push(v.internalFormat),B.push(v.format),B.push(v.type),B.push(v.generateMipmaps),B.push(v.premultiplyAlpha),B.push(v.flipY),B.push(v.unpackAlignment),B.push(v.colorSpace),B.join()}function g(v,B){let s=K.get(v);if(v.isVideoTexture)l0(v);if(v.isRenderTargetTexture===!1&&v.version>0&&s.__version!==v.version){let q0=v.image;if(q0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y0(s,v,B);return}}$.bindTexture(J.TEXTURE_2D,s.__webglTexture,J.TEXTURE0+B)}function c(v,B){let s=K.get(v);if(v.version>0&&s.__version!==v.version){Y0(s,v,B);return}$.bindTexture(J.TEXTURE_2D_ARRAY,s.__webglTexture,J.TEXTURE0+B)}function a(v,B){let s=K.get(v);if(v.version>0&&s.__version!==v.version){Y0(s,v,B);return}$.bindTexture(J.TEXTURE_3D,s.__webglTexture,J.TEXTURE0+B)}function l(v,B){let s=K.get(v);if(v.version>0&&s.__version!==v.version){_0(s,v,B);return}$.bindTexture(J.TEXTURE_CUBE_MAP,s.__webglTexture,J.TEXTURE0+B)}let $0={[f7]:J.REPEAT,[OJ]:J.CLAMP_TO_EDGE,[uU]:J.MIRRORED_REPEAT},N0={[oJ]:J.NEAREST,[dU]:J.NEAREST_MIPMAP_NEAREST,[x7]:J.NEAREST_MIPMAP_LINEAR,[F6]:J.LINEAR,[fQ]:J.LINEAR_MIPMAP_NEAREST,[aJ]:J.LINEAR_MIPMAP_LINEAR},H0={[K1]:J.NEVER,[W1]:J.ALWAYS,[Z1]:J.LESS,[fK]:J.LEQUAL,[U1]:J.EQUAL,[N1]:J.GEQUAL,[q1]:J.GREATER,[Y1]:J.NOTEQUAL};function W0(v,B){if(B.type===s9&&Q.has("OES_texture_float_linear")===!1&&(B.magFilter===F6||B.magFilter===fQ||B.magFilter===x7||B.magFilter===aJ||B.minFilter===F6||B.minFilter===fQ||B.minFilter===x7||B.minFilter===aJ))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(v,J.TEXTURE_WRAP_S,$0[B.wrapS]),J.texParameteri(v,J.TEXTURE_WRAP_T,$0[B.wrapT]),v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texParameteri(v,J.TEXTURE_WRAP_R,$0[B.wrapR]);if(J.texParameteri(v,J.TEXTURE_MAG_FILTER,N0[B.magFilter]),J.texParameteri(v,J.TEXTURE_MIN_FILTER,N0[B.minFilter]),B.compareFunction)J.texParameteri(v,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(v,J.TEXTURE_COMPARE_FUNC,H0[B.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===oJ)return;if(B.minFilter!==x7&&B.minFilter!==aJ)return;if(B.type===s9&&Q.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||K.get(B).__currentAnisotropy){let s=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(v,s.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,Z.getMaxAnisotropy())),K.get(B).__currentAnisotropy=B.anisotropy}}}function i(v,B){let s=!1;if(v.__webglInit===void 0)v.__webglInit=!0,B.addEventListener("dispose",L);let q0=B.source,X0=E.get(q0);if(X0===void 0)X0={},E.set(q0,X0);let J0=u(B);if(J0!==v.__cacheKey){if(X0[J0]===void 0)X0[J0]={texture:J.createTexture(),usedTimes:0},q.memory.textures++,s=!0;X0[J0].usedTimes++;let s0=X0[v.__cacheKey];if(s0!==void 0){if(X0[v.__cacheKey].usedTimes--,s0.usedTimes===0)M(B)}v.__cacheKey=J0,v.__webglTexture=X0[J0].texture}return s}function Y0(v,B,s){let q0=J.TEXTURE_2D;if(B.isDataArrayTexture||B.isCompressedArrayTexture)q0=J.TEXTURE_2D_ARRAY;if(B.isData3DTexture)q0=J.TEXTURE_3D;let X0=i(v,B),J0=B.source;$.bindTexture(q0,v.__webglTexture,J.TEXTURE0+s);let s0=K.get(J0);if(J0.version!==s0.__version||X0===!0){$.activeTexture(J.TEXTURE0+s);let P0=V8.getPrimaries(V8.workingColorSpace),A0=B.colorSpace===HJ?null:V8.getPrimaries(B.colorSpace),a0=B.colorSpace===HJ||P0===A0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,a0);let z0=D(B.image,!1,Z.maxTextureSize);z0=L0(B,z0);let C0=U.convert(B.format,B.colorSpace),q8=U.convert(B.type),r0=R(B.internalFormat,C0,q8,B.colorSpace,B.isVideoTexture);W0(q0,B);let x0,K8=B.mipmaps,t0=B.isVideoTexture!==!0,k8=s0.__version===void 0||X0===!0,p=J0.dataReady,D0=C(B,z0);if(B.isDepthTexture){if(r0=k(B.format===h7,B.type),k8)if(t0)$.texStorage2D(J.TEXTURE_2D,1,r0,z0.width,z0.height);else $.texImage2D(J.TEXTURE_2D,0,r0,z0.width,z0.height,0,C0,q8,null)}else if(B.isDataTexture)if(K8.length>0){if(t0&&k8)$.texStorage2D(J.TEXTURE_2D,D0,r0,K8[0].width,K8[0].height);for(let K0=0,Z0=K8.length;K0<Z0;K0++)if(x0=K8[K0],t0){if(p)$.texSubImage2D(J.TEXTURE_2D,K0,0,0,x0.width,x0.height,C0,q8,x0.data)}else $.texImage2D(J.TEXTURE_2D,K0,r0,x0.width,x0.height,0,C0,q8,x0.data);B.generateMipmaps=!1}else if(t0){if(k8)$.texStorage2D(J.TEXTURE_2D,D0,r0,z0.width,z0.height);if(p)$.texSubImage2D(J.TEXTURE_2D,0,0,0,z0.width,z0.height,C0,q8,z0.data)}else $.texImage2D(J.TEXTURE_2D,0,r0,z0.width,z0.height,0,C0,q8,z0.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){if(t0&&k8)$.texStorage3D(J.TEXTURE_2D_ARRAY,D0,r0,K8[0].width,K8[0].height,z0.depth);for(let K0=0,Z0=K8.length;K0<Z0;K0++)if(x0=K8[K0],B.format!==H6)if(C0!==null)if(t0){if(p)if(B.layerUpdates.size>0){let T0=EZ(x0.width,x0.height,B.format,B.type);for(let S0 of B.layerUpdates){let Q8=x0.data.subarray(S0*T0/x0.data.BYTES_PER_ELEMENT,(S0+1)*T0/x0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,S0,x0.width,x0.height,1,C0,Q8)}B.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,x0.width,x0.height,z0.depth,C0,x0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,K0,r0,x0.width,x0.height,z0.depth,0,x0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(t0){if(p)$.texSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,x0.width,x0.height,z0.depth,C0,q8,x0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,K0,r0,x0.width,x0.height,z0.depth,0,C0,q8,x0.data)}else{if(t0&&k8)$.texStorage2D(J.TEXTURE_2D,D0,r0,K8[0].width,K8[0].height);for(let K0=0,Z0=K8.length;K0<Z0;K0++)if(x0=K8[K0],B.format!==H6)if(C0!==null)if(t0){if(p)$.compressedTexSubImage2D(J.TEXTURE_2D,K0,0,0,x0.width,x0.height,C0,x0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,K0,r0,x0.width,x0.height,0,x0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(t0){if(p)$.texSubImage2D(J.TEXTURE_2D,K0,0,0,x0.width,x0.height,C0,q8,x0.data)}else $.texImage2D(J.TEXTURE_2D,K0,r0,x0.width,x0.height,0,C0,q8,x0.data)}else if(B.isDataArrayTexture)if(t0){if(k8)$.texStorage3D(J.TEXTURE_2D_ARRAY,D0,r0,z0.width,z0.height,z0.depth);if(p)if(B.layerUpdates.size>0){let K0=EZ(z0.width,z0.height,B.format,B.type);for(let Z0 of B.layerUpdates){let T0=z0.data.subarray(Z0*K0/z0.data.BYTES_PER_ELEMENT,(Z0+1)*K0/z0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,Z0,z0.width,z0.height,1,C0,q8,T0)}B.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,z0.width,z0.height,z0.depth,C0,q8,z0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,r0,z0.width,z0.height,z0.depth,0,C0,q8,z0.data);else if(B.isData3DTexture)if(t0){if(k8)$.texStorage3D(J.TEXTURE_3D,D0,r0,z0.width,z0.height,z0.depth);if(p)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,z0.width,z0.height,z0.depth,C0,q8,z0.data)}else $.texImage3D(J.TEXTURE_3D,0,r0,z0.width,z0.height,z0.depth,0,C0,q8,z0.data);else if(B.isFramebufferTexture){if(k8)if(t0)$.texStorage2D(J.TEXTURE_2D,D0,r0,z0.width,z0.height);else{let{width:K0,height:Z0}=z0;for(let T0=0;T0<D0;T0++)$.texImage2D(J.TEXTURE_2D,T0,r0,K0,Z0,0,C0,q8,null),K0>>=1,Z0>>=1}}else if(K8.length>0){if(t0&&k8){let K0=h0(K8[0]);$.texStorage2D(J.TEXTURE_2D,D0,r0,K0.width,K0.height)}for(let K0=0,Z0=K8.length;K0<Z0;K0++)if(x0=K8[K0],t0){if(p)$.texSubImage2D(J.TEXTURE_2D,K0,0,0,C0,q8,x0)}else $.texImage2D(J.TEXTURE_2D,K0,r0,C0,q8,x0);B.generateMipmaps=!1}else if(t0){if(k8){let K0=h0(z0);$.texStorage2D(J.TEXTURE_2D,D0,r0,K0.width,K0.height)}if(p)$.texSubImage2D(J.TEXTURE_2D,0,0,0,C0,q8,z0)}else $.texImage2D(J.TEXTURE_2D,0,r0,C0,q8,z0);if(H(B))G(q0);if(s0.__version=J0.version,B.onUpdate)B.onUpdate(B)}v.__version=B.version}function _0(v,B,s){if(B.image.length!==6)return;let q0=i(v,B),X0=B.source;$.bindTexture(J.TEXTURE_CUBE_MAP,v.__webglTexture,J.TEXTURE0+s);let J0=K.get(X0);if(X0.version!==J0.__version||q0===!0){$.activeTexture(J.TEXTURE0+s);let s0=V8.getPrimaries(V8.workingColorSpace),P0=B.colorSpace===HJ?null:V8.getPrimaries(B.colorSpace),A0=B.colorSpace===HJ||s0===P0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,A0);let a0=B.isCompressedTexture||B.image[0].isCompressedTexture,z0=B.image[0]&&B.image[0].isDataTexture,C0=[];for(let Z0=0;Z0<6;Z0++){if(!a0&&!z0)C0[Z0]=D(B.image[Z0],!0,Z.maxCubemapSize);else C0[Z0]=z0?B.image[Z0].image:B.image[Z0];C0[Z0]=L0(B,C0[Z0])}let q8=C0[0],r0=U.convert(B.format,B.colorSpace),x0=U.convert(B.type),K8=R(B.internalFormat,r0,x0,B.colorSpace),t0=B.isVideoTexture!==!0,k8=J0.__version===void 0||q0===!0,p=X0.dataReady,D0=C(B,q8);W0(J.TEXTURE_CUBE_MAP,B);let K0;if(a0){if(t0&&k8)$.texStorage2D(J.TEXTURE_CUBE_MAP,D0,K8,q8.width,q8.height);for(let Z0=0;Z0<6;Z0++){K0=C0[Z0].mipmaps;for(let T0=0;T0<K0.length;T0++){let S0=K0[T0];if(B.format!==H6)if(r0!==null)if(t0){if(p)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,T0,0,0,S0.width,S0.height,r0,S0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,T0,K8,S0.width,S0.height,0,S0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(t0){if(p)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,T0,0,0,S0.width,S0.height,r0,x0,S0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,T0,K8,S0.width,S0.height,0,r0,x0,S0.data)}}}else{if(K0=B.mipmaps,t0&&k8){if(K0.length>0)D0++;let Z0=h0(C0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,D0,K8,Z0.width,Z0.height)}for(let Z0=0;Z0<6;Z0++)if(z0){if(t0){if(p)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,0,0,0,C0[Z0].width,C0[Z0].height,r0,x0,C0[Z0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,0,K8,C0[Z0].width,C0[Z0].height,0,r0,x0,C0[Z0].data);for(let T0=0;T0<K0.length;T0++){let Q8=K0[T0].image[Z0].image;if(t0){if(p)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,T0+1,0,0,Q8.width,Q8.height,r0,x0,Q8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,T0+1,K8,Q8.width,Q8.height,0,r0,x0,Q8.data)}}else{if(t0){if(p)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,0,0,0,r0,x0,C0[Z0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,0,K8,r0,x0,C0[Z0]);for(let T0=0;T0<K0.length;T0++){let S0=K0[T0];if(t0){if(p)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,T0+1,0,0,r0,x0,S0.image[Z0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,T0+1,K8,r0,x0,S0.image[Z0])}}}if(H(B))G(J.TEXTURE_CUBE_MAP);if(J0.__version=X0.version,B.onUpdate)B.onUpdate(B)}v.__version=B.version}function O0(v,B,s,q0,X0,J0){let s0=U.convert(s.format,s.colorSpace),P0=U.convert(s.type),A0=R(s.internalFormat,s0,P0,s.colorSpace),a0=K.get(B),z0=K.get(s);if(z0.__renderTarget=B,!a0.__hasExternalTextures){let C0=Math.max(1,B.width>>J0),q8=Math.max(1,B.height>>J0);if(X0===J.TEXTURE_3D||X0===J.TEXTURE_2D_ARRAY)$.texImage3D(X0,J0,A0,C0,q8,B.depth,0,s0,P0,null);else $.texImage2D(X0,J0,A0,C0,q8,0,s0,P0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,v),Q0(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,q0,X0,z0.__webglTexture,0,y0(B));else if(X0===J.TEXTURE_2D||X0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&X0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,q0,X0,z0.__webglTexture,J0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function U0(v,B,s){if(J.bindRenderbuffer(J.RENDERBUFFER,v),B.depthBuffer){let q0=B.depthTexture,X0=q0&&q0.isDepthTexture?q0.type:null,J0=k(B.stencilBuffer,X0),s0=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,P0=y0(B);if(Q0(B))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,P0,J0,B.width,B.height);else if(s)J.renderbufferStorageMultisample(J.RENDERBUFFER,P0,J0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,J0,B.width,B.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,s0,J.RENDERBUFFER,v)}else{let q0=B.textures;for(let X0=0;X0<q0.length;X0++){let J0=q0[X0],s0=U.convert(J0.format,J0.colorSpace),P0=U.convert(J0.type),A0=R(J0.internalFormat,s0,P0,J0.colorSpace),a0=y0(B);if(s&&Q0(B)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,a0,A0,B.width,B.height);else if(Q0(B))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,a0,A0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,A0,B.width,B.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function G0(v,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,v),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q0=K.get(B.depthTexture);if(q0.__renderTarget=B,!q0.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0;g(B.depthTexture,0);let X0=q0.__webglTexture,J0=y0(B);if(B.depthTexture.format===xQ)if(Q0(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,X0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,X0,0);else if(B.depthTexture.format===h7)if(Q0(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,X0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,X0,0);else throw new Error("Unknown depthTexture format")}function c0(v){let B=K.get(v),s=v.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==v.depthTexture){let q0=v.depthTexture;if(B.__depthDisposeCallback)B.__depthDisposeCallback();if(q0){let X0=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,q0.removeEventListener("dispose",X0)};q0.addEventListener("dispose",X0),B.__depthDisposeCallback=X0}B.__boundDepthTexture=q0}if(v.depthTexture&&!B.__autoAllocateDepthBuffer){if(s)throw new Error("target.depthTexture not supported in Cube render targets");G0(B.__webglFramebuffer,v)}else if(s){B.__webglDepthbuffer=[];for(let q0=0;q0<6;q0++)if($.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[q0]),B.__webglDepthbuffer[q0]===void 0)B.__webglDepthbuffer[q0]=J.createRenderbuffer(),U0(B.__webglDepthbuffer[q0],v,!1);else{let X0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,J0=B.__webglDepthbuffer[q0];J.bindRenderbuffer(J.RENDERBUFFER,J0),J.framebufferRenderbuffer(J.FRAMEBUFFER,X0,J.RENDERBUFFER,J0)}}else if($.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=J.createRenderbuffer(),U0(B.__webglDepthbuffer,v,!1);else{let q0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=B.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,q0,J.RENDERBUFFER,X0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function b0(v,B,s){let q0=K.get(v);if(B!==void 0)O0(q0.__webglFramebuffer,v,v.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(s!==void 0)c0(v)}function t(v){let B=v.texture,s=K.get(v),q0=K.get(B);v.addEventListener("dispose",I);let X0=v.textures,J0=v.isWebGLCubeRenderTarget===!0,s0=X0.length>1;if(!s0){if(q0.__webglTexture===void 0)q0.__webglTexture=J.createTexture();q0.__version=B.version,q.memory.textures++}if(J0){s.__webglFramebuffer=[];for(let P0=0;P0<6;P0++)if(B.mipmaps&&B.mipmaps.length>0){s.__webglFramebuffer[P0]=[];for(let A0=0;A0<B.mipmaps.length;A0++)s.__webglFramebuffer[P0][A0]=J.createFramebuffer()}else s.__webglFramebuffer[P0]=J.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){s.__webglFramebuffer=[];for(let P0=0;P0<B.mipmaps.length;P0++)s.__webglFramebuffer[P0]=J.createFramebuffer()}else s.__webglFramebuffer=J.createFramebuffer();if(s0)for(let P0=0,A0=X0.length;P0<A0;P0++){let a0=K.get(X0[P0]);if(a0.__webglTexture===void 0)a0.__webglTexture=J.createTexture(),q.memory.textures++}if(v.samples>0&&Q0(v)===!1){s.__webglMultisampledFramebuffer=J.createFramebuffer(),s.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let P0=0;P0<X0.length;P0++){let A0=X0[P0];s.__webglColorRenderbuffer[P0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,s.__webglColorRenderbuffer[P0]);let a0=U.convert(A0.format,A0.colorSpace),z0=U.convert(A0.type),C0=R(A0.internalFormat,a0,z0,A0.colorSpace,v.isXRRenderTarget===!0),q8=y0(v);J.renderbufferStorageMultisample(J.RENDERBUFFER,q8,C0,v.width,v.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.RENDERBUFFER,s.__webglColorRenderbuffer[P0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),v.depthBuffer)s.__webglDepthRenderbuffer=J.createRenderbuffer(),U0(s.__webglDepthRenderbuffer,v,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(J0){$.bindTexture(J.TEXTURE_CUBE_MAP,q0.__webglTexture),W0(J.TEXTURE_CUBE_MAP,B);for(let P0=0;P0<6;P0++)if(B.mipmaps&&B.mipmaps.length>0)for(let A0=0;A0<B.mipmaps.length;A0++)O0(s.__webglFramebuffer[P0][A0],v,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,A0);else O0(s.__webglFramebuffer[P0],v,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+P0,0);if(H(B))G(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(s0){for(let P0=0,A0=X0.length;P0<A0;P0++){let a0=X0[P0],z0=K.get(a0);if($.bindTexture(J.TEXTURE_2D,z0.__webglTexture),W0(J.TEXTURE_2D,a0),O0(s.__webglFramebuffer,v,a0,J.COLOR_ATTACHMENT0+P0,J.TEXTURE_2D,0),H(a0))G(J.TEXTURE_2D)}$.unbindTexture()}else{let P0=J.TEXTURE_2D;if(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)P0=v.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(P0,q0.__webglTexture),W0(P0,B),B.mipmaps&&B.mipmaps.length>0)for(let A0=0;A0<B.mipmaps.length;A0++)O0(s.__webglFramebuffer[A0],v,B,J.COLOR_ATTACHMENT0,P0,A0);else O0(s.__webglFramebuffer,v,B,J.COLOR_ATTACHMENT0,P0,0);if(H(B))G(P0);$.unbindTexture()}if(v.depthBuffer)c0(v)}function e(v){let B=v.textures;for(let s=0,q0=B.length;s<q0;s++){let X0=B[s];if(H(X0)){let J0=_(v),s0=K.get(X0).__webglTexture;$.bindTexture(J0,s0),G(J0),$.unbindTexture()}}}let w=[],M0=[];function F0(v){if(v.samples>0){if(Q0(v)===!1){let{textures:B,width:s,height:q0}=v,X0=J.COLOR_BUFFER_BIT,J0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,s0=K.get(v),P0=B.length>1;if(P0)for(let A0=0;A0<B.length;A0++)$.bindFramebuffer(J.FRAMEBUFFER,s0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,s0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,s0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,s0.__webglFramebuffer);for(let A0=0;A0<B.length;A0++){if(v.resolveDepthBuffer){if(v.depthBuffer)X0|=J.DEPTH_BUFFER_BIT;if(v.stencilBuffer&&v.resolveStencilBuffer)X0|=J.STENCIL_BUFFER_BIT}if(P0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,s0.__webglColorRenderbuffer[A0]);let a0=K.get(B[A0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,a0,0)}if(J.blitFramebuffer(0,0,s,q0,0,0,s,q0,X0,J.NEAREST),W===!0){if(w.length=0,M0.length=0,w.push(J.COLOR_ATTACHMENT0+A0),v.depthBuffer&&v.resolveDepthBuffer===!1)w.push(J0),M0.push(J0),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,M0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,w)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),P0)for(let A0=0;A0<B.length;A0++){$.bindFramebuffer(J.FRAMEBUFFER,s0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.RENDERBUFFER,s0.__webglColorRenderbuffer[A0]);let a0=K.get(B[A0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,s0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+A0,J.TEXTURE_2D,a0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,s0.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&W){let B=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[B])}}}function y0(v){return Math.min(Z.maxSamples,v.samples)}function Q0(v){let B=K.get(v);return v.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function l0(v){let B=q.render.frame;if(X.get(v)!==B)X.set(v,B),v.update()}function L0(v,B){let{colorSpace:s,format:q0,type:X0}=v;if(v.isCompressedTexture===!0||v.isVideoTexture===!0)return B;if(s!==GJ&&s!==HJ)if(V8.getTransfer(s)===v8){if(q0!==H6||X0!==e6)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",s);return B}function h0(v){if(typeof HTMLImageElement!=="undefined"&&v instanceof HTMLImageElement)N.width=v.naturalWidth||v.width,N.height=v.naturalHeight||v.height;else if(typeof VideoFrame!=="undefined"&&v instanceof VideoFrame)N.width=v.displayWidth,N.height=v.displayHeight;else N.width=v.width,N.height=v.height;return N}this.allocateTextureUnit=f,this.resetTextureUnits=x,this.setTexture2D=g,this.setTexture2DArray=c,this.setTexture3D=a,this.setTextureCube=l,this.rebindTextures=b0,this.setupRenderTarget=t,this.updateRenderTargetMipmap=e,this.updateMultisampleRenderTarget=F0,this.setupDepthRenderbuffer=c0,this.setupFrameBufferTexture=O0,this.useMultisampledRTT=Q0}function nE(J,Q){function $(K,Z=HJ){let U,q=V8.getTransfer(Z);if(K===e6)return J.UNSIGNED_BYTE;if(K===KK)return J.UNSIGNED_SHORT_4_4_4_4;if(K===ZK)return J.UNSIGNED_SHORT_5_5_5_1;if(K===nU)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===lU)return J.BYTE;if(K===cU)return J.SHORT;if(K===b7)return J.UNSIGNED_SHORT;if(K===$K)return J.INT;if(K===rJ)return J.UNSIGNED_INT;if(K===s9)return J.FLOAT;if(K===O6)return J.HALF_FLOAT;if(K===sU)return J.ALPHA;if(K===iU)return J.RGB;if(K===H6)return J.RGBA;if(K===oU)return J.LUMINANCE;if(K===aU)return J.LUMINANCE_ALPHA;if(K===xQ)return J.DEPTH_COMPONENT;if(K===h7)return J.DEPTH_STENCIL;if(K===rU)return J.RED;if(K===UK)return J.RED_INTEGER;if(K===tU)return J.RG;if(K===qK)return J.RG_INTEGER;if(K===YK)return J.RGBA_INTEGER;if(K===bQ||K===hQ||K===gQ||K===pQ)if(q===v8)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(K===bQ)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===hQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===gQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===pQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(K===bQ)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===hQ)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===gQ)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===pQ)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===NK||K===WK||K===XK||K===EK)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(K===NK)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===WK)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===XK)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===EK)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===FK||K===OK||K===HK)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(K===FK||K===OK)return q===v8?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(K===HK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(K===GK||K===DK||K===VK||K===RK||K===MK||K===zK||K===kK||K===_K||K===IK||K===LK||K===BK||K===CK||K===PK||K===AK)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(K===GK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===DK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===VK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===RK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===MK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===zK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===kK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===_K)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===IK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===LK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===BK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===CK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===PK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===AK)return q===v8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===mQ||K===TK||K===wK)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(K===mQ)return q===v8?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===TK)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===wK)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===eU||K===SK||K===jK||K===yK)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(K===mQ)return U.COMPRESSED_RED_RGTC1_EXT;if(K===SK)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===jK)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===yK)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===tJ)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var sE={type:"move"};class X${constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new m0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new m0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new m0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,U=null,q=this._targetRay,Y=this._grip,W=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(W&&J.hand){U=!0;for(let V of J.hand.values()){let D=Q.getJointPose(V,$),H=this._getHandJoint(W,V);if(D!==null)H.matrix.fromArray(D.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,H.jointRadius=D.radius;H.visible=D!==null}let N=W.joints["index-finger-tip"],X=W.joints["thumb-tip"],F=N.position.distanceTo(X.position),E=0.02,O=0.005;if(W.inputState.pinching&&F>E+O)W.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!W.inputState.pinching&&F<=E-O)W.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1}}if(q!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(q.matrix.fromArray(K.transform.matrix),q.matrix.decompose(q.position,q.rotation,q.scale),q.matrixWorldNeedsUpdate=!0,K.linearVelocity)q.hasLinearVelocity=!0,q.linearVelocity.copy(K.linearVelocity);else q.hasLinearVelocity=!1;if(K.angularVelocity)q.hasAngularVelocity=!0,q.angularVelocity.copy(K.angularVelocity);else q.hasAngularVelocity=!1;this.dispatchEvent(sE)}}}if(q!==null)q.visible=K!==null;if(Y!==null)Y.visible=Z!==null;if(W!==null)W.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new m0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var iE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oE=`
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

}`;class U5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let K=new R9,Z=J.properties.get(K);if(Z.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=K}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new D6({vertexShader:iE,fragmentShader:oE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new y(new M8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q5 extends x6{constructor(J,Q){super();let $=this,K=null,Z=1,U=null,q="local-floor",Y=1,W=null,N=null,X=null,F=null,E=null,O=null,V=new U5,D=Q.getContextAttributes(),H=null,G=null,_=[],R=[],k=new R0,C=null,L=new F9;L.viewport=new P8;let I=new F9;I.viewport=new P8;let T=[L,I],M=new NZ,z=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(i){let Y0=_[i];if(Y0===void 0)Y0=new X$,_[i]=Y0;return Y0.getTargetRaySpace()},this.getControllerGrip=function(i){let Y0=_[i];if(Y0===void 0)Y0=new X$,_[i]=Y0;return Y0.getGripSpace()},this.getHand=function(i){let Y0=_[i];if(Y0===void 0)Y0=new X$,_[i]=Y0;return Y0.getHandSpace()};function x(i){let Y0=R.indexOf(i.inputSource);if(Y0===-1)return;let _0=_[Y0];if(_0!==void 0)_0.update(i.inputSource,i.frame,W||U),_0.dispatchEvent({type:i.type,data:i.inputSource})}function f(){K.removeEventListener("select",x),K.removeEventListener("selectstart",x),K.removeEventListener("selectend",x),K.removeEventListener("squeeze",x),K.removeEventListener("squeezestart",x),K.removeEventListener("squeezeend",x),K.removeEventListener("end",f),K.removeEventListener("inputsourceschange",u);for(let i=0;i<_.length;i++){let Y0=R[i];if(Y0===null)continue;R[i]=null,_[i].disconnect(Y0)}z=null,S=null,V.reset(),J.setRenderTarget(H),E=null,F=null,X=null,K=null,G=null,W0.stop(),$.isPresenting=!1,J.setPixelRatio(C),J.setSize(k.width,k.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(i){if(Z=i,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(i){if(q=i,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return W||U},this.setReferenceSpace=function(i){W=i},this.getBaseLayer=function(){return F!==null?F:E},this.getBinding=function(){return X},this.getFrame=function(){return O},this.getSession=function(){return K},this.setSession=async function(i){if(K=i,K!==null){if(H=J.getRenderTarget(),K.addEventListener("select",x),K.addEventListener("selectstart",x),K.addEventListener("selectend",x),K.addEventListener("squeeze",x),K.addEventListener("squeezestart",x),K.addEventListener("squeezeend",x),K.addEventListener("end",f),K.addEventListener("inputsourceschange",u),D.xrCompatible!==!0)await Q.makeXRCompatible();if(C=J.getPixelRatio(),J.getSize(k),!(K.enabledFeatures!==void 0&&K.enabledFeatures.includes("layers"))){let _0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:Z};E=new XRWebGLLayer(K,Q,_0),K.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),G=new b6(E.framebufferWidth,E.framebufferHeight,{format:H6,type:e6,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil})}else{let _0=null,O0=null,U0=null;if(D.depth)U0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,_0=D.stencil?h7:xQ,O0=D.stencil?tJ:rJ;let G0={colorFormat:Q.RGBA8,depthFormat:U0,scaleFactor:Z};X=new XRWebGLBinding(K,Q),F=X.createProjectionLayer(G0),K.updateRenderState({layers:[F]}),J.setPixelRatio(1),J.setSize(F.textureWidth,F.textureHeight,!1),G=new b6(F.textureWidth,F.textureHeight,{format:H6,type:e6,depthTexture:new oQ(F.textureWidth,F.textureHeight,O0,void 0,void 0,void 0,void 0,void 0,void 0,_0),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:F.ignoreDepthValues===!1})}G.isXRRenderTarget=!0,this.setFoveation(Y),W=null,U=await K.requestReferenceSpace(q),W0.setContext(K),W0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return V.getDepthTexture()};function u(i){for(let Y0=0;Y0<i.removed.length;Y0++){let _0=i.removed[Y0],O0=R.indexOf(_0);if(O0>=0)R[O0]=null,_[O0].disconnect(_0)}for(let Y0=0;Y0<i.added.length;Y0++){let _0=i.added[Y0],O0=R.indexOf(_0);if(O0===-1){for(let G0=0;G0<_.length;G0++)if(G0>=R.length){R.push(_0),O0=G0;break}else if(R[G0]===null){R[G0]=_0,O0=G0;break}if(O0===-1)break}let U0=_[O0];if(U0)U0.connect(_0)}}let g=new A,c=new A;function a(i,Y0,_0){g.setFromMatrixPosition(Y0.matrixWorld),c.setFromMatrixPosition(_0.matrixWorld);let O0=g.distanceTo(c),U0=Y0.projectionMatrix.elements,G0=_0.projectionMatrix.elements,c0=U0[14]/(U0[10]-1),b0=U0[14]/(U0[10]+1),t=(U0[9]+1)/U0[5],e=(U0[9]-1)/U0[5],w=(U0[8]-1)/U0[0],M0=(G0[8]+1)/G0[0],F0=c0*w,y0=c0*M0,Q0=O0/(-w+M0),l0=Q0*-w;if(Y0.matrixWorld.decompose(i.position,i.quaternion,i.scale),i.translateX(l0),i.translateZ(Q0),i.matrixWorld.compose(i.position,i.quaternion,i.scale),i.matrixWorldInverse.copy(i.matrixWorld).invert(),U0[10]===-1)i.projectionMatrix.copy(Y0.projectionMatrix),i.projectionMatrixInverse.copy(Y0.projectionMatrixInverse);else{let L0=c0+Q0,h0=b0+Q0,v=F0-l0,B=y0+(O0-l0),s=t*b0/h0*L0,q0=e*b0/h0*L0;i.projectionMatrix.makePerspective(v,B,s,q0,L0,h0),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}}function l(i,Y0){if(Y0===null)i.matrixWorld.copy(i.matrix);else i.matrixWorld.multiplyMatrices(Y0.matrixWorld,i.matrix);i.matrixWorldInverse.copy(i.matrixWorld).invert()}this.updateCamera=function(i){if(K===null)return;let{near:Y0,far:_0}=i;if(V.texture!==null){if(V.depthNear>0)Y0=V.depthNear;if(V.depthFar>0)_0=V.depthFar}if(M.near=I.near=L.near=Y0,M.far=I.far=L.far=_0,z!==M.near||S!==M.far)K.updateRenderState({depthNear:M.near,depthFar:M.far}),z=M.near,S=M.far;L.layers.mask=i.layers.mask|2,I.layers.mask=i.layers.mask|4,M.layers.mask=L.layers.mask|I.layers.mask;let O0=i.parent,U0=M.cameras;l(M,O0);for(let G0=0;G0<U0.length;G0++)l(U0[G0],O0);if(U0.length===2)a(M,L,I);else M.projectionMatrix.copy(L.projectionMatrix);$0(i,M,O0)};function $0(i,Y0,_0){if(_0===null)i.matrix.copy(Y0.matrixWorld);else i.matrix.copy(_0.matrixWorld),i.matrix.invert(),i.matrix.multiply(Y0.matrixWorld);if(i.matrix.decompose(i.position,i.quaternion,i.scale),i.updateMatrixWorld(!0),i.projectionMatrix.copy(Y0.projectionMatrix),i.projectionMatrixInverse.copy(Y0.projectionMatrixInverse),i.isPerspectiveCamera)i.fov=XJ*2*Math.atan(1/i.projectionMatrix.elements[5]),i.zoom=1}this.getCamera=function(){return M},this.getFoveation=function(){if(F===null&&E===null)return;return Y},this.setFoveation=function(i){if(Y=i,F!==null)F.fixedFoveation=i;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=i},this.hasDepthSensing=function(){return V.texture!==null},this.getDepthSensingMesh=function(){return V.getMesh(M)};let N0=null;function H0(i,Y0){if(N=Y0.getViewerPose(W||U),O=Y0,N!==null){let _0=N.views;if(E!==null)J.setRenderTargetFramebuffer(G,E.framebuffer),J.setRenderTarget(G);let O0=!1;if(_0.length!==M.cameras.length)M.cameras.length=0,O0=!0;for(let G0=0;G0<_0.length;G0++){let c0=_0[G0],b0=null;if(E!==null)b0=E.getViewport(c0);else{let e=X.getViewSubImage(F,c0);if(b0=e.viewport,G0===0)J.setRenderTargetTextures(G,e.colorTexture,F.ignoreDepthValues?void 0:e.depthStencilTexture),J.setRenderTarget(G)}let t=T[G0];if(t===void 0)t=new F9,t.layers.enable(G0),t.viewport=new P8,T[G0]=t;if(t.matrix.fromArray(c0.transform.matrix),t.matrix.decompose(t.position,t.quaternion,t.scale),t.projectionMatrix.fromArray(c0.projectionMatrix),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.viewport.set(b0.x,b0.y,b0.width,b0.height),G0===0)M.matrix.copy(t.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale);if(O0===!0)M.cameras.push(t)}let U0=K.enabledFeatures;if(U0&&U0.includes("depth-sensing")){let G0=X.getDepthInformation(_0[0]);if(G0&&G0.isValid&&G0.texture)V.init(J,G0,K.renderState)}}for(let _0=0;_0<_.length;_0++){let O0=R[_0],U0=_[_0];if(O0!==null&&U0!==void 0)U0.update(O0,Y0,W||U)}if(N0)N0(i,Y0);if(Y0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Y0});O=null}let W0=new o1;W0.setAnimationLoop(H0),this.setAnimationLoop=function(i){N0=i},this.dispose=function(){}}}var BJ=new K6,aE=new I8;function rE(J,Q){function $(H,G){if(H.matrixAutoUpdate===!0)H.updateMatrix();G.value.copy(H.matrix)}function K(H,G){if(G.color.getRGB(H.fogColor.value,uK(J)),G.isFog)H.fogNear.value=G.near,H.fogFar.value=G.far;else if(G.isFogExp2)H.fogDensity.value=G.density}function Z(H,G,_,R,k){if(G.isMeshBasicMaterial)U(H,G);else if(G.isMeshLambertMaterial)U(H,G);else if(G.isMeshToonMaterial)U(H,G),F(H,G);else if(G.isMeshPhongMaterial)U(H,G),X(H,G);else if(G.isMeshStandardMaterial){if(U(H,G),E(H,G),G.isMeshPhysicalMaterial)O(H,G,k)}else if(G.isMeshMatcapMaterial)U(H,G),V(H,G);else if(G.isMeshDepthMaterial)U(H,G);else if(G.isMeshDistanceMaterial)U(H,G),D(H,G);else if(G.isMeshNormalMaterial)U(H,G);else if(G.isLineBasicMaterial){if(q(H,G),G.isLineDashedMaterial)Y(H,G)}else if(G.isPointsMaterial)W(H,G,_,R);else if(G.isSpriteMaterial)N(H,G);else if(G.isShadowMaterial)H.color.value.copy(G.color),H.opacity.value=G.opacity;else if(G.isShaderMaterial)G.uniformsNeedUpdate=!1}function U(H,G){if(H.opacity.value=G.opacity,G.color)H.diffuse.value.copy(G.color);if(G.emissive)H.emissive.value.copy(G.emissive).multiplyScalar(G.emissiveIntensity);if(G.map)H.map.value=G.map,$(G.map,H.mapTransform);if(G.alphaMap)H.alphaMap.value=G.alphaMap,$(G.alphaMap,H.alphaMapTransform);if(G.bumpMap){if(H.bumpMap.value=G.bumpMap,$(G.bumpMap,H.bumpMapTransform),H.bumpScale.value=G.bumpScale,G.side===w9)H.bumpScale.value*=-1}if(G.normalMap){if(H.normalMap.value=G.normalMap,$(G.normalMap,H.normalMapTransform),H.normalScale.value.copy(G.normalScale),G.side===w9)H.normalScale.value.negate()}if(G.displacementMap)H.displacementMap.value=G.displacementMap,$(G.displacementMap,H.displacementMapTransform),H.displacementScale.value=G.displacementScale,H.displacementBias.value=G.displacementBias;if(G.emissiveMap)H.emissiveMap.value=G.emissiveMap,$(G.emissiveMap,H.emissiveMapTransform);if(G.specularMap)H.specularMap.value=G.specularMap,$(G.specularMap,H.specularMapTransform);if(G.alphaTest>0)H.alphaTest.value=G.alphaTest;let _=Q.get(G),R=_.envMap,k=_.envMapRotation;if(R){if(H.envMap.value=R,BJ.copy(k),BJ.x*=-1,BJ.y*=-1,BJ.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)BJ.y*=-1,BJ.z*=-1;H.envMapRotation.value.setFromMatrix4(aE.makeRotationFromEuler(BJ)),H.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,H.reflectivity.value=G.reflectivity,H.ior.value=G.ior,H.refractionRatio.value=G.refractionRatio}if(G.lightMap)H.lightMap.value=G.lightMap,H.lightMapIntensity.value=G.lightMapIntensity,$(G.lightMap,H.lightMapTransform);if(G.aoMap)H.aoMap.value=G.aoMap,H.aoMapIntensity.value=G.aoMapIntensity,$(G.aoMap,H.aoMapTransform)}function q(H,G){if(H.diffuse.value.copy(G.color),H.opacity.value=G.opacity,G.map)H.map.value=G.map,$(G.map,H.mapTransform)}function Y(H,G){H.dashSize.value=G.dashSize,H.totalSize.value=G.dashSize+G.gapSize,H.scale.value=G.scale}function W(H,G,_,R){if(H.diffuse.value.copy(G.color),H.opacity.value=G.opacity,H.size.value=G.size*_,H.scale.value=R*0.5,G.map)H.map.value=G.map,$(G.map,H.uvTransform);if(G.alphaMap)H.alphaMap.value=G.alphaMap,$(G.alphaMap,H.alphaMapTransform);if(G.alphaTest>0)H.alphaTest.value=G.alphaTest}function N(H,G){if(H.diffuse.value.copy(G.color),H.opacity.value=G.opacity,H.rotation.value=G.rotation,G.map)H.map.value=G.map,$(G.map,H.mapTransform);if(G.alphaMap)H.alphaMap.value=G.alphaMap,$(G.alphaMap,H.alphaMapTransform);if(G.alphaTest>0)H.alphaTest.value=G.alphaTest}function X(H,G){H.specular.value.copy(G.specular),H.shininess.value=Math.max(G.shininess,0.0001)}function F(H,G){if(G.gradientMap)H.gradientMap.value=G.gradientMap}function E(H,G){if(H.metalness.value=G.metalness,G.metalnessMap)H.metalnessMap.value=G.metalnessMap,$(G.metalnessMap,H.metalnessMapTransform);if(H.roughness.value=G.roughness,G.roughnessMap)H.roughnessMap.value=G.roughnessMap,$(G.roughnessMap,H.roughnessMapTransform);if(G.envMap)H.envMapIntensity.value=G.envMapIntensity}function O(H,G,_){if(H.ior.value=G.ior,G.sheen>0){if(H.sheenColor.value.copy(G.sheenColor).multiplyScalar(G.sheen),H.sheenRoughness.value=G.sheenRoughness,G.sheenColorMap)H.sheenColorMap.value=G.sheenColorMap,$(G.sheenColorMap,H.sheenColorMapTransform);if(G.sheenRoughnessMap)H.sheenRoughnessMap.value=G.sheenRoughnessMap,$(G.sheenRoughnessMap,H.sheenRoughnessMapTransform)}if(G.clearcoat>0){if(H.clearcoat.value=G.clearcoat,H.clearcoatRoughness.value=G.clearcoatRoughness,G.clearcoatMap)H.clearcoatMap.value=G.clearcoatMap,$(G.clearcoatMap,H.clearcoatMapTransform);if(G.clearcoatRoughnessMap)H.clearcoatRoughnessMap.value=G.clearcoatRoughnessMap,$(G.clearcoatRoughnessMap,H.clearcoatRoughnessMapTransform);if(G.clearcoatNormalMap){if(H.clearcoatNormalMap.value=G.clearcoatNormalMap,$(G.clearcoatNormalMap,H.clearcoatNormalMapTransform),H.clearcoatNormalScale.value.copy(G.clearcoatNormalScale),G.side===w9)H.clearcoatNormalScale.value.negate()}}if(G.dispersion>0)H.dispersion.value=G.dispersion;if(G.iridescence>0){if(H.iridescence.value=G.iridescence,H.iridescenceIOR.value=G.iridescenceIOR,H.iridescenceThicknessMinimum.value=G.iridescenceThicknessRange[0],H.iridescenceThicknessMaximum.value=G.iridescenceThicknessRange[1],G.iridescenceMap)H.iridescenceMap.value=G.iridescenceMap,$(G.iridescenceMap,H.iridescenceMapTransform);if(G.iridescenceThicknessMap)H.iridescenceThicknessMap.value=G.iridescenceThicknessMap,$(G.iridescenceThicknessMap,H.iridescenceThicknessMapTransform)}if(G.transmission>0){if(H.transmission.value=G.transmission,H.transmissionSamplerMap.value=_.texture,H.transmissionSamplerSize.value.set(_.width,_.height),G.transmissionMap)H.transmissionMap.value=G.transmissionMap,$(G.transmissionMap,H.transmissionMapTransform);if(H.thickness.value=G.thickness,G.thicknessMap)H.thicknessMap.value=G.thicknessMap,$(G.thicknessMap,H.thicknessMapTransform);H.attenuationDistance.value=G.attenuationDistance,H.attenuationColor.value.copy(G.attenuationColor)}if(G.anisotropy>0){if(H.anisotropyVector.value.set(G.anisotropy*Math.cos(G.anisotropyRotation),G.anisotropy*Math.sin(G.anisotropyRotation)),G.anisotropyMap)H.anisotropyMap.value=G.anisotropyMap,$(G.anisotropyMap,H.anisotropyMapTransform)}if(H.specularIntensity.value=G.specularIntensity,H.specularColor.value.copy(G.specularColor),G.specularColorMap)H.specularColorMap.value=G.specularColorMap,$(G.specularColorMap,H.specularColorMapTransform);if(G.specularIntensityMap)H.specularIntensityMap.value=G.specularIntensityMap,$(G.specularIntensityMap,H.specularIntensityMapTransform)}function V(H,G){if(G.matcap)H.matcap.value=G.matcap}function D(H,G){let _=Q.get(G).light;H.referencePosition.value.setFromMatrixPosition(_.matrixWorld),H.nearDistance.value=_.shadow.camera.near,H.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function tE(J,Q,$,K){let Z={},U={},q=[],Y=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function W(_,R){let k=R.program;K.uniformBlockBinding(_,k)}function N(_,R){let k=Z[_.id];if(k===void 0)V(_),k=X(_),Z[_.id]=k,_.addEventListener("dispose",H);let C=R.program;K.updateUBOMapping(_,C);let L=Q.render.frame;if(U[_.id]!==L)E(_),U[_.id]=L}function X(_){let R=F();_.__bindingPointIndex=R;let k=J.createBuffer(),C=_.__size,L=_.usage;return J.bindBuffer(J.UNIFORM_BUFFER,k),J.bufferData(J.UNIFORM_BUFFER,C,L),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,R,k),k}function F(){for(let _=0;_<Y;_++)if(q.indexOf(_)===-1)return q.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(_){let R=Z[_.id],k=_.uniforms,C=_.__cache;J.bindBuffer(J.UNIFORM_BUFFER,R);for(let L=0,I=k.length;L<I;L++){let T=Array.isArray(k[L])?k[L]:[k[L]];for(let M=0,z=T.length;M<z;M++){let S=T[M];if(O(S,L,M,C)===!0){let x=S.__offset,f=Array.isArray(S.value)?S.value:[S.value],u=0;for(let g=0;g<f.length;g++){let c=f[g],a=D(c);if(typeof c==="number"||typeof c==="boolean")S.__data[0]=c,J.bufferSubData(J.UNIFORM_BUFFER,x+u,S.__data);else if(c.isMatrix3)S.__data[0]=c.elements[0],S.__data[1]=c.elements[1],S.__data[2]=c.elements[2],S.__data[3]=0,S.__data[4]=c.elements[3],S.__data[5]=c.elements[4],S.__data[6]=c.elements[5],S.__data[7]=0,S.__data[8]=c.elements[6],S.__data[9]=c.elements[7],S.__data[10]=c.elements[8],S.__data[11]=0;else c.toArray(S.__data,u),u+=a.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,x,S.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function O(_,R,k,C){let L=_.value,I=R+"_"+k;if(C[I]===void 0){if(typeof L==="number"||typeof L==="boolean")C[I]=L;else C[I]=L.clone();return!0}else{let T=C[I];if(typeof L==="number"||typeof L==="boolean"){if(T!==L)return C[I]=L,!0}else if(T.equals(L)===!1)return T.copy(L),!0}return!1}function V(_){let R=_.uniforms,k=0,C=16;for(let I=0,T=R.length;I<T;I++){let M=Array.isArray(R[I])?R[I]:[R[I]];for(let z=0,S=M.length;z<S;z++){let x=M[z],f=Array.isArray(x.value)?x.value:[x.value];for(let u=0,g=f.length;u<g;u++){let c=f[u],a=D(c),l=k%C,$0=l%a.boundary,N0=l+$0;if(k+=$0,N0!==0&&C-N0<a.storage)k+=C-N0;x.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=k,k+=a.storage}}}let L=k%C;if(L>0)k+=C-L;return _.__size=k,_.__cache={},this}function D(_){let R={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")R.boundary=4,R.storage=4;else if(_.isVector2)R.boundary=8,R.storage=8;else if(_.isVector3||_.isColor)R.boundary=16,R.storage=12;else if(_.isVector4)R.boundary=16,R.storage=16;else if(_.isMatrix3)R.boundary=48,R.storage=48;else if(_.isMatrix4)R.boundary=64,R.storage=64;else if(_.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_);return R}function H(_){let R=_.target;R.removeEventListener("dispose",H);let k=q.indexOf(R.__bindingPointIndex);q.splice(k,1),J.deleteBuffer(Z[R.id]),delete Z[R.id],delete U[R.id]}function G(){for(let _ in Z)J.deleteBuffer(Z[_]);q=[],Z={},U={}}return{bind:W,update:N,dispose:G}}class zZ{constructor(J={}){let{canvas:Q=E1(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:U=!1,antialias:q=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:W=!1,powerPreference:N="default",failIfMajorPerformanceCaveat:X=!1,reverseDepthBuffer:F=!1}=J;this.isWebGLRenderer=!0;let E;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=$.getContextAttributes().alpha}else E=U;let O=new Uint32Array(4),V=new Int32Array(4),D=null,H=null,G=[],_=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=G6,this.toneMapping=f6,this.toneMappingExposure=1;let R=this,k=!1,C=0,L=0,I=null,T=-1,M=null,z=new P8,S=new P8,x=null,f=new G8(0),u=0,g=Q.width,c=Q.height,a=1,l=null,$0=null,N0=new P8(0,0,g,c),H0=new P8(0,0,g,c),W0=!1,i=new u7,Y0=!1,_0=!1;this.transmissionResolutionScale=1;let O0=new I8,U0=new I8,G0=new A,c0=new P8,b0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},t=!1;function e(){return I===null?a:1}let w=$;function M0(P,m){return Q.getContext(P,m)}try{let P={alpha:!0,depth:K,stencil:Z,antialias:q,premultipliedAlpha:Y,preserveDrawingBuffer:W,powerPreference:N,failIfMajorPerformanceCaveat:X};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${XU}`);if(Q.addEventListener("webglcontextlost",K0,!1),Q.addEventListener("webglcontextrestored",Z0,!1),Q.addEventListener("webglcontextcreationerror",T0,!1),w===null){if(w=M0("webgl2",P),w===null)if(M0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let F0,y0,Q0,l0,L0,h0,v,B,s,q0,X0,J0,s0,P0,A0,a0,z0,C0,q8,r0,x0,K8,t0,k8;function p(){if(F0=new GX(w),F0.init(),K8=new nE(w,F0),y0=new WX(w,F0,J,K8),Q0=new lE(w,F0),y0.reverseDepthBuffer&&F)Q0.buffers.depth.setReversed(!0);l0=new RX(w),L0=new SE,h0=new cE(w,F0,Q0,L0,y0,K8,l0),v=new EX(R),B=new HX(R),s=new BY(w),t0=new YX(w,s),q0=new DX(w,s,l0,t0),X0=new zX(w,q0,s,l0),q8=new MX(w,y0,h0),a0=new XX(L0),J0=new wE(R,v,B,F0,y0,t0,a0),s0=new rE(R,L0),P0=new yE,A0=new gE(F0),C0=new qX(R,v,B,Q0,X0,E,Y),z0=new uE(R,X0,y0),k8=new tE(w,l0,y0,Q0),r0=new NX(w,F0,l0),x0=new VX(w,F0,l0),l0.programs=J0.programs,R.capabilities=y0,R.extensions=F0,R.properties=L0,R.renderLists=P0,R.shadowMap=z0,R.state=Q0,R.info=l0}p();let D0=new q5(R,w);this.xr=D0,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let P=F0.get("WEBGL_lose_context");if(P)P.loseContext()},this.forceContextRestore=function(){let P=F0.get("WEBGL_lose_context");if(P)P.restoreContext()},this.getPixelRatio=function(){return a},this.setPixelRatio=function(P){if(P===void 0)return;a=P,this.setSize(g,c,!1)},this.getSize=function(P){return P.set(g,c)},this.setSize=function(P,m,o=!0){if(D0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(g=P,c=m,Q.width=Math.floor(P*a),Q.height=Math.floor(m*a),o===!0)Q.style.width=P+"px",Q.style.height=m+"px";this.setViewport(0,0,P,m)},this.getDrawingBufferSize=function(P){return P.set(g*a,c*a).floor()},this.setDrawingBufferSize=function(P,m,o){g=P,c=m,a=o,Q.width=Math.floor(P*o),Q.height=Math.floor(m*o),this.setViewport(0,0,P,m)},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(N0)},this.setViewport=function(P,m,o,n){if(P.isVector4)N0.set(P.x,P.y,P.z,P.w);else N0.set(P,m,o,n);Q0.viewport(z.copy(N0).multiplyScalar(a).round())},this.getScissor=function(P){return P.copy(H0)},this.setScissor=function(P,m,o,n){if(P.isVector4)H0.set(P.x,P.y,P.z,P.w);else H0.set(P,m,o,n);Q0.scissor(S.copy(H0).multiplyScalar(a).round())},this.getScissorTest=function(){return W0},this.setScissorTest=function(P){Q0.setScissorTest(W0=P)},this.setOpaqueSort=function(P){l=P},this.setTransparentSort=function(P){$0=P},this.getClearColor=function(P){return P.copy(C0.getClearColor())},this.setClearColor=function(){C0.setClearColor.apply(C0,arguments)},this.getClearAlpha=function(){return C0.getClearAlpha()},this.setClearAlpha=function(){C0.setClearAlpha.apply(C0,arguments)},this.clear=function(P=!0,m=!0,o=!0){let n=0;if(P){let h=!1;if(I!==null){let E0=I.texture.format;h=E0===YK||E0===qK||E0===UK}if(h){let E0=I.texture.type,I0=E0===e6||E0===rJ||E0===b7||E0===tJ||E0===KK||E0===ZK,f0=C0.getClearColor(),w0=C0.getClearAlpha(),d0=f0.r,i0=f0.g,n0=f0.b;if(I0)O[0]=d0,O[1]=i0,O[2]=n0,O[3]=w0,w.clearBufferuiv(w.COLOR,0,O);else V[0]=d0,V[1]=i0,V[2]=n0,V[3]=w0,w.clearBufferiv(w.COLOR,0,V)}else n|=w.COLOR_BUFFER_BIT}if(m)n|=w.DEPTH_BUFFER_BIT;if(o)n|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(n)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",K0,!1),Q.removeEventListener("webglcontextrestored",Z0,!1),Q.removeEventListener("webglcontextcreationerror",T0,!1),C0.dispose(),P0.dispose(),A0.dispose(),L0.dispose(),v.dispose(),B.dispose(),X0.dispose(),t0.dispose(),k8.dispose(),J0.dispose(),D0.dispose(),D0.removeEventListener("sessionstart",Y9),D0.removeEventListener("sessionend",k6),b8.stop()};function K0(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Z0(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let P=l0.autoReset,m=z0.enabled,o=z0.autoUpdate,n=z0.needsUpdate,h=z0.type;p(),l0.autoReset=P,z0.enabled=m,z0.autoUpdate=o,z0.needsUpdate=n,z0.type=h}function T0(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function S0(P){let m=P.target;m.removeEventListener("dispose",S0),Q8(m)}function Q8(P){B8(P),L0.remove(P)}function B8(P){let m=L0.get(P).programs;if(m!==void 0){if(m.forEach(function(o){J0.releaseProgram(o)}),P.isShaderMaterial)J0.releaseShaderCache(P)}}this.renderBufferDirect=function(P,m,o,n,h,E0){if(m===null)m=b0;let I0=h.isMesh&&h.matrixWorld.determinant()<0,f0=f8(P,m,o,n,h);Q0.setMaterial(n,I0);let w0=o.index,d0=1;if(n.wireframe===!0){if(w0=q0.getWireframeAttribute(o),w0===void 0)return;d0=2}let i0=o.drawRange,n0=o.attributes.position,N8=i0.start*d0,U8=(i0.start+i0.count)*d0;if(E0!==null)N8=Math.max(N8,E0.start*d0),U8=Math.min(U8,(E0.start+E0.count)*d0);if(w0!==null)N8=Math.max(N8,0),U8=Math.min(U8,w0.count);else if(n0!==void 0&&n0!==null)N8=Math.max(N8,0),U8=Math.min(U8,n0.count);let A8=U8-N8;if(A8<0||A8===1/0)return;t0.setup(h,n,f0,o,w0);let $8,k0=r0;if(w0!==null)$8=s.get(w0),k0=x0,k0.setIndex($8);if(h.isMesh)if(n.wireframe===!0)Q0.setLineWidth(n.wireframeLinewidth*e()),k0.setMode(w.LINES);else k0.setMode(w.TRIANGLES);else if(h.isLine){let p0=n.linewidth;if(p0===void 0)p0=1;if(Q0.setLineWidth(p0*e()),h.isLineSegments)k0.setMode(w.LINES);else if(h.isLineLoop)k0.setMode(w.LINE_LOOP);else k0.setMode(w.LINE_STRIP)}else if(h.isPoints)k0.setMode(w.POINTS);else if(h.isSprite)k0.setMode(w.TRIANGLES);if(h.isBatchedMesh)if(h._multiDrawInstances!==null)k0.renderMultiDrawInstances(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount,h._multiDrawInstances);else if(!F0.get("WEBGL_multi_draw")){let{_multiDrawStarts:p0,_multiDrawCounts:R8,_multiDrawCount:X8}=h,n8=w0?s.get(w0).bytesPerElement:1,P9=L0.get(n).currentProgram.getUniforms();for(let $9=0;$9<X8;$9++)P9.setValue(w,"_gl_DrawID",$9),k0.render(p0[$9]/n8,R8[$9])}else k0.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)k0.renderInstances(N8,A8,h.count);else if(o.isInstancedBufferGeometry){let p0=o._maxInstanceCount!==void 0?o._maxInstanceCount:1/0,R8=Math.min(o.instanceCount,p0);k0.renderInstances(N8,A8,R8)}else k0.render(N8,A8)};function S8(P,m,o){if(P.transparent===!0&&P.side===K9&&P.forceSinglePass===!1)P.side=w9,P.needsUpdate=!0,g0(P,m,o),P.side=t6,P.needsUpdate=!0,g0(P,m,o),P.side=K9;else g0(P,m,o)}this.compile=function(P,m,o=null){if(o===null)o=P;if(H=A0.get(o),H.init(m),_.push(H),o.traverseVisible(function(h){if(h.isLight&&h.layers.test(m.layers)){if(H.pushLight(h),h.castShadow)H.pushShadow(h)}}),P!==o)P.traverseVisible(function(h){if(h.isLight&&h.layers.test(m.layers)){if(H.pushLight(h),h.castShadow)H.pushShadow(h)}});H.setupLights();let n=new Set;return P.traverse(function(h){if(!(h.isMesh||h.isPoints||h.isLine||h.isSprite))return;let E0=h.material;if(E0)if(Array.isArray(E0))for(let I0=0;I0<E0.length;I0++){let f0=E0[I0];S8(f0,o,h),n.add(f0)}else S8(E0,o,h),n.add(E0)}),_.pop(),H=null,n},this.compileAsync=function(P,m,o=null){let n=this.compile(P,m,o);return new Promise((h)=>{function E0(){if(n.forEach(function(I0){if(L0.get(I0).currentProgram.isReady())n.delete(I0)}),n.size===0){h(P);return}setTimeout(E0,10)}if(F0.get("KHR_parallel_shader_compile")!==null)E0();else setTimeout(E0,10)})};let F8=null;function O9(P){if(F8)F8(P)}function Y9(){b8.stop()}function k6(){b8.start()}let b8=new o1;if(b8.setAnimationLoop(O9),typeof self!=="undefined")b8.setContext(self);this.setAnimationLoop=function(P){F8=P,D0.setAnimationLoop(P),P===null?b8.stop():b8.start()},D0.addEventListener("sessionstart",Y9),D0.addEventListener("sessionend",k6),this.render=function(P,m){if(m!==void 0&&m.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(m.parent===null&&m.matrixWorldAutoUpdate===!0)m.updateMatrixWorld();if(D0.enabled===!0&&D0.isPresenting===!0){if(D0.cameraAutoUpdate===!0)D0.updateCamera(m);m=D0.getCamera()}if(P.isScene===!0)P.onBeforeRender(R,P,m,I);if(H=A0.get(P,_.length),H.init(m),_.push(H),U0.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),i.setFromProjectionMatrix(U0),_0=this.localClippingEnabled,Y0=a0.init(this.clippingPlanes,_0),D=P0.get(P,G.length),D.init(),G.push(D),D0.enabled===!0&&D0.isPresenting===!0){let E0=R.xr.getDepthSensingMesh();if(E0!==null)H9(E0,m,-1/0,R.sortObjects)}if(H9(P,m,0,R.sortObjects),D.finish(),R.sortObjects===!0)D.sort(l,$0);if(t=D0.enabled===!1||D0.isPresenting===!1||D0.hasDepthSensing()===!1,t)C0.addToRenderList(D,P);if(this.info.render.frame++,Y0===!0)a0.beginShadows();let o=H.state.shadowsArray;if(z0.render(o,P,m),Y0===!0)a0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:n,transmissive:h}=D;if(H.setupLights(),m.isArrayCamera){let E0=m.cameras;if(h.length>0)for(let I0=0,f0=E0.length;I0<f0;I0++){let w0=E0[I0];_6(n,h,P,w0)}if(t)C0.render(P);for(let I0=0,f0=E0.length;I0<f0;I0++){let w0=E0[I0];C9(D,P,w0,w0.viewport)}}else{if(h.length>0)_6(n,h,P,m);if(t)C0.render(P);C9(D,P,m)}if(I!==null&&L===0)h0.updateMultisampleRenderTarget(I),h0.updateRenderTargetMipmap(I);if(P.isScene===!0)P.onAfterRender(R,P,m);if(t0.resetDefaultState(),T=-1,M=null,_.pop(),_.length>0){if(H=_[_.length-1],Y0===!0)a0.setGlobalState(R.clippingPlanes,H.state.camera)}else H=null;if(G.pop(),G.length>0)D=G[G.length-1];else D=null};function H9(P,m,o,n){if(P.visible===!1)return;if(P.layers.test(m.layers)){if(P.isGroup)o=P.renderOrder;else if(P.isLOD){if(P.autoUpdate===!0)P.update(m)}else if(P.isLight){if(H.pushLight(P),P.castShadow)H.pushShadow(P)}else if(P.isSprite){if(!P.frustumCulled||i.intersectsSprite(P)){if(n)c0.setFromMatrixPosition(P.matrixWorld).applyMatrix4(U0);let I0=X0.update(P),f0=P.material;if(f0.visible)D.push(P,I0,f0,o,c0.z,null)}}else if(P.isMesh||P.isLine||P.isPoints){if(!P.frustumCulled||i.intersectsObject(P)){let I0=X0.update(P),f0=P.material;if(n){if(P.boundingSphere!==void 0){if(P.boundingSphere===null)P.computeBoundingSphere();c0.copy(P.boundingSphere.center)}else{if(I0.boundingSphere===null)I0.computeBoundingSphere();c0.copy(I0.boundingSphere.center)}c0.applyMatrix4(P.matrixWorld).applyMatrix4(U0)}if(Array.isArray(f0)){let w0=I0.groups;for(let d0=0,i0=w0.length;d0<i0;d0++){let n0=w0[d0],N8=f0[n0.materialIndex];if(N8&&N8.visible)D.push(P,I0,N8,o,c0.z,n0)}}else if(f0.visible)D.push(P,I0,f0,o,c0.z,null)}}}let E0=P.children;for(let I0=0,f0=E0.length;I0<f0;I0++)H9(E0[I0],m,o,n)}function C9(P,m,o,n){let{opaque:h,transmissive:E0,transparent:I0}=P;if(H.setupLightsView(o),Y0===!0)a0.setGlobalState(R.clippingPlanes,o);if(n)Q0.viewport(z.copy(n));if(h.length>0)e8(h,m,o);if(E0.length>0)e8(E0,m,o);if(I0.length>0)e8(I0,m,o);Q0.buffers.depth.setTest(!0),Q0.buffers.depth.setMask(!0),Q0.buffers.color.setMask(!0),Q0.setPolygonOffset(!1)}function _6(P,m,o,n){if((o.isScene===!0?o.overrideMaterial:null)!==null)return;if(H.state.transmissionRenderTarget[n.id]===void 0)H.state.transmissionRenderTarget[n.id]=new b6(1,1,{generateMipmaps:!0,type:F0.has("EXT_color_buffer_half_float")||F0.has("EXT_color_buffer_float")?O6:e6,minFilter:aJ,samples:4,stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:V8.workingColorSpace});let E0=H.state.transmissionRenderTarget[n.id],I0=n.viewport||z;E0.setSize(I0.z*R.transmissionResolutionScale,I0.w*R.transmissionResolutionScale);let f0=R.getRenderTarget();if(R.setRenderTarget(E0),R.getClearColor(f),u=R.getClearAlpha(),u<1)R.setClearColor(16777215,0.5);if(R.clear(),t)C0.render(o);let w0=R.toneMapping;R.toneMapping=f6;let d0=n.viewport;if(n.viewport!==void 0)n.viewport=void 0;if(H.setupLightsView(n),Y0===!0)a0.setGlobalState(R.clippingPlanes,n);if(e8(P,o,n),h0.updateMultisampleRenderTarget(E0),h0.updateRenderTargetMipmap(E0),F0.has("WEBGL_multisampled_render_to_texture")===!1){let i0=!1;for(let n0=0,N8=m.length;n0<N8;n0++){let U8=m[n0],A8=U8.object,$8=U8.geometry,k0=U8.material,p0=U8.group;if(k0.side===K9&&A8.layers.test(n.layers)){let R8=k0.side;k0.side=w9,k0.needsUpdate=!0,J9(A8,o,n,$8,k0,p0),k0.side=R8,k0.needsUpdate=!0,i0=!0}}if(i0===!0)h0.updateMultisampleRenderTarget(E0),h0.updateRenderTargetMipmap(E0)}if(R.setRenderTarget(f0),R.setClearColor(f,u),d0!==void 0)n.viewport=d0;R.toneMapping=w0}function e8(P,m,o){let n=m.isScene===!0?m.overrideMaterial:null;for(let h=0,E0=P.length;h<E0;h++){let I0=P[h],f0=I0.object,w0=I0.geometry,d0=n===null?I0.material:n,i0=I0.group;if(f0.layers.test(o.layers))J9(f0,m,o,w0,d0,i0)}}function J9(P,m,o,n,h,E0){if(P.onBeforeRender(R,m,o,n,h,E0),P.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),h.onBeforeRender(R,m,o,n,P,E0),h.transparent===!0&&h.side===K9&&h.forceSinglePass===!1)h.side=w9,h.needsUpdate=!0,R.renderBufferDirect(o,m,n,h,P,E0),h.side=t6,h.needsUpdate=!0,R.renderBufferDirect(o,m,n,h,P,E0),h.side=K9;else R.renderBufferDirect(o,m,n,h,P,E0);P.onAfterRender(R,m,o,n,h,E0)}function g0(P,m,o){if(m.isScene!==!0)m=b0;let n=L0.get(P),h=H.state.lights,E0=H.state.shadowsArray,I0=h.state.version,f0=J0.getParameters(P,h.state,E0,m,o),w0=J0.getProgramCacheKey(f0),d0=n.programs;if(n.environment=P.isMeshStandardMaterial?m.environment:null,n.fog=m.fog,n.envMap=(P.isMeshStandardMaterial?B:v).get(P.envMap||n.environment),n.envMapRotation=n.environment!==null&&P.envMap===null?m.environmentRotation:P.envMapRotation,d0===void 0)P.addEventListener("dispose",S0),d0=new Map,n.programs=d0;let i0=d0.get(w0);if(i0!==void 0){if(n.currentProgram===i0&&n.lightsStateVersion===I0)return N9(P,f0),i0}else f0.uniforms=J0.getUniforms(P),P.onBeforeCompile(f0,R),i0=J0.acquireProgram(f0,w0),d0.set(w0,i0),n.uniforms=f0.uniforms;let n0=n.uniforms;if(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)n0.clippingPlanes=a0.uniform;if(N9(P,f0),n.needsLights=V0(P),n.lightsStateVersion=I0,n.needsLights)n0.ambientLightColor.value=h.state.ambient,n0.lightProbe.value=h.state.probe,n0.directionalLights.value=h.state.directional,n0.directionalLightShadows.value=h.state.directionalShadow,n0.spotLights.value=h.state.spot,n0.spotLightShadows.value=h.state.spotShadow,n0.rectAreaLights.value=h.state.rectArea,n0.ltc_1.value=h.state.rectAreaLTC1,n0.ltc_2.value=h.state.rectAreaLTC2,n0.pointLights.value=h.state.point,n0.pointLightShadows.value=h.state.pointShadow,n0.hemisphereLights.value=h.state.hemi,n0.directionalShadowMap.value=h.state.directionalShadowMap,n0.directionalShadowMatrix.value=h.state.directionalShadowMatrix,n0.spotShadowMap.value=h.state.spotShadowMap,n0.spotLightMatrix.value=h.state.spotLightMatrix,n0.spotLightMap.value=h.state.spotLightMap,n0.pointShadowMap.value=h.state.pointShadowMap,n0.pointShadowMatrix.value=h.state.pointShadowMatrix;return n.currentProgram=i0,n.uniformsList=null,i0}function y8(P){if(P.uniformsList===null){let m=P.currentProgram.getUniforms();P.uniformsList=o7.seqWithValue(m.seq,P.uniforms)}return P.uniformsList}function N9(P,m){let o=L0.get(P);o.outputColorSpace=m.outputColorSpace,o.batching=m.batching,o.batchingColor=m.batchingColor,o.instancing=m.instancing,o.instancingColor=m.instancingColor,o.instancingMorph=m.instancingMorph,o.skinning=m.skinning,o.morphTargets=m.morphTargets,o.morphNormals=m.morphNormals,o.morphColors=m.morphColors,o.morphTargetsCount=m.morphTargetsCount,o.numClippingPlanes=m.numClippingPlanes,o.numIntersection=m.numClipIntersection,o.vertexAlphas=m.vertexAlphas,o.vertexTangents=m.vertexTangents,o.toneMapping=m.toneMapping}function f8(P,m,o,n,h){if(m.isScene!==!0)m=b0;h0.resetTextureUnits();let E0=m.fog,I0=n.isMeshStandardMaterial?m.environment:null,f0=I===null?R.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:GJ,w0=(n.isMeshStandardMaterial?B:v).get(n.envMap||I0),d0=n.vertexColors===!0&&!!o.attributes.color&&o.attributes.color.itemSize===4,i0=!!o.attributes.tangent&&(!!n.normalMap||n.anisotropy>0),n0=!!o.morphAttributes.position,N8=!!o.morphAttributes.normal,U8=!!o.morphAttributes.color,A8=f6;if(n.toneMapped){if(I===null||I.isXRRenderTarget===!0)A8=R.toneMapping}let $8=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,k0=$8!==void 0?$8.length:0,p0=L0.get(n),R8=H.state.lights;if(Y0===!0){if(_0===!0||P!==M){let j0=P===M&&n.id===T;a0.setState(n,P,j0)}}let X8=!1;if(n.version===p0.__version){if(p0.needsLights&&p0.lightsStateVersion!==R8.state.version)X8=!0;else if(p0.outputColorSpace!==f0)X8=!0;else if(h.isBatchedMesh&&p0.batching===!1)X8=!0;else if(!h.isBatchedMesh&&p0.batching===!0)X8=!0;else if(h.isBatchedMesh&&p0.batchingColor===!0&&h.colorTexture===null)X8=!0;else if(h.isBatchedMesh&&p0.batchingColor===!1&&h.colorTexture!==null)X8=!0;else if(h.isInstancedMesh&&p0.instancing===!1)X8=!0;else if(!h.isInstancedMesh&&p0.instancing===!0)X8=!0;else if(h.isSkinnedMesh&&p0.skinning===!1)X8=!0;else if(!h.isSkinnedMesh&&p0.skinning===!0)X8=!0;else if(h.isInstancedMesh&&p0.instancingColor===!0&&h.instanceColor===null)X8=!0;else if(h.isInstancedMesh&&p0.instancingColor===!1&&h.instanceColor!==null)X8=!0;else if(h.isInstancedMesh&&p0.instancingMorph===!0&&h.morphTexture===null)X8=!0;else if(h.isInstancedMesh&&p0.instancingMorph===!1&&h.morphTexture!==null)X8=!0;else if(p0.envMap!==w0)X8=!0;else if(n.fog===!0&&p0.fog!==E0)X8=!0;else if(p0.numClippingPlanes!==void 0&&(p0.numClippingPlanes!==a0.numPlanes||p0.numIntersection!==a0.numIntersection))X8=!0;else if(p0.vertexAlphas!==d0)X8=!0;else if(p0.vertexTangents!==i0)X8=!0;else if(p0.morphTargets!==n0)X8=!0;else if(p0.morphNormals!==N8)X8=!0;else if(p0.morphColors!==U8)X8=!0;else if(p0.toneMapping!==A8)X8=!0;else if(p0.morphTargetsCount!==k0)X8=!0}else X8=!0,p0.__version=n.version;let n8=p0.currentProgram;if(X8===!0)n8=g0(n,m,h);let P9=!1,$9=!1,u9=!1,z8=n8.getUniforms(),j8=p0.uniforms;if(Q0.useProgram(n8.program))P9=!0,$9=!0,u9=!0;if(n.id!==T)T=n.id,$9=!0;if(P9||M!==P){if(Q0.buffers.depth.getReversed())O0.copy(P.projectionMatrix),O1(O0),H1(O0),z8.setValue(w,"projectionMatrix",O0);else z8.setValue(w,"projectionMatrix",P.projectionMatrix);z8.setValue(w,"viewMatrix",P.matrixWorldInverse);let o0=z8.map.cameraPosition;if(o0!==void 0)o0.setValue(w,G0.setFromMatrixPosition(P.matrixWorld));if(y0.logarithmicDepthBuffer)z8.setValue(w,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2));if(n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshLambertMaterial||n.isMeshBasicMaterial||n.isMeshStandardMaterial||n.isShaderMaterial)z8.setValue(w,"isOrthographic",P.isOrthographicCamera===!0);if(M!==P)M=P,$9=!0,u9=!0}if(h.isSkinnedMesh){z8.setOptional(w,h,"bindMatrix"),z8.setOptional(w,h,"bindMatrixInverse");let j0=h.skeleton;if(j0){if(j0.boneTexture===null)j0.computeBoneTexture();z8.setValue(w,"boneTexture",j0.boneTexture,h0)}}if(h.isBatchedMesh){if(z8.setOptional(w,h,"batchingTexture"),z8.setValue(w,"batchingTexture",h._matricesTexture,h0),z8.setOptional(w,h,"batchingIdTexture"),z8.setValue(w,"batchingIdTexture",h._indirectTexture,h0),z8.setOptional(w,h,"batchingColorTexture"),h._colorsTexture!==null)z8.setValue(w,"batchingColorTexture",h._colorsTexture,h0)}let p8=o.morphAttributes;if(p8.position!==void 0||p8.normal!==void 0||p8.color!==void 0)q8.update(h,o,n8);if($9||p0.receiveShadow!==h.receiveShadow)p0.receiveShadow=h.receiveShadow,z8.setValue(w,"receiveShadow",h.receiveShadow);if(n.isMeshGouraudMaterial&&n.envMap!==null)j8.envMap.value=w0,j8.flipEnvMap.value=w0.isCubeTexture&&w0.isRenderTargetTexture===!1?-1:1;if(n.isMeshStandardMaterial&&n.envMap===null&&m.environment!==null)j8.envMapIntensity.value=m.environmentIntensity;if($9){if(z8.setValue(w,"toneMappingExposure",R.toneMappingExposure),p0.needsLights)b9(j8,u9);if(E0&&n.fog===!0)s0.refreshFogUniforms(j8,E0);s0.refreshMaterialUniforms(j8,n,a,c,H.state.transmissionRenderTarget[P.id]),o7.upload(w,y8(p0),j8,h0)}if(n.isShaderMaterial&&n.uniformsNeedUpdate===!0)o7.upload(w,y8(p0),j8,h0),n.uniformsNeedUpdate=!1;if(n.isSpriteMaterial)z8.setValue(w,"center",h.center);if(z8.setValue(w,"modelViewMatrix",h.modelViewMatrix),z8.setValue(w,"normalMatrix",h.normalMatrix),z8.setValue(w,"modelMatrix",h.matrixWorld),n.isShaderMaterial||n.isRawShaderMaterial){let j0=n.uniformsGroups;for(let o0=0,_8=j0.length;o0<_8;o0++){let H8=j0[o0];k8.update(H8,n8),k8.bind(H8,n8)}}return n8}function b9(P,m){P.ambientLightColor.needsUpdate=m,P.lightProbe.needsUpdate=m,P.directionalLights.needsUpdate=m,P.directionalLightShadows.needsUpdate=m,P.pointLights.needsUpdate=m,P.pointLightShadows.needsUpdate=m,P.spotLights.needsUpdate=m,P.spotLightShadows.needsUpdate=m,P.rectAreaLights.needsUpdate=m,P.hemisphereLights.needsUpdate=m}function V0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(P,m,o){L0.get(P.texture).__webglTexture=m,L0.get(P.depthTexture).__webglTexture=o;let n=L0.get(P);if(n.__hasExternalTextures=!0,n.__autoAllocateDepthBuffer=o===void 0,!n.__autoAllocateDepthBuffer){if(F0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),n.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(P,m){let o=L0.get(P);o.__webglFramebuffer=m,o.__useDefaultFramebuffer=m===void 0};let Q9=w.createFramebuffer();this.setRenderTarget=function(P,m=0,o=0){I=P,C=m,L=o;let n=!0,h=null,E0=!1,I0=!1;if(P){let w0=L0.get(P);if(w0.__useDefaultFramebuffer!==void 0)Q0.bindFramebuffer(w.FRAMEBUFFER,null),n=!1;else if(w0.__webglFramebuffer===void 0)h0.setupRenderTarget(P);else if(w0.__hasExternalTextures)h0.rebindTextures(P,L0.get(P.texture).__webglTexture,L0.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let n0=P.depthTexture;if(w0.__boundDepthTexture!==n0){if(n0!==null&&L0.has(n0)&&(P.width!==n0.image.width||P.height!==n0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");h0.setupDepthRenderbuffer(P)}}let d0=P.texture;if(d0.isData3DTexture||d0.isDataArrayTexture||d0.isCompressedArrayTexture)I0=!0;let i0=L0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget){if(Array.isArray(i0[m]))h=i0[m][o];else h=i0[m];E0=!0}else if(P.samples>0&&h0.useMultisampledRTT(P)===!1)h=L0.get(P).__webglMultisampledFramebuffer;else if(Array.isArray(i0))h=i0[o];else h=i0;z.copy(P.viewport),S.copy(P.scissor),x=P.scissorTest}else z.copy(N0).multiplyScalar(a).floor(),S.copy(H0).multiplyScalar(a).floor(),x=W0;if(o!==0)h=Q9;if(Q0.bindFramebuffer(w.FRAMEBUFFER,h)&&n)Q0.drawBuffers(P,h);if(Q0.viewport(z),Q0.scissor(S),Q0.setScissorTest(x),E0){let w0=L0.get(P.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+m,w0.__webglTexture,o)}else if(I0){let w0=L0.get(P.texture),d0=m;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w0.__webglTexture,o,d0)}else if(P!==null&&o!==0){let w0=L0.get(P.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,w0.__webglTexture,o)}T=-1},this.readRenderTargetPixels=function(P,m,o,n,h,E0,I0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let f0=L0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&I0!==void 0)f0=f0[I0];if(f0){Q0.bindFramebuffer(w.FRAMEBUFFER,f0);try{let w0=P.texture,d0=w0.format,i0=w0.type;if(!y0.textureFormatReadable(d0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!y0.textureTypeReadable(i0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(m>=0&&m<=P.width-n&&(o>=0&&o<=P.height-h))w.readPixels(m,o,n,h,K8.convert(d0),K8.convert(i0),E0)}finally{let w0=I!==null?L0.get(I).__webglFramebuffer:null;Q0.bindFramebuffer(w.FRAMEBUFFER,w0)}}},this.readRenderTargetPixelsAsync=async function(P,m,o,n,h,E0,I0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let f0=L0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&I0!==void 0)f0=f0[I0];if(f0){let w0=P.texture,d0=w0.format,i0=w0.type;if(!y0.textureFormatReadable(d0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!y0.textureTypeReadable(i0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(m>=0&&m<=P.width-n&&(o>=0&&o<=P.height-h)){Q0.bindFramebuffer(w.FRAMEBUFFER,f0);let n0=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,n0),w.bufferData(w.PIXEL_PACK_BUFFER,E0.byteLength,w.STREAM_READ),w.readPixels(m,o,n,h,K8.convert(d0),K8.convert(i0),0);let N8=I!==null?L0.get(I).__webglFramebuffer:null;Q0.bindFramebuffer(w.FRAMEBUFFER,N8);let U8=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await F1(w,U8,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,n0),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,E0),w.deleteBuffer(n0),w.deleteSync(U8),E0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,m=null,o=0){if(P.isTexture!==!0)VJ("WebGLRenderer: copyFramebufferToTexture function signature has changed."),m=arguments[0]||null,P=arguments[1];let n=Math.pow(2,-o),h=Math.floor(P.image.width*n),E0=Math.floor(P.image.height*n),I0=m!==null?m.x:0,f0=m!==null?m.y:0;h0.setTexture2D(P,0),w.copyTexSubImage2D(w.TEXTURE_2D,o,0,0,I0,f0,h,E0),Q0.unbindTexture()};let c8=w.createFramebuffer(),G9=w.createFramebuffer();if(this.copyTextureToTexture=function(P,m,o=null,n=null,h=0,E0=null){if(P.isTexture!==!0)VJ("WebGLRenderer: copyTextureToTexture function signature has changed."),n=arguments[0]||null,P=arguments[1],m=arguments[2],E0=arguments[3]||0,o=null;if(E0===null)if(h!==0)VJ("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),E0=h,h=0;else E0=0;let I0,f0,w0,d0,i0,n0,N8,U8,A8,$8=P.isCompressedTexture?P.mipmaps[E0]:P.image;if(o!==null)I0=o.max.x-o.min.x,f0=o.max.y-o.min.y,w0=o.isBox3?o.max.z-o.min.z:1,d0=o.min.x,i0=o.min.y,n0=o.isBox3?o.min.z:0;else{let p8=Math.pow(2,-h);if(I0=Math.floor($8.width*p8),f0=Math.floor($8.height*p8),P.isDataArrayTexture)w0=$8.depth;else if(P.isData3DTexture)w0=Math.floor($8.depth*p8);else w0=1;d0=0,i0=0,n0=0}if(n!==null)N8=n.x,U8=n.y,A8=n.z;else N8=0,U8=0,A8=0;let k0=K8.convert(m.format),p0=K8.convert(m.type),R8;if(m.isData3DTexture)h0.setTexture3D(m,0),R8=w.TEXTURE_3D;else if(m.isDataArrayTexture||m.isCompressedArrayTexture)h0.setTexture2DArray(m,0),R8=w.TEXTURE_2D_ARRAY;else h0.setTexture2D(m,0),R8=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,m.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,m.unpackAlignment);let X8=w.getParameter(w.UNPACK_ROW_LENGTH),n8=w.getParameter(w.UNPACK_IMAGE_HEIGHT),P9=w.getParameter(w.UNPACK_SKIP_PIXELS),$9=w.getParameter(w.UNPACK_SKIP_ROWS),u9=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,$8.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,$8.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,d0),w.pixelStorei(w.UNPACK_SKIP_ROWS,i0),w.pixelStorei(w.UNPACK_SKIP_IMAGES,n0);let z8=P.isDataArrayTexture||P.isData3DTexture,j8=m.isDataArrayTexture||m.isData3DTexture;if(P.isDepthTexture){let p8=L0.get(P),j0=L0.get(m),o0=L0.get(p8.__renderTarget),_8=L0.get(j0.__renderTarget);Q0.bindFramebuffer(w.READ_FRAMEBUFFER,o0.__webglFramebuffer),Q0.bindFramebuffer(w.DRAW_FRAMEBUFFER,_8.__webglFramebuffer);for(let H8=0;H8<w0;H8++){if(z8)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,L0.get(P).__webglTexture,h,n0+H8),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,L0.get(m).__webglTexture,E0,A8+H8);w.blitFramebuffer(d0,i0,I0,f0,N8,U8,I0,f0,w.DEPTH_BUFFER_BIT,w.NEAREST)}Q0.bindFramebuffer(w.READ_FRAMEBUFFER,null),Q0.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(h!==0||P.isRenderTargetTexture||L0.has(P)){let p8=L0.get(P),j0=L0.get(m);Q0.bindFramebuffer(w.READ_FRAMEBUFFER,c8),Q0.bindFramebuffer(w.DRAW_FRAMEBUFFER,G9);for(let o0=0;o0<w0;o0++){if(z8)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,p8.__webglTexture,h,n0+o0);else w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,p8.__webglTexture,h);if(j8)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,j0.__webglTexture,E0,A8+o0);else w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,j0.__webglTexture,E0);if(h!==0)w.blitFramebuffer(d0,i0,I0,f0,N8,U8,I0,f0,w.COLOR_BUFFER_BIT,w.NEAREST);else if(j8)w.copyTexSubImage3D(R8,E0,N8,U8,A8+o0,d0,i0,I0,f0);else w.copyTexSubImage2D(R8,E0,N8,U8,d0,i0,I0,f0)}Q0.bindFramebuffer(w.READ_FRAMEBUFFER,null),Q0.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(j8)if(P.isDataTexture||P.isData3DTexture)w.texSubImage3D(R8,E0,N8,U8,A8,I0,f0,w0,k0,p0,$8.data);else if(m.isCompressedArrayTexture)w.compressedTexSubImage3D(R8,E0,N8,U8,A8,I0,f0,w0,k0,$8.data);else w.texSubImage3D(R8,E0,N8,U8,A8,I0,f0,w0,k0,p0,$8);else if(P.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,E0,N8,U8,I0,f0,k0,p0,$8.data);else if(P.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,E0,N8,U8,$8.width,$8.height,k0,$8.data);else w.texSubImage2D(w.TEXTURE_2D,E0,N8,U8,I0,f0,k0,p0,$8);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,X8),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,n8),w.pixelStorei(w.UNPACK_SKIP_PIXELS,P9),w.pixelStorei(w.UNPACK_SKIP_ROWS,$9),w.pixelStorei(w.UNPACK_SKIP_IMAGES,u9),E0===0&&m.generateMipmaps)w.generateMipmap(R8);Q0.unbindTexture()},this.copyTextureToTexture3D=function(P,m,o=null,n=null,h=0){if(P.isTexture!==!0)VJ("WebGLRenderer: copyTextureToTexture3D function signature has changed."),o=arguments[0]||null,n=arguments[1]||null,P=arguments[2],m=arguments[3],h=arguments[4]||0;return VJ('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,m,o,n,h)},this.initRenderTarget=function(P){if(L0.get(P).__webglFramebuffer===void 0)h0.setupRenderTarget(P)},this.initTexture=function(P){if(P.isCubeTexture)h0.setTextureCube(P,0);else if(P.isData3DTexture)h0.setTexture3D(P,0);else if(P.isDataArrayTexture||P.isCompressedArrayTexture)h0.setTexture2DArray(P,0);else h0.setTexture2D(P,0);Q0.unbindTexture()},this.resetState=function(){C=0,L=0,I=null,Q0.reset(),t0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return X1}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=V8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=V8._getUnpackColorSpace()}}var Y5={type:"change"},_Z={type:"start"},W5={type:"end"},F$=new p7,N5=new $6,eE=Math.cos(70*T8.DEG2RAD),q9=new A,f9=2*Math.PI,w8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kZ=0.000001;class IZ extends q${constructor(J,Q=null){super(J,Q);if(this.state=w8.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:a6.ROTATE,MIDDLE:a6.DOLLY,RIGHT:a6.PAN},this.touches={ONE:r6.ROTATE,TWO:r6.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new p9,this._lastTargetPosition=new A,this._quat=new p9().setFromUnitVectors(J.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new s7,this._sphericalDelta=new s7,this._scale=1,this._panOffset=new A,this._rotateStart=new R0,this._rotateEnd=new R0,this._rotateDelta=new R0,this._panStart=new R0,this._panEnd=new R0,this._panDelta=new R0,this._dollyStart=new R0,this._dollyEnd=new R0,this._dollyDelta=new R0,this._dollyDirection=new A,this._mouse=new R0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=QF.bind(this),this._onPointerDown=JF.bind(this),this._onPointerUp=$F.bind(this),this._onContextMenu=WF.bind(this),this._onMouseWheel=UF.bind(this),this._onKeyDown=qF.bind(this),this._onTouchStart=YF.bind(this),this._onTouchMove=NF.bind(this),this._onMouseDown=KF.bind(this),this._onMouseMove=ZF.bind(this),this._interceptControlDown=XF.bind(this),this._interceptControlUp=EF.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Y5),this.update(),this.state=w8.NONE}update(J=null){let Q=this.object.position;if(q9.copy(Q).sub(this.target),q9.applyQuaternion(this._quat),this._spherical.setFromVector3(q9),this.autoRotate&&this.state===w8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,K=this.maxAzimuthAngle;if(isFinite($)&&isFinite(K)){if($<-Math.PI)$+=f9;else if($>Math.PI)$-=f9;if(K<-Math.PI)K+=f9;else if(K>Math.PI)K-=f9;if($<=K)this._spherical.theta=Math.max($,Math.min(K,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+K)/2?Math.max($,this._spherical.theta):Math.min(K,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let Z=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let U=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),Z=U!=this._spherical.radius}if(q9.setFromSpherical(this._spherical),q9.applyQuaternion(this._quatInverse),Q.copy(this.target).add(q9),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let U=null;if(this.object.isPerspectiveCamera){let q=q9.length();U=this._clampDistance(q*this._scale);let Y=q-U;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),Z=!!Y}else if(this.object.isOrthographicCamera){let q=new A(this._mouse.x,this._mouse.y,0);q.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),Z=Y!==this.object.zoom;let W=new A(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(q),this.object.updateMatrixWorld(),U=q9.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(U!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(U).add(this.object.position);else if(F$.origin.copy(this.object.position),F$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(F$.direction))<eE)this.object.lookAt(this.target);else N5.setFromNormalAndCoplanarPoint(this.object.up,this.target),F$.intersectPlane(N5,this.target)}else if(this.object.isOrthographicCamera){let U=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),U!==this.object.zoom)this.object.updateProjectionMatrix(),Z=!0}if(this._scale=1,this._performCursorZoom=!1,Z||this._lastPosition.distanceToSquared(this.object.position)>kZ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kZ||this._lastTargetPosition.distanceToSquared(this.target)>kZ)return this.dispatchEvent(Y5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return f9/60*this.autoRotateSpeed*J;else return f9/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){q9.setFromMatrixColumn(Q,0),q9.multiplyScalar(-J),this._panOffset.add(q9)}_panUp(J,Q){if(this.screenSpacePanning===!0)q9.setFromMatrixColumn(Q,1);else q9.setFromMatrixColumn(Q,0),q9.crossVectors(this.object.up,q9);q9.multiplyScalar(J),this._panOffset.add(q9)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let K=this.object.position;q9.copy(K).sub(this.target);let Z=q9.length();Z*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*Z/$.clientHeight,this.object.matrix),this._panUp(2*Q*Z/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),K=J-$.left,Z=Q-$.top,U=$.width,q=$.height;this._mouse.x=K/U*2-1,this._mouse.y=-(Z/q)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(f9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(f9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(f9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-f9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(f9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-f9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._rotateStart.set($,K)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panStart.set($,K)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,Z=Math.sqrt($*$+K*K);this._dollyStart.set(0,Z)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),K=0.5*(J.pageX+$.x),Z=0.5*(J.pageY+$.y);this._rotateEnd.set(K,Z)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(f9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(f9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panEnd.set($,K)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,Z=Math.sqrt($*$+K*K);this._dollyEnd.set(0,Z),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let U=(J.pageX+Q.x)*0.5,q=(J.pageY+Q.y)*0.5;this._updateZoomParameters(U,q)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new R0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function JF(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function QF(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function $F(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(W5),this.state=w8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function KF(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case a6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=w8.DOLLY;break;case a6.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=w8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=w8.ROTATE}break;case a6.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=w8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=w8.PAN}break;default:this.state=w8.NONE}if(this.state!==w8.NONE)this.dispatchEvent(_Z)}function ZF(J){switch(this.state){case w8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case w8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case w8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function UF(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==w8.NONE)return;J.preventDefault(),this.dispatchEvent(_Z),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(W5)}function qF(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function YF(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case r6.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=w8.TOUCH_ROTATE;break;case r6.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=w8.TOUCH_PAN;break;default:this.state=w8.NONE}break;case 2:switch(this.touches.TWO){case r6.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=w8.TOUCH_DOLLY_PAN;break;case r6.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=w8.TOUCH_DOLLY_ROTATE;break;default:this.state=w8.NONE}break;default:this.state=w8.NONE}if(this.state!==w8.NONE)this.dispatchEvent(_Z)}function NF(J){switch(this._trackPointer(J),this.state){case w8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case w8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case w8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case w8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=w8.NONE}}function WF(J){if(this.enabled===!1)return;J.preventDefault()}function XF(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function EF(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class LZ extends kJ{constructor(){super();let J=new r;J.deleteAttribute("uv");let Q=new u0({side:w9}),$=new u0,K=new g6(16777215,900,28,2);K.position.set(0.418,16.199,0.3),this.add(K);let Z=new y(J,Q);Z.position.set(-0.757,13.219,0.717),Z.scale.set(31.713,28.305,28.591),this.add(Z);let U=new y(J,$);U.position.set(-10.906,2.009,1.846),U.rotation.set(0,-0.195,0),U.scale.set(2.328,7.905,4.651),this.add(U);let q=new y(J,$);q.position.set(-5.607,-0.754,-0.758),q.rotation.set(0,0.994,0),q.scale.set(1.97,1.534,3.955),this.add(q);let Y=new y(J,$);Y.position.set(6.167,0.857,7.803),Y.rotation.set(0,0.561,0),Y.scale.set(3.927,6.285,3.687),this.add(Y);let W=new y(J,$);W.position.set(-2.017,0.018,6.124),W.rotation.set(0,0.333,0),W.scale.set(2.002,4.566,2.064),this.add(W);let N=new y(J,$);N.position.set(2.291,-0.756,-2.621),N.rotation.set(0,-0.286,0),N.scale.set(1.546,1.552,1.496),this.add(N);let X=new y(J,$);X.position.set(-2.193,-0.369,-5.547),X.rotation.set(0,0.516,0),X.scale.set(3.875,3.487,2.986),this.add(X);let F=new y(J,W7(50));F.position.set(-16.116,14.37,8.208),F.scale.set(0.1,2.428,2.739),this.add(F);let E=new y(J,W7(50));E.position.set(-16.109,18.021,-8.207),E.scale.set(0.1,2.425,2.751),this.add(E);let O=new y(J,W7(17));O.position.set(14.904,12.198,-1.832),O.scale.set(0.15,4.265,6.331),this.add(O);let V=new y(J,W7(43));V.position.set(-0.462,8.89,14.52),V.scale.set(4.38,5.441,0.088),this.add(V);let D=new y(J,W7(20));D.position.set(3.235,11.486,-12.541),D.scale.set(2.5,2,0.1),this.add(D);let H=new y(J,W7(100));H.position.set(0,20,0),H.scale.set(1,0.1,1),this.add(H)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function W7(J){let Q=new JJ;return Q.color.setScalar(J),Q}class BZ extends K${constructor(J){super(J);this.type=O6}parse(J){let U=function(I,T){switch(I){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(T||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(T||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(T||""))}},X=function(I,T,M){T=!T?1024:T;let S=I.pos,x=-1,f=0,u="",g=String.fromCharCode.apply(null,new Uint16Array(I.subarray(S,S+128)));while(0>(x=g.indexOf(`
`))&&f<T&&S<I.byteLength)u+=g,f+=g.length,S+=128,g+=String.fromCharCode.apply(null,new Uint16Array(I.subarray(S,S+128)));if(-1<x){if(M!==!1)I.pos+=f+x+1;return u+g.slice(0,x)}return!1},F=function(I){let T=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,z=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,S=/^\s*FORMAT=(\S+)\s*$/,x=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,f={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},u,g;if(I.pos>=I.byteLength||!(u=X(I)))U(1,"no header found");if(!(g=u.match(T)))U(3,"bad initial token");f.valid|=1,f.programtype=g[1],f.string+=u+`
`;while(!0){if(u=X(I),u===!1)break;if(f.string+=u+`
`,u.charAt(0)==="#"){f.comments+=u+`
`;continue}if(g=u.match(M))f.gamma=parseFloat(g[1]);if(g=u.match(z))f.exposure=parseFloat(g[1]);if(g=u.match(S))f.valid|=2,f.format=g[1];if(g=u.match(x))f.valid|=4,f.height=parseInt(g[1],10),f.width=parseInt(g[2],10);if(f.valid&2&&f.valid&4)break}if(!(f.valid&2))U(3,"missing format specifier");if(!(f.valid&4))U(3,"missing image size specifier");return f},E=function(I,T,M){let z=T;if(z<8||z>32767||(I[0]!==2||I[1]!==2||I[2]&128))return new Uint8Array(I);if(z!==(I[2]<<8|I[3]))U(3,"wrong scanline width");let S=new Uint8Array(4*T*M);if(!S.length)U(4,"unable to allocate buffer space");let x=0,f=0,u=4*z,g=new Uint8Array(4),c=new Uint8Array(u),a=M;while(a>0&&f<I.byteLength){if(f+4>I.byteLength)U(1);if(g[0]=I[f++],g[1]=I[f++],g[2]=I[f++],g[3]=I[f++],g[0]!=2||g[1]!=2||(g[2]<<8|g[3])!=z)U(3,"bad rgbe scanline format");let l=0,$0;while(l<u&&f<I.byteLength){$0=I[f++];let H0=$0>128;if(H0)$0-=128;if($0===0||l+$0>u)U(3,"bad scanline data");if(H0){let W0=I[f++];for(let i=0;i<$0;i++)c[l++]=W0}else c.set(I.subarray(f,f+$0),l),l+=$0,f+=$0}let N0=z;for(let H0=0;H0<N0;H0++){let W0=0;S[x]=c[H0+W0],W0+=z,S[x+1]=c[H0+W0],W0+=z,S[x+2]=c[H0+W0],W0+=z,S[x+3]=c[H0+W0],x+=4}a--}return S},O=function(I,T,M,z){let S=I[T+3],x=Math.pow(2,S-128)/255;M[z+0]=I[T+0]*x,M[z+1]=I[T+1]*x,M[z+2]=I[T+2]*x,M[z+3]=1},V=function(I,T,M,z){let S=I[T+3],x=Math.pow(2,S-128)/255;M[z+0]=eJ.toHalfFloat(Math.min(I[T+0]*x,65504)),M[z+1]=eJ.toHalfFloat(Math.min(I[T+1]*x,65504)),M[z+2]=eJ.toHalfFloat(Math.min(I[T+2]*x,65504)),M[z+3]=eJ.toHalfFloat(1)},D=new Uint8Array(J);D.pos=0;let H=F(D),G=H.width,_=H.height,R=E(D.subarray(D.pos),G,_),k,C,L;switch(this.type){case s9:L=R.length/4;let I=new Float32Array(L*4);for(let M=0;M<L;M++)O(R,M*4,I,M*4);k=I,C=s9;break;case O6:L=R.length/4;let T=new Uint16Array(L*4);for(let M=0;M<L;M++)V(R,M*4,T,M*4);k=T,C=O6;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:G,height:_,data:k,header:H.string,gamma:H.gamma,exposure:H.exposure,type:C}}setDataType(J){return this.type=J,this}load(J,Q,$,K){function Z(U,q){switch(U.type){case s9:case O6:U.colorSpace=GJ,U.minFilter=F6,U.magFilter=F6,U.generateMipmaps=!1,U.flipY=!0;break}if(Q)Q(U,q)}return super.load(J,Z,$,K)}}var X5=new A,FF=new p9,E5=new A;class CZ extends l8{constructor(J=document.createElement("div")){super();this.isCSS3DObject=!0,this.element=J,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(Q){if(Q.element instanceof Q.element.ownerDocument.defaultView.Element&&Q.element.parentNode!==null)Q.element.remove()})})}copy(J,Q){return super.copy(J,Q),this.element=J.element.cloneNode(!0),this}}var M6=new I8,OF=new I8;class PZ{constructor(J={}){let Q=this,$,K,Z,U,q={camera:{style:""},objects:new WeakMap},Y=J.element!==void 0?J.element:document.createElement("div");Y.style.overflow="hidden",this.domElement=Y;let W=document.createElement("div");W.style.transformOrigin="0 0",W.style.pointerEvents="none",Y.appendChild(W);let N=document.createElement("div");N.style.transformStyle="preserve-3d",W.appendChild(N),this.getSize=function(){return{width:$,height:K}},this.render=function(D,H){let G=H.projectionMatrix.elements[5]*U;if(H.view&&H.view.enabled)W.style.transform=`translate( ${-H.view.offsetX*($/H.view.width)}px, ${-H.view.offsetY*(K/H.view.height)}px )`,W.style.transform+=`scale( ${H.view.fullWidth/H.view.width}, ${H.view.fullHeight/H.view.height} )`;else W.style.transform="";if(D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(H.parent===null&&H.matrixWorldAutoUpdate===!0)H.updateMatrixWorld();let _,R;if(H.isOrthographicCamera)_=-(H.right+H.left)/2,R=(H.top+H.bottom)/2;let k=H.view&&H.view.enabled?H.view.height/H.view.fullHeight:1,C=H.isOrthographicCamera?`scale( ${k} )scale(`+G+")translate("+X(_)+"px,"+X(R)+"px)"+F(H.matrixWorldInverse):`scale( ${k} )translateZ(`+G+"px)"+F(H.matrixWorldInverse),I=(H.isPerspectiveCamera?"perspective("+G+"px) ":"")+C+"translate("+Z+"px,"+U+"px)";if(q.camera.style!==I)N.style.transform=I,q.camera.style=I;V(D,D,H,C)},this.setSize=function(D,H){$=D,K=H,Z=$/2,U=K/2,Y.style.width=D+"px",Y.style.height=H+"px",W.style.width=D+"px",W.style.height=H+"px",N.style.width=D+"px",N.style.height=H+"px"};function X(D){return Math.abs(D)<0.0000000001?0:D}function F(D){let H=D.elements;return"matrix3d("+X(H[0])+","+X(-H[1])+","+X(H[2])+","+X(H[3])+","+X(H[4])+","+X(-H[5])+","+X(H[6])+","+X(H[7])+","+X(H[8])+","+X(-H[9])+","+X(H[10])+","+X(H[11])+","+X(H[12])+","+X(-H[13])+","+X(H[14])+","+X(H[15])+")"}function E(D){let H=D.elements;return"translate(-50%,-50%)"+("matrix3d("+X(H[0])+","+X(H[1])+","+X(H[2])+","+X(H[3])+","+X(-H[4])+","+X(-H[5])+","+X(-H[6])+","+X(-H[7])+","+X(H[8])+","+X(H[9])+","+X(H[10])+","+X(H[11])+","+X(H[12])+","+X(H[13])+","+X(H[14])+","+X(H[15])+")")}function O(D){if(D.isCSS3DObject)D.element.style.display="none";for(let H=0,G=D.children.length;H<G;H++)O(D.children[H])}function V(D,H,G,_){if(D.visible===!1){O(D);return}if(D.isCSS3DObject){let R=D.layers.test(G.layers)===!0,k=D.element;if(k.style.display=R===!0?"":"none",R===!0){D.onBeforeRender(Q,H,G);let C;if(D.isCSS3DSprite){if(M6.copy(G.matrixWorldInverse),M6.transpose(),D.rotation2D!==0)M6.multiply(OF.makeRotationZ(D.rotation2D));D.matrixWorld.decompose(X5,FF,E5),M6.setPosition(X5),M6.scale(E5),M6.elements[3]=0,M6.elements[7]=0,M6.elements[11]=0,M6.elements[15]=1,C=E(M6)}else C=E(D.matrixWorld);let L=q.objects.get(D);if(L===void 0||L.style!==C){k.style.transform=C;let I={style:C};q.objects.set(D,I)}if(k.parentNode!==N)N.appendChild(k);D.onAfterRender(Q,H,G)}}for(let R=0,k=D.children.length;R<k;R++)V(D.children[R],H,G,_)}}}function O$(J,Q,$=!0){let{halfL:K,halfW:Z,wallThick:U=0.2,audHeight:q,bsHeight:Y=q,prosceniumX:W=-1/0,centerY:N=q*0.5}=Q,X=J.x<W?Y:q,F=J.x>=-K-0.04&&J.x<=K+0.04,E=J.z>=-Z-0.04&&J.z<=Z+0.04,O=J.y>=-0.25&&J.y<=X+0.04,V=F&&E&&O,D=J.x,H=J.y-N,G=J.z,_=Math.hypot(D,G),R=Math.max(0.001,_),k=D/R,C=G/R;if(!$)return{inside:V,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,nx:V?0:k,nz:V?0:C,enabled:!1};if(V)return{inside:!0,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,nx:0,nz:0,enabled:!0};let L=Math.atan2(H,R),I=0.375,T=0.46,M=1.18,z=J.x>=-K-U&&J.x<=K+U&&J.z>=-Z-U&&J.z<=Z+U&&J.y>X,S=z||J.y>Y+0.35&&L>T;if(z||L>M)return{inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!1,nx:k,nz:C,enabled:!0};let x=J.x>K+0.04&&k>I,f=J.x<-K-0.04&&k<-I,u=J.z>Z+0.04&&C>I,g=J.z<-Z-0.04&&C<-I;if(!x&&!f&&!u&&!g){if(J.z>Z+0.04)u=!0;else if(J.z<-Z-0.04)g=!0;else if(J.x>K+0.04)x=!0;else if(J.x<-K-0.04)f=!0}return{inside:!1,posX:!x,negX:!f,posZ:!u,negZ:!g,roof:!S,nx:k,nz:C,enabled:!0}}function O5(J,Q=!1){let $=J[0].index!==null,K=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),U={},q={},Y=J[0].morphTargetsRelative,W=new t8,N=0;for(let X=0;X<J.length;++X){let F=J[X],E=0;if($!==(F.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let O in F.attributes){if(!K.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+'. All geometries must have compatible attributes; make sure "'+O+'" attribute exists among all geometries, or in none of them.'),null;if(U[O]===void 0)U[O]=[];U[O].push(F.attributes[O]),E++}if(E!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". Make sure all geometries have the same number of attributes."),null;if(Y!==F.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let O in F.morphAttributes){if(!Z.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+".  .morphAttributes must be consistent throughout all geometries."),null;if(q[O]===void 0)q[O]=[];q[O].push(F.morphAttributes[O])}if(Q){let O;if($)O=F.index.count;else if(F.attributes.position!==void 0)O=F.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+X+". The geometry must have either an index or a position attribute"),null;W.addGroup(N,O,X),N+=O}}if($){let X=0,F=[];for(let E=0;E<J.length;++E){let O=J[E].index;for(let V=0;V<O.count;++V)F.push(O.getX(V)+X);X+=J[E].attributes.position.count}W.setIndex(F)}for(let X in U){let F=F5(U[X]);if(!F)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+X+" attribute."),null;W.setAttribute(X,F)}for(let X in q){let F=q[X][0].length;if(F===0)break;W.morphAttributes=W.morphAttributes||{},W.morphAttributes[X]=[];for(let E=0;E<F;++E){let O=[];for(let D=0;D<q[X].length;++D)O.push(q[X][D][E]);let V=F5(O);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+X+" morphAttribute."),null;W.morphAttributes[X].push(V)}}return W}function F5(J){let Q,$,K,Z=-1,U=0;for(let N=0;N<J.length;++N){let X=J[N];if(Q===void 0)Q=X.array.constructor;if(Q!==X.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=X.itemSize;if($!==X.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(K===void 0)K=X.normalized;if(K!==X.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(Z===-1)Z=X.gpuType;if(Z!==X.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;U+=X.count*$}let q=new Q(U),Y=new j9(q,$,K),W=0;for(let N=0;N<J.length;++N){let X=J[N];if(X.isInterleavedBufferAttribute){let F=W/$;for(let E=0,O=X.count;E<O;E++)for(let V=0;V<$;V++){let D=X.getComponent(E,V);Y.setComponent(E+F,V,D)}}else q.set(X.array,W);W+=X.count*$}if(Z!==void 0)Y.gpuType=Z;return Y}function x9(J,Q=[]){J.updateMatrixWorld(!0);let $=J.matrixWorld.clone().invert(),K=new Set;for(let X of Q){if(!X)continue;X.traverse((F)=>K.add(F))}let Z=new Map;J.traverse((X)=>{if(!X.isMesh||K.has(X))return;if(Array.isArray(X.material))return;if(X.matrixWorld.determinant()<0)return;let F=`${X.material.uuid}|${X.castShadow?1:0}|${X.receiveShadow?1:0}`,E=Z.get(F);if(!E)E={material:X.material,castShadow:X.castShadow,receiveShadow:X.receiveShadow,meshes:[]},Z.set(F,E);E.meshes.push(X)});let U=new m0;U.name="MergedStaticGeometry",J.add(U);let q=new Set,Y=new I8;for(let X of Z.values()){if(X.meshes.length<2)continue;let F=[],E=!0;for(let D of X.meshes){if(!D.geometry||!D.geometry.attributes?.position){E=!1;break}let H=D.geometry.index?D.geometry.toNonIndexed():D.geometry.clone();if(!H.attributes.normal)H.computeVertexNormals();if(!H.attributes.uv)H.setAttribute("uv",new O8(new Float32Array(H.attributes.position.count*2),2));for(let G of Object.keys(H.attributes))if(G!=="position"&&G!=="normal"&&G!=="uv")H.deleteAttribute(G);H.morphAttributes={},Y.multiplyMatrices($,D.matrixWorld),H.applyMatrix4(Y),F.push(H)}if(!E||F.length<2){for(let D of F)D.dispose();continue}let O=O5(F,!1);for(let D of F)D.dispose();if(!O)continue;let V=new y(O,X.material);V.castShadow=X.castShadow,V.receiveShadow=X.receiveShadow,U.add(V);for(let D of X.meshes)D.parent?.remove(D),q.add(D.geometry)}let W=new Set;J.traverse((X)=>{if(X.isMesh&&X.geometry)W.add(X.geometry)});for(let X of q)if(!W.has(X))X.dispose();function N(X){if(!X.children||X.children.length===0)return;for(let F=X.children.length-1;F>=0;F--){let E=X.children[F];if(N(E),E.isGroup&&E!==U&&!K.has(E)&&E.children.length===0)X.remove(E)}}N(J),J.updateMatrixWorld(!0),J.traverse((X)=>{if(X.isMesh||X.isGroup)X.matrixAutoUpdate=!1})}var HF=["map","bumpMap","roughnessMap","normalMap","emissiveMap","alphaMap"];function H$(J){if(!J)return;let Q=new Set,$=new Set,K=new Set;J.traverse((Z)=>{if(Z.geometry)Q.add(Z.geometry);if(Z.material){let U=Array.isArray(Z.material)?Z.material:[Z.material];for(let q of U){if(!q)continue;$.add(q);for(let Y of HF)if(q[Y]&&typeof q[Y].dispose==="function")K.add(q[Y])}}if(Z.isLight&&Z.shadow&&Z.shadow.map)Z.shadow.map.dispose(),Z.shadow.map=null}),J.parent?.remove(J);for(let Z of K)Z.dispose();for(let Z of $)Z.dispose();for(let Z of Q)Z.dispose()}function q6(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function g8(J,Q=1,$=1,K=!0){let Z=new d7(J);if(Z.wrapS=f7,Z.wrapT=f7,Z.repeat.set(Q,$),Z.anisotropy=8,K)Z.colorSpace=G6;return Z.needsUpdate=!0,Z}function H5(){let $=document.createElement("canvas");$.width=1024,$.height=512;let K=$.getContext("2d"),Z=document.createElement("canvas");Z.width=1024,Z.height=512;let U=Z.getContext("2d"),q=q6(4021),Y=K.createLinearGradient(0,0,1024,512);Y.addColorStop(0,"#9c5227"),Y.addColorStop(0.28,"#be6b35"),Y.addColorStop(0.55,"#8e451e"),Y.addColorStop(0.82,"#c57239"),Y.addColorStop(1,"#984d23"),K.fillStyle=Y,K.fillRect(0,0,1024,512),U.fillStyle="#4c4c4c",U.fillRect(0,0,1024,512);for(let W=0;W<4;W++){let N=W*512/4,X=128,F=(q()-0.5)*26;K.fillStyle=F>0?`rgba(255,180,105,${F/255})`:`rgba(38,14,4,${-F/255})`,K.fillRect(0,N,1024,128)}for(let W=0;W<512;W+=2){let N=0.005+q()*0.004,X=2+q()*6,F=q()*Math.PI*2,E=q()>0.42,O=0.05+q()*0.16;K.strokeStyle=E?`rgba(42, 16, 6, ${O})`:`rgba(240, 158, 86, ${O*0.85})`,K.lineWidth=1+q()*2.2,K.beginPath();for(let V=0;V<=1024;V+=24){let D=W+Math.sin(V*N+F)*X;if(V===0)K.moveTo(V,D);else K.lineTo(V,D)}K.stroke(),U.strokeStyle=E?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",U.lineWidth=1.5,U.beginPath();for(let V=0;V<=1024;V+=32){let D=W+Math.sin(V*N+F)*X;if(V===0)U.moveTo(V,D);else U.lineTo(V,D)}U.stroke()}for(let W=0;W<7;W++){let N=80+q()*864,X=40+q()*432,F=18+q()*34,E=7+q()*13,O=K.createRadialGradient(N,X,1,N,X,F);O.addColorStop(0,"rgba(34, 12, 4, 0.72)"),O.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),O.addColorStop(1,"rgba(66, 26, 9, 0)"),K.save(),K.translate(N,X),K.scale(1,E/F),K.fillStyle=O,K.beginPath(),K.arc(0,0,F,0,Math.PI*2),K.fill(),K.restore()}return{map:g8($,1,1,!0),roughnessMap:g8(Z,1,1,!1)}}function G$(){let $=document.createElement("canvas");$.width=512,$.height=512;let K=$.getContext("2d"),Z=q6(8842),U=K.createLinearGradient(0,0,512,512);U.addColorStop(0,"#c8b6a2"),U.addColorStop(0.5,"#d5c4b0"),U.addColorStop(1,"#bda893"),K.fillStyle=U,K.fillRect(0,0,512,512);for(let W=0;W<240;W++){let N=Z()*512,X=0.04+Z()*0.1;K.strokeStyle=Z()>0.45?`rgba(115, 92, 70, ${X})`:`rgba(248, 238, 224, ${X})`,K.lineWidth=0.8+Z()*2.5,K.beginPath(),K.moveTo(0,N),K.bezierCurveTo(168.96,N+(Z()-0.5)*14,337.92,N+(Z()-0.5)*14,512,N+(Z()-0.5)*6),K.stroke()}let q=K.getImageData(0,0,512,512),Y=q.data;for(let W=0;W<2800;W++){let N=Math.floor(Z()*511),X=Math.floor(Z()*511),F=Z()>0.5,E=F?255:95,O=F?248:78,V=F?238:62,D=F?0.05:0.06,H=1-D;for(let G=0;G<2;G++)for(let _=0;_<2;_++){let R=((X+G)*512+(N+_))*4;Y[R]=Y[R]*H+E*D,Y[R+1]=Y[R+1]*H+O*D,Y[R+2]=Y[R+2]*H+V*D}}return K.putImageData(q,0,0),{map:g8($,2,2,!0)}}function G5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let Z=K.getContext("2d"),U=q6(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let X=0;X<60;X++){let F=U()*512,E=U()*512,O=36+U()*90,V=$.createRadialGradient(F,E,2,F,E,O),D=U()>0.45;V.addColorStop(0,D?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),V.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=V,$.beginPath(),$.arc(F,E,O,0,Math.PI*2),$.fill()}Z.fillStyle="#808080",Z.fillRect(0,0,512,512);let q=$.getImageData(0,0,512,512),Y=Z.getImageData(0,0,512,512),W=q.data,N=Y.data;for(let X=0;X<24000;X++){let F=Math.floor(U()*511),E=Math.floor(U()*511),O=U(),V=O>0.52,D=V?116:16,H=V?148:28,G=V?126:20,_=V?0.12:0.16,R=1-_,k=Math.floor(95+O*75);for(let C=0;C<2;C++)for(let L=0;L<2;L++){let I=((E+C)*512+(F+L))*4;W[I]=W[I]*R+D*_,W[I+1]=W[I+1]*R+H*_,W[I+2]=W[I+2]*R+G*_,N[I]=k,N[I+1]=k,N[I+2]=k}}return $.putImageData(q,0,0),Z.putImageData(Y,0,0),{map:g8(Q,4,3,!0),bumpMap:g8(K,6,4,!1)}}function D5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=q6(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let q=0;q<90;q++){let Y=K()*512,W=K()*512,N=45+K()*120,X=K(),F=X<0.42?"rgba(38, 46, 36, 0.19)":X<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let E of[-512,0,512])for(let O of[-512,0,512]){let V=Y+E,D=W+O;if(V+N<0||V-N>512||D+N<0||D-N>512)continue;let H=$.createRadialGradient(V,D,4,V,D,N);H.addColorStop(0,F),H.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=H,$.beginPath(),$.arc(V,D,N,0,Math.PI*2),$.fill()}}let Z=$.getImageData(0,0,512,512),U=Z.data;for(let q=0;q<14000;q++){let Y=Math.floor(K()*511),W=Math.floor(K()*511),N=K()>0.5,X=N?255:0,F=N?255:0,E=N?245:0,O=N?0.022:0.05,V=1-O;for(let D=0;D<2;D++)for(let H=0;H<2;H++){let G=((W+D)*512+(Y+H))*4;U[G]=U[G]*V+X*O,U[G+1]=U[G+1]*V+F*O,U[G+2]=U[G+2]*V+E*O}}return $.putImageData(Z,0,0),g8(Q,1,1,!0)}function V5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let K=8;for(let Z=0;Z<256;Z+=K){let U=Z/K%2===0?0:K/2;for(let q=0;q<256;q+=K)$.fillStyle="#070809",$.beginPath(),$.arc(q+U,Z,2.3,0,Math.PI*2),$.fill()}return g8(Q,3,2,!0)}function R5(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),K=q6(9921),Z=$.createRadialGradient(512,512,40,512,512,512);Z.addColorStop(0,"#222526"),Z.addColorStop(0.45,"#151718"),Z.addColorStop(0.85,"#0d0e10"),Z.addColorStop(1,"#090a0b"),$.fillStyle=Z,$.fillRect(0,0,1024,1024);for(let U=0;U<90;U++){let q=K()*1024,Y=K()*1024,W=40+K()*140,N=$.createRadialGradient(q,Y,2,q,Y,W);N.addColorStop(0,K()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),N.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=N,$.beginPath(),$.arc(q,Y,W,0,Math.PI*2),$.fill()}return g8(Q,1,1,!0)}function M5(){let $=document.createElement("canvas");$.width=512,$.height=256;let K=$.getContext("2d");K.fillStyle="#141618",K.fillRect(0,0,512,256),K.strokeStyle="rgba(255,255,255,0.03)",K.lineWidth=1;for(let Z=0;Z<512;Z+=8)K.beginPath(),K.moveTo(Z,0),K.lineTo(Z,256),K.stroke();for(let Z=0;Z<256;Z+=8)K.beginPath(),K.moveTo(0,Z),K.lineTo(512,Z),K.stroke();return K.fillStyle="rgba(210, 214, 218, 0.55)",K.font="bold 20px sans-serif",K.textAlign="center",K.fillText("STUDIO PRO",256,222),K.fillStyle="rgba(180, 184, 188, 0.35)",K.font="11px sans-serif",K.fillText("SOFTBOX 90×60",256,238),g8($,1,1,!0)}function z5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=128,Z=128;$.fillStyle="#111315",$.fillRect(0,0,256,256);let U=$.createRadialGradient(K,Z,104.96,K,Z,125.44);U.addColorStop(0,"#181a1d"),U.addColorStop(0.7,"#262a2e"),U.addColorStop(1,"#0c0d0e"),$.fillStyle=U,$.beginPath(),$.arc(K,Z,125.44,0,Math.PI*2),$.fill(),$.fillStyle="#121417",$.beginPath(),$.arc(K,Z,112.64,0,Math.PI*2),$.fill();let q=[{x:K,y:Z,tint:"rgba(255, 253, 247, 0.96)"}],Y=["rgba(255, 252, 244, 0.95)","rgba(248, 250, 255, 0.95)","rgba(255, 253, 247, 0.96)"];for(let W=0;W<6;W++){let N=W*Math.PI*2/6;q.push({x:K+Math.cos(N)*44,y:Z+Math.sin(N)*44,tint:Y[W%Y.length]})}for(let W=0;W<11;W++){let N=W*Math.PI*2/11+0.14;q.push({x:K+Math.cos(N)*84,y:Z+Math.sin(N)*84,tint:W%3===0?"rgba(255, 252, 244, 0.95)":"rgba(248, 250, 255, 0.95)"})}for(let W of q){$.fillStyle="#9aa0a6",$.beginPath(),$.arc(W.x,W.y,17,0,Math.PI*2),$.fill(),$.fillStyle="#242629",$.beginPath(),$.arc(W.x,W.y,15,0,Math.PI*2),$.fill();let N=$.createRadialGradient(W.x,W.y,1.5,W.x,W.y,14.5);N.addColorStop(0,"#ffffff"),N.addColorStop(0.32,W.tint),N.addColorStop(0.72,"rgba(148, 150, 154, 0.85)"),N.addColorStop(1,"#242629"),$.fillStyle=N,$.beginPath(),$.arc(W.x,W.y,14.2,0,Math.PI*2),$.fill(),$.strokeStyle="rgba(255, 255, 255, 0.52)",$.lineWidth=1,$.beginPath(),$.arc(W.x,W.y,8.5,0,Math.PI*2),$.stroke()}$.fillStyle="#4f5458";for(let W=0;W<4;W++){let N=Math.PI/4+W*Math.PI/2;$.beginPath(),$.arc(K+Math.cos(N)*104,Z+Math.sin(N)*104,3,0,Math.PI*2),$.fill()}return g8(Q,1,1,!0)}function k5(){let $=document.createElement("canvas");$.width=128,$.height=64;let K=$.getContext("2d");K.fillStyle="#f2f4f7",K.fillRect(0,0,128,64);let Z=28,U=32;K.fillStyle="#2563c9";for(let q=0;q<8;q++){let Y=q*Math.PI/4;K.save(),K.translate(Z+Math.cos(Y)*11,U+Math.sin(Y)*11),K.rotate(Y),K.fillRect(-3,-2.5,6,5),K.restore()}return K.beginPath(),K.arc(Z,U,10,0,Math.PI*2),K.fill(),K.fillStyle="#f2f4f7",K.beginPath(),K.arc(Z,U,5,0,Math.PI*2),K.fill(),K.fillStyle="#181a1d",K.font="bold 15px sans-serif",K.textBaseline="middle",K.fillText("Free",48,22),K.font="bold 18px sans-serif",K.fillText("COLOR",48,42),g8($,1,1,!0)}function _5(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),Z=K.createLinearGradient(0,0,0,576);Z.addColorStop(0,"#0a1526"),Z.addColorStop(0.55,"#132844"),Z.addColorStop(0.84,"#1f3b5c"),Z.addColorStop(1,"#2b323b"),K.fillStyle=Z,K.fillRect(0,0,1024,576);let U=K.createRadialGradient(512,357.12,24,512,357.12,471.04);U.addColorStop(0,"rgba(130, 178, 224, 0.34)"),U.addColorStop(0.55,"rgba(72, 122, 176, 0.16)"),U.addColorStop(1,"rgba(10, 21, 38, 0)"),K.fillStyle=U,K.fillRect(0,0,1024,576);let q=K.createRadialGradient(512,552.96,12,512,552.96,389.12);q.addColorStop(0,"rgba(232, 168, 108, 0.32)"),q.addColorStop(0.5,"rgba(200, 130, 76, 0.1)"),q.addColorStop(1,"rgba(200, 130, 76, 0)"),K.fillStyle=q,K.fillRect(0,0,1024,576),K.fillStyle="rgba(0, 0, 0, 0.14)";for(let F=0;F<576;F+=6)K.fillRect(0,F,1024,1.5);K.fillStyle="rgba(0, 0, 0, 0.08)";for(let F=0;F<1024;F+=6)K.fillRect(F,0,1,576);let Y=8,W=5;K.strokeStyle="rgba(6, 10, 16, 0.42)",K.lineWidth=2;for(let F=1;F<Y;F++){let E=Math.round(F*1024/Y);K.beginPath(),K.moveTo(E,0),K.lineTo(E,576),K.stroke()}for(let F=1;F<W;F++){let E=Math.round(F*576/W);K.beginPath(),K.moveTo(0,E),K.lineTo(1024,E),K.stroke()}let N=K.createRadialGradient(512,288,184.32,512,288,634.88);N.addColorStop(0,"rgba(0, 0, 0, 0)"),N.addColorStop(1,"rgba(4, 8, 14, 0.45)"),K.fillStyle=N,K.fillRect(0,0,1024,576);let X=g8($,1,1,!0);return X.wrapS=OJ,X.wrapT=OJ,X}function I5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let Z=K.getContext("2d"),U=q6(91427);$.fillStyle="#8b867e",$.fillRect(0,0,512,512),Z.fillStyle="#808080",Z.fillRect(0,0,512,512);for(let X=0;X<64;X++){let F=U()*512,E=U()*512,O=36+U()*96,V=U(),D=V<0.36?"rgba(156, 150, 141, 0.14)":V<0.72?"rgba(120, 115, 107, 0.14)":"rgba(163, 157, 147, 0.12)";for(let H of[-512,0,512])for(let G of[-512,0,512]){let _=F+H,R=E+G;if(_+O<0||_-O>512||R+O<0||R-O>512)continue;let k=$.createRadialGradient(_,R,4,_,R,O);k.addColorStop(0,D),k.addColorStop(1,"rgba(139, 134, 126, 0)"),$.fillStyle=k,$.beginPath(),$.arc(_,R,O,0,Math.PI*2),$.fill()}}let q=$.getImageData(0,0,512,512),Y=Z.getImageData(0,0,512,512),W=q.data,N=Y.data;for(let X=0;X<512;X++){let F=X%4===0?-5:X%2===0?3:0;for(let E=0;E<512;E++){let O=(X*512+E)*4,V=E%3===0?-4:2,H=(U()-0.5)*18+F+V;W[O]=Math.max(85,Math.min(182,W[O]+H)),W[O+1]=Math.max(82,Math.min(176,W[O+1]+H*0.98)),W[O+2]=Math.max(76,Math.min(168,W[O+2]+H*0.94));let G=Math.max(60,Math.min(200,Math.round(128+H*2.2)));N[O]=G,N[O+1]=G,N[O+2]=G}}return $.putImageData(q,0,0),Z.putImageData(Y,0,0),{map:g8(Q,5,4,!0),bumpMap:g8(K,8,6,!1)}}function L5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let Z=K.getContext("2d"),U=q6(73519);$.fillStyle="#67452a",$.fillRect(0,0,512,512),Z.fillStyle="#888888",Z.fillRect(0,0,512,512);let q=12,Y=512/q;for(let W=0;W<q;W++){let N=W*Y,X=(U()-0.5)*34,F=Math.max(82,Math.min(128,Math.round(103+X))),E=Math.max(52,Math.min(90,Math.round(69+X*0.72))),O=Math.max(28,Math.min(60,Math.round(42+X*0.52)));$.fillStyle=`rgb(${F},${E},${O})`,$.fillRect(N,0,Y-1.2,512);let V=Math.round(126+(U()-0.5)*20);Z.fillStyle=`rgb(${V},${V},${V})`,Z.fillRect(N,0,Y-1.2,512);for(let H=0;H<16;H++){let G=N+2+U()*(Y-5),_=U()>0.42,R=_?0.12+U()*0.16:0.08+U()*0.12;$.strokeStyle=_?`rgba(34, 19, 10, ${R})`:`rgba(164, 118, 72, ${R})`,$.lineWidth=0.7+U()*1.6;let k=(U()-0.5)*7,C=(U()-0.5)*7,L=G+(U()-0.5)*3;$.beginPath(),$.moveTo(G,0),$.bezierCurveTo(G+k,174.08,G+C,348.16,L,512),$.stroke(),Z.strokeStyle=_?"rgba(92, 92, 92, 0.38)":"rgba(154, 154, 154, 0.25)",Z.lineWidth=0.8+U()*1.1,Z.beginPath(),Z.moveTo(G,0),Z.bezierCurveTo(G+k,174.08,G+C,348.16,L,512),Z.stroke()}let D=Math.floor((W*0.37+U()*0.25)%1*512);$.fillStyle="rgba(24, 14, 8, 0.62)",$.fillRect(N,D,Y,1.3),Z.fillStyle="#383838",Z.fillRect(N,D,Y,1.5),$.fillStyle="rgba(24, 14, 8, 0.65)",$.fillRect(N+Y-1.2,0,1.2,512),Z.fillStyle="#303030",Z.fillRect(N+Y-1.2,0,1.4,512)}return{map:g8(Q,3,3,!0),bumpMap:g8(K,3,3,!1)}}function B5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=q6(82163);$.fillStyle="#54361f",$.fillRect(0,0,512,512);let Z=8,U=512/Z;for(let q=0;q<Z;q++){let Y=q*U,W=(K()-0.5)*20,N=Math.max(66,Math.min(104,Math.round(84+W))),X=Math.max(42,Math.min(72,Math.round(54+W*0.72))),F=Math.max(22,Math.min(44,Math.round(31+W*0.5)));$.fillStyle=`rgb(${N},${X},${F})`,$.fillRect(Y,0,U,512);for(let E=0;E<18;E++){let O=Y+K()*U,V=K()>0.44,D=0.08+K()*0.14;$.strokeStyle=V?`rgba(26, 15, 8, ${D})`:`rgba(138, 96, 58, ${D*0.85})`,$.lineWidth=0.8+K()*1.6,$.beginPath(),$.moveTo(O,0),$.bezierCurveTo(O+(K()-0.5)*6,168.96,O+(K()-0.5)*6,343.04,O+(K()-0.5)*3,512),$.stroke()}$.fillStyle="rgba(22, 12, 6, 0.25)",$.fillRect(Y+U-1,0,1,512)}return g8(Q,2,1,!0)}function C5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=q6(92319);$.fillStyle="#2d3138",$.fillRect(0,0,256,256);for(let Z=0;Z<256;Z+=2){let U=(K()-0.5)*6,q=Z%4===0?5:-4,Y=Math.round(45+q+U),W=Math.round(49+q+U),N=Math.round(56+q+U);$.fillStyle=`rgb(${Y},${W},${N})`,$.fillRect(0,Z,256,1.5)}for(let Z=0;Z<256;Z+=6){let U=0.04+K()*0.05;$.fillStyle=K()>0.5?`rgba(255,255,255,${U})`:`rgba(0,0,0,${U*1.3})`,$.fillRect(Z,0,1,256)}return g8(Q,2,4,!0)}function P5(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),Z=K.createRadialGradient(512,288,40,512,288,634.88);Z.addColorStop(0,"#181e28"),Z.addColorStop(1,"#0f1319"),K.fillStyle=Z,K.fillRect(0,0,1024,576);let U=8,q=5;K.strokeStyle="rgba(255, 255, 255, 0.055)",K.lineWidth=1.5;for(let Y=1;Y<U;Y++){let W=Y*1024/U;K.beginPath(),K.moveTo(W,0),K.lineTo(W,576),K.stroke()}for(let Y=1;Y<q;Y++){let W=Y*576/q;K.beginPath(),K.moveTo(0,W),K.lineTo(1024,W),K.stroke()}return K.strokeStyle="rgba(214, 152, 92, 0.55)",K.lineWidth=2.5,K.strokeRect(470,212,84,52),K.fillStyle="rgba(232, 186, 138, 0.85)",K.beginPath(),K.moveTo(502,227),K.lineTo(527,238),K.lineTo(502,249),K.closePath(),K.fill(),K.fillStyle="rgba(235, 232, 226, 0.88)",K.font='600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.textAlign="center",K.textBaseline="middle",K.fillText("LED 16:9 · Вставьте ссылку YouTube",512,306),K.fillStyle="rgba(167, 161, 150, 0.65)",K.font='400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.fillText("Управление в панели справа",512,342),g8($,1,1,!0)}function A5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let Z=K.getContext("2d"),U=q6(91207);$.fillStyle="#4b5c34",$.fillRect(0,0,512,512),Z.fillStyle="#808080",Z.fillRect(0,0,512,512);let q=[[62,77,44,0.24],[90,103,60,0.22],[72,86,48,0.2],[82,78,52,0.14]];for(let F=0;F<85;F++){let E=U()*512,O=U()*512,V=28+U()*88,[D,H,G,_]=q[Math.floor(U()*q.length)];for(let R of[-512,0,512])for(let k of[-512,0,512]){let C=E+R,L=O+k;if(C<-V||C>512+V||L<-V||L>512+V)continue;let I=$.createRadialGradient(C,L,4,C,L,V);I.addColorStop(0,`rgba(${D},${H},${G},${_})`),I.addColorStop(1,`rgba(${D},${H},${G},0)`),$.fillStyle=I,$.beginPath(),$.arc(C,L,V,0,Math.PI*2),$.fill()}}let Y=$.getImageData(0,0,512,512),W=Z.getImageData(0,0,512,512),N=Y.data,X=W.data;for(let F=0;F<24000;F++){let E=Math.floor(U()*511),O=Math.floor(U()*511),V=U()>0.48,D=V?116:44,H=V?132:52,G=V?74:28,_=0.08+U()*0.12,R=1-_,k=Math.floor(V?140+U()*85:55+U()*65),C=(O*512+E)*4;N[C]=N[C]*R+D*_,N[C+1]=N[C+1]*R+H*_,N[C+2]=N[C+2]*R+G*_,X[C]=k,X[C+1]=k,X[C+2]=k;let L=C+4;N[L]=N[L]*R+D*_*0.6,N[L+1]=N[L+1]*R+H*_*0.6,N[L+2]=N[L+2]*R+G*_*0.6}return $.putImageData(Y,0,0),Z.putImageData(W,0,0),{map:g8(Q,26,26,!0),bumpMap:g8(K,26,26,!1)}}function T5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let Z=K.getContext("2d"),U=q6(73411);$.fillStyle="#a8a49b",$.fillRect(0,0,512,512),Z.fillStyle="#929292",Z.fillRect(0,0,512,512);let q=4,Y=4,W=512/q,N=512/Y,X=3;for(let D=0;D<Y;D++){let H=D%2===1?W*0.5:0;for(let G=-1;G<=q;G++){let _=G*W+H,R=D*N,k=(U()-0.5)*18,C=Math.round(168+k),L=Math.round(164+k*0.96),I=Math.round(155+k*0.92);$.fillStyle=`rgb(${C},${L},${I})`,$.fillRect(_+X*0.5,R+X*0.5,W-X,N-X);let T=Math.round(146+(U()-0.5)*18);Z.fillStyle=`rgb(${T},${T},${T})`,Z.fillRect(_+X*0.5,R+X*0.5,W-X,N-X)}}$.fillStyle="rgba(72, 68, 62, 0.52)",Z.fillStyle="#2e2e2e";for(let D=0;D<Y;D++){let H=D*N;$.fillRect(0,H-1,512,2.5),Z.fillRect(0,H-1,512,3);let G=D%2===1?W*0.5:0;for(let _=0;_<=q;_++){let R=(_*W+G)%512;$.fillRect(R-1,H,2.5,N),Z.fillRect(R-1,H,3,N)}}let F=$.getImageData(0,0,512,512),E=Z.getImageData(0,0,512,512),O=F.data,V=E.data;for(let D=0;D<16000;D++){let H=Math.floor(U()*511),G=Math.floor(U()*511),_=U()>0.5,R=_?212:98,k=0.06,C=0.94,L=(G*512+H)*4;O[L]=O[L]*0.94+R*0.06,O[L+1]=O[L+1]*0.94+R*0.06,O[L+2]=O[L+2]*0.94+(R-4)*0.06,V[L]=_?168:112,V[L+1]=V[L],V[L+2]=V[L]}return $.putImageData(F,0,0),Z.putImageData(E,0,0),{map:g8(Q,7,5,!0),bumpMap:g8(K,7,5,!1)}}function w5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=$.createImageData(256,256),Z=K.data,U=128;for(let Y=0;Y<256;Y++)for(let W=0;W<256;W++){let N=(W+0.5-U)/U,X=(Y+0.5-U)/U,F=Math.hypot(N,X),E=1;if(F>=0.98)E=0;else if(F>0.48){let D=(F-0.48)/0.5;E=0.5*(1+Math.cos(Math.PI*D))}let O=Math.round(E*255),V=(Y*256+W)*4;Z[V]=O,Z[V+1]=O,Z[V+2]=O,Z[V+3]=255}$.putImageData(K,0,0);let q=new d7(Q);return q.wrapS=OJ,q.wrapT=OJ,q.needsUpdate=!0,q}var L8={length:10.8,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function GF(J){let Q=new m0;Q.name="WorshipHallDiorama",J.add(Q);let $=H5(),K=G$(),Z=G5(),U=D5(),q=V5(),Y=R5(),W=M5(),N={birch:new u0({map:K.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new u0({map:K.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new u0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new u0({map:U,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new u0({map:U,color:13159878,roughness:0.95,metalness:0.02}),carpet:new u0({map:Z.map,bumpMap:Z.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new u0({map:Z.map,bumpMap:Z.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new u0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new u0({color:855822,roughness:0.96,metalness:0}),pewWood:new u0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new u0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new u0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new u0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new u0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new u0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new u0({map:q,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new u0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new u0({map:q,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new u0({map:W,color:16777215,roughness:0.82,metalness:0.05,side:K9}),softboxPlain:new u0({color:1316376,roughness:0.84,metalness:0.05,side:K9}),softboxDiffuser:new u0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:K9}),ledTube:new u0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new u0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new u0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new u0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new u0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new u0({map:Y,color:16777215,roughness:0.9,metalness:0.04})},X=new y(new h6(46,64),N.studioFloor);X.rotation.x=-Math.PI/2,X.position.y=-(L8.plinthHeight+0.08),X.receiveShadow=!0,Q.add(X);let{wallNegX:F,wallPosX:E,wallNegZ:O,wallPosZ:V,roofGroup:D}=DF(Q,N);VF(Q,N),RF(Q,N);let H=MF(F,N,D),G=kF(D,N);_F(O,N,G),IF(D,N);let _=LF(D,N);CF(Q,N),x9(F,[]),x9(E,[]),x9(O,[]),x9(V,[]),x9(D,[]),x9(Q,[F,E,O,V,D]);let R=PF(J,Q,G,_,H);return{root:Q,lights:R,materials:N,softboxParts:G,ceilingParts:_,crossGlowParts:H,wallNegX:F,wallPosX:E,wallNegZ:O,wallPosZ:V,roofGroup:D}}function DF(J,Q){let{length:$,width:K,height:Z,eaveHeight:U,bevelStartZ:q,wallThick:Y,plinthHeight:W,plinthOverhang:N}=L8,X=$/2,F=K/2,E=new m0;E.name="DioramaShell",J.add(E);let O=new y(new r($+2*(Y+N),W,K+2*(Y+N)),Q.birch);O.position.set(0,-W/2-0.08,0),O.castShadow=!0,O.receiveShadow=!0,E.add(O);let V=new y(new r($+2*Y,0.1,K+2*Y),Q.birchDarker);V.position.set(0,-0.05,0),V.castShadow=!0,V.receiveShadow=!0,E.add(V);let D=new y(new M8($,K),Q.carpet);D.rotation.x=-Math.PI/2,D.position.set(0,0.002,0),D.receiveShadow=!0,E.add(D);let H=new s8;H.moveTo(-(F+Y),0),H.lineTo(F+Y,0),H.lineTo(F+Y,U+0.06),H.lineTo(-q,Z+Y),H.lineTo(q,Z+Y),H.lineTo(-(F+Y),U+0.06),H.closePath();let G=new s8;G.moveTo(-F,0),G.lineTo(F,0),G.lineTo(F,U),G.lineTo(-q,Z),G.lineTo(q,Z),G.lineTo(-F,U),G.closePath();function _(w){let M0=new v9(G);M0.rotateY(w);let F0=M0.attributes.position,y0=M0.attributes.uv;for(let Q0=0;Q0<F0.count;Q0++)y0.setXY(Q0,(F0.getZ(Q0)+F)/K,F0.getY(Q0)/Z);return y0.needsUpdate=!0,M0}let R=new m0;R.name="Hall1WallNegX",E.add(R);let k=new y9(H,{depth:Y,bevelEnabled:!1});k.rotateY(Math.PI/2);let C=new y(k,Q.exteriorShell);C.position.set(-X-Y,0,0),C.castShadow=!0,C.receiveShadow=!0,R.add(C);let L=new y(_(Math.PI/2),Q.interiorWall);L.position.set(-X+0.005,0,0),L.receiveShadow=!0,R.add(L);let I=new m0;I.name="Hall1WallPosX",E.add(I);let T=new y9(H,{depth:Y,bevelEnabled:!1});T.rotateY(-Math.PI/2);let M=new y(T,Q.exteriorShell);M.position.set(X+Y,0,0),M.castShadow=!0,M.receiveShadow=!0,I.add(M);let z=new y(_(-Math.PI/2),Q.interiorWall);z.position.set(X-0.005,0,0),z.receiveShadow=!0,I.add(z);let S=q- -F,x=Z-U,f=Math.hypot(S,x),u=Math.atan2(x,S),g=(-F+q)/2,c=(U+Z)/2,a=new m0;a.name="Hall1WallNegZ",E.add(a);let l=new y(new r($+2*Y,U+0.08,Y),Q.exteriorShell);l.position.set(0,(U+0.08)/2,-F-Y/2),l.castShadow=!0,l.receiveShadow=!0,a.add(l);let $0=new y(new M8($+0.04,U),Q.interiorWall);$0.position.set(0,U/2,-F+0.004),$0.receiveShadow=!0,a.add($0);let N0=new m0;N0.position.set(0,c,g),N0.rotation.x=-u;let H0=new y(new r($+2*Y,Y,f+0.24),Q.exteriorShell);H0.position.set(0,Y/2,0),H0.castShadow=!0,H0.receiveShadow=!0,N0.add(H0);let W0=new y(new M8($+0.04,f+0.04),Q.ceilingDark);W0.rotation.x=Math.PI/2,W0.position.set(0,-0.003,0),W0.receiveShadow=!0,N0.add(W0),a.add(N0);let i=new m0;i.name="Hall1WallPosZ",E.add(i);let Y0=new y(new r($+2*Y,U+0.08,Y),Q.exteriorShell);Y0.position.set(0,(U+0.08)/2,F+Y/2),Y0.castShadow=!0,Y0.receiveShadow=!0,i.add(Y0);let _0=new y(new M8($+0.04,U),Q.interiorWall);_0.rotation.y=Math.PI,_0.position.set(0,U/2,F-0.004),_0.receiveShadow=!0,i.add(_0);let O0=new m0;O0.position.set(0,c,-g),O0.rotation.x=u;let U0=new y(new r($+2*Y,Y,f+0.24),Q.exteriorShell);U0.position.set(0,Y/2,0),U0.castShadow=!0,U0.receiveShadow=!0,O0.add(U0);let G0=new y(new M8($+0.04,f+0.04),Q.ceilingDark);G0.rotation.x=Math.PI/2,G0.position.set(0,-0.003,0),G0.receiveShadow=!0,O0.add(G0),i.add(O0);let c0=new m0;c0.name="Hall1RoofGroup",E.add(c0);let b0=-2*q,t=new y(new r($+2*Y,Y,b0+0.12),Q.exteriorShell);t.position.set(0,Z+Y/2,0),t.castShadow=!0,t.receiveShadow=!0,c0.add(t);let e=new y(new M8($+0.04,b0+0.04),Q.ceilingDark);return e.rotation.x=Math.PI/2,e.position.set(0,Z-0.003,0),e.receiveShadow=!0,c0.add(e),{wallNegX:R,wallPosX:I,wallNegZ:a,wallPosZ:i,roofGroup:c0}}function VF(J,Q){let{length:$,width:K}=L8,Z=$/2,U=K/2,q=new m0;q.name="CurvedStage",J.add(q);function Y(F,E,O,V,D){let H=new s8,G=40;H.moveTo(-Z,-U),H.lineTo(-Z,U);for(let L=0;L<=40;L++){let I=L/40,T=U-I*K,M=T/U,z=F+E*Math.cos(M*(Math.PI/2));H.lineTo(z,T)}H.closePath();let _=new y9(H,{depth:O,bevelEnabled:!1,curveSegments:32});_.rotateX(-Math.PI/2);let R=_.attributes.position,k=_.attributes.uv;for(let L=0;L<R.count;L++)k.setXY(L,(R.getX(L)+Z)*0.18,(R.getZ(L)+U)*0.18);k.needsUpdate=!0;let C=new y(_,[D,Q.stepTrim]);return C.position.y=V,C.castShadow=!0,C.receiveShadow=!0,C}let W=Y(-2.42,0.42,0.2,0.001,Q.carpet);q.add(W);let N=Y(-2.82,0.4,0.21,0.201,Q.stageCarpet);q.add(N);function X(F,E,O){let V=[],D=36;for(let _=0;_<=36;_++){let R=_/36,k=-U+R*K,C=k/U,L=F+E*Math.cos(C*(Math.PI/2))+0.008;V.push(new A(L,O,k))}let H=new J7(V),G=new y(new $7(H,44,0.014,8,!1),Q.stepTrim);G.castShadow=!0,q.add(G)}X(-2.42,0.42,0.198),X(-2.82,0.4,0.408)}function S5(J){let Q=new m0,$=new s8;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let K=new y9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});K.translate(-0.21,0,-0.31);let Z=new y(K,J.speakerBox);Z.castShadow=!0,Z.receiveShadow=!0,Q.add(Z);let U=Math.atan2(0.23000000000000004,0.27999999999999997),q=Math.hypot(0.27999999999999997,0.23000000000000004),Y=new y(new r(q*0.88,0.014,0.54),J.speakerGrille);Y.position.set(0.075,0.228,0),Y.rotation.z=-U,Y.castShadow=!0,Q.add(Y);let W=new r(0.12,0.06,0.018);for(let N of[-1,1]){let X=new y(W,J.darkMetal);X.position.set(-0.02,0.13,N*0.315),Q.add(X)}return Q}function RF(J,Q){let K=S5(Q);K.position.set(-3.12,0.412,2.02),K.rotation.y=Math.PI-0.32,J.add(K);let Z=S5(Q);Z.position.set(-3.08,0.412,-1.68),Z.rotation.y=Math.PI+0.36,J.add(Z)}function MF(J,Q,$=J){let K=-L8.length/2,Z=L8.width/2,U=0.41,q=new m0;q.name="StageCurtains";let Y=-Z+0.03,N=Z-0.03-Y,X=44,F=X*4,O=new M8(N,1,F,6),V=O.attributes.position;for(let W0=0;W0<V.count;W0++){let i=V.getX(W0),Y0=V.getY(W0)+0.5,_0=-i,O0=Math.abs(_0),U0=Math.abs(L8.bevelStartZ),G0=L8.height-0.025;if(O0>U0){let e=(O0-U0)/(Z-U0);G0=L8.height-0.025-e*(L8.height-L8.eaveHeight)}let c0=0.41+Y0*(G0-0.41),b0=0.048*(0.72+0.28*(1-Y0)),t=Math.sin(i/N*X*Math.PI*2)*b0+Math.sin(i/N*(X*0.37)*Math.PI*2)*0.012;V.setY(W0,c0),V.setZ(W0,t)}O.computeVertexNormals();let D=new y(O,Q.curtain);D.rotation.y=Math.PI/2,D.position.set(K+0.09,0,0),D.castShadow=!0,D.receiveShadow=!0,q.add(D),J.add(q);let H=new m0;H.position.set(K+0.21,2.02,0);let G=new y(new r(0.055,1.32,0.068),Q.crossMetal);G.castShadow=!0,H.add(G);let _=new y(new r(0.055,0.068,0.78),Q.crossMetal);_.position.set(0,0.24,0),_.castShadow=!0,H.add(_);let R=new y(new r(0.018,1.34,0.088),Q.crossGlow);R.position.set(-0.032,0,0),H.add(R);let k=new y(new r(0.018,0.088,0.8),Q.crossGlow);k.position.set(-0.032,0.24,0),H.add(k);for(let W0 of[-0.42,0.24]){let i=new y(new e0(0.012,0.012,0.16,8),Q.darkMetal);i.rotation.z=Math.PI/2,i.position.set(-0.1,W0,0),H.add(i)}J.add(H);let C=-2.45,L=0,I=3.08,T=new m0;T.name="CeilingSuspendedTV",T.position.set(C,I,L);let M=L8.height-I,z=new y(new r(0.24,0.024,0.24),Q.darkMetal);z.position.set(-0.08,M-0.014,0),T.add(z);let S=new e0(0.008,0.008,0.018,8);for(let W0 of[-0.08,0.08])for(let i of[-0.08,0.08]){let Y0=new y(S,Q.aluminum);Y0.position.set(-0.08+W0,M-0.026,i),T.add(Y0)}let x=M*0.55,f=M-x+0.04,u=new y(new e0(0.026,0.026,x,14),Q.darkMetal);u.position.set(-0.08,M-x/2,0),u.castShadow=!0,T.add(u);let g=new y(new e0(0.034,0.034,0.05,14),Q.aluminum);g.position.set(-0.08,M-x,0),T.add(g);let c=new y(new e0(0.02,0.02,f,14),Q.darkMetal);c.position.set(-0.08,f/2-0.02,0),c.castShadow=!0,T.add(c);let a=new m0;a.rotation.z=-0.09,T.add(a);let l=new y(new r(0.07,0.16,0.14),Q.darkMetal);l.position.set(-0.055,0,0),a.add(l);let $0=new y(new r(0.025,0.06,0.58),Q.darkMetal);$0.position.set(-0.035,0,0),a.add($0);for(let W0 of[-0.24,0.24]){let i=new y(new r(0.022,0.42,0.035),Q.darkMetal);i.position.set(-0.025,0,W0),a.add(i)}let N0=new y(new r(0.048,0.78,1.36),Q.tvBezel);N0.castShadow=!0,N0.receiveShadow=!0,a.add(N0);let H0=new y(new M8(1.31,0.73),Q.tvScreen);return H0.rotation.y=Math.PI/2,H0.position.set(0.026,0,0),a.add(H0),$.add(T),{glowMeshes:[R,k],crossPosition:H.position.clone()}}function zF(J,Q=0.018){let $=new m0;$.name="HalfCouplerClamp";let K=Q+0.017,Z=0.046,U=new y(new Z6(Q+0.009,0.011,10,22),J.aluminum);U.scale.set(1,1,1.85),U.castShadow=!0,$.add(U);let q=new y(new r(0.026,0.024,Z),J.aluminum);q.position.set(-K-0.004,0,0),$.add(q);let Y=new y(new e0(0.0055,0.0055,Z+0.01,8),J.darkMetal);Y.rotation.x=Math.PI/2,Y.position.set(-K-0.008,0,0),$.add(Y);let W=new y(new r(0.032,0.028,Z*0.85),J.aluminum);W.position.set(K+0.006,0.004,0),$.add(W);let N=new y(new e0(0.0055,0.0055,0.075,8),J.aluminum);N.rotation.z=Math.PI/2,N.position.set(K+0.026,0.006,0),$.add(N);let X=new y(new e0(0.013,0.013,0.02,12),J.darkMetal);X.rotation.z=Math.PI/2,X.position.set(K+0.056,0.006,0),$.add(X);let F=new y(new r(0.014,0.068,0.018),J.darkMetal);F.position.set(K+0.062,0.006,0),F.rotation.x=0.35,$.add(F);let E=new y(new r(0.034,0.026,0.042),J.aluminum);E.position.set(0,-K-0.004,0),$.add(E);let O=0.11,V=new y(new e0(0.0095,0.0095,O,12),J.aluminum);V.position.set(0,-K-0.014-O/2,0),V.castShadow=!0,$.add(V);let D=new y(new e0(0.013,0.013,0.012,12),J.darkMetal);return D.position.set(0,-K-0.022,0),$.add(D),{group:$,pinTipY:-K-0.014-O}}function j5(J,Q,$,K,Z){let U=J/2,q=Q/2,Y=$/2,W=K/2,N=-Z/2,X=Z/2,F=[],E=[];function O(I,T,M,z,S=!1){if(F.push(...I,...T,...M,...I,...M,...z),S)E.push(1,0,0,0,0,1,1,0,0,1,1,1);else E.push(0,0,1,0,1,1,0,0,1,1,0,1)}let V=[-U,q,N],D=[U,q,N],H=[U,-q,N],G=[-U,-q,N],_=[-Y,W,X],R=[Y,W,X],k=[Y,-W,X],C=[-Y,-W,X];O(V,D,R,_),O(G,V,_,C),O(D,H,k,R),O(k,C,G,H,!1);let L=new t8;return L.setAttribute("position",new O8(F,3)),L.setAttribute("uv",new O8(E,2)),L.addGroup(0,18,0),L.addGroup(18,6,1),L.computeVertexNormals(),L}function kF(J,Q){let $=new m0;$.name="LightingTruss",J.add($);let K=-0.42,Z=3.36,U=-1.68,q=1.68,Y=q-U,W=(U+q)/2,N=0.125,X=0.018,F=new e0(X,X,Y,10);F.rotateX(Math.PI/2);let E=[[-N,-N],[N,-N],[-N,N],[N,N]];for(let[T,M]of E){let z=new y(F,Q.aluminum);z.position.set(K+T,Z+M,W),z.castShadow=!0,$.add(z)}let O=new A(0,1,0);function V(T,M,z=0.009){let S=new A().subVectors(M,T),x=S.length(),f=new y(new e0(z,z,x,6),Q.aluminum);f.position.copy(T).add(M).multiplyScalar(0.5),f.quaternion.setFromUnitVectors(O,S.normalize()),$.add(f)}let D=15,H=Y/D;for(let T=0;T<=D;T++){let M=U+T*H;if(T===0||T===D||T%2===0){let z=new A(K-N,Z-N,M),S=new A(K+N,Z-N,M),x=new A(K+N,Z+N,M),f=new A(K-N,Z+N,M);V(z,S,0.011),V(S,x,0.011),V(x,f,0.011),V(f,z,0.011)}if(T<D){let z=M+H,S=T%2===0;V(new A(K+N,Z+(S?-N:N),M),new A(K+N,Z+(S?N:-N),z)),V(new A(K-N,Z+(S?N:-N),M),new A(K-N,Z+(S?-N:N),z)),V(new A(K+(S?-N:N),Z+N,M),new A(K+(S?N:-N),Z+N,z)),V(new A(K+(S?N:-N),Z-N,M),new A(K+(S?-N:N),Z-N,z))}}let G=[-1.46,0,1.46];for(let T of G){let M=L8.height-(Z+N),z=new y(new e0(0.014,0.014,M,8),Q.darkMetal);z.position.set(K,Z+N+M/2,T),$.add(z);let S=new y(new r(0.18,0.025,0.18),Q.darkMetal);S.position.set(K,L8.height-0.014,T),$.add(S)}let _=j5(0.24,0.22,0.94,0.48,0.44),R=[Q.softboxPlain,Q.softboxHood],k=new A(-4.05,1.32,0),C=[],L=[];function I(T,M=1){let z=K+M*N,S=Z-N,x=new m0;x.position.set(z,S,T),$.add(x);let{group:f,pinTipY:u}=zF(Q,X);if(M<0)f.rotation.y=Math.PI;x.add(f);let g=S+u-0.16,c=new A(z,g,T),a=new A().subVectors(k,c),l=Math.hypot(a.x,a.z),$0=Math.atan2(a.x,a.z),N0=Math.atan2(-a.y,l),H0=new m0;H0.position.set(0,u,0),H0.rotation.y=$0,x.add(H0);let W0=new y(new e0(0.019,0.022,0.072,14),Q.darkMetal);W0.position.set(0,0.018,0),H0.add(W0);let i=new y(new e0(0.005,0.005,0.045,8),Q.aluminum);i.rotation.z=Math.PI/2,i.position.set(0.024,0.022,0),H0.add(i);let Y0=new y(new r(0.012,0.036,0.014),Q.darkMetal);Y0.position.set(0.046,0.022,0),H0.add(Y0);let _0=new y(new r(0.31,0.026,0.034),Q.darkMetal);_0.position.set(0,-0.022,0),_0.castShadow=!0,H0.add(_0);for(let y0 of[-1,1]){let Q0=new y(new r(0.024,0.165,0.034),Q.darkMetal);Q0.position.set(y0*0.145,-0.095,0),Q0.castShadow=!0,H0.add(Q0);let l0=new y(new e0(0.024,0.024,0.02,14),Q.aluminum);if(l0.rotation.z=Math.PI/2,l0.position.set(y0*0.164,-0.16,0),H0.add(l0),y0===1){let L0=new y(new r(0.014,0.068,0.018),Q.darkMetal);L0.position.set(0.18,-0.175,-0.018),L0.rotation.x=0.5,H0.add(L0)}}let O0=new m0;O0.position.set(0,-0.16,0),O0.rotation.x=N0,H0.add(O0);let U0=new y(new e0(0.11,0.118,0.28,18),Q.darkMetal);U0.rotation.x=Math.PI/2,U0.position.set(0,0,-0.02),U0.castShadow=!0,O0.add(U0);let G0=new y(new e0(0.125,0.125,0.04,18),Q.aluminum);G0.rotation.x=Math.PI/2,G0.position.set(0,0,0.11),O0.add(G0);let c0=new y(new e0(0.082,0.102,0.055,16),Q.aluminum);c0.rotation.x=Math.PI/2,c0.position.set(0,0,-0.175),O0.add(c0);let b0=new y(new Z6(0.052,0.008,8,16,Math.PI),Q.darkMetal);b0.position.set(0,0.095,-0.11),b0.rotation.y=Math.PI/2,O0.add(b0);let t=new y(_,R);t.position.set(0,0,0.34),t.castShadow=!0,O0.add(t);let e=new y(new M8(0.88,0.43),Q.softboxDiffuser);e.position.set(0,0,0.545),O0.add(e),C.push(e);let w=new J7([new A(-M*N*0.2,2*N,0.08),new A(0.06*M,N,0.11),new A(0.08*M,-0.06,0.05),new A(0,u-0.03,0)]),M0=new y(new $7(w,18,0.0038,6,!1),Q.aluminum);x.add(M0);let F0=a.clone().normalize();L.push(c.clone().addScaledVector(F0,0.56))}return I(1.32,1),I(-1.32,-1),{diffuserMeshes:C,lampPositions:L,stageAimCenter:k}}function _F(J,Q,$){let K=new m0;K.name="WallMountedSquareSoftbox",J.add(K);let Z=L8.width/2,U=L8.bevelStartZ- -Z,q=L8.height-L8.eaveHeight,Y=Math.atan2(q,U),W=0.78,N=2.45,X=-Z+W*U,F=L8.eaveHeight+W*q,E=-Math.cos(Y),O=Math.sin(Y),V=0.14,D=new m0;D.position.set(N,F,X),D.rotation.x=-Y,K.add(D);let H=new y(new r(0.16,0.016,0.26),Q.darkMetal);H.position.set(0,-0.01,0),H.castShadow=!0,H.receiveShadow=!0,D.add(H);let G=new e0(0.007,0.007,0.014,6);for(let Q0 of[-0.055,0.055])for(let l0 of[-0.095,0.095]){let L0=new y(G,Q.aluminum);L0.position.set(Q0,-0.02,l0),D.add(L0)}let _=new y(new r(0.036,V,0.036),Q.darkMetal);_.position.set(0,-0.01-V/2,0),_.castShadow=!0,D.add(_);let R=new A(0,-0.012,0.095),k=new A(0,-0.1,0),C=new A().subVectors(k,R),L=new y(new r(0.024,C.length(),0.024),Q.darkMetal);L.position.copy(R).add(k).multiplyScalar(0.5),L.quaternion.setFromUnitVectors(new A(0,1,0),C.clone().normalize()),L.castShadow=!0,D.add(L);let I=F+E*V,T=X+O*V,M=new y(new r(0.044,0.044,0.044),Q.darkMetal);M.position.set(N,I,T),K.add(M);let z=0.065,S=I-0.022,x=S-z,f=new y(new e0(0.0095,0.0095,z,12),Q.aluminum);f.position.set(N,S-z/2,T),f.castShadow=!0,K.add(f);let u=new y(new e0(0.013,0.013,0.012,12),Q.darkMetal);u.position.set(N,S-0.016,T),K.add(u);let g=T,c=x-0.14,a=new A(N,c,g),l=new A(-1.05,1.1,0.15),$0=new A().subVectors(l,a),N0=Math.hypot($0.x,$0.z),H0=Math.atan2($0.x,$0.z),W0=Math.atan2(-$0.y,N0),i=new m0;i.position.set(N,x,g),i.rotation.y=H0,K.add(i);let Y0=new y(new e0(0.019,0.022,0.072,14),Q.darkMetal);Y0.position.set(0,0.018,0),i.add(Y0);let _0=new y(new e0(0.005,0.005,0.045,8),Q.aluminum);_0.rotation.z=Math.PI/2,_0.position.set(0.024,0.022,0),i.add(_0);let O0=new y(new r(0.012,0.036,0.014),Q.darkMetal);O0.position.set(0.046,0.022,0),i.add(O0);let U0=new y(new r(0.31,0.026,0.034),Q.darkMetal);U0.position.set(0,-0.022,0),U0.castShadow=!0,i.add(U0);for(let Q0 of[-1,1]){let l0=new y(new r(0.024,0.145,0.034),Q.darkMetal);l0.position.set(Q0*0.145,-0.088,0),l0.castShadow=!0,i.add(l0);let L0=new y(new e0(0.024,0.024,0.02,14),Q.aluminum);if(L0.rotation.z=Math.PI/2,L0.position.set(Q0*0.164,-0.14,0),i.add(L0),Q0===1){let h0=new y(new r(0.014,0.068,0.018),Q.darkMetal);h0.position.set(0.18,-0.155,-0.018),h0.rotation.x=0.5,i.add(h0)}}let G0=new m0;G0.position.set(0,-0.14,0),G0.rotation.x=W0,i.add(G0);let c0=new y(new e0(0.11,0.118,0.28,18),Q.darkMetal);c0.rotation.x=Math.PI/2,c0.position.set(0,0,-0.02),c0.castShadow=!0,G0.add(c0);let b0=new y(new e0(0.125,0.125,0.04,18),Q.aluminum);b0.rotation.x=Math.PI/2,b0.position.set(0,0,0.11),G0.add(b0);let t=new y(new e0(0.082,0.102,0.055,16),Q.aluminum);t.rotation.x=Math.PI/2,t.position.set(0,0,-0.175),G0.add(t);let e=new y(new Z6(0.052,0.008,8,16,Math.PI),Q.darkMetal);e.position.set(0,0.095,-0.11),e.rotation.y=Math.PI/2,G0.add(e);let w=j5(0.22,0.22,0.62,0.62,0.42),M0=new y(w,[Q.softboxPlain,Q.softboxHood]);M0.position.set(0,0,0.33),M0.castShadow=!0,G0.add(M0);let F0=new y(new M8(0.57,0.57),Q.softboxDiffuser);F0.position.set(0,0,0.525),G0.add(F0),$.diffuserMeshes.push(F0);let y0=$0.clone().normalize();$.wallSpotInfo={pos:a.clone().addScaledVector(y0,0.54),target:new A(-1.05,0.55,0.15)}}function IF(J,Q){let $=new m0;$.name="SuspendedPASpeakers",J.add($);let K=new s8;K.moveTo(-0.17,-0.13),K.lineTo(0.17,-0.175),K.lineTo(0.17,0.175),K.lineTo(-0.17,0.13),K.closePath();let Z=0.56,U=new y9(K,{depth:Z,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});U.translate(0,0,-Z/2);function q(){let N=new m0,X=L8.height-3.28,F=0.23,E=Math.max(0.05,X-0.23-0.015),O=new y(new e0(0.017,0.017,E,10),Q.darkMetal);O.position.set(0,0.23+E/2,0),N.add(O);let V=new y(new r(0.16,0.022,0.16),Q.darkMetal);V.position.set(0,X-0.014,0),N.add(V);let D=new y(new r(0.032,0.022,Z+0.09),Q.darkMetal);D.position.set(0,0.23,0),N.add(D);for(let R of[-1,1]){let k=new y(new r(0.032,0.25,0.02),Q.darkMetal);k.position.set(0,0.10500000000000001,R*(Z/2+0.038)),N.add(k);let C=new y(new e0(0.015,0.015,0.028,10),Q.darkMetal);C.rotation.x=Math.PI/2,C.position.set(0,0,R*(Z/2+0.032)),N.add(C)}let H=new m0;H.rotation.z=-0.22,N.add(H);let G=new y(U,Q.paCabinet);G.castShadow=!0,G.receiveShadow=!0,H.add(G);let _=new y(new r(0.014,0.325,Z-0.025),Q.paGrille);return _.position.set(0.18,0,0),H.add(_),N}let Y=q();Y.position.set(-2.45,3.28,1.38),Y.rotation.y=-0.16,$.add(Y);let W=q();W.position.set(-2.45,3.28,-1.38),W.rotation.y=0.16,$.add(W)}function LF(J,Q){let $=new m0;$.name="CeilingLEDs",J.add($);let K=[],Z=[{x:-3.95,z:0,len:1.15},{x:-1.45,z:0,len:1.05},{x:1.45,z:0,len:1.18},{x:3.75,z:0,len:1.18}];for(let U of Z){let q=new m0;q.position.set(U.x,L8.height-0.032,U.z);let Y=new y(new r(U.len+0.08,0.028,0.09),Q.darkMetal);Y.position.y=0.014,q.add(Y);let W=new y(new r(U.len,0.028,0.068),Q.ledTube);W.position.y=-0.008,q.add(W),K.push(W);for(let N of[-1,1]){let X=new y(new r(0.03,0.04,0.094),Q.aluminum);X.position.set(N*(U.len/2+0.02),0.004,0),q.add(X)}$.add(q)}return{tubeMeshes:K,fixturePositions:Z}}function BF(J,Q=0){let $=new m0,K=2.28,Z=0.45,U=0.42,q=0.032,Y=new y(new r(0.42,0.055,2.28),J.pewSeat);Y.position.set(0,0.45,0),Y.castShadow=!0,Y.receiveShadow=!0,$.add(Y);let W=new y(new r(0.39,0.016,2.25),J.pewSeat);W.position.set(0,0.481,0),$.add(W);let N=-0.17,X=new m0;X.position.set(0.245,0.72,0),X.rotation.z=N;let F=J.pewWood,E=new r(0.036,0.165,2.2399999999999998),O=new r(0.036,0.155,2.2399999999999998);for(let _ of[E,O]){let R=_.attributes.uv;for(let k=0;k<R.count;k++)R.setXY(k,R.getX(k)+Q*0.17,R.getY(k)+Q*0.23);R.needsUpdate=!0}let V=new y(E,F);V.position.set(0,0.095,0),V.castShadow=!0,V.receiveShadow=!0,X.add(V);let D=new y(O,F);D.position.set(0,-0.085,0),D.castShadow=!0,D.receiveShadow=!0,X.add(D);for(let _ of[-1.1219999999999999,1.1219999999999999]){let R=new y(new r(0.044,0.44,0.03),J.pewMetal);R.position.set(0.004,-0.02,_),R.castShadow=!0,X.add(R)}$.add(X);let H=[-1.0799999999999998,0,1.0799999999999998];for(let _ of H){let R=new y(new r(0.032,0.45,0.032),J.pewMetal);R.position.set(-0.16999999999999998,0.225,_),R.castShadow=!0,$.add(R);let k=new y(new r(0.032,0.47000000000000003,0.032),J.pewMetal);k.position.set(0.19,0.225,_),k.rotation.z=-0.08,k.castShadow=!0,$.add(k);let C=new y(new r(0.39999999999999997,0.032,0.032),J.pewMetal);C.position.set(0.01,0.41200000000000003,_),$.add(C);let L=new y(new r(0.39999999999999997,0.022,0.022),J.pewMetal);L.position.set(0.01,0.14,_),$.add(L)}let G=new y(new r(0.024,0.024,2.1599999999999997),J.pewMetal);return G.position.set(0.04,0.14,0),$.add(G),$}function CF(J,Q){let $=new m0;$.name="SeatingPews",J.add($);let K=5,Z=0.5,U=0.96,q=[1.58,-1.58],Y=0;for(let W=0;W<K;W++){let N=Z+W*U;for(let X=0;X<q.length;X++){let F=BF(Q,Y++);F.position.set(N,0.002,q[X]),$.add(F)}}}function PF(J,Q,$,K,Z){let U=new U7(14477024,1975840,0.42);Q.add(U);let q=new QJ(16774374,1.35);q.position.set(9.5,11.5,10.5),q.castShadow=!0,q.shadow.mapSize.set(2048,2048),q.shadow.camera.near=2,q.shadow.camera.far=34,q.shadow.camera.left=-9.5,q.shadow.camera.right=9.5,q.shadow.camera.top=9.5,q.shadow.camera.bottom=-9.5,q.shadow.bias=-0.0004,q.shadow.normalBias=0.025,Q.add(q);let Y=new QJ(13359332,0.36);Y.position.set(-8,6.5,-9),Q.add(Y);let W=[],N=$.stageAimCenter||new A(-4.05,1,0);if($.lampPositions.forEach((O)=>{let V=new V6(16773596,44,16,Math.PI/3.1,0.65,1.45);V.position.copy(O),V.target.position.set(N.x,0.72,N.z),V.castShadow=!0,V.shadow.mapSize.set(1024,1024),V.shadow.bias=-0.0006,V.shadow.normalBias=0.02,V.userData.baseIntensity=44,Q.add(V),Q.add(V.target),W.push(V)}),$.wallSpotInfo){let O=new V6(16773596,38,16,Math.PI/3.1,0.65,1.45);O.position.copy($.wallSpotInfo.pos),O.target.position.copy($.wallSpotInfo.target),O.castShadow=!0,O.shadow.mapSize.set(1024,1024),O.shadow.bias=-0.0006,O.shadow.normalBias=0.02,O.userData.baseIntensity=38,Q.add(O),Q.add(O.target),W.push(O)}let X=[],F=[{x:-3.95,y:L8.height-0.22,z:0,intensity:9},{x:-1.45,y:L8.height-0.22,z:0,intensity:11.5},{x:1.45,y:L8.height-0.22,z:0,intensity:12.5},{x:3.75,y:L8.height-0.22,z:0,intensity:11.5}];for(let O of F){let V=new g6(16185596,O.intensity,13.5,1.6);V.position.set(O.x,O.y,O.z),V.userData.baseIntensity=O.intensity,Q.add(V),X.push(V)}let E=new g6(14477536,2.8,3.6,1.8);return E.position.set(Z.crossPosition.x+0.35,Z.crossPosition.y+0.15,Z.crossPosition.z),Q.add(E),{hemiLight:U,studioKey:q,studioRim:Y,softboxLights:W,ceilingLights:X,crossLight:E}}var y5={id:"hall-1",name:"Камерный зал",shortName:"Зал 1",subtitle:"Архитектурный разрез · масштаб 1:1",meta:"10.8×6.5×3.6 м · сцена, ферма, скамьи",badge:"01",iconType:"chamber",hasWindows:!1,hasLedScreen:!1,hasHdri:!1,hasDmxConsole:!1,fogDensity:0.022,cameraBounds:{xMin:-5,xMax:5,zMin:-2.9,zMax:2.9,yMin:0.65,yMaxAud:3.35,yMaxBs:3.35,prosceniumX:-5.4},controls:{minDistance:0.8,maxDistance:34},defaultPreset:"hero",cameraPresets:{hero:{label:"3D-модель",orbit:!0,pos:new A(12.2,2.55,11.9),target:new A(-0.2,1.32,-0.25),fov:33},section:{label:"Разрез",orbit:!0,pos:new A(1.9,1.75,25.5),target:new A(1.9,1.75,0),fov:28},cam1:{label:"Камера 1",pos:new A(4.85,1.86,0),target:new A(-3.4,1.82,0),fov:38},cam2:{label:"Камера 2",pos:new A(2.45,1.98,-2.94),target:new A(-3.65,1.78,0.12),fov:45},cam3:{label:"Камера 3",pos:new A(2.8,1.88,2.55),target:new A(-4.1,1.65,0),fov:35},cam4:{label:"Камера 4",pos:new A(-0.65,3.02,0),target:new A(-4.3,1.45,0),fov:50}},animationShots:[{id:"crane_left",label:"Кран слева",duration:7,type:"crane",fromPos:[2.4,1.3,2.55],toPos:[0.8,2.75,2.05],arcOffset:[0.25,0.25,0.2],fromTarget:[-3.6,1.55,-0.25],toTarget:[-4.05,1.55,0.1],fromFov:40,toFov:38},{id:"truss_front",label:"Ферма",duration:4.5,type:"static",fromPos:[-0.65,3.02,0],toPos:[-0.65,3.02,0],fromTarget:[-4.3,1.45,0],toTarget:[-4.3,1.45,0],fromFov:50,toFov:50},{id:"dolly_rear",label:"Тележка сзади",duration:7,type:"dolly",fromPos:[4.85,1.86,-1.75],toPos:[4.85,1.86,1.75],fromTarget:[-3.5,1.65,0.25],toTarget:[-3.5,1.65,-0.25],fromFov:40,toFov:40},{id:"crane_right",label:"Кран справа (дальний)",duration:7.5,type:"crane",fromPos:[4.1,1.25,-2.75],toPos:[2.25,2.85,-1.75],arcOffset:[0.3,0.25,-0.25],fromTarget:[-3.6,1.5,0.25],toTarget:[-4.05,1.55,-0.15],fromFov:43,toFov:39}],build(J){let Q=GF(J),{root:$,lights:K,materials:Z,wallNegX:U,wallPosX:q,wallNegZ:Y,wallPosZ:W,roofGroup:N}=Q,X={halfL:L8.length/2,halfW:L8.width/2,wallThick:L8.wallThick,audHeight:L8.height,bsHeight:L8.height,prosceniumX:-999,centerY:L8.height*0.5},F={inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,enabled:!0};return{root:$,lights:K,materials:Z,applyState({stageDimmer:E=0,houseDimmer:O=0}){let V=Math.max(0,Math.min(1,E)),D=Math.max(0,Math.min(1,O)),H=V>0.002,G=D>0.002,_=0.98+D*0.14,R=0.32+D*0.16,k=0.44+D*0.24,C=1.05+D*0.45+(1-D)*0.15*V,L=0.38+D*0.14,I=1.45-D*0.42,T=1.32-V*0.24,M=1.65-D*0.55;return K.hemiLight.intensity=k,K.studioKey.intensity=C,K.studioRim.intensity=L,K.softboxLights.forEach((z)=>{let S=z.userData.baseIntensity||44;z.visible=H,z.intensity=H?S*I*V:0}),Z.softboxDiffuser.emissiveIntensity=H?2.2*I*V:0.02,K.ceilingLights.forEach((z)=>{z.visible=G,z.intensity=G?z.userData.baseIntensity*T*D:0}),Z.ledTube.emissiveIntensity=G?3.4*Math.max(0.45,T)*D:0.04,K.crossLight.visible=H,K.crossLight.intensity=H?2.8*M*V:0,Z.crossGlow.emissiveIntensity=H?0.9*M*V:0,{exposure:_,envIntensity:R}},updateVisibility(E){let O=O$(E,X,!0),V=O.negZ!==Y.visible||O.posZ!==W.visible||O.posX!==q.visible||O.negX!==U.visible||O.roof!==N.visible;return U.visible=O.negX,q.visible=O.posX,Y.visible=O.negZ,W.visible=O.posZ,N.visible=O.roof,F={inside:O.inside,posX:O.posX,negX:O.negX,posZ:O.posZ,negZ:O.negZ,roof:O.roof,enabled:!0},V},getCutawayState(){return{...F}},dispose(){H$($)}}}};var m9={length:19.2,width:9,backstageEndX:-3.4,prosceniumFrontX:-2.85,stageApronEndX:-0.85,auditoriumHeight:5.2,backstageHeight:6.7,stageHeight:1.05,wallThick:0.36,plinthHeight:0.32,plinthOverhang:0.32};function X7(J,Q,$,K){let Z=K/2,U=new cJ;return U.moveTo(J-Z,Q),U.lineTo(J-Z,$),U.lineTo(J+Z,$),U.lineTo(J+Z,Q),U.closePath(),U}function $J(J,Q,$,K,Z){let U=J.attributes.position,q=J.attributes.uv;for(let Y=0;Y<U.count;Y++)q.setXY(Y,(U.getX(Y)-Q)/$,(U.getY(Y)-K)/Z);q.needsUpdate=!0}function v5(J,Q,$,K,Z=28,U=!1){let q=K-$,Y=(Q*Q+q*q)/(2*q),W=K-Y;for(let N=0;N<=Z;N++){let X=U?1-N/Z:N/Z,F=-Q+X*(2*Q),E=W+Math.sqrt(Math.max(0,Y*Y-F*F));J.lineTo(F,E)}}function AF(){let J=new m0;J.name="AuditoriumHallDiorama";let Q=G$(),$=I5(),K=L5(),Z=B5(),U=z5(),q=k5(),Y=_5(),W=P5(),N=C5(),X=A5(),F=T5(),E=w5(),O={birch:new u0({map:Q.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new u0({map:Q.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new u0({color:1447961,roughness:0.88,metalness:0.05}),interiorWhite:new u0({color:16053489,roughness:0.92,metalness:0,envMapIntensity:0.14,shadowSide:K9}),auditoriumCarpet:new u0({map:$.map,bumpMap:$.bumpMap,bumpScale:0.012,color:15921130,roughness:0.94,metalness:0}),stageWalnut:new u0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.006,color:16777215,roughness:0.58,metalness:0.04}),stageFasciaWood:new u0({map:Z,color:15919326,roughness:0.54,metalness:0.03}),stageEdgeTrim:new u0({color:4533016,roughness:0.42,metalness:0.06}),windowFrame:new u0({color:5979944,roughness:0.72,metalness:0.04}),creamDoor:new u0({map:Q.map,color:10912608,roughness:0.64,metalness:0.03}),doorRail:new u0({color:8019007,roughness:0.58,metalness:0.03}),doorFrameDark:new u0({color:2106408,roughness:0.36,metalness:0.68}),windowGlass:new u0({color:15135482,roughness:0.05,metalness:0.14,transparent:!0,opacity:0.2,depthWrite:!1,envMapIntensity:1.6,side:K9}),techDoor:new u0({color:15132386,roughness:0.66,metalness:0.04}),techDoorFrame:new u0({color:13619146,roughness:0.62,metalness:0.08}),foyerFloor:new u0({color:13157048,roughness:0.85,metalness:0}),foyerWall:new u0({color:15526887,emissive:16774628,emissiveIntensity:0.22,roughness:0.9}),blindCassette:new u0({color:15395558,roughness:0.45,metalness:0.18}),blindFabric:new u0({map:N,color:16777215,roughness:0.92,metalness:0,side:K9}),darkMetal:new u0({color:1777185,roughness:0.46,metalness:0.72}),darkMetalDouble:new u0({color:1777185,roughness:0.46,metalness:0.72,side:K9}),aluminum:new u0({color:13685976,roughness:0.28,metalness:0.88}),freeColorBadge:new u0({map:q,color:16777215,roughness:0.45,metalness:0.05}),ledScreenOffMat:new u0({map:Y,color:1448222,emissive:0,emissiveIntensity:0,roughness:0.84,metalness:0.06}),ledScreenStandbyMat:new u0({map:W,emissiveMap:W,color:16777215,emissive:16777215,emissiveIntensity:0.85,roughness:0.7,metalness:0.02}),ledScreenHoleMat:new JJ({color:0,opacity:0,transparent:!1,blending:E6,fog:!1,toneMapped:!1,side:t6}),downlightTrim:new u0({color:15790316,roughness:0.42,metalness:0.12}),houseAudLens:new u0({color:5593180,emissive:0,emissiveIntensity:0,roughness:0.22}),houseStageLens:new u0({color:5593180,emissive:0,emissiveIntensity:0,roughness:0.22}),groundGrass:new u0({map:X.map,bumpMap:X.bumpMap,bumpScale:0.03,color:16777215,roughness:0.96,metalness:0}),groundHorizon:new u0({map:X.map,alphaMap:E,color:16777215,roughness:0.98,metalness:0,transparent:!0,depthWrite:!1}),courtyardPaving:new u0({map:F.map,bumpMap:F.bumpMap,bumpScale:0.014,color:16777215,roughness:0.88,metalness:0.02}),concreteCurb:new u0({color:9473156,roughness:0.86,metalness:0.02})},V=Array.from({length:4},()=>new u0({color:16774365,emissive:16765580,emissiveIntensity:2.6,roughness:0.16,metalness:0.08})),D=Array.from({length:6},()=>new u0({map:U,emissiveMap:U,color:16777215,emissive:16776696,emissiveIntensity:1.5,roughness:0.24,metalness:0.22}));TF(J,O);let{wallNegX:H,wallPosX:G,wallNegZ:_,wallPosZ:R,roofGroup:k,ceilingAttachments:C,rightDynamicWindows:L,leftDynamicWindows:I,blinds:T}=wF(J,O);SF(J,O);let M=jF(C,O),z=fF(C,O,V,D),S=xF(J,O,z);x9(H,[]),x9(G,[]),x9(_,[L]),x9(R,[I]),x9(k,[]),x9(J,[H,G,_,R,k,S.displayMesh]);let x=mF(J,M,z,S);return{root:J,lights:x,materials:O,par64LensMats:V,freeColorFaceMats:D,wallNegX:H,wallPosX:G,wallNegZ:_,wallPosZ:R,roofGroup:k,blinds:T,ledMeta:S}}function TF(J,Q){let $=new m0;$.name="Hall2Ground",J.add($);let K=-0.42,Z=new y(new h6(78,72),Q.groundGrass);Z.rotation.x=-Math.PI/2,Z.position.y=K,Z.receiveShadow=!0,$.add(Z);let U=new y(new c7(77.5,148,72),Q.groundHorizon);U.rotation.x=-Math.PI/2,U.position.y=K-0.005,$.add(U);let q=25.4,Y=18.8,W=0.9,N=-1.6,X=0.03,F=new y(new r(q,X,Y),Q.courtyardPaving);F.position.set(W,K+X/2,N),F.receiveShadow=!0,$.add(F);let E=0.14,O=0.048;for(let R of[-1,1]){let k=new y(new r(q+E*2,O,E),Q.concreteCurb);k.position.set(W,K+O/2,N+R*(Y/2+E/2)),k.receiveShadow=!0,$.add(k);let C=new y(new r(E,O,Y),Q.concreteCurb);C.position.set(W+R*(q/2+E/2),K+O/2,N),C.receiveShadow=!0,$.add(C)}let V=1.85,D=2.8,H=(R,k,C)=>{let L=Math.abs(k-R),I=C-(K+X),T=new y(new r(D,I,L),Q.concreteCurb);T.position.set(V,K+X+I/2,(R+k)/2),T.castShadow=!0,T.receiveShadow=!0,$.add(T)};H(-4.86,-5.6,-0.02),H(-5.6,-5.95,-0.15),H(-5.95,-6.3,-0.28);let G=-0.1-(K+X),_=new y(new r(1.4,G,0.89),Q.concreteCurb);_.position.set(1.85,K+X+G/2,5.305),_.castShadow=!0,_.receiveShadow=!0,$.add(_)}function wF(J,Q){let{length:$,width:K,backstageEndX:Z,prosceniumFrontX:U,auditoriumHeight:q,backstageHeight:Y,stageHeight:W,wallThick:N,plinthHeight:X,plinthOverhang:F}=m9,E=$/2,O=K/2,V=new m0;V.name="Hall2Shell",J.add(V);let D=new y(new r($+2*(N+F),X,K+2*(N+F)),Q.birch);D.position.set(0,-X/2-0.1,0),D.castShadow=!0,D.receiveShadow=!0,V.add(D);let H=new y(new r($+2*N,0.12,K+2*N),Q.birchDarker);H.position.set(0,-0.06,0),H.castShadow=!0,H.receiveShadow=!0,V.add(H);let G=E-U,_=new y(new M8(G,K),Q.auditoriumCarpet);_.rotation.x=-Math.PI/2,_.position.set((U+E)/2,0.003,0),_.receiveShadow=!0,V.add(_);function R(j0=0.94,o0=2.1){let _8=new m0,H8=0.05,D9=0.085,W9=new y(new r(j0+0.05,0.05,0.085),Q.techDoorFrame);W9.position.set(0,o0-0.025,0),W9.castShadow=!0,_8.add(W9);for(let Y6 of[-1,1]){let u8=new y(new r(0.05,o0,0.085),Q.techDoorFrame);u8.position.set(Y6*(j0/2-0.025),o0/2,0),u8.castShadow=!0,_8.add(u8)}let d9=j0-0.1,M9=o0-0.05-0.01,S9=new y(new r(d9,M9,0.048),Q.techDoor);S9.position.set(0,M9/2,0.004),S9.castShadow=!0,S9.receiveShadow=!0,_8.add(S9);let m8=new y(new r(d9-0.04,0.18,0.008),Q.aluminum);m8.position.set(0,0.095,0.03),_8.add(m8);let i8=-d9/2+0.11,X9=1.02,o8=new y(new r(0.036,0.16,0.012),Q.aluminum);o8.position.set(i8,X9,0.033),_8.add(o8);let V9=new y(new r(0.11,0.018,0.02),Q.aluminum);V9.position.set(i8+0.045,X9+0.022,0.055),_8.add(V9);let z9=new y(new e0(0.009,0.009,0.032,8),Q.aluminum);return z9.rotation.x=Math.PI/2,z9.position.set(i8,X9+0.022,0.042),_8.add(z9),_8}function k(j0,o0,_8,{handleLen:H8=0.85,handleY:D9=1.25}={}){let W9=new m0,d9=0.055,M9=0.09,S9=new y(new r(j0,0.055,0.09),Q.doorFrameDark);S9.position.set(0,o0-0.0275,0),S9.castShadow=!0,W9.add(S9);for(let u8 of[-1,1]){let N6=new y(new r(0.055,o0,0.09),Q.doorFrameDark);N6.position.set(u8*(j0/2-0.0275),o0/2,0),N6.castShadow=!0,W9.add(N6)}let m8=(j0-0.11-0.012)/2,i8=o0-0.055-0.01,X9=0.052,o8=0.042,V9=0.075,z9=0.14,Y6=0.036;for(let u8 of[-1,1]){let N6=u8*(m8/2+0.004),k9=new m0;k9.position.set(N6,0,0.005),W9.add(k9);let o9=new y(new r(X9,i8,0.052),Q.doorFrameDark);o9.position.set(u8*(m8/2-X9/2),i8/2,0),o9.castShadow=!0,k9.add(o9);let I6=new y(new r(o8,i8,0.052),Q.doorFrameDark);I6.position.set(-u8*(m8/2-o8/2),i8/2,0),I6.castShadow=!0,k9.add(I6);let W6=new y(new r(m8,V9,0.052),Q.doorFrameDark);W6.position.set(0,i8-V9/2,0),k9.add(W6);let m6=new y(new r(m8,z9,0.052),Q.doorFrameDark);m6.position.set(0,z9/2,0),k9.add(m6);let ZJ=new y(new r(m8-0.04,Y6,0.046),Q.doorFrameDark);ZJ.position.set(0,_8,0),k9.add(ZJ);let _9=m8-X9-o8+0.01,a9=i8-V9-z9+0.01,a8=z9+(i8-V9-z9)/2,UJ=new y(new M8(_9,a9),Q.windowGlass);UJ.position.set(u8*(o8-X9)/2,a8,0.004),k9.add(UJ);let L6=-u8*(m8/2-0.085),B6=new y(new e0(0.014,0.014,H8,12),Q.aluminum);B6.position.set(L6,D9,0.055),k9.add(B6);let l9=H8*0.36;for(let t7 of[D9-l9,D9+l9]){let u6=new y(new e0(0.009,0.009,0.052,8),Q.aluminum);u6.rotation.x=Math.PI/2,u6.position.set(L6,t7,0.032),k9.add(u6)}}return W9}let C=[-8.25,-6.5,-4.75],L=[-1.05,4.5,6.25,8],I=[...C,...L],T=0.98,M=2.05,z=4.2,S=[];function x(j0,o0,_8,H8,D9){let W9=z-M,d9=(M+z)/2,M9=N-0.02,S9=H8+D9*(M9/2),m8=new y(new r(T+0.02,0.04,M9),Q.interiorWhite);m8.position.set(_8,M+0.015,S9),m8.receiveShadow=!0,j0.add(m8);let i8=new y(new r(T+0.02,0.04,M9),Q.interiorWhite);i8.position.set(_8,z-0.015,S9),j0.add(i8);for(let B6 of[-1,1]){let l9=new y(new r(0.04,W9,M9),Q.interiorWhite);l9.position.set(_8+B6*(T/2-0.015),d9,S9),l9.receiveShadow=!0,j0.add(l9)}let X9=H8+D9*(N-0.1),o8=0.055,V9=new y(new r(T,o8,0.07),Q.windowFrame);V9.position.set(_8,z-o8/2,X9),j0.add(V9);let z9=new y(new r(T,o8,0.07),Q.windowFrame);z9.position.set(_8,M+o8/2,X9),j0.add(z9);for(let B6 of[-1,1]){let l9=new y(new r(o8,W9,0.07),Q.windowFrame);l9.position.set(_8+B6*(T/2-o8/2),d9,X9),j0.add(l9)}let Y6=3.55,u8=new y(new r(T-0.08,0.05,0.06),Q.windowFrame);u8.position.set(_8,Y6,X9),j0.add(u8);let N6=Y6-M,k9=new y(new r(0.045,N6,0.055),Q.windowFrame);k9.position.set(_8,M+N6/2,X9),j0.add(k9);let o9=new y(new r(T-0.08,0.032,0.045),Q.windowFrame);o9.position.set(_8,2.8,X9),j0.add(o9);let I6=new y(new M8(T-0.02,W9-0.02),Q.windowGlass);if(I6.position.set(_8,d9,H8+D9*(N-0.095)),D9>0)I6.rotation.y=Math.PI;j0.add(I6);let W6=H8+D9*0.135,m6=new y(new r(T-0.04,0.075,0.072),Q.blindCassette);m6.position.set(_8,z-0.055,W6),j0.add(m6);let ZJ=W9-0.115,_9=M+0.03+ZJ/2,a9=new y(new M8(T-0.055,ZJ),Q.blindFabric);a9.position.set(_8,_9,W6-D9*0.008),a9.castShadow=!0,a9.receiveShadow=!0,a9.visible=!1,o0.add(a9);let a8=z-0.105,UJ=M+0.042,L6=new y(new r(T-0.05,0.024,0.022),Q.aluminum);L6.position.set(_8,a8,W6-D9*0.012),o0.add(L6),S.push({fabricMesh:a9,bottomBar:L6,openBarY:a8,closedBarY:UJ})}let f=new m0;f.name="Hall2WallNegX",V.add(f);let u=new y(new r(N-0.08,Y,K),Q.exteriorShell);u.position.set(-E-0.08-(N-0.08)/2,Y/2,0),u.castShadow=!0,u.receiveShadow=!0,f.add(u);let g=0.94,c=2.1,a=new s8;a.moveTo(-O,W),a.lineTo(-g/2,W),a.lineTo(-g/2,W+c),a.lineTo(g/2,W+c),a.lineTo(g/2,W),a.lineTo(O,W),a.lineTo(O,Y),a.lineTo(-O,Y),a.closePath();let l=new v9(a);$J(l,-O,K,W,Y-W),l.rotateY(Math.PI/2);let $0=new y(l,Q.interiorWhite);$0.position.set(-E+0.006,0,0),$0.receiveShadow=!0,f.add($0);for(let j0 of[-1,1]){let o0=new y(new r(0.09,c,0.03),Q.interiorWhite);o0.position.set(-E-0.038,W+c/2,j0*(g/2)),o0.receiveShadow=!0,f.add(o0)}let N0=new y(new r(0.09,0.03,g+0.03),Q.interiorWhite);N0.position.set(-E-0.038,W+c,0),f.add(N0);let H0=R(g,c);H0.rotation.y=Math.PI/2,H0.position.set(-E-0.04,W,0),f.add(H0);let W0=new m0;W0.name="Hall2WallNegZ",V.add(W0);let i=0.8,Y0=2.9,_0=Y0-i,O0=(i+Y0)/2,U0=2.95,G0=new s8;G0.moveTo(-E-N,0),G0.lineTo(i,0),G0.lineTo(i,U0),G0.lineTo(Y0,U0),G0.lineTo(Y0,0),G0.lineTo(E+N,0),G0.lineTo(E+N,q),G0.lineTo(U,q),G0.lineTo(U,Y),G0.lineTo(-E-N,Y),G0.closePath();for(let j0 of I)G0.holes.push(X7(j0,M,z,T));let c0=new y9(G0,{depth:N,bevelEnabled:!1}),b0=new y(c0,Q.exteriorShell);b0.position.set(0,0,-O-N),b0.castShadow=!0,b0.receiveShadow=!0,W0.add(b0);let t=new s8;t.moveTo(-E,W),t.lineTo(Z,W),t.lineTo(Z,Y),t.lineTo(-E,Y),t.closePath();for(let j0 of C)t.holes.push(X7(j0,M,z,T));let e=new v9(t);$J(e,-E,Z- -E,W,Y-W);let w=new y(e,Q.interiorWhite);w.position.set(0,0,-O+0.006),w.receiveShadow=!0,W0.add(w);let M0=new s8;M0.moveTo(U,0),M0.lineTo(i,0),M0.lineTo(i,U0),M0.lineTo(Y0,U0),M0.lineTo(Y0,0),M0.lineTo(E,0),M0.lineTo(E,q),M0.lineTo(U,q),M0.closePath();for(let j0 of L)M0.holes.push(X7(j0,M,z,T));let F0=new v9(M0);$J(F0,U,G,0,q);let y0=new y(F0,Q.interiorWhite);y0.position.set(0,0,-O+0.006),y0.receiveShadow=!0,W0.add(y0);let Q0=new m0;Q0.name="Hall2RightDynamicWindows",W0.add(Q0);for(let j0 of I)x(W0,Q0,j0,-O,-1);let l0=N-0.02;for(let j0 of[i+0.015,Y0-0.015]){let o0=new y(new r(0.03,U0,l0),Q.interiorWhite);o0.position.set(j0,U0/2,-O-l0/2),o0.receiveShadow=!0,W0.add(o0)}let L0=new y(new r(_0,0.03,l0),Q.interiorWhite);L0.position.set(O0,U0-0.015,-O-l0/2),W0.add(L0);let h0=k(_0,U0,2.32,{handleLen:0.85,handleY:1.25});h0.position.set(O0,0,-O-0.22),W0.add(h0);let v=-O-0.095,B=new y(new r(_0-0.04,0.08,0.075),Q.blindCassette);B.position.set(O0,U0-0.055,v),W0.add(B);let s=U0-0.11,q0=new y(new M8(_0-0.05,s),Q.blindFabric);q0.position.set(O0,0.03+s/2,v+0.008),q0.castShadow=!0,q0.receiveShadow=!0,q0.visible=!1,Q0.add(q0);let X0=U0-0.1,J0=0.042,s0=new y(new r(_0-0.045,0.026,0.024),Q.aluminum);s0.position.set(O0,X0,v+0.012),Q0.add(s0),S.push({fabricMesh:q0,bottomBar:s0,openBarY:X0,closedBarY:J0});let P0=U-Z,A0=2.95,a0=4.02,z0=4.58,C0=new s8;C0.moveTo(-O,W),C0.lineTo(-A0,W),C0.lineTo(-A0,a0),v5(C0,A0,a0,z0,28,!1),C0.lineTo(A0,W),C0.lineTo(O,W),C0.lineTo(O,Y),C0.lineTo(-O,Y),C0.closePath();let q8=new y9(C0,{depth:P0,bevelEnabled:!1});q8.rotateY(Math.PI/2);let r0=q8.attributes.position,x0=q8.attributes.uv;for(let j0=0;j0<r0.count;j0++)x0.setXY(j0,(r0.getZ(j0)+O)/K,(r0.getY(j0)-W)/(Y-W));x0.needsUpdate=!0;let K8=new y(q8,Q.interiorWhite);K8.position.set(Z,0,0),K8.castShadow=!0,K8.receiveShadow=!0,V.add(K8);let t0=new s8;t0.moveTo(-O,W),t0.lineTo(-A0,W),t0.lineTo(-A0,a0),v5(t0,A0,a0,z0,28,!1),t0.lineTo(A0,W),t0.lineTo(O,W),t0.lineTo(O,q),t0.lineTo(-O,q),t0.closePath();let k8=new v9(t0);$J(k8,-O,K,W,q-W),k8.rotateY(Math.PI/2);let p=new y(k8,Q.interiorWhite);p.position.set(U+0.006,0,0),p.receiveShadow=!0,V.add(p);let D0=new v9(C0);$J(D0,-O,K,W,Y-W),D0.rotateY(-Math.PI/2);let K0=new y(D0,Q.interiorWhite);K0.position.set(Z-0.006,0,0),K0.receiveShadow=!0,V.add(K0);let Z0=new m0;Z0.name="Hall2RoofCutaway",V.add(Z0);let T0=new m0;T0.name="Hall2CeilingAttachments",Z0.add(T0);let S0=U+0.048-(-E-N),Q8=new y(new r(S0,N,K+2*N),Q.exteriorShell);Q8.position.set((-E-N+U+0.048)/2,Y+N/2,0),Q8.castShadow=!0,Q8.receiveShadow=!0,Z0.add(Q8);let B8=Z- -E,S8=new y(new M8(B8,K),Q.interiorWhite);S8.rotation.x=Math.PI/2,S8.position.set((-E+Z)/2,Y-0.005,0),S8.receiveShadow=!0,Z0.add(S8);let F8=E+N-U,O9=new y(new r(F8,N,K+2*N),Q.exteriorShell);O9.position.set((U+E+N)/2,q+N/2,0),O9.castShadow=!0,O9.receiveShadow=!0,Z0.add(O9);let Y9=new y(new M8(G,K),Q.interiorWhite);Y9.rotation.x=Math.PI/2,Y9.position.set((U+E)/2,q-0.005,0),Y9.receiveShadow=!0,Z0.add(Y9);let k6=new y(new r(0.044,Y-(q+N),K+2*N),Q.exteriorShell);k6.position.set(U+0.026,(q+N+Y)/2,0),k6.castShadow=!0,k6.receiveShadow=!0,Z0.add(k6);let b8=new m0;b8.name="Hall2WallPosZ",V.add(b8);let H9=1.38,C9=2.32,_6=(H9+C9)/2,e8=2.1,J9=new s8;J9.moveTo(-E-N,0),J9.lineTo(H9,0),J9.lineTo(H9,e8),J9.lineTo(C9,e8),J9.lineTo(C9,0),J9.lineTo(E+N,0),J9.lineTo(E+N,q),J9.lineTo(U,q),J9.lineTo(U,Y),J9.lineTo(-E-N,Y),J9.closePath();for(let j0 of I)J9.holes.push(X7(j0,M,z,T));let g0=new y9(J9,{depth:N,bevelEnabled:!1}),y8=new y(g0,Q.exteriorShell);y8.position.set(0,0,O),y8.castShadow=!0,y8.receiveShadow=!0,b8.add(y8);let N9=new s8;N9.moveTo(-Z,W),N9.lineTo(E,W),N9.lineTo(E,Y),N9.lineTo(-Z,Y),N9.closePath();for(let j0 of C)N9.holes.push(X7(-j0,M,z,T));let f8=new v9(N9);$J(f8,-Z,E- -Z,W,Y-W),f8.rotateY(Math.PI);let b9=new y(f8,Q.interiorWhite);b9.position.set(0,0,O-0.008),b9.castShadow=!0,b9.receiveShadow=!0,b8.add(b9);let V0=new s8;V0.moveTo(-E,0),V0.lineTo(-C9,0),V0.lineTo(-C9,e8),V0.lineTo(-H9,e8),V0.lineTo(-H9,0),V0.lineTo(-U,0),V0.lineTo(-U,q),V0.lineTo(-E,q),V0.closePath();for(let j0 of L)V0.holes.push(X7(-j0,M,z,T));let Q9=new v9(V0);$J(Q9,-E,G,0,q),Q9.rotateY(Math.PI);let c8=new y(Q9,Q.interiorWhite);c8.position.set(0,0,O-0.008),c8.castShadow=!0,c8.receiveShadow=!0,b8.add(c8);let G9=new m0;G9.name="Hall2LeftDynamicWindows",b8.add(G9);for(let j0 of I)x(b8,G9,j0,O-0.008,1);for(let j0 of[H9,C9]){let o0=new y(new r(0.04,e8,0.2),Q.interiorWhite);o0.position.set(j0,e8/2,O+0.08),o0.castShadow=!0,b8.add(o0)}let P=new y(new r(C9-H9+0.04,0.04,0.2),Q.interiorWhite);P.position.set(_6,e8,O+0.08),P.castShadow=!0,b8.add(P);let m=new y(new r(C9-H9+0.08,e8+0.06,0.05),Q.darkMetal);m.position.set(_6,e8/2,O+N-0.04),m.castShadow=!0,b8.add(m);let o=R(C9-H9,e8);o.rotation.y=Math.PI,o.position.set(_6,0,O+0.08),b8.add(o);let n=new m0;n.name="Hall2WallPosX",V.add(n);let h=-0.8,E0=0.8,I0=(h+E0)/2,f0=E0-h,w0=2.25,d0=new s8;d0.moveTo(-O,0),d0.lineTo(h,0),d0.lineTo(h,w0),d0.lineTo(E0,w0),d0.lineTo(E0,0),d0.lineTo(O,0),d0.lineTo(O,q),d0.lineTo(-O,q),d0.closePath();let i0=new y9(d0,{depth:N,bevelEnabled:!1});i0.rotateY(-Math.PI/2);let n0=new y(i0,Q.exteriorShell);n0.position.set(E+N,0,0),n0.castShadow=!0,n0.receiveShadow=!0,n.add(n0);let N8=new v9(d0);$J(N8,-O,K,0,q),N8.rotateY(-Math.PI/2);let U8=new y(N8,Q.interiorWhite);U8.position.set(E-0.008,0,0),U8.castShadow=!0,U8.receiveShadow=!0,n.add(U8);for(let j0 of[h,E0]){let o0=new y(new r(N+0.02,w0,0.04),Q.interiorWhite);o0.position.set(E+N/2,w0/2,j0),o0.castShadow=!0,n.add(o0)}let A8=new y(new r(N+0.02,0.04,f0+0.04),Q.interiorWhite);A8.position.set(E+N/2,w0,I0),A8.castShadow=!0,n.add(A8);let $8=k(f0,w0,1.82,{handleLen:0.65,handleY:1.05});$8.rotation.y=-Math.PI/2,$8.position.set(E+0.14,0,I0),n.add($8);let k0=2,p0=2.6,R8=3.1,X8=E+N,n8=X8+k0/2,P9=new y(new M8(k0+0.24,p0),Q.foyerFloor);P9.rotation.x=-Math.PI/2,P9.position.set(n8-0.12,0.005,I0),P9.receiveShadow=!0,n.add(P9);let $9=new y(new M8(k0+0.24,p0),Q.foyerWall);$9.rotation.x=Math.PI/2,$9.position.set(n8-0.12,R8-0.02,I0),n.add($9);let u9=new y(new M8(p0,R8),Q.foyerWall);u9.rotation.y=-Math.PI/2,u9.position.set(X8+k0-0.02,R8/2,I0),n.add(u9);for(let j0 of[-1,1]){let o0=new y(new M8(k0+0.24,R8),Q.foyerWall);o0.rotation.y=j0<0?0:Math.PI,o0.position.set(n8-0.12,R8/2,I0+j0*(p0/2-0.02)),n.add(o0)}let z8=new y(new r(0.12,R8+0.14,p0+0.24),Q.exteriorShell);z8.position.set(X8+k0+0.06,R8/2,I0),z8.castShadow=!0,n.add(z8);let j8=new y(new r(k0+0.24,0.14,p0+0.24),Q.exteriorShell);j8.position.set(n8,R8+0.07,I0),j8.castShadow=!0,n.add(j8);for(let j0 of[-1,1]){let o0=new y(new r(k0+0.24,R8+0.14,0.12),Q.exteriorShell);o0.position.set(n8,R8/2,I0+j0*(p0/2+0.06)),o0.castShadow=!0,n.add(o0)}let p8=new y(new r(k0+0.24,0.42,p0+0.24),Q.concreteCurb);return p8.position.set(n8,-0.21,I0),p8.castShadow=!0,p8.receiveShadow=!0,n.add(p8),{wallNegX:f,wallPosX:n,wallNegZ:W0,wallPosZ:b8,roofGroup:Z0,ceilingAttachments:T0,rightDynamicWindows:Q0,leftDynamicWindows:G9,blinds:S}}function SF(J,Q){let{length:$,width:K,prosceniumFrontX:Z,stageApronEndX:U,stageHeight:q,wallThick:Y}=m9,W=$/2,N=K/2,X=new m0;X.name="Hall2Stage",J.add(X);let F=Z- -W,E=new y(new r(F,q,K),Q.exteriorShell);E.position.set((-W+Z)/2,q/2,0),E.castShadow=!0,E.receiveShadow=!0,X.add(E);let O=new y(new M8(F,K),Q.stageWalnut);O.rotation.x=-Math.PI/2,O.position.set((-W+Z)/2,q+0.003,0),O.receiveShadow=!0,X.add(O);function V(S,x,f,u,g){let c=new M8(S,x);c.rotateX(-Math.PI/2);let a=c.attributes.position,l=c.attributes.uv;for(let N0=0;N0<a.count;N0++){let H0=f+a.getX(N0),W0=u+a.getZ(N0);l.setXY(N0,(H0+W)/F,(W0+N)/K)}l.needsUpdate=!0;let $0=new y(c,Q.stageWalnut);return $0.position.set(f,g+0.003,u),$0.receiveShadow=!0,$0}let D=U-Z,H=6.04,G=(Z+U)/2,_=new y(new r(D,q,H),Q.stageFasciaWood);_.position.set(G,q/2,0),_.castShadow=!0,_.receiveShadow=!0,X.add(_),X.add(V(D,H,G,0,q));let R=new y(new r(0.055,0.042,H+0.05),Q.stageEdgeTrim);R.position.set(U+0.014,q-0.016,0),R.castShadow=!0,R.receiveShadow=!0,X.add(R);for(let S of[-1,1]){let x=new y(new r(D+0.02,0.042,0.042),Q.stageEdgeTrim);x.position.set(G,q-0.016,S*(H/2+0.008)),x.castShadow=!0,x.receiveShadow=!0,X.add(x)}let k=new y(new r(0.028,0.095,H+0.02),Q.stageEdgeTrim);k.position.set(U+0.014,0.0475,0),k.receiveShadow=!0,X.add(k);let C=new y(new r(0.02,0.065,H),Q.stageEdgeTrim);C.position.set(U+0.01,q-0.072,0),C.receiveShadow=!0,X.add(C);let L=q-0.18;for(let S of[-2.97,-1.5,0,1.5,2.97]){let x=new y(new r(0.022,L,0.075),Q.stageEdgeTrim);x.position.set(U+0.011,0.095+L/2,S),x.castShadow=!0,x.receiveShadow=!0,X.add(x)}let I=6,T=q/I,M=0.28,z=N-3.02;for(let S of[-1,1]){let x=S*(3.02+z/2);for(let f=0;f<I;f++){let u=(f+1)*T,g=U-f*M,c=g-Z,a=new y(new r(c,u,z),Q.stageFasciaWood);a.position.set(Z+c/2,u/2,x),a.castShadow=!0,a.receiveShadow=!0,X.add(a),X.add(V(c,z,Z+c/2,x,u));let l=new y(new r(0.036,0.028,z+0.012),Q.stageEdgeTrim);l.position.set(g+0.006,u-0.011,x),l.castShadow=!0,l.receiveShadow=!0,X.add(l)}}}function jF(J,Q){let{auditoriumHeight:$,backstageHeight:K}=m9,Z=new m0;Z.name="Hall2CeilingFixtures",J.add(Z);let U=new e0(0.135,0.142,0.014,18),q=new e0(0.096,0.104,0.018,16),Y=new h6(0.092,16);function W(D,H,G,_){let R=new y(U,Q.downlightTrim);R.position.set(D,H-0.009,G),Z.add(R);let k=new y(q,Q.darkMetal);k.position.set(D,H-0.012,G),Z.add(k);let C=new y(Y,_);C.rotation.x=Math.PI/2,C.position.set(D,H-0.022,G),Z.add(C)}let N=[-0.65,3.65,7.85],X=[-2.85,0,2.85],F=[];for(let D of N)for(let H of X)W(D,$,H,Q.houseAudLens),F.push({x:D,y:$-0.04,z:H});let E=[-7.85,-4.65],O=[-2.85,0,2.85],V=[];for(let D of E)for(let H of O)W(D,K,H,Q.houseStageLens),V.push({x:D,y:K-0.04,z:H});return{audDownlights:F,bsDownlights:V}}function f5(J,Q=0.018){let $=new m0,K=Q+0.016,Z=new y(new Z6(Q+0.008,0.01,8,18),J.aluminum);Z.scale.set(1,1,1.75),$.add(Z);let U=new y(new r(0.026,0.024,0.036),J.aluminum);U.position.set(K+0.004,0.004,0),$.add(U);let q=new y(new r(0.014,0.056,0.016),J.darkMetal);q.position.set(K+0.028,0.004,0),q.rotation.x=0.35,$.add(q);let Y=0.075,W=new y(new e0(0.009,0.009,Y,10),J.aluminum);return W.position.set(0,-K-Y/2,0),$.add(W),{group:$,pinTipY:-K-Y}}function x5(J,Q,$,K,Z,U,q=18){let Y=new m0;J.add(Y);let W=-K/2,N=0.13,X=0.018,F=new e0(X,X,K,10);F.rotateX(Math.PI/2);for(let[G,_]of[[-N,-N],[N,-N],[-N,N],[N,N]]){let R=new y(F,U.aluminum);R.position.set(Q+G,$+_,0),R.castShadow=!0,Y.add(R)}let E=new A(0,1,0);function O(G,_,R=0.009){let k=new A().subVectors(_,G),C=k.length(),L=new y(new e0(R,R,C,6),U.aluminum);L.position.copy(G).add(_).multiplyScalar(0.5),L.quaternion.setFromUnitVectors(E,k.normalize()),Y.add(L)}let V=K/q;for(let G=0;G<=q;G++){let _=W+G*V;if(G===0||G===q||G%2===0){let R=new A(Q-N,$-N,_),k=new A(Q+N,$-N,_),C=new A(Q+N,$+N,_),L=new A(Q-N,$+N,_);O(R,k,0.011),O(k,C,0.011),O(C,L,0.011),O(L,R,0.011)}if(G<q){let R=_+V,k=G%2===0;O(new A(Q+N,$+(k?-N:N),_),new A(Q+N,$+(k?N:-N),R)),O(new A(Q-N,$+(k?N:-N),_),new A(Q-N,$+(k?-N:N),R)),O(new A(Q+(k?-N:N),$+N,_),new A(Q+(k?N:-N),$+N,R)),O(new A(Q+(k?N:-N),$-N,_),new A(Q+(k?-N:N),$-N,R))}}let D=Math.max(0.08,Z-($+N)),H=Math.min(K*0.42,K/2-0.35);for(let G of[-H,0,H]){let _=new y(new e0(0.015,0.015,D,8),U.darkMetal);_.position.set(Q,$+N+D/2,G),Y.add(_);let R=new y(new r(0.18,0.025,0.18),U.darkMetal);R.position.set(Q,Z-0.014,G),Y.add(R)}return{group:Y,halfBox:N,chordRadius:X}}function yF(J,Q){let $=new m0,K=new y(new e0(0.082,0.082,0.255,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,0.0025),K.castShadow=!0,$.add(K);let Z=new y(new e0(0.082,0.082,0.072,18,1,!0),J.darkMetalDouble);Z.rotation.x=Math.PI/2,Z.position.set(0,0,0.164),Z.castShadow=!0,$.add(Z);let U=new y(new e0(0.088,0.088,0.04,18),J.darkMetal);U.rotation.x=Math.PI/2,U.position.set(0,0,-0.085),$.add(U);let q=new y(new Q7(0.082,16,10,0,Math.PI*2,0,Math.PI/2),J.darkMetal);q.rotation.x=-Math.PI/2,q.position.set(0,0,-0.125),q.castShadow=!0,$.add(q);let Y=new y(new Z6(0.081,0.007,8,20),J.darkMetal);Y.position.set(0,0,0.198),$.add(Y);let W=new y(new Q7(0.074,16,10,0,Math.PI*2,0,Math.PI*0.48),Q);W.rotation.x=Math.PI/2,W.scale.set(1,1,0.34),W.position.set(0,0,0.156),$.add(W);let N=0.202,X=0.195,F=0.018;for(let E of[-1,1]){let O=new y(new r(X,F,0.006),J.darkMetal);O.position.set(0,E*(X/2-F/2),N),$.add(O);let V=new y(new r(F,X,0.006),J.darkMetal);V.position.set(E*(X/2-F/2),0,N),$.add(V);let D=new y(new r(0.028,0.014,0.018),J.aluminum);D.position.set(0,E*(X/2+0.004),N-0.004),$.add(D)}return $}function vF(J,Q){let $=new m0,K=new y(new e0(0.12,0.118,0.125,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,0),K.castShadow=!0,$.add(K);for(let W=0;W<12;W++){let N=W*Math.PI*2/12,X=new y(new r(0.012,0.016,0.11),J.darkMetal);X.position.set(Math.cos(N)*0.122,Math.sin(N)*0.122,-0.004),X.rotation.z=N,$.add(X)}let Z=new y(new e0(0.116,0.095,0.04,16),J.darkMetal);Z.rotation.x=Math.PI/2,Z.position.set(0,0,-0.08),Z.castShadow=!0,$.add(Z);let U=new M8(0.078,0.04);for(let W of[-1,1]){let N=new y(U,J.freeColorBadge);N.position.set(W*0.128,0.018,0.004),N.rotation.y=W>0?Math.PI/2:-Math.PI/2,$.add(N)}let q=new y(new Z6(0.116,0.01,8,22),J.darkMetal);q.position.set(0,0,0.062),$.add(q);let Y=new y(new h6(0.11,20),Q);return Y.position.set(0,0,0.065),$.add(Y),$}function fF(J,Q,$,K){let Z=new m0;Z.name="Hall2TrussesAndLights",J.add(Z);let U=2.35,q=4.58,Y=x5(Z,U,q,6.4,m9.auditoriumHeight,Q,18),W=[-2.4,-0.8,0.8,2.4],N=[],X=U-Y.halfBox,F=q-Y.halfBox;W.forEach((k,C)=>{let L=new m0;L.position.set(X,F,k),Z.add(L);let{group:I,pinTipY:T}=f5(Q,Y.chordRadius);I.rotation.y=Math.PI,L.add(I);let M=-0.145,z=new A(X,F+T+M,k),S=new A(-2.4,2.15,k*0.72),x=new A().subVectors(S,z),f=Math.hypot(x.x,x.z),u=x.clone().normalize();N.push(z.clone().addScaledVector(u,0.25));let g=new m0;g.position.set(0,T,0),g.rotation.y=Math.atan2(x.x,x.z),L.add(g);let c=new y(new r(0.228,0.018,0.024),Q.darkMetal);c.position.set(0,-0.011,0),g.add(c);for(let l of[-1,1]){let $0=new y(new r(0.018,0.145,0.024),Q.darkMetal);$0.position.set(l*0.105,-0.078,0),g.add($0);let N0=new y(new e0(0.021,0.021,0.022,10),Q.darkMetal);N0.rotation.z=Math.PI/2,N0.position.set(l*0.122,M,0),g.add(N0)}let a=yF(Q,$[C]);a.position.set(0,M,0),a.rotation.x=Math.atan2(-x.y,f),g.add(a)});let E=-6.1,O=4.62,V=x5(Z,E,O,6,m9.backstageHeight,Q,18),D=[-2.5,-1.5,-0.5,0.5,1.5,2.5],H=[],G=E+V.halfBox,_=O-V.halfBox;D.forEach((k,C)=>{let L=new m0;L.position.set(G,_,k),Z.add(L);let{group:I,pinTipY:T}=f5(Q,V.chordRadius);L.add(I);let M=-0.175,z=new A(G,_+T+M,k),S=new A(-2.2,1.85,k*0.85),x=new A().subVectors(S,z),f=Math.hypot(x.x,x.z),u=x.clone().normalize();H.push(z.clone().addScaledVector(u,0.14));let g=new m0;g.position.set(0,T,0),g.rotation.y=Math.atan2(x.x,x.z),L.add(g);let c=new y(new r(0.325,0.02,0.026),Q.darkMetal);c.position.set(0,-0.012,0),g.add(c);let a=new y(new r(0.3,0.018,0.024),Q.darkMetal);a.position.set(0,-0.036,-0.058),a.rotation.x=0.25,g.add(a);for(let $0 of[-1,1]){let N0=new y(new r(0.018,0.175,0.026),Q.darkMetal);N0.position.set($0*0.154,-0.095,0),g.add(N0);let H0=new y(new r(0.016,0.155,0.024),Q.darkMetal);H0.position.set($0*0.142,-0.105,-0.028),H0.rotation.x=-0.3,g.add(H0);let W0=new y(new e0(0.028,0.028,0.026,10),Q.darkMetal);W0.rotation.z=Math.PI/2,W0.position.set($0*0.172,M,0),g.add(W0)}let l=vF(Q,K[C]);l.position.set(0,M,0),l.rotation.x=Math.atan2(-x.y,f),g.add(l)});function R(k,C,L){let I=new m0;I.position.set(k,C,0);let T=new y(new r(0.06,0.08,0.06),Q.darkMetal);T.position.set(0,0.09,0),I.add(T);let M=new y(new r(0.11,0.085,0.09),Q.darkMetal);I.add(M);let z=new y(new e0(0.028,0.032,0.055,14),Q.darkMetal);z.rotation.z=Math.PI/2,z.position.set(L*0.075,0,0),I.add(z),Z.add(I)}return R(U-0.11,q-0.22,-1),R(E+0.11,O-0.22,1),{frontTrussX:U,frontTrussY:q,backTrussX:E,backTrussY:O,frontParZs:W,backParZs:D,frontParTips:N,backParTips:H}}function xF(J,Q,$){let K=new m0;K.name="Hall2LedScreen16x9",J.add(K);let Z=m9.stageHeight,U=$.backTrussX,q=4.8,Y=2.7,W=Z+0.032,N=W+Y/2,X=new y(new r(0.11,Y+0.06,q+0.06),Q.darkMetal);X.position.set(U,N,0),X.castShadow=!0,X.receiveShadow=!0,K.add(X);let F=new y(new M8(q,Y),Q.ledScreenOffMat);F.name="Hall2LedDisplayFace",F.rotation.y=Math.PI/2,F.position.set(U+0.058,N,0),K.add(F);let E=U-0.062;for(let G=0;G<=8;G++){let _=-q/2+G*q/8,R=new y(new r(0.025,Y,0.024),Q.exteriorShell);R.position.set(E,N,_),K.add(R)}for(let G=0;G<=5;G++){let _=W+G*Y/5,R=new y(new r(0.025,0.024,q),Q.exteriorShell);R.position.set(E,_,0),K.add(R)}let O=new y(new r(0.09,0.42,0.64),Q.exteriorShell);O.position.set(U-0.1,W+0.55,0),K.add(O);let V=U-0.17,H=W+Y-0.22-Z;for(let G of[-1.85,0,1.85]){let _=new y(new r(0.065,H,0.065),Q.darkMetal);_.position.set(V,Z+H/2,G),_.castShadow=!0,K.add(_);let R=new y(new r(0.62,0.045,0.12),Q.darkMetal);R.position.set(U-0.35,Z+0.0225,G),R.castShadow=!0,K.add(R);for(let T of[Z+0.55,Z+2.15]){let M=new y(new r(0.11,0.04,0.04),Q.darkMetal);M.position.set(U-0.115,T,G),M.castShadow=!0,K.add(M)}let k=new A(V,Z+1.05,G),C=new A(U-0.61,Z+0.04,G),L=new A().subVectors(C,k),I=new y(new r(0.036,L.length(),0.036),Q.darkMetal);I.position.copy(k).add(C).multiplyScalar(0.5),I.quaternion.setFromUnitVectors(new A(0,1,0),L.clone().normalize()),I.castShadow=!0,K.add(I)}return{screenX:U,screenCenterY:N,screenW:q,screenH:Y,displayMesh:F}}var bF=[{id:"warm",label:"Тёплый",r:1,g:0.945,b:0.863},{id:"neutral",label:"Белый",r:1,g:1,b:1},{id:"amber",label:"Янтарь",r:1,g:0.667,b:0.267},{id:"blue",label:"Синий",r:0.231,g:0.486,b:1},{id:"purple",label:"Пурпур",r:0.659,g:0.298,b:1},{id:"teal",label:"Бирюза",r:0.18,g:0.902,b:0.773}],hF=[{id:"off",label:"Выкл",values:[0,0,0,0]},{id:"dim",label:"50%",values:[0.5,0.5,0.5,0.5]},{id:"center",label:"Центр",values:[0.45,1,1,0.45]},{id:"full",label:"100%",values:[1,1,1,1]}],AZ=[{id:"off",label:"Выкл",leds:Array.from({length:6},()=>({dimmer:0,r:0,g:0,b:0,w:1}))},{id:"white",label:"Белый",leds:Array.from({length:6},()=>({dimmer:1,r:0,g:0,b:0,w:1}))},{id:"worship",label:"Поклонение",leds:[{dimmer:1,r:0.1,g:0.25,b:1,w:0.04},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.1,g:0.25,b:1,w:0.04}]},{id:"sunset",label:"Закат",leds:[{dimmer:1,r:0.95,g:0.18,b:0.12,w:0.04},{dimmer:1,r:1,g:0.42,b:0.06,w:0.08},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.36,b:0.14,w:0.06},{dimmer:1,r:0.86,g:0.12,b:0.28,w:0.04}]}],gF=[{id:"chase_wave",label:"Волна"},{id:"chase_runner",label:"Бегущий"},{id:"chase_spectrum",label:"Радуга"},{id:"chase_pulse",label:"Пульс"}],z6=new G8;function pF(J,Q,$,K,Z){let U=Math.max(0,Q)+Math.max(0,Z),q=Math.max(0,$)+Math.max(0,Z)*0.985,Y=Math.max(0,K)+Math.max(0,Z)*0.95,W=Math.max(U,q,Y);if(W<=0.0001)return J.setRGB(0,0,0,G6),0;let N=W>1?1/W:1;return J.setRGB(U*N,q*N,Y*N,G6),Math.min(1.45,Math.min(1,W)+Math.max(0,W-1)*0.22)}function mF(J,Q,$,K){let Z=new U7(16054008,12894392,0.34);J.add(Z);let U=new QJ(16774368,2.1);U.position.set(5,14.5,-19.5),U.target.position.set(0,1,0),U.castShadow=!0,U.shadow.mapSize.set(2048,2048),U.shadow.camera.near=2,U.shadow.camera.far=52,U.shadow.camera.left=-16,U.shadow.camera.right=16,U.shadow.camera.top=16,U.shadow.camera.bottom=-16,U.shadow.bias=-0.0006,U.shadow.normalBias=0.025,J.add(U),J.add(U.target);let q=new QJ(16774890,0.55);q.position.set(16,15,16),q.castShadow=!1,J.add(q);let Y=[];for(let E of Q.audDownlights){let O=new V6(16773596,18,11.5,Math.PI/2.65,0.78,1.55);O.position.set(E.x,E.y,E.z),O.target.position.set(E.x,0,E.z),O.castShadow=!1,O.userData.baseIntensity=18,J.add(O),J.add(O.target),Y.push(O)}let W=[];for(let E of Q.bsDownlights){let O=new V6(16773596,20,12.5,Math.PI/2.65,0.78,1.55);O.position.set(E.x,E.y,E.z),O.target.position.set(E.x,m9.stageHeight,E.z),O.castShadow=!1,O.userData.baseIntensity=20,J.add(O),J.add(O.target),W.push(O)}let N=[];$.frontParZs.forEach((E,O)=>{let V=$.frontParTips?.[O],D=new V6(16770236,54,15.5,Math.PI/7.5,0.56,1.42);if(V)D.position.copy(V);else D.position.set(2.02,4.2,E);D.target.position.set(-2.15,1.35,E*0.78),D.castShadow=!0,D.shadow.mapSize.set(512,512),D.shadow.camera.near=0.35,D.shadow.bias=-0.0006,D.shadow.normalBias=0.025,D.userData.baseIntensity=54,J.add(D),J.add(D.target),N.push(D)});let X=[];$.backParZs.forEach((E,O)=>{let V=$.backParTips?.[O],D=new V6(16776952,34,8.6,Math.PI/5.4,0.78,1.5);if(V)D.position.copy(V);else D.position.set($.backTrussX+0.25,$.backTrussY-0.3,E);if(D.target.position.set(-3.6,1.05,E*0.62),D.castShadow=O===1||O===4,D.castShadow)D.shadow.mapSize.set(512,512),D.shadow.camera.near=0.4,D.shadow.camera.far=10,D.shadow.bias=-0.0005,D.shadow.normalBias=0.025;D.userData.baseIntensity=34,J.add(D),J.add(D.target),X.push(D)});let F=new g6(13687012,7.5,8.5,1.65);return F.position.set(K.screenX+1.85,K.screenCenterY-0.65,0),F.visible=!1,J.add(F),{hemiLight:Z,outdoorSun:U,cutawayFill:q,houseAudLights:Y,houseStageLights:W,frontParLights:N,backLedLights:X,ledScreenLight:F}}var b5={id:"hall-2",name:"Актовый зал",shortName:"Зал 2",subtitle:"Архитектурный разрез · по видеообзору",meta:"19.2×9.0×6.7 м · арка, фермы, LED-экран",badge:"02",iconType:"auditorium",hasWindows:!0,hasLedScreen:!0,hasHdri:!0,hasDmxConsole:!0,frontPresets:hF,backPresets:AZ,backChases:gF,houseColorPresets:bF,fogDensity:0,cameraBounds:{xMin:-9.15,xMax:9.15,zMin:-4.1,zMax:4.1,yMin:0.65,yMaxAud:4.9,yMaxBs:6.3,prosceniumX:-3.1},controls:{minDistance:0.8,maxDistance:52},defaultPreset:"hero",cameraPresets:{hero:{label:"3D-модель",orbit:!0,pos:new A(22,5.1,21.5),target:new A(0.8,2.35,-0.35),fov:34},section:{label:"Разрез",orbit:!0,pos:new A(3.4,3.1,43.5),target:new A(3.4,3.1,0),fov:28},cam1:{label:"Камера 1",pos:new A(7.8,2.05,0),target:new A(-5.5,2.45,0),fov:45},cam2:{label:"Камера 2",pos:new A(3.4,2.05,0),target:new A(-5.6,2.45,0),fov:42},cam3:{label:"Камера 3",pos:new A(4.6,2.1,3.35),target:new A(-4.5,2.3,-0.45),fov:44},cam4:{label:"Камера 4",pos:new A(4.6,2.1,-3.35),target:new A(-4.5,2.3,0.45),fov:44},cam5:{label:"Камера 5",pos:new A(2.05,4.3,0),target:new A(-5.6,1.75,0),fov:50},cam6:{label:"Камера 6",pos:new A(-5.78,4.34,0),target:new A(-0.85,1.05,0),fov:58}},animationShots:[{id:"crane_left",label:"Кран слева",duration:7.5,type:"crane",fromPos:[2.6,1.55,3.45],toPos:[0.9,3.55,2.55],arcOffset:[0.35,0.35,0.35],fromTarget:[-4.2,2.25,-0.35],toTarget:[-4.8,2.35,0.15],fromFov:44,toFov:42},{id:"truss_front",label:"Передняя ферма",duration:4.5,type:"static",fromPos:[2.05,4.3,0],toPos:[2.05,4.3,0],fromTarget:[-5.6,1.75,0],toTarget:[-5.6,1.75,0],fromFov:50,toFov:50},{id:"dolly_rear",label:"Тележка сзади",duration:7.5,type:"dolly",fromPos:[7.95,1.95,-2.55],toPos:[7.95,1.95,2.55],fromTarget:[-4.8,2.35,0.35],toTarget:[-4.8,2.35,-0.35],fromFov:45,toFov:45},{id:"truss_back",label:"Задняя ферма",duration:4.5,type:"static",fromPos:[-5.78,4.34,0],toPos:[-5.78,4.34,0],fromTarget:[-0.85,1.05,0],toTarget:[-0.85,1.05,0],fromFov:58,toFov:58},{id:"crane_right",label:"Кран справа (дальний)",duration:8.5,type:"crane",fromPos:[6.45,1.35,-3.65],toPos:[3.65,4.2,-2.15],arcOffset:[0.45,0.45,-0.45],fromTarget:[-4.4,2.25,0.45],toTarget:[-5,2.35,-0.2],fromFov:46,toFov:42}],build(){let J=AF(),{root:Q,lights:$,materials:K,par64LensMats:Z,freeColorFaceMats:U,wallNegX:q,wallPosX:Y,wallNegZ:W,wallPosZ:N,roofGroup:X,blinds:F,ledMeta:E}=J,O=1.2,V=1.45,D={inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,enabled:!0},H={halfL:m9.length/2,halfW:m9.width/2,wallThick:m9.wallThick,audHeight:m9.auditoriumHeight,bsHeight:m9.backstageHeight,prosceniumX:m9.prosceniumFrontX,centerY:2.5};function G(k,C,L){let I=$.frontParLights[k],T=Z[k],M=Math.max(0,Math.min(1,C)),z=M>0.002;if(I)I.visible=z,I.intensity=z?I.userData.baseIntensity*L*M:0;if(T)if(z)T.color.setHex(16774365),T.emissive.setHex(16765580),T.emissiveIntensity=0.65+3.2*M,T.envMapIntensity=1;else T.color.setHex(2631723),T.emissive.setHex(0),T.emissiveIntensity=0,T.envMapIntensity=0.1}function _(k,C,L){let I=$.backLedLights[k],T=U[k],M=Math.max(0,Math.min(1,C?.dimmer??0)),z=pF(z6,C?.r??0,C?.g??0,C?.b??0,C?.w??0),S=M>0.002&&z>0.002;if(I)if(I.visible=S,S)I.color.copy(z6),I.intensity=I.userData.baseIntensity*L*M*z;else I.intensity=0;if(T)if(S)T.color.setHex(16777215),T.emissive.copy(z6),T.emissiveIntensity=(0.45+1.85*M)*Math.max(0.7,L*0.85);else T.color.setHex(3685442),T.emissive.setHex(0),T.emissiveIntensity=0}function R(k,C,L,I){let T=Math.max(0,Math.min(1,L?.dimmer??0)),M=Math.max(0,Math.min(1,L?.r??1)),z=Math.max(0,Math.min(1,L?.g??0.945)),S=Math.max(0,Math.min(1,L?.b??0.863));z6.setRGB(M,z,S,G6);let x=T>0.002&&M+z+S>0.003;if(k.forEach((f)=>{if(f.visible=x,x)f.color.copy(z6),f.intensity=f.userData.baseIntensity*I*T;else f.intensity=0}),C)if(x)C.color.setHex(16775920),C.emissive.copy(z6),C.emissiveIntensity=0.35+2.25*T;else C.color.setHex(5593180),C.emissive.setHex(0),C.emissiveIntensity=0}return{root:Q,lights:$,materials:K,ledMeta:E,applyState({envMode:k="day_open",screenEnabled:C=!1,screenHasVideo:L=!1,dmxState:I=null}){let T=k==="day_blackout",M=k==="night",z=I?.frontPars||[0,0,0,0],S=I?.backLeds||AZ[0].leds,x={dimmer:0,r:1,g:0.945,b:0.863},f=I?.house,u=f?.aud?f.aud:typeof f?.dimmer==="number"?f:x,g=f?.stage?f.stage:typeof f?.dimmer==="number"?f:x,c=z.reduce((e,w)=>e+Math.max(0,Math.min(1,w??0)),0)/4,a=I?.activeChase?0.85:S.reduce((e,w)=>{let M0=Math.max((w?.r??0)+(w?.w??0),(w?.g??0)+(w?.w??0),(w?.b??0)+(w?.w??0));return e+Math.max(0,Math.min(1,w?.dimmer??0))*Math.min(1,M0)},0)/6,l=Math.max(c,a),$0=(e)=>{return Math.max(0,Math.min(1,e?.r??1))+Math.max(0,Math.min(1,e?.g??0.945))+Math.max(0,Math.min(1,e?.b??0.863))>0.003?Math.max(0,Math.min(1,e?.dimmer??0)):0},N0=$0(u),H0=$0(g),W0=N0*0.65+H0*0.35,i=Math.min(1,l*0.65+W0*0.75),Y0=0.96+W0*0.05,_0,O0,U0,G0;if(k==="day_open")_0=0.24+W0*0.16,O0=0.94+W0*0.1,$.hemiLight.color.setHex(16054008),$.hemiLight.groundColor.setHex(13157564),U0=0.34+W0*0.22,G0=0.44+W0*0.2;else if(T)_0=0.06+W0*0.11,O0=0.36,$.hemiLight.color.setHex(14542060),$.hemiLight.groundColor.setHex(6446938),U0=0.1+W0*0.18,G0=0.2+W0*0.24;else _0=0.07+W0*0.11,O0=0.8,$.hemiLight.color.setHex(9085636),$.hemiLight.groundColor.setHex(4870236),U0=0.1+W0*0.18,G0=0.22+W0*0.22;let c0=1.38-W0*0.42,b0=1.65-W0*0.48,t=1.25-l*0.22;if(O=c0,V=b0,$.hemiLight.intensity=U0,$.cutawayFill.intensity=G0+(1-i)*0.06,T)$.outdoorSun.visible=!1,$.outdoorSun.intensity=0;else if(M)$.outdoorSun.visible=!0,$.outdoorSun.color.setHex(8168668),$.outdoorSun.intensity=0.2;else $.outdoorSun.visible=!0,$.outdoorSun.color.setHex(16774368),$.outdoorSun.intensity=1.85+W0*0.35;for(let e of F)e.fabricMesh.visible=T,e.bottomBar.position.y=T?e.closedBarY:e.openBarY,e.bottomBar.updateMatrix();if(M)K.foyerWall.color.setHex(13160152),K.foyerWall.emissive.setHex(3818064),K.foyerWall.emissiveIntensity=0.12;else if(T)K.foyerWall.color.setHex(14474968),K.foyerWall.emissive.setHex(16774368),K.foyerWall.emissiveIntensity=0.18;else K.foyerWall.color.setHex(15855593),K.foyerWall.emissive.setHex(16775146),K.foyerWall.emissiveIntensity=0.28;R($.houseAudLights,K.houseAudLens,u,t),R($.houseStageLights,K.houseStageLens,g,t);for(let e=0;e<4;e++)G(e,z[e]??0,c0);if(!I?.activeChase)for(let e=0;e<6;e++)_(e,S[e]||AZ[0].leds[e],b0);if(!C)E.displayMesh.material=K.ledScreenOffMat,$.ledScreenLight.visible=!1,$.ledScreenLight.intensity=0;else if(!L)E.displayMesh.material=K.ledScreenStandbyMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=3.5;else E.displayMesh.material=K.ledScreenHoleMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=7.5;return{exposure:Y0,envIntensity:_0,backgroundIntensity:O0,hdriKey:M?"night":"day",hdriRotationY:M?0.35:-0.65}},applyChase(k,C){let L=V;if(k==="chase_wave")for(let I=0;I<6;I++){let T=C*2.1-I*0.65,M=0.5+0.5*Math.sin(T);_(I,{dimmer:0.35+0.65*M,r:0.08+0.52*M,g:0.25+0.22*(1-M),b:1,w:0.05+0.12*M},L)}else if(k==="chase_runner"){let I=(C*2.8%6+6)%6;for(let T=0;T<6;T++){let M=Math.min(Math.abs(T-I),6-Math.abs(T-I)),z=Math.max(0.08,1-M*0.65);_(T,{dimmer:z,r:1,g:0.48*z+0.12,b:0.08,w:0.45*z*z},L)}}else if(k==="chase_spectrum")for(let I=0;I<6;I++){let T=((C*0.18+I/6)%1+1)%1;z6.setHSL(T,0.92,0.52),_(I,{dimmer:1,r:z6.r,g:z6.g,b:z6.b,w:0.04},L)}else if(k==="chase_pulse"){let I=0.5+0.5*Math.sin(C*2.2),T=0.5+0.5*Math.sin(C*2.2+Math.PI);for(let M=0;M<6;M++){let z=M%2===0?I:T;_(M,{dimmer:0.35+0.65*z,r:0.92*z+0.08,g:0.25*(1-z),b:0.95*(1-z)+0.18,w:0.18*z},L)}}},updateVisibility(k){let C=O$(k,H,!0),L=C.negZ!==W.visible||C.posZ!==N.visible||C.posX!==Y.visible||C.negX!==q.visible||C.roof!==X.visible;if(q.visible=C.negX,Y.visible=C.posX,W.visible=C.negZ,N.visible=C.posZ,X.visible=C.roof,$.cutawayFill){if($.cutawayFill.visible=!C.inside,!C.inside)$.cutawayFill.position.set(C.nx*16,15,C.nz*16)}return D={inside:C.inside,posX:C.posX,negX:C.negX,posZ:C.posZ,negZ:C.negZ,roof:C.roof,enabled:!0},L},getCutawayState(){return{...D}},dispose(){H$(Q)}}}};var KJ=[y5,b5];function h5(J){return KJ.find((Q)=>Q.id===J)||KJ[0]}var p6=100,uF=380,g5="20261231-hall2-section-all-off",dF={day:`./assets/hdri/day.hdr?v=${g5}`,night:`./assets/hdri/night.hdr?v=${g5}`},E7=14,F7=75;function lF(J){if(J==="auditorium")return`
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
  `}function TZ(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function cF(J){if(!J)return 0;if(/^\d+$/.test(J))return parseInt(J,10);let Q=0,$=J.match(/(\d+)h/i),K=J.match(/(\d+)m/i),Z=J.match(/(\d+)s/i);if($)Q+=parseInt($[1],10)*3600;if(K)Q+=parseInt(K[1],10)*60;if(Z)Q+=parseInt(Z[1],10);return Q}function p5(J){let Q=(J||"").trim();if(!Q)return null;if(/^[A-Za-z0-9_-]{11}$/.test(Q))return{videoId:Q,startSeconds:0};let $;try{$=new URL(Q.startsWith("http://")||Q.startsWith("https://")?Q:`https://${Q}`)}catch{return null}let K=$.hostname.replace(/^www\./i,"").toLowerCase(),Z=cF($.searchParams.get("t")||$.searchParams.get("start")),U="";if(K==="youtu.be")U=$.pathname.split("/").filter(Boolean)[0]||"";else if(K==="youtube.com"||K==="m.youtube.com"||K==="music.youtube.com"||K==="youtube-nocookie.com")if($.pathname==="/watch")U=$.searchParams.get("v")||"";else{let q=$.pathname.split("/").filter(Boolean);if(q.length>=2&&["embed","live","shorts","v"].includes(q[0]))U=q[1]}if(!/^[A-Za-z0-9_-]{11}$/.test(U))return null;return{videoId:U,startSeconds:Z}}function m5(J){return 1-Math.pow(1-J,3)}function nF(J){return-(Math.cos(Math.PI*J)-1)/2}function sF(J,Q,$){let K=(Z)=>Math.max(0,Math.min(255,Math.round(Z*255)));return"#"+[K(J),K(Q),K($)].map((Z)=>Z.toString(16).padStart(2,"0")).join("")}function u5(J){let Q=(J?.backPresets||[]).find((K)=>K.id==="off")||J?.backPresets?.[0],$=J?.houseColorPresets?.[0]||{r:1,g:0.945,b:0.863};return{frontPreset:"off",backPreset:Q?.id||"off",activeChase:null,chaseStartTime:0,chaseFrozen:!1,chaseFrozenSec:0,frontTarget:"all",backTarget:"all",houseTarget:"all",frontPars:[0,0,0,0],backLeds:Q?Q.leds.map((K)=>({...K})):Array.from({length:6},()=>({dimmer:0,r:0,g:0,b:0,w:1})),house:{aud:{dimmer:0,r:$.r,g:$.g,b:$.b},stage:{dimmer:0,r:$.r,g:$.g,b:$.b}}}}function d5(){return{stageDimmer:0,houseDimmer:0}}function iF(J){if(J==="worship")return"stage";if(J==="inspect")return"house";if(J==="studio")return"both";return null}function l5(){let J=document.getElementById("scene-canvas"),Q=document.getElementById("css3d-layer"),$=document.getElementById("camera-cut-veil");if(!J){TZ("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let K;try{K=new zZ({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1})}catch(j){TZ(`Ваш браузер не поддерживает WebGL: ${j?.message||j}`);return}K.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),K.setSize(window.innerWidth,window.innerHeight),K.setClearColor(723981,1),K.outputColorSpace=G6,K.toneMapping=yQ,K.shadowMap.enabled=!0,K.shadowMap.type=BQ,K.shadowMap.autoUpdate=!1,K.shadowMap.needsUpdate=!0;let Z=new kJ,U=new m7(723981,0.022);Z.background=null,Z.fog=U;let q=new kJ,Y=new F9(33,window.innerWidth/window.innerHeight,0.1*p6,180*p6),W=Q?new PZ({element:Q}):null;if(W)W.setSize(window.innerWidth,window.innerHeight);let N=new a7(K),X=N.fromScene(new LZ,0.04).texture;Z.environment=X,N.dispose();let F=new BZ,E={day:null,night:null},O={day:null,night:null},V="day",D=-0.65,H=1;function G(){if(!g0)return;if(g0.hasHdri){Z.fog=null;let j=E[V];if(j){if(Z.environment=j,Z.background=j,Z.backgroundIntensity=H,Z.backgroundRotation)Z.backgroundRotation.y=D;if(Z.environmentRotation)Z.environmentRotation.y=D}else Z.environment=X,Z.background=null,_(V)}else{if(Z.fog=U,Z.fog.density=g0.fogDensity??0.022,Z.environment=X,Z.background=null,Z.backgroundRotation)Z.backgroundRotation.y=0;if(Z.environmentRotation)Z.environmentRotation.y=0}}function _(j){if(E[j])return Promise.resolve(E[j]);if(O[j])return O[j];let b=dF[j];if(!b)return Promise.resolve(null);return O[j]=new Promise((d)=>{F.load(b,(B0)=>{if(B0.mapping=iJ,E[j]=B0,g0?.hasHdri&&V===j)G(),K.shadowMap.needsUpdate=!0,H8(3);d(B0)},void 0,(B0)=>{console.warn(`Failed to load HDRI "${j}"`,B0),O[j]=null,d(null)})}),O[j]}let R=new F9(33,window.innerWidth/window.innerHeight,0.1,180);R.rotation.order="YXZ";let k=new IZ(R,J);k.enableDamping=!0,k.dampingFactor=0.08,k.rotateSpeed=0.72,k.zoomSpeed=0.85,k.panSpeed=0.7,k.maxPolarAngle=Math.PI*0.5,k.autoRotate=!1;let C=document.getElementById("hall-title"),L=document.getElementById("hall-subtitle"),I=document.getElementById("hall-count-label"),T=document.getElementById("hall-menu-count"),M=document.getElementById("btn-hall-menu"),z=document.getElementById("hall-menu"),S=document.getElementById("hall-menu-list"),x=document.getElementById("hall-switcher"),f=document.getElementById("camera-preset-grid"),u=document.getElementById("section-windows"),g=document.querySelectorAll("[data-env-mode]"),c=document.getElementById("section-dmx"),a=document.querySelectorAll("[data-dmx-tab]"),l=document.querySelectorAll("[data-dmx-pane]"),$0=document.getElementById("dot-front"),N0=document.getElementById("dot-back"),H0=document.getElementById("dot-house"),W0=document.getElementById("front-presets-grid"),i=document.getElementById("back-presets-grid"),Y0=document.getElementById("back-chases-grid"),_0=document.getElementById("front-par-selector"),O0=document.getElementById("back-led-selector"),U0=document.getElementById("house-group-selector"),G0=document.getElementById("slider-front-dim"),c0=document.getElementById("val-front-dim"),b0=document.getElementById("slider-back-dim"),t=document.getElementById("val-back-dim"),e=document.getElementById("slider-back-r"),w=document.getElementById("val-back-r"),M0=document.getElementById("slider-back-g"),F0=document.getElementById("val-back-g"),y0=document.getElementById("slider-back-b"),Q0=document.getElementById("val-back-b"),l0=document.getElementById("slider-back-w"),L0=document.getElementById("val-back-w"),h0=document.querySelectorAll("[data-house-dim]"),v=document.getElementById("slider-house-dim"),B=document.getElementById("val-house-dim"),s=document.getElementById("house-color-presets"),q0=document.getElementById("slider-house-r"),X0=document.getElementById("val-house-r"),J0=document.getElementById("slider-house-g"),s0=document.getElementById("val-house-g"),P0=document.getElementById("slider-house-b"),A0=document.getElementById("val-house-b"),a0=document.getElementById("section-simple-lights"),z0=document.querySelectorAll("[data-simple-stage]"),C0=document.getElementById("slider-simple-stage"),q8=document.getElementById("val-simple-stage"),r0=document.querySelectorAll("[data-simple-house]"),x0=document.getElementById("slider-simple-house"),K8=document.getElementById("val-simple-house"),t0=document.getElementById("section-led-screen"),k8=document.querySelectorAll("[data-screen-power]"),p=document.getElementById("screen-controls"),D0=document.getElementById("led-url-form"),K0=document.getElementById("led-youtube-url"),Z0=document.getElementById("led-playback-row"),T0=document.getElementById("btn-led-playpause"),S0=document.getElementById("btn-led-mute"),Q8=document.getElementById("led-url-status"),B8=document.getElementById("aspect-mask-overlay"),S8=document.getElementById("camera-rig-dock"),F8=document.getElementById("rig-fov-slider"),O9=document.getElementById("rig-fov-val"),Y9=document.getElementById("btn-rig-reset"),k6=document.querySelectorAll("[data-rig-action]"),b8=document.getElementById("hud-footer"),H9=document.getElementById("anim-status-pill"),C9=document.getElementById("anim-status-text"),_6=document.getElementById("btn-reset"),e8=document.getElementById("btn-toggle-panel"),J9=document.getElementById("control-panel"),g0=null,y8=null,N9="hero",f8="orbit",b9="day_open",V0=u5(null),Q9=d5(),c8=!1,G9=null,P=0,m=!0,o=!0,n=null,h=null,E0=null,I0=null,f0=null,w0=0,d0=0,i0=!1,n0=0,N8=0,U8=null,A8=0,$8=null,k0={active:!1,frozen:!1,shotIndex:0,shotStartTime:0,fadeStartTime:-1},p0=null,R8=!1,X8=0,n8=0,P9=!1,$9=14,u9=new A,z8=new A,j8=new A,p8=new A,j0=new A,o0=new A,_8=new A(0,1,0);function H8(j=2){if(X8=Math.max(X8,j),p0===null)p0=requestAnimationFrame(z$)}function D9(){if(!y8)return;if(y8.updateVisibility(R.position))K.shadowMap.needsUpdate=!0}function W9(j){if(!z||!M)return;z.classList.toggle("is-closed",!j),M.setAttribute("aria-expanded",String(j))}function d9(j){if($)$.style.opacity=j>0.004?j.toFixed(3):"0"}function M9(j,b=""){if(!Q8)return;Q8.textContent=j,Q8.classList.toggle("is-error",b==="error"),Q8.classList.toggle("is-ok",b==="ok")}function S9(){return Boolean(y8?.applyChase&&g0?.hasDmxConsole&&V0.activeChase&&!V0.chaseFrozen)}function m8(){let j=Math.round(R.fov);if(F8)F8.value=String((E7+F7-R.fov).toFixed(1));if(O9)O9.textContent=`${j}°`}function i8(){let j=f8==="camera"&&!k0.active,b=f8==="camera"||k0.active;if(k.enabled=!j&&!k0.active,J.classList.toggle("is-camera-mode",j),B8)B8.classList.toggle("is-hidden",!b);if(S8)S8.classList.toggle("is-hidden",!j);if(b8)b8.classList.toggle("is-hidden",j||k0.active);m8()}function X9(j,b){if(j8.subVectors(b,j),j8.lengthSq()<0.00000001)return;j8.normalize(),d0=T8.clamp(Math.asin(T8.clamp(j8.y,-0.99,0.99)),-1.25,1.25),w0=Math.atan2(-j8.x,-j8.z)}function o8(){R.rotation.order="YXZ",R.rotation.set(d0,w0,0),j0.set(0,0,-1).applyEuler(R.rotation).normalize(),k.target.copy(R.position).addScaledVector(j0,5),R.updateMatrixWorld()}function V9(j){let b=g0?.cameraBounds;if(!b)return;j.x=T8.clamp(j.x,b.xMin,b.xMax),j.z=T8.clamp(j.z,b.zMin,b.zMax);let d=j.x<b.prosceniumX?b.yMaxBs:b.yMaxAud;j.y=T8.clamp(j.y,b.yMin,d)}function z9(j,b){if(!j||f8!=="camera"||k0.active)return;let d=2.4,B0=1.65,J8=0.95,x8=0.72,d8=24;j0.set(-Math.sin(w0),0,-Math.cos(w0)).normalize(),o0.crossVectors(j0,_8).normalize();let Z8=!1;if(j==="forward")R.position.addScaledVector(j0,d*b),V9(R.position),Z8=!0;else if(j==="back")R.position.addScaledVector(j0,-d*b),V9(R.position),Z8=!0;else if(j==="left")R.position.addScaledVector(o0,-d*b),V9(R.position),Z8=!0;else if(j==="right")R.position.addScaledVector(o0,d*b),V9(R.position),Z8=!0;else if(j==="up")R.position.y+=B0*b,V9(R.position),Z8=!0;else if(j==="down")R.position.y-=B0*b,V9(R.position),Z8=!0;else if(j==="pan_left")w0+=J8*b,Z8=!0;else if(j==="pan_right")w0-=J8*b,Z8=!0;else if(j==="tilt_up")d0=T8.clamp(d0+x8*b,-1.25,1.25),Z8=!0;else if(j==="tilt_down")d0=T8.clamp(d0-x8*b,-1.25,1.25),Z8=!0;else if(j==="zoom_in")R.fov=T8.clamp(R.fov-d8*b,E7,F7),R.updateProjectionMatrix(),m8(),Z8=!0;else if(j==="zoom_out")R.fov=T8.clamp(R.fov+d8*b,E7,F7),R.updateProjectionMatrix(),m8(),Z8=!0;if(Z8)o8(),D9(),u8(),H8(2)}function Y6(){if(h){try{h.src="about:blank"}catch{}h=null}if(n)q.remove(n),n=null}function u8(){if(!n)return;let j=y8?.ledMeta,b=Boolean(c8&&G9&&j)&&R.position.x>j.screenX+0.05;n.visible=b}function N6(){let j=y8?.ledMeta;if(!W||!j||!c8||!G9){Y6();return}let b=P>0?`&start=${P}`:"",d=`https://www.youtube.com/embed/${G9}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${G9}&enablejsapi=1${b}`;if(n&&h&&h.dataset.embedUrl===d){u8();return}Y6();let B0=document.createElement("div");B0.style.width="960px",B0.style.height="540px",B0.style.background="#05070a",B0.style.overflow="hidden",B0.style.pointerEvents="none";let J8=document.createElement("iframe");J8.style.width="960px",J8.style.height="540px",J8.style.border="0",J8.style.display="block",J8.style.pointerEvents="none",J8.dataset.embedUrl=d,J8.src=d,J8.setAttribute("title","LED Screen YouTube Video"),J8.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),J8.setAttribute("allow","accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"),J8.setAttribute("allowfullscreen",""),B0.appendChild(J8);let x8=new CZ(B0);x8.position.set((j.screenX+0.058)*p6,j.screenCenterY*p6,0),x8.rotation.y=Math.PI/2;let d8=j.screenW*p6/960,Z8=j.screenH*p6/540;x8.scale.set(d8,Z8,1),q.add(x8),n=x8,h=J8,m=!0,o=!0,o9(),u8()}function k9(j){if(!h||!h.contentWindow)return;try{h.contentWindow.postMessage(JSON.stringify({event:"command",func:j,args:[]}),"*")}catch{}}function o9(){if(T0)T0.textContent=m?"Пауза":"Пуск",T0.classList.toggle("active",!m);if(S0)S0.textContent=o?"Звук: Выкл":"Звук: Вкл",S0.classList.toggle("active",!o)}function I6(){if(k8.forEach((j)=>{let b=j.getAttribute("data-screen-power")==="on";j.classList.toggle("active",b===c8)}),p)p.classList.toggle("is-hidden",!c8);if(Z0)Z0.classList.toggle("is-hidden",!(c8&&G9));o9()}function W6(){g.forEach((j)=>{j.classList.toggle("active",j.getAttribute("data-env-mode")===b9)})}function m6(j){a.forEach((b)=>{let d=b.getAttribute("data-dmx-tab")===j;b.classList.toggle("active",d),b.setAttribute("aria-selected",String(d))}),l.forEach((b)=>{b.classList.toggle("is-hidden",b.getAttribute("data-dmx-pane")!==j)})}function ZJ(){if(!g0)return;let j=Boolean(g0.hasDmxConsole);if(c)c.classList.toggle("is-hidden",!j);if(a0)a0.classList.toggle("is-hidden",j);if(!j){a9();return}if(W0)W0.innerHTML="",(g0.frontPresets||[]).forEach((b)=>{let d=document.createElement("button");d.type="button",d.className="chip",d.setAttribute("data-front-preset",b.id),d.textContent=b.label,d.addEventListener("click",()=>UJ(b.id)),W0.appendChild(d)});if(i)i.innerHTML="",(g0.backPresets||[]).forEach((b)=>{let d=document.createElement("button");d.type="button",d.className="chip",d.setAttribute("data-back-preset",b.id),d.textContent=b.label,d.addEventListener("click",()=>B6(b.id)),i.appendChild(d)});if(Y0)Y0.innerHTML="",(g0.backChases||[]).forEach((b)=>{let d=document.createElement("button");d.type="button",d.className="chip chip-anim",d.setAttribute("data-back-chase",b.id),d.textContent=b.label,d.addEventListener("click",()=>l9(b.id)),Y0.appendChild(d)});if(_0)_0.innerHTML="",["all",0,1,2,3].forEach((b)=>{let d=document.createElement("button");d.type="button",d.className="fixture-chip",d.setAttribute("data-front-target",String(b)),d.textContent=b==="all"?"Все":String(b+1),d.addEventListener("click",()=>{V0.frontTarget=b,_9()}),_0.appendChild(d)});if(O0)O0.innerHTML="",["all",0,1,2,3,4,5].forEach((b)=>{let d=document.createElement("button");d.type="button",d.className="fixture-chip",d.setAttribute("data-back-target",String(b)),d.textContent=b==="all"?"Все":String(b+1),d.addEventListener("click",()=>{V0.backTarget=b,_9()}),O0.appendChild(d)});if(U0)U0.innerHTML="",I0=null,f0=null,[{id:"all",label:"Все"},{id:"aud",label:"Зал",dotId:"dot-house-aud"},{id:"stage",label:"Сцена",dotId:"dot-house-stage"}].forEach((b)=>{let d=document.createElement("button");if(d.type="button",d.className=b.dotId?"fixture-chip fixture-chip-dot":"fixture-chip",d.setAttribute("data-house-target",b.id),b.dotId){let B0=document.createElement("span");B0.className="tab-dot",B0.id=b.dotId,B0.setAttribute("aria-hidden","true"),d.appendChild(B0);let J8=document.createElement("span");if(J8.textContent=b.label,d.appendChild(J8),b.id==="aud")I0=B0;if(b.id==="stage")f0=B0}else d.textContent=b.label;d.addEventListener("click",()=>{V0.houseTarget=b.id,_9()}),U0.appendChild(d)});if(s)s.innerHTML="",(g0.houseColorPresets||[]).forEach((b)=>{let d=document.createElement("button");d.type="button",d.className="swatch-btn",d.setAttribute("data-house-color",b.id),d.innerHTML=`<span class="swatch-dot" style="background:${sF(b.r,b.g,b.b)}"></span><span>${b.label}</span>`,d.addEventListener("click",()=>{u6({r:b.r,g:b.g,b:b.b})}),s.appendChild(d)});_9()}function _9(){if(!g0?.hasDmxConsole)return;let j=V0.frontPars.some((D8)=>D8>0.002),b=Boolean(V0.activeChase)||V0.backLeds.some((D8)=>(D8.dimmer??0)>0.002&&(D8.r??0)+(D8.g??0)+(D8.b??0)+(D8.w??0)>0.002),d=V0.house.aud,B0=V0.house.stage,J8=(d.dimmer??0)>0.002&&(d.r??0)+(d.g??0)+(d.b??0)>0.003,x8=(B0.dimmer??0)>0.002&&(B0.r??0)+(B0.g??0)+(B0.b??0)>0.003,d8=J8||x8;if($0)$0.classList.toggle("is-on",j);if(N0)N0.classList.toggle("is-on",b);if(H0)H0.classList.toggle("is-on",d8);if(I0)I0.classList.toggle("is-on",J8);if(f0)f0.classList.toggle("is-on",x8);W0?.querySelectorAll("[data-front-preset]").forEach((D8)=>{D8.classList.toggle("active",D8.getAttribute("data-front-preset")===V0.frontPreset)}),i?.querySelectorAll("[data-back-preset]").forEach((D8)=>{D8.classList.toggle("active",!V0.activeChase&&D8.getAttribute("data-back-preset")===V0.backPreset)}),Y0?.querySelectorAll("[data-back-chase]").forEach((D8)=>{D8.classList.toggle("active",D8.getAttribute("data-back-chase")===V0.activeChase)}),_0?.querySelectorAll("[data-front-target]").forEach((D8)=>{D8.classList.toggle("active",D8.getAttribute("data-front-target")===String(V0.frontTarget))});let Z8=V0.frontTarget==="all"?Math.round(V0.frontPars.reduce((D8,V7)=>D8+V7,0)/Math.max(1,V0.frontPars.length)*100):Math.round((V0.frontPars[V0.frontTarget]??0)*100);if(G0)G0.value=String(Z8);if(c0)c0.textContent=`${Z8}%`;O0?.querySelectorAll("[data-back-target]").forEach((D8)=>{D8.classList.toggle("active",D8.getAttribute("data-back-target")===String(V0.backTarget))});let A9=V0.backTarget==="all"?0:V0.backTarget,r9=V0.backLeds[A9]||{dimmer:0,r:0,g:0,b:0,w:1},G7=Math.round((r9.dimmer??0)*100),t9=Math.round((r9.r??0)*255),jZ=Math.round((r9.g??0)*255),yZ=Math.round((r9.b??0)*255),vZ=Math.round((r9.w??0)*255);if(b0)b0.value=String(G7);if(t)t.textContent=`${G7}%`;if(e)e.value=String(t9);if(w)w.textContent=String(t9);if(M0)M0.value=String(jZ);if(F0)F0.textContent=String(jZ);if(y0)y0.value=String(yZ);if(Q0)Q0.textContent=String(yZ);if(l0)l0.value=String(vZ);if(L0)L0.textContent=String(vZ);let D7=V0.houseTarget||"all";U0?.querySelectorAll("[data-house-target]").forEach((D8)=>{D8.classList.toggle("active",D8.getAttribute("data-house-target")===D7)});let $Q=D7==="all"?[d,B0]:[V0.house[D7]||d],t5=D7==="all"?((d.dimmer??0)+(B0.dimmer??0))/2:$Q[0].dimmer??0,k$=D7==="all"?J8||!x8?d:B0:$Q[0],fZ=Math.round(t5*100),xZ=Math.round((k$.r??1)*255),bZ=Math.round((k$.g??0.945)*255),hZ=Math.round((k$.b??0.863)*255);if(v)v.value=String(fZ);if(B)B.textContent=`${fZ}%`;if(q0)q0.value=String(xZ);if(X0)X0.textContent=String(xZ);if(J0)J0.value=String(bZ);if(s0)s0.textContent=String(bZ);if(P0)P0.value=String(hZ);if(A0)A0.textContent=String(hZ);h0.forEach((D8)=>{let V7=parseFloat(D8.getAttribute("data-house-dim")||"0"),TJ=$Q.every((_$)=>Math.abs((_$.dimmer??0)-V7)<0.02);D8.classList.toggle("active",TJ)}),s?.querySelectorAll("[data-house-color]").forEach((D8)=>{let V7=D8.getAttribute("data-house-color"),TJ=(g0.houseColorPresets||[]).find((R7)=>R7.id===V7),_$=TJ&&$Q.every((R7)=>Math.abs(TJ.r-R7.r)<0.015&&Math.abs(TJ.g-R7.g)<0.015&&Math.abs(TJ.b-R7.b)<0.015);D8.classList.toggle("active",Boolean(_$))})}function a9(){let j=Math.round((Q9.stageDimmer??0)*100),b=Math.round((Q9.houseDimmer??0)*100);if(C0)C0.value=String(j);if(q8)q8.textContent=`${j}%`;if(x0)x0.value=String(b);if(K8)K8.textContent=`${b}%`;z0.forEach((d)=>{let B0=parseFloat(d.getAttribute("data-simple-stage")||"0");d.classList.toggle("active",Math.abs(Q9.stageDimmer-B0)<0.02)}),r0.forEach((d)=>{let B0=parseFloat(d.getAttribute("data-simple-house")||"0");d.classList.toggle("active",Math.abs(Q9.houseDimmer-B0)<0.02)})}function a8({rebuildShadows:j=!0}={}){if(!g0||!y8)return;let b=Boolean(c8&&G9&&g0.hasLedScreen),d=g0.hasDmxConsole?y8.applyState({envMode:b9,screenEnabled:Boolean(c8&&g0.hasLedScreen),screenHasVideo:b,dmxState:V0}):y8.applyState({stageDimmer:Q9.stageDimmer,houseDimmer:Q9.houseDimmer});if(d){if(K.toneMappingExposure=d.exposure,Z.environmentIntensity=d.envIntensity,g0.hasHdri)V=d.hdriKey||"day",D=d.hdriRotationY??0,H=d.backgroundIntensity??1;G()}if(V0.activeChase&&y8.applyChase&&g0.hasDmxConsole){let B0=V0.chaseFrozen?V0.chaseFrozenSec:(performance.now()-V0.chaseStartTime)/1000;y8.applyChase(V0.activeChase,B0)}if(N6(),I6(),j)K.shadowMap.needsUpdate=!0;H8(3)}function UJ(j){let b=(g0?.frontPresets||[]).find((d)=>d.id===j);if(!b)return;V0.frontPreset=b.id,V0.frontPars=[...b.values],_9(),a8({rebuildShadows:!1})}function L6(j,b){let d=T8.clamp(b,0,1);if(V0.frontPreset=null,j==="all")V0.frontPars=[d,d,d,d];else{let B0=Math.max(0,Math.min(3,Number(j)));V0.frontPars[B0]=d}_9(),a8({rebuildShadows:!1})}function B6(j){let b=(g0?.backPresets||[]).find((d)=>d.id===j);if(!b)return;V0.backPreset=b.id,V0.activeChase=null,V0.chaseFrozen=!1,V0.backLeds=b.leds.map((d)=>({...d})),_9(),a8({rebuildShadows:!1})}function l9(j,b=!1,d=null){if(!j){V0.activeChase=null,V0.chaseFrozen=!1,_9(),a8({rebuildShadows:!1});return}if(V0.activeChase===j&&!b&&d===null){V0.activeChase=null,V0.chaseFrozen=!1,_9(),a8({rebuildShadows:!1});return}V0.backPreset=null,V0.activeChase=j,V0.chaseFrozen=Boolean(b),V0.chaseFrozenSec=d!==null?d:0,V0.chaseStartTime=d!==null?performance.now()-d*1000:performance.now(),_9(),a8({rebuildShadows:!1})}function t7(j,b){V0.backPreset=null,V0.activeChase=null,V0.chaseFrozen=!1;let d=(B0)=>{if(b.dimmer!==void 0)B0.dimmer=T8.clamp(b.dimmer,0,1);if(b.r!==void 0)B0.r=T8.clamp(b.r,0,1);if(b.g!==void 0)B0.g=T8.clamp(b.g,0,1);if(b.b!==void 0)B0.b=T8.clamp(b.b,0,1);if(b.w!==void 0)B0.w=T8.clamp(b.w,0,1)};if(j==="all")V0.backLeds.forEach(d);else{let B0=Math.max(0,Math.min(5,Number(j)));d(V0.backLeds[B0])}_9(),a8({rebuildShadows:!1})}function u6(j,b=null){let d=b||V0.houseTarget||"all",B0=(J8)=>{if(j.dimmer!==void 0)J8.dimmer=T8.clamp(j.dimmer,0,1);if(j.r!==void 0)J8.r=T8.clamp(j.r,0,1);if(j.g!==void 0)J8.g=T8.clamp(j.g,0,1);if(j.b!==void 0)J8.b=T8.clamp(j.b,0,1)};if(d==="all")B0(V0.house.aud),B0(V0.house.stage);else if(d==="aud"||d==="stage")B0(V0.house[d]);_9(),a8({rebuildShadows:!1})}function O7(j){if(j.stageDimmer!==void 0)Q9.stageDimmer=T8.clamp(j.stageDimmer,0,1);if(j.houseDimmer!==void 0)Q9.houseDimmer=T8.clamp(j.houseDimmer,0,1);a9(),a8({rebuildShadows:!1})}function e7(){if(!f)return;if(f.querySelectorAll("[data-camera]").forEach((j)=>{let b=!k0.active&&j.getAttribute("data-camera")===N9;j.classList.toggle("active",b)}),E0)E0.classList.toggle("active",k0.active),E0.setAttribute("aria-pressed",String(k0.active))}function D$(){if(!H9||!C9)return;let j=g0?.animationShots||[];if(!k0.active||j.length===0){H9.classList.add("is-hidden");return}let b=j[k0.shotIndex%j.length];C9.textContent=`${b.label} (${k0.shotIndex%j.length+1}/${j.length})`,H9.classList.remove("is-hidden")}function d6({clearVeil:j=!0}={}){if(!k0.active)return;if(k0.active=!1,k0.frozen=!1,k0.fadeStartTime=-1,j)d9(0);D$(),e7(),i8()}function V$(j){let b=g0?.animationShots;if(!b||b.length===0){d6();return}let d=b[k0.shotIndex%b.length],B0=Math.max(1000,(d.duration||6)*1000),J8=j-k0.shotStartTime;if(J8>=B0)k0.shotIndex=(k0.shotIndex+1)%b.length,k0.shotStartTime=j,k0.fadeStartTime=j,d=b[k0.shotIndex],J8=0,D$();let x8=Math.max(1000,(d.duration||6)*1000),d8=Math.min(1,Math.max(0,J8/x8)),Z8=d.type==="static"?0:nF(d8);if(j8.set(d.fromPos[0],d.fromPos[1],d.fromPos[2]),p8.set(d.toPos[0],d.toPos[1],d.toPos[2]),R.position.lerpVectors(j8,p8,Z8),d.arcOffset){let t9=Math.sin(Math.PI*d8);R.position.x+=d.arcOffset[0]*t9,R.position.y+=d.arcOffset[1]*t9,R.position.z+=d.arcOffset[2]*t9}j8.set(d.fromTarget[0],d.fromTarget[1],d.fromTarget[2]),p8.set(d.toTarget[0],d.toTarget[1],d.toTarget[2]),k.target.lerpVectors(j8,p8,Z8);let A9=d.fromFov+(d.toFov-d.fromFov)*Z8;if(Math.abs(A9-R.fov)>0.0001)R.fov=A9,R.updateProjectionMatrix();let r9=0;if(k0.fadeStartTime>=0){let t9=(j-k0.fadeStartTime)/uF;if(t9<1)r9=Math.max(r9,(1-m5(Math.max(0,t9)))*0.85);else k0.fadeStartTime=-1}let G7=x8-J8;if(G7<180){let t9=1-Math.max(0,G7)/180;r9=Math.max(r9,t9*0.85)}d9(r9)}function wZ(j=0,b=null,d=!1){let B0=g0?.animationShots;if(!B0||B0.length===0)return;$8=null,U8=null,i0=!1,k0.active=!0,k0.frozen=Boolean(d),k0.shotIndex=(j%B0.length+B0.length)%B0.length;let J8=performance.now();if(b!==null&&Number.isFinite(b)){let x8=B0[k0.shotIndex],d8=Math.min(0.95,Math.max(0,b));k0.shotStartTime=J8-d8*x8.duration*1000,k0.fadeStartTime=-1,V$(J8),d9(0)}else k0.shotStartTime=J8,k0.fadeStartTime=J8,V$(J8);D$(),e7(),i8(),H8(4)}function R$(j){if(!g0)return;let b=g0.cameraPresets[j]?j:g0.defaultPreset,d=g0.cameraPresets[b];if(!d)return;if($8=null,U8=null,i0=!1,N9=b,f8=d.orbit?"orbit":"camera",R.position.copy(d.pos),k.target.copy(d.target),R.fov=d.fov??33,R.updateProjectionMatrix(),f8==="camera")X9(R.position,d.target),o8();else k.update();D9(),u8(),e7(),i8(),H8(3)}function JQ(j){if(!g0)return;let b=g0.cameraPresets[j];if(!b)return;d6(),U8=null,i0=!1,N9=j,f8=b.orbit?"orbit":"camera",e7(),i8(),$8={startTime:performance.now(),duration:750,fromPos:R.position.clone(),toPos:b.pos.clone(),fromTarget:k.target.clone(),toTarget:b.target.clone(),fromFov:R.fov,toFov:b.fov??33},H8(4)}function c5(){if(I)I.textContent=`Залы · ${KJ.length}`;if(T)T.textContent=String(KJ.length);if(!S)return;S.innerHTML="";for(let j of KJ){let b=document.createElement("button");b.type="button",b.className="hall-option",b.setAttribute("role","menuitemradio"),b.setAttribute("data-hall-id",j.id),b.innerHTML=`
        <span class="hall-option-icon">${lF(j.iconType)}</span>
        <span class="hall-option-body">
          <span class="hall-option-title-row">
            <span class="hall-option-badge">${j.badge}</span>
            <span class="hall-option-name">${j.name}</span>
          </span>
          <span class="hall-option-meta">${j.meta}</span>
        </span>
        <span class="hall-option-check" aria-hidden="true">✓</span>
      `,b.addEventListener("click",()=>{if(W9(!1),!g0||g0.id!==j.id)M$(j.id,{updateUrl:!0})}),S.appendChild(b)}}function n5(j){if(!f||!g0)return;f.innerHTML="",E0=null;let b=Object.entries(g0.cameraPresets),d=-1;if(b.forEach(([,B0],J8)=>{if(B0.orbit)d=J8}),d<0)d=0;b.forEach(([B0,J8],x8)=>{let d8=document.createElement("button");if(d8.type="button",d8.className=!k0.active&&B0===j?"chip active":"chip",d8.setAttribute("data-camera",B0),d8.textContent=J8.label,d8.addEventListener("click",()=>{JQ(B0)}),f.appendChild(d8),x8===d&&g0.animationShots?.length){let Z8=document.createElement("button");Z8.type="button",Z8.id="btn-animation",Z8.className=k0.active?"chip chip-anim chip-full active":"chip chip-anim chip-full",Z8.setAttribute("aria-pressed",String(k0.active)),Z8.textContent="Анимация",Z8.addEventListener("click",()=>{if(k0.active)if(d6(),f8==="camera")R$(N9);else H8(2);else wZ(0)}),f.appendChild(Z8),E0=Z8}})}function M$(j,{camKey:b=null,lightKey:d=null,envKey:B0=null,updateUrl:J8=!1}={}){let x8=h5(j);if($8=null,U8=null,i0=!1,d6(),Y6(),y8)y8.dispose(),y8=null;if(g0=x8,y8=g0.build(Z),Z.add(y8.root),k.minDistance=g0.controls?.minDistance??0.8,k.maxDistance=g0.controls?.maxDistance??32,C)C.textContent=g0.name;if(L)L.textContent=g0.subtitle;if(document.title=`${g0.name} — 3D-макет`,S)S.querySelectorAll("[data-hall-id]").forEach((Z8)=>{let A9=Z8.getAttribute("data-hall-id")===g0.id;Z8.classList.toggle("active",A9),Z8.setAttribute("aria-checked",String(A9))});if(u)u.classList.toggle("is-hidden",!g0.hasWindows);if(t0)t0.classList.toggle("is-hidden",!g0.hasLedScreen);if(c8=!1,G9=null,P=0,m=!0,o=!0,K0)K0.value="";if(M9(""),V0=u5(g0),Q9=d5(),d==="house")V0.house.aud.dimmer=1,V0.house.stage.dimmer=1,Q9={stageDimmer:0,houseDimmer:1};else if(d==="stage"){let Z8=(g0.backPresets||[]).find((A9)=>A9.id==="white")||g0.backPresets?.[0];if(V0.frontPars=[0.85,0.85,0.85,0.85],V0.frontPreset=null,V0.backPreset=Z8?.id||"white",Z8)V0.backLeds=Z8.leds.map((A9)=>({...A9}));V0.house.aud.dimmer=0,V0.house.stage.dimmer=0,Q9={stageDimmer:1,houseDimmer:0}}else if(d==="both"){let Z8=(g0.backPresets||[]).find((A9)=>A9.id==="white")||g0.backPresets?.[0];if(V0.frontPars=[0.85,0.85,0.85,0.85],V0.frontPreset=null,V0.backPreset=Z8?.id||"white",Z8)V0.backLeds=Z8.leds.map((A9)=>({...A9}));V0.house.aud.dimmer=0.85,V0.house.stage.dimmer=0.85,Q9={stageDimmer:1,houseDimmer:0.85}}if(ZJ(),g0.hasDmxConsole)m6(d==="stage"?"front":"house");let d8=b&&g0.cameraPresets[b]?b:g0.defaultPreset;if(N9=d8,b9=B0&&["day_open","day_blackout","night"].includes(B0)?B0:"day_open",V=b9==="night"?"night":"day",g0.hasHdri)_("day"),_("night");if(n5(d8),W6(),a8({rebuildShadows:!0}),R$(d8),J8){let Z8=new URL(window.location.href);Z8.searchParams.set("hall",g0.id),Z8.searchParams.delete("cam"),window.history.replaceState({},"",Z8.toString())}}window.__HALL_STATS__=()=>({hallId:g0?g0.id:null,calls:K.info.render.calls,triangles:K.info.render.triangles,geometries:K.info.memory.geometries,textures:K.info.memory.textures,programs:K.info.programs?K.info.programs.length:0,pixelRatio:K.getPixelRatio(),hasCss3dIframe:Boolean(h),iframeSrc:h?h.src:null,iframeVisible:Boolean(n?.visible)}),window.__LIST_HALLS__=()=>KJ.map((j)=>({id:j.id,name:j.name,shortName:j.shortName})),window.__SWITCH_HALL__=(j,b={})=>M$(j,{updateUrl:!1,...b}),window.__SELECT_PRESET__=(j,b=!0)=>{if(d6(),b)R$(j);else JQ(j)},window.__SET_CAMERA__=(j,b,d=35)=>{d6(),$8=null,f8="orbit",R.position.set(j[0],j[1],j[2]),k.target.set(b[0],b[1],b[2]),R.fov=d,R.updateProjectionMatrix(),k.update(),D9(),u8(),i8(),H8(3)},window.__SET_ENV_MODE__=(j)=>{if(!["day_open","day_blackout","night"].includes(j))return;b9=j,W6(),a8({rebuildShadows:!0})},window.__SET_FRONT_PRESET__=(j)=>UJ(j),window.__SET_FRONT_PAR__=(j,b)=>L6(j,b),window.__SET_BACK_PRESET__=(j)=>B6(j),window.__SET_BACK_CHASE__=(j,b=!1,d=0.8)=>l9(j,b,d),window.__SET_BACK_LED__=(j,b)=>t7(j,b),window.__SET_HOUSE_LIGHT__=(j,b=null)=>u6(j,b),window.__SET_SIMPLE_LIGHT__=(j)=>O7(j),window.__GET_CUTAWAY_STATE__=()=>y8?.getCutawayState?y8.getCutawayState():null,window.__GET_DMX_STATE__=()=>g0?.hasDmxConsole?JSON.parse(JSON.stringify(V0)):{...Q9},window.__SET_SCREEN__=(j,b="")=>{if(c8=Boolean(j),!c8)G9=null,P=0,M9("");else if(b){let d=p5(b);if(d){if(G9=d.videoId,P=d.startSeconds,K0)K0.value=b;M9(`Видео подключено: ${d.videoId}`,"ok")}else M9("Некорректная ссылка YouTube","error")}a8({rebuildShadows:!0})},window.__SET_ANIMATION__=(j,b=0,d=0.5,B0=!1)=>{if(!j){d6(),H8(2);return}wZ(b,d,B0)},window.__RIG_STEP__=(j,b=0.35)=>z9(j,b),window.__GET_RIG_STATE__=()=>({viewportMode:f8,preset:N9,pos:R.position.toArray(),target:k.target.toArray(),fov:R.fov,yaw:w0,pitch:d0,maskVisible:B8?!B8.classList.contains("is-hidden"):!1,dockVisible:S8?!S8.classList.contains("is-hidden"):!1,hdriLoaded:Boolean(E[V]),hdriKey:V,backgroundSet:Boolean(Z.background)}),window.__WAIT_HDRI__=()=>{if(!g0?.hasHdri)return Promise.resolve(!0);return _(V).then((j)=>Boolean(j))},window.__GET_CAM_POS__=()=>R.position.toArray(),c5();let AJ=new URLSearchParams(window.location.search),s5=AJ.get("hall")||KJ[0].id,i5=AJ.get("cam"),o5=AJ.get("light")||iF(AJ.get("mood")),a5=AJ.get("env");if(M$(s5,{camKey:i5,lightKey:o5,envKey:a5,updateUrl:!1}),AJ.get("clean")==="1")for(let j of["hud-header","control-panel","hud-footer"]){let b=document.getElementById(j);if(b)b.style.display="none"}if(M)M.addEventListener("click",(j)=>{j.stopPropagation();let b=z?.classList.contains("is-closed");W9(Boolean(b))});document.addEventListener("click",(j)=>{if(!x||!z||z.classList.contains("is-closed"))return;if(!x.contains(j.target))W9(!1)}),document.addEventListener("keydown",(j)=>{if(j.key==="Escape")W9(!1)}),k.addEventListener("start",()=>{if(f8!=="orbit")return;$8=null,d6(),R8=!0,H8(1)}),k.addEventListener("end",()=>{R8=!1,H8(1)}),k.addEventListener("change",()=>{if(f8==="orbit")H8(2)}),J.addEventListener("pointerdown",(j)=>{if(f8!=="camera"||k0.active||j.button!==0)return;$8=null,i0=!0,n0=j.clientX,N8=j.clientY;try{J.setPointerCapture(j.pointerId)}catch{}}),J.addEventListener("pointermove",(j)=>{if(f8==="camera"&&i0&&!k0.active){let b=j.clientX-n0,d=j.clientY-N8;n0=j.clientX,N8=j.clientY;let B0=R.fov/45*0.0032;w0+=b*B0,d0=T8.clamp(d0+d*B0,-1.25,1.25),o8(),u8(),H8(2);return}if(R8)H8(1)},{passive:!0});function SZ(j){if(!i0)return;if(i0=!1,j&&j.pointerId!==void 0)try{J.releasePointerCapture(j.pointerId)}catch{}}if(J.addEventListener("pointerup",SZ),J.addEventListener("pointercancel",SZ),J.addEventListener("wheel",(j)=>{if(f8==="camera"&&!k0.active){j.preventDefault(),$8=null,R.fov=T8.clamp(R.fov+j.deltaY*0.03,E7,F7),R.updateProjectionMatrix(),m8(),H8(2);return}H8(1)},{passive:!1}),k6.forEach((j)=>{let b=j.getAttribute("data-rig-action");if(!b)return;let d=(J8)=>{J8.preventDefault(),$8=null,U8=b,A8=performance.now(),j.classList.add("is-pressed"),z9(b,0.12),H8(2)},B0=()=>{if(U8===b)U8=null;j.classList.remove("is-pressed")};j.addEventListener("pointerdown",d),j.addEventListener("pointerup",B0),j.addEventListener("pointerleave",B0),j.addEventListener("pointercancel",B0)}),F8)F8.addEventListener("input",()=>{if(f8!=="camera"||k0.active)return;$8=null;let j=parseFloat(F8.value),b=Number.isFinite(j)?E7+F7-j:45;R.fov=T8.clamp(b,E7,F7),R.updateProjectionMatrix(),m8(),H8(2)});if(Y9)Y9.addEventListener("click",()=>{if(!g0)return;JQ(N9)});if(g.forEach((j)=>{j.addEventListener("click",()=>{let b=j.getAttribute("data-env-mode");if(!b)return;b9=b,W6(),a8({rebuildShadows:!0})})}),a.forEach((j)=>{j.addEventListener("click",()=>{let b=j.getAttribute("data-dmx-tab");if(b)m6(b)})}),G0)G0.addEventListener("input",()=>{L6(V0.frontTarget,Number(G0.value)/100)});let H7=(j,b,d)=>{if(!j)return;j.addEventListener("input",()=>{t7(V0.backTarget,{[b]:Number(j.value)/d})})};H7(b0,"dimmer",100),H7(e,"r",255),H7(M0,"g",255),H7(y0,"b",255),H7(l0,"w",255),h0.forEach((j)=>{j.addEventListener("click",()=>{u6({dimmer:parseFloat(j.getAttribute("data-house-dim")||"0")})})});let QQ=(j,b,d)=>{if(!j)return;j.addEventListener("input",()=>{u6({[b]:Number(j.value)/d})})};if(QQ(v,"dimmer",100),QQ(q0,"r",255),QQ(J0,"g",255),QQ(P0,"b",255),z0.forEach((j)=>{j.addEventListener("click",()=>{O7({stageDimmer:parseFloat(j.getAttribute("data-simple-stage")||"0")})})}),C0)C0.addEventListener("input",()=>{O7({stageDimmer:Number(C0.value)/100})});if(r0.forEach((j)=>{j.addEventListener("click",()=>{O7({houseDimmer:parseFloat(j.getAttribute("data-simple-house")||"0")})})}),x0)x0.addEventListener("input",()=>{O7({houseDimmer:Number(x0.value)/100})});if(k8.forEach((j)=>{j.addEventListener("click",()=>{let b=j.getAttribute("data-screen-power")==="on";if(c8===b)return;if(c8=b,!c8)M9("");a8({rebuildShadows:!0})})}),D0)D0.addEventListener("submit",(j)=>{j.preventDefault();let b=K0?.value||"",d=p5(b);if(!d){M9("Вставьте корректную ссылку YouTube или 11-символьный ID.","error");return}c8=!0,G9=d.videoId,P=d.startSeconds,M9(`Воспроизводится: ${d.videoId}`,"ok"),a8({rebuildShadows:!0})});if(T0)T0.addEventListener("click",()=>{if(!h)return;m=!m,k9(m?"playVideo":"pauseVideo"),o9()});if(S0)S0.addEventListener("click",()=>{if(!h)return;o=!o,k9(o?"mute":"unMute"),o9()});if(_6)_6.addEventListener("click",()=>{if(!g0)return;JQ(g0.defaultPreset)});if(e8&&J9)e8.addEventListener("click",()=>{let j=J9.classList.toggle("is-collapsed");e8.setAttribute("aria-expanded",String(!j))});J.addEventListener("webglcontextlost",(j)=>{if(j.preventDefault(),p0!==null)cancelAnimationFrame(p0),p0=null;TZ("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function r5(){let{innerWidth:j,innerHeight:b}=window;if(R.aspect=j/b,R.updateProjectionMatrix(),K.setSize(j,b),W)W.setSize(j,b);H8(2)}window.addEventListener("resize",r5);function z$(j){if(p0=null,P9&&j-n8<$9){p0=requestAnimationFrame(z$);return}if(n8=j,U8&&f8==="camera"&&!k0.active){let B0=Math.min(0.08,Math.max(0.008,(j-A8)/1000));A8=j,z9(U8,B0)}if(k0.active){if(!k0.frozen)V$(j)}else if($8){let B0=Math.min(1,(j-$8.startTime)/$8.duration),J8=m5(B0);R.position.lerpVectors($8.fromPos,$8.toPos,J8),k.target.lerpVectors($8.fromTarget,$8.toTarget,J8);let x8=$8.fromFov+($8.toFov-$8.fromFov)*J8;if(Math.abs(x8-R.fov)>0.0001)R.fov=x8,R.updateProjectionMatrix(),m8();if(f8==="camera")X9(R.position,k.target),o8();if(B0>=1)$8=null}let b=S9();if(b)y8.applyChase(V0.activeChase,(j-V0.chaseStartTime)/1000);if(u9.copy(R.position),z8.copy(k.target),k0.active)R.lookAt(k.target),R.updateMatrixWorld();else if(f8==="camera"){if(!$8)o8()}else k.update();if(D9(),u8(),K.render(Z,R),W&&n)Y.position.copy(R.position).multiplyScalar(p6),Y.quaternion.copy(R.quaternion),Y.fov=R.fov,Y.aspect=R.aspect,Y.near=R.near*p6,Y.far=R.far*p6,Y.updateProjectionMatrix(),W.render(q,Y);if(!P9){P9=!0;let B0=document.getElementById("loading-overlay");if(B0)B0.classList.add("is-hidden")}let d=!k0.active&&f8==="orbit"&&(u9.distanceToSquared(R.position)>0.0000001||z8.distanceToSquared(k.target)>0.0000001);if(X8>0)X8-=1;if(k0.active&&!k0.frozen||$8||U8||b||d||X8>0)p0=requestAnimationFrame(z$)}H8(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",l5);else l5();

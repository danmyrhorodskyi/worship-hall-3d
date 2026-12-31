var vZ="172",b9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},h9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fZ=0,SQ=1,xZ=2;var jQ=1,EJ=2,H9=3,h6=0,g8=1,S8=2,g9=0,k7=1,yQ=2,vQ=3,fQ=4,bZ=5,g6=100,hZ=101,gZ=102,pZ=103,mZ=104,dZ=200,uZ=201,lZ=202,cZ=203,sZ=204,nZ=205,iZ=206,oZ=207,aZ=208,rZ=209,tZ=210,eZ=211,JK=212,QK=213,$K=214,WJ=0,OJ=1,DJ=2,z7=3,HJ=4,FJ=5,RJ=6,VJ=7,ZK=0,KK=1,UK=2,L9=0,YK=1,XK=2,NK=3,MJ=4,qK=5,EK=6,WK=7;var p6=301,Z6=302,GJ=303,kJ=304,_7=306,I7=1000,OK=1001,DK=1002,m6=1003,HK=1004;var B7=1005;var K6=1006,zJ=1007;var d6=1008;var p9=1009,FK=1010,RK=1011,L7=1012,xQ=1013,u6=1014,m9=1015,C7=1016,bQ=1017,hQ=1018,l6=1020,VK=35902,MK=1021,GK=1022,F9=1023,kK=1024,zK=1025,_J=1026,P7=1027,_K=1028,gQ=1029,IK=1030,pQ=1031;var mQ=1033,IJ=33776,BJ=33777,LJ=33778,CJ=33779,dQ=35840,uQ=35841,lQ=35842,cQ=35843,sQ=36196,nQ=37492,iQ=37496,oQ=37808,aQ=37809,rQ=37810,tQ=37811,eQ=37812,J$=37813,Q$=37814,$$=37815,Z$=37816,K$=37817,U$=37818,Y$=37819,X$=37820,N$=37821,PJ=36492,q$=36494,E$=36495,BK=36283,W$=36284,O$=36285,D$=36286;var LK=3201;var CK=0,PK=1,U6="",c6="srgb",w7="srgb-linear",H$="linear",R8="srgb";var wK=512,AK=513,TK=514,F$=515,SK=516,jK=517,yK=518,vK=519;var R$="300 es",fK=2000;class C9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let Z=this._listeners[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,U=Z.length;K<U;K++)Z[K].call(this,J);J.target=null}}}var y8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qZ=1234567,O7=Math.PI/180,J6=180/Math.PI;function Y6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(y8[J&255]+y8[J>>8&255]+y8[J>>16&255]+y8[J>>24&255]+"-"+y8[Q&255]+y8[Q>>8&255]+"-"+y8[Q>>16&15|64]+y8[Q>>24&255]+"-"+y8[$&63|128]+y8[$>>8&255]+"-"+y8[$>>16&255]+y8[$>>24&255]+y8[Z&255]+y8[Z>>8&255]+y8[Z>>16&255]+y8[Z>>24&255]).toLowerCase()}function a0(J,Q,$){return Math.max(Q,Math.min($,J))}function V$(J,Q){return(J%Q+Q)%Q}function QY(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function $Y(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function D7(J,Q,$){return(1-$)*J+$*Q}function ZY(J,Q,$,Z){return D7(J,Q,1-Math.exp(-$*Z))}function KY(J,Q=1){return Q-Math.abs(V$(J,Q*2)-Q)}function UY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function YY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function XY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function NY(J,Q){return J+Math.random()*(Q-J)}function qY(J){return J*(0.5-Math.random())}function EY(J){if(J!==void 0)qZ=J;let Q=qZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function WY(J){return J*O7}function OY(J){return J*J6}function DY(J){return(J&J-1)===0&&J!==0}function HY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function FY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function RY(J,Q,$,Z,K){let{cos:U,sin:Y}=Math,X=U($/2),q=Y($/2),N=U((Q+Z)/2),E=Y((Q+Z)/2),W=U((Q-Z)/2),O=Y((Q-Z)/2),D=U((Z-Q)/2),F=Y((Z-Q)/2);switch(K){case"XYX":J.set(X*E,q*W,q*O,X*N);break;case"YZY":J.set(q*O,X*E,q*W,X*N);break;case"ZXZ":J.set(q*W,q*O,X*E,X*N);break;case"XZX":J.set(X*E,q*F,q*D,X*N);break;case"YXY":J.set(q*D,X*E,q*F,X*N);break;case"ZYZ":J.set(q*F,q*D,X*E,X*N);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function f6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function h8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var M$={DEG2RAD:O7,RAD2DEG:J6,generateUUID:Y6,clamp:a0,euclideanModulo:V$,mapLinear:QY,inverseLerp:$Y,lerp:D7,damp:ZY,pingpong:KY,smoothstep:UY,smootherstep:YY,randInt:XY,randFloat:NY,randFloatSpread:qY,seededRandom:EY,degToRad:WY,radToDeg:OY,isPowerOfTwo:DY,ceilPowerOfTwo:HY,floorPowerOfTwo:FY,setQuaternionFromProperEuler:RY,normalize:h8,denormalize:f6};class D0{constructor(J=0,Q=0){D0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(a0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(a0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,U=this.y-J.y;return this.x=K*$-U*Z+J.x,this.y=K*Z+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class i0{constructor(J,Q,$,Z,K,U,Y,X,q){if(i0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,U,Y,X,q)}set(J,Q,$,Z,K,U,Y,X,q){let N=this.elements;return N[0]=J,N[1]=Z,N[2]=Y,N[3]=Q,N[4]=K,N[5]=X,N[6]=$,N[7]=U,N[8]=q,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,U=$[0],Y=$[3],X=$[6],q=$[1],N=$[4],E=$[7],W=$[2],O=$[5],D=$[8],F=Z[0],V=Z[3],H=Z[6],R=Z[1],B=Z[4],M=Z[7],L=Z[2],j=Z[5],I=Z[8];return K[0]=U*F+Y*R+X*L,K[3]=U*V+Y*B+X*j,K[6]=U*H+Y*M+X*I,K[1]=q*F+N*R+E*L,K[4]=q*V+N*B+E*j,K[7]=q*H+N*M+E*I,K[2]=W*F+O*R+D*L,K[5]=W*V+O*B+D*j,K[8]=W*H+O*M+D*I,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],X=J[6],q=J[7],N=J[8];return Q*U*N-Q*Y*q-$*K*N+$*Y*X+Z*K*q-Z*U*X}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],X=J[6],q=J[7],N=J[8],E=N*U-Y*q,W=Y*X-N*K,O=q*K-U*X,D=Q*E+$*W+Z*O;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/D;return J[0]=E*F,J[1]=(Z*q-N*$)*F,J[2]=(Y*$-Z*U)*F,J[3]=W*F,J[4]=(N*Q-Z*X)*F,J[5]=(Z*K-Y*Q)*F,J[6]=O*F,J[7]=($*X-q*Q)*F,J[8]=(U*Q-$*K)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,U,Y){let X=Math.cos(K),q=Math.sin(K);return this.set($*X,$*q,-$*(X*U+q*Y)+U+J,-Z*q,Z*X,-Z*(-q*U+X*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply(KQ.makeScale(J,Q)),this}rotate(J){return this.premultiply(KQ.makeRotation(-J)),this}translate(J,Q){return this.premultiply(KQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var KQ=new i0;function G$(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function R7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function xK(){let J=R7("canvas");return J.style.display="block",J}var EZ={};function X6(J){if(J in EZ)return;EZ[J]=!0,console.warn(J)}function bK(J,Q,$){return new Promise(function(Z,K){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:Z()}}setTimeout(U,$)})}function hK(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function gK(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var WZ=new i0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),OZ=new i0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function VY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,U,Y){if(this.enabled===!1||U===Y||!U||!Y)return K;if(this.spaces[U].transfer==="srgb")K.r=I9(K.r),K.g=I9(K.g),K.b=I9(K.b);if(this.spaces[U].primaries!==this.spaces[Y].primaries)K.applyMatrix3(this.spaces[U].toXYZ),K.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")K.r=b6(K.r),K.g=b6(K.g),K.b=b6(K.b);return K},fromWorkingColorSpace:function(K,U){return this.convert(K,this.workingColorSpace,U)},toWorkingColorSpace:function(K,U){return this.convert(K,U,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getLuminanceCoefficients:function(K,U=this.workingColorSpace){return K.fromArray(this.spaces[U].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,U,Y){return K.copy(this.spaces[U].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:WZ,fromXYZ:OZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:WZ,fromXYZ:OZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var Y8=VY();function I9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function b6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var I6;class k${static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(I6===void 0)I6=R7("canvas");I6.width=J.width,I6.height=J.height;let $=I6.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=I6}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=R7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let U=0;U<K.length;U++)K[U]=I9(K[U]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(I9(Q[$]/255)*255);else Q[$]=I9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var MY=0;class wJ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:MY++}),this.uuid=Y6(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let U=0,Y=Z.length;U<Y;U++)if(Z[U].isDataTexture)K.push(UQ(Z[U].image));else K.push(UQ(Z[U]))}else K=UQ(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function UQ(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return k$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var GY=0;class f8 extends C9{constructor(J=f8.DEFAULT_IMAGE,Q=f8.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,U=1008,Y=1023,X=1009,q=f8.DEFAULT_ANISOTROPY,N=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:GY++}),this.uuid=Y6(),this.name="",this.source=new wJ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=U,this.anisotropy=q,this.format=Y,this.internalFormat=null,this.type=X,this.offset=new D0(0,0),this.repeat=new D0(1,1),this.center=new D0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new i0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=N,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}f8.DEFAULT_IMAGE=null;f8.DEFAULT_MAPPING=300;f8.DEFAULT_ANISOTROPY=1;class E8{constructor(J=0,Q=0,$=0,Z=1){E8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*Z+U[12]*K,this.y=U[1]*Q+U[5]*$+U[9]*Z+U[13]*K,this.z=U[2]*Q+U[6]*$+U[10]*Z+U[14]*K,this.w=U[3]*Q+U[7]*$+U[11]*Z+U[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,U=0.01,Y=0.1,X=J.elements,q=X[0],N=X[4],E=X[8],W=X[1],O=X[5],D=X[9],F=X[2],V=X[6],H=X[10];if(Math.abs(N-W)<0.01&&Math.abs(E-F)<0.01&&Math.abs(D-V)<0.01){if(Math.abs(N+W)<0.1&&Math.abs(E+F)<0.1&&Math.abs(D+V)<0.1&&Math.abs(q+O+H-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(q+1)/2,M=(O+1)/2,L=(H+1)/2,j=(N+W)/4,I=(E+F)/4,C=(D+V)/4;if(B>M&&B>L)if(B<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(B),Z=j/$,K=I/$;else if(M>L)if(M<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(M),$=j/Z,K=C/Z;else if(L<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(L),$=I/K,Z=C/K;return this.set($,Z,K,Q),this}let R=Math.sqrt((V-D)*(V-D)+(E-F)*(E-F)+(W-N)*(W-N));if(Math.abs(R)<0.001)R=1;return this.x=(V-D)/R,this.y=(E-F)/R,this.z=(W-N)/R,this.w=Math.acos((q+O+H-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this.z=a0(this.z,J.z,Q.z),this.w=a0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this.z=a0(this.z,J,Q),this.w=a0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(a0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class z$ extends C9{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new E8(0,0,J,Q),this.scissorTest=!1,this.viewport=new E8(0,0,J,Q);let Z={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let K=new f8(Z,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);K.flipY=!1,K.generateMipmaps=$.generateMipmaps,K.internalFormat=$.internalFormat,this.textures=[];let U=$.count;for(let Y=0;Y<U;Y++)this.textures[Y]=K.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++)this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,Z=J.textures.length;$<Z;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new wJ(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class P9 extends z${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class AJ extends f8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class _$ extends f8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class O9{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,U,Y){let X=$[Z+0],q=$[Z+1],N=$[Z+2],E=$[Z+3],W=K[U+0],O=K[U+1],D=K[U+2],F=K[U+3];if(Y===0){J[Q+0]=X,J[Q+1]=q,J[Q+2]=N,J[Q+3]=E;return}if(Y===1){J[Q+0]=W,J[Q+1]=O,J[Q+2]=D,J[Q+3]=F;return}if(E!==F||X!==W||q!==O||N!==D){let V=1-Y,H=X*W+q*O+N*D+E*F,R=H>=0?1:-1,B=1-H*H;if(B>Number.EPSILON){let L=Math.sqrt(B),j=Math.atan2(L,H*R);V=Math.sin(V*j)/L,Y=Math.sin(Y*j)/L}let M=Y*R;if(X=X*V+W*M,q=q*V+O*M,N=N*V+D*M,E=E*V+F*M,V===1-Y){let L=1/Math.sqrt(X*X+q*q+N*N+E*E);X*=L,q*=L,N*=L,E*=L}}J[Q]=X,J[Q+1]=q,J[Q+2]=N,J[Q+3]=E}static multiplyQuaternionsFlat(J,Q,$,Z,K,U){let Y=$[Z],X=$[Z+1],q=$[Z+2],N=$[Z+3],E=K[U],W=K[U+1],O=K[U+2],D=K[U+3];return J[Q]=Y*D+N*E+X*O-q*W,J[Q+1]=X*D+N*W+q*E-Y*O,J[Q+2]=q*D+N*O+Y*W-X*E,J[Q+3]=N*D-Y*E-X*W-q*O,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:U}=J,Y=Math.cos,X=Math.sin,q=Y($/2),N=Y(Z/2),E=Y(K/2),W=X($/2),O=X(Z/2),D=X(K/2);switch(U){case"XYZ":this._x=W*N*E+q*O*D,this._y=q*O*E-W*N*D,this._z=q*N*D+W*O*E,this._w=q*N*E-W*O*D;break;case"YXZ":this._x=W*N*E+q*O*D,this._y=q*O*E-W*N*D,this._z=q*N*D-W*O*E,this._w=q*N*E+W*O*D;break;case"ZXY":this._x=W*N*E-q*O*D,this._y=q*O*E+W*N*D,this._z=q*N*D+W*O*E,this._w=q*N*E-W*O*D;break;case"ZYX":this._x=W*N*E-q*O*D,this._y=q*O*E+W*N*D,this._z=q*N*D-W*O*E,this._w=q*N*E+W*O*D;break;case"YZX":this._x=W*N*E+q*O*D,this._y=q*O*E+W*N*D,this._z=q*N*D-W*O*E,this._w=q*N*E-W*O*D;break;case"XZY":this._x=W*N*E-q*O*D,this._y=q*O*E-W*N*D,this._z=q*N*D+W*O*E,this._w=q*N*E+W*O*D;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],U=Q[1],Y=Q[5],X=Q[9],q=Q[2],N=Q[6],E=Q[10],W=$+Y+E;if(W>0){let O=0.5/Math.sqrt(W+1);this._w=0.25/O,this._x=(N-X)*O,this._y=(K-q)*O,this._z=(U-Z)*O}else if($>Y&&$>E){let O=2*Math.sqrt(1+$-Y-E);this._w=(N-X)/O,this._x=0.25*O,this._y=(Z+U)/O,this._z=(K+q)/O}else if(Y>E){let O=2*Math.sqrt(1+Y-$-E);this._w=(K-q)/O,this._x=(Z+U)/O,this._y=0.25*O,this._z=(X+N)/O}else{let O=2*Math.sqrt(1+E-$-Y);this._w=(U-Z)/O,this._x=(K+q)/O,this._y=(X+N)/O,this._z=0.25*O}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(a0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:U}=J,Y=Q._x,X=Q._y,q=Q._z,N=Q._w;return this._x=$*N+U*Y+Z*q-K*X,this._y=Z*N+U*X+K*Y-$*q,this._z=K*N+U*q+$*X-Z*Y,this._w=U*N-$*Y-Z*X-K*q,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,Z=this._y,K=this._z,U=this._w,Y=U*J._w+$*J._x+Z*J._y+K*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=U,this._x=$,this._y=Z,this._z=K,this;let X=1-Y*Y;if(X<=Number.EPSILON){let O=1-Q;return this._w=O*U+Q*this._w,this._x=O*$+Q*this._x,this._y=O*Z+Q*this._y,this._z=O*K+Q*this._z,this.normalize(),this}let q=Math.sqrt(X),N=Math.atan2(q,Y),E=Math.sin((1-Q)*N)/q,W=Math.sin(Q*N)/q;return this._w=U*E+this._w*W,this._x=$*E+this._x*W,this._y=Z*E+this._y*W,this._z=K*E+this._z*W,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(J=0,Q=0,$=0){w.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(DZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(DZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,U=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*U,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*U,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,U=J.y,Y=J.z,X=J.w,q=2*(U*Z-Y*$),N=2*(Y*Q-K*Z),E=2*(K*$-U*Q);return this.x=Q+X*q+U*E-Y*N,this.y=$+X*N+Y*q-K*E,this.z=Z+X*E+K*N-U*q,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this.z=a0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this.z=a0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(a0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,U=Q.x,Y=Q.y,X=Q.z;return this.x=Z*X-K*Y,this.y=K*U-$*X,this.z=$*Y-Z*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return YQ.copy(this).projectOnVector(J),this.sub(YQ)}reflect(J){return this.sub(YQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(a0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var YQ=new w,DZ=new O9;class N6{constructor(J=new w(1/0,1/0,1/0),Q=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(X9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(X9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=X9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0)for(let U=0,Y=K.count;U<Y;U++){if(J.isMesh===!0)J.getVertexPosition(U,X9);else X9.fromBufferAttribute(K,U);X9.applyMatrix4(J.matrixWorld),this.expandByPoint(X9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();d7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();d7.copy($.boundingBox)}d7.applyMatrix4(J.matrixWorld),this.union(d7)}}let Z=J.children;for(let K=0,U=Z.length;K<U;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,X9),X9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(X7),u7.subVectors(this.max,X7),B6.subVectors(J.a,X7),L6.subVectors(J.b,X7),C6.subVectors(J.c,X7),S9.subVectors(L6,B6),j9.subVectors(C6,L6),a9.subVectors(B6,C6);let Q=[0,-S9.z,S9.y,0,-j9.z,j9.y,0,-a9.z,a9.y,S9.z,0,-S9.x,j9.z,0,-j9.x,a9.z,0,-a9.x,-S9.y,S9.x,0,-j9.y,j9.x,0,-a9.y,a9.x,0];if(!XQ(Q,B6,L6,C6,u7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!XQ(Q,B6,L6,C6,u7))return!1;return l7.crossVectors(S9,j9),Q=[l7.x,l7.y,l7.z],XQ(Q,B6,L6,C6,u7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,X9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(X9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return M9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),M9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),M9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),M9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),M9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),M9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),M9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),M9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(M9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var M9=[new w,new w,new w,new w,new w,new w,new w,new w],X9=new w,d7=new N6,B6=new w,L6=new w,C6=new w,S9=new w,j9=new w,a9=new w,X7=new w,u7=new w,l7=new w,r9=new w;function XQ(J,Q,$,Z,K){for(let U=0,Y=J.length-3;U<=Y;U+=3){r9.fromArray(J,U);let X=K.x*Math.abs(r9.x)+K.y*Math.abs(r9.y)+K.z*Math.abs(r9.z),q=Q.dot(r9),N=$.dot(r9),E=Z.dot(r9);if(Math.max(-Math.max(q,N,E),Math.min(q,N,E))>X)return!1}return!0}var kY=new N6,N7=new w,NQ=new w;class A7{constructor(J=new w,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else kY.setFromPoints(J).getCenter($);let Z=0;for(let K=0,U=J.length;K<U;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;N7.subVectors(J,this.center);let Q=N7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(N7,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else NQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(N7.copy(J.center).add(NQ)),this.expandByPoint(N7.copy(J.center).sub(NQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var G9=new w,qQ=new w,c7=new w,y9=new w,EQ=new w,s7=new w,WQ=new w;class T7{constructor(J=new w,Q=new w(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,G9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=G9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return G9.copy(this.origin).addScaledVector(this.direction,Q),G9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){qQ.copy(J).add(Q).multiplyScalar(0.5),c7.copy(Q).sub(J).normalize(),y9.copy(this.origin).sub(qQ);let K=J.distanceTo(Q)*0.5,U=-this.direction.dot(c7),Y=y9.dot(this.direction),X=-y9.dot(c7),q=y9.lengthSq(),N=Math.abs(1-U*U),E,W,O,D;if(N>0)if(E=U*X-Y,W=U*Y-X,D=K*N,E>=0)if(W>=-D)if(W<=D){let F=1/N;E*=F,W*=F,O=E*(E+U*W+2*Y)+W*(U*E+W+2*X)+q}else W=K,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*X)+q;else W=-K,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*X)+q;else if(W<=-D)E=Math.max(0,-(-U*K+Y)),W=E>0?-K:Math.min(Math.max(-K,-X),K),O=-E*E+W*(W+2*X)+q;else if(W<=D)E=0,W=Math.min(Math.max(-K,-X),K),O=W*(W+2*X)+q;else E=Math.max(0,-(U*K+Y)),W=E>0?K:Math.min(Math.max(-K,-X),K),O=-E*E+W*(W+2*X)+q;else W=U>0?-K:K,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*X)+q;if($)$.copy(this.origin).addScaledVector(this.direction,E);if(Z)Z.copy(qQ).addScaledVector(c7,W);return O}intersectSphere(J,Q){G9.subVectors(J.center,this.origin);let $=G9.dot(this.direction),Z=G9.dot(G9)-$*$,K=J.radius*J.radius;if(Z>K)return null;let U=Math.sqrt(K-Z),Y=$-U,X=$+U;if(X<0)return null;if(Y<0)return this.at(X,Q);return this.at(Y,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,U,Y,X,q=1/this.direction.x,N=1/this.direction.y,E=1/this.direction.z,W=this.origin;if(q>=0)$=(J.min.x-W.x)*q,Z=(J.max.x-W.x)*q;else $=(J.max.x-W.x)*q,Z=(J.min.x-W.x)*q;if(N>=0)K=(J.min.y-W.y)*N,U=(J.max.y-W.y)*N;else K=(J.max.y-W.y)*N,U=(J.min.y-W.y)*N;if($>U||K>Z)return null;if(K>$||isNaN($))$=K;if(U<Z||isNaN(Z))Z=U;if(E>=0)Y=(J.min.z-W.z)*E,X=(J.max.z-W.z)*E;else Y=(J.max.z-W.z)*E,X=(J.min.z-W.z)*E;if($>X||Y>Z)return null;if(Y>$||$!==$)$=Y;if(X<Z||Z!==Z)Z=X;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,G9)!==null}intersectTriangle(J,Q,$,Z,K){EQ.subVectors(Q,J),s7.subVectors($,J),WQ.crossVectors(EQ,s7);let U=this.direction.dot(WQ),Y;if(U>0){if(Z)return null;Y=1}else if(U<0)Y=-1,U=-U;else return null;y9.subVectors(this.origin,J);let X=Y*this.direction.dot(s7.crossVectors(y9,s7));if(X<0)return null;let q=Y*this.direction.dot(EQ.cross(y9));if(q<0)return null;if(X+q>U)return null;let N=-Y*y9.dot(WQ);if(N<0)return null;return this.at(N/U,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class F8{constructor(J,Q,$,Z,K,U,Y,X,q,N,E,W,O,D,F,V){if(F8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,U,Y,X,q,N,E,W,O,D,F,V)}set(J,Q,$,Z,K,U,Y,X,q,N,E,W,O,D,F,V){let H=this.elements;return H[0]=J,H[4]=Q,H[8]=$,H[12]=Z,H[1]=K,H[5]=U,H[9]=Y,H[13]=X,H[2]=q,H[6]=N,H[10]=E,H[14]=W,H[3]=O,H[7]=D,H[11]=F,H[15]=V,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new F8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,Z=1/P6.setFromMatrixColumn(J,0).length(),K=1/P6.setFromMatrixColumn(J,1).length(),U=1/P6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,U=Math.cos($),Y=Math.sin($),X=Math.cos(Z),q=Math.sin(Z),N=Math.cos(K),E=Math.sin(K);if(J.order==="XYZ"){let W=U*N,O=U*E,D=Y*N,F=Y*E;Q[0]=X*N,Q[4]=-X*E,Q[8]=q,Q[1]=O+D*q,Q[5]=W-F*q,Q[9]=-Y*X,Q[2]=F-W*q,Q[6]=D+O*q,Q[10]=U*X}else if(J.order==="YXZ"){let W=X*N,O=X*E,D=q*N,F=q*E;Q[0]=W+F*Y,Q[4]=D*Y-O,Q[8]=U*q,Q[1]=U*E,Q[5]=U*N,Q[9]=-Y,Q[2]=O*Y-D,Q[6]=F+W*Y,Q[10]=U*X}else if(J.order==="ZXY"){let W=X*N,O=X*E,D=q*N,F=q*E;Q[0]=W-F*Y,Q[4]=-U*E,Q[8]=D+O*Y,Q[1]=O+D*Y,Q[5]=U*N,Q[9]=F-W*Y,Q[2]=-U*q,Q[6]=Y,Q[10]=U*X}else if(J.order==="ZYX"){let W=U*N,O=U*E,D=Y*N,F=Y*E;Q[0]=X*N,Q[4]=D*q-O,Q[8]=W*q+F,Q[1]=X*E,Q[5]=F*q+W,Q[9]=O*q-D,Q[2]=-q,Q[6]=Y*X,Q[10]=U*X}else if(J.order==="YZX"){let W=U*X,O=U*q,D=Y*X,F=Y*q;Q[0]=X*N,Q[4]=F-W*E,Q[8]=D*E+O,Q[1]=E,Q[5]=U*N,Q[9]=-Y*N,Q[2]=-q*N,Q[6]=O*E+D,Q[10]=W-F*E}else if(J.order==="XZY"){let W=U*X,O=U*q,D=Y*X,F=Y*q;Q[0]=X*N,Q[4]=-E,Q[8]=q*N,Q[1]=W*E+F,Q[5]=U*N,Q[9]=O*E-D,Q[2]=D*E-O,Q[6]=Y*N,Q[10]=F*E+W}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(zY,J,_Y)}lookAt(J,Q,$){let Z=this.elements;if(o8.subVectors(J,Q),o8.lengthSq()===0)o8.z=1;if(o8.normalize(),v9.crossVectors($,o8),v9.lengthSq()===0){if(Math.abs($.z)===1)o8.x+=0.0001;else o8.z+=0.0001;o8.normalize(),v9.crossVectors($,o8)}return v9.normalize(),n7.crossVectors(o8,v9),Z[0]=v9.x,Z[4]=n7.x,Z[8]=o8.x,Z[1]=v9.y,Z[5]=n7.y,Z[9]=o8.y,Z[2]=v9.z,Z[6]=n7.z,Z[10]=o8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,U=$[0],Y=$[4],X=$[8],q=$[12],N=$[1],E=$[5],W=$[9],O=$[13],D=$[2],F=$[6],V=$[10],H=$[14],R=$[3],B=$[7],M=$[11],L=$[15],j=Z[0],I=Z[4],C=Z[8],y=Z[12],k=Z[1],G=Z[5],T=Z[9],x=Z[13],b=Z[2],p=Z[6],u=Z[10],m=Z[14],e=Z[3],n=Z[7],Q0=Z[11],q0=Z[15];return K[0]=U*j+Y*k+X*b+q*e,K[4]=U*I+Y*G+X*p+q*n,K[8]=U*C+Y*T+X*u+q*Q0,K[12]=U*y+Y*x+X*m+q*q0,K[1]=N*j+E*k+W*b+O*e,K[5]=N*I+E*G+W*p+O*n,K[9]=N*C+E*T+W*u+O*Q0,K[13]=N*y+E*x+W*m+O*q0,K[2]=D*j+F*k+V*b+H*e,K[6]=D*I+F*G+V*p+H*n,K[10]=D*C+F*T+V*u+H*Q0,K[14]=D*y+F*x+V*m+H*q0,K[3]=R*j+B*k+M*b+L*e,K[7]=R*I+B*G+M*p+L*n,K[11]=R*C+B*T+M*u+L*Q0,K[15]=R*y+B*x+M*m+L*q0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],U=J[1],Y=J[5],X=J[9],q=J[13],N=J[2],E=J[6],W=J[10],O=J[14],D=J[3],F=J[7],V=J[11],H=J[15];return D*(+K*X*E-Z*q*E-K*Y*W+$*q*W+Z*Y*O-$*X*O)+F*(+Q*X*O-Q*q*W+K*U*W-Z*U*O+Z*q*N-K*X*N)+V*(+Q*q*E-Q*Y*O-K*U*E+$*U*O+K*Y*N-$*q*N)+H*(-Z*Y*N-Q*X*E+Q*Y*W+Z*U*E-$*U*W+$*X*N)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],X=J[6],q=J[7],N=J[8],E=J[9],W=J[10],O=J[11],D=J[12],F=J[13],V=J[14],H=J[15],R=E*V*q-F*W*q+F*X*O-Y*V*O-E*X*H+Y*W*H,B=D*W*q-N*V*q-D*X*O+U*V*O+N*X*H-U*W*H,M=N*F*q-D*E*q+D*Y*O-U*F*O-N*Y*H+U*E*H,L=D*E*X-N*F*X-D*Y*W+U*F*W+N*Y*V-U*E*V,j=Q*R+$*B+Z*M+K*L;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/j;return J[0]=R*I,J[1]=(F*W*K-E*V*K-F*Z*O+$*V*O+E*Z*H-$*W*H)*I,J[2]=(Y*V*K-F*X*K+F*Z*q-$*V*q-Y*Z*H+$*X*H)*I,J[3]=(E*X*K-Y*W*K-E*Z*q+$*W*q+Y*Z*O-$*X*O)*I,J[4]=B*I,J[5]=(N*V*K-D*W*K+D*Z*O-Q*V*O-N*Z*H+Q*W*H)*I,J[6]=(D*X*K-U*V*K-D*Z*q+Q*V*q+U*Z*H-Q*X*H)*I,J[7]=(U*W*K-N*X*K+N*Z*q-Q*W*q-U*Z*O+Q*X*O)*I,J[8]=M*I,J[9]=(D*E*K-N*F*K-D*$*O+Q*F*O+N*$*H-Q*E*H)*I,J[10]=(U*F*K-D*Y*K+D*$*q-Q*F*q-U*$*H+Q*Y*H)*I,J[11]=(N*Y*K-U*E*K-N*$*q+Q*E*q+U*$*O-Q*Y*O)*I,J[12]=L*I,J[13]=(N*F*Z-D*E*Z+D*$*W-Q*F*W-N*$*V+Q*E*V)*I,J[14]=(D*Y*Z-U*F*Z-D*$*X+Q*F*X+U*$*V-Q*Y*V)*I,J[15]=(U*E*Z-N*Y*Z+N*$*X-Q*E*X-U*$*W+Q*Y*W)*I,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,U=J.x,Y=J.y,X=J.z,q=K*U,N=K*Y;return this.set(q*U+$,q*Y-Z*X,q*X+Z*Y,0,q*Y+Z*X,N*Y+$,N*X-Z*U,0,q*X-Z*Y,N*X+Z*U,K*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,U){return this.set(1,$,K,0,J,1,U,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,U=Q._y,Y=Q._z,X=Q._w,q=K+K,N=U+U,E=Y+Y,W=K*q,O=K*N,D=K*E,F=U*N,V=U*E,H=Y*E,R=X*q,B=X*N,M=X*E,L=$.x,j=$.y,I=$.z;return Z[0]=(1-(F+H))*L,Z[1]=(O+M)*L,Z[2]=(D-B)*L,Z[3]=0,Z[4]=(O-M)*j,Z[5]=(1-(W+H))*j,Z[6]=(V+R)*j,Z[7]=0,Z[8]=(D+B)*I,Z[9]=(V-R)*I,Z[10]=(1-(W+F))*I,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements,K=P6.set(Z[0],Z[1],Z[2]).length(),U=P6.set(Z[4],Z[5],Z[6]).length(),Y=P6.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)K=-K;J.x=Z[12],J.y=Z[13],J.z=Z[14],N9.copy(this);let q=1/K,N=1/U,E=1/Y;return N9.elements[0]*=q,N9.elements[1]*=q,N9.elements[2]*=q,N9.elements[4]*=N,N9.elements[5]*=N,N9.elements[6]*=N,N9.elements[8]*=E,N9.elements[9]*=E,N9.elements[10]*=E,Q.setFromRotationMatrix(N9),$.x=K,$.y=U,$.z=Y,this}makePerspective(J,Q,$,Z,K,U,Y=2000){let X=this.elements,q=2*K/(Q-J),N=2*K/($-Z),E=(Q+J)/(Q-J),W=($+Z)/($-Z),O,D;if(Y===2000)O=-(U+K)/(U-K),D=-2*U*K/(U-K);else if(Y===2001)O=-U/(U-K),D=-U*K/(U-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return X[0]=q,X[4]=0,X[8]=E,X[12]=0,X[1]=0,X[5]=N,X[9]=W,X[13]=0,X[2]=0,X[6]=0,X[10]=O,X[14]=D,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,Z,K,U,Y=2000){let X=this.elements,q=1/(Q-J),N=1/($-Z),E=1/(U-K),W=(Q+J)*q,O=($+Z)*N,D,F;if(Y===2000)D=(U+K)*E,F=-2*E;else if(Y===2001)D=K*E,F=-1*E;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return X[0]=2*q,X[4]=0,X[8]=0,X[12]=-W,X[1]=0,X[5]=2*N,X[9]=0,X[13]=-O,X[2]=0,X[6]=0,X[10]=F,X[14]=-D,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var P6=new w,N9=new F8,zY=new w(0,0,0),_Y=new w(1,1,1),v9=new w,n7=new w,o8=new w,HZ=new F8,FZ=new O9;class W9{constructor(J=0,Q=0,$=0,Z=W9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],U=Z[4],Y=Z[8],X=Z[1],q=Z[5],N=Z[9],E=Z[2],W=Z[6],O=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(a0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-N,O),this._z=Math.atan2(-U,K);else this._x=Math.atan2(W,q),this._z=0;break;case"YXZ":if(this._x=Math.asin(-a0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(Y,O),this._z=Math.atan2(X,q);else this._y=Math.atan2(-E,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(a0(W,-1,1)),Math.abs(W)<0.9999999)this._y=Math.atan2(-E,O),this._z=Math.atan2(-U,q);else this._y=0,this._z=Math.atan2(X,K);break;case"ZYX":if(this._y=Math.asin(-a0(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(W,O),this._z=Math.atan2(X,K);else this._x=0,this._z=Math.atan2(-U,q);break;case"YZX":if(this._z=Math.asin(a0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-N,q),this._y=Math.atan2(-E,K);else this._x=0,this._y=Math.atan2(Y,O);break;case"XZY":if(this._z=Math.asin(-a0(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(W,q),this._y=Math.atan2(Y,K);else this._x=Math.atan2(-N,O),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return HZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(HZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return FZ.setFromEuler(this),this.setFromQuaternion(FZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}W9.DEFAULT_ORDER="XYZ";class TJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var IY=0,RZ=new w,w6=new O9,k9=new F8,i7=new w,q7=new w,BY=new w,LY=new O9,VZ=new w(1,0,0),MZ=new w(0,1,0),GZ=new w(0,0,1),kZ={type:"added"},CY={type:"removed"},A6={type:"childadded",child:null},OQ={type:"childremoved",child:null};class B8 extends C9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:IY++}),this.uuid=Y6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=B8.DEFAULT_UP.clone();let J=new w,Q=new W9,$=new O9,Z=new w(1,1,1);function K(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new F8},normalMatrix:{value:new i0}}),this.matrix=new F8,this.matrixWorld=new F8,this.matrixAutoUpdate=B8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=B8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new TJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return w6.setFromAxisAngle(J,Q),this.quaternion.multiply(w6),this}rotateOnWorldAxis(J,Q){return w6.setFromAxisAngle(J,Q),this.quaternion.premultiply(w6),this}rotateX(J){return this.rotateOnAxis(VZ,J)}rotateY(J){return this.rotateOnAxis(MZ,J)}rotateZ(J){return this.rotateOnAxis(GZ,J)}translateOnAxis(J,Q){return RZ.copy(J).applyQuaternion(this.quaternion),this.position.add(RZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(VZ,J)}translateY(J){return this.translateOnAxis(MZ,J)}translateZ(J){return this.translateOnAxis(GZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(k9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)i7.copy(J);else i7.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),q7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)k9.lookAt(q7,i7,this.up);else k9.lookAt(i7,q7,this.up);if(this.quaternion.setFromRotationMatrix(k9),Z)k9.extractRotation(Z.matrixWorld),w6.setFromRotationMatrix(k9),this.quaternion.premultiply(w6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(kZ),A6.child=J,this.dispatchEvent(A6),A6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(CY),OQ.child=J,this.dispatchEvent(OQ),OQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),k9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),k9.multiply(J.parent.matrixWorld);return J.applyMatrix4(k9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(kZ),A6.child=J,this.dispatchEvent(A6),A6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,U=Z.length;K<U;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(q7,J,BY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(q7,LY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let K=0,U=Z.length;K<U;K++)Z[K].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function K(Y,X){if(Y[X.uuid]===void 0)Y[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let X=Y.shapes;if(Array.isArray(X))for(let q=0,N=X.length;q<N;q++){let E=X[q];K(J.shapes,E)}else K(J.shapes,X)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let X=0,q=this.material.length;X<q;X++)Y.push(K(J.materials,this.material[X]));Z.material=Y}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let X=this.animations[Y];Z.animations.push(K(J.animations,X))}}if(Q){let Y=U(J.geometries),X=U(J.materials),q=U(J.textures),N=U(J.images),E=U(J.shapes),W=U(J.skeletons),O=U(J.animations),D=U(J.nodes);if(Y.length>0)$.geometries=Y;if(X.length>0)$.materials=X;if(q.length>0)$.textures=q;if(N.length>0)$.images=N;if(E.length>0)$.shapes=E;if(W.length>0)$.skeletons=W;if(O.length>0)$.animations=O;if(D.length>0)$.nodes=D}return $.object=Z,$;function U(Y){let X=[];for(let q in Y){let N=Y[q];delete N.metadata,X.push(N)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}}B8.DEFAULT_UP=new w(0,1,0);B8.DEFAULT_MATRIX_AUTO_UPDATE=!0;B8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var q9=new w,z9=new w,DQ=new w,_9=new w,T6=new w,S6=new w,zZ=new w,HQ=new w,FQ=new w,RQ=new w,VQ=new E8,MQ=new E8,GQ=new E8;class $9{constructor(J=new w,Q=new w,$=new w){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),q9.subVectors(J,Q),Z.cross(q9);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){q9.subVectors(Z,Q),z9.subVectors($,Q),DQ.subVectors(J,Q);let U=q9.dot(q9),Y=q9.dot(z9),X=q9.dot(DQ),q=z9.dot(z9),N=z9.dot(DQ),E=U*q-Y*Y;if(E===0)return K.set(0,0,0),null;let W=1/E,O=(q*X-Y*N)*W,D=(U*N-Y*X)*W;return K.set(1-O-D,D,O)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,_9)===null)return!1;return _9.x>=0&&_9.y>=0&&_9.x+_9.y<=1}static getInterpolation(J,Q,$,Z,K,U,Y,X){if(this.getBarycoord(J,Q,$,Z,_9)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(K,_9.x),X.addScaledVector(U,_9.y),X.addScaledVector(Y,_9.z),X}static getInterpolatedAttribute(J,Q,$,Z,K,U){return VQ.setScalar(0),MQ.setScalar(0),GQ.setScalar(0),VQ.fromBufferAttribute(J,Q),MQ.fromBufferAttribute(J,$),GQ.fromBufferAttribute(J,Z),U.setScalar(0),U.addScaledVector(VQ,K.x),U.addScaledVector(MQ,K.y),U.addScaledVector(GQ,K.z),U}static isFrontFacing(J,Q,$,Z){return q9.subVectors($,Q),z9.subVectors(J,Q),q9.cross(z9).dot(Z)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return q9.subVectors(this.c,this.b),z9.subVectors(this.a,this.b),q9.cross(z9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return $9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return $9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return $9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return $9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return $9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,U,Y;T6.subVectors(Z,$),S6.subVectors(K,$),HQ.subVectors(J,$);let X=T6.dot(HQ),q=S6.dot(HQ);if(X<=0&&q<=0)return Q.copy($);FQ.subVectors(J,Z);let N=T6.dot(FQ),E=S6.dot(FQ);if(N>=0&&E<=N)return Q.copy(Z);let W=X*E-N*q;if(W<=0&&X>=0&&N<=0)return U=X/(X-N),Q.copy($).addScaledVector(T6,U);RQ.subVectors(J,K);let O=T6.dot(RQ),D=S6.dot(RQ);if(D>=0&&O<=D)return Q.copy(K);let F=O*q-X*D;if(F<=0&&q>=0&&D<=0)return Y=q/(q-D),Q.copy($).addScaledVector(S6,Y);let V=N*D-O*E;if(V<=0&&E-N>=0&&O-D>=0)return zZ.subVectors(K,Z),Y=(E-N)/(E-N+(O-D)),Q.copy(Z).addScaledVector(zZ,Y);let H=1/(V+F+W);return U=F*H,Y=W*H,Q.copy($).addScaledVector(T6,U).addScaledVector(S6,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var pK={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},f9={h:0,s:0,l:0},o7={h:0,s:0,l:0};function kQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class Q8{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,Y8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,Z=Y8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,Y8.toWorkingColorSpace(this,Z),this}setHSL(J,Q,$,Z=Y8.workingColorSpace){if(J=V$(J,1),Q=a0(Q,0,1),$=a0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-K;this.r=kQ(U,K,J+0.3333333333333333),this.g=kQ(U,K,J),this.b=kQ(U,K,J-0.3333333333333333)}return Y8.toWorkingColorSpace(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,U=Z[1],Y=Z[2];switch(U){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(100,parseInt(K[1],10))/100,Math.min(100,parseInt(K[2],10))/100,Math.min(100,parseInt(K[3],10))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],U=K.length;if(U===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(K,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=pK[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=I9(J.r),this.g=I9(J.g),this.b=I9(J.b),this}copyLinearToSRGB(J){return this.r=b6(J.r),this.g=b6(J.g),this.b=b6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return Y8.fromWorkingColorSpace(v8.copy(this),J),Math.round(a0(v8.r*255,0,255))*65536+Math.round(a0(v8.g*255,0,255))*256+Math.round(a0(v8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=Y8.workingColorSpace){Y8.fromWorkingColorSpace(v8.copy(this),Q);let{r:$,g:Z,b:K}=v8,U=Math.max($,Z,K),Y=Math.min($,Z,K),X,q,N=(Y+U)/2;if(Y===U)X=0,q=0;else{let E=U-Y;switch(q=N<=0.5?E/(U+Y):E/(2-U-Y),U){case $:X=(Z-K)/E+(Z<K?6:0);break;case Z:X=(K-$)/E+2;break;case K:X=($-Z)/E+4;break}X/=6}return J.h=X,J.s=q,J.l=N,J}getRGB(J,Q=Y8.workingColorSpace){return Y8.fromWorkingColorSpace(v8.copy(this),Q),J.r=v8.r,J.g=v8.g,J.b=v8.b,J}getStyle(J="srgb"){Y8.fromWorkingColorSpace(v8.copy(this),J);let{r:Q,g:$,b:Z}=v8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(f9),this.setHSL(f9.h+J,f9.s+Q,f9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(f9),J.getHSL(o7);let $=D7(f9.h,o7.h,Q),Z=D7(f9.s,o7.s,Q),K=D7(f9.l,o7.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var v8=new Q8;Q8.NAMES=pK;var PY=0;class q6 extends C9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:PY++}),this.uuid=Y6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q8(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let U=[];for(let Y in K){let X=K[Y];delete X.metadata,U.push(X)}return U}if(Q){let K=Z(J.textures),U=Z(J.images);if(K.length>0)$.textures=K;if(U.length>0)$.images=U}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class s6 extends q6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q8(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new W9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var I8=new w,a7=new D0;class u8{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)a7.fromBufferAttribute(this,Q),a7.applyMatrix3(J),this.setXY(Q,a7.x,a7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)I8.fromBufferAttribute(this,Q),I8.applyMatrix3(J),this.setXYZ(Q,I8.x,I8.y,I8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)I8.fromBufferAttribute(this,Q),I8.applyMatrix4(J),this.setXYZ(Q,I8.x,I8.y,I8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)I8.fromBufferAttribute(this,Q),I8.applyNormalMatrix(J),this.setXYZ(Q,I8.x,I8.y,I8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)I8.fromBufferAttribute(this,Q),I8.transformDirection(J),this.setXYZ(Q,I8.x,I8.y,I8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=f6($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=h8($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=f6(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=h8(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=f6(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=h8(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=f6(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=h8(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=f6(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=h8(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=h8(Q,this.array),$=h8($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=h8(Q,this.array),$=h8($,this.array),Z=h8(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=h8(Q,this.array),$=h8($,this.array),Z=h8(Z,this.array),K=h8(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class SJ extends u8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class jJ extends u8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class K8 extends u8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var wY=0,Q9=new F8,zQ=new B8,j6=new w,a8=new N6,E7=new N6,T8=new w;class L8 extends C9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wY++}),this.uuid=Y6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((G$(J))?jJ:SJ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new i0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return Q9.makeRotationFromQuaternion(J),this.applyMatrix4(Q9),this}rotateX(J){return Q9.makeRotationX(J),this.applyMatrix4(Q9),this}rotateY(J){return Q9.makeRotationY(J),this.applyMatrix4(Q9),this}rotateZ(J){return Q9.makeRotationZ(J),this.applyMatrix4(Q9),this}translate(J,Q,$){return Q9.makeTranslation(J,Q,$),this.applyMatrix4(Q9),this}scale(J,Q,$){return Q9.makeScale(J,Q,$),this.applyMatrix4(Q9),this}lookAt(J){return zQ.lookAt(J),zQ.updateMatrix(),this.applyMatrix4(zQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(j6).negate(),this.translate(j6.x,j6.y,j6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let U=J[Z];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new K8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new N6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(a8.setFromBufferAttribute(K),this.morphTargetsRelative)T8.addVectors(this.boundingBox.min,a8.min),this.boundingBox.expandByPoint(T8),T8.addVectors(this.boundingBox.max,a8.max),this.boundingBox.expandByPoint(T8);else this.boundingBox.expandByPoint(a8.min),this.boundingBox.expandByPoint(a8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new A7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(J){let $=this.boundingSphere.center;if(a8.setFromBufferAttribute(J),Q)for(let K=0,U=Q.length;K<U;K++){let Y=Q[K];if(E7.setFromBufferAttribute(Y),this.morphTargetsRelative)T8.addVectors(a8.min,E7.min),a8.expandByPoint(T8),T8.addVectors(a8.max,E7.max),a8.expandByPoint(T8);else a8.expandByPoint(E7.min),a8.expandByPoint(E7.max)}a8.getCenter($);let Z=0;for(let K=0,U=J.count;K<U;K++)T8.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(T8));if(Q)for(let K=0,U=Q.length;K<U;K++){let Y=Q[K],X=this.morphTargetsRelative;for(let q=0,N=Y.count;q<N;q++){if(T8.fromBufferAttribute(Y,q),X)j6.fromBufferAttribute(J,q),T8.add(j6);Z=Math.max(Z,$.distanceToSquared(T8))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new u8(new Float32Array(4*$.count),4));let U=this.getAttribute("tangent"),Y=[],X=[];for(let C=0;C<$.count;C++)Y[C]=new w,X[C]=new w;let q=new w,N=new w,E=new w,W=new D0,O=new D0,D=new D0,F=new w,V=new w;function H(C,y,k){q.fromBufferAttribute($,C),N.fromBufferAttribute($,y),E.fromBufferAttribute($,k),W.fromBufferAttribute(K,C),O.fromBufferAttribute(K,y),D.fromBufferAttribute(K,k),N.sub(q),E.sub(q),O.sub(W),D.sub(W);let G=1/(O.x*D.y-D.x*O.y);if(!isFinite(G))return;F.copy(N).multiplyScalar(D.y).addScaledVector(E,-O.y).multiplyScalar(G),V.copy(E).multiplyScalar(O.x).addScaledVector(N,-D.x).multiplyScalar(G),Y[C].add(F),Y[y].add(F),Y[k].add(F),X[C].add(V),X[y].add(V),X[k].add(V)}let R=this.groups;if(R.length===0)R=[{start:0,count:J.count}];for(let C=0,y=R.length;C<y;++C){let k=R[C],G=k.start,T=k.count;for(let x=G,b=G+T;x<b;x+=3)H(J.getX(x+0),J.getX(x+1),J.getX(x+2))}let B=new w,M=new w,L=new w,j=new w;function I(C){L.fromBufferAttribute(Z,C),j.copy(L);let y=Y[C];B.copy(y),B.sub(L.multiplyScalar(L.dot(y))).normalize(),M.crossVectors(j,y);let G=M.dot(X[C])<0?-1:1;U.setXYZW(C,B.x,B.y,B.z,G)}for(let C=0,y=R.length;C<y;++C){let k=R[C],G=k.start,T=k.count;for(let x=G,b=G+T;x<b;x+=3)I(J.getX(x+0)),I(J.getX(x+1)),I(J.getX(x+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new u8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let W=0,O=$.count;W<O;W++)$.setXYZ(W,0,0,0);let Z=new w,K=new w,U=new w,Y=new w,X=new w,q=new w,N=new w,E=new w;if(J)for(let W=0,O=J.count;W<O;W+=3){let D=J.getX(W+0),F=J.getX(W+1),V=J.getX(W+2);Z.fromBufferAttribute(Q,D),K.fromBufferAttribute(Q,F),U.fromBufferAttribute(Q,V),N.subVectors(U,K),E.subVectors(Z,K),N.cross(E),Y.fromBufferAttribute($,D),X.fromBufferAttribute($,F),q.fromBufferAttribute($,V),Y.add(N),X.add(N),q.add(N),$.setXYZ(D,Y.x,Y.y,Y.z),$.setXYZ(F,X.x,X.y,X.z),$.setXYZ(V,q.x,q.y,q.z)}else for(let W=0,O=Q.count;W<O;W+=3)Z.fromBufferAttribute(Q,W+0),K.fromBufferAttribute(Q,W+1),U.fromBufferAttribute(Q,W+2),N.subVectors(U,K),E.subVectors(Z,K),N.cross(E),$.setXYZ(W+0,N.x,N.y,N.z),$.setXYZ(W+1,N.x,N.y,N.z),$.setXYZ(W+2,N.x,N.y,N.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)T8.fromBufferAttribute(J,Q),T8.normalize(),J.setXYZ(Q,T8.x,T8.y,T8.z)}toNonIndexed(){function J(Y,X){let{array:q,itemSize:N,normalized:E}=Y,W=new q.constructor(X.length*N),O=0,D=0;for(let F=0,V=X.length;F<V;F++){if(Y.isInterleavedBufferAttribute)O=X[F]*Y.data.stride+Y.offset;else O=X[F]*N;for(let H=0;H<N;H++)W[D++]=q[O++]}return new u8(W,N,E)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new L8,$=this.index.array,Z=this.attributes;for(let Y in Z){let X=Z[Y],q=J(X,$);Q.setAttribute(Y,q)}let K=this.morphAttributes;for(let Y in K){let X=[],q=K[Y];for(let N=0,E=q.length;N<E;N++){let W=q[N],O=J(W,$);X.push(O)}Q.morphAttributes[Y]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let Y=0,X=U.length;Y<X;Y++){let q=U[Y];Q.addGroup(q.start,q.count,q.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let X=this.parameters;for(let q in X)if(X[q]!==void 0)J[q]=X[q];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let q=$[X];J.data.attributes[X]=q.toJSON(J.data)}let Z={},K=!1;for(let X in this.morphAttributes){let q=this.morphAttributes[X],N=[];for(let E=0,W=q.length;E<W;E++){let O=q[E];N.push(O.toJSON(J.data))}if(N.length>0)Z[X]=N,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let Z=J.attributes;for(let q in Z){let N=Z[q];this.setAttribute(q,N.clone(Q))}let K=J.morphAttributes;for(let q in K){let N=[],E=K[q];for(let W=0,O=E.length;W<O;W++)N.push(E[W].clone(Q));this.morphAttributes[q]=N}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let q=0,N=U.length;q<N;q++){let E=U[q];this.addGroup(E.start,E.count,E.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var _Z=new F8,t9=new T7,r7=new A7,IZ=new w,t7=new w,e7=new w,JJ=new w,_Q=new w,QJ=new w,BZ=new w,$J=new w;class A extends B8{constructor(J=new L8,Q=new s6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,U=Z.length;K<U;K++){let Y=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,K=$.morphAttributes.position,U=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let Y=this.morphTargetInfluences;if(K&&Y){QJ.set(0,0,0);for(let X=0,q=K.length;X<q;X++){let N=Y[X],E=K[X];if(N===0)continue;if(_Q.fromBufferAttribute(E,J),U)QJ.addScaledVector(_Q,N);else QJ.addScaledVector(_Q.sub(Q),N)}Q.add(QJ)}return Q}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(r7.copy($.boundingSphere),r7.applyMatrix4(K),t9.copy(J.ray).recast(J.near),r7.containsPoint(t9.origin)===!1){if(t9.intersectSphere(r7,IZ)===null)return;if(t9.origin.distanceToSquared(IZ)>(J.far-J.near)**2)return}if(_Z.copy(K).invert(),t9.copy(J.ray).applyMatrix4(_Z),$.boundingBox!==null){if(t9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,t9)}_computeIntersections(J,Q,$){let Z,K=this.geometry,U=this.material,Y=K.index,X=K.attributes.position,q=K.attributes.uv,N=K.attributes.uv1,E=K.attributes.normal,W=K.groups,O=K.drawRange;if(Y!==null)if(Array.isArray(U))for(let D=0,F=W.length;D<F;D++){let V=W[D],H=U[V.materialIndex],R=Math.max(V.start,O.start),B=Math.min(Y.count,Math.min(V.start+V.count,O.start+O.count));for(let M=R,L=B;M<L;M+=3){let j=Y.getX(M),I=Y.getX(M+1),C=Y.getX(M+2);if(Z=ZJ(this,H,J,$,q,N,E,j,I,C),Z)Z.faceIndex=Math.floor(M/3),Z.face.materialIndex=V.materialIndex,Q.push(Z)}}else{let D=Math.max(0,O.start),F=Math.min(Y.count,O.start+O.count);for(let V=D,H=F;V<H;V+=3){let R=Y.getX(V),B=Y.getX(V+1),M=Y.getX(V+2);if(Z=ZJ(this,U,J,$,q,N,E,R,B,M),Z)Z.faceIndex=Math.floor(V/3),Q.push(Z)}}else if(X!==void 0)if(Array.isArray(U))for(let D=0,F=W.length;D<F;D++){let V=W[D],H=U[V.materialIndex],R=Math.max(V.start,O.start),B=Math.min(X.count,Math.min(V.start+V.count,O.start+O.count));for(let M=R,L=B;M<L;M+=3){let j=M,I=M+1,C=M+2;if(Z=ZJ(this,H,J,$,q,N,E,j,I,C),Z)Z.faceIndex=Math.floor(M/3),Z.face.materialIndex=V.materialIndex,Q.push(Z)}}else{let D=Math.max(0,O.start),F=Math.min(X.count,O.start+O.count);for(let V=D,H=F;V<H;V+=3){let R=V,B=V+1,M=V+2;if(Z=ZJ(this,U,J,$,q,N,E,R,B,M),Z)Z.faceIndex=Math.floor(V/3),Q.push(Z)}}}}function AY(J,Q,$,Z,K,U,Y,X){let q;if(Q.side===1)q=Z.intersectTriangle(Y,U,K,!0,X);else q=Z.intersectTriangle(K,U,Y,Q.side===0,X);if(q===null)return null;$J.copy(X),$J.applyMatrix4(J.matrixWorld);let N=$.ray.origin.distanceTo($J);if(N<$.near||N>$.far)return null;return{distance:N,point:$J.clone(),object:J}}function ZJ(J,Q,$,Z,K,U,Y,X,q,N){J.getVertexPosition(X,t7),J.getVertexPosition(q,e7),J.getVertexPosition(N,JJ);let E=AY(J,Q,$,Z,t7,e7,JJ,BZ);if(E){let W=new w;if($9.getBarycoord(BZ,t7,e7,JJ,W),K)E.uv=$9.getInterpolatedAttribute(K,X,q,N,W,new D0);if(U)E.uv1=$9.getInterpolatedAttribute(U,X,q,N,W,new D0);if(Y){if(E.normal=$9.getInterpolatedAttribute(Y,X,q,N,W,new w),E.normal.dot(Z.direction)>0)E.normal.multiplyScalar(-1)}let O={a:X,b:q,c:N,normal:new w,materialIndex:0};$9.getNormal(t7,e7,JJ,O.normal),E.face=O,E.barycoord=W}return E}class s extends L8{constructor(J=1,Q=1,$=1,Z=1,K=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:U};let Y=this;Z=Math.floor(Z),K=Math.floor(K),U=Math.floor(U);let X=[],q=[],N=[],E=[],W=0,O=0;D("z","y","x",-1,-1,$,Q,J,U,K,0),D("z","y","x",1,-1,$,Q,-J,U,K,1),D("x","z","y",1,1,J,$,Q,Z,U,2),D("x","z","y",1,-1,J,$,-Q,Z,U,3),D("x","y","z",1,-1,J,Q,$,Z,K,4),D("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(X),this.setAttribute("position",new K8(q,3)),this.setAttribute("normal",new K8(N,3)),this.setAttribute("uv",new K8(E,2));function D(F,V,H,R,B,M,L,j,I,C,y){let k=M/I,G=L/C,T=M/2,x=L/2,b=j/2,p=I+1,u=C+1,m=0,e=0,n=new w;for(let Q0=0;Q0<u;Q0++){let q0=Q0*G-x;for(let R0=0;R0<p;R0++){let A0=R0*k-T;n[F]=A0*R,n[V]=q0*B,n[H]=b,q.push(n.x,n.y,n.z),n[F]=0,n[V]=0,n[H]=j>0?1:-1,N.push(n.x,n.y,n.z),E.push(R0/I),E.push(1-Q0/C),m+=1}}for(let Q0=0;Q0<C;Q0++)for(let q0=0;q0<I;q0++){let R0=W+q0+p*Q0,A0=W+q0+p*(Q0+1),i=W+(q0+1)+p*(Q0+1),Y0=W+(q0+1)+p*Q0;X.push(R0,A0,Y0),X.push(A0,i,Y0),e+=6}Y.addGroup(O,e,y),O+=e,W+=m}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new s(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function E6(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(K&&(K.isColor||K.isMatrix3||K.isMatrix4||K.isVector2||K.isVector3||K.isVector4||K.isTexture||K.isQuaternion))if(K.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function x8(J){let Q={};for(let $=0;$<J.length;$++){let Z=E6(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function TY(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function I$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return Y8.workingColorSpace}var mK={clone:E6,merge:x8},SY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class R9 extends q6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=SY,this.fragmentShader=jY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=E6(J.uniforms),this.uniformsGroups=TY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let U=this.uniforms[Z].value;if(U&&U.isTexture)Q.uniforms[Z]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[Z]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[Z]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[Z]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[Z]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[Z]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[Z]={type:"m4",value:U.toArray()};else Q.uniforms[Z]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class yJ extends B8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new F8,this.projectionMatrix=new F8,this.projectionMatrixInverse=new F8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var x9=new w,LZ=new D0,CZ=new D0;class j8 extends yJ{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=J6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(O7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return J6*2*Math.atan(Math.tan(O7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){x9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(x9.x,x9.y).multiplyScalar(-J/x9.z),x9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(x9.x,x9.y).multiplyScalar(-J/x9.z)}getViewSize(J,Q){return this.getViewBounds(J,LZ,CZ),Q.subVectors(CZ,LZ)}setViewOffset(J,Q,$,Z,K,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(O7*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:q}=U;K+=U.offsetX*Z/X,Q-=U.offsetY*$/q,Z*=U.width/X,$*=U.height/q}let Y=this.filmOffset;if(Y!==0)K+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var y6=-90,v6=1;class B$ extends B8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new j8(y6,v6,J,Q);Z.layers=this.layers,this.add(Z);let K=new j8(y6,v6,J,Q);K.layers=this.layers,this.add(K);let U=new j8(y6,v6,J,Q);U.layers=this.layers,this.add(U);let Y=new j8(y6,v6,J,Q);Y.layers=this.layers,this.add(Y);let X=new j8(y6,v6,J,Q);X.layers=this.layers,this.add(X);let q=new j8(y6,v6,J,Q);q.layers=this.layers,this.add(q)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,U,Y,X]=Q;for(let q of Q)this.remove(q);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let q of Q)this.add(q),q.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,U,Y,X,q,N]=this.children,E=J.getRenderTarget(),W=J.getActiveCubeFace(),O=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let F=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,Z),J.render(Q,K),J.setRenderTarget($,1,Z),J.render(Q,U),J.setRenderTarget($,2,Z),J.render(Q,Y),J.setRenderTarget($,3,Z),J.render(Q,X),J.setRenderTarget($,4,Z),J.render(Q,q),$.texture.generateMipmaps=F,J.setRenderTarget($,5,Z),J.render(Q,N),J.setRenderTarget(E,W,O),J.xr.enabled=D,$.texture.needsPMREMUpdate=!0}}class vJ extends f8{constructor(J,Q,$,Z,K,U,Y,X,q,N){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,Z,K,U,Y,X,q,N);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class L$ extends P9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new vJ(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new s(5,5,5),K=new R9({name:"CubemapFromEquirect",uniforms:E6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});K.uniforms.tEquirect.value=Q;let U=new A(Z,K),Y=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new B$(1,10,this).update(J,U),Q.minFilter=Y,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q,$,Z){let K=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,Z);J.setRenderTarget(K)}}class S7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new Q8(J),this.density=Q}clone(){return new S7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class n6 extends B8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new W9,this.environmentIntensity=1,this.environmentRotation=new W9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var IQ=new w,yY=new w,vY=new i0;class E9{constructor(J=new w(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=IQ.subVectors($,Q).cross(yY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(IQ),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if(K<0||K>1)return null;return Q.copy(J.start).addScaledVector($,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||vY.getNormalMatrix(J),Z=this.coplanarPoint(IQ).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var e9=new A7,KJ=new w;class j7{constructor(J=new E9,Q=new E9,$=new E9,Z=new E9,K=new E9,U=new E9){this.planes=[J,Q,$,Z,K,U]}set(J,Q,$,Z,K,U){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(Z),Y[4].copy(K),Y[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,Z=J.elements,K=Z[0],U=Z[1],Y=Z[2],X=Z[3],q=Z[4],N=Z[5],E=Z[6],W=Z[7],O=Z[8],D=Z[9],F=Z[10],V=Z[11],H=Z[12],R=Z[13],B=Z[14],M=Z[15];if($[0].setComponents(X-K,W-q,V-O,M-H).normalize(),$[1].setComponents(X+K,W+q,V+O,M+H).normalize(),$[2].setComponents(X+U,W+N,V+D,M+R).normalize(),$[3].setComponents(X-U,W-N,V-D,M-R).normalize(),$[4].setComponents(X-Y,W-E,V-F,M-B).normalize(),Q===2000)$[5].setComponents(X+Y,W+E,V+F,M+B).normalize();else if(Q===2001)$[5].setComponents(Y,E,F,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();e9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();e9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(e9)}intersectsSprite(J){return e9.center.set(0,0,0),e9.radius=0.7071067811865476,e9.applyMatrix4(J.matrixWorld),this.intersectsSphere(e9)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(KJ.x=Z.normal.x>0?J.max.x:J.min.x,KJ.y=Z.normal.y>0?J.max.y:J.min.y,KJ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(KJ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class x0 extends B8{constructor(){super();this.isGroup=!0,this.type="Group"}}class fJ extends f8{constructor(J,Q,$,Z,K,U,Y,X,q){super(J,Q,$,Z,K,U,Y,X,q);this.isCanvasTexture=!0,this.needsUpdate=!0}}class xJ extends f8{constructor(J,Q,$,Z,K,U,Y,X,q,N=1026){if(N!==1026&&N!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&N===1026)$=1014;if($===void 0&&N===1027)$=1020;super(null,Z,K,U,Y,X,N,$,q);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=Y!==void 0?Y:1003,this.minFilter=X!==void 0?X:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class Z9{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let U=1;U<=J;U++)$=this.getPoint(U/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),Z=0,K=$.length,U;if(Q)U=Q;else U=J*$[K-1];let Y=0,X=K-1,q;while(Y<=X)if(Z=Math.floor(Y+(X-Y)/2),q=$[Z]-U,q<0)Y=Z+1;else if(q>0)X=Z-1;else{X=Z;break}if(Z=X,$[Z]===U)return Z/(K-1);let N=$[Z],W=$[Z+1]-N,O=(U-N)/W;return(Z+O)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let U=this.getPoint(Z),Y=this.getPoint(K),X=Q||(U.isVector2?new D0:new w);return X.copy(Y).sub(U).normalize(),X}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new w,Z=[],K=[],U=[],Y=new w,X=new F8;for(let O=0;O<=J;O++){let D=O/J;Z[O]=this.getTangentAt(D,new w)}K[0]=new w,U[0]=new w;let q=Number.MAX_VALUE,N=Math.abs(Z[0].x),E=Math.abs(Z[0].y),W=Math.abs(Z[0].z);if(N<=q)q=N,$.set(1,0,0);if(E<=q)q=E,$.set(0,1,0);if(W<=q)$.set(0,0,1);Y.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],Y),U[0].crossVectors(Z[0],K[0]);for(let O=1;O<=J;O++){if(K[O]=K[O-1].clone(),U[O]=U[O-1].clone(),Y.crossVectors(Z[O-1],Z[O]),Y.length()>Number.EPSILON){Y.normalize();let D=Math.acos(a0(Z[O-1].dot(Z[O]),-1,1));K[O].applyMatrix4(X.makeRotationAxis(Y,D))}U[O].crossVectors(Z[O],K[O])}if(Q===!0){let O=Math.acos(a0(K[0].dot(K[J]),-1,1));if(O/=J,Z[0].dot(Y.crossVectors(K[0],K[J]))>0)O=-O;for(let D=1;D<=J;D++)K[D].applyMatrix4(X.makeRotationAxis(Z[D],O*D)),U[D].crossVectors(Z[D],K[D])}return{tangents:Z,normals:K,binormals:U}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class y7 extends Z9{constructor(J=0,Q=0,$=1,Z=1,K=0,U=Math.PI*2,Y=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=U,this.aClockwise=Y,this.aRotation=X}getPoint(J,Q=new D0){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,U=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(U)K=0;else K=Z;if(this.aClockwise===!0&&!U)if(K===Z)K=-Z;else K=K-Z;let Y=this.aStartAngle+J*K,X=this.aX+this.xRadius*Math.cos(Y),q=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let N=Math.cos(this.aRotation),E=Math.sin(this.aRotation),W=X-this.aX,O=q-this.aY;X=W*N-O*E+this.aX,q=W*E+O*N+this.aY}return $.set(X,q)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class C$ extends y7{constructor(J,Q,$,Z,K,U){super(J,Q,$,$,Z,K,U);this.isArcCurve=!0,this.type="ArcCurve"}}function P$(){let J=0,Q=0,$=0,Z=0;function K(U,Y,X,q){J=U,Q=X,$=-3*U+3*Y-2*X-q,Z=2*U-2*Y+X+q}return{initCatmullRom:function(U,Y,X,q,N){K(Y,X,N*(X-U),N*(q-Y))},initNonuniformCatmullRom:function(U,Y,X,q,N,E,W){let O=(Y-U)/N-(X-U)/(N+E)+(X-Y)/E,D=(X-Y)/E-(q-Y)/(E+W)+(q-X)/W;O*=E,D*=E,K(Y,X,O,D)},calc:function(U){let Y=U*U,X=Y*U;return J+Q*U+$*Y+Z*X}}}var UJ=new w,BQ=new P$,LQ=new P$,CQ=new P$;class d9 extends Z9{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new w){let $=Q,Z=this.points,K=Z.length,U=(K-(this.closed?0:1))*J,Y=Math.floor(U),X=U-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/K)+1)*K;else if(X===0&&Y===K-1)Y=K-2,X=1;let q,N;if(this.closed||Y>0)q=Z[(Y-1)%K];else UJ.subVectors(Z[0],Z[1]).add(Z[0]),q=UJ;let E=Z[Y%K],W=Z[(Y+1)%K];if(this.closed||Y+2<K)N=Z[(Y+2)%K];else UJ.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),N=UJ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let O=this.curveType==="chordal"?0.5:0.25,D=Math.pow(q.distanceToSquared(E),O),F=Math.pow(E.distanceToSquared(W),O),V=Math.pow(W.distanceToSquared(N),O);if(F<0.0001)F=1;if(D<0.0001)D=F;if(V<0.0001)V=F;BQ.initNonuniformCatmullRom(q.x,E.x,W.x,N.x,D,F,V),LQ.initNonuniformCatmullRom(q.y,E.y,W.y,N.y,D,F,V),CQ.initNonuniformCatmullRom(q.z,E.z,W.z,N.z,D,F,V)}else if(this.curveType==="catmullrom")BQ.initCatmullRom(q.x,E.x,W.x,N.x,this.tension),LQ.initCatmullRom(q.y,E.y,W.y,N.y,this.tension),CQ.initCatmullRom(q.z,E.z,W.z,N.z,this.tension);return $.set(BQ.calc(X),LQ.calc(X),CQ.calc(X)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new w().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function PZ(J,Q,$,Z,K){let U=(Z-Q)*0.5,Y=(K-$)*0.5,X=J*J,q=J*X;return(2*$-2*Z+U+Y)*q+(-3*$+3*Z-2*U-Y)*X+U*J+$}function fY(J,Q){let $=1-J;return $*$*Q}function xY(J,Q){return 2*(1-J)*J*Q}function bY(J,Q){return J*J*Q}function H7(J,Q,$,Z){return fY(J,Q)+xY(J,$)+bY(J,Z)}function hY(J,Q){let $=1-J;return $*$*$*Q}function gY(J,Q){let $=1-J;return 3*$*$*J*Q}function pY(J,Q){return 3*(1-J)*J*J*Q}function mY(J,Q){return J*J*J*Q}function F7(J,Q,$,Z,K){return hY(J,Q)+gY(J,$)+pY(J,Z)+mY(J,K)}class bJ extends Z9{constructor(J=new D0,Q=new D0,$=new D0,Z=new D0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new D0){let $=Q,Z=this.v0,K=this.v1,U=this.v2,Y=this.v3;return $.set(F7(J,Z.x,K.x,U.x,Y.x),F7(J,Z.y,K.y,U.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class w$ extends Z9{constructor(J=new w,Q=new w,$=new w,Z=new w){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new w){let $=Q,Z=this.v0,K=this.v1,U=this.v2,Y=this.v3;return $.set(F7(J,Z.x,K.x,U.x,Y.x),F7(J,Z.y,K.y,U.y,Y.y),F7(J,Z.z,K.z,U.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class hJ extends Z9{constructor(J=new D0,Q=new D0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new D0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new D0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class A$ extends Z9{constructor(J=new w,Q=new w){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new w){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new w){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class gJ extends Z9{constructor(J=new D0,Q=new D0,$=new D0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new D0){let $=Q,Z=this.v0,K=this.v1,U=this.v2;return $.set(H7(J,Z.x,K.x,U.x),H7(J,Z.y,K.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class pJ extends Z9{constructor(J=new w,Q=new w,$=new w){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new w){let $=Q,Z=this.v0,K=this.v1,U=this.v2;return $.set(H7(J,Z.x,K.x,U.x),H7(J,Z.y,K.y,U.y),H7(J,Z.z,K.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class mJ extends Z9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new D0){let $=Q,Z=this.points,K=(Z.length-1)*J,U=Math.floor(K),Y=K-U,X=Z[U===0?U:U-1],q=Z[U],N=Z[U>Z.length-2?Z.length-1:U+1],E=Z[U>Z.length-3?Z.length-1:U+2];return $.set(PZ(Y,X.x,q.x,N.x,E.x),PZ(Y,X.y,q.y,N.y,E.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new D0().fromArray(Z))}return this}}var qJ=Object.freeze({__proto__:null,ArcCurve:C$,CatmullRomCurve3:d9,CubicBezierCurve:bJ,CubicBezierCurve3:w$,EllipseCurve:y7,LineCurve:hJ,LineCurve3:A$,QuadraticBezierCurve:gJ,QuadraticBezierCurve3:pJ,SplineCurve:mJ});class T$ extends Z9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qJ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let U=Z[K]-$,Y=this.curves[K],X=Y.getLength(),q=X===0?0:1-U/X;return Y.getPointAt(q,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let U=K[Z],Y=U.isEllipseCurve?J*2:U.isLineCurve||U.isLineCurve3?1:U.isSplineCurve?J*U.points.length:J,X=U.getPoints(Y);for(let q=0;q<X.length;q++){let N=X[q];if($&&$.equals(N))continue;Q.push(N),$=N}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new qJ[Z.type]().fromJSON(Z))}return this}}class Q6 extends T${constructor(J){super();if(this.type="Path",this.currentPoint=new D0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new hJ(this.currentPoint.clone(),new D0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new gJ(this.currentPoint.clone(),new D0(J,Q),new D0($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,U){let Y=new bJ(this.currentPoint.clone(),new D0(J,Q),new D0($,Z),new D0(K,U));return this.curves.push(Y),this.currentPoint.set(K,U),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new mJ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,U){let Y=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+Y,Q+X,$,Z,K,U),this}absarc(J,Q,$,Z,K,U){return this.absellipse(J,Q,$,$,Z,K,U),this}ellipse(J,Q,$,Z,K,U,Y,X){let q=this.currentPoint.x,N=this.currentPoint.y;return this.absellipse(J+q,Q+N,$,Z,K,U,Y,X),this}absellipse(J,Q,$,Z,K,U,Y,X){let q=new y7(J,Q,$,Z,K,U,Y,X);if(this.curves.length>0){let E=q.getPoint(0);if(!E.equals(this.currentPoint))this.lineTo(E.x,E.y)}this.curves.push(q);let N=q.getPoint(1);return this.currentPoint.copy(N),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class u9 extends L8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],U=[],Y=[],X=[],q=new w,N=new D0;U.push(0,0,0),Y.push(0,0,1),X.push(0.5,0.5);for(let E=0,W=3;E<=Q;E++,W+=3){let O=$+E/Q*Z;q.x=J*Math.cos(O),q.y=J*Math.sin(O),U.push(q.x,q.y,q.z),Y.push(0,0,1),N.x=(U[W]/J+1)/2,N.y=(U[W+1]/J+1)/2,X.push(N.x,N.y)}for(let E=1;E<=Q;E++)K.push(E,E+1,0);this.setIndex(K),this.setAttribute("position",new K8(U,3)),this.setAttribute("normal",new K8(Y,3)),this.setAttribute("uv",new K8(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new u9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class s0 extends L8{constructor(J=1,Q=1,$=1,Z=32,K=1,U=!1,Y=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:U,thetaStart:Y,thetaLength:X};let q=this;Z=Math.floor(Z),K=Math.floor(K);let N=[],E=[],W=[],O=[],D=0,F=[],V=$/2,H=0;if(R(),U===!1){if(J>0)B(!0);if(Q>0)B(!1)}this.setIndex(N),this.setAttribute("position",new K8(E,3)),this.setAttribute("normal",new K8(W,3)),this.setAttribute("uv",new K8(O,2));function R(){let M=new w,L=new w,j=0,I=(Q-J)/$;for(let C=0;C<=K;C++){let y=[],k=C/K,G=k*(Q-J)+J;for(let T=0;T<=Z;T++){let x=T/Z,b=x*X+Y,p=Math.sin(b),u=Math.cos(b);L.x=G*p,L.y=-k*$+V,L.z=G*u,E.push(L.x,L.y,L.z),M.set(p,I,u).normalize(),W.push(M.x,M.y,M.z),O.push(x,1-k),y.push(D++)}F.push(y)}for(let C=0;C<Z;C++)for(let y=0;y<K;y++){let k=F[y][C],G=F[y+1][C],T=F[y+1][C+1],x=F[y][C+1];if(J>0||y!==0)N.push(k,G,x),j+=3;if(Q>0||y!==K-1)N.push(G,T,x),j+=3}q.addGroup(H,j,0),H+=j}function B(M){let L=D,j=new D0,I=new w,C=0,y=M===!0?J:Q,k=M===!0?1:-1;for(let T=1;T<=Z;T++)E.push(0,V*k,0),W.push(0,k,0),O.push(0.5,0.5),D++;let G=D;for(let T=0;T<=Z;T++){let b=T/Z*X+Y,p=Math.cos(b),u=Math.sin(b);I.x=y*u,I.y=V*k,I.z=y*p,E.push(I.x,I.y,I.z),W.push(0,k,0),j.x=p*0.5+0.5,j.y=u*0.5*k+0.5,O.push(j.x,j.y),D++}for(let T=0;T<Z;T++){let x=L+T,b=G+T;if(M===!0)N.push(b,b+1,x);else N.push(b+1,b,x);C+=3}q.addGroup(H,C,M===!0?1:2),H+=C}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new s0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class v7 extends s0{constructor(J=1,Q=1,$=32,Z=1,K=!1,U=0,Y=Math.PI*2){super(0,J,Q,$,Z,K,U,Y);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:U,thetaLength:Y}}static fromJSON(J){return new v7(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class _8 extends Q6{constructor(J){super(J);this.uuid=Y6(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new Q6().fromJSON(Z))}return this}}var dY={triangulate:function(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,U=dK(J,0,K,$,!0),Y=[];if(!U||U.next===U.prev)return Y;let X,q,N,E,W,O,D;if(Z)U=nY(J,Q,U,$);if(J.length>80*$){X=N=J[0],q=E=J[1];for(let F=$;F<K;F+=$){if(W=J[F],O=J[F+1],W<X)X=W;if(O<q)q=O;if(W>N)N=W;if(O>E)E=O}D=Math.max(N-X,E-q),D=D!==0?32767/D:0}return V7(U,Y,$,X,q,D,0),Y}};function dK(J,Q,$,Z,K){let U,Y;if(K===KX(J,Q,$,Z)>0)for(U=Q;U<$;U+=Z)Y=wZ(U,J[U],J[U+1],Y);else for(U=$-Z;U>=Q;U-=Z)Y=wZ(U,J[U],J[U+1],Y);if(Y&&dJ(Y,Y.next))G7(Y),Y=Y.next;return Y}function $6(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(dJ($,$.next)||k8($.prev,$,$.next)===0)){if(G7($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function V7(J,Q,$,Z,K,U,Y){if(!J)return;if(!Y&&U)tY(J,Z,K,U);let X=J,q,N;while(J.prev!==J.next){if(q=J.prev,N=J.next,U?lY(J,Z,K,U):uY(J)){Q.push(q.i/$|0),Q.push(J.i/$|0),Q.push(N.i/$|0),G7(J),J=N.next,X=N.next;continue}if(J=N,J===X){if(!Y)V7($6(J),Q,$,Z,K,U,1);else if(Y===1)J=cY($6(J),Q,$),V7(J,Q,$,Z,K,U,2);else if(Y===2)sY(J,Q,$,Z,K,U);break}}}function uY(J){let Q=J.prev,$=J,Z=J.next;if(k8(Q,$,Z)>=0)return!1;let K=Q.x,U=$.x,Y=Z.x,X=Q.y,q=$.y,N=Z.y,E=K<U?K<Y?K:Y:U<Y?U:Y,W=X<q?X<N?X:N:q<N?q:N,O=K>U?K>Y?K:Y:U>Y?U:Y,D=X>q?X>N?X:N:q>N?q:N,F=Z.next;while(F!==Q){if(F.x>=E&&F.x<=O&&F.y>=W&&F.y<=D&&x6(K,X,U,q,Y,N,F.x,F.y)&&k8(F.prev,F,F.next)>=0)return!1;F=F.next}return!0}function lY(J,Q,$,Z){let K=J.prev,U=J,Y=J.next;if(k8(K,U,Y)>=0)return!1;let X=K.x,q=U.x,N=Y.x,E=K.y,W=U.y,O=Y.y,D=X<q?X<N?X:N:q<N?q:N,F=E<W?E<O?E:O:W<O?W:O,V=X>q?X>N?X:N:q>N?q:N,H=E>W?E>O?E:O:W>O?W:O,R=AQ(D,F,Q,$,Z),B=AQ(V,H,Q,$,Z),M=J.prevZ,L=J.nextZ;while(M&&M.z>=R&&L&&L.z<=B){if(M.x>=D&&M.x<=V&&M.y>=F&&M.y<=H&&M!==K&&M!==Y&&x6(X,E,q,W,N,O,M.x,M.y)&&k8(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,L.x>=D&&L.x<=V&&L.y>=F&&L.y<=H&&L!==K&&L!==Y&&x6(X,E,q,W,N,O,L.x,L.y)&&k8(L.prev,L,L.next)>=0)return!1;L=L.nextZ}while(M&&M.z>=R){if(M.x>=D&&M.x<=V&&M.y>=F&&M.y<=H&&M!==K&&M!==Y&&x6(X,E,q,W,N,O,M.x,M.y)&&k8(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(L&&L.z<=B){if(L.x>=D&&L.x<=V&&L.y>=F&&L.y<=H&&L!==K&&L!==Y&&x6(X,E,q,W,N,O,L.x,L.y)&&k8(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function cY(J,Q,$){let Z=J;do{let K=Z.prev,U=Z.next.next;if(!dJ(K,U)&&uK(K,Z,Z.next,U)&&M7(K,U)&&M7(U,K))Q.push(K.i/$|0),Q.push(Z.i/$|0),Q.push(U.i/$|0),G7(Z),G7(Z.next),Z=J=U;Z=Z.next}while(Z!==J);return $6(Z)}function sY(J,Q,$,Z,K,U){let Y=J;do{let X=Y.next.next;while(X!==Y.prev){if(Y.i!==X.i&&QX(Y,X)){let q=lK(Y,X);Y=$6(Y,Y.next),q=$6(q,q.next),V7(Y,Q,$,Z,K,U,0),V7(q,Q,$,Z,K,U,0);return}X=X.next}Y=Y.next}while(Y!==J)}function nY(J,Q,$,Z){let K=[],U,Y,X,q,N;for(U=0,Y=Q.length;U<Y;U++){if(X=Q[U]*Z,q=U<Y-1?Q[U+1]*Z:J.length,N=dK(J,X,q,Z,!1),N===N.next)N.steiner=!0;K.push(JX(N))}K.sort(iY);for(U=0;U<K.length;U++)$=oY(K[U],$);return $}function iY(J,Q){return J.x-Q.x}function oY(J,Q){let $=aY(J,Q);if(!$)return Q;let Z=lK($,J);return $6(Z,Z.next),$6($,$.next)}function aY(J,Q){let $=Q,Z=-1/0,K,U=J.x,Y=J.y;do{if(Y<=$.y&&Y>=$.next.y&&$.next.y!==$.y){let O=$.x+(Y-$.y)*($.next.x-$.x)/($.next.y-$.y);if(O<=U&&O>Z){if(Z=O,K=$.x<$.next.x?$:$.next,O===U)return K}}$=$.next}while($!==Q);if(!K)return null;let X=K,q=K.x,N=K.y,E=1/0,W;$=K;do{if(U>=$.x&&$.x>=q&&U!==$.x&&x6(Y<N?U:Z,Y,q,N,Y<N?Z:U,Y,$.x,$.y)){if(W=Math.abs(Y-$.y)/(U-$.x),M7($,J)&&(W<E||W===E&&($.x>K.x||$.x===K.x&&rY(K,$))))K=$,E=W}$=$.next}while($!==X);return K}function rY(J,Q){return k8(J.prev,J,Q.prev)<0&&k8(Q.next,J,J.next)<0}function tY(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=AQ(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,eY(K)}function eY(J){let Q,$,Z,K,U,Y,X,q,N=1;do{$=J,J=null,U=null,Y=0;while($){Y++,Z=$,X=0;for(Q=0;Q<N;Q++)if(X++,Z=Z.nextZ,!Z)break;q=N;while(X>0||q>0&&Z){if(X!==0&&(q===0||!Z||$.z<=Z.z))K=$,$=$.nextZ,X--;else K=Z,Z=Z.nextZ,q--;if(U)U.nextZ=K;else J=K;K.prevZ=U,U=K}$=Z}U.nextZ=null,N*=2}while(Y>1);return J}function AQ(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function JX(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function x6(J,Q,$,Z,K,U,Y,X){return(K-Y)*(Q-X)>=(J-Y)*(U-X)&&(J-Y)*(Z-X)>=($-Y)*(Q-X)&&($-Y)*(U-X)>=(K-Y)*(Z-X)}function QX(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!$X(J,Q)&&(M7(J,Q)&&M7(Q,J)&&ZX(J,Q)&&(k8(J.prev,J,Q.prev)||k8(J,Q.prev,Q))||dJ(J,Q)&&k8(J.prev,J,J.next)>0&&k8(Q.prev,Q,Q.next)>0)}function k8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function dJ(J,Q){return J.x===Q.x&&J.y===Q.y}function uK(J,Q,$,Z){let K=XJ(k8(J,Q,$)),U=XJ(k8(J,Q,Z)),Y=XJ(k8($,Z,J)),X=XJ(k8($,Z,Q));if(K!==U&&Y!==X)return!0;if(K===0&&YJ(J,$,Q))return!0;if(U===0&&YJ(J,Z,Q))return!0;if(Y===0&&YJ($,J,Z))return!0;if(X===0&&YJ($,Q,Z))return!0;return!1}function YJ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function XJ(J){return J>0?1:J<0?-1:0}function $X(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&uK($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function M7(J,Q){return k8(J.prev,J,J.next)<0?k8(J,Q,J.next)>=0&&k8(J,J.prev,Q)>=0:k8(J,Q,J.prev)<0||k8(J,J.next,Q)<0}function ZX(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,U=(J.y+Q.y)/2;do{if($.y>U!==$.next.y>U&&$.next.y!==$.y&&K<($.next.x-$.x)*(U-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function lK(J,Q){let $=new TQ(J.i,J.x,J.y),Z=new TQ(Q.i,Q.x,Q.y),K=J.next,U=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,U.next=Z,Z.prev=U,Z}function wZ(J,Q,$,Z){let K=new TQ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function G7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function TQ(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function KX(J,Q,$,Z){let K=0;for(let U=Q,Y=$-Z;U<$;U+=Z)K+=(J[Y]-J[U])*(J[U+1]+J[Y+1]),Y=U;return K}class B9{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return B9.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];AZ(J),TZ($,J);let U=J.length;Q.forEach(AZ);for(let X=0;X<Q.length;X++)Z.push(U),U+=Q[X].length,TZ($,Q[X]);let Y=dY.triangulate($,Z);for(let X=0;X<Y.length;X+=3)K.push(Y.slice(X,X+3));return K}}function AZ(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function TZ(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class K9 extends L8{constructor(J=new _8([new D0(0.5,0.5),new D0(-0.5,0.5),new D0(-0.5,-0.5),new D0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let Y=0,X=J.length;Y<X;Y++){let q=J[Y];U(q)}this.setAttribute("position",new K8(Z,3)),this.setAttribute("uv",new K8(K,2)),this.computeVertexNormals();function U(Y){let X=[],q=Q.curveSegments!==void 0?Q.curveSegments:12,N=Q.steps!==void 0?Q.steps:1,E=Q.depth!==void 0?Q.depth:1,W=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,O=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,D=Q.bevelSize!==void 0?Q.bevelSize:O-0.1,F=Q.bevelOffset!==void 0?Q.bevelOffset:0,V=Q.bevelSegments!==void 0?Q.bevelSegments:3,H=Q.extrudePath,R=Q.UVGenerator!==void 0?Q.UVGenerator:UX,B,M=!1,L,j,I,C;if(H)B=H.getSpacedPoints(N),M=!0,W=!1,L=H.computeFrenetFrames(N,!1),j=new w,I=new w,C=new w;if(!W)V=0,O=0,D=0,F=0;let y=Y.extractPoints(q),k=y.shape,G=y.holes;if(!B9.isClockWise(k)){k=k.reverse();for(let r=0,N0=G.length;r<N0;r++){let P=G[r];if(B9.isClockWise(P))G[r]=P.reverse()}}let x=B9.triangulateShape(k,G),b=k;for(let r=0,N0=G.length;r<N0;r++){let P=G[r];k=k.concat(P)}function p(r,N0,P){if(!N0)console.error("THREE.ExtrudeGeometry: vec does not exist");return r.clone().addScaledVector(N0,P)}let u=k.length,m=x.length;function e(r,N0,P){let k0,$0,c,d=r.x-N0.x,z0=r.y-N0.y,U0=P.x-r.x,H0=P.y-r.y,S=d*d+z0*z0,z=d*H0-z0*U0;if(Math.abs(z)>Number.EPSILON){let g=Math.sqrt(S),J0=Math.sqrt(U0*U0+H0*H0),K0=N0.x-z0/g,a=N0.y+d/g,b0=P.x-H0/J0,G0=P.y+U0/J0,B0=((b0-K0)*H0-(G0-a)*U0)/(d*H0-z0*U0);k0=K0+d*B0-r.x,$0=a+z0*B0-r.y;let d0=k0*k0+$0*$0;if(d0<=2)return new D0(k0,$0);else c=Math.sqrt(d0/2)}else{let g=!1;if(d>Number.EPSILON){if(U0>Number.EPSILON)g=!0}else if(d<-Number.EPSILON){if(U0<-Number.EPSILON)g=!0}else if(Math.sign(z0)===Math.sign(H0))g=!0;if(g)k0=-z0,$0=d,c=Math.sqrt(S);else k0=d,$0=z0,c=Math.sqrt(S/2)}return new D0(k0/c,$0/c)}let n=[];for(let r=0,N0=b.length,P=N0-1,k0=r+1;r<N0;r++,P++,k0++){if(P===N0)P=0;if(k0===N0)k0=0;n[r]=e(b[r],b[P],b[k0])}let Q0=[],q0,R0=n.concat();for(let r=0,N0=G.length;r<N0;r++){let P=G[r];q0=[];for(let k0=0,$0=P.length,c=$0-1,d=k0+1;k0<$0;k0++,c++,d++){if(c===$0)c=0;if(d===$0)d=0;q0[k0]=e(P[k0],P[c],P[d])}Q0.push(q0),R0=R0.concat(q0)}for(let r=0;r<V;r++){let N0=r/V,P=O*Math.cos(N0*Math.PI/2),k0=D*Math.sin(N0*Math.PI/2)+F;for(let $0=0,c=b.length;$0<c;$0++){let d=p(b[$0],n[$0],k0);V0(d.x,d.y,-P)}for(let $0=0,c=G.length;$0<c;$0++){let d=G[$0];q0=Q0[$0];for(let z0=0,U0=d.length;z0<U0;z0++){let H0=p(d[z0],q0[z0],k0);V0(H0.x,H0.y,-P)}}}let A0=D+F;for(let r=0;r<u;r++){let N0=W?p(k[r],R0[r],A0):k[r];if(!M)V0(N0.x,N0.y,0);else I.copy(L.normals[0]).multiplyScalar(N0.x),j.copy(L.binormals[0]).multiplyScalar(N0.y),C.copy(B[0]).add(I).add(j),V0(C.x,C.y,C.z)}for(let r=1;r<=N;r++)for(let N0=0;N0<u;N0++){let P=W?p(k[N0],R0[N0],A0):k[N0];if(!M)V0(P.x,P.y,E/N*r);else I.copy(L.normals[r]).multiplyScalar(P.x),j.copy(L.binormals[r]).multiplyScalar(P.y),C.copy(B[r]).add(I).add(j),V0(C.x,C.y,C.z)}for(let r=V-1;r>=0;r--){let N0=r/V,P=O*Math.cos(N0*Math.PI/2),k0=D*Math.sin(N0*Math.PI/2)+F;for(let $0=0,c=b.length;$0<c;$0++){let d=p(b[$0],n[$0],k0);V0(d.x,d.y,E+P)}for(let $0=0,c=G.length;$0<c;$0++){let d=G[$0];q0=Q0[$0];for(let z0=0,U0=d.length;z0<U0;z0++){let H0=p(d[z0],q0[z0],k0);if(!M)V0(H0.x,H0.y,E+P);else V0(H0.x,H0.y+B[N-1].y,B[N-1].x+P)}}}i(),Y0();function i(){let r=Z.length/3;if(W){let N0=0,P=u*N0;for(let k0=0;k0<m;k0++){let $0=x[k0];X0($0[2]+P,$0[1]+P,$0[0]+P)}N0=N+V*2,P=u*N0;for(let k0=0;k0<m;k0++){let $0=x[k0];X0($0[0]+P,$0[1]+P,$0[2]+P)}}else{for(let N0=0;N0<m;N0++){let P=x[N0];X0(P[2],P[1],P[0])}for(let N0=0;N0<m;N0++){let P=x[N0];X0(P[0]+u*N,P[1]+u*N,P[2]+u*N)}}$.addGroup(r,Z.length/3-r,0)}function Y0(){let r=Z.length/3,N0=0;M0(b,N0),N0+=b.length;for(let P=0,k0=G.length;P<k0;P++){let $0=G[P];M0($0,N0),N0+=$0.length}$.addGroup(r,Z.length/3-r,1)}function M0(r,N0){let P=r.length;while(--P>=0){let k0=P,$0=P-1;if($0<0)$0=r.length-1;for(let c=0,d=N+V*2;c<d;c++){let z0=u*c,U0=u*(c+1),H0=N0+k0+z0,S=N0+$0+z0,z=N0+$0+U0,g=N0+k0+U0;W0(H0,S,z,g)}}}function V0(r,N0,P){X.push(r),X.push(N0),X.push(P)}function X0(r,N0,P){v0(r),v0(N0),v0(P);let k0=Z.length/3,$0=R.generateTopUV($,Z,k0-3,k0-2,k0-1);y0($0[0]),y0($0[1]),y0($0[2])}function W0(r,N0,P,k0){v0(r),v0(N0),v0(k0),v0(N0),v0(P),v0(k0);let $0=Z.length/3,c=R.generateSideWallUV($,Z,$0-6,$0-3,$0-2,$0-1);y0(c[0]),y0(c[1]),y0(c[3]),y0(c[1]),y0(c[2]),y0(c[3])}function v0(r){Z.push(X[r*3+0]),Z.push(X[r*3+1]),Z.push(X[r*3+2])}function y0(r){K.push(r.x),K.push(r.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return YX(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,U=J.shapes.length;K<U;K++){let Y=Q[J.shapes[K]];$.push(Y)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new qJ[Z.type]().fromJSON(Z);return new K9($,J.options)}}var UX={generateTopUV:function(J,Q,$,Z,K){let U=Q[$*3],Y=Q[$*3+1],X=Q[Z*3],q=Q[Z*3+1],N=Q[K*3],E=Q[K*3+1];return[new D0(U,Y),new D0(X,q),new D0(N,E)]},generateSideWallUV:function(J,Q,$,Z,K,U){let Y=Q[$*3],X=Q[$*3+1],q=Q[$*3+2],N=Q[Z*3],E=Q[Z*3+1],W=Q[Z*3+2],O=Q[K*3],D=Q[K*3+1],F=Q[K*3+2],V=Q[U*3],H=Q[U*3+1],R=Q[U*3+2];if(Math.abs(X-E)<Math.abs(Y-N))return[new D0(Y,1-q),new D0(N,1-W),new D0(O,1-F),new D0(V,1-R)];else return[new D0(X,1-q),new D0(E,1-W),new D0(D,1-F),new D0(H,1-R)]}};function YX(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let U=J[Z];$.shapes.push(U.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class X8 extends L8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,U=Q/2,Y=Math.floor($),X=Math.floor(Z),q=Y+1,N=X+1,E=J/Y,W=Q/X,O=[],D=[],F=[],V=[];for(let H=0;H<N;H++){let R=H*W-U;for(let B=0;B<q;B++){let M=B*E-K;D.push(M,-R,0),F.push(0,0,1),V.push(B/Y),V.push(1-H/X)}}for(let H=0;H<X;H++)for(let R=0;R<Y;R++){let B=R+q*H,M=R+q*(H+1),L=R+1+q*(H+1),j=R+1+q*H;O.push(B,M,j),O.push(M,L,j)}this.setIndex(O),this.setAttribute("position",new K8(D,3)),this.setAttribute("normal",new K8(F,3)),this.setAttribute("uv",new K8(V,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new X8(J.width,J.height,J.widthSegments,J.heightSegments)}}class r8 extends L8{constructor(J=new _8([new D0(0,0.5),new D0(-0.5,-0.5),new D0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],Z=[],K=[],U=[],Y=0,X=0;if(Array.isArray(J)===!1)q(J);else for(let N=0;N<J.length;N++)q(J[N]),this.addGroup(Y,X,N),Y+=X,X=0;this.setIndex($),this.setAttribute("position",new K8(Z,3)),this.setAttribute("normal",new K8(K,3)),this.setAttribute("uv",new K8(U,2));function q(N){let E=Z.length/3,W=N.extractPoints(Q),O=W.shape,D=W.holes;if(B9.isClockWise(O)===!1)O=O.reverse();for(let V=0,H=D.length;V<H;V++){let R=D[V];if(B9.isClockWise(R)===!0)D[V]=R.reverse()}let F=B9.triangulateShape(O,D);for(let V=0,H=D.length;V<H;V++){let R=D[V];O=O.concat(R)}for(let V=0,H=O.length;V<H;V++){let R=O[V];Z.push(R.x,R.y,0),K.push(0,0,1),U.push(R.x,R.y)}for(let V=0,H=F.length;V<H;V++){let R=F[V],B=R[0]+E,M=R[1]+E,L=R[2]+E;$.push(B,M,L),X+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return XX(Q,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let U=Q[J.shapes[Z]];$.push(U)}return new r8($,J.curveSegments)}}function XX(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,Z=J.length;$<Z;$++){let K=J[$];Q.shapes.push(K.uuid)}else Q.shapes.push(J.uuid);return Q}class f7 extends L8{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,U=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:U,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let X=Math.min(U+Y,Math.PI),q=0,N=[],E=new w,W=new w,O=[],D=[],F=[],V=[];for(let H=0;H<=$;H++){let R=[],B=H/$,M=0;if(H===0&&U===0)M=0.5/Q;else if(H===$&&X===Math.PI)M=-0.5/Q;for(let L=0;L<=Q;L++){let j=L/Q;E.x=-J*Math.cos(Z+j*K)*Math.sin(U+B*Y),E.y=J*Math.cos(U+B*Y),E.z=J*Math.sin(Z+j*K)*Math.sin(U+B*Y),D.push(E.x,E.y,E.z),W.copy(E).normalize(),F.push(W.x,W.y,W.z),V.push(j+M,1-B),R.push(q++)}N.push(R)}for(let H=0;H<$;H++)for(let R=0;R<Q;R++){let B=N[H][R+1],M=N[H][R],L=N[H+1][R],j=N[H+1][R+1];if(H!==0||U>0)O.push(B,M,j);if(H!==$-1||X<Math.PI)O.push(M,L,j)}this.setIndex(O),this.setAttribute("position",new K8(D,3)),this.setAttribute("normal",new K8(F,3)),this.setAttribute("uv",new K8(V,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class W6 extends L8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K},$=Math.floor($),Z=Math.floor(Z);let U=[],Y=[],X=[],q=[],N=new w,E=new w,W=new w;for(let O=0;O<=$;O++)for(let D=0;D<=Z;D++){let F=D/Z*K,V=O/$*Math.PI*2;E.x=(J+Q*Math.cos(V))*Math.cos(F),E.y=(J+Q*Math.cos(V))*Math.sin(F),E.z=Q*Math.sin(V),Y.push(E.x,E.y,E.z),N.x=J*Math.cos(F),N.y=J*Math.sin(F),W.subVectors(E,N).normalize(),X.push(W.x,W.y,W.z),q.push(D/Z),q.push(O/$)}for(let O=1;O<=$;O++)for(let D=1;D<=Z;D++){let F=(Z+1)*O+D-1,V=(Z+1)*(O-1)+D-1,H=(Z+1)*(O-1)+D,R=(Z+1)*O+D;U.push(F,V,R),U.push(V,H,R)}this.setIndex(U),this.setAttribute("position",new K8(Y,3)),this.setAttribute("normal",new K8(X,3)),this.setAttribute("uv",new K8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new W6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class l9 extends L8{constructor(J=new pJ(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),Q=64,$=1,Z=8,K=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:K};let U=J.computeFrenetFrames(Q,K);this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals;let Y=new w,X=new w,q=new D0,N=new w,E=[],W=[],O=[],D=[];F(),this.setIndex(D),this.setAttribute("position",new K8(E,3)),this.setAttribute("normal",new K8(W,3)),this.setAttribute("uv",new K8(O,2));function F(){for(let B=0;B<Q;B++)V(B);V(K===!1?Q:0),R(),H()}function V(B){N=J.getPointAt(B/Q,N);let M=U.normals[B],L=U.binormals[B];for(let j=0;j<=Z;j++){let I=j/Z*Math.PI*2,C=Math.sin(I),y=-Math.cos(I);X.x=y*M.x+C*L.x,X.y=y*M.y+C*L.y,X.z=y*M.z+C*L.z,X.normalize(),W.push(X.x,X.y,X.z),Y.x=N.x+$*X.x,Y.y=N.y+$*X.y,Y.z=N.z+$*X.z,E.push(Y.x,Y.y,Y.z)}}function H(){for(let B=1;B<=Q;B++)for(let M=1;M<=Z;M++){let L=(Z+1)*(B-1)+(M-1),j=(Z+1)*B+(M-1),I=(Z+1)*B+M,C=(Z+1)*(B-1)+M;D.push(L,j,C),D.push(j,I,C)}}function R(){for(let B=0;B<=Q;B++)for(let M=0;M<=Z;M++)q.x=B/Q,q.y=M/Z,O.push(q.x,q.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new l9(new qJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class S0 extends q6{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q8(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q8(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new D0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new W9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class S$ extends q6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class j$ extends q6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function NJ(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function NX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class i6{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let U;Q:{Z:if(!(J<Z)){for(let Y=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(K=Z,Z=Q[++$],J<Z)break J}U=Q.length;break Q}if(!(J>=K)){let Y=Q[1];if(J<Y)$=2,K=Y;for(let X=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(Z=K,K=Q[--$-1],J>=K)break J}U=$,$=0;break Q}break $}while($<U){let Y=$+U>>>1;if(J<Q[Y])U=Y;else $=Y+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let U=0;U!==Z;++U)Q[U]=$[K+U];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class y$ extends i6{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,U=J+1,Y=Z[K],X=Z[U];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,Y=2*Q-$;break;case 2402:K=Z.length-2,Y=Q+Z[K]-Z[K+1];break;default:K=J,Y=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,X=2*$-Q;break;case 2402:U=1,X=$+Z[1]-Z[0];break;default:U=J-1,X=Q}let q=($-Q)*0.5,N=this.valueSize;this._weightPrev=q/(Q-Y),this._weightNext=q/(X-$),this._offsetPrev=K*N,this._offsetNext=U*N}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,X=J*Y,q=X-Y,N=this._offsetPrev,E=this._offsetNext,W=this._weightPrev,O=this._weightNext,D=($-Q)/(Z-Q),F=D*D,V=F*D,H=-W*V+2*W*F-W*D,R=(1+W)*V+(-1.5-2*W)*F+(-0.5+W)*D+1,B=(-1-O)*V+(1.5+O)*F+0.5*D,M=O*V-O*F;for(let L=0;L!==Y;++L)K[L]=H*U[N+L]+R*U[q+L]+B*U[X+L]+M*U[E+L];return K}}class v$ extends i6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,X=J*Y,q=X-Y,N=($-Q)/(Z-Q),E=1-N;for(let W=0;W!==Y;++W)K[W]=U[q+W]*E+U[X+W]*N;return K}}class f$ extends i6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class D9{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=NJ(Q,this.TimeBufferType),this.values=NJ($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:NJ(J.times,Array),values:NJ(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new f$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new v$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new y$(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,U=Z-1;while(K!==Z&&$[K]<J)++K;while(U!==-1&&$[U]>Q)--U;if(++U,K!==0||U!==Z){if(K>=U)U=Math.max(U,1),K=U-1;let Y=this.getValueSize();this.times=$.slice(K,U),this.values=this.values.slice(K*Y,U*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let Y=0;Y!==K;Y++){let X=$[Y];if(typeof X==="number"&&isNaN(X)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,X),J=!1;break}if(U!==null&&U>X){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,X,U),J=!1;break}U=X}if(Z!==void 0){if(NX(Z))for(let Y=0,X=Z.length;Y!==X;++Y){let q=Z[Y];if(isNaN(q)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,q),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,U=1;for(let Y=1;Y<K;++Y){let X=!1,q=J[Y],N=J[Y+1];if(q!==N&&(Y!==1||q!==J[0]))if(!Z){let E=Y*$,W=E-$,O=E+$;for(let D=0;D!==$;++D){let F=Q[E+D];if(F!==Q[W+D]||F!==Q[O+D]){X=!0;break}}}else X=!0;if(X){if(Y!==U){J[U]=J[Y];let E=Y*$,W=U*$;for(let O=0;O!==$;++O)Q[W+O]=Q[E+O]}++U}}if(K>0){J[U]=J[K];for(let Y=K*$,X=U*$,q=0;q!==$;++q)Q[X+q]=Q[Y+q];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}D9.prototype.TimeBufferType=Float32Array;D9.prototype.ValueBufferType=Float32Array;D9.prototype.DefaultInterpolation=2301;class O6 extends D9{constructor(J,Q,$){super(J,Q,$)}}O6.prototype.ValueTypeName="bool";O6.prototype.ValueBufferType=Array;O6.prototype.DefaultInterpolation=2300;O6.prototype.InterpolantFactoryMethodLinear=void 0;O6.prototype.InterpolantFactoryMethodSmooth=void 0;class x$ extends D9{}x$.prototype.ValueTypeName="color";class b$ extends D9{}b$.prototype.ValueTypeName="number";class h$ extends i6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,X=($-Q)/(Z-Q),q=J*Y;for(let N=q+Y;q!==N;q+=4)O9.slerpFlat(K,0,U,q-Y,U,q,X);return K}}class uJ extends D9{InterpolantFactoryMethodLinear(J){return new h$(this.times,this.values,this.getValueSize(),J)}}uJ.prototype.ValueTypeName="quaternion";uJ.prototype.InterpolantFactoryMethodSmooth=void 0;class D6 extends D9{constructor(J,Q,$){super(J,Q,$)}}D6.prototype.ValueTypeName="string";D6.prototype.ValueBufferType=Array;D6.prototype.DefaultInterpolation=2300;D6.prototype.InterpolantFactoryMethodLinear=void 0;D6.prototype.InterpolantFactoryMethodSmooth=void 0;class g$ extends D9{}g$.prototype.ValueTypeName="vector";class p${constructor(J,Q,$){let Z=this,K=!1,U=0,Y=0,X=void 0,q=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(N){if(Y++,K===!1){if(Z.onStart!==void 0)Z.onStart(N,U,Y)}K=!0},this.itemEnd=function(N){if(U++,Z.onProgress!==void 0)Z.onProgress(N,U,Y);if(U===Y){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(N){if(Z.onError!==void 0)Z.onError(N)},this.resolveURL=function(N){if(X)return X(N);return N},this.setURLModifier=function(N){return X=N,this},this.addHandler=function(N,E){return q.push(N,E),this},this.removeHandler=function(N){let E=q.indexOf(N);if(E!==-1)q.splice(E,2);return this},this.getHandler=function(N){for(let E=0,W=q.length;E<W;E+=2){let O=q[E],D=q[E+1];if(O.global)O.lastIndex=0;if(O.test(N))return D}return null}}}var cK=new p$;class m${constructor(J){this.manager=J!==void 0?J:cK,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}m$.DEFAULT_MATERIAL_NAME="__DEFAULT";class o6 extends B8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new Q8(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class a6 extends o6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(B8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q8(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var PQ=new F8,SZ=new w,jZ=new w;class lJ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new D0(512,512),this.map=null,this.mapPass=null,this.matrix=new F8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new j7,this._frameExtents=new D0(1,1),this._viewportCount=1,this._viewports=[new E8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;SZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(SZ),jZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(jZ),Q.updateMatrixWorld(),PQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(PQ),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(PQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class sK extends lJ{constructor(){super(new j8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=J6*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height,K=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||K!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=K,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class w9 extends o6{constructor(J,Q,$=0,Z=Math.PI/3,K=0,U=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(B8.DEFAULT_UP),this.updateMatrix(),this.target=new B8,this.distance=$,this.angle=Z,this.penumbra=K,this.decay=U,this.map=null,this.shadow=new sK}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var yZ=new F8,W7=new w,wQ=new w;class nK extends lJ{constructor(){super(new j8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new D0(4,2),this._viewportCount=6,this._viewports=[new E8(2,1,1,1),new E8(0,1,1,1),new E8(3,1,1,1),new E8(1,1,1,1),new E8(3,0,1,1),new E8(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,Z=this.matrix,K=J.distance||$.far;if(K!==$.far)$.far=K,$.updateProjectionMatrix();W7.setFromMatrixPosition(J.matrixWorld),$.position.copy(W7),wQ.copy($.position),wQ.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(wQ),$.updateMatrixWorld(),Z.makeTranslation(-W7.x,-W7.y,-W7.z),yZ.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yZ)}}class A9 extends o6{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new nK}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class cJ extends yJ{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,U=$+J,Y=Z+Q,X=Z-Q;if(this.view!==null&&this.view.enabled){let q=(this.right-this.left)/this.view.fullWidth/this.zoom,N=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=q*this.view.offsetX,U=K+q*this.view.width,Y-=N*this.view.offsetY,X=Y-N*this.view.height}this.projectionMatrix.makeOrthographic(K,U,Y,X,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class iK extends lJ{constructor(){super(new cJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class c9 extends o6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(B8.DEFAULT_UP),this.updateMatrix(),this.target=new B8,this.shadow=new iK}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class d$ extends j8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var u$="\\[\\]\\.:\\/",qX=new RegExp("["+u$+"]","g"),l$="[^"+u$+"]",EX="[^"+u$.replace("\\.","")+"]",WX=/((?:WC+[\/:])*)/.source.replace("WC",l$),OX=/(WCOD+)?/.source.replace("WCOD",EX),DX=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",l$),HX=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",l$),FX=new RegExp("^"+WX+OX+DX+HX+"$"),RX=["material","materials","bones","map"];class oK{constructor(J,Q,$){let Z=$||q8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class q8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||q8.parseTrackName(Q),this.node=q8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new q8(J,Q,$);else return new q8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(qX,"")}static parseTrackName(J){let Q=FX.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(RX.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let U=0;U<K.length;U++){let Y=K[U];if(Y.name===Q||Y.uuid===Q)return Y;let X=$(Y.children);if(X)return X}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=q8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let q=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let N=0;N<J.length;N++)if(J[N].name===q){q=N;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(q!==void 0){if(J[q]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[q]}}let U=J[Z];if(U===void 0){let q=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+q+"."+Z+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}X=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=K}else if(U.fromArray!==void 0&&U.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))X=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=Z;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}q8.Composite=oK;q8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};q8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};q8.prototype.GetterByBindingType=[q8.prototype._getValue_direct,q8.prototype._getValue_array,q8.prototype._getValue_arrayElement,q8.prototype._getValue_toArray];q8.prototype.SetterByBindingTypeAndVersioning=[[q8.prototype._setValue_direct,q8.prototype._setValue_direct_setNeedsUpdate,q8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[q8.prototype._setValue_array,q8.prototype._setValue_array_setNeedsUpdate,q8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[q8.prototype._setValue_arrayElement,q8.prototype._setValue_arrayElement_setNeedsUpdate,q8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[q8.prototype._setValue_fromArray,q8.prototype._setValue_fromArray_setNeedsUpdate,q8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yE=new Float32Array(1);class x7{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=a0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(a0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class sJ extends C9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function c$(J,Q,$,Z){let K=VX(Z);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function VX(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function GU(){let J=null,Q=!1,$=null,Z=null;function K(U,Y){$(U,Y),Z=J.requestAnimationFrame(K)}return{start:function(){if(Q===!0)return;if($===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function BX(J){let Q=new WeakMap;function $(X,q){let{array:N,usage:E}=X,W=N.byteLength,O=J.createBuffer();J.bindBuffer(q,O),J.bufferData(q,N,E),X.onUploadCallback();let D;if(N instanceof Float32Array)D=J.FLOAT;else if(N instanceof Uint16Array)if(X.isFloat16BufferAttribute)D=J.HALF_FLOAT;else D=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)D=J.SHORT;else if(N instanceof Uint32Array)D=J.UNSIGNED_INT;else if(N instanceof Int32Array)D=J.INT;else if(N instanceof Int8Array)D=J.BYTE;else if(N instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:O,type:D,bytesPerElement:N.BYTES_PER_ELEMENT,version:X.version,size:W}}function Z(X,q,N){let{array:E,updateRanges:W}=q;if(J.bindBuffer(N,X),W.length===0)J.bufferSubData(N,0,E);else{W.sort((D,F)=>D.start-F.start);let O=0;for(let D=1;D<W.length;D++){let F=W[O],V=W[D];if(V.start<=F.start+F.count+1)F.count=Math.max(F.count,V.start+V.count-F.start);else++O,W[O]=V}W.length=O+1;for(let D=0,F=W.length;D<F;D++){let V=W[D];J.bufferSubData(N,V.start*E.BYTES_PER_ELEMENT,E,V.start,V.count)}q.clearUpdateRanges()}q.onUploadCallback()}function K(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function U(X){if(X.isInterleavedBufferAttribute)X=X.data;let q=Q.get(X);if(q)J.deleteBuffer(q.buffer),Q.delete(X)}function Y(X,q){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let E=Q.get(X);if(!E||E.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let N=Q.get(X);if(N===void 0)Q.set(X,$(X,q));else if(N.version<X.version){if(N.size!==X.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(N.buffer,X,q),N.version=X.version}}return{get:K,remove:U,update:Y}}var LX=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,CX=`#ifdef USE_ALPHAHASH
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
#endif`,PX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,TX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,SX=`#ifdef USE_AOMAP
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
#endif`,jX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yX=`#ifdef USE_BATCHING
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
#endif`,vX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hX=`#ifdef USE_IRIDESCENCE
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
#endif`,gX=`#ifdef USE_BUMPMAP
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
#endif`,pX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nX=`#if defined( USE_COLOR_ALPHA )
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
#endif`,iX=`#define PI 3.141592653589793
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
} // validated`,oX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,aX=`vec3 transformedNormal = objectNormal;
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
#endif`,rX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",$1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,D1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R1=`uniform bool receiveShadow;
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
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_1=`PhysicalMaterial material;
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
#endif`,I1=`struct PhysicalMaterial {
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
}`,B1=`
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,f1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`#ifdef USE_MORPHTARGETS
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
#endif`,m1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$N=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,KN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,XN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qN=`float getShadowMask() {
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
}`,EN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,WN=`#ifdef USE_SKINNING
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
#endif`,ON=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DN=`#ifdef USE_SKINNING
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
#endif`,HN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,VN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MN=`#ifdef USE_TRANSMISSION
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
#endif`,GN=`#ifdef USE_TRANSMISSION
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
#endif`,kN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_N=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,BN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LN=`uniform sampler2D t2D;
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
}`,CN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PN=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TN=`#include <common>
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
}`,SN=`#if DEPTH_PACKING == 3200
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
}`,jN=`#define DISTANCE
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
}`,yN=`#define DISTANCE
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
}`,vN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xN=`uniform float scale;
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
}`,bN=`uniform vec3 diffuse;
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
}`,hN=`#include <common>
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
}`,gN=`uniform vec3 diffuse;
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
}`,pN=`#define LAMBERT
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
}`,mN=`#define LAMBERT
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
}`,dN=`#define MATCAP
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
}`,uN=`#define MATCAP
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
}`,lN=`#define NORMAL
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
}`,cN=`#define NORMAL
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
}`,sN=`#define PHONG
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
}`,nN=`#define PHONG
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
}`,iN=`#define STANDARD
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
}`,oN=`#define STANDARD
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
}`,aN=`#define TOON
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
}`,rN=`#define TOON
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
}`,tN=`uniform float size;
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
}`,eN=`uniform vec3 diffuse;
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
}`,J5=`#include <common>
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
}`,Q5=`uniform vec3 color;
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
}`,$5=`uniform float rotation;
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
}`,Z5=`uniform vec3 diffuse;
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
}`,r0={alphahash_fragment:LX,alphahash_pars_fragment:CX,alphamap_fragment:PX,alphamap_pars_fragment:wX,alphatest_fragment:AX,alphatest_pars_fragment:TX,aomap_fragment:SX,aomap_pars_fragment:jX,batching_pars_vertex:yX,batching_vertex:vX,begin_vertex:fX,beginnormal_vertex:xX,bsdfs:bX,iridescence_fragment:hX,bumpmap_pars_fragment:gX,clipping_planes_fragment:pX,clipping_planes_pars_fragment:mX,clipping_planes_pars_vertex:dX,clipping_planes_vertex:uX,color_fragment:lX,color_pars_fragment:cX,color_pars_vertex:sX,color_vertex:nX,common:iX,cube_uv_reflection_fragment:oX,defaultnormal_vertex:aX,displacementmap_pars_vertex:rX,displacementmap_vertex:tX,emissivemap_fragment:eX,emissivemap_pars_fragment:J1,colorspace_fragment:Q1,colorspace_pars_fragment:$1,envmap_fragment:Z1,envmap_common_pars_fragment:K1,envmap_pars_fragment:U1,envmap_pars_vertex:Y1,envmap_physical_pars_fragment:V1,envmap_vertex:X1,fog_vertex:N1,fog_pars_vertex:q1,fog_fragment:E1,fog_pars_fragment:W1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:D1,lights_lambert_fragment:H1,lights_lambert_pars_fragment:F1,lights_pars_begin:R1,lights_toon_fragment:M1,lights_toon_pars_fragment:G1,lights_phong_fragment:k1,lights_phong_pars_fragment:z1,lights_physical_fragment:_1,lights_physical_pars_fragment:I1,lights_fragment_begin:B1,lights_fragment_maps:L1,lights_fragment_end:C1,logdepthbuf_fragment:P1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:T1,map_fragment:S1,map_pars_fragment:j1,map_particle_fragment:y1,map_particle_pars_fragment:v1,metalnessmap_fragment:f1,metalnessmap_pars_fragment:x1,morphinstance_vertex:b1,morphcolor_vertex:h1,morphnormal_vertex:g1,morphtarget_pars_vertex:p1,morphtarget_vertex:m1,normal_fragment_begin:d1,normal_fragment_maps:u1,normal_pars_fragment:l1,normal_pars_vertex:c1,normal_vertex:s1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:a1,iridescence_pars_fragment:r1,opaque_fragment:t1,packing:e1,premultiplied_alpha_fragment:JN,project_vertex:QN,dithering_fragment:$N,dithering_pars_fragment:ZN,roughnessmap_fragment:KN,roughnessmap_pars_fragment:UN,shadowmap_pars_fragment:YN,shadowmap_pars_vertex:XN,shadowmap_vertex:NN,shadowmask_pars_fragment:qN,skinbase_vertex:EN,skinning_pars_vertex:WN,skinning_vertex:ON,skinnormal_vertex:DN,specularmap_fragment:HN,specularmap_pars_fragment:FN,tonemapping_fragment:RN,tonemapping_pars_fragment:VN,transmission_fragment:MN,transmission_pars_fragment:GN,uv_pars_fragment:kN,uv_pars_vertex:zN,uv_vertex:_N,worldpos_vertex:IN,background_vert:BN,background_frag:LN,backgroundCube_vert:CN,backgroundCube_frag:PN,cube_vert:wN,cube_frag:AN,depth_vert:TN,depth_frag:SN,distanceRGBA_vert:jN,distanceRGBA_frag:yN,equirect_vert:vN,equirect_frag:fN,linedashed_vert:xN,linedashed_frag:bN,meshbasic_vert:hN,meshbasic_frag:gN,meshlambert_vert:pN,meshlambert_frag:mN,meshmatcap_vert:dN,meshmatcap_frag:uN,meshnormal_vert:lN,meshnormal_frag:cN,meshphong_vert:sN,meshphong_frag:nN,meshphysical_vert:iN,meshphysical_frag:oN,meshtoon_vert:aN,meshtoon_frag:rN,points_vert:tN,points_frag:eN,shadow_vert:J5,shadow_frag:Q5,sprite_vert:$5,sprite_frag:Z5},I0={common:{diffuse:{value:new Q8(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i0},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i0}},envmap:{envMap:{value:null},envMapRotation:{value:new i0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i0},normalScale:{value:new D0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Q8(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q8(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0},uvTransform:{value:new i0}},sprite:{diffuse:{value:new Q8(16777215)},opacity:{value:1},center:{value:new D0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i0},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0}}},V9={basic:{uniforms:x8([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.fog]),vertexShader:r0.meshbasic_vert,fragmentShader:r0.meshbasic_frag},lambert:{uniforms:x8([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,I0.lights,{emissive:{value:new Q8(0)}}]),vertexShader:r0.meshlambert_vert,fragmentShader:r0.meshlambert_frag},phong:{uniforms:x8([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,I0.lights,{emissive:{value:new Q8(0)},specular:{value:new Q8(1118481)},shininess:{value:30}}]),vertexShader:r0.meshphong_vert,fragmentShader:r0.meshphong_frag},standard:{uniforms:x8([I0.common,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.roughnessmap,I0.metalnessmap,I0.fog,I0.lights,{emissive:{value:new Q8(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:r0.meshphysical_vert,fragmentShader:r0.meshphysical_frag},toon:{uniforms:x8([I0.common,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.gradientmap,I0.fog,I0.lights,{emissive:{value:new Q8(0)}}]),vertexShader:r0.meshtoon_vert,fragmentShader:r0.meshtoon_frag},matcap:{uniforms:x8([I0.common,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,{matcap:{value:null}}]),vertexShader:r0.meshmatcap_vert,fragmentShader:r0.meshmatcap_frag},points:{uniforms:x8([I0.points,I0.fog]),vertexShader:r0.points_vert,fragmentShader:r0.points_frag},dashed:{uniforms:x8([I0.common,I0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:r0.linedashed_vert,fragmentShader:r0.linedashed_frag},depth:{uniforms:x8([I0.common,I0.displacementmap]),vertexShader:r0.depth_vert,fragmentShader:r0.depth_frag},normal:{uniforms:x8([I0.common,I0.bumpmap,I0.normalmap,I0.displacementmap,{opacity:{value:1}}]),vertexShader:r0.meshnormal_vert,fragmentShader:r0.meshnormal_frag},sprite:{uniforms:x8([I0.sprite,I0.fog]),vertexShader:r0.sprite_vert,fragmentShader:r0.sprite_frag},background:{uniforms:{uvTransform:{value:new i0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:r0.background_vert,fragmentShader:r0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i0}},vertexShader:r0.backgroundCube_vert,fragmentShader:r0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:r0.cube_vert,fragmentShader:r0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:r0.equirect_vert,fragmentShader:r0.equirect_frag},distanceRGBA:{uniforms:x8([I0.common,I0.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:r0.distanceRGBA_vert,fragmentShader:r0.distanceRGBA_frag},shadow:{uniforms:x8([I0.lights,I0.fog,{color:{value:new Q8(0)},opacity:{value:1}}]),vertexShader:r0.shadow_vert,fragmentShader:r0.shadow_frag}};V9.physical={uniforms:x8([V9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i0},clearcoatNormalScale:{value:new D0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i0},sheen:{value:0},sheenColor:{value:new Q8(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i0},transmissionSamplerSize:{value:new D0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i0},attenuationDistance:{value:0},attenuationColor:{value:new Q8(0)},specularColor:{value:new Q8(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i0},anisotropyVector:{value:new D0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i0}}]),vertexShader:r0.meshphysical_vert,fragmentShader:r0.meshphysical_frag};var nJ={r:0,b:0,g:0},H6=new W9,K5=new F8;function U5(J,Q,$,Z,K,U,Y){let X=new Q8(0),q=U===!0?0:1,N,E,W=null,O=0,D=null;function F(M){let L=M.isScene===!0?M.background:null;if(L&&L.isTexture)L=(M.backgroundBlurriness>0?$:Q).get(L);return L}function V(M){let L=!1,j=F(M);if(j===null)R(X,q);else if(j&&j.isColor)R(j,1),L=!0;let I=J.xr.getEnvironmentBlendMode();if(I==="additive")Z.buffers.color.setClear(0,0,0,1,Y);else if(I==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||L)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function H(M,L){let j=F(L);if(j&&(j.isCubeTexture||j.mapping===_7)){if(E===void 0)E=new A(new s(1,1,1),new R9({name:"BackgroundCubeMaterial",uniforms:E6(V9.backgroundCube.uniforms),vertexShader:V9.backgroundCube.vertexShader,fragmentShader:V9.backgroundCube.fragmentShader,side:g8,depthTest:!1,depthWrite:!1,fog:!1})),E.geometry.deleteAttribute("normal"),E.geometry.deleteAttribute("uv"),E.onBeforeRender=function(I,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(E.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(E);if(H6.copy(L.backgroundRotation),H6.x*=-1,H6.y*=-1,H6.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1)H6.y*=-1,H6.z*=-1;if(E.material.uniforms.envMap.value=j,E.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,E.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,E.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,E.material.uniforms.backgroundRotation.value.setFromMatrix4(K5.makeRotationFromEuler(H6)),E.material.toneMapped=Y8.getTransfer(j.colorSpace)!==R8,W!==j||O!==j.version||D!==J.toneMapping)E.material.needsUpdate=!0,W=j,O=j.version,D=J.toneMapping;E.layers.enableAll(),M.unshift(E,E.geometry,E.material,0,0,null)}else if(j&&j.isTexture){if(N===void 0)N=new A(new X8(2,2),new R9({name:"BackgroundMaterial",uniforms:E6(V9.background.uniforms),vertexShader:V9.background.vertexShader,fragmentShader:V9.background.fragmentShader,side:h6,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),Object.defineProperty(N.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(N);if(N.material.uniforms.t2D.value=j,N.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,N.material.toneMapped=Y8.getTransfer(j.colorSpace)!==R8,j.matrixAutoUpdate===!0)j.updateMatrix();if(N.material.uniforms.uvTransform.value.copy(j.matrix),W!==j||O!==j.version||D!==J.toneMapping)N.material.needsUpdate=!0,W=j,O=j.version,D=J.toneMapping;N.layers.enableAll(),M.unshift(N,N.geometry,N.material,0,0,null)}}function R(M,L){M.getRGB(nJ,I$(J)),Z.buffers.color.setClear(nJ.r,nJ.g,nJ.b,L,Y)}function B(){if(E!==void 0)E.geometry.dispose(),E.material.dispose();if(N!==void 0)N.geometry.dispose(),N.material.dispose()}return{getClearColor:function(){return X},setClearColor:function(M,L=1){X.set(M),q=L,R(X,q)},getClearAlpha:function(){return q},setClearAlpha:function(M){q=M,R(X,q)},render:V,addToRenderList:H,dispose:B}}function Y5(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=O(null),U=K,Y=!1;function X(G,T,x,b,p){let u=!1,m=W(b,x,T);if(U!==m)U=m,N(U.object);if(u=D(G,b,x,p),u)F(G,b,x,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(u||Y){if(Y=!1,L(G,T,x,b),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function q(){return J.createVertexArray()}function N(G){return J.bindVertexArray(G)}function E(G){return J.deleteVertexArray(G)}function W(G,T,x){let b=x.wireframe===!0,p=Z[G.id];if(p===void 0)p={},Z[G.id]=p;let u=p[T.id];if(u===void 0)u={},p[T.id]=u;let m=u[b];if(m===void 0)m=O(q()),u[b]=m;return m}function O(G){let T=[],x=[],b=[];for(let p=0;p<$;p++)T[p]=0,x[p]=0,b[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:x,attributeDivisors:b,object:G,attributes:{},index:null}}function D(G,T,x,b){let p=U.attributes,u=T.attributes,m=0,e=x.getAttributes();for(let n in e)if(e[n].location>=0){let q0=p[n],R0=u[n];if(R0===void 0){if(n==="instanceMatrix"&&G.instanceMatrix)R0=G.instanceMatrix;if(n==="instanceColor"&&G.instanceColor)R0=G.instanceColor}if(q0===void 0)return!0;if(q0.attribute!==R0)return!0;if(R0&&q0.data!==R0.data)return!0;m++}if(U.attributesNum!==m)return!0;if(U.index!==b)return!0;return!1}function F(G,T,x,b){let p={},u=T.attributes,m=0,e=x.getAttributes();for(let n in e)if(e[n].location>=0){let q0=u[n];if(q0===void 0){if(n==="instanceMatrix"&&G.instanceMatrix)q0=G.instanceMatrix;if(n==="instanceColor"&&G.instanceColor)q0=G.instanceColor}let R0={};if(R0.attribute=q0,q0&&q0.data)R0.data=q0.data;p[n]=R0,m++}U.attributes=p,U.attributesNum=m,U.index=b}function V(){let G=U.newAttributes;for(let T=0,x=G.length;T<x;T++)G[T]=0}function H(G){R(G,0)}function R(G,T){let{newAttributes:x,enabledAttributes:b,attributeDivisors:p}=U;if(x[G]=1,b[G]===0)J.enableVertexAttribArray(G),b[G]=1;if(p[G]!==T)J.vertexAttribDivisor(G,T),p[G]=T}function B(){let{newAttributes:G,enabledAttributes:T}=U;for(let x=0,b=T.length;x<b;x++)if(T[x]!==G[x])J.disableVertexAttribArray(x),T[x]=0}function M(G,T,x,b,p,u,m){if(m===!0)J.vertexAttribIPointer(G,T,x,p,u);else J.vertexAttribPointer(G,T,x,b,p,u)}function L(G,T,x,b){V();let p=b.attributes,u=x.getAttributes(),m=T.defaultAttributeValues;for(let e in u){let n=u[e];if(n.location>=0){let Q0=p[e];if(Q0===void 0){if(e==="instanceMatrix"&&G.instanceMatrix)Q0=G.instanceMatrix;if(e==="instanceColor"&&G.instanceColor)Q0=G.instanceColor}if(Q0!==void 0){let{normalized:q0,itemSize:R0}=Q0,A0=Q.get(Q0);if(A0===void 0)continue;let{buffer:i,type:Y0,bytesPerElement:M0}=A0,V0=Y0===J.INT||Y0===J.UNSIGNED_INT||Q0.gpuType===xQ;if(Q0.isInterleavedBufferAttribute){let X0=Q0.data,W0=X0.stride,v0=Q0.offset;if(X0.isInstancedInterleavedBuffer){for(let y0=0;y0<n.locationSize;y0++)R(n.location+y0,X0.meshPerAttribute);if(G.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=X0.meshPerAttribute*X0.count}else for(let y0=0;y0<n.locationSize;y0++)H(n.location+y0);J.bindBuffer(J.ARRAY_BUFFER,i);for(let y0=0;y0<n.locationSize;y0++)M(n.location+y0,R0/n.locationSize,Y0,q0,W0*M0,(v0+R0/n.locationSize*y0)*M0,V0)}else{if(Q0.isInstancedBufferAttribute){for(let X0=0;X0<n.locationSize;X0++)R(n.location+X0,Q0.meshPerAttribute);if(G.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=Q0.meshPerAttribute*Q0.count}else for(let X0=0;X0<n.locationSize;X0++)H(n.location+X0);J.bindBuffer(J.ARRAY_BUFFER,i);for(let X0=0;X0<n.locationSize;X0++)M(n.location+X0,R0/n.locationSize,Y0,q0,R0*M0,R0/n.locationSize*X0*M0,V0)}}else if(m!==void 0){let q0=m[e];if(q0!==void 0)switch(q0.length){case 2:J.vertexAttrib2fv(n.location,q0);break;case 3:J.vertexAttrib3fv(n.location,q0);break;case 4:J.vertexAttrib4fv(n.location,q0);break;default:J.vertexAttrib1fv(n.location,q0)}}}}B()}function j(){y();for(let G in Z){let T=Z[G];for(let x in T){let b=T[x];for(let p in b)E(b[p].object),delete b[p];delete T[x]}delete Z[G]}}function I(G){if(Z[G.id]===void 0)return;let T=Z[G.id];for(let x in T){let b=T[x];for(let p in b)E(b[p].object),delete b[p];delete T[x]}delete Z[G.id]}function C(G){for(let T in Z){let x=Z[T];if(x[G.id]===void 0)continue;let b=x[G.id];for(let p in b)E(b[p].object),delete b[p];delete x[G.id]}}function y(){if(k(),Y=!0,U===K)return;U=K,N(U.object)}function k(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:X,reset:y,resetDefaultState:k,dispose:j,releaseStatesOfGeometry:I,releaseStatesOfProgram:C,initAttributes:V,enableAttribute:H,disableUnusedAttributes:B}}function X5(J,Q,$){let Z;function K(N){Z=N}function U(N,E){J.drawArrays(Z,N,E),$.update(E,Z,1)}function Y(N,E,W){if(W===0)return;J.drawArraysInstanced(Z,N,E,W),$.update(E,Z,W)}function X(N,E,W){if(W===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,N,0,E,0,W);let D=0;for(let F=0;F<W;F++)D+=E[F];$.update(D,Z,1)}function q(N,E,W,O){if(W===0)return;let D=Q.get("WEBGL_multi_draw");if(D===null)for(let F=0;F<N.length;F++)Y(N[F],E[F],O[F]);else{D.multiDrawArraysInstancedWEBGL(Z,N,0,E,0,O,0,W);let F=0;for(let V=0;V<W;V++)F+=E[V]*O[V];$.update(F,Z,1)}}this.setMode=K,this.render=U,this.renderInstances=Y,this.renderMultiDraw=X,this.renderMultiDrawInstances=q}function N5(J,Q,$,Z){let K;function U(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let C=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function Y(C){if(C!==F9&&Z.convert(C)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(C){let y=C===C7&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(C!==p9&&Z.convert(C)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==m9&&!y)return!1;return!0}function q(C){if(C==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";C="mediump"}if(C==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let N=$.precision!==void 0?$.precision:"highp",E=q(N);if(E!==N)console.warn("THREE.WebGLRenderer:",N,"not supported, using",E,"instead."),N=E;let W=$.logarithmicDepthBuffer===!0,O=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_TEXTURE_SIZE),H=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),R=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),M=J.getParameter(J.MAX_VARYING_VECTORS),L=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),j=F>0,I=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:q,textureFormatReadable:Y,textureTypeReadable:X,precision:N,logarithmicDepthBuffer:W,reverseDepthBuffer:O,maxTextures:D,maxVertexTextures:F,maxTextureSize:V,maxCubemapSize:H,maxAttributes:R,maxVertexUniforms:B,maxVaryings:M,maxFragmentUniforms:L,vertexTextures:j,maxSamples:I}}function q5(J){let Q=this,$=null,Z=0,K=!1,U=!1,Y=new E9,X=new i0,q={value:null,needsUpdate:!1};this.uniform=q,this.numPlanes=0,this.numIntersection=0,this.init=function(W,O){let D=W.length!==0||O||Z!==0||K;return K=O,Z=W.length,D},this.beginShadows=function(){U=!0,E(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(W,O){$=E(W,O,0)},this.setState=function(W,O,D){let{clippingPlanes:F,clipIntersection:V,clipShadows:H}=W,R=J.get(W);if(!K||F===null||F.length===0||U&&!H)if(U)E(null);else N();else{let B=U?0:Z,M=B*4,L=R.clippingState||null;q.value=L,L=E(F,O,M,D);for(let j=0;j!==M;++j)L[j]=$[j];R.clippingState=L,this.numIntersection=V?this.numPlanes:0,this.numPlanes+=B}};function N(){if(q.value!==$)q.value=$,q.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function E(W,O,D,F){let V=W!==null?W.length:0,H=null;if(V!==0){if(H=q.value,F!==!0||H===null){let R=D+V*4,B=O.matrixWorldInverse;if(X.getNormalMatrix(B),H===null||H.length<R)H=new Float32Array(R);for(let M=0,L=D;M!==V;++M,L+=4)Y.copy(W[M]).applyMatrix4(B,X),Y.normal.toArray(H,L),H[L+3]=Y.constant}q.value=H,q.needsUpdate=!0}return Q.numPlanes=V,Q.numIntersection=0,H}}function E5(J){let Q=new WeakMap;function $(Y,X){if(X===GJ)Y.mapping=p6;else if(X===kJ)Y.mapping=Z6;return Y}function Z(Y){if(Y&&Y.isTexture){let X=Y.mapping;if(X===GJ||X===kJ)if(Q.has(Y)){let q=Q.get(Y).texture;return $(q,Y.mapping)}else{let q=Y.image;if(q&&q.height>0){let N=new L$(q.height);return N.fromEquirectangularTexture(J,Y),Q.set(Y,N),Y.addEventListener("dispose",K),$(N.texture,Y.mapping)}else return null}}return Y}function K(Y){let X=Y.target;X.removeEventListener("dispose",K);let q=Q.get(X);if(q!==void 0)Q.delete(X),q.dispose()}function U(){Q=new WeakMap}return{get:Z,dispose:U}}var t6=4,aK=[0.125,0.215,0.35,0.446,0.526,0.582],V6=20,s$=new cJ,rK=new Q8,n$=null,i$=0,o$=0,a$=!1,R6=(1+Math.sqrt(5))/2,r6=1/R6,tK=[new w(-R6,r6,0),new w(R6,r6,0),new w(-r6,0,R6),new w(r6,0,R6),new w(0,R6,-r6),new w(0,R6,r6),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class g7{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,Z=100){n$=this._renderer.getRenderTarget(),i$=this._renderer.getActiveCubeFace(),o$=this._renderer.getActiveMipmapLevel(),a$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let K=this._allocateTargets();if(K.depthBuffer=!0,this._sceneToCubeUV(J,$,Z,K),Q>0)this._blur(K,0,0,Q);return this._applyPMREM(K),this._cleanup(K),K}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=QU(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=JU(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(n$,i$,o$),this._renderer.xr.enabled=a$,J.scissorTest=!1,iJ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===p6||J.mapping===Z6)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);n$=this._renderer.getRenderTarget(),i$=this._renderer.getActiveCubeFace(),o$=this._renderer.getActiveMipmapLevel(),a$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:K6,minFilter:K6,generateMipmaps:!1,type:C7,format:F9,colorSpace:w7,depthBuffer:!1},Z=eK(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=eK(J,Q,$);let{_lodMax:K}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W5(K)),this._blurMaterial=O5(K,J,Q)}return Z}_compileMaterial(J){let Q=new A(this._lodPlanes[0],J);this._renderer.compile(Q,s$)}_sceneToCubeUV(J,Q,$,Z){let Y=new j8(90,1,Q,$),X=[1,-1,1,1,1,1],q=[1,1,1,-1,-1,-1],N=this._renderer,E=N.autoClear,W=N.toneMapping;N.getClearColor(rK),N.toneMapping=L9,N.autoClear=!1;let O=new s6({name:"PMREM.Background",side:g8,depthWrite:!1,depthTest:!1}),D=new A(new s,O),F=!1,V=J.background;if(V){if(V.isColor)O.color.copy(V),J.background=null,F=!0}else O.color.copy(rK),F=!0;for(let H=0;H<6;H++){let R=H%3;if(R===0)Y.up.set(0,X[H],0),Y.lookAt(q[H],0,0);else if(R===1)Y.up.set(0,0,X[H]),Y.lookAt(0,q[H],0);else Y.up.set(0,X[H],0),Y.lookAt(0,0,q[H]);let B=this._cubeSize;if(iJ(Z,R*B,H>2?B:0,B,B),N.setRenderTarget(Z),F)N.render(D,Y);N.render(J,Y)}D.geometry.dispose(),D.material.dispose(),N.toneMapping=W,N.autoClear=E,J.background=V}_textureToCubeUV(J,Q){let $=this._renderer,Z=J.mapping===p6||J.mapping===Z6;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=QU();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=JU();let K=Z?this._cubemapMaterial:this._equirectMaterial,U=new A(this._lodPlanes[0],K),Y=K.uniforms;Y.envMap.value=J;let X=this._cubeSize;iJ(Q,0,0,3*X,2*X),$.setRenderTarget(Q),$.render(U,s$)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let Z=this._lodPlanes.length;for(let K=1;K<Z;K++){let U=Math.sqrt(this._sigmas[K]*this._sigmas[K]-this._sigmas[K-1]*this._sigmas[K-1]),Y=tK[(Z-K-1)%tK.length];this._blur(J,K-1,K,U,Y)}Q.autoClear=$}_blur(J,Q,$,Z,K){let U=this._pingPongRenderTarget;this._halfBlur(J,U,Q,$,Z,"latitudinal",K),this._halfBlur(U,J,$,$,Z,"longitudinal",K)}_halfBlur(J,Q,$,Z,K,U,Y){let X=this._renderer,q=this._blurMaterial;if(U!=="latitudinal"&&U!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let N=3,E=new A(this._lodPlanes[Z],q),W=q.uniforms,O=this._sizeLods[$]-1,D=isFinite(K)?Math.PI/(2*O):2*Math.PI/(2*V6-1),F=K/D,V=isFinite(K)?1+Math.floor(N*F):V6;if(V>V6)console.warn(`sigmaRadians, ${K}, is too large and will clip, as it requested ${V} samples when the maximum is set to ${V6}`);let H=[],R=0;for(let I=0;I<V6;++I){let C=I/F,y=Math.exp(-C*C/2);if(H.push(y),I===0)R+=y;else if(I<V)R+=2*y}for(let I=0;I<H.length;I++)H[I]=H[I]/R;if(W.envMap.value=J.texture,W.samples.value=V,W.weights.value=H,W.latitudinal.value=U==="latitudinal",Y)W.poleAxis.value=Y;let{_lodMax:B}=this;W.dTheta.value=D,W.mipInt.value=B-$;let M=this._sizeLods[Z],L=3*M*(Z>B-t6?Z-B+t6:0),j=4*(this._cubeSize-M);iJ(Q,L,j,3*M,2*M),X.setRenderTarget(Q),X.render(E,s$)}}function W5(J){let Q=[],$=[],Z=[],K=J,U=J-t6+1+aK.length;for(let Y=0;Y<U;Y++){let X=Math.pow(2,K);$.push(X);let q=1/X;if(Y>J-t6)q=aK[Y-J+t6-1];else if(Y===0)q=0;Z.push(q);let N=1/(X-2),E=-N,W=1+N,O=[E,E,W,E,W,W,E,E,W,W,E,W],D=6,F=6,V=3,H=2,R=1,B=new Float32Array(V*F*D),M=new Float32Array(H*F*D),L=new Float32Array(R*F*D);for(let I=0;I<D;I++){let C=I%3*2/3-1,y=I>2?0:-1,k=[C,y,0,C+0.6666666666666666,y,0,C+0.6666666666666666,y+1,0,C,y,0,C+0.6666666666666666,y+1,0,C,y+1,0];B.set(k,V*F*I),M.set(O,H*F*I);let G=[I,I,I,I,I,I];L.set(G,R*F*I)}let j=new L8;if(j.setAttribute("position",new u8(B,V)),j.setAttribute("uv",new u8(M,H)),j.setAttribute("faceIndex",new u8(L,R)),Q.push(j),K>t6)K--}return{lodPlanes:Q,sizeLods:$,sigmas:Z}}function eK(J,Q,$){let Z=new P9(J,Q,$);return Z.texture.mapping=_7,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function iJ(J,Q,$,Z,K){J.viewport.set(Q,$,Z,K),J.scissor.set(Q,$,Z,K)}function O5(J,Q,$){let Z=new Float32Array(V6),K=new w(0,1,0);return new R9({name:"SphericalGaussianBlur",defines:{n:V6,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:K}},vertexShader:e$(),fragmentShader:`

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
		`,blending:g9,depthTest:!1,depthWrite:!1})}function JU(){return new R9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:e$(),fragmentShader:`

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
		`,blending:g9,depthTest:!1,depthWrite:!1})}function QU(){return new R9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:e$(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:g9,depthTest:!1,depthWrite:!1})}function e$(){return`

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
	`}function D5(J){let Q=new WeakMap,$=null;function Z(X){if(X&&X.isTexture){let q=X.mapping,N=q===GJ||q===kJ,E=q===p6||q===Z6;if(N||E){let W=Q.get(X),O=W!==void 0?W.texture.pmremVersion:0;if(X.isRenderTargetTexture&&X.pmremVersion!==O){if($===null)$=new g7(J);return W=N?$.fromEquirectangular(X,W):$.fromCubemap(X,W),W.texture.pmremVersion=X.pmremVersion,Q.set(X,W),W.texture}else if(W!==void 0)return W.texture;else{let D=X.image;if(N&&D&&D.height>0||E&&D&&K(D)){if($===null)$=new g7(J);return W=N?$.fromEquirectangular(X):$.fromCubemap(X),W.texture.pmremVersion=X.pmremVersion,Q.set(X,W),X.addEventListener("dispose",U),W.texture}else return null}}}return X}function K(X){let q=0,N=6;for(let E=0;E<N;E++)if(X[E]!==void 0)q++;return q===N}function U(X){let q=X.target;q.removeEventListener("dispose",U);let N=Q.get(q);if(N!==void 0)Q.delete(q),N.dispose()}function Y(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:Y}}function H5(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K;switch(Z){case"WEBGL_depth_texture":K=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":K=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":K=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":K=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:K=J.getExtension(Z)}return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)X6("THREE.WebGLRenderer: "+Z+" extension not supported.");return K}}}function F5(J,Q,$,Z){let K={},U=new WeakMap;function Y(W){let O=W.target;if(O.index!==null)Q.remove(O.index);for(let F in O.attributes)Q.remove(O.attributes[F]);O.removeEventListener("dispose",Y),delete K[O.id];let D=U.get(O);if(D)Q.remove(D),U.delete(O);if(Z.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;$.memory.geometries--}function X(W,O){if(K[O.id]===!0)return O;return O.addEventListener("dispose",Y),K[O.id]=!0,$.memory.geometries++,O}function q(W){let O=W.attributes;for(let D in O)Q.update(O[D],J.ARRAY_BUFFER)}function N(W){let O=[],D=W.index,F=W.attributes.position,V=0;if(D!==null){let B=D.array;V=D.version;for(let M=0,L=B.length;M<L;M+=3){let j=B[M+0],I=B[M+1],C=B[M+2];O.push(j,I,I,C,C,j)}}else if(F!==void 0){let B=F.array;V=F.version;for(let M=0,L=B.length/3-1;M<L;M+=3){let j=M+0,I=M+1,C=M+2;O.push(j,I,I,C,C,j)}}else return;let H=new((G$(O))?jJ:SJ)(O,1);H.version=V;let R=U.get(W);if(R)Q.remove(R);U.set(W,H)}function E(W){let O=U.get(W);if(O){let D=W.index;if(D!==null){if(O.version<D.version)N(W)}}else N(W);return U.get(W)}return{get:X,update:q,getWireframeAttribute:E}}function R5(J,Q,$){let Z;function K(O){Z=O}let U,Y;function X(O){U=O.type,Y=O.bytesPerElement}function q(O,D){J.drawElements(Z,D,U,O*Y),$.update(D,Z,1)}function N(O,D,F){if(F===0)return;J.drawElementsInstanced(Z,D,U,O*Y,F),$.update(D,Z,F)}function E(O,D,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,D,0,U,O,0,F);let H=0;for(let R=0;R<F;R++)H+=D[R];$.update(H,Z,1)}function W(O,D,F,V){if(F===0)return;let H=Q.get("WEBGL_multi_draw");if(H===null)for(let R=0;R<O.length;R++)N(O[R]/Y,D[R],V[R]);else{H.multiDrawElementsInstancedWEBGL(Z,D,0,U,O,0,V,0,F);let R=0;for(let B=0;B<F;B++)R+=D[B]*V[B];$.update(R,Z,1)}}this.setMode=K,this.setIndex=X,this.render=q,this.renderInstances=N,this.renderMultiDraw=E,this.renderMultiDrawInstances=W}function V5(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(U,Y,X){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=X*(U/3);break;case J.LINES:$.lines+=X*(U/2);break;case J.LINE_STRIP:$.lines+=X*(U-1);break;case J.LINE_LOOP:$.lines+=X*U;break;case J.POINTS:$.points+=X*U;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function M5(J,Q,$){let Z=new WeakMap,K=new E8;function U(Y,X,q){let N=Y.morphTargetInfluences,E=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,W=E!==void 0?E.length:0,O=Z.get(X);if(O===void 0||O.count!==W){let k=function(){C.dispose(),Z.delete(X),X.removeEventListener("dispose",k)};if(O!==void 0)O.texture.dispose();let D=X.morphAttributes.position!==void 0,F=X.morphAttributes.normal!==void 0,V=X.morphAttributes.color!==void 0,H=X.morphAttributes.position||[],R=X.morphAttributes.normal||[],B=X.morphAttributes.color||[],M=0;if(D===!0)M=1;if(F===!0)M=2;if(V===!0)M=3;let L=X.attributes.position.count*M,j=1;if(L>Q.maxTextureSize)j=Math.ceil(L/Q.maxTextureSize),L=Q.maxTextureSize;let I=new Float32Array(L*j*4*W),C=new AJ(I,L,j,W);C.type=m9,C.needsUpdate=!0;let y=M*4;for(let G=0;G<W;G++){let T=H[G],x=R[G],b=B[G],p=L*j*4*G;for(let u=0;u<T.count;u++){let m=u*y;if(D===!0)K.fromBufferAttribute(T,u),I[p+m+0]=K.x,I[p+m+1]=K.y,I[p+m+2]=K.z,I[p+m+3]=0;if(F===!0)K.fromBufferAttribute(x,u),I[p+m+4]=K.x,I[p+m+5]=K.y,I[p+m+6]=K.z,I[p+m+7]=0;if(V===!0)K.fromBufferAttribute(b,u),I[p+m+8]=K.x,I[p+m+9]=K.y,I[p+m+10]=K.z,I[p+m+11]=b.itemSize===4?K.w:1}}O={count:W,texture:C,size:new D0(L,j)},Z.set(X,O),X.addEventListener("dispose",k)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)q.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let D=0;for(let V=0;V<N.length;V++)D+=N[V];let F=X.morphTargetsRelative?1:1-D;q.getUniforms().setValue(J,"morphTargetBaseInfluence",F),q.getUniforms().setValue(J,"morphTargetInfluences",N)}q.getUniforms().setValue(J,"morphTargetsTexture",O.texture,$),q.getUniforms().setValue(J,"morphTargetsTextureSize",O.size)}return{update:U}}function G5(J,Q,$,Z){let K=new WeakMap;function U(q){let N=Z.render.frame,E=q.geometry,W=Q.get(q,E);if(K.get(W)!==N)Q.update(W),K.set(W,N);if(q.isInstancedMesh){if(q.hasEventListener("dispose",X)===!1)q.addEventListener("dispose",X);if(K.get(q)!==N){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);K.set(q,N)}}if(q.isSkinnedMesh){let O=q.skeleton;if(K.get(O)!==N)O.update(),K.set(O,N)}return W}function Y(){K=new WeakMap}function X(q){let N=q.target;if(N.removeEventListener("dispose",X),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:U,dispose:Y}}var kU=new f8,$U=new xJ(1,1),zU=new AJ,_U=new _$,IU=new vJ,ZU=[],KU=[],UU=new Float32Array(16),YU=new Float32Array(9),XU=new Float32Array(4);function e6(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,U=ZU[K];if(U===void 0)U=new Float32Array(K),ZU[K]=U;if(Q!==0){Z.toArray(U,0);for(let Y=1,X=0;Y!==Q;++Y)X+=$,J[Y].toArray(U,X)}return U}function C8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function P8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function rJ(J,Q){let $=KU[Q];if($===void 0)$=new Int32Array(Q),KU[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function k5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function z5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(C8($,Q))return;J.uniform2fv(this.addr,Q),P8($,Q)}}function _5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(C8($,Q))return;J.uniform3fv(this.addr,Q),P8($,Q)}}function I5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(C8($,Q))return;J.uniform4fv(this.addr,Q),P8($,Q)}}function B5(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(C8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),P8($,Q)}else{if(C8($,Z))return;XU.set(Z),J.uniformMatrix2fv(this.addr,!1,XU),P8($,Z)}}function L5(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(C8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),P8($,Q)}else{if(C8($,Z))return;YU.set(Z),J.uniformMatrix3fv(this.addr,!1,YU),P8($,Z)}}function C5(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(C8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),P8($,Q)}else{if(C8($,Z))return;UU.set(Z),J.uniformMatrix4fv(this.addr,!1,UU),P8($,Z)}}function P5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function w5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(C8($,Q))return;J.uniform2iv(this.addr,Q),P8($,Q)}}function A5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(C8($,Q))return;J.uniform3iv(this.addr,Q),P8($,Q)}}function T5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(C8($,Q))return;J.uniform4iv(this.addr,Q),P8($,Q)}}function S5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function j5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(C8($,Q))return;J.uniform2uiv(this.addr,Q),P8($,Q)}}function y5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(C8($,Q))return;J.uniform3uiv(this.addr,Q),P8($,Q)}}function v5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(C8($,Q))return;J.uniform4uiv(this.addr,Q),P8($,Q)}}function f5(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let U;if(this.type===J.SAMPLER_2D_SHADOW)$U.compareFunction=F$,U=$U;else U=kU;$.setTexture2D(Q||U,K)}function x5(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||_U,K)}function b5(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTextureCube(Q||IU,K)}function h5(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||zU,K)}function g5(J){switch(J){case 5126:return k5;case 35664:return z5;case 35665:return _5;case 35666:return I5;case 35674:return B5;case 35675:return L5;case 35676:return C5;case 5124:case 35670:return P5;case 35667:case 35671:return w5;case 35668:case 35672:return A5;case 35669:case 35673:return T5;case 5125:return S5;case 36294:return j5;case 36295:return y5;case 36296:return v5;case 35678:case 36198:case 36298:case 36306:case 35682:return f5;case 35679:case 36299:case 36307:return x5;case 35680:case 36300:case 36308:case 36293:return b5;case 36289:case 36303:case 36311:case 36292:return h5}}function p5(J,Q){J.uniform1fv(this.addr,Q)}function m5(J,Q){let $=e6(Q,this.size,2);J.uniform2fv(this.addr,$)}function d5(J,Q){let $=e6(Q,this.size,3);J.uniform3fv(this.addr,$)}function u5(J,Q){let $=e6(Q,this.size,4);J.uniform4fv(this.addr,$)}function l5(J,Q){let $=e6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function c5(J,Q){let $=e6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function s5(J,Q){let $=e6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function n5(J,Q){J.uniform1iv(this.addr,Q)}function i5(J,Q){J.uniform2iv(this.addr,Q)}function o5(J,Q){J.uniform3iv(this.addr,Q)}function a5(J,Q){J.uniform4iv(this.addr,Q)}function r5(J,Q){J.uniform1uiv(this.addr,Q)}function t5(J,Q){J.uniform2uiv(this.addr,Q)}function e5(J,Q){J.uniform3uiv(this.addr,Q)}function Jq(J,Q){J.uniform4uiv(this.addr,Q)}function Qq(J,Q,$){let Z=this.cache,K=Q.length,U=rJ($,K);if(!C8(Z,U))J.uniform1iv(this.addr,U),P8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture2D(Q[Y]||kU,U[Y])}function $q(J,Q,$){let Z=this.cache,K=Q.length,U=rJ($,K);if(!C8(Z,U))J.uniform1iv(this.addr,U),P8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture3D(Q[Y]||_U,U[Y])}function Zq(J,Q,$){let Z=this.cache,K=Q.length,U=rJ($,K);if(!C8(Z,U))J.uniform1iv(this.addr,U),P8(Z,U);for(let Y=0;Y!==K;++Y)$.setTextureCube(Q[Y]||IU,U[Y])}function Kq(J,Q,$){let Z=this.cache,K=Q.length,U=rJ($,K);if(!C8(Z,U))J.uniform1iv(this.addr,U),P8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture2DArray(Q[Y]||zU,U[Y])}function Uq(J){switch(J){case 5126:return p5;case 35664:return m5;case 35665:return d5;case 35666:return u5;case 35674:return l5;case 35675:return c5;case 35676:return s5;case 5124:case 35670:return n5;case 35667:case 35671:return i5;case 35668:case 35672:return o5;case 35669:case 35673:return a5;case 5125:return r5;case 36294:return t5;case 36295:return e5;case 36296:return Jq;case 35678:case 36198:case 36298:case 36306:case 35682:return Qq;case 35679:case 36299:case 36307:return $q;case 35680:case 36300:case 36308:case 36293:return Zq;case 36289:case 36303:case 36311:case 36292:return Kq}}class BU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=g5(Q.type)}}class LU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=Uq(Q.type)}}class CU{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,U=Z.length;K!==U;++K){let Y=Z[K];Y.setValue(J,Q[Y.id],$)}}}var r$=/(\w+)(\])?(\[|\.)?/g;function NU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function Yq(J,Q,$){let Z=J.name,K=Z.length;r$.lastIndex=0;while(!0){let U=r$.exec(Z),Y=r$.lastIndex,X=U[1],q=U[2]==="]",N=U[3];if(q)X=X|0;if(N===void 0||N==="["&&Y+2===K){NU($,N===void 0?new BU(X,J,Q):new LU(X,J,Q));break}else{let W=$.map[X];if(W===void 0)W=new CU(X),NU($,W);$=W}}}class h7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<$;++Z){let K=J.getActiveUniform(Q,Z),U=J.getUniformLocation(Q,K.name);Yq(K,U,this)}}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,U=Q.length;K!==U;++K){let Y=Q[K],X=$[Y.id];if(X.needsUpdate!==!1)Y.setValue(J,X.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let U=J[Z];if(U.id in Q)$.push(U)}return $}}function qU(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var Xq=37297,Nq=0;function qq(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let Y=K;Y<U;Y++){let X=Y+1;Z.push(`${X===Q?">":" "} ${X}: ${$[Y]}`)}return Z.join(`
`)}var EU=new i0;function Eq(J){Y8._getMatrix(EU,Y8.workingColorSpace,J);let Q=`mat3( ${EU.elements.map(($)=>$.toFixed(4))} )`;switch(Y8.getTransfer(J)){case H$:return[Q,"LinearTransferOETF"];case R8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function WU(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=J.getShaderInfoLog(Q).trim();if(Z&&K==="")return"";let U=/ERROR: 0:(\d+)/.exec(K);if(U){let Y=parseInt(U[1]);return $.toUpperCase()+`

`+K+`

`+qq(J.getShaderSource(Q),Y)}else return K}function Wq(J,Q){let $=Eq(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function Oq(J,Q){let $;switch(Q){case YK:$="Linear";break;case XK:$="Reinhard";break;case NK:$="Cineon";break;case MJ:$="ACESFilmic";break;case EK:$="AgX";break;case WK:$="Neutral";break;case qK:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var oJ=new w;function Dq(){Y8.getLuminanceCoefficients(oJ);let J=oJ.x.toFixed(4),Q=oJ.y.toFixed(4),$=oJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Hq(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(b7).join(`
`)}function Fq(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function Rq(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let U=J.getActiveAttrib(Q,K),Y=U.name,X=1;if(U.type===J.FLOAT_MAT2)X=2;if(U.type===J.FLOAT_MAT3)X=3;if(U.type===J.FLOAT_MAT4)X=4;$[Y]={type:U.type,location:J.getAttribLocation(Q,Y),locationSize:X}}return $}function b7(J){return J!==""}function OU(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function DU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var Vq=/^[ \t]*#include +<([\w\d./]+)>/gm;function t$(J){return J.replace(Vq,Gq)}var Mq=new Map;function Gq(J,Q){let $=r0[Q];if($===void 0){let Z=Mq.get(Q);if(Z!==void 0)$=r0[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw new Error("Can not resolve #include <"+Q+">")}return t$($)}var kq=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function HU(J){return J.replace(kq,zq)}function zq(J,Q,$,Z){let K="";for(let U=parseInt(Q);U<parseInt($);U++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return K}function FU(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function _q(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===jQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===EJ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===H9)Q="SHADOWMAP_TYPE_VSM";return Q}function Iq(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case p6:case Z6:Q="ENVMAP_TYPE_CUBE";break;case _7:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function Bq(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case Z6:Q="ENVMAP_MODE_REFRACTION";break}return Q}function Lq(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case ZK:Q="ENVMAP_BLENDING_MULTIPLY";break;case KK:Q="ENVMAP_BLENDING_MIX";break;case UK:Q="ENVMAP_BLENDING_ADD";break}return Q}function Cq(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:Z,maxMip:$}}function Pq(J,Q,$,Z){let K=J.getContext(),U=$.defines,Y=$.vertexShader,X=$.fragmentShader,q=_q($),N=Iq($),E=Bq($),W=Lq($),O=Cq($),D=Hq($),F=Fq(U),V=K.createProgram(),H,R,B=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(H=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(b7).join(`
`),H.length>0)H+=`
`;if(R=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(b7).join(`
`),R.length>0)R+=`
`}else H=[FU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+E:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+q:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(b7).join(`
`),R=[FU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.envMap?"#define "+E:"",$.envMap?"#define "+W:"",O?"#define CUBEUV_TEXEL_WIDTH "+O.texelWidth:"",O?"#define CUBEUV_TEXEL_HEIGHT "+O.texelHeight:"",O?"#define CUBEUV_MAX_MIP "+O.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+q:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==L9?"#define TONE_MAPPING":"",$.toneMapping!==L9?r0.tonemapping_pars_fragment:"",$.toneMapping!==L9?Oq("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",r0.colorspace_pars_fragment,Wq("linearToOutputTexel",$.outputColorSpace),Dq(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(b7).join(`
`);if(Y=t$(Y),Y=OU(Y,$),Y=DU(Y,$),X=t$(X),X=OU(X,$),X=DU(X,$),Y=HU(Y),X=HU(X),$.isRawShaderMaterial!==!0)B=`#version 300 es
`,H=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+H,R=["#define varying in",$.glslVersion===R$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===R$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+R;let M=B+H+Y,L=B+R+X,j=qU(K,K.VERTEX_SHADER,M),I=qU(K,K.FRAGMENT_SHADER,L);if(K.attachShader(V,j),K.attachShader(V,I),$.index0AttributeName!==void 0)K.bindAttribLocation(V,0,$.index0AttributeName);else if($.morphTargets===!0)K.bindAttribLocation(V,0,"position");K.linkProgram(V);function C(T){if(J.debug.checkShaderErrors){let x=K.getProgramInfoLog(V).trim(),b=K.getShaderInfoLog(j).trim(),p=K.getShaderInfoLog(I).trim(),u=!0,m=!0;if(K.getProgramParameter(V,K.LINK_STATUS)===!1)if(u=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,V,j,I);else{let e=WU(K,j,"vertex"),n=WU(K,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(V,K.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+x+`
`+e+`
`+n)}else if(x!=="")console.warn("THREE.WebGLProgram: Program Info Log:",x);else if(b===""||p==="")m=!1;if(m)T.diagnostics={runnable:u,programLog:x,vertexShader:{log:b,prefix:H},fragmentShader:{log:p,prefix:R}}}K.deleteShader(j),K.deleteShader(I),y=new h7(K,V),k=Rq(K,V)}let y;this.getUniforms=function(){if(y===void 0)C(this);return y};let k;this.getAttributes=function(){if(k===void 0)C(this);return k};let G=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(G===!1)G=K.getProgramParameter(V,Xq);return G},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=Nq++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=j,this.fragmentShader=I,this}var wq=0;class PU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,Z=this._getShaderStage(Q),K=this._getShaderStage($),U=this._getShaderCacheForMaterial(J);if(U.has(Z)===!1)U.add(Z),Z.usedTimes++;if(U.has(K)===!1)U.add(K),K.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new wU(J),Q.set(J,$);return $}}class wU{constructor(J){this.id=wq++,this.code=J,this.usedTimes=0}}function Aq(J,Q,$,Z,K,U,Y){let X=new TJ,q=new PU,N=new Set,E=[],W=K.logarithmicDepthBuffer,O=K.vertexTextures,D=K.precision,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function V(k){if(N.add(k),k===0)return"uv";return`uv${k}`}function H(k,G,T,x,b){let p=x.fog,u=b.geometry,m=k.isMeshStandardMaterial?x.environment:null,e=(k.isMeshStandardMaterial?$:Q).get(k.envMap||m),n=!!e&&e.mapping===_7?e.image.height:null,Q0=F[k.type];if(k.precision!==null){if(D=K.getMaxPrecision(k.precision),D!==k.precision)console.warn("THREE.WebGLProgram.getParameters:",k.precision,"not supported, using",D,"instead.")}let q0=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,R0=q0!==void 0?q0.length:0,A0=0;if(u.morphAttributes.position!==void 0)A0=1;if(u.morphAttributes.normal!==void 0)A0=2;if(u.morphAttributes.color!==void 0)A0=3;let i,Y0,M0,V0;if(Q0){let t0=V9[Q0];i=t0.vertexShader,Y0=t0.fragmentShader}else i=k.vertexShader,Y0=k.fragmentShader,q.update(k),M0=q.getVertexShaderID(k),V0=q.getFragmentShaderID(k);let X0=J.getRenderTarget(),W0=J.state.buffers.depth.getReversed(),v0=b.isInstancedMesh===!0,y0=b.isBatchedMesh===!0,r=!!k.map,N0=!!k.matcap,P=!!e,k0=!!k.aoMap,$0=!!k.lightMap,c=!!k.bumpMap,d=!!k.normalMap,z0=!!k.displacementMap,U0=!!k.emissiveMap,H0=!!k.metalnessMap,S=!!k.roughnessMap,z=k.anisotropy>0,g=k.clearcoat>0,J0=k.dispersion>0,K0=k.iridescence>0,a=k.sheen>0,b0=k.transmission>0,G0=z&&!!k.anisotropyMap,B0=g&&!!k.clearcoatMap,d0=g&&!!k.clearcoatNormalMap,F0=g&&!!k.clearcoatRoughnessMap,P0=K0&&!!k.iridescenceMap,n0=K0&&!!k.iridescenceThicknessMap,f0=a&&!!k.sheenColorMap,j0=a&&!!k.sheenRoughnessMap,l0=!!k.specularMap,o0=!!k.specularColorMap,O8=!!k.specularIntensityMap,f=b0&&!!k.transmissionMap,O0=b0&&!!k.thicknessMap,t=!!k.gradientMap,Z0=!!k.alphaMap,L0=k.alphaTest>0,C0=!!k.alphaHash,c0=!!k.extensions,H8=L9;if(k.toneMapped){if(X0===null||X0.isXRRenderTarget===!0)H8=J.toneMapping}let N8={shaderID:Q0,shaderType:k.type,shaderName:k.name,vertexShader:i,fragmentShader:Y0,defines:k.defines,customVertexShaderID:M0,customFragmentShaderID:V0,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:D,batching:y0,batchingColor:y0&&b._colorsTexture!==null,instancing:v0,instancingColor:v0&&b.instanceColor!==null,instancingMorph:v0&&b.morphTexture!==null,supportsVertexTextures:O,outputColorSpace:X0===null?J.outputColorSpace:X0.isXRRenderTarget===!0?X0.texture.colorSpace:w7,alphaToCoverage:!!k.alphaToCoverage,map:r,matcap:N0,envMap:P,envMapMode:P&&e.mapping,envMapCubeUVHeight:n,aoMap:k0,lightMap:$0,bumpMap:c,normalMap:d,displacementMap:O&&z0,emissiveMap:U0,normalMapObjectSpace:d&&k.normalMapType===PK,normalMapTangentSpace:d&&k.normalMapType===CK,metalnessMap:H0,roughnessMap:S,anisotropy:z,anisotropyMap:G0,clearcoat:g,clearcoatMap:B0,clearcoatNormalMap:d0,clearcoatRoughnessMap:F0,dispersion:J0,iridescence:K0,iridescenceMap:P0,iridescenceThicknessMap:n0,sheen:a,sheenColorMap:f0,sheenRoughnessMap:j0,specularMap:l0,specularColorMap:o0,specularIntensityMap:O8,transmission:b0,transmissionMap:f,thicknessMap:O0,gradientMap:t,opaque:k.transparent===!1&&k.blending===k7&&k.alphaToCoverage===!1,alphaMap:Z0,alphaTest:L0,alphaHash:C0,combine:k.combine,mapUv:r&&V(k.map.channel),aoMapUv:k0&&V(k.aoMap.channel),lightMapUv:$0&&V(k.lightMap.channel),bumpMapUv:c&&V(k.bumpMap.channel),normalMapUv:d&&V(k.normalMap.channel),displacementMapUv:z0&&V(k.displacementMap.channel),emissiveMapUv:U0&&V(k.emissiveMap.channel),metalnessMapUv:H0&&V(k.metalnessMap.channel),roughnessMapUv:S&&V(k.roughnessMap.channel),anisotropyMapUv:G0&&V(k.anisotropyMap.channel),clearcoatMapUv:B0&&V(k.clearcoatMap.channel),clearcoatNormalMapUv:d0&&V(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F0&&V(k.clearcoatRoughnessMap.channel),iridescenceMapUv:P0&&V(k.iridescenceMap.channel),iridescenceThicknessMapUv:n0&&V(k.iridescenceThicknessMap.channel),sheenColorMapUv:f0&&V(k.sheenColorMap.channel),sheenRoughnessMapUv:j0&&V(k.sheenRoughnessMap.channel),specularMapUv:l0&&V(k.specularMap.channel),specularColorMapUv:o0&&V(k.specularColorMap.channel),specularIntensityMapUv:O8&&V(k.specularIntensityMap.channel),transmissionMapUv:f&&V(k.transmissionMap.channel),thicknessMapUv:O0&&V(k.thicknessMap.channel),alphaMapUv:Z0&&V(k.alphaMap.channel),vertexTangents:!!u.attributes.tangent&&(d||z),vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!u.attributes.color&&u.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!u.attributes.uv&&(r||Z0),fog:!!p,useFog:k.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:k.flatShading===!0,sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:W,reverseDepthBuffer:W0,skinning:b.isSkinnedMesh===!0,morphTargets:u.morphAttributes.position!==void 0,morphNormals:u.morphAttributes.normal!==void 0,morphColors:u.morphAttributes.color!==void 0,morphTargetsCount:R0,morphTextureStride:A0,numDirLights:G.directional.length,numPointLights:G.point.length,numSpotLights:G.spot.length,numSpotLightMaps:G.spotLightMap.length,numRectAreaLights:G.rectArea.length,numHemiLights:G.hemi.length,numDirLightShadows:G.directionalShadowMap.length,numPointLightShadows:G.pointShadowMap.length,numSpotLightShadows:G.spotShadowMap.length,numSpotLightShadowsWithMaps:G.numSpotLightShadowsWithMaps,numLightProbes:G.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:k.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:H8,decodeVideoTexture:r&&k.map.isVideoTexture===!0&&Y8.getTransfer(k.map.colorSpace)===R8,decodeVideoTextureEmissive:U0&&k.emissiveMap.isVideoTexture===!0&&Y8.getTransfer(k.emissiveMap.colorSpace)===R8,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===S8,flipSided:k.side===g8,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:c0&&k.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(c0&&k.extensions.multiDraw===!0||y0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return N8.vertexUv1s=N.has(1),N8.vertexUv2s=N.has(2),N8.vertexUv3s=N.has(3),N.clear(),N8}function R(k){let G=[];if(k.shaderID)G.push(k.shaderID);else G.push(k.customVertexShaderID),G.push(k.customFragmentShaderID);if(k.defines!==void 0)for(let T in k.defines)G.push(T),G.push(k.defines[T]);if(k.isRawShaderMaterial===!1)B(G,k),M(G,k),G.push(J.outputColorSpace);return G.push(k.customProgramCacheKey),G.join()}function B(k,G){k.push(G.precision),k.push(G.outputColorSpace),k.push(G.envMapMode),k.push(G.envMapCubeUVHeight),k.push(G.mapUv),k.push(G.alphaMapUv),k.push(G.lightMapUv),k.push(G.aoMapUv),k.push(G.bumpMapUv),k.push(G.normalMapUv),k.push(G.displacementMapUv),k.push(G.emissiveMapUv),k.push(G.metalnessMapUv),k.push(G.roughnessMapUv),k.push(G.anisotropyMapUv),k.push(G.clearcoatMapUv),k.push(G.clearcoatNormalMapUv),k.push(G.clearcoatRoughnessMapUv),k.push(G.iridescenceMapUv),k.push(G.iridescenceThicknessMapUv),k.push(G.sheenColorMapUv),k.push(G.sheenRoughnessMapUv),k.push(G.specularMapUv),k.push(G.specularColorMapUv),k.push(G.specularIntensityMapUv),k.push(G.transmissionMapUv),k.push(G.thicknessMapUv),k.push(G.combine),k.push(G.fogExp2),k.push(G.sizeAttenuation),k.push(G.morphTargetsCount),k.push(G.morphAttributeCount),k.push(G.numDirLights),k.push(G.numPointLights),k.push(G.numSpotLights),k.push(G.numSpotLightMaps),k.push(G.numHemiLights),k.push(G.numRectAreaLights),k.push(G.numDirLightShadows),k.push(G.numPointLightShadows),k.push(G.numSpotLightShadows),k.push(G.numSpotLightShadowsWithMaps),k.push(G.numLightProbes),k.push(G.shadowMapType),k.push(G.toneMapping),k.push(G.numClippingPlanes),k.push(G.numClipIntersection),k.push(G.depthPacking)}function M(k,G){if(X.disableAll(),G.supportsVertexTextures)X.enable(0);if(G.instancing)X.enable(1);if(G.instancingColor)X.enable(2);if(G.instancingMorph)X.enable(3);if(G.matcap)X.enable(4);if(G.envMap)X.enable(5);if(G.normalMapObjectSpace)X.enable(6);if(G.normalMapTangentSpace)X.enable(7);if(G.clearcoat)X.enable(8);if(G.iridescence)X.enable(9);if(G.alphaTest)X.enable(10);if(G.vertexColors)X.enable(11);if(G.vertexAlphas)X.enable(12);if(G.vertexUv1s)X.enable(13);if(G.vertexUv2s)X.enable(14);if(G.vertexUv3s)X.enable(15);if(G.vertexTangents)X.enable(16);if(G.anisotropy)X.enable(17);if(G.alphaHash)X.enable(18);if(G.batching)X.enable(19);if(G.dispersion)X.enable(20);if(G.batchingColor)X.enable(21);if(k.push(X.mask),X.disableAll(),G.fog)X.enable(0);if(G.useFog)X.enable(1);if(G.flatShading)X.enable(2);if(G.logarithmicDepthBuffer)X.enable(3);if(G.reverseDepthBuffer)X.enable(4);if(G.skinning)X.enable(5);if(G.morphTargets)X.enable(6);if(G.morphNormals)X.enable(7);if(G.morphColors)X.enable(8);if(G.premultipliedAlpha)X.enable(9);if(G.shadowMapEnabled)X.enable(10);if(G.doubleSided)X.enable(11);if(G.flipSided)X.enable(12);if(G.useDepthPacking)X.enable(13);if(G.dithering)X.enable(14);if(G.transmission)X.enable(15);if(G.sheen)X.enable(16);if(G.opaque)X.enable(17);if(G.pointsUvs)X.enable(18);if(G.decodeVideoTexture)X.enable(19);if(G.decodeVideoTextureEmissive)X.enable(20);if(G.alphaToCoverage)X.enable(21);k.push(X.mask)}function L(k){let G=F[k.type],T;if(G){let x=V9[G];T=mK.clone(x.uniforms)}else T=k.uniforms;return T}function j(k,G){let T;for(let x=0,b=E.length;x<b;x++){let p=E[x];if(p.cacheKey===G){T=p,++T.usedTimes;break}}if(T===void 0)T=new Pq(J,G,k,U),E.push(T);return T}function I(k){if(--k.usedTimes===0){let G=E.indexOf(k);E[G]=E[E.length-1],E.pop(),k.destroy()}}function C(k){q.remove(k)}function y(){q.dispose()}return{getParameters:H,getProgramCacheKey:R,getUniforms:L,acquireProgram:j,releaseProgram:I,releaseShaderCache:C,programs:E,dispose:y}}function Tq(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let X=J.get(Y);if(X===void 0)X={},J.set(Y,X);return X}function Z(Y){J.delete(Y)}function K(Y,X,q){J.get(Y)[X]=q}function U(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:U}}function Sq(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function RU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function VU(){let J=[],Q=0,$=[],Z=[],K=[];function U(){Q=0,$.length=0,Z.length=0,K.length=0}function Y(W,O,D,F,V,H){let R=J[Q];if(R===void 0)R={id:W.id,object:W,geometry:O,material:D,groupOrder:F,renderOrder:W.renderOrder,z:V,group:H},J[Q]=R;else R.id=W.id,R.object=W,R.geometry=O,R.material=D,R.groupOrder=F,R.renderOrder=W.renderOrder,R.z=V,R.group=H;return Q++,R}function X(W,O,D,F,V,H){let R=Y(W,O,D,F,V,H);if(D.transmission>0)Z.push(R);else if(D.transparent===!0)K.push(R);else $.push(R)}function q(W,O,D,F,V,H){let R=Y(W,O,D,F,V,H);if(D.transmission>0)Z.unshift(R);else if(D.transparent===!0)K.unshift(R);else $.unshift(R)}function N(W,O){if($.length>1)$.sort(W||Sq);if(Z.length>1)Z.sort(O||RU);if(K.length>1)K.sort(O||RU)}function E(){for(let W=Q,O=J.length;W<O;W++){let D=J[W];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:U,push:X,unshift:q,finish:E,sort:N}}function jq(){let J=new WeakMap;function Q(Z,K){let U=J.get(Z),Y;if(U===void 0)Y=new VU,J.set(Z,[Y]);else if(K>=U.length)Y=new VU,U.push(Y);else Y=U[K];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function yq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new w,color:new Q8};break;case"SpotLight":$={position:new w,direction:new w,color:new Q8,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new w,color:new Q8,distance:0,decay:0};break;case"HemisphereLight":$={direction:new w,skyColor:new Q8,groundColor:new Q8};break;case"RectAreaLight":$={color:new Q8,position:new w,halfWidth:new w,halfHeight:new w};break}return J[Q.id]=$,$}}}function vq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new D0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new D0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new D0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var fq=0;function xq(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function bq(J){let Q=new yq,$=vq(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let N=0;N<9;N++)Z.probe.push(new w);let K=new w,U=new F8,Y=new F8;function X(N){let E=0,W=0,O=0;for(let k=0;k<9;k++)Z.probe[k].set(0,0,0);let D=0,F=0,V=0,H=0,R=0,B=0,M=0,L=0,j=0,I=0,C=0;N.sort(xq);for(let k=0,G=N.length;k<G;k++){let T=N[k],x=T.color,b=T.intensity,p=T.distance,u=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)E+=x.r*b,W+=x.g*b,O+=x.b*b;else if(T.isLightProbe){for(let m=0;m<9;m++)Z.probe[m].addScaledVector(T.sh.coefficients[m],b);C++}else if(T.isDirectionalLight){let m=Q.get(T);if(m.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let e=T.shadow,n=$.get(T);n.shadowIntensity=e.intensity,n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,Z.directionalShadow[D]=n,Z.directionalShadowMap[D]=u,Z.directionalShadowMatrix[D]=T.shadow.matrix,B++}Z.directional[D]=m,D++}else if(T.isSpotLight){let m=Q.get(T);m.position.setFromMatrixPosition(T.matrixWorld),m.color.copy(x).multiplyScalar(b),m.distance=p,m.coneCos=Math.cos(T.angle),m.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),m.decay=T.decay,Z.spot[V]=m;let e=T.shadow;if(T.map){if(Z.spotLightMap[j]=T.map,j++,e.updateMatrices(T),T.castShadow)I++}if(Z.spotLightMatrix[V]=e.matrix,T.castShadow){let n=$.get(T);n.shadowIntensity=e.intensity,n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,Z.spotShadow[V]=n,Z.spotShadowMap[V]=u,L++}V++}else if(T.isRectAreaLight){let m=Q.get(T);m.color.copy(x).multiplyScalar(b),m.halfWidth.set(T.width*0.5,0,0),m.halfHeight.set(0,T.height*0.5,0),Z.rectArea[H]=m,H++}else if(T.isPointLight){let m=Q.get(T);if(m.color.copy(T.color).multiplyScalar(T.intensity),m.distance=T.distance,m.decay=T.decay,T.castShadow){let e=T.shadow,n=$.get(T);n.shadowIntensity=e.intensity,n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,n.shadowCameraNear=e.camera.near,n.shadowCameraFar=e.camera.far,Z.pointShadow[F]=n,Z.pointShadowMap[F]=u,Z.pointShadowMatrix[F]=T.shadow.matrix,M++}Z.point[F]=m,F++}else if(T.isHemisphereLight){let m=Q.get(T);m.skyColor.copy(T.color).multiplyScalar(b),m.groundColor.copy(T.groundColor).multiplyScalar(b),Z.hemi[R]=m,R++}}if(H>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=I0.LTC_FLOAT_1,Z.rectAreaLTC2=I0.LTC_FLOAT_2;else Z.rectAreaLTC1=I0.LTC_HALF_1,Z.rectAreaLTC2=I0.LTC_HALF_2;Z.ambient[0]=E,Z.ambient[1]=W,Z.ambient[2]=O;let y=Z.hash;if(y.directionalLength!==D||y.pointLength!==F||y.spotLength!==V||y.rectAreaLength!==H||y.hemiLength!==R||y.numDirectionalShadows!==B||y.numPointShadows!==M||y.numSpotShadows!==L||y.numSpotMaps!==j||y.numLightProbes!==C)Z.directional.length=D,Z.spot.length=V,Z.rectArea.length=H,Z.point.length=F,Z.hemi.length=R,Z.directionalShadow.length=B,Z.directionalShadowMap.length=B,Z.pointShadow.length=M,Z.pointShadowMap.length=M,Z.spotShadow.length=L,Z.spotShadowMap.length=L,Z.directionalShadowMatrix.length=B,Z.pointShadowMatrix.length=M,Z.spotLightMatrix.length=L+j-I,Z.spotLightMap.length=j,Z.numSpotLightShadowsWithMaps=I,Z.numLightProbes=C,y.directionalLength=D,y.pointLength=F,y.spotLength=V,y.rectAreaLength=H,y.hemiLength=R,y.numDirectionalShadows=B,y.numPointShadows=M,y.numSpotShadows=L,y.numSpotMaps=j,y.numLightProbes=C,Z.version=fq++}function q(N,E){let W=0,O=0,D=0,F=0,V=0,H=E.matrixWorldInverse;for(let R=0,B=N.length;R<B;R++){let M=N[R];if(M.isDirectionalLight){let L=Z.directional[W];L.direction.setFromMatrixPosition(M.matrixWorld),K.setFromMatrixPosition(M.target.matrixWorld),L.direction.sub(K),L.direction.transformDirection(H),W++}else if(M.isSpotLight){let L=Z.spot[D];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(H),L.direction.setFromMatrixPosition(M.matrixWorld),K.setFromMatrixPosition(M.target.matrixWorld),L.direction.sub(K),L.direction.transformDirection(H),D++}else if(M.isRectAreaLight){let L=Z.rectArea[F];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(H),Y.identity(),U.copy(M.matrixWorld),U.premultiply(H),Y.extractRotation(U),L.halfWidth.set(M.width*0.5,0,0),L.halfHeight.set(0,M.height*0.5,0),L.halfWidth.applyMatrix4(Y),L.halfHeight.applyMatrix4(Y),F++}else if(M.isPointLight){let L=Z.point[O];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(H),O++}else if(M.isHemisphereLight){let L=Z.hemi[V];L.direction.setFromMatrixPosition(M.matrixWorld),L.direction.transformDirection(H),V++}}}return{setup:X,setupView:q,state:Z}}function MU(J){let Q=new bq(J),$=[],Z=[];function K(E){N.camera=E,$.length=0,Z.length=0}function U(E){$.push(E)}function Y(E){Z.push(E)}function X(){Q.setup($)}function q(E){Q.setupView($,E)}let N={lightsArray:$,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:K,state:N,setupLights:X,setupLightsView:q,pushLight:U,pushShadow:Y}}function hq(J){let Q=new WeakMap;function $(K,U=0){let Y=Q.get(K),X;if(Y===void 0)X=new MU(J),Q.set(K,[X]);else if(U>=Y.length)X=new MU(J),Y.push(X);else X=Y[U];return X}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var gq=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pq=`uniform sampler2D shadow_pass;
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
}`;function mq(J,Q,$){let Z=new j7,K=new D0,U=new D0,Y=new E8,X=new S$({depthPacking:LK}),q=new j$,N={},E=$.maxTextureSize,W={[h6]:g8,[g8]:h6,[S8]:S8},O=new R9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new D0},radius:{value:4}},vertexShader:gq,fragmentShader:pq}),D=O.clone();D.defines.HORIZONTAL_PASS=1;let F=new L8;F.setAttribute("position",new u8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let V=new A(F,O),H=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jQ;let R=this.type;this.render=function(I,C,y){if(H.enabled===!1)return;if(H.autoUpdate===!1&&H.needsUpdate===!1)return;if(I.length===0)return;let k=J.getRenderTarget(),G=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),x=J.state;x.setBlending(g9),x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let b=R!==H9&&this.type===H9,p=R===H9&&this.type!==H9;for(let u=0,m=I.length;u<m;u++){let e=I[u],n=e.shadow;if(n===void 0){console.warn("THREE.WebGLShadowMap:",e,"has no shadow.");continue}if(n.autoUpdate===!1&&n.needsUpdate===!1)continue;K.copy(n.mapSize);let Q0=n.getFrameExtents();if(K.multiply(Q0),U.copy(n.mapSize),K.x>E||K.y>E){if(K.x>E)U.x=Math.floor(E/Q0.x),K.x=U.x*Q0.x,n.mapSize.x=U.x;if(K.y>E)U.y=Math.floor(E/Q0.y),K.y=U.y*Q0.y,n.mapSize.y=U.y}if(n.map===null||b===!0||p===!0){let R0=this.type!==H9?{minFilter:m6,magFilter:m6}:{};if(n.map!==null)n.map.dispose();n.map=new P9(K.x,K.y,R0),n.map.texture.name=e.name+".shadowMap",n.camera.updateProjectionMatrix()}J.setRenderTarget(n.map),J.clear();let q0=n.getViewportCount();for(let R0=0;R0<q0;R0++){let A0=n.getViewport(R0);Y.set(U.x*A0.x,U.y*A0.y,U.x*A0.z,U.y*A0.w),x.viewport(Y),n.updateMatrices(e,R0),Z=n.getFrustum(),L(C,y,n.camera,e,this.type)}if(n.isPointLightShadow!==!0&&this.type===H9)B(n,y);n.needsUpdate=!1}R=this.type,H.needsUpdate=!1,J.setRenderTarget(k,G,T)};function B(I,C){let y=Q.update(V);if(O.defines.VSM_SAMPLES!==I.blurSamples)O.defines.VSM_SAMPLES=I.blurSamples,D.defines.VSM_SAMPLES=I.blurSamples,O.needsUpdate=!0,D.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new P9(K.x,K.y);O.uniforms.shadow_pass.value=I.map.texture,O.uniforms.resolution.value=I.mapSize,O.uniforms.radius.value=I.radius,J.setRenderTarget(I.mapPass),J.clear(),J.renderBufferDirect(C,null,y,O,V,null),D.uniforms.shadow_pass.value=I.mapPass.texture,D.uniforms.resolution.value=I.mapSize,D.uniforms.radius.value=I.radius,J.setRenderTarget(I.map),J.clear(),J.renderBufferDirect(C,null,y,D,V,null)}function M(I,C,y,k){let G=null,T=y.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(T!==void 0)G=T;else if(G=y.isPointLight===!0?q:X,J.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let x=G.uuid,b=C.uuid,p=N[x];if(p===void 0)p={},N[x]=p;let u=p[b];if(u===void 0)u=G.clone(),p[b]=u,C.addEventListener("dispose",j);G=u}if(G.visible=C.visible,G.wireframe=C.wireframe,k===H9)G.side=C.shadowSide!==null?C.shadowSide:C.side;else G.side=C.shadowSide!==null?C.shadowSide:W[C.side];if(G.alphaMap=C.alphaMap,G.alphaTest=C.alphaTest,G.map=C.map,G.clipShadows=C.clipShadows,G.clippingPlanes=C.clippingPlanes,G.clipIntersection=C.clipIntersection,G.displacementMap=C.displacementMap,G.displacementScale=C.displacementScale,G.displacementBias=C.displacementBias,G.wireframeLinewidth=C.wireframeLinewidth,G.linewidth=C.linewidth,y.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let x=J.properties.get(G);x.light=y}return G}function L(I,C,y,k,G){if(I.visible===!1)return;if(I.layers.test(C.layers)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&G===H9)&&(!I.frustumCulled||Z.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,I.matrixWorld);let b=Q.update(I),p=I.material;if(Array.isArray(p)){let u=b.groups;for(let m=0,e=u.length;m<e;m++){let n=u[m],Q0=p[n.materialIndex];if(Q0&&Q0.visible){let q0=M(I,Q0,k,G);I.onBeforeShadow(J,I,C,y,b,q0,n),J.renderBufferDirect(y,null,b,q0,I,n),I.onAfterShadow(J,I,C,y,b,q0,n)}}}else if(p.visible){let u=M(I,p,k,G);I.onBeforeShadow(J,I,C,y,b,u,null),J.renderBufferDirect(y,null,b,u,I,null),I.onAfterShadow(J,I,C,y,b,u,null)}}}let x=I.children;for(let b=0,p=x.length;b<p;b++)L(x[b],C,y,k,G)}function j(I){I.target.removeEventListener("dispose",j);for(let y in N){let k=N[y],G=I.target.uuid;if(G in k)k[G].dispose(),delete k[G]}}}var dq={[WJ]:OJ,[DJ]:RJ,[HJ]:VJ,[z7]:FJ,[OJ]:WJ,[RJ]:DJ,[VJ]:HJ,[FJ]:z7};function uq(J,Q){function $(){let f=!1,O0=new E8,t=null,Z0=new E8(0,0,0,0);return{setMask:function(L0){if(t!==L0&&!f)J.colorMask(L0,L0,L0,L0),t=L0},setLocked:function(L0){f=L0},setClear:function(L0,C0,c0,H8,N8){if(N8===!0)L0*=H8,C0*=H8,c0*=H8;if(O0.set(L0,C0,c0,H8),Z0.equals(O0)===!1)J.clearColor(L0,C0,c0,H8),Z0.copy(O0)},reset:function(){f=!1,t=null,Z0.set(-1,0,0,0)}}}function Z(){let f=!1,O0=!1,t=null,Z0=null,L0=null;return{setReversed:function(C0){if(O0!==C0){let c0=Q.get("EXT_clip_control");if(O0)c0.clipControlEXT(c0.LOWER_LEFT_EXT,c0.ZERO_TO_ONE_EXT);else c0.clipControlEXT(c0.LOWER_LEFT_EXT,c0.NEGATIVE_ONE_TO_ONE_EXT);let H8=L0;L0=null,this.setClear(H8)}O0=C0},getReversed:function(){return O0},setTest:function(C0){if(C0)X0(J.DEPTH_TEST);else W0(J.DEPTH_TEST)},setMask:function(C0){if(t!==C0&&!f)J.depthMask(C0),t=C0},setFunc:function(C0){if(O0)C0=dq[C0];if(Z0!==C0){switch(C0){case WJ:J.depthFunc(J.NEVER);break;case OJ:J.depthFunc(J.ALWAYS);break;case DJ:J.depthFunc(J.LESS);break;case z7:J.depthFunc(J.LEQUAL);break;case HJ:J.depthFunc(J.EQUAL);break;case FJ:J.depthFunc(J.GEQUAL);break;case RJ:J.depthFunc(J.GREATER);break;case VJ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Z0=C0}},setLocked:function(C0){f=C0},setClear:function(C0){if(L0!==C0){if(O0)C0=1-C0;J.clearDepth(C0),L0=C0}},reset:function(){f=!1,t=null,Z0=null,L0=null,O0=!1}}}function K(){let f=!1,O0=null,t=null,Z0=null,L0=null,C0=null,c0=null,H8=null,N8=null;return{setTest:function(t0){if(!f)if(t0)X0(J.STENCIL_TEST);else W0(J.STENCIL_TEST)},setMask:function(t0){if(O0!==t0&&!f)J.stencilMask(t0),O0=t0},setFunc:function(t0,c8,p8){if(t!==t0||Z0!==c8||L0!==p8)J.stencilFunc(t0,c8,p8),t=t0,Z0=c8,L0=p8},setOp:function(t0,c8,p8){if(C0!==t0||c0!==c8||H8!==p8)J.stencilOp(t0,c8,p8),C0=t0,c0=c8,H8=p8},setLocked:function(t0){f=t0},setClear:function(t0){if(N8!==t0)J.clearStencil(t0),N8=t0},reset:function(){f=!1,O0=null,t=null,Z0=null,L0=null,C0=null,c0=null,H8=null,N8=null}}}let U=new $,Y=new Z,X=new K,q=new WeakMap,N=new WeakMap,E={},W={},O=new WeakMap,D=[],F=null,V=!1,H=null,R=null,B=null,M=null,L=null,j=null,I=null,C=new Q8(0,0,0),y=0,k=!1,G=null,T=null,x=null,b=null,p=null,u=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),m=!1,e=0,n=J.getParameter(J.VERSION);if(n.indexOf("WebGL")!==-1)e=parseFloat(/^WebGL (\d)/.exec(n)[1]),m=e>=1;else if(n.indexOf("OpenGL ES")!==-1)e=parseFloat(/^OpenGL ES (\d)/.exec(n)[1]),m=e>=2;let Q0=null,q0={},R0=J.getParameter(J.SCISSOR_BOX),A0=J.getParameter(J.VIEWPORT),i=new E8().fromArray(R0),Y0=new E8().fromArray(A0);function M0(f,O0,t,Z0){let L0=new Uint8Array(4),C0=J.createTexture();J.bindTexture(f,C0),J.texParameteri(f,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(f,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let c0=0;c0<t;c0++)if(f===J.TEXTURE_3D||f===J.TEXTURE_2D_ARRAY)J.texImage3D(O0,0,J.RGBA,1,1,Z0,0,J.RGBA,J.UNSIGNED_BYTE,L0);else J.texImage2D(O0+c0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,L0);return C0}let V0={};V0[J.TEXTURE_2D]=M0(J.TEXTURE_2D,J.TEXTURE_2D,1),V0[J.TEXTURE_CUBE_MAP]=M0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),V0[J.TEXTURE_2D_ARRAY]=M0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),V0[J.TEXTURE_3D]=M0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),Y.setClear(1),X.setClear(0),X0(J.DEPTH_TEST),Y.setFunc(z7),c(!1),d(SQ),X0(J.CULL_FACE),k0(g9);function X0(f){if(E[f]!==!0)J.enable(f),E[f]=!0}function W0(f){if(E[f]!==!1)J.disable(f),E[f]=!1}function v0(f,O0){if(W[f]!==O0){if(J.bindFramebuffer(f,O0),W[f]=O0,f===J.DRAW_FRAMEBUFFER)W[J.FRAMEBUFFER]=O0;if(f===J.FRAMEBUFFER)W[J.DRAW_FRAMEBUFFER]=O0;return!0}return!1}function y0(f,O0){let t=D,Z0=!1;if(f){if(t=O.get(O0),t===void 0)t=[],O.set(O0,t);let L0=f.textures;if(t.length!==L0.length||t[0]!==J.COLOR_ATTACHMENT0){for(let C0=0,c0=L0.length;C0<c0;C0++)t[C0]=J.COLOR_ATTACHMENT0+C0;t.length=L0.length,Z0=!0}}else if(t[0]!==J.BACK)t[0]=J.BACK,Z0=!0;if(Z0)J.drawBuffers(t)}function r(f){if(F!==f)return J.useProgram(f),F=f,!0;return!1}let N0={[g6]:J.FUNC_ADD,[hZ]:J.FUNC_SUBTRACT,[gZ]:J.FUNC_REVERSE_SUBTRACT};N0[pZ]=J.MIN,N0[mZ]=J.MAX;let P={[dZ]:J.ZERO,[uZ]:J.ONE,[lZ]:J.SRC_COLOR,[sZ]:J.SRC_ALPHA,[tZ]:J.SRC_ALPHA_SATURATE,[aZ]:J.DST_COLOR,[iZ]:J.DST_ALPHA,[cZ]:J.ONE_MINUS_SRC_COLOR,[nZ]:J.ONE_MINUS_SRC_ALPHA,[rZ]:J.ONE_MINUS_DST_COLOR,[oZ]:J.ONE_MINUS_DST_ALPHA,[eZ]:J.CONSTANT_COLOR,[JK]:J.ONE_MINUS_CONSTANT_COLOR,[QK]:J.CONSTANT_ALPHA,[$K]:J.ONE_MINUS_CONSTANT_ALPHA};function k0(f,O0,t,Z0,L0,C0,c0,H8,N8,t0){if(f===g9){if(V===!0)W0(J.BLEND),V=!1;return}if(V===!1)X0(J.BLEND),V=!0;if(f!==bZ){if(f!==H||t0!==k){if(R!==g6||L!==g6)J.blendEquation(J.FUNC_ADD),R=g6,L=g6;if(t0)switch(f){case k7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case yQ:J.blendFunc(J.ONE,J.ONE);break;case vQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case fQ:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",f);break}else switch(f){case k7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case yQ:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case vQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case fQ:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",f);break}B=null,M=null,j=null,I=null,C.set(0,0,0),y=0,H=f,k=t0}return}if(L0=L0||O0,C0=C0||t,c0=c0||Z0,O0!==R||L0!==L)J.blendEquationSeparate(N0[O0],N0[L0]),R=O0,L=L0;if(t!==B||Z0!==M||C0!==j||c0!==I)J.blendFuncSeparate(P[t],P[Z0],P[C0],P[c0]),B=t,M=Z0,j=C0,I=c0;if(H8.equals(C)===!1||N8!==y)J.blendColor(H8.r,H8.g,H8.b,N8),C.copy(H8),y=N8;H=f,k=!1}function $0(f,O0){f.side===S8?W0(J.CULL_FACE):X0(J.CULL_FACE);let t=f.side===g8;if(O0)t=!t;c(t),f.blending===k7&&f.transparent===!1?k0(g9):k0(f.blending,f.blendEquation,f.blendSrc,f.blendDst,f.blendEquationAlpha,f.blendSrcAlpha,f.blendDstAlpha,f.blendColor,f.blendAlpha,f.premultipliedAlpha),Y.setFunc(f.depthFunc),Y.setTest(f.depthTest),Y.setMask(f.depthWrite),U.setMask(f.colorWrite);let Z0=f.stencilWrite;if(X.setTest(Z0),Z0)X.setMask(f.stencilWriteMask),X.setFunc(f.stencilFunc,f.stencilRef,f.stencilFuncMask),X.setOp(f.stencilFail,f.stencilZFail,f.stencilZPass);U0(f.polygonOffset,f.polygonOffsetFactor,f.polygonOffsetUnits),f.alphaToCoverage===!0?X0(J.SAMPLE_ALPHA_TO_COVERAGE):W0(J.SAMPLE_ALPHA_TO_COVERAGE)}function c(f){if(G!==f){if(f)J.frontFace(J.CW);else J.frontFace(J.CCW);G=f}}function d(f){if(f!==fZ){if(X0(J.CULL_FACE),f!==T)if(f===SQ)J.cullFace(J.BACK);else if(f===xZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else W0(J.CULL_FACE);T=f}function z0(f){if(f!==x){if(m)J.lineWidth(f);x=f}}function U0(f,O0,t){if(f){if(X0(J.POLYGON_OFFSET_FILL),b!==O0||p!==t)J.polygonOffset(O0,t),b=O0,p=t}else W0(J.POLYGON_OFFSET_FILL)}function H0(f){if(f)X0(J.SCISSOR_TEST);else W0(J.SCISSOR_TEST)}function S(f){if(f===void 0)f=J.TEXTURE0+u-1;if(Q0!==f)J.activeTexture(f),Q0=f}function z(f,O0,t){if(t===void 0)if(Q0===null)t=J.TEXTURE0+u-1;else t=Q0;let Z0=q0[t];if(Z0===void 0)Z0={type:void 0,texture:void 0},q0[t]=Z0;if(Z0.type!==f||Z0.texture!==O0){if(Q0!==t)J.activeTexture(t),Q0=t;J.bindTexture(f,O0||V0[f]),Z0.type=f,Z0.texture=O0}}function g(){let f=q0[Q0];if(f!==void 0&&f.type!==void 0)J.bindTexture(f.type,null),f.type=void 0,f.texture=void 0}function J0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function K0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function a(){try{J.texSubImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function b0(){try{J.texSubImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function G0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function B0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function d0(){try{J.texStorage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function F0(){try{J.texStorage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function P0(){try{J.texImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function n0(){try{J.texImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function f0(f){if(i.equals(f)===!1)J.scissor(f.x,f.y,f.z,f.w),i.copy(f)}function j0(f){if(Y0.equals(f)===!1)J.viewport(f.x,f.y,f.z,f.w),Y0.copy(f)}function l0(f,O0){let t=N.get(O0);if(t===void 0)t=new WeakMap,N.set(O0,t);let Z0=t.get(f);if(Z0===void 0)Z0=J.getUniformBlockIndex(O0,f.name),t.set(f,Z0)}function o0(f,O0){let Z0=N.get(O0).get(f);if(q.get(O0)!==Z0)J.uniformBlockBinding(O0,Z0,f.__bindingPointIndex),q.set(O0,Z0)}function O8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),E={},Q0=null,q0={},W={},O=new WeakMap,D=[],F=null,V=!1,H=null,R=null,B=null,M=null,L=null,j=null,I=null,C=new Q8(0,0,0),y=0,k=!1,G=null,T=null,x=null,b=null,p=null,i.set(0,0,J.canvas.width,J.canvas.height),Y0.set(0,0,J.canvas.width,J.canvas.height),U.reset(),Y.reset(),X.reset()}return{buffers:{color:U,depth:Y,stencil:X},enable:X0,disable:W0,bindFramebuffer:v0,drawBuffers:y0,useProgram:r,setBlending:k0,setMaterial:$0,setFlipSided:c,setCullFace:d,setLineWidth:z0,setPolygonOffset:U0,setScissorTest:H0,activeTexture:S,bindTexture:z,unbindTexture:g,compressedTexImage2D:J0,compressedTexImage3D:K0,texImage2D:P0,texImage3D:n0,updateUBOMapping:l0,uniformBlockBinding:o0,texStorage2D:d0,texStorage3D:F0,texSubImage2D:a,texSubImage3D:b0,compressedTexSubImage2D:G0,compressedTexSubImage3D:B0,scissor:f0,viewport:j0,reset:O8}}function lq(J,Q,$,Z,K,U,Y){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,q=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),N=new D0,E=new WeakMap,W,O=new WeakMap,D=!1;try{D=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function F(S,z){return D?new OffscreenCanvas(S,z):R7("canvas")}function V(S,z,g){let J0=1,K0=H0(S);if(K0.width>g||K0.height>g)J0=g/Math.max(K0.width,K0.height);if(J0<1)if(typeof HTMLImageElement!=="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&S instanceof VideoFrame){let a=Math.floor(J0*K0.width),b0=Math.floor(J0*K0.height);if(W===void 0)W=F(a,b0);let G0=z?F(a,b0):W;return G0.width=a,G0.height=b0,G0.getContext("2d").drawImage(S,0,0,a,b0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K0.width+"x"+K0.height+") to ("+a+"x"+b0+")."),G0}else{if("data"in S)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K0.width+"x"+K0.height+").");return S}return S}function H(S){return S.generateMipmaps}function R(S){J.generateMipmap(S)}function B(S){if(S.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(S.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function M(S,z,g,J0,K0=!1){if(S!==null){if(J[S]!==void 0)return J[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let a=z;if(z===J.RED){if(g===J.FLOAT)a=J.R32F;if(g===J.HALF_FLOAT)a=J.R16F;if(g===J.UNSIGNED_BYTE)a=J.R8}if(z===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)a=J.R8UI;if(g===J.UNSIGNED_SHORT)a=J.R16UI;if(g===J.UNSIGNED_INT)a=J.R32UI;if(g===J.BYTE)a=J.R8I;if(g===J.SHORT)a=J.R16I;if(g===J.INT)a=J.R32I}if(z===J.RG){if(g===J.FLOAT)a=J.RG32F;if(g===J.HALF_FLOAT)a=J.RG16F;if(g===J.UNSIGNED_BYTE)a=J.RG8}if(z===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)a=J.RG8UI;if(g===J.UNSIGNED_SHORT)a=J.RG16UI;if(g===J.UNSIGNED_INT)a=J.RG32UI;if(g===J.BYTE)a=J.RG8I;if(g===J.SHORT)a=J.RG16I;if(g===J.INT)a=J.RG32I}if(z===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)a=J.RGB8UI;if(g===J.UNSIGNED_SHORT)a=J.RGB16UI;if(g===J.UNSIGNED_INT)a=J.RGB32UI;if(g===J.BYTE)a=J.RGB8I;if(g===J.SHORT)a=J.RGB16I;if(g===J.INT)a=J.RGB32I}if(z===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)a=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)a=J.RGBA16UI;if(g===J.UNSIGNED_INT)a=J.RGBA32UI;if(g===J.BYTE)a=J.RGBA8I;if(g===J.SHORT)a=J.RGBA16I;if(g===J.INT)a=J.RGBA32I}if(z===J.RGB){if(g===J.UNSIGNED_INT_5_9_9_9_REV)a=J.RGB9_E5}if(z===J.RGBA){let b0=K0?H$:Y8.getTransfer(J0);if(g===J.FLOAT)a=J.RGBA32F;if(g===J.HALF_FLOAT)a=J.RGBA16F;if(g===J.UNSIGNED_BYTE)a=b0===R8?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT_4_4_4_4)a=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)a=J.RGB5_A1}if(a===J.R16F||a===J.R32F||a===J.RG16F||a===J.RG32F||a===J.RGBA16F||a===J.RGBA32F)Q.get("EXT_color_buffer_float");return a}function L(S,z){let g;if(S){if(z===null||z===u6||z===l6)g=J.DEPTH24_STENCIL8;else if(z===m9)g=J.DEPTH32F_STENCIL8;else if(z===L7)g=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(z===null||z===u6||z===l6)g=J.DEPTH_COMPONENT24;else if(z===m9)g=J.DEPTH_COMPONENT32F;else if(z===L7)g=J.DEPTH_COMPONENT16;return g}function j(S,z){if(H(S)===!0||S.isFramebufferTexture&&S.minFilter!==m6&&S.minFilter!==K6)return Math.log2(Math.max(z.width,z.height))+1;else if(S.mipmaps!==void 0&&S.mipmaps.length>0)return S.mipmaps.length;else if(S.isCompressedTexture&&Array.isArray(S.image))return z.mipmaps.length;else return 1}function I(S){let z=S.target;if(z.removeEventListener("dispose",I),y(z),z.isVideoTexture)E.delete(z)}function C(S){let z=S.target;z.removeEventListener("dispose",C),G(z)}function y(S){let z=Z.get(S);if(z.__webglInit===void 0)return;let g=S.source,J0=O.get(g);if(J0){let K0=J0[z.__cacheKey];if(K0.usedTimes--,K0.usedTimes===0)k(S);if(Object.keys(J0).length===0)O.delete(g)}Z.remove(S)}function k(S){let z=Z.get(S);J.deleteTexture(z.__webglTexture);let g=S.source,J0=O.get(g);delete J0[z.__cacheKey],Y.memory.textures--}function G(S){let z=Z.get(S);if(S.depthTexture)S.depthTexture.dispose(),Z.remove(S.depthTexture);if(S.isWebGLCubeRenderTarget)for(let J0=0;J0<6;J0++){if(Array.isArray(z.__webglFramebuffer[J0]))for(let K0=0;K0<z.__webglFramebuffer[J0].length;K0++)J.deleteFramebuffer(z.__webglFramebuffer[J0][K0]);else J.deleteFramebuffer(z.__webglFramebuffer[J0]);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer[J0])}else{if(Array.isArray(z.__webglFramebuffer))for(let J0=0;J0<z.__webglFramebuffer.length;J0++)J.deleteFramebuffer(z.__webglFramebuffer[J0]);else J.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer)J.deleteRenderbuffer(z.__webglDepthbuffer);if(z.__webglMultisampledFramebuffer)J.deleteFramebuffer(z.__webglMultisampledFramebuffer);if(z.__webglColorRenderbuffer){for(let J0=0;J0<z.__webglColorRenderbuffer.length;J0++)if(z.__webglColorRenderbuffer[J0])J.deleteRenderbuffer(z.__webglColorRenderbuffer[J0])}if(z.__webglDepthRenderbuffer)J.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let g=S.textures;for(let J0=0,K0=g.length;J0<K0;J0++){let a=Z.get(g[J0]);if(a.__webglTexture)J.deleteTexture(a.__webglTexture),Y.memory.textures--;Z.remove(g[J0])}Z.remove(S)}let T=0;function x(){T=0}function b(){let S=T;if(S>=K.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+K.maxTextures);return T+=1,S}function p(S){let z=[];return z.push(S.wrapS),z.push(S.wrapT),z.push(S.wrapR||0),z.push(S.magFilter),z.push(S.minFilter),z.push(S.anisotropy),z.push(S.internalFormat),z.push(S.format),z.push(S.type),z.push(S.generateMipmaps),z.push(S.premultiplyAlpha),z.push(S.flipY),z.push(S.unpackAlignment),z.push(S.colorSpace),z.join()}function u(S,z){let g=Z.get(S);if(S.isVideoTexture)z0(S);if(S.isRenderTargetTexture===!1&&S.version>0&&g.__version!==S.version){let J0=S.image;if(J0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y0(g,S,z);return}}$.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+z)}function m(S,z){let g=Z.get(S);if(S.version>0&&g.__version!==S.version){Y0(g,S,z);return}$.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+z)}function e(S,z){let g=Z.get(S);if(S.version>0&&g.__version!==S.version){Y0(g,S,z);return}$.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+z)}function n(S,z){let g=Z.get(S);if(S.version>0&&g.__version!==S.version){M0(g,S,z);return}$.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+z)}let Q0={[I7]:J.REPEAT,[OK]:J.CLAMP_TO_EDGE,[DK]:J.MIRRORED_REPEAT},q0={[m6]:J.NEAREST,[HK]:J.NEAREST_MIPMAP_NEAREST,[B7]:J.NEAREST_MIPMAP_LINEAR,[K6]:J.LINEAR,[zJ]:J.LINEAR_MIPMAP_NEAREST,[d6]:J.LINEAR_MIPMAP_LINEAR},R0={[wK]:J.NEVER,[vK]:J.ALWAYS,[AK]:J.LESS,[F$]:J.LEQUAL,[TK]:J.EQUAL,[yK]:J.GEQUAL,[SK]:J.GREATER,[jK]:J.NOTEQUAL};function A0(S,z){if(z.type===m9&&Q.has("OES_texture_float_linear")===!1&&(z.magFilter===K6||z.magFilter===zJ||z.magFilter===B7||z.magFilter===d6||z.minFilter===K6||z.minFilter===zJ||z.minFilter===B7||z.minFilter===d6))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(S,J.TEXTURE_WRAP_S,Q0[z.wrapS]),J.texParameteri(S,J.TEXTURE_WRAP_T,Q0[z.wrapT]),S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texParameteri(S,J.TEXTURE_WRAP_R,Q0[z.wrapR]);if(J.texParameteri(S,J.TEXTURE_MAG_FILTER,q0[z.magFilter]),J.texParameteri(S,J.TEXTURE_MIN_FILTER,q0[z.minFilter]),z.compareFunction)J.texParameteri(S,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(S,J.TEXTURE_COMPARE_FUNC,R0[z.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===m6)return;if(z.minFilter!==B7&&z.minFilter!==d6)return;if(z.type===m9&&Q.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||Z.get(z).__currentAnisotropy){let g=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(S,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,K.getMaxAnisotropy())),Z.get(z).__currentAnisotropy=z.anisotropy}}}function i(S,z){let g=!1;if(S.__webglInit===void 0)S.__webglInit=!0,z.addEventListener("dispose",I);let J0=z.source,K0=O.get(J0);if(K0===void 0)K0={},O.set(J0,K0);let a=p(z);if(a!==S.__cacheKey){if(K0[a]===void 0)K0[a]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,g=!0;K0[a].usedTimes++;let b0=K0[S.__cacheKey];if(b0!==void 0){if(K0[S.__cacheKey].usedTimes--,b0.usedTimes===0)k(z)}S.__cacheKey=a,S.__webglTexture=K0[a].texture}return g}function Y0(S,z,g){let J0=J.TEXTURE_2D;if(z.isDataArrayTexture||z.isCompressedArrayTexture)J0=J.TEXTURE_2D_ARRAY;if(z.isData3DTexture)J0=J.TEXTURE_3D;let K0=i(S,z),a=z.source;$.bindTexture(J0,S.__webglTexture,J.TEXTURE0+g);let b0=Z.get(a);if(a.version!==b0.__version||K0===!0){$.activeTexture(J.TEXTURE0+g);let G0=Y8.getPrimaries(Y8.workingColorSpace),B0=z.colorSpace===U6?null:Y8.getPrimaries(z.colorSpace),d0=z.colorSpace===U6||G0===B0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,d0);let F0=V(z.image,!1,K.maxTextureSize);F0=U0(z,F0);let P0=U.convert(z.format,z.colorSpace),n0=U.convert(z.type),f0=M(z.internalFormat,P0,n0,z.colorSpace,z.isVideoTexture);A0(J0,z);let j0,l0=z.mipmaps,o0=z.isVideoTexture!==!0,O8=b0.__version===void 0||K0===!0,f=a.dataReady,O0=j(z,F0);if(z.isDepthTexture){if(f0=L(z.format===P7,z.type),O8)if(o0)$.texStorage2D(J.TEXTURE_2D,1,f0,F0.width,F0.height);else $.texImage2D(J.TEXTURE_2D,0,f0,F0.width,F0.height,0,P0,n0,null)}else if(z.isDataTexture)if(l0.length>0){if(o0&&O8)$.texStorage2D(J.TEXTURE_2D,O0,f0,l0[0].width,l0[0].height);for(let t=0,Z0=l0.length;t<Z0;t++)if(j0=l0[t],o0){if(f)$.texSubImage2D(J.TEXTURE_2D,t,0,0,j0.width,j0.height,P0,n0,j0.data)}else $.texImage2D(J.TEXTURE_2D,t,f0,j0.width,j0.height,0,P0,n0,j0.data);z.generateMipmaps=!1}else if(o0){if(O8)$.texStorage2D(J.TEXTURE_2D,O0,f0,F0.width,F0.height);if(f)$.texSubImage2D(J.TEXTURE_2D,0,0,0,F0.width,F0.height,P0,n0,F0.data)}else $.texImage2D(J.TEXTURE_2D,0,f0,F0.width,F0.height,0,P0,n0,F0.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){if(o0&&O8)$.texStorage3D(J.TEXTURE_2D_ARRAY,O0,f0,l0[0].width,l0[0].height,F0.depth);for(let t=0,Z0=l0.length;t<Z0;t++)if(j0=l0[t],z.format!==F9)if(P0!==null)if(o0){if(f)if(z.layerUpdates.size>0){let L0=c$(j0.width,j0.height,z.format,z.type);for(let C0 of z.layerUpdates){let c0=j0.data.subarray(C0*L0/j0.data.BYTES_PER_ELEMENT,(C0+1)*L0/j0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,t,0,0,C0,j0.width,j0.height,1,P0,c0)}z.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,t,0,0,0,j0.width,j0.height,F0.depth,P0,j0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,t,f0,j0.width,j0.height,F0.depth,0,j0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(o0){if(f)$.texSubImage3D(J.TEXTURE_2D_ARRAY,t,0,0,0,j0.width,j0.height,F0.depth,P0,n0,j0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,t,f0,j0.width,j0.height,F0.depth,0,P0,n0,j0.data)}else{if(o0&&O8)$.texStorage2D(J.TEXTURE_2D,O0,f0,l0[0].width,l0[0].height);for(let t=0,Z0=l0.length;t<Z0;t++)if(j0=l0[t],z.format!==F9)if(P0!==null)if(o0){if(f)$.compressedTexSubImage2D(J.TEXTURE_2D,t,0,0,j0.width,j0.height,P0,j0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,t,f0,j0.width,j0.height,0,j0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(o0){if(f)$.texSubImage2D(J.TEXTURE_2D,t,0,0,j0.width,j0.height,P0,n0,j0.data)}else $.texImage2D(J.TEXTURE_2D,t,f0,j0.width,j0.height,0,P0,n0,j0.data)}else if(z.isDataArrayTexture)if(o0){if(O8)$.texStorage3D(J.TEXTURE_2D_ARRAY,O0,f0,F0.width,F0.height,F0.depth);if(f)if(z.layerUpdates.size>0){let t=c$(F0.width,F0.height,z.format,z.type);for(let Z0 of z.layerUpdates){let L0=F0.data.subarray(Z0*t/F0.data.BYTES_PER_ELEMENT,(Z0+1)*t/F0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,Z0,F0.width,F0.height,1,P0,n0,L0)}z.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,F0.width,F0.height,F0.depth,P0,n0,F0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,f0,F0.width,F0.height,F0.depth,0,P0,n0,F0.data);else if(z.isData3DTexture)if(o0){if(O8)$.texStorage3D(J.TEXTURE_3D,O0,f0,F0.width,F0.height,F0.depth);if(f)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,F0.width,F0.height,F0.depth,P0,n0,F0.data)}else $.texImage3D(J.TEXTURE_3D,0,f0,F0.width,F0.height,F0.depth,0,P0,n0,F0.data);else if(z.isFramebufferTexture){if(O8)if(o0)$.texStorage2D(J.TEXTURE_2D,O0,f0,F0.width,F0.height);else{let{width:t,height:Z0}=F0;for(let L0=0;L0<O0;L0++)$.texImage2D(J.TEXTURE_2D,L0,f0,t,Z0,0,P0,n0,null),t>>=1,Z0>>=1}}else if(l0.length>0){if(o0&&O8){let t=H0(l0[0]);$.texStorage2D(J.TEXTURE_2D,O0,f0,t.width,t.height)}for(let t=0,Z0=l0.length;t<Z0;t++)if(j0=l0[t],o0){if(f)$.texSubImage2D(J.TEXTURE_2D,t,0,0,P0,n0,j0)}else $.texImage2D(J.TEXTURE_2D,t,f0,P0,n0,j0);z.generateMipmaps=!1}else if(o0){if(O8){let t=H0(F0);$.texStorage2D(J.TEXTURE_2D,O0,f0,t.width,t.height)}if(f)$.texSubImage2D(J.TEXTURE_2D,0,0,0,P0,n0,F0)}else $.texImage2D(J.TEXTURE_2D,0,f0,P0,n0,F0);if(H(z))R(J0);if(b0.__version=a.version,z.onUpdate)z.onUpdate(z)}S.__version=z.version}function M0(S,z,g){if(z.image.length!==6)return;let J0=i(S,z),K0=z.source;$.bindTexture(J.TEXTURE_CUBE_MAP,S.__webglTexture,J.TEXTURE0+g);let a=Z.get(K0);if(K0.version!==a.__version||J0===!0){$.activeTexture(J.TEXTURE0+g);let b0=Y8.getPrimaries(Y8.workingColorSpace),G0=z.colorSpace===U6?null:Y8.getPrimaries(z.colorSpace),B0=z.colorSpace===U6||b0===G0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,z.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,z.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,B0);let d0=z.isCompressedTexture||z.image[0].isCompressedTexture,F0=z.image[0]&&z.image[0].isDataTexture,P0=[];for(let Z0=0;Z0<6;Z0++){if(!d0&&!F0)P0[Z0]=V(z.image[Z0],!0,K.maxCubemapSize);else P0[Z0]=F0?z.image[Z0].image:z.image[Z0];P0[Z0]=U0(z,P0[Z0])}let n0=P0[0],f0=U.convert(z.format,z.colorSpace),j0=U.convert(z.type),l0=M(z.internalFormat,f0,j0,z.colorSpace),o0=z.isVideoTexture!==!0,O8=a.__version===void 0||J0===!0,f=K0.dataReady,O0=j(z,n0);A0(J.TEXTURE_CUBE_MAP,z);let t;if(d0){if(o0&&O8)$.texStorage2D(J.TEXTURE_CUBE_MAP,O0,l0,n0.width,n0.height);for(let Z0=0;Z0<6;Z0++){t=P0[Z0].mipmaps;for(let L0=0;L0<t.length;L0++){let C0=t[L0];if(z.format!==F9)if(f0!==null)if(o0){if(f)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,L0,0,0,C0.width,C0.height,f0,C0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,L0,l0,C0.width,C0.height,0,C0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(o0){if(f)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,L0,0,0,C0.width,C0.height,f0,j0,C0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,L0,l0,C0.width,C0.height,0,f0,j0,C0.data)}}}else{if(t=z.mipmaps,o0&&O8){if(t.length>0)O0++;let Z0=H0(P0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,O0,l0,Z0.width,Z0.height)}for(let Z0=0;Z0<6;Z0++)if(F0){if(o0){if(f)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,0,0,0,P0[Z0].width,P0[Z0].height,f0,j0,P0[Z0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,0,l0,P0[Z0].width,P0[Z0].height,0,f0,j0,P0[Z0].data);for(let L0=0;L0<t.length;L0++){let c0=t[L0].image[Z0].image;if(o0){if(f)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,L0+1,0,0,c0.width,c0.height,f0,j0,c0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,L0+1,l0,c0.width,c0.height,0,f0,j0,c0.data)}}else{if(o0){if(f)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,0,0,0,f0,j0,P0[Z0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,0,l0,f0,j0,P0[Z0]);for(let L0=0;L0<t.length;L0++){let C0=t[L0];if(o0){if(f)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,L0+1,0,0,f0,j0,C0.image[Z0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,L0+1,l0,f0,j0,C0.image[Z0])}}}if(H(z))R(J.TEXTURE_CUBE_MAP);if(a.__version=K0.version,z.onUpdate)z.onUpdate(z)}S.__version=z.version}function V0(S,z,g,J0,K0,a){let b0=U.convert(g.format,g.colorSpace),G0=U.convert(g.type),B0=M(g.internalFormat,b0,G0,g.colorSpace),d0=Z.get(z),F0=Z.get(g);if(F0.__renderTarget=z,!d0.__hasExternalTextures){let P0=Math.max(1,z.width>>a),n0=Math.max(1,z.height>>a);if(K0===J.TEXTURE_3D||K0===J.TEXTURE_2D_ARRAY)$.texImage3D(K0,a,B0,P0,n0,z.depth,0,b0,G0,null);else $.texImage2D(K0,a,B0,P0,n0,0,b0,G0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,S),d(z))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J0,K0,F0.__webglTexture,0,c(z));else if(K0===J.TEXTURE_2D||K0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&K0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,J0,K0,F0.__webglTexture,a);$.bindFramebuffer(J.FRAMEBUFFER,null)}function X0(S,z,g){if(J.bindRenderbuffer(J.RENDERBUFFER,S),z.depthBuffer){let J0=z.depthTexture,K0=J0&&J0.isDepthTexture?J0.type:null,a=L(z.stencilBuffer,K0),b0=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,G0=c(z);if(d(z))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0,a,z.width,z.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0,a,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,a,z.width,z.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,b0,J.RENDERBUFFER,S)}else{let J0=z.textures;for(let K0=0;K0<J0.length;K0++){let a=J0[K0],b0=U.convert(a.format,a.colorSpace),G0=U.convert(a.type),B0=M(a.internalFormat,b0,G0,a.colorSpace),d0=c(z);if(g&&d(z)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,d0,B0,z.width,z.height);else if(d(z))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,d0,B0,z.width,z.height);else J.renderbufferStorage(J.RENDERBUFFER,B0,z.width,z.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function W0(S,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,S),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J0=Z.get(z.depthTexture);if(J0.__renderTarget=z,!J0.__webglTexture||z.depthTexture.image.width!==z.width||z.depthTexture.image.height!==z.height)z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0;u(z.depthTexture,0);let K0=J0.__webglTexture,a=c(z);if(z.depthTexture.format===_J)if(d(z))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,K0,0,a);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,K0,0);else if(z.depthTexture.format===P7)if(d(z))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,K0,0,a);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,K0,0);else throw new Error("Unknown depthTexture format")}function v0(S){let z=Z.get(S),g=S.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==S.depthTexture){let J0=S.depthTexture;if(z.__depthDisposeCallback)z.__depthDisposeCallback();if(J0){let K0=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,J0.removeEventListener("dispose",K0)};J0.addEventListener("dispose",K0),z.__depthDisposeCallback=K0}z.__boundDepthTexture=J0}if(S.depthTexture&&!z.__autoAllocateDepthBuffer){if(g)throw new Error("target.depthTexture not supported in Cube render targets");W0(z.__webglFramebuffer,S)}else if(g){z.__webglDepthbuffer=[];for(let J0=0;J0<6;J0++)if($.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer[J0]),z.__webglDepthbuffer[J0]===void 0)z.__webglDepthbuffer[J0]=J.createRenderbuffer(),X0(z.__webglDepthbuffer[J0],S,!1);else{let K0=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,a=z.__webglDepthbuffer[J0];J.bindRenderbuffer(J.RENDERBUFFER,a),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,a)}}else if($.bindFramebuffer(J.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=J.createRenderbuffer(),X0(z.__webglDepthbuffer,S,!1);else{let J0=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,K0=z.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,K0),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,K0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function y0(S,z,g){let J0=Z.get(S);if(z!==void 0)V0(J0.__webglFramebuffer,S,S.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)v0(S)}function r(S){let z=S.texture,g=Z.get(S),J0=Z.get(z);S.addEventListener("dispose",C);let K0=S.textures,a=S.isWebGLCubeRenderTarget===!0,b0=K0.length>1;if(!b0){if(J0.__webglTexture===void 0)J0.__webglTexture=J.createTexture();J0.__version=z.version,Y.memory.textures++}if(a){g.__webglFramebuffer=[];for(let G0=0;G0<6;G0++)if(z.mipmaps&&z.mipmaps.length>0){g.__webglFramebuffer[G0]=[];for(let B0=0;B0<z.mipmaps.length;B0++)g.__webglFramebuffer[G0][B0]=J.createFramebuffer()}else g.__webglFramebuffer[G0]=J.createFramebuffer()}else{if(z.mipmaps&&z.mipmaps.length>0){g.__webglFramebuffer=[];for(let G0=0;G0<z.mipmaps.length;G0++)g.__webglFramebuffer[G0]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(b0)for(let G0=0,B0=K0.length;G0<B0;G0++){let d0=Z.get(K0[G0]);if(d0.__webglTexture===void 0)d0.__webglTexture=J.createTexture(),Y.memory.textures++}if(S.samples>0&&d(S)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let G0=0;G0<K0.length;G0++){let B0=K0[G0];g.__webglColorRenderbuffer[G0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[G0]);let d0=U.convert(B0.format,B0.colorSpace),F0=U.convert(B0.type),P0=M(B0.internalFormat,d0,F0,B0.colorSpace,S.isXRRenderTarget===!0),n0=c(S);J.renderbufferStorageMultisample(J.RENDERBUFFER,n0,P0,S.width,S.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,g.__webglColorRenderbuffer[G0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),S.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),X0(g.__webglDepthRenderbuffer,S,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(a){$.bindTexture(J.TEXTURE_CUBE_MAP,J0.__webglTexture),A0(J.TEXTURE_CUBE_MAP,z);for(let G0=0;G0<6;G0++)if(z.mipmaps&&z.mipmaps.length>0)for(let B0=0;B0<z.mipmaps.length;B0++)V0(g.__webglFramebuffer[G0][B0],S,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,B0);else V0(g.__webglFramebuffer[G0],S,z,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0);if(H(z))R(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(b0){for(let G0=0,B0=K0.length;G0<B0;G0++){let d0=K0[G0],F0=Z.get(d0);if($.bindTexture(J.TEXTURE_2D,F0.__webglTexture),A0(J.TEXTURE_2D,d0),V0(g.__webglFramebuffer,S,d0,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,0),H(d0))R(J.TEXTURE_2D)}$.unbindTexture()}else{let G0=J.TEXTURE_2D;if(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)G0=S.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(G0,J0.__webglTexture),A0(G0,z),z.mipmaps&&z.mipmaps.length>0)for(let B0=0;B0<z.mipmaps.length;B0++)V0(g.__webglFramebuffer[B0],S,z,J.COLOR_ATTACHMENT0,G0,B0);else V0(g.__webglFramebuffer,S,z,J.COLOR_ATTACHMENT0,G0,0);if(H(z))R(G0);$.unbindTexture()}if(S.depthBuffer)v0(S)}function N0(S){let z=S.textures;for(let g=0,J0=z.length;g<J0;g++){let K0=z[g];if(H(K0)){let a=B(S),b0=Z.get(K0).__webglTexture;$.bindTexture(a,b0),R(a),$.unbindTexture()}}}let P=[],k0=[];function $0(S){if(S.samples>0){if(d(S)===!1){let{textures:z,width:g,height:J0}=S,K0=J.COLOR_BUFFER_BIT,a=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,b0=Z.get(S),G0=z.length>1;if(G0)for(let B0=0;B0<z.length;B0++)$.bindFramebuffer(J.FRAMEBUFFER,b0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,b0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,b0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,b0.__webglFramebuffer);for(let B0=0;B0<z.length;B0++){if(S.resolveDepthBuffer){if(S.depthBuffer)K0|=J.DEPTH_BUFFER_BIT;if(S.stencilBuffer&&S.resolveStencilBuffer)K0|=J.STENCIL_BUFFER_BIT}if(G0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,b0.__webglColorRenderbuffer[B0]);let d0=Z.get(z[B0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,d0,0)}if(J.blitFramebuffer(0,0,g,J0,0,0,g,J0,K0,J.NEAREST),q===!0){if(P.length=0,k0.length=0,P.push(J.COLOR_ATTACHMENT0+B0),S.depthBuffer&&S.resolveDepthBuffer===!1)P.push(a),k0.push(a),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,k0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,P)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),G0)for(let B0=0;B0<z.length;B0++){$.bindFramebuffer(J.FRAMEBUFFER,b0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.RENDERBUFFER,b0.__webglColorRenderbuffer[B0]);let d0=Z.get(z[B0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,b0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.TEXTURE_2D,d0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,b0.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&q){let z=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[z])}}}function c(S){return Math.min(K.maxSamples,S.samples)}function d(S){let z=Z.get(S);return S.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function z0(S){let z=Y.render.frame;if(E.get(S)!==z)E.set(S,z),S.update()}function U0(S,z){let{colorSpace:g,format:J0,type:K0}=S;if(S.isCompressedTexture===!0||S.isVideoTexture===!0)return z;if(g!==w7&&g!==U6)if(Y8.getTransfer(g)===R8){if(J0!==F9||K0!==p9)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",g);return z}function H0(S){if(typeof HTMLImageElement!=="undefined"&&S instanceof HTMLImageElement)N.width=S.naturalWidth||S.width,N.height=S.naturalHeight||S.height;else if(typeof VideoFrame!=="undefined"&&S instanceof VideoFrame)N.width=S.displayWidth,N.height=S.displayHeight;else N.width=S.width,N.height=S.height;return N}this.allocateTextureUnit=b,this.resetTextureUnits=x,this.setTexture2D=u,this.setTexture2DArray=m,this.setTexture3D=e,this.setTextureCube=n,this.rebindTextures=y0,this.setupRenderTarget=r,this.updateRenderTargetMipmap=N0,this.updateMultisampleRenderTarget=$0,this.setupDepthRenderbuffer=v0,this.setupFrameBufferTexture=V0,this.useMultisampledRTT=d}function cq(J,Q){function $(Z,K=U6){let U,Y=Y8.getTransfer(K);if(Z===p9)return J.UNSIGNED_BYTE;if(Z===bQ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===hQ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===VK)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===FK)return J.BYTE;if(Z===RK)return J.SHORT;if(Z===L7)return J.UNSIGNED_SHORT;if(Z===xQ)return J.INT;if(Z===u6)return J.UNSIGNED_INT;if(Z===m9)return J.FLOAT;if(Z===C7)return J.HALF_FLOAT;if(Z===MK)return J.ALPHA;if(Z===GK)return J.RGB;if(Z===F9)return J.RGBA;if(Z===kK)return J.LUMINANCE;if(Z===zK)return J.LUMINANCE_ALPHA;if(Z===_J)return J.DEPTH_COMPONENT;if(Z===P7)return J.DEPTH_STENCIL;if(Z===_K)return J.RED;if(Z===gQ)return J.RED_INTEGER;if(Z===IK)return J.RG;if(Z===pQ)return J.RG_INTEGER;if(Z===mQ)return J.RGBA_INTEGER;if(Z===IJ||Z===BJ||Z===LJ||Z===CJ)if(Y===R8)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(Z===IJ)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===BJ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===LJ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===CJ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(Z===IJ)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===BJ)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===LJ)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===CJ)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===dQ||Z===uQ||Z===lQ||Z===cQ)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(Z===dQ)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===uQ)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===lQ)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===cQ)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===sQ||Z===nQ||Z===iQ)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(Z===sQ||Z===nQ)return Y===R8?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(Z===iQ)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===oQ||Z===aQ||Z===rQ||Z===tQ||Z===eQ||Z===J$||Z===Q$||Z===$$||Z===Z$||Z===K$||Z===U$||Z===Y$||Z===X$||Z===N$)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(Z===oQ)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===aQ)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===rQ)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===tQ)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===eQ)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===J$)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===Q$)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===$$)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===Z$)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===K$)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===U$)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===Y$)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===X$)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===N$)return Y===R8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===PJ||Z===q$||Z===E$)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(Z===PJ)return Y===R8?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===q$)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===E$)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===BK||Z===W$||Z===O$||Z===D$)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(Z===PJ)return U.COMPRESSED_RED_RGTC1_EXT;if(Z===W$)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===O$)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===D$)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===l6)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var sq={type:"move"};class aJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new x0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new x0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new x0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,U=null,Y=this._targetRay,X=this._grip,q=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(q&&J.hand){U=!0;for(let F of J.hand.values()){let V=Q.getJointPose(F,$),H=this._getHandJoint(q,F);if(V!==null)H.matrix.fromArray(V.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,H.jointRadius=V.radius;H.visible=V!==null}let N=q.joints["index-finger-tip"],E=q.joints["thumb-tip"],W=N.position.distanceTo(E.position),O=0.02,D=0.005;if(q.inputState.pinching&&W>O+D)q.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!q.inputState.pinching&&W<=O-D)q.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(X.matrix.fromArray(K.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,K.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(K.linearVelocity);else X.hasLinearVelocity=!1;if(K.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(K.angularVelocity);else X.hasAngularVelocity=!1}}if(Y!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(sq)}}}if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=K!==null;if(q!==null)q.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new x0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var nq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iq=`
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

}`;class AU{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let Z=new f8,K=J.properties.get(Z);if(K.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new R9({vertexShader:nq,fragmentShader:iq,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new A(new X8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TU extends C9{constructor(J,Q){super();let $=this,Z=null,K=1,U=null,Y="local-floor",X=1,q=null,N=null,E=null,W=null,O=null,D=null,F=new AU,V=Q.getContextAttributes(),H=null,R=null,B=[],M=[],L=new D0,j=null,I=new j8;I.viewport=new E8;let C=new j8;C.viewport=new E8;let y=[I,C],k=new d$,G=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(i){let Y0=B[i];if(Y0===void 0)Y0=new aJ,B[i]=Y0;return Y0.getTargetRaySpace()},this.getControllerGrip=function(i){let Y0=B[i];if(Y0===void 0)Y0=new aJ,B[i]=Y0;return Y0.getGripSpace()},this.getHand=function(i){let Y0=B[i];if(Y0===void 0)Y0=new aJ,B[i]=Y0;return Y0.getHandSpace()};function x(i){let Y0=M.indexOf(i.inputSource);if(Y0===-1)return;let M0=B[Y0];if(M0!==void 0)M0.update(i.inputSource,i.frame,q||U),M0.dispatchEvent({type:i.type,data:i.inputSource})}function b(){Z.removeEventListener("select",x),Z.removeEventListener("selectstart",x),Z.removeEventListener("selectend",x),Z.removeEventListener("squeeze",x),Z.removeEventListener("squeezestart",x),Z.removeEventListener("squeezeend",x),Z.removeEventListener("end",b),Z.removeEventListener("inputsourceschange",p);for(let i=0;i<B.length;i++){let Y0=M[i];if(Y0===null)continue;M[i]=null,B[i].disconnect(Y0)}G=null,T=null,F.reset(),J.setRenderTarget(H),O=null,W=null,E=null,Z=null,R=null,A0.stop(),$.isPresenting=!1,J.setPixelRatio(j),J.setSize(L.width,L.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(i){if(K=i,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(i){if(Y=i,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return q||U},this.setReferenceSpace=function(i){q=i},this.getBaseLayer=function(){return W!==null?W:O},this.getBinding=function(){return E},this.getFrame=function(){return D},this.getSession=function(){return Z},this.setSession=async function(i){if(Z=i,Z!==null){if(H=J.getRenderTarget(),Z.addEventListener("select",x),Z.addEventListener("selectstart",x),Z.addEventListener("selectend",x),Z.addEventListener("squeeze",x),Z.addEventListener("squeezestart",x),Z.addEventListener("squeezeend",x),Z.addEventListener("end",b),Z.addEventListener("inputsourceschange",p),V.xrCompatible!==!0)await Q.makeXRCompatible();if(j=J.getPixelRatio(),J.getSize(L),!(Z.enabledFeatures!==void 0&&Z.enabledFeatures.includes("layers"))){let M0={antialias:V.antialias,alpha:!0,depth:V.depth,stencil:V.stencil,framebufferScaleFactor:K};O=new XRWebGLLayer(Z,Q,M0),Z.updateRenderState({baseLayer:O}),J.setPixelRatio(1),J.setSize(O.framebufferWidth,O.framebufferHeight,!1),R=new P9(O.framebufferWidth,O.framebufferHeight,{format:F9,type:p9,colorSpace:J.outputColorSpace,stencilBuffer:V.stencil})}else{let M0=null,V0=null,X0=null;if(V.depth)X0=V.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,M0=V.stencil?P7:_J,V0=V.stencil?l6:u6;let W0={colorFormat:Q.RGBA8,depthFormat:X0,scaleFactor:K};E=new XRWebGLBinding(Z,Q),W=E.createProjectionLayer(W0),Z.updateRenderState({layers:[W]}),J.setPixelRatio(1),J.setSize(W.textureWidth,W.textureHeight,!1),R=new P9(W.textureWidth,W.textureHeight,{format:F9,type:p9,depthTexture:new xJ(W.textureWidth,W.textureHeight,V0,void 0,void 0,void 0,void 0,void 0,void 0,M0),stencilBuffer:V.stencil,colorSpace:J.outputColorSpace,samples:V.antialias?4:0,resolveDepthBuffer:W.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(X),q=null,U=await Z.requestReferenceSpace(Y),A0.setContext(Z),A0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return F.getDepthTexture()};function p(i){for(let Y0=0;Y0<i.removed.length;Y0++){let M0=i.removed[Y0],V0=M.indexOf(M0);if(V0>=0)M[V0]=null,B[V0].disconnect(M0)}for(let Y0=0;Y0<i.added.length;Y0++){let M0=i.added[Y0],V0=M.indexOf(M0);if(V0===-1){for(let W0=0;W0<B.length;W0++)if(W0>=M.length){M.push(M0),V0=W0;break}else if(M[W0]===null){M[W0]=M0,V0=W0;break}if(V0===-1)break}let X0=B[V0];if(X0)X0.connect(M0)}}let u=new w,m=new w;function e(i,Y0,M0){u.setFromMatrixPosition(Y0.matrixWorld),m.setFromMatrixPosition(M0.matrixWorld);let V0=u.distanceTo(m),X0=Y0.projectionMatrix.elements,W0=M0.projectionMatrix.elements,v0=X0[14]/(X0[10]-1),y0=X0[14]/(X0[10]+1),r=(X0[9]+1)/X0[5],N0=(X0[9]-1)/X0[5],P=(X0[8]-1)/X0[0],k0=(W0[8]+1)/W0[0],$0=v0*P,c=v0*k0,d=V0/(-P+k0),z0=d*-P;if(Y0.matrixWorld.decompose(i.position,i.quaternion,i.scale),i.translateX(z0),i.translateZ(d),i.matrixWorld.compose(i.position,i.quaternion,i.scale),i.matrixWorldInverse.copy(i.matrixWorld).invert(),X0[10]===-1)i.projectionMatrix.copy(Y0.projectionMatrix),i.projectionMatrixInverse.copy(Y0.projectionMatrixInverse);else{let U0=v0+d,H0=y0+d,S=$0-z0,z=c+(V0-z0),g=r*y0/H0*U0,J0=N0*y0/H0*U0;i.projectionMatrix.makePerspective(S,z,g,J0,U0,H0),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}}function n(i,Y0){if(Y0===null)i.matrixWorld.copy(i.matrix);else i.matrixWorld.multiplyMatrices(Y0.matrixWorld,i.matrix);i.matrixWorldInverse.copy(i.matrixWorld).invert()}this.updateCamera=function(i){if(Z===null)return;let{near:Y0,far:M0}=i;if(F.texture!==null){if(F.depthNear>0)Y0=F.depthNear;if(F.depthFar>0)M0=F.depthFar}if(k.near=C.near=I.near=Y0,k.far=C.far=I.far=M0,G!==k.near||T!==k.far)Z.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,T=k.far;I.layers.mask=i.layers.mask|2,C.layers.mask=i.layers.mask|4,k.layers.mask=I.layers.mask|C.layers.mask;let V0=i.parent,X0=k.cameras;n(k,V0);for(let W0=0;W0<X0.length;W0++)n(X0[W0],V0);if(X0.length===2)e(k,I,C);else k.projectionMatrix.copy(I.projectionMatrix);Q0(i,k,V0)};function Q0(i,Y0,M0){if(M0===null)i.matrix.copy(Y0.matrixWorld);else i.matrix.copy(M0.matrixWorld),i.matrix.invert(),i.matrix.multiply(Y0.matrixWorld);if(i.matrix.decompose(i.position,i.quaternion,i.scale),i.updateMatrixWorld(!0),i.projectionMatrix.copy(Y0.projectionMatrix),i.projectionMatrixInverse.copy(Y0.projectionMatrixInverse),i.isPerspectiveCamera)i.fov=J6*2*Math.atan(1/i.projectionMatrix.elements[5]),i.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(W===null&&O===null)return;return X},this.setFoveation=function(i){if(X=i,W!==null)W.fixedFoveation=i;if(O!==null&&O.fixedFoveation!==void 0)O.fixedFoveation=i},this.hasDepthSensing=function(){return F.texture!==null},this.getDepthSensingMesh=function(){return F.getMesh(k)};let q0=null;function R0(i,Y0){if(N=Y0.getViewerPose(q||U),D=Y0,N!==null){let M0=N.views;if(O!==null)J.setRenderTargetFramebuffer(R,O.framebuffer),J.setRenderTarget(R);let V0=!1;if(M0.length!==k.cameras.length)k.cameras.length=0,V0=!0;for(let W0=0;W0<M0.length;W0++){let v0=M0[W0],y0=null;if(O!==null)y0=O.getViewport(v0);else{let N0=E.getViewSubImage(W,v0);if(y0=N0.viewport,W0===0)J.setRenderTargetTextures(R,N0.colorTexture,W.ignoreDepthValues?void 0:N0.depthStencilTexture),J.setRenderTarget(R)}let r=y[W0];if(r===void 0)r=new j8,r.layers.enable(W0),r.viewport=new E8,y[W0]=r;if(r.matrix.fromArray(v0.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.projectionMatrix.fromArray(v0.projectionMatrix),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.viewport.set(y0.x,y0.y,y0.width,y0.height),W0===0)k.matrix.copy(r.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(V0===!0)k.cameras.push(r)}let X0=Z.enabledFeatures;if(X0&&X0.includes("depth-sensing")){let W0=E.getDepthInformation(M0[0]);if(W0&&W0.isValid&&W0.texture)F.init(J,W0,Z.renderState)}}for(let M0=0;M0<B.length;M0++){let V0=M[M0],X0=B[M0];if(V0!==null&&X0!==void 0)X0.update(V0,Y0,q||U)}if(q0)q0(i,Y0);if(Y0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Y0});D=null}let A0=new GU;A0.setAnimationLoop(R0),this.setAnimationLoop=function(i){q0=i},this.dispose=function(){}}}var F6=new W9,oq=new F8;function aq(J,Q){function $(H,R){if(H.matrixAutoUpdate===!0)H.updateMatrix();R.value.copy(H.matrix)}function Z(H,R){if(R.color.getRGB(H.fogColor.value,I$(J)),R.isFog)H.fogNear.value=R.near,H.fogFar.value=R.far;else if(R.isFogExp2)H.fogDensity.value=R.density}function K(H,R,B,M,L){if(R.isMeshBasicMaterial)U(H,R);else if(R.isMeshLambertMaterial)U(H,R);else if(R.isMeshToonMaterial)U(H,R),W(H,R);else if(R.isMeshPhongMaterial)U(H,R),E(H,R);else if(R.isMeshStandardMaterial){if(U(H,R),O(H,R),R.isMeshPhysicalMaterial)D(H,R,L)}else if(R.isMeshMatcapMaterial)U(H,R),F(H,R);else if(R.isMeshDepthMaterial)U(H,R);else if(R.isMeshDistanceMaterial)U(H,R),V(H,R);else if(R.isMeshNormalMaterial)U(H,R);else if(R.isLineBasicMaterial){if(Y(H,R),R.isLineDashedMaterial)X(H,R)}else if(R.isPointsMaterial)q(H,R,B,M);else if(R.isSpriteMaterial)N(H,R);else if(R.isShadowMaterial)H.color.value.copy(R.color),H.opacity.value=R.opacity;else if(R.isShaderMaterial)R.uniformsNeedUpdate=!1}function U(H,R){if(H.opacity.value=R.opacity,R.color)H.diffuse.value.copy(R.color);if(R.emissive)H.emissive.value.copy(R.emissive).multiplyScalar(R.emissiveIntensity);if(R.map)H.map.value=R.map,$(R.map,H.mapTransform);if(R.alphaMap)H.alphaMap.value=R.alphaMap,$(R.alphaMap,H.alphaMapTransform);if(R.bumpMap){if(H.bumpMap.value=R.bumpMap,$(R.bumpMap,H.bumpMapTransform),H.bumpScale.value=R.bumpScale,R.side===g8)H.bumpScale.value*=-1}if(R.normalMap){if(H.normalMap.value=R.normalMap,$(R.normalMap,H.normalMapTransform),H.normalScale.value.copy(R.normalScale),R.side===g8)H.normalScale.value.negate()}if(R.displacementMap)H.displacementMap.value=R.displacementMap,$(R.displacementMap,H.displacementMapTransform),H.displacementScale.value=R.displacementScale,H.displacementBias.value=R.displacementBias;if(R.emissiveMap)H.emissiveMap.value=R.emissiveMap,$(R.emissiveMap,H.emissiveMapTransform);if(R.specularMap)H.specularMap.value=R.specularMap,$(R.specularMap,H.specularMapTransform);if(R.alphaTest>0)H.alphaTest.value=R.alphaTest;let B=Q.get(R),M=B.envMap,L=B.envMapRotation;if(M){if(H.envMap.value=M,F6.copy(L),F6.x*=-1,F6.y*=-1,F6.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1)F6.y*=-1,F6.z*=-1;H.envMapRotation.value.setFromMatrix4(oq.makeRotationFromEuler(F6)),H.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,H.reflectivity.value=R.reflectivity,H.ior.value=R.ior,H.refractionRatio.value=R.refractionRatio}if(R.lightMap)H.lightMap.value=R.lightMap,H.lightMapIntensity.value=R.lightMapIntensity,$(R.lightMap,H.lightMapTransform);if(R.aoMap)H.aoMap.value=R.aoMap,H.aoMapIntensity.value=R.aoMapIntensity,$(R.aoMap,H.aoMapTransform)}function Y(H,R){if(H.diffuse.value.copy(R.color),H.opacity.value=R.opacity,R.map)H.map.value=R.map,$(R.map,H.mapTransform)}function X(H,R){H.dashSize.value=R.dashSize,H.totalSize.value=R.dashSize+R.gapSize,H.scale.value=R.scale}function q(H,R,B,M){if(H.diffuse.value.copy(R.color),H.opacity.value=R.opacity,H.size.value=R.size*B,H.scale.value=M*0.5,R.map)H.map.value=R.map,$(R.map,H.uvTransform);if(R.alphaMap)H.alphaMap.value=R.alphaMap,$(R.alphaMap,H.alphaMapTransform);if(R.alphaTest>0)H.alphaTest.value=R.alphaTest}function N(H,R){if(H.diffuse.value.copy(R.color),H.opacity.value=R.opacity,H.rotation.value=R.rotation,R.map)H.map.value=R.map,$(R.map,H.mapTransform);if(R.alphaMap)H.alphaMap.value=R.alphaMap,$(R.alphaMap,H.alphaMapTransform);if(R.alphaTest>0)H.alphaTest.value=R.alphaTest}function E(H,R){H.specular.value.copy(R.specular),H.shininess.value=Math.max(R.shininess,0.0001)}function W(H,R){if(R.gradientMap)H.gradientMap.value=R.gradientMap}function O(H,R){if(H.metalness.value=R.metalness,R.metalnessMap)H.metalnessMap.value=R.metalnessMap,$(R.metalnessMap,H.metalnessMapTransform);if(H.roughness.value=R.roughness,R.roughnessMap)H.roughnessMap.value=R.roughnessMap,$(R.roughnessMap,H.roughnessMapTransform);if(R.envMap)H.envMapIntensity.value=R.envMapIntensity}function D(H,R,B){if(H.ior.value=R.ior,R.sheen>0){if(H.sheenColor.value.copy(R.sheenColor).multiplyScalar(R.sheen),H.sheenRoughness.value=R.sheenRoughness,R.sheenColorMap)H.sheenColorMap.value=R.sheenColorMap,$(R.sheenColorMap,H.sheenColorMapTransform);if(R.sheenRoughnessMap)H.sheenRoughnessMap.value=R.sheenRoughnessMap,$(R.sheenRoughnessMap,H.sheenRoughnessMapTransform)}if(R.clearcoat>0){if(H.clearcoat.value=R.clearcoat,H.clearcoatRoughness.value=R.clearcoatRoughness,R.clearcoatMap)H.clearcoatMap.value=R.clearcoatMap,$(R.clearcoatMap,H.clearcoatMapTransform);if(R.clearcoatRoughnessMap)H.clearcoatRoughnessMap.value=R.clearcoatRoughnessMap,$(R.clearcoatRoughnessMap,H.clearcoatRoughnessMapTransform);if(R.clearcoatNormalMap){if(H.clearcoatNormalMap.value=R.clearcoatNormalMap,$(R.clearcoatNormalMap,H.clearcoatNormalMapTransform),H.clearcoatNormalScale.value.copy(R.clearcoatNormalScale),R.side===g8)H.clearcoatNormalScale.value.negate()}}if(R.dispersion>0)H.dispersion.value=R.dispersion;if(R.iridescence>0){if(H.iridescence.value=R.iridescence,H.iridescenceIOR.value=R.iridescenceIOR,H.iridescenceThicknessMinimum.value=R.iridescenceThicknessRange[0],H.iridescenceThicknessMaximum.value=R.iridescenceThicknessRange[1],R.iridescenceMap)H.iridescenceMap.value=R.iridescenceMap,$(R.iridescenceMap,H.iridescenceMapTransform);if(R.iridescenceThicknessMap)H.iridescenceThicknessMap.value=R.iridescenceThicknessMap,$(R.iridescenceThicknessMap,H.iridescenceThicknessMapTransform)}if(R.transmission>0){if(H.transmission.value=R.transmission,H.transmissionSamplerMap.value=B.texture,H.transmissionSamplerSize.value.set(B.width,B.height),R.transmissionMap)H.transmissionMap.value=R.transmissionMap,$(R.transmissionMap,H.transmissionMapTransform);if(H.thickness.value=R.thickness,R.thicknessMap)H.thicknessMap.value=R.thicknessMap,$(R.thicknessMap,H.thicknessMapTransform);H.attenuationDistance.value=R.attenuationDistance,H.attenuationColor.value.copy(R.attenuationColor)}if(R.anisotropy>0){if(H.anisotropyVector.value.set(R.anisotropy*Math.cos(R.anisotropyRotation),R.anisotropy*Math.sin(R.anisotropyRotation)),R.anisotropyMap)H.anisotropyMap.value=R.anisotropyMap,$(R.anisotropyMap,H.anisotropyMapTransform)}if(H.specularIntensity.value=R.specularIntensity,H.specularColor.value.copy(R.specularColor),R.specularColorMap)H.specularColorMap.value=R.specularColorMap,$(R.specularColorMap,H.specularColorMapTransform);if(R.specularIntensityMap)H.specularIntensityMap.value=R.specularIntensityMap,$(R.specularIntensityMap,H.specularIntensityMapTransform)}function F(H,R){if(R.matcap)H.matcap.value=R.matcap}function V(H,R){let B=Q.get(R).light;H.referencePosition.value.setFromMatrixPosition(B.matrixWorld),H.nearDistance.value=B.shadow.camera.near,H.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function rq(J,Q,$,Z){let K={},U={},Y=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function q(B,M){let L=M.program;Z.uniformBlockBinding(B,L)}function N(B,M){let L=K[B.id];if(L===void 0)F(B),L=E(B),K[B.id]=L,B.addEventListener("dispose",H);let j=M.program;Z.updateUBOMapping(B,j);let I=Q.render.frame;if(U[B.id]!==I)O(B),U[B.id]=I}function E(B){let M=W();B.__bindingPointIndex=M;let L=J.createBuffer(),j=B.__size,I=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,L),J.bufferData(J.UNIFORM_BUFFER,j,I),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,M,L),L}function W(){for(let B=0;B<X;B++)if(Y.indexOf(B)===-1)return Y.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function O(B){let M=K[B.id],L=B.uniforms,j=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,M);for(let I=0,C=L.length;I<C;I++){let y=Array.isArray(L[I])?L[I]:[L[I]];for(let k=0,G=y.length;k<G;k++){let T=y[k];if(D(T,I,k,j)===!0){let x=T.__offset,b=Array.isArray(T.value)?T.value:[T.value],p=0;for(let u=0;u<b.length;u++){let m=b[u],e=V(m);if(typeof m==="number"||typeof m==="boolean")T.__data[0]=m,J.bufferSubData(J.UNIFORM_BUFFER,x+p,T.__data);else if(m.isMatrix3)T.__data[0]=m.elements[0],T.__data[1]=m.elements[1],T.__data[2]=m.elements[2],T.__data[3]=0,T.__data[4]=m.elements[3],T.__data[5]=m.elements[4],T.__data[6]=m.elements[5],T.__data[7]=0,T.__data[8]=m.elements[6],T.__data[9]=m.elements[7],T.__data[10]=m.elements[8],T.__data[11]=0;else m.toArray(T.__data,p),p+=e.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,x,T.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function D(B,M,L,j){let I=B.value,C=M+"_"+L;if(j[C]===void 0){if(typeof I==="number"||typeof I==="boolean")j[C]=I;else j[C]=I.clone();return!0}else{let y=j[C];if(typeof I==="number"||typeof I==="boolean"){if(y!==I)return j[C]=I,!0}else if(y.equals(I)===!1)return y.copy(I),!0}return!1}function F(B){let M=B.uniforms,L=0,j=16;for(let C=0,y=M.length;C<y;C++){let k=Array.isArray(M[C])?M[C]:[M[C]];for(let G=0,T=k.length;G<T;G++){let x=k[G],b=Array.isArray(x.value)?x.value:[x.value];for(let p=0,u=b.length;p<u;p++){let m=b[p],e=V(m),n=L%j,Q0=n%e.boundary,q0=n+Q0;if(L+=Q0,q0!==0&&j-q0<e.storage)L+=j-q0;x.__data=new Float32Array(e.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=L,L+=e.storage}}}let I=L%j;if(I>0)L+=j-I;return B.__size=L,B.__cache={},this}function V(B){let M={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")M.boundary=4,M.storage=4;else if(B.isVector2)M.boundary=8,M.storage=8;else if(B.isVector3||B.isColor)M.boundary=16,M.storage=12;else if(B.isVector4)M.boundary=16,M.storage=16;else if(B.isMatrix3)M.boundary=48,M.storage=48;else if(B.isMatrix4)M.boundary=64,M.storage=64;else if(B.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B);return M}function H(B){let M=B.target;M.removeEventListener("dispose",H);let L=Y.indexOf(M.__bindingPointIndex);Y.splice(L,1),J.deleteBuffer(K[M.id]),delete K[M.id],delete U[M.id]}function R(){for(let B in K)J.deleteBuffer(K[B]);Y=[],K={},U={}}return{bind:q,update:N,dispose:R}}class JZ{constructor(J={}){let{canvas:Q=xK(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:U=!1,antialias:Y=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:q=!1,powerPreference:N="default",failIfMajorPerformanceCaveat:E=!1,reverseDepthBuffer:W=!1}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=U;let D=new Uint32Array(4),F=new Int32Array(4),V=null,H=null,R=[],B=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=c6,this.toneMapping=L9,this.toneMappingExposure=1;let M=this,L=!1,j=0,I=0,C=null,y=-1,k=null,G=new E8,T=new E8,x=null,b=new Q8(0),p=0,u=Q.width,m=Q.height,e=1,n=null,Q0=null,q0=new E8(0,0,u,m),R0=new E8(0,0,u,m),A0=!1,i=new j7,Y0=!1,M0=!1;this.transmissionResolutionScale=1;let V0=new F8,X0=new F8,W0=new w,v0=new E8,y0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},r=!1;function N0(){return C===null?e:1}let P=$;function k0(_,v){return Q.getContext(_,v)}try{let _={alpha:!0,depth:Z,stencil:K,antialias:Y,premultipliedAlpha:X,preserveDrawingBuffer:q,powerPreference:N,failIfMajorPerformanceCaveat:E};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${vZ}`);if(Q.addEventListener("webglcontextlost",t,!1),Q.addEventListener("webglcontextrestored",Z0,!1),Q.addEventListener("webglcontextcreationerror",L0,!1),P===null){if(P=k0("webgl2",_),P===null)if(k0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let $0,c,d,z0,U0,H0,S,z,g,J0,K0,a,b0,G0,B0,d0,F0,P0,n0,f0,j0,l0,o0,O8;function f(){if($0=new H5(P),$0.init(),l0=new cq(P,$0),c=new N5(P,$0,J,l0),d=new uq(P,$0),c.reverseDepthBuffer&&W)d.buffers.depth.setReversed(!0);z0=new V5(P),U0=new Tq,H0=new lq(P,$0,d,U0,c,l0,z0),S=new E5(M),z=new D5(M),g=new BX(P),o0=new Y5(P,g),J0=new F5(P,g,z0,o0),K0=new G5(P,J0,g,z0),n0=new M5(P,c,H0),d0=new q5(U0),a=new Aq(M,S,z,$0,c,o0,d0),b0=new aq(M,U0),G0=new jq,B0=new hq($0),P0=new U5(M,S,z,d,K0,O,X),F0=new mq(M,K0,c),O8=new rq(P,z0,c,d),f0=new X5(P,$0,z0),j0=new R5(P,$0,z0),z0.programs=a.programs,M.capabilities=c,M.extensions=$0,M.properties=U0,M.renderLists=G0,M.shadowMap=F0,M.state=d,M.info=z0}f();let O0=new TU(M,P);this.xr=O0,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let _=$0.get("WEBGL_lose_context");if(_)_.loseContext()},this.forceContextRestore=function(){let _=$0.get("WEBGL_lose_context");if(_)_.restoreContext()},this.getPixelRatio=function(){return e},this.setPixelRatio=function(_){if(_===void 0)return;e=_,this.setSize(u,m,!1)},this.getSize=function(_){return _.set(u,m)},this.setSize=function(_,v,l=!0){if(O0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(u=_,m=v,Q.width=Math.floor(_*e),Q.height=Math.floor(v*e),l===!0)Q.style.width=_+"px",Q.style.height=v+"px";this.setViewport(0,0,_,v)},this.getDrawingBufferSize=function(_){return _.set(u*e,m*e).floor()},this.setDrawingBufferSize=function(_,v,l){u=_,m=v,e=l,Q.width=Math.floor(_*l),Q.height=Math.floor(v*l),this.setViewport(0,0,_,v)},this.getCurrentViewport=function(_){return _.copy(G)},this.getViewport=function(_){return _.copy(q0)},this.setViewport=function(_,v,l,o){if(_.isVector4)q0.set(_.x,_.y,_.z,_.w);else q0.set(_,v,l,o);d.viewport(G.copy(q0).multiplyScalar(e).round())},this.getScissor=function(_){return _.copy(R0)},this.setScissor=function(_,v,l,o){if(_.isVector4)R0.set(_.x,_.y,_.z,_.w);else R0.set(_,v,l,o);d.scissor(T.copy(R0).multiplyScalar(e).round())},this.getScissorTest=function(){return A0},this.setScissorTest=function(_){d.setScissorTest(A0=_)},this.setOpaqueSort=function(_){n=_},this.setTransparentSort=function(_){Q0=_},this.getClearColor=function(_){return _.copy(P0.getClearColor())},this.setClearColor=function(){P0.setClearColor.apply(P0,arguments)},this.getClearAlpha=function(){return P0.getClearAlpha()},this.setClearAlpha=function(){P0.setClearAlpha.apply(P0,arguments)},this.clear=function(_=!0,v=!0,l=!0){let o=0;if(_){let h=!1;if(C!==null){let E0=C.texture.format;h=E0===mQ||E0===pQ||E0===gQ}if(h){let E0=C.texture.type,_0=E0===p9||E0===u6||E0===L7||E0===l6||E0===bQ||E0===hQ,T0=P0.getClearColor(),w0=P0.getClearAlpha(),p0=T0.r,u0=T0.g,h0=T0.b;if(_0)D[0]=p0,D[1]=u0,D[2]=h0,D[3]=w0,P.clearBufferuiv(P.COLOR,0,D);else F[0]=p0,F[1]=u0,F[2]=h0,F[3]=w0,P.clearBufferiv(P.COLOR,0,F)}else o|=P.COLOR_BUFFER_BIT}if(v)o|=P.DEPTH_BUFFER_BIT;if(l)o|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);P.clear(o)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",t,!1),Q.removeEventListener("webglcontextrestored",Z0,!1),Q.removeEventListener("webglcontextcreationerror",L0,!1),P0.dispose(),G0.dispose(),B0.dispose(),U0.dispose(),S.dispose(),z.dispose(),K0.dispose(),o0.dispose(),O8.dispose(),a.dispose(),O0.dispose(),O0.removeEventListener("sessionstart",p8),O0.removeEventListener("sessionend",s8),U9.stop()};function t(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Z0(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let _=z0.autoReset,v=F0.enabled,l=F0.autoUpdate,o=F0.needsUpdate,h=F0.type;f(),z0.autoReset=_,F0.enabled=v,F0.autoUpdate=l,F0.needsUpdate=o,F0.type=h}function L0(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function C0(_){let v=_.target;v.removeEventListener("dispose",C0),c0(v)}function c0(_){H8(_),U0.remove(_)}function H8(_){let v=U0.get(_).programs;if(v!==void 0){if(v.forEach(function(l){a.releaseProgram(l)}),_.isShaderMaterial)a.releaseShaderCache(_)}}this.renderBufferDirect=function(_,v,l,o,h,E0){if(v===null)v=y0;let _0=h.isMesh&&h.matrixWorld.determinant()<0,T0=Z7(_,v,l,o,h);d.setMaterial(o,_0);let w0=l.index,p0=1;if(o.wireframe===!0){if(w0=J0.getWireframeAttribute(l),w0===void 0)return;p0=2}let u0=l.drawRange,h0=l.attributes.position,$8=u0.start*p0,U8=(u0.start+u0.count)*p0;if(E0!==null)$8=Math.max($8,E0.start*p0),U8=Math.min(U8,(E0.start+E0.count)*p0);if(w0!==null)$8=Math.max($8,0),U8=Math.min(U8,w0.count);else if(h0!==void 0&&h0!==null)$8=Math.max($8,0),U8=Math.min(U8,h0.count);let G8=U8-$8;if(G8<0||G8===1/0)return;o0.setup(h,o,T0,l,w0);let V8,Z8=f0;if(w0!==null)V8=g.get(w0),Z8=j0,Z8.setIndex(V8);if(h.isMesh)if(o.wireframe===!0)d.setLineWidth(o.wireframeLinewidth*N0()),Z8.setMode(P.LINES);else Z8.setMode(P.TRIANGLES);else if(h.isLine){let g0=o.linewidth;if(g0===void 0)g0=1;if(d.setLineWidth(g0*N0()),h.isLineSegments)Z8.setMode(P.LINES);else if(h.isLineLoop)Z8.setMode(P.LINE_LOOP);else Z8.setMode(P.LINE_STRIP)}else if(h.isPoints)Z8.setMode(P.POINTS);else if(h.isSprite)Z8.setMode(P.TRIANGLES);if(h.isBatchedMesh)if(h._multiDrawInstances!==null)Z8.renderMultiDrawInstances(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount,h._multiDrawInstances);else if(!$0.get("WEBGL_multi_draw")){let{_multiDrawStarts:g0,_multiDrawCounts:z8,_multiDrawCount:J8}=h,Y9=w0?g.get(w0).bytesPerElement:1,_6=U0.get(o).currentProgram.getUniforms();for(let i8=0;i8<J8;i8++)_6.setValue(P,"_gl_DrawID",i8),Z8.render(g0[i8]/Y9,z8[i8])}else Z8.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)Z8.renderInstances($8,G8,h.count);else if(l.isInstancedBufferGeometry){let g0=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,z8=Math.min(l.instanceCount,g0);Z8.renderInstances($8,G8,z8)}else Z8.render($8,G8)};function N8(_,v,l){if(_.transparent===!0&&_.side===S8&&_.forceSinglePass===!1)_.side=g8,_.needsUpdate=!0,m8(_,v,l),_.side=h6,_.needsUpdate=!0,m8(_,v,l),_.side=S8;else m8(_,v,l)}this.compile=function(_,v,l=null){if(l===null)l=_;if(H=B0.get(l),H.init(v),B.push(H),l.traverseVisible(function(h){if(h.isLight&&h.layers.test(v.layers)){if(H.pushLight(h),h.castShadow)H.pushShadow(h)}}),_!==l)_.traverseVisible(function(h){if(h.isLight&&h.layers.test(v.layers)){if(H.pushLight(h),h.castShadow)H.pushShadow(h)}});H.setupLights();let o=new Set;return _.traverse(function(h){if(!(h.isMesh||h.isPoints||h.isLine||h.isSprite))return;let E0=h.material;if(E0)if(Array.isArray(E0))for(let _0=0;_0<E0.length;_0++){let T0=E0[_0];N8(T0,l,h),o.add(T0)}else N8(E0,l,h),o.add(E0)}),B.pop(),H=null,o},this.compileAsync=function(_,v,l=null){let o=this.compile(_,v,l);return new Promise((h)=>{function E0(){if(o.forEach(function(_0){if(U0.get(_0).currentProgram.isReady())o.delete(_0)}),o.size===0){h(_);return}setTimeout(E0,10)}if($0.get("KHR_parallel_shader_compile")!==null)E0();else setTimeout(E0,10)})};let t0=null;function c8(_){if(t0)t0(_)}function p8(){U9.stop()}function s8(){U9.start()}let U9=new GU;if(U9.setAnimationLoop(c8),typeof self!=="undefined")U9.setContext(self);this.setAnimationLoop=function(_){t0=_,O0.setAnimationLoop(_),_===null?U9.stop():U9.start()},O0.addEventListener("sessionstart",p8),O0.addEventListener("sessionend",s8),this.render=function(_,v){if(v!==void 0&&v.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(_.matrixWorldAutoUpdate===!0)_.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(O0.enabled===!0&&O0.isPresenting===!0){if(O0.cameraAutoUpdate===!0)O0.updateCamera(v);v=O0.getCamera()}if(_.isScene===!0)_.onBeforeRender(M,_,v,C);if(H=B0.get(_,B.length),H.init(v),B.push(H),X0.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),i.setFromProjectionMatrix(X0),M0=this.localClippingEnabled,Y0=d0.init(this.clippingPlanes,M0),V=G0.get(_,R.length),V.init(),R.push(V),O0.enabled===!0&&O0.isPresenting===!0){let E0=M.xr.getDepthSensingMesh();if(E0!==null)n9(E0,v,-1/0,M.sortObjects)}if(n9(_,v,0,M.sortObjects),V.finish(),M.sortObjects===!0)V.sort(n,Q0);if(r=O0.enabled===!1||O0.isPresenting===!1||O0.hasDepthSensing()===!1,r)P0.addToRenderList(V,_);if(this.info.render.frame++,Y0===!0)d0.beginShadows();let l=H.state.shadowsArray;if(F0.render(l,_,v),Y0===!0)d0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:o,transmissive:h}=V;if(H.setupLights(),v.isArrayCamera){let E0=v.cameras;if(h.length>0)for(let _0=0,T0=E0.length;_0<T0;_0++){let w0=E0[_0];$7(o,h,_,w0)}if(r)P0.render(_);for(let _0=0,T0=E0.length;_0<T0;_0++){let w0=E0[_0];G6(V,_,w0,w0.viewport)}}else{if(h.length>0)$7(o,h,_,v);if(r)P0.render(_);G6(V,_,v)}if(C!==null&&I===0)H0.updateMultisampleRenderTarget(C),H0.updateRenderTargetMipmap(C);if(_.isScene===!0)_.onAfterRender(M,_,v);if(o0.resetDefaultState(),y=-1,k=null,B.pop(),B.length>0){if(H=B[B.length-1],Y0===!0)d0.setGlobalState(M.clippingPlanes,H.state.camera)}else H=null;if(R.pop(),R.length>0)V=R[R.length-1];else V=null};function n9(_,v,l,o){if(_.visible===!1)return;if(_.layers.test(v.layers)){if(_.isGroup)l=_.renderOrder;else if(_.isLOD){if(_.autoUpdate===!0)_.update(v)}else if(_.isLight){if(H.pushLight(_),_.castShadow)H.pushShadow(_)}else if(_.isSprite){if(!_.frustumCulled||i.intersectsSprite(_)){if(o)v0.setFromMatrixPosition(_.matrixWorld).applyMatrix4(X0);let _0=K0.update(_),T0=_.material;if(T0.visible)V.push(_,_0,T0,l,v0.z,null)}}else if(_.isMesh||_.isLine||_.isPoints){if(!_.frustumCulled||i.intersectsObject(_)){let _0=K0.update(_),T0=_.material;if(o){if(_.boundingSphere!==void 0){if(_.boundingSphere===null)_.computeBoundingSphere();v0.copy(_.boundingSphere.center)}else{if(_0.boundingSphere===null)_0.computeBoundingSphere();v0.copy(_0.boundingSphere.center)}v0.applyMatrix4(_.matrixWorld).applyMatrix4(X0)}if(Array.isArray(T0)){let w0=_0.groups;for(let p0=0,u0=w0.length;p0<u0;p0++){let h0=w0[p0],$8=T0[h0.materialIndex];if($8&&$8.visible)V.push(_,_0,$8,l,v0.z,h0)}}else if(T0.visible)V.push(_,_0,T0,l,v0.z,null)}}}let E0=_.children;for(let _0=0,T0=E0.length;_0<T0;_0++)n9(E0[_0],v,l,o)}function G6(_,v,l,o){let{opaque:h,transmissive:E0,transparent:_0}=_;if(H.setupLightsView(l),Y0===!0)d0.setGlobalState(M.clippingPlanes,l);if(o)d.viewport(G.copy(o));if(h.length>0)i9(h,v,l);if(E0.length>0)i9(E0,v,l);if(_0.length>0)i9(_0,v,l);d.buffers.depth.setTest(!0),d.buffers.depth.setMask(!0),d.buffers.color.setMask(!0),d.setPolygonOffset(!1)}function $7(_,v,l,o){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(H.state.transmissionRenderTarget[o.id]===void 0)H.state.transmissionRenderTarget[o.id]=new P9(1,1,{generateMipmaps:!0,type:$0.has("EXT_color_buffer_half_float")||$0.has("EXT_color_buffer_float")?C7:p9,minFilter:d6,samples:4,stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Y8.workingColorSpace});let E0=H.state.transmissionRenderTarget[o.id],_0=o.viewport||G;E0.setSize(_0.z*M.transmissionResolutionScale,_0.w*M.transmissionResolutionScale);let T0=M.getRenderTarget();if(M.setRenderTarget(E0),M.getClearColor(b),p=M.getClearAlpha(),p<1)M.setClearColor(16777215,0.5);if(M.clear(),r)P0.render(l);let w0=M.toneMapping;M.toneMapping=L9;let p0=o.viewport;if(o.viewport!==void 0)o.viewport=void 0;if(H.setupLightsView(o),Y0===!0)d0.setGlobalState(M.clippingPlanes,o);if(i9(_,l,o),H0.updateMultisampleRenderTarget(E0),H0.updateRenderTargetMipmap(E0),$0.has("WEBGL_multisampled_render_to_texture")===!1){let u0=!1;for(let h0=0,$8=v.length;h0<$8;h0++){let U8=v[h0],G8=U8.object,V8=U8.geometry,Z8=U8.material,g0=U8.group;if(Z8.side===S8&&G8.layers.test(o.layers)){let z8=Z8.side;Z8.side=g8,Z8.needsUpdate=!0,k6(G8,l,o,V8,Z8,g0),Z8.side=z8,Z8.needsUpdate=!0,u0=!0}}if(u0===!0)H0.updateMultisampleRenderTarget(E0),H0.updateRenderTargetMipmap(E0)}if(M.setRenderTarget(T0),M.setClearColor(b,p),p0!==void 0)o.viewport=p0;M.toneMapping=w0}function i9(_,v,l){let o=v.isScene===!0?v.overrideMaterial:null;for(let h=0,E0=_.length;h<E0;h++){let _0=_[h],T0=_0.object,w0=_0.geometry,p0=o===null?_0.material:o,u0=_0.group;if(T0.layers.test(l.layers))k6(T0,v,l,w0,p0,u0)}}function k6(_,v,l,o,h,E0){if(_.onBeforeRender(M,v,l,o,h,E0),_.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),h.onBeforeRender(M,v,l,o,_,E0),h.transparent===!0&&h.side===S8&&h.forceSinglePass===!1)h.side=g8,h.needsUpdate=!0,M.renderBufferDirect(l,v,o,h,_,E0),h.side=h6,h.needsUpdate=!0,M.renderBufferDirect(l,v,o,h,_,E0),h.side=S8;else M.renderBufferDirect(l,v,o,h,_,E0);_.onAfterRender(M,v,l,o,h,E0)}function m8(_,v,l){if(v.isScene!==!0)v=y0;let o=U0.get(_),h=H.state.lights,E0=H.state.shadowsArray,_0=h.state.version,T0=a.getParameters(_,h.state,E0,v,l),w0=a.getProgramCacheKey(T0),p0=o.programs;if(o.environment=_.isMeshStandardMaterial?v.environment:null,o.fog=v.fog,o.envMap=(_.isMeshStandardMaterial?z:S).get(_.envMap||o.environment),o.envMapRotation=o.environment!==null&&_.envMap===null?v.environmentRotation:_.envMapRotation,p0===void 0)_.addEventListener("dispose",C0),p0=new Map,o.programs=p0;let u0=p0.get(w0);if(u0!==void 0){if(o.currentProgram===u0&&o.lightsStateVersion===_0)return z6(_,T0),u0}else T0.uniforms=a.getUniforms(_),_.onBeforeCompile(T0,M),u0=a.acquireProgram(T0,w0),p0.set(w0,u0),o.uniforms=T0.uniforms;let h0=o.uniforms;if(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)h0.clippingPlanes=d0.uniform;if(z6(_,T0),o.needsLights=U7(_),o.lightsStateVersion=_0,o.needsLights)h0.ambientLightColor.value=h.state.ambient,h0.lightProbe.value=h.state.probe,h0.directionalLights.value=h.state.directional,h0.directionalLightShadows.value=h.state.directionalShadow,h0.spotLights.value=h.state.spot,h0.spotLightShadows.value=h.state.spotShadow,h0.rectAreaLights.value=h.state.rectArea,h0.ltc_1.value=h.state.rectAreaLTC1,h0.ltc_2.value=h.state.rectAreaLTC2,h0.pointLights.value=h.state.point,h0.pointLightShadows.value=h.state.pointShadow,h0.hemisphereLights.value=h.state.hemi,h0.directionalShadowMap.value=h.state.directionalShadowMap,h0.directionalShadowMatrix.value=h.state.directionalShadowMatrix,h0.spotShadowMap.value=h.state.spotShadowMap,h0.spotLightMatrix.value=h.state.spotLightMatrix,h0.spotLightMap.value=h.state.spotLightMap,h0.pointShadowMap.value=h.state.pointShadowMap,h0.pointShadowMatrix.value=h.state.pointShadowMatrix;return o.currentProgram=u0,o.uniformsList=null,u0}function n8(_){if(_.uniformsList===null){let v=_.currentProgram.getUniforms();_.uniformsList=h7.seqWithValue(v.seq,_.uniforms)}return _.uniformsList}function z6(_,v){let l=U0.get(_);l.outputColorSpace=v.outputColorSpace,l.batching=v.batching,l.batchingColor=v.batchingColor,l.instancing=v.instancing,l.instancingColor=v.instancingColor,l.instancingMorph=v.instancingMorph,l.skinning=v.skinning,l.morphTargets=v.morphTargets,l.morphNormals=v.morphNormals,l.morphColors=v.morphColors,l.morphTargetsCount=v.morphTargetsCount,l.numClippingPlanes=v.numClippingPlanes,l.numIntersection=v.numClipIntersection,l.vertexAlphas=v.vertexAlphas,l.vertexTangents=v.vertexTangents,l.toneMapping=v.toneMapping}function Z7(_,v,l,o,h){if(v.isScene!==!0)v=y0;H0.resetTextureUnits();let E0=v.fog,_0=o.isMeshStandardMaterial?v.environment:null,T0=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:w7,w0=(o.isMeshStandardMaterial?z:S).get(o.envMap||_0),p0=o.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,u0=!!l.attributes.tangent&&(!!o.normalMap||o.anisotropy>0),h0=!!l.morphAttributes.position,$8=!!l.morphAttributes.normal,U8=!!l.morphAttributes.color,G8=L9;if(o.toneMapped){if(C===null||C.isXRRenderTarget===!0)G8=M.toneMapping}let V8=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,Z8=V8!==void 0?V8.length:0,g0=U0.get(o),z8=H.state.lights;if(Y0===!0){if(M0===!0||_!==k){let b8=_===k&&o.id===y;d0.setState(o,_,b8)}}let J8=!1;if(o.version===g0.__version){if(g0.needsLights&&g0.lightsStateVersion!==z8.state.version)J8=!0;else if(g0.outputColorSpace!==T0)J8=!0;else if(h.isBatchedMesh&&g0.batching===!1)J8=!0;else if(!h.isBatchedMesh&&g0.batching===!0)J8=!0;else if(h.isBatchedMesh&&g0.batchingColor===!0&&h.colorTexture===null)J8=!0;else if(h.isBatchedMesh&&g0.batchingColor===!1&&h.colorTexture!==null)J8=!0;else if(h.isInstancedMesh&&g0.instancing===!1)J8=!0;else if(!h.isInstancedMesh&&g0.instancing===!0)J8=!0;else if(h.isSkinnedMesh&&g0.skinning===!1)J8=!0;else if(!h.isSkinnedMesh&&g0.skinning===!0)J8=!0;else if(h.isInstancedMesh&&g0.instancingColor===!0&&h.instanceColor===null)J8=!0;else if(h.isInstancedMesh&&g0.instancingColor===!1&&h.instanceColor!==null)J8=!0;else if(h.isInstancedMesh&&g0.instancingMorph===!0&&h.morphTexture===null)J8=!0;else if(h.isInstancedMesh&&g0.instancingMorph===!1&&h.morphTexture!==null)J8=!0;else if(g0.envMap!==w0)J8=!0;else if(o.fog===!0&&g0.fog!==E0)J8=!0;else if(g0.numClippingPlanes!==void 0&&(g0.numClippingPlanes!==d0.numPlanes||g0.numIntersection!==d0.numIntersection))J8=!0;else if(g0.vertexAlphas!==p0)J8=!0;else if(g0.vertexTangents!==u0)J8=!0;else if(g0.morphTargets!==h0)J8=!0;else if(g0.morphNormals!==$8)J8=!0;else if(g0.morphColors!==U8)J8=!0;else if(g0.toneMapping!==G8)J8=!0;else if(g0.morphTargetsCount!==Z8)J8=!0}else J8=!0,g0.__version=o.version;let Y9=g0.currentProgram;if(J8===!0)Y9=m8(o,v,h);let _6=!1,i8=!1,Y7=!1,M8=Y9.getUniforms(),e8=g0.uniforms;if(d.useProgram(Y9.program))_6=!0,i8=!0,Y7=!0;if(o.id!==y)y=o.id,i8=!0;if(_6||k!==_){if(d.buffers.depth.getReversed())V0.copy(_.projectionMatrix),hK(V0),gK(V0),M8.setValue(P,"projectionMatrix",V0);else M8.setValue(P,"projectionMatrix",_.projectionMatrix);M8.setValue(P,"viewMatrix",_.matrixWorldInverse);let d8=M8.map.cameraPosition;if(d8!==void 0)d8.setValue(P,W0.setFromMatrixPosition(_.matrixWorld));if(c.logarithmicDepthBuffer)M8.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2));if(o.isMeshPhongMaterial||o.isMeshToonMaterial||o.isMeshLambertMaterial||o.isMeshBasicMaterial||o.isMeshStandardMaterial||o.isShaderMaterial)M8.setValue(P,"isOrthographic",_.isOrthographicCamera===!0);if(k!==_)k=_,i8=!0,Y7=!0}if(h.isSkinnedMesh){M8.setOptional(P,h,"bindMatrix"),M8.setOptional(P,h,"bindMatrixInverse");let b8=h.skeleton;if(b8){if(b8.boneTexture===null)b8.computeBoneTexture();M8.setValue(P,"boneTexture",b8.boneTexture,H0)}}if(h.isBatchedMesh){if(M8.setOptional(P,h,"batchingTexture"),M8.setValue(P,"batchingTexture",h._matricesTexture,H0),M8.setOptional(P,h,"batchingIdTexture"),M8.setValue(P,"batchingIdTexture",h._indirectTexture,H0),M8.setOptional(P,h,"batchingColorTexture"),h._colorsTexture!==null)M8.setValue(P,"batchingColorTexture",h._colorsTexture,H0)}let J9=l.morphAttributes;if(J9.position!==void 0||J9.normal!==void 0||J9.color!==void 0)n0.update(h,l,Y9);if(i8||g0.receiveShadow!==h.receiveShadow)g0.receiveShadow=h.receiveShadow,M8.setValue(P,"receiveShadow",h.receiveShadow);if(o.isMeshGouraudMaterial&&o.envMap!==null)e8.envMap.value=w0,e8.flipEnvMap.value=w0.isCubeTexture&&w0.isRenderTargetTexture===!1?-1:1;if(o.isMeshStandardMaterial&&o.envMap===null&&v.environment!==null)e8.envMapIntensity.value=v.environmentIntensity;if(i8){if(M8.setValue(P,"toneMappingExposure",M.toneMappingExposure),g0.needsLights)K7(e8,Y7);if(E0&&o.fog===!0)b0.refreshFogUniforms(e8,E0);b0.refreshMaterialUniforms(e8,o,e,m,H.state.transmissionRenderTarget[_.id]),h7.upload(P,n8(g0),e8,H0)}if(o.isShaderMaterial&&o.uniformsNeedUpdate===!0)h7.upload(P,n8(g0),e8,H0),o.uniformsNeedUpdate=!1;if(o.isSpriteMaterial)M8.setValue(P,"center",h.center);if(M8.setValue(P,"modelViewMatrix",h.modelViewMatrix),M8.setValue(P,"normalMatrix",h.normalMatrix),M8.setValue(P,"modelMatrix",h.matrixWorld),o.isShaderMaterial||o.isRawShaderMaterial){let b8=o.uniformsGroups;for(let d8=0,ZQ=b8.length;d8<ZQ;d8++){let o9=b8[d8];O8.update(o9,Y9),O8.bind(o9,Y9)}}return Y9}function K7(_,v){_.ambientLightColor.needsUpdate=v,_.lightProbe.needsUpdate=v,_.directionalLights.needsUpdate=v,_.directionalLightShadows.needsUpdate=v,_.pointLights.needsUpdate=v,_.pointLightShadows.needsUpdate=v,_.spotLights.needsUpdate=v,_.spotLightShadows.needsUpdate=v,_.rectAreaLights.needsUpdate=v,_.hemisphereLights.needsUpdate=v}function U7(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(_,v,l){U0.get(_.texture).__webglTexture=v,U0.get(_.depthTexture).__webglTexture=l;let o=U0.get(_);if(o.__hasExternalTextures=!0,o.__autoAllocateDepthBuffer=l===void 0,!o.__autoAllocateDepthBuffer){if($0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),o.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(_,v){let l=U0.get(_);l.__webglFramebuffer=v,l.__useDefaultFramebuffer=v===void 0};let m7=P.createFramebuffer();this.setRenderTarget=function(_,v=0,l=0){C=_,j=v,I=l;let o=!0,h=null,E0=!1,_0=!1;if(_){let w0=U0.get(_);if(w0.__useDefaultFramebuffer!==void 0)d.bindFramebuffer(P.FRAMEBUFFER,null),o=!1;else if(w0.__webglFramebuffer===void 0)H0.setupRenderTarget(_);else if(w0.__hasExternalTextures)H0.rebindTextures(_,U0.get(_.texture).__webglTexture,U0.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let h0=_.depthTexture;if(w0.__boundDepthTexture!==h0){if(h0!==null&&U0.has(h0)&&(_.width!==h0.image.width||_.height!==h0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H0.setupDepthRenderbuffer(_)}}let p0=_.texture;if(p0.isData3DTexture||p0.isDataArrayTexture||p0.isCompressedArrayTexture)_0=!0;let u0=U0.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget){if(Array.isArray(u0[v]))h=u0[v][l];else h=u0[v];E0=!0}else if(_.samples>0&&H0.useMultisampledRTT(_)===!1)h=U0.get(_).__webglMultisampledFramebuffer;else if(Array.isArray(u0))h=u0[l];else h=u0;G.copy(_.viewport),T.copy(_.scissor),x=_.scissorTest}else G.copy(q0).multiplyScalar(e).floor(),T.copy(R0).multiplyScalar(e).floor(),x=A0;if(l!==0)h=m7;if(d.bindFramebuffer(P.FRAMEBUFFER,h)&&o)d.drawBuffers(_,h);if(d.viewport(G),d.scissor(T),d.setScissorTest(x),E0){let w0=U0.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+v,w0.__webglTexture,l)}else if(_0){let w0=U0.get(_.texture),p0=v;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,w0.__webglTexture,l,p0)}else if(_!==null&&l!==0){let w0=U0.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,w0.__webglTexture,l)}y=-1},this.readRenderTargetPixels=function(_,v,l,o,h,E0,_0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let T0=U0.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_0!==void 0)T0=T0[_0];if(T0){d.bindFramebuffer(P.FRAMEBUFFER,T0);try{let w0=_.texture,p0=w0.format,u0=w0.type;if(!c.textureFormatReadable(p0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!c.textureTypeReadable(u0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=_.width-o&&(l>=0&&l<=_.height-h))P.readPixels(v,l,o,h,l0.convert(p0),l0.convert(u0),E0)}finally{let w0=C!==null?U0.get(C).__webglFramebuffer:null;d.bindFramebuffer(P.FRAMEBUFFER,w0)}}},this.readRenderTargetPixelsAsync=async function(_,v,l,o,h,E0,_0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let T0=U0.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_0!==void 0)T0=T0[_0];if(T0){let w0=_.texture,p0=w0.format,u0=w0.type;if(!c.textureFormatReadable(p0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!c.textureTypeReadable(u0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(v>=0&&v<=_.width-o&&(l>=0&&l<=_.height-h)){d.bindFramebuffer(P.FRAMEBUFFER,T0);let h0=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,h0),P.bufferData(P.PIXEL_PACK_BUFFER,E0.byteLength,P.STREAM_READ),P.readPixels(v,l,o,h,l0.convert(p0),l0.convert(u0),0);let $8=C!==null?U0.get(C).__webglFramebuffer:null;d.bindFramebuffer(P.FRAMEBUFFER,$8);let U8=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await bK(P,U8,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,h0),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,E0),P.deleteBuffer(h0),P.deleteSync(U8),E0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,v=null,l=0){if(_.isTexture!==!0)X6("WebGLRenderer: copyFramebufferToTexture function signature has changed."),v=arguments[0]||null,_=arguments[1];let o=Math.pow(2,-l),h=Math.floor(_.image.width*o),E0=Math.floor(_.image.height*o),_0=v!==null?v.x:0,T0=v!==null?v.y:0;H0.setTexture2D(_,0),P.copyTexSubImage2D(P.TEXTURE_2D,l,0,0,_0,T0,h,E0),d.unbindTexture()};let m0=P.createFramebuffer(),e0=P.createFramebuffer();if(this.copyTextureToTexture=function(_,v,l=null,o=null,h=0,E0=null){if(_.isTexture!==!0)X6("WebGLRenderer: copyTextureToTexture function signature has changed."),o=arguments[0]||null,_=arguments[1],v=arguments[2],E0=arguments[3]||0,l=null;if(E0===null)if(h!==0)X6("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),E0=h,h=0;else E0=0;let _0,T0,w0,p0,u0,h0,$8,U8,G8,V8=_.isCompressedTexture?_.mipmaps[E0]:_.image;if(l!==null)_0=l.max.x-l.min.x,T0=l.max.y-l.min.y,w0=l.isBox3?l.max.z-l.min.z:1,p0=l.min.x,u0=l.min.y,h0=l.isBox3?l.min.z:0;else{let J9=Math.pow(2,-h);if(_0=Math.floor(V8.width*J9),T0=Math.floor(V8.height*J9),_.isDataArrayTexture)w0=V8.depth;else if(_.isData3DTexture)w0=Math.floor(V8.depth*J9);else w0=1;p0=0,u0=0,h0=0}if(o!==null)$8=o.x,U8=o.y,G8=o.z;else $8=0,U8=0,G8=0;let Z8=l0.convert(v.format),g0=l0.convert(v.type),z8;if(v.isData3DTexture)H0.setTexture3D(v,0),z8=P.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)H0.setTexture2DArray(v,0),z8=P.TEXTURE_2D_ARRAY;else H0.setTexture2D(v,0),z8=P.TEXTURE_2D;P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,v.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,v.unpackAlignment);let J8=P.getParameter(P.UNPACK_ROW_LENGTH),Y9=P.getParameter(P.UNPACK_IMAGE_HEIGHT),_6=P.getParameter(P.UNPACK_SKIP_PIXELS),i8=P.getParameter(P.UNPACK_SKIP_ROWS),Y7=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,V8.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,V8.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,p0),P.pixelStorei(P.UNPACK_SKIP_ROWS,u0),P.pixelStorei(P.UNPACK_SKIP_IMAGES,h0);let M8=_.isDataArrayTexture||_.isData3DTexture,e8=v.isDataArrayTexture||v.isData3DTexture;if(_.isDepthTexture){let J9=U0.get(_),b8=U0.get(v),d8=U0.get(J9.__renderTarget),ZQ=U0.get(b8.__renderTarget);d.bindFramebuffer(P.READ_FRAMEBUFFER,d8.__webglFramebuffer),d.bindFramebuffer(P.DRAW_FRAMEBUFFER,ZQ.__webglFramebuffer);for(let o9=0;o9<w0;o9++){if(M8)P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,U0.get(_).__webglTexture,h,h0+o9),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,U0.get(v).__webglTexture,E0,G8+o9);P.blitFramebuffer(p0,u0,_0,T0,$8,U8,_0,T0,P.DEPTH_BUFFER_BIT,P.NEAREST)}d.bindFramebuffer(P.READ_FRAMEBUFFER,null),d.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(h!==0||_.isRenderTargetTexture||U0.has(_)){let J9=U0.get(_),b8=U0.get(v);d.bindFramebuffer(P.READ_FRAMEBUFFER,m0),d.bindFramebuffer(P.DRAW_FRAMEBUFFER,e0);for(let d8=0;d8<w0;d8++){if(M8)P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,J9.__webglTexture,h,h0+d8);else P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,J9.__webglTexture,h);if(e8)P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,b8.__webglTexture,E0,G8+d8);else P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,b8.__webglTexture,E0);if(h!==0)P.blitFramebuffer(p0,u0,_0,T0,$8,U8,_0,T0,P.COLOR_BUFFER_BIT,P.NEAREST);else if(e8)P.copyTexSubImage3D(z8,E0,$8,U8,G8+d8,p0,u0,_0,T0);else P.copyTexSubImage2D(z8,E0,$8,U8,p0,u0,_0,T0)}d.bindFramebuffer(P.READ_FRAMEBUFFER,null),d.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(e8)if(_.isDataTexture||_.isData3DTexture)P.texSubImage3D(z8,E0,$8,U8,G8,_0,T0,w0,Z8,g0,V8.data);else if(v.isCompressedArrayTexture)P.compressedTexSubImage3D(z8,E0,$8,U8,G8,_0,T0,w0,Z8,V8.data);else P.texSubImage3D(z8,E0,$8,U8,G8,_0,T0,w0,Z8,g0,V8);else if(_.isDataTexture)P.texSubImage2D(P.TEXTURE_2D,E0,$8,U8,_0,T0,Z8,g0,V8.data);else if(_.isCompressedTexture)P.compressedTexSubImage2D(P.TEXTURE_2D,E0,$8,U8,V8.width,V8.height,Z8,V8.data);else P.texSubImage2D(P.TEXTURE_2D,E0,$8,U8,_0,T0,Z8,g0,V8);if(P.pixelStorei(P.UNPACK_ROW_LENGTH,J8),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Y9),P.pixelStorei(P.UNPACK_SKIP_PIXELS,_6),P.pixelStorei(P.UNPACK_SKIP_ROWS,i8),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Y7),E0===0&&v.generateMipmaps)P.generateMipmap(z8);d.unbindTexture()},this.copyTextureToTexture3D=function(_,v,l=null,o=null,h=0){if(_.isTexture!==!0)X6("WebGLRenderer: copyTextureToTexture3D function signature has changed."),l=arguments[0]||null,o=arguments[1]||null,_=arguments[2],v=arguments[3],h=arguments[4]||0;return X6('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,v,l,o,h)},this.initRenderTarget=function(_){if(U0.get(_).__webglFramebuffer===void 0)H0.setupRenderTarget(_)},this.initTexture=function(_){if(_.isCubeTexture)H0.setTextureCube(_,0);else if(_.isData3DTexture)H0.setTexture3D(_,0);else if(_.isDataArrayTexture||_.isCompressedArrayTexture)H0.setTexture2DArray(_,0);else H0.setTexture2D(_,0);d.unbindTexture()},this.resetState=function(){j=0,I=0,C=null,d.reset(),o0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=Y8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=Y8._getUnpackColorSpace()}}var SU={type:"change"},$Z={type:"start"},yU={type:"end"},tJ=new T7,jU=new E9,tq=Math.cos(70*M$.DEG2RAD),w8=new w,l8=2*Math.PI,D8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},QZ=0.000001;class ZZ extends sJ{constructor(J,Q=null){super(J,Q);if(this.state=D8.NONE,this.enabled=!0,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:b9.ROTATE,MIDDLE:b9.DOLLY,RIGHT:b9.PAN},this.touches={ONE:h9.ROTATE,TWO:h9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new O9,this._lastTargetPosition=new w,this._quat=new O9().setFromUnitVectors(J.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new x7,this._sphericalDelta=new x7,this._scale=1,this._panOffset=new w,this._rotateStart=new D0,this._rotateEnd=new D0,this._rotateDelta=new D0,this._panStart=new D0,this._panEnd=new D0,this._panDelta=new D0,this._dollyStart=new D0,this._dollyEnd=new D0,this._dollyDelta=new D0,this._dollyDirection=new w,this._mouse=new D0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=JE.bind(this),this._onPointerDown=eq.bind(this),this._onPointerUp=QE.bind(this),this._onContextMenu=NE.bind(this),this._onMouseWheel=KE.bind(this),this._onKeyDown=UE.bind(this),this._onTouchStart=YE.bind(this),this._onTouchMove=XE.bind(this),this._onMouseDown=$E.bind(this),this._onMouseMove=ZE.bind(this),this._interceptControlDown=qE.bind(this),this._interceptControlUp=EE.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(SU),this.update(),this.state=D8.NONE}update(J=null){let Q=this.object.position;if(w8.copy(Q).sub(this.target),w8.applyQuaternion(this._quat),this._spherical.setFromVector3(w8),this.autoRotate&&this.state===D8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=l8;else if($>Math.PI)$-=l8;if(Z<-Math.PI)Z+=l8;else if(Z>Math.PI)Z-=l8;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let U=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=U!=this._spherical.radius}if(w8.setFromSpherical(this._spherical),w8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(w8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let U=null;if(this.object.isPerspectiveCamera){let Y=w8.length();U=this._clampDistance(Y*this._scale);let X=Y-U;this.object.position.addScaledVector(this._dollyDirection,X),this.object.updateMatrixWorld(),K=!!X}else if(this.object.isOrthographicCamera){let Y=new w(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let X=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=X!==this.object.zoom;let q=new w(this._mouse.x,this._mouse.y,0);q.unproject(this.object),this.object.position.sub(q).add(Y),this.object.updateMatrixWorld(),U=w8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(U!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(U).add(this.object.position);else if(tJ.origin.copy(this.object.position),tJ.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tJ.direction))<tq)this.object.lookAt(this.target);else jU.setFromNormalAndCoplanarPoint(this.object.up,this.target),tJ.intersectPlane(jU,this.target)}else if(this.object.isOrthographicCamera){let U=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),U!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>QZ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>QZ||this._lastTargetPosition.distanceToSquared(this.target)>QZ)return this.dispatchEvent(SU),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return l8/60*this.autoRotateSpeed*J;else return l8/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){w8.setFromMatrixColumn(Q,0),w8.multiplyScalar(-J),this._panOffset.add(w8)}_panUp(J,Q){if(this.screenSpacePanning===!0)w8.setFromMatrixColumn(Q,1);else w8.setFromMatrixColumn(Q,0),w8.crossVectors(this.object.up,w8);w8.multiplyScalar(J),this._panOffset.add(w8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;w8.copy(Z).sub(this.target);let K=w8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,U=$.width,Y=$.height;this._mouse.x=Z/U*2-1,this._mouse.y=-(K/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(l8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(l8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(l8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-l8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(l8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-l8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(l8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(l8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let U=(J.pageX+Q.x)*0.5,Y=(J.pageY+Q.y)*0.5;this._updateZoomParameters(U,Y)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new D0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function eq(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function JE(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function QE(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yU),this.state=D8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function $E(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case b9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=D8.DOLLY;break;case b9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=D8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=D8.ROTATE}break;case b9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=D8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=D8.PAN}break;default:this.state=D8.NONE}if(this.state!==D8.NONE)this.dispatchEvent($Z)}function ZE(J){switch(this.state){case D8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case D8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case D8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function KE(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==D8.NONE)return;J.preventDefault(),this.dispatchEvent($Z),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(yU)}function UE(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function YE(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case h9.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=D8.TOUCH_ROTATE;break;case h9.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=D8.TOUCH_PAN;break;default:this.state=D8.NONE}break;case 2:switch(this.touches.TWO){case h9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=D8.TOUCH_DOLLY_PAN;break;case h9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=D8.TOUCH_DOLLY_ROTATE;break;default:this.state=D8.NONE}break;default:this.state=D8.NONE}if(this.state!==D8.NONE)this.dispatchEvent($Z)}function XE(J){switch(this._trackPointer(J),this.state){case D8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case D8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case D8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case D8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=D8.NONE}}function NE(J){if(this.enabled===!1)return;J.preventDefault()}function qE(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function EE(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class KZ extends n6{constructor(){super();let J=new s;J.deleteAttribute("uv");let Q=new S0({side:g8}),$=new S0,Z=new A9(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new A(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let U=new A(J,$);U.position.set(-10.906,2.009,1.846),U.rotation.set(0,-0.195,0),U.scale.set(2.328,7.905,4.651),this.add(U);let Y=new A(J,$);Y.position.set(-5.607,-0.754,-0.758),Y.rotation.set(0,0.994,0),Y.scale.set(1.97,1.534,3.955),this.add(Y);let X=new A(J,$);X.position.set(6.167,0.857,7.803),X.rotation.set(0,0.561,0),X.scale.set(3.927,6.285,3.687),this.add(X);let q=new A(J,$);q.position.set(-2.017,0.018,6.124),q.rotation.set(0,0.333,0),q.scale.set(2.002,4.566,2.064),this.add(q);let N=new A(J,$);N.position.set(2.291,-0.756,-2.621),N.rotation.set(0,-0.286,0),N.scale.set(1.546,1.552,1.496),this.add(N);let E=new A(J,$);E.position.set(-2.193,-0.369,-5.547),E.rotation.set(0,0.516,0),E.scale.set(3.875,3.487,2.986),this.add(E);let W=new A(J,J7(50));W.position.set(-16.116,14.37,8.208),W.scale.set(0.1,2.428,2.739),this.add(W);let O=new A(J,J7(50));O.position.set(-16.109,18.021,-8.207),O.scale.set(0.1,2.425,2.751),this.add(O);let D=new A(J,J7(17));D.position.set(14.904,12.198,-1.832),D.scale.set(0.15,4.265,6.331),this.add(D);let F=new A(J,J7(43));F.position.set(-0.462,8.89,14.52),F.scale.set(4.38,5.441,0.088),this.add(F);let V=new A(J,J7(20));V.position.set(3.235,11.486,-12.541),V.scale.set(2.5,2,0.1),this.add(V);let H=new A(J,J7(100));H.position.set(0,20,0),H.scale.set(1,0.1,1),this.add(H)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function J7(J){let Q=new s6;return Q.color.setScalar(J),Q}function fU(J,Q=!1){let $=J[0].index!==null,Z=new Set(Object.keys(J[0].attributes)),K=new Set(Object.keys(J[0].morphAttributes)),U={},Y={},X=J[0].morphTargetsRelative,q=new L8,N=0;for(let E=0;E<J.length;++E){let W=J[E],O=0;if($!==(W.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let D in W.attributes){if(!Z.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have compatible attributes; make sure "'+D+'" attribute exists among all geometries, or in none of them.'),null;if(U[D]===void 0)U[D]=[];U[D].push(W.attributes[D]),O++}if(O!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of attributes."),null;if(X!==W.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let D in W.morphAttributes){if(!K.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+".  .morphAttributes must be consistent throughout all geometries."),null;if(Y[D]===void 0)Y[D]=[];Y[D].push(W.morphAttributes[D])}if(Q){let D;if($)D=W.index.count;else if(W.attributes.position!==void 0)D=W.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". The geometry must have either an index or a position attribute"),null;q.addGroup(N,D,E),N+=D}}if($){let E=0,W=[];for(let O=0;O<J.length;++O){let D=J[O].index;for(let F=0;F<D.count;++F)W.push(D.getX(F)+E);E+=J[O].attributes.position.count}q.setIndex(W)}for(let E in U){let W=vU(U[E]);if(!W)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" attribute."),null;q.setAttribute(E,W)}for(let E in Y){let W=Y[E][0].length;if(W===0)break;q.morphAttributes=q.morphAttributes||{},q.morphAttributes[E]=[];for(let O=0;O<W;++O){let D=[];for(let V=0;V<Y[E].length;++V)D.push(Y[E][V][O]);let F=vU(D);if(!F)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" morphAttribute."),null;q.morphAttributes[E].push(F)}}return q}function vU(J){let Q,$,Z,K=-1,U=0;for(let N=0;N<J.length;++N){let E=J[N];if(Q===void 0)Q=E.array.constructor;if(Q!==E.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=E.itemSize;if($!==E.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=E.normalized;if(Z!==E.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(K===-1)K=E.gpuType;if(K!==E.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;U+=E.count*$}let Y=new Q(U),X=new u8(Y,$,Z),q=0;for(let N=0;N<J.length;++N){let E=J[N];if(E.isInterleavedBufferAttribute){let W=q/$;for(let O=0,D=E.count;O<D;O++)for(let F=0;F<$;F++){let V=E.getComponent(O,F);X.setComponent(O+W,F,V)}}else Y.set(E.array,q);q+=E.count*$}if(K!==void 0)X.gpuType=K;return X}function Q7(J,Q=[]){J.updateMatrixWorld(!0);let $=J.matrixWorld.clone().invert(),Z=new Set;for(let E of Q){if(!E)continue;E.traverse((W)=>Z.add(W))}let K=new Map;J.traverse((E)=>{if(!E.isMesh||Z.has(E))return;if(Array.isArray(E.material))return;if(E.matrixWorld.determinant()<0)return;let W=`${E.material.uuid}|${E.castShadow?1:0}|${E.receiveShadow?1:0}`,O=K.get(W);if(!O)O={material:E.material,castShadow:E.castShadow,receiveShadow:E.receiveShadow,meshes:[]},K.set(W,O);O.meshes.push(E)});let U=new x0;U.name="MergedStaticGeometry",J.add(U);let Y=new Set,X=new F8;for(let E of K.values()){if(E.meshes.length<2)continue;let W=[],O=!0;for(let V of E.meshes){if(!V.geometry||!V.geometry.attributes?.position){O=!1;break}let H=V.geometry.index?V.geometry.toNonIndexed():V.geometry.clone();if(!H.attributes.normal)H.computeVertexNormals();if(!H.attributes.uv)H.setAttribute("uv",new K8(new Float32Array(H.attributes.position.count*2),2));for(let R of Object.keys(H.attributes))if(R!=="position"&&R!=="normal"&&R!=="uv")H.deleteAttribute(R);H.morphAttributes={},X.multiplyMatrices($,V.matrixWorld),H.applyMatrix4(X),W.push(H)}if(!O||W.length<2){for(let V of W)V.dispose();continue}let D=fU(W,!1);for(let V of W)V.dispose();if(!D)continue;let F=new A(D,E.material);F.castShadow=E.castShadow,F.receiveShadow=E.receiveShadow,U.add(F);for(let V of E.meshes)V.parent?.remove(V),Y.add(V.geometry)}let q=new Set;J.traverse((E)=>{if(E.isMesh&&E.geometry)q.add(E.geometry)});for(let E of Y)if(!q.has(E))E.dispose();function N(E){if(!E.children||E.children.length===0)return;for(let W=E.children.length-1;W>=0;W--){let O=E.children[W];if(N(O),O.isGroup&&O!==U&&!Z.has(O)&&O.children.length===0)E.remove(O)}}N(J),J.updateMatrixWorld(!0),J.traverse((E)=>{if(E.isMesh||E.isGroup)E.matrixAutoUpdate=!1})}var WE=["map","bumpMap","roughnessMap","normalMap","emissiveMap","alphaMap"];function eJ(J){if(!J)return;let Q=new Set,$=new Set,Z=new Set;J.traverse((K)=>{if(K.geometry)Q.add(K.geometry);if(K.material){let U=Array.isArray(K.material)?K.material:[K.material];for(let Y of U){if(!Y)continue;$.add(Y);for(let X of WE)if(Y[X]&&typeof Y[X].dispose==="function")Z.add(Y[X])}}if(K.isLight&&K.shadow&&K.shadow.map)K.shadow.map.dispose(),K.shadow.map=null}),J.parent?.remove(J);for(let K of Z)K.dispose();for(let K of $)K.dispose();for(let K of Q)K.dispose()}function t8(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function A8(J,Q=1,$=1,Z=!0){let K=new fJ(J);if(K.wrapS=I7,K.wrapT=I7,K.repeat.set(Q,$),K.anisotropy=8,Z)K.colorSpace=c6;return K.needsUpdate=!0,K}function xU(){let $=document.createElement("canvas");$.width=1024,$.height=512;let Z=$.getContext("2d"),K=document.createElement("canvas");K.width=1024,K.height=512;let U=K.getContext("2d"),Y=t8(4021),X=Z.createLinearGradient(0,0,1024,512);X.addColorStop(0,"#9c5227"),X.addColorStop(0.28,"#be6b35"),X.addColorStop(0.55,"#8e451e"),X.addColorStop(0.82,"#c57239"),X.addColorStop(1,"#984d23"),Z.fillStyle=X,Z.fillRect(0,0,1024,512),U.fillStyle="#4c4c4c",U.fillRect(0,0,1024,512);for(let q=0;q<4;q++){let N=q*512/4,E=128,W=(Y()-0.5)*26;Z.fillStyle=W>0?`rgba(255,180,105,${W/255})`:`rgba(38,14,4,${-W/255})`,Z.fillRect(0,N,1024,128)}for(let q=0;q<512;q+=2){let N=0.005+Y()*0.004,E=2+Y()*6,W=Y()*Math.PI*2,O=Y()>0.42,D=0.05+Y()*0.16;Z.strokeStyle=O?`rgba(42, 16, 6, ${D})`:`rgba(240, 158, 86, ${D*0.85})`,Z.lineWidth=1+Y()*2.2,Z.beginPath();for(let F=0;F<=1024;F+=24){let V=q+Math.sin(F*N+W)*E;if(F===0)Z.moveTo(F,V);else Z.lineTo(F,V)}Z.stroke(),U.strokeStyle=O?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",U.lineWidth=1.5,U.beginPath();for(let F=0;F<=1024;F+=32){let V=q+Math.sin(F*N+W)*E;if(F===0)U.moveTo(F,V);else U.lineTo(F,V)}U.stroke()}for(let q=0;q<7;q++){let N=80+Y()*864,E=40+Y()*432,W=18+Y()*34,O=7+Y()*13,D=Z.createRadialGradient(N,E,1,N,E,W);D.addColorStop(0,"rgba(34, 12, 4, 0.72)"),D.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),D.addColorStop(1,"rgba(66, 26, 9, 0)"),Z.save(),Z.translate(N,E),Z.scale(1,O/W),Z.fillStyle=D,Z.beginPath(),Z.arc(0,0,W,0,Math.PI*2),Z.fill(),Z.restore()}return{map:A8($,1,1,!0),roughnessMap:A8(K,1,1,!1)}}function JQ(){let $=document.createElement("canvas");$.width=512,$.height=512;let Z=$.getContext("2d"),K=t8(8842),U=Z.createLinearGradient(0,0,512,512);U.addColorStop(0,"#c8b6a2"),U.addColorStop(0.5,"#d5c4b0"),U.addColorStop(1,"#bda893"),Z.fillStyle=U,Z.fillRect(0,0,512,512);for(let q=0;q<240;q++){let N=K()*512,E=0.04+K()*0.1;Z.strokeStyle=K()>0.45?`rgba(115, 92, 70, ${E})`:`rgba(248, 238, 224, ${E})`,Z.lineWidth=0.8+K()*2.5,Z.beginPath(),Z.moveTo(0,N),Z.bezierCurveTo(168.96,N+(K()-0.5)*14,337.92,N+(K()-0.5)*14,512,N+(K()-0.5)*6),Z.stroke()}let Y=Z.getImageData(0,0,512,512),X=Y.data;for(let q=0;q<2800;q++){let N=Math.floor(K()*511),E=Math.floor(K()*511),W=K()>0.5,O=W?255:95,D=W?248:78,F=W?238:62,V=W?0.05:0.06,H=1-V;for(let R=0;R<2;R++)for(let B=0;B<2;B++){let M=((E+R)*512+(N+B))*4;X[M]=X[M]*H+O*V,X[M+1]=X[M+1]*H+D*V,X[M+2]=X[M+2]*H+F*V}}return Z.putImageData(Y,0,0),{map:A8($,2,2,!0)}}function bU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),U=t8(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let E=0;E<60;E++){let W=U()*512,O=U()*512,D=36+U()*90,F=$.createRadialGradient(W,O,2,W,O,D),V=U()>0.45;F.addColorStop(0,V?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),F.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=F,$.beginPath(),$.arc(W,O,D,0,Math.PI*2),$.fill()}K.fillStyle="#808080",K.fillRect(0,0,512,512);let Y=$.getImageData(0,0,512,512),X=K.getImageData(0,0,512,512),q=Y.data,N=X.data;for(let E=0;E<24000;E++){let W=Math.floor(U()*511),O=Math.floor(U()*511),D=U(),F=D>0.52,V=F?116:16,H=F?148:28,R=F?126:20,B=F?0.12:0.16,M=1-B,L=Math.floor(95+D*75);for(let j=0;j<2;j++)for(let I=0;I<2;I++){let C=((O+j)*512+(W+I))*4;q[C]=q[C]*M+V*B,q[C+1]=q[C+1]*M+H*B,q[C+2]=q[C+2]*M+R*B,N[C]=L,N[C+1]=L,N[C+2]=L}}return $.putImageData(Y,0,0),K.putImageData(X,0,0),{map:A8(Q,4,3,!0),bumpMap:A8(Z,6,4,!1)}}function hU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=t8(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let Y=0;Y<90;Y++){let X=Z()*512,q=Z()*512,N=45+Z()*120,E=Z(),W=E<0.42?"rgba(38, 46, 36, 0.19)":E<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let O of[-512,0,512])for(let D of[-512,0,512]){let F=X+O,V=q+D;if(F+N<0||F-N>512||V+N<0||V-N>512)continue;let H=$.createRadialGradient(F,V,4,F,V,N);H.addColorStop(0,W),H.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=H,$.beginPath(),$.arc(F,V,N,0,Math.PI*2),$.fill()}}let K=$.getImageData(0,0,512,512),U=K.data;for(let Y=0;Y<14000;Y++){let X=Math.floor(Z()*511),q=Math.floor(Z()*511),N=Z()>0.5,E=N?255:0,W=N?255:0,O=N?245:0,D=N?0.022:0.05,F=1-D;for(let V=0;V<2;V++)for(let H=0;H<2;H++){let R=((q+V)*512+(X+H))*4;U[R]=U[R]*F+E*D,U[R+1]=U[R+1]*F+W*D,U[R+2]=U[R+2]*F+O*D}}return $.putImageData(K,0,0),A8(Q,1,1,!0)}function gU(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let Z=8;for(let K=0;K<256;K+=Z){let U=K/Z%2===0?0:Z/2;for(let Y=0;Y<256;Y+=Z)$.fillStyle="#070809",$.beginPath(),$.arc(Y+U,K,2.3,0,Math.PI*2),$.fill()}return A8(Q,3,2,!0)}function QQ(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),Z=t8(9921),K=$.createRadialGradient(512,512,40,512,512,512);K.addColorStop(0,"#222526"),K.addColorStop(0.45,"#151718"),K.addColorStop(0.85,"#0d0e10"),K.addColorStop(1,"#090a0b"),$.fillStyle=K,$.fillRect(0,0,1024,1024);for(let U=0;U<90;U++){let Y=Z()*1024,X=Z()*1024,q=40+Z()*140,N=$.createRadialGradient(Y,X,2,Y,X,q);N.addColorStop(0,Z()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),N.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=N,$.beginPath(),$.arc(Y,X,q,0,Math.PI*2),$.fill()}return A8(Q,1,1,!0)}function pU(){let $=document.createElement("canvas");$.width=512,$.height=256;let Z=$.getContext("2d");Z.fillStyle="#141618",Z.fillRect(0,0,512,256),Z.strokeStyle="rgba(255,255,255,0.03)",Z.lineWidth=1;for(let K=0;K<512;K+=8)Z.beginPath(),Z.moveTo(K,0),Z.lineTo(K,256),Z.stroke();for(let K=0;K<256;K+=8)Z.beginPath(),Z.moveTo(0,K),Z.lineTo(512,K),Z.stroke();return Z.fillStyle="rgba(210, 214, 218, 0.55)",Z.font="bold 20px sans-serif",Z.textAlign="center",Z.fillText("STUDIO PRO",256,222),Z.fillStyle="rgba(180, 184, 188, 0.35)",Z.font="11px sans-serif",Z.fillText("SOFTBOX 90×60",256,238),A8($,1,1,!0)}function mU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=t8(12041);$.fillStyle="#8ec3a6",$.fillRect(0,0,512,512);for(let Y=0;Y<110;Y++){let X=Z()*512,q=Z()*512,N=34+Z()*110,E=Z(),W=E<0.36?"rgba(164, 206, 180, 0.22)":E<0.68?"rgba(104, 152, 128, 0.20)":E<0.88?"rgba(196, 198, 176, 0.16)":"rgba(128, 124, 108, 0.14)";for(let O of[-512,0,512])for(let D of[-512,0,512]){let F=X+O,V=q+D;if(F+N<0||F-N>512||V+N<0||V-N>512)continue;let H=$.createRadialGradient(F,V,4,F,V,N);H.addColorStop(0,W),H.addColorStop(1,"rgba(142, 195, 166, 0)"),$.fillStyle=H,$.beginPath(),$.arc(F,V,N,0,Math.PI*2),$.fill()}}for(let Y=128;Y<512;Y+=128)$.fillStyle="rgba(72, 106, 86, 0.08)",$.fillRect(0,Y,512,2);let K=$.getImageData(0,0,512,512),U=K.data;for(let Y=0;Y<16000;Y++){let X=Math.floor(Z()*511),q=Math.floor(Z()*511),N=Z()>0.48,E=N?236:58,W=N?242:76,O=N?228:64,D=N?0.045:0.055,F=1-D;for(let V=0;V<2;V++)for(let H=0;H<2;H++){let R=((q+V)*512+(X+H))*4;U[R]=U[R]*F+E*D,U[R+1]=U[R+1]*F+W*D,U[R+2]=U[R+2]*F+O*D}}return $.putImageData(K,0,0),A8(Q,1,1,!0)}function dU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=t8(22317);$.fillStyle="#8c8982",$.fillRect(0,0,512,512);for(let Y=0;Y<120;Y++){let X=Z()*512,q=Z()*512,N=30+Z()*120,E=Z(),W=E<0.35?"rgba(176, 170, 158, 0.22)":E<0.68?"rgba(84, 80, 72, 0.24)":E<0.88?"rgba(136, 122, 102, 0.18)":"rgba(54, 52, 48, 0.22)";for(let O of[-512,0,512])for(let D of[-512,0,512]){let F=X+O,V=q+D;if(F+N<0||F-N>512||V+N<0||V-N>512)continue;let H=$.createRadialGradient(F,V,4,F,V,N);H.addColorStop(0,W),H.addColorStop(1,"rgba(140, 137, 130, 0)"),$.fillStyle=H,$.beginPath(),$.arc(F,V,N,0,Math.PI*2),$.fill()}}{let Y=185+Z()*140,X=Z()*70;$.strokeStyle="rgba(54, 50, 46, 0.24)",$.lineWidth=0.9,$.beginPath(),$.moveTo(Y,X);while(X<452)X+=16+Z()*22,Y+=(Z()-0.5)*14,$.lineTo(Y,X);$.stroke()}for(let Y=0;Y<18;Y++){let X=Z()*512,q=Z()*512,N=1.2+Z()*2.6;$.fillStyle=Z()>0.35?"rgba(58, 54, 48, 0.28)":"rgba(168, 160, 144, 0.22)",$.beginPath(),$.arc(X,q,N,0,Math.PI*2),$.fill()}let K=$.getImageData(0,0,512,512),U=K.data;for(let Y=0;Y<20000;Y++){let X=Math.floor(Z()*511),q=Math.floor(Z()*511),N=Z()>0.5,E=N?218:42,W=N?214:40,O=N?204:36,D=N?0.055:0.075,F=1-D;for(let V=0;V<2;V++)for(let H=0;H<2;H++){let R=((q+V)*512+(X+H))*4;U[R]=U[R]*F+E*D,U[R+1]=U[R+1]*F+W*D,U[R+2]=U[R+2]*F+O*D}}return $.putImageData(K,0,0),A8(Q,1,1,!0)}function uU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=t8(33109);$.fillStyle="#dcdad2",$.fillRect(0,0,512,512),$.strokeStyle="rgba(130, 124, 112, 0.22)",$.lineWidth=1.5;for(let Y=1;Y<4;Y++){let X=Y*512/4;$.beginPath(),$.moveTo(X,0),$.lineTo(X,512),$.stroke(),$.beginPath(),$.moveTo(0,X),$.lineTo(512,X),$.stroke()}for(let Y=0;Y<42;Y++){let X=Z()*512,q=Z()*512,N=24+Z()*88,E=Z(),W=E<0.45?"rgba(176, 154, 122, 0.16)":E<0.78?"rgba(154, 146, 134, 0.12)":"rgba(242, 240, 232, 0.18)",O=$.createRadialGradient(X,q,4,X,q,N);O.addColorStop(0,W),O.addColorStop(1,"rgba(220, 218, 210, 0)"),$.fillStyle=O,$.beginPath(),$.arc(X,q,N,0,Math.PI*2),$.fill()}let K=$.getImageData(0,0,512,512),U=K.data;for(let Y=0;Y<12000;Y++){let X=Math.floor(Z()*511),q=Math.floor(Z()*511),N=Z()>0.5,E=N?250:140,W=N?248:134,O=N?240:124,D=N?0.04:0.05,F=1-D;for(let V=0;V<2;V++)for(let H=0;H<2;H++){let R=((q+V)*512+(X+H))*4;U[R]=U[R]*F+E*D,U[R+1]=U[R+1]*F+W*D,U[R+2]=U[R+2]*F+O*D}}return $.putImageData(K,0,0),A8(Q,2,2,!0)}function lU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=t8(44921);$.fillStyle="#1d453b",$.fillRect(0,0,512,512);let K=24;for(let U=0;U<512;U+=K){let Y=(Z()-0.5)*18,X=Math.max(12,Math.min(48,Math.round(29+Y*0.6))),q=Math.max(38,Math.min(92,Math.round(69+Y))),N=Math.max(32,Math.min(82,Math.round(59+Y*0.85)));$.fillStyle=`rgb(${X},${q},${N})`,$.fillRect(0,U,512,K-2);for(let E=0;E<5;E++){let W=U+2+Z()*(K-6);$.strokeStyle=Z()>0.5?"rgba(10, 26, 22, 0.28)":"rgba(64, 118, 102, 0.16)",$.lineWidth=0.8+Z()*1.1,$.beginPath(),$.moveTo(0,W),$.lineTo(512,W+(Z()-0.5)*2),$.stroke()}$.fillStyle="rgba(8, 18, 15, 0.78)",$.fillRect(0,U+K-2,512,2),$.fillStyle="rgba(82, 134, 118, 0.16)",$.fillRect(0,U,512,1)}return A8(Q,3,2,!0)}function UZ(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=t8(55081);$.fillStyle="#7b6a56",$.fillRect(0,0,512,512);let K=16,U=512/K;for(let Y=0;Y<K;Y++){let X=Y*U,q=(Z()-0.5)*28,N=Math.max(76,Math.min(162,Math.round(123+q))),E=Math.max(66,Math.min(144,Math.round(106+q*0.88))),W=Math.max(52,Math.min(122,Math.round(86+q*0.72)));$.fillStyle=`rgb(${N},${E},${W})`,$.fillRect(X,0,U-1.5,512);let O=Math.floor(Z()*512);$.fillStyle="rgba(34, 26, 20, 0.5)",$.fillRect(X,O,U,1.5);for(let D=0;D<10;D++){let F=X+2+Z()*(U-5);$.strokeStyle=Z()>0.45?"rgba(48, 38, 28, 0.2)":"rgba(182, 162, 134, 0.14)",$.lineWidth=0.8+Z()*1.4,$.beginPath(),$.moveTo(F,0),$.bezierCurveTo(F+(Z()-0.5)*4,168.96,F+(Z()-0.5)*4,337.92,F+(Z()-0.5)*3,512),$.stroke()}$.fillStyle="rgba(30, 24, 18, 0.65)",$.fillRect(X+U-1.5,0,1.5,512)}return A8(Q,4,3,!0)}function cU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),U=t8(66103);$.fillStyle="#171819",$.fillRect(0,0,512,512),K.fillStyle="#808080",K.fillRect(0,0,512,512);for(let E=0;E<48;E++){let W=U()*512,O=U()*512,D=30+U()*80,F=$.createRadialGradient(W,O,2,W,O,D);F.addColorStop(0,U()>0.5?"rgba(42, 44, 46, 0.16)":"rgba(8, 9, 10, 0.22)"),F.addColorStop(1,"rgba(23, 24, 25, 0)"),$.fillStyle=F,$.beginPath(),$.arc(W,O,D,0,Math.PI*2),$.fill()}let Y=$.getImageData(0,0,512,512),X=K.getImageData(0,0,512,512),q=Y.data,N=X.data;for(let E=0;E<20000;E++){let W=Math.floor(U()*511),O=Math.floor(U()*511),D=U(),F=D>0.5,V=F?48:8,H=F?50:9,R=F?52:10,B=F?0.18:0.22,M=1-B,L=Math.floor(88+D*84);for(let j=0;j<2;j++)for(let I=0;I<2;I++){let C=((O+j)*512+(W+I))*4;q[C]=q[C]*M+V*B,q[C+1]=q[C+1]*M+H*B,q[C+2]=q[C+2]*M+R*B,N[C]=L,N[C+1]=L,N[C+2]=L}}return $.putImageData(Y,0,0),K.putImageData(X,0,0),{map:A8(Q,4,3,!0),bumpMap:A8(Z,6,4,!1)}}function sU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),U=t8(77419);$.fillStyle="#162210",$.fillRect(0,0,512,512),K.fillStyle="#404040",K.fillRect(0,0,512,512);let Y=["#24391a","#334d23","#43612b","#1c2d14"];for(let X=0;X<1800;X++){let q=U()*512,N=U()*512,E=4+U()*11,W=2.2+U()*5.2,O=U()*Math.PI*2,D=Y[Math.floor(U()*Y.length)],F=Math.floor(110+U()*135);$.save(),$.translate(q,N),$.rotate(O),$.fillStyle=D,$.beginPath(),$.ellipse(0,0,E,W,0,0,Math.PI*2),$.fill(),$.restore(),K.save(),K.translate(q,N),K.rotate(O),K.fillStyle=`rgb(${F},${F},${F})`,K.beginPath(),K.ellipse(0,0,E,W,0,0,Math.PI*2),K.fill(),K.restore()}return{map:A8(Q,1,1,!0),bumpMap:A8(Z,1,1,!1)}}function nU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=t8(88771),K=$.createLinearGradient(0,0,512,512);K.addColorStop(0,"#4d2a18"),K.addColorStop(0.5,"#5e341e"),K.addColorStop(1,"#3e2012"),$.fillStyle=K,$.fillRect(0,0,512,512);for(let U=0;U<512;U+=2){let Y=0.006+Z()*0.004,X=1.5+Z()*4,q=Z()*Math.PI*2,N=Z()>0.45,E=0.07+Z()*0.14;$.strokeStyle=N?`rgba(22, 9, 4, ${E})`:`rgba(132, 76, 40, ${E})`,$.lineWidth=1+Z()*1.8,$.beginPath();for(let W=0;W<=512;W+=24){let O=U+Math.sin(W*Y+q)*X;if(W===0)$.moveTo(W,O);else $.lineTo(W,O)}$.stroke()}return A8(Q,1,1,!0)}var W8={length:10.8,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function OE(J){let Q=new x0;Q.name="WorshipHallDiorama",J.add(Q);let $=xU(),Z=JQ(),K=bU(),U=hU(),Y=gU(),X=QQ(),q=pU(),N={birch:new S0({map:Z.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new S0({map:Z.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new S0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new S0({map:U,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new S0({map:U,color:13159878,roughness:0.95,metalness:0.02}),carpet:new S0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new S0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new S0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new S0({color:855822,roughness:0.96,metalness:0}),pewWood:new S0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new S0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new S0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new S0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new S0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new S0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new S0({map:Y,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new S0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new S0({map:Y,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new S0({map:q,color:16777215,roughness:0.82,metalness:0.05,side:S8}),softboxPlain:new S0({color:1316376,roughness:0.84,metalness:0.05,side:S8}),softboxDiffuser:new S0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:S8}),ledTube:new S0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new S0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new S0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new S0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new S0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new S0({map:X,color:16777215,roughness:0.9,metalness:0.04})},E=new A(new u9(46,64),N.studioFloor);E.rotation.x=-Math.PI/2,E.position.y=-(W8.plinthHeight+0.08),E.receiveShadow=!0,Q.add(E);let W=DE(Q,N);HE(Q,N),FE(Q,N);let O=RE(Q,N),D=ME(Q,N);GE(Q,N,D),kE(Q,N);let F=zE(Q,N);IE(Q,N),Q7(Q,[W]);let V=BE(J,Q,D,F,O);return{root:Q,lights:V,materials:N,softboxParts:D,ceilingParts:F,crossGlowParts:O,leftWallGroup:W}}function DE(J,Q){let{length:$,width:Z,height:K,eaveHeight:U,bevelStartZ:Y,wallThick:X,plinthHeight:q,plinthOverhang:N}=W8,E=$/2,W=Z/2,O=new x0;O.name="DioramaShell",J.add(O);let D=new A(new s($+2*(X+N),q,Z+2*(X+N)),Q.birch);D.position.set(0,-q/2-0.08,0),D.castShadow=!0,D.receiveShadow=!0,O.add(D);let F=new A(new s($+2*X,0.1,Z+2*X),Q.birchDarker);F.position.set(0,-0.05,0),F.castShadow=!0,F.receiveShadow=!0,O.add(F);let V=new A(new X8($,Z),Q.carpet);V.rotation.x=-Math.PI/2,V.position.set(0,0.002,0),V.receiveShadow=!0,O.add(V);let H=new A(new s($+X,0.075,X),Q.birch);H.position.set(-X/2,0.0375,W+X/2),H.castShadow=!0,H.receiveShadow=!0,O.add(H);let R=new A(new s(X,0.075,Z+2*X),Q.birch);R.position.set(E+X/2,0.0375,0),R.castShadow=!0,R.receiveShadow=!0,O.add(R);let B=new _8;B.moveTo(-(W+X),0),B.lineTo(W+X,0),B.lineTo(W+X,U+0.06),B.lineTo(-(Y-0.05),K+X),B.lineTo(-(W+X),K+X),B.closePath();let M=new K9(B,{depth:X,bevelEnabled:!1});M.rotateY(Math.PI/2);let L=new A(M,Q.exteriorShell);L.position.set(-E-X,0,0),L.castShadow=!0,L.receiveShadow=!0,O.add(L);let j=new _8;j.moveTo(-W,0),j.lineTo(W,0),j.lineTo(W,U),j.lineTo(-Y,K),j.lineTo(-W,K),j.closePath();let I=new r8(j);I.rotateY(Math.PI/2);let C=I.attributes.position,y=I.attributes.uv;for(let c=0;c<C.count;c++)y.setXY(c,(C.getZ(c)+W)/Z,C.getY(c)/K);y.needsUpdate=!0;let k=new A(I,Q.interiorWall);k.position.set(-E+0.005,0,0),k.receiveShadow=!0,O.add(k);let G=new A(new s(X+0.008,K+X,0.03),Q.birch);G.position.set(-E-X/2,(K+X)/2,W+X-0.01),G.castShadow=!0,G.receiveShadow=!0,O.add(G);let T=new A(new s(0.03,K+X,X+0.008),Q.birch);T.position.set(-E-0.01,(K+X)/2,W+X/2),T.castShadow=!0,T.receiveShadow=!0,O.add(T);let x=new A(new s($+X,U+0.06,X),Q.exteriorShell);x.position.set(-X/2,(U+0.06)/2,-W-X/2),x.castShadow=!0,x.receiveShadow=!0,O.add(x);let b=new A(new X8($,U),Q.interiorWall);b.position.set(0,U/2,-W+0.004),b.receiveShadow=!0,O.add(b);let p=Y- -W,u=K-U,m=Math.hypot(p,u),e=Math.atan2(u,p),n=(-W+Y)/2,Q0=(U+K)/2,q0=new x0;q0.position.set(0,Q0,n),q0.rotation.x=-e;let R0=new A(new s($+X,X,m+0.14),Q.exteriorShell);R0.position.set(-X/2,X/2,0),R0.castShadow=!0,R0.receiveShadow=!0,q0.add(R0);let A0=new A(new X8($,m+0.02),Q.ceilingDark);A0.rotation.x=Math.PI/2,A0.position.set(0,-0.003,0),A0.receiveShadow=!0,q0.add(A0),O.add(q0);let i=W+X-Y,Y0=(Y+W+X)/2,M0=new A(new s($+X,X,i),Q.exteriorShell);M0.position.set(-X/2,K+X/2,Y0-0.028),M0.castShadow=!0,M0.receiveShadow=!0,O.add(M0);let V0=new A(new X8($,W-Y+0.02),Q.ceilingDark);V0.rotation.x=Math.PI/2,V0.position.set(0,K-0.003,(Y+W)/2),V0.receiveShadow=!0,O.add(V0);let X0=new A(new s($+X+0.012,X+0.006,0.036),Q.birch);X0.position.set(-X/2,K+X/2,W+X-0.008),X0.castShadow=!0,X0.receiveShadow=!0,O.add(X0);let W0=new _8;W0.moveTo(-(W+X),K),W0.lineTo(-Y,K),W0.lineTo(W,U),W0.lineTo(W,0),W0.lineTo(W+X,0),W0.lineTo(W+X,U+0.08),W0.lineTo(-(Y-0.06),K+X),W0.lineTo(-(W+X),K+X),W0.closePath();let v0=new K9(W0,{depth:0.032,bevelEnabled:!1});v0.rotateY(Math.PI/2);let y0=new A(v0,Q.birch);y0.position.set(E-0.004,0,0),y0.castShadow=!0,y0.receiveShadow=!0,O.add(y0);let r=new A(new s($+X,0.025,X),Q.birchDarker);r.position.set(-X/2,K+0.004,W+X/2),O.add(r);let N0=new x0;N0.name="SymmetricLeftWall",N0.visible=!1,O.add(N0);let P=new A(new X8($+0.04,U),Q.interiorWall);P.rotation.y=Math.PI,P.position.set(0,U/2,W-0.008),P.castShadow=!1,P.receiveShadow=!0,N0.add(P);let k0=new x0;k0.position.set(0,Q0,-n),k0.rotation.x=e;let $0=new A(new X8($+0.04,m+0.04),Q.ceilingDark);return $0.rotation.x=Math.PI/2,$0.position.set(0,-0.003,0),$0.castShadow=!1,$0.receiveShadow=!0,k0.add($0),N0.add(k0),N0}function HE(J,Q){let{length:$,width:Z}=W8,K=$/2,U=Z/2,Y=new x0;Y.name="CurvedStage",J.add(Y);function X(W,O,D,F,V){let H=new _8,R=40;H.moveTo(-K,-U),H.lineTo(-K,U);for(let I=0;I<=40;I++){let C=I/40,y=U-C*Z,k=y/U,G=W+O*Math.cos(k*(Math.PI/2));H.lineTo(G,y)}H.closePath();let B=new K9(H,{depth:D,bevelEnabled:!1,curveSegments:32});B.rotateX(-Math.PI/2);let M=B.attributes.position,L=B.attributes.uv;for(let I=0;I<M.count;I++)L.setXY(I,(M.getX(I)+K)*0.18,(M.getZ(I)+U)*0.18);L.needsUpdate=!0;let j=new A(B,[V,Q.stepTrim]);return j.position.y=F,j.castShadow=!0,j.receiveShadow=!0,j}let q=X(-2.42,0.42,0.2,0.001,Q.carpet);Y.add(q);let N=X(-2.82,0.4,0.21,0.201,Q.stageCarpet);Y.add(N);function E(W,O,D){let F=[],V=36;for(let B=0;B<=36;B++){let M=B/36,L=-U+M*Z,j=L/U,I=W+O*Math.cos(j*(Math.PI/2))+0.008;F.push(new w(I,D,L))}let H=new d9(F),R=new A(new l9(H,44,0.014,8,!1),Q.stepTrim);R.castShadow=!0,Y.add(R)}E(-2.42,0.42,0.198),E(-2.82,0.4,0.408)}function iU(J){let Q=new x0,$=new _8;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let Z=new K9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Z.translate(-0.21,0,-0.31);let K=new A(Z,J.speakerBox);K.castShadow=!0,K.receiveShadow=!0,Q.add(K);let U=Math.atan2(0.23000000000000004,0.27999999999999997),Y=Math.hypot(0.27999999999999997,0.23000000000000004),X=new A(new s(Y*0.88,0.014,0.54),J.speakerGrille);X.position.set(0.075,0.228,0),X.rotation.z=-U,X.castShadow=!0,Q.add(X);let q=new s(0.12,0.06,0.018);for(let N of[-1,1]){let E=new A(q,J.darkMetal);E.position.set(-0.02,0.13,N*0.315),Q.add(E)}return Q}function FE(J,Q){let Z=iU(Q);Z.position.set(-3.12,0.412,2.02),Z.rotation.y=Math.PI-0.32,J.add(Z);let K=iU(Q);K.position.set(-3.08,0.412,-1.68),K.rotation.y=Math.PI+0.36,J.add(K)}function RE(J,Q){let $=-W8.length/2,Z=W8.width/2,K=0.41,U=new x0;U.name="StageCurtains";let Y=-Z+0.03,q=Z-0.03-Y,N=44,E=N*4,O=new X8(q,1,E,6),D=O.attributes.position;for(let R0=0;R0<D.count;R0++){let A0=D.getX(R0),i=D.getY(R0)+0.5,Y0=-A0,M0=W8.height-0.025;if(Y0<W8.bevelStartZ){let v0=(W8.bevelStartZ-Y0)/(W8.bevelStartZ- -Z);M0=W8.height-0.025-v0*(W8.height-W8.eaveHeight)}let V0=0.41+i*(M0-0.41),X0=0.048*(0.72+0.28*(1-i)),W0=Math.sin(A0/q*N*Math.PI*2)*X0+Math.sin(A0/q*(N*0.37)*Math.PI*2)*0.012;D.setY(R0,V0),D.setZ(R0,W0)}O.computeVertexNormals();let F=new A(O,Q.curtain);F.rotation.y=Math.PI/2,F.position.set($+0.09,0,0),F.castShadow=!0,F.receiveShadow=!0,U.add(F),J.add(U);let V=new x0;V.position.set($+0.21,2.02,0);let H=new A(new s(0.055,1.32,0.068),Q.crossMetal);H.castShadow=!0,V.add(H);let R=new A(new s(0.055,0.068,0.78),Q.crossMetal);R.position.set(0,0.24,0),R.castShadow=!0,V.add(R);let B=new A(new s(0.018,1.34,0.088),Q.crossGlow);B.position.set(-0.032,0,0),V.add(B);let M=new A(new s(0.018,0.088,0.8),Q.crossGlow);M.position.set(-0.032,0.24,0),V.add(M);for(let R0 of[-0.42,0.24]){let A0=new A(new s0(0.012,0.012,0.16,8),Q.darkMetal);A0.rotation.z=Math.PI/2,A0.position.set(-0.1,R0,0),V.add(A0)}J.add(V);let L=-2.45,j=0,I=3.08,C=new x0;C.name="CeilingSuspendedTV",C.position.set(L,I,j);let y=W8.height-I,k=new A(new s(0.24,0.024,0.24),Q.darkMetal);k.position.set(-0.08,y-0.014,0),C.add(k);let G=new s0(0.008,0.008,0.018,8);for(let R0 of[-0.08,0.08])for(let A0 of[-0.08,0.08]){let i=new A(G,Q.aluminum);i.position.set(-0.08+R0,y-0.026,A0),C.add(i)}let T=y*0.55,x=y-T+0.04,b=new A(new s0(0.026,0.026,T,14),Q.darkMetal);b.position.set(-0.08,y-T/2,0),b.castShadow=!0,C.add(b);let p=new A(new s0(0.034,0.034,0.05,14),Q.aluminum);p.position.set(-0.08,y-T,0),C.add(p);let u=new A(new s0(0.02,0.02,x,14),Q.darkMetal);u.position.set(-0.08,x/2-0.02,0),u.castShadow=!0,C.add(u);let m=new x0;m.rotation.z=-0.09,C.add(m);let e=new A(new s(0.07,0.16,0.14),Q.darkMetal);e.position.set(-0.055,0,0),m.add(e);let n=new A(new s(0.025,0.06,0.58),Q.darkMetal);n.position.set(-0.035,0,0),m.add(n);for(let R0 of[-0.24,0.24]){let A0=new A(new s(0.022,0.42,0.035),Q.darkMetal);A0.position.set(-0.025,0,R0),m.add(A0)}let Q0=new A(new s(0.048,0.78,1.36),Q.tvBezel);Q0.castShadow=!0,Q0.receiveShadow=!0,m.add(Q0);let q0=new A(new X8(1.31,0.73),Q.tvScreen);return q0.rotation.y=Math.PI/2,q0.position.set(0.026,0,0),m.add(q0),J.add(C),{glowMeshes:[B,M],crossPosition:V.position.clone()}}function VE(J,Q=0.018){let $=new x0;$.name="HalfCouplerClamp";let Z=Q+0.017,K=0.046,U=new A(new W6(Q+0.009,0.011,10,22),J.aluminum);U.scale.set(1,1,1.85),U.castShadow=!0,$.add(U);let Y=new A(new s(0.026,0.024,K),J.aluminum);Y.position.set(-Z-0.004,0,0),$.add(Y);let X=new A(new s0(0.0055,0.0055,K+0.01,8),J.darkMetal);X.rotation.x=Math.PI/2,X.position.set(-Z-0.008,0,0),$.add(X);let q=new A(new s(0.032,0.028,K*0.85),J.aluminum);q.position.set(Z+0.006,0.004,0),$.add(q);let N=new A(new s0(0.0055,0.0055,0.075,8),J.aluminum);N.rotation.z=Math.PI/2,N.position.set(Z+0.026,0.006,0),$.add(N);let E=new A(new s0(0.013,0.013,0.02,12),J.darkMetal);E.rotation.z=Math.PI/2,E.position.set(Z+0.056,0.006,0),$.add(E);let W=new A(new s(0.014,0.068,0.018),J.darkMetal);W.position.set(Z+0.062,0.006,0),W.rotation.x=0.35,$.add(W);let O=new A(new s(0.034,0.026,0.042),J.aluminum);O.position.set(0,-Z-0.004,0),$.add(O);let D=0.11,F=new A(new s0(0.0095,0.0095,D,12),J.aluminum);F.position.set(0,-Z-0.014-D/2,0),F.castShadow=!0,$.add(F);let V=new A(new s0(0.013,0.013,0.012,12),J.darkMetal);return V.position.set(0,-Z-0.022,0),$.add(V),{group:$,pinTipY:-Z-0.014-D}}function oU(J,Q,$,Z,K){let U=J/2,Y=Q/2,X=$/2,q=Z/2,N=-K/2,E=K/2,W=[],O=[];function D(C,y,k,G,T=!1){if(W.push(...C,...y,...k,...C,...k,...G),T)O.push(1,0,0,0,0,1,1,0,0,1,1,1);else O.push(0,0,1,0,1,1,0,0,1,1,0,1)}let F=[-U,Y,N],V=[U,Y,N],H=[U,-Y,N],R=[-U,-Y,N],B=[-X,q,E],M=[X,q,E],L=[X,-q,E],j=[-X,-q,E];D(F,V,M,B),D(R,F,B,j),D(V,H,L,M),D(L,j,R,H,!1);let I=new L8;return I.setAttribute("position",new K8(W,3)),I.setAttribute("uv",new K8(O,2)),I.addGroup(0,18,0),I.addGroup(18,6,1),I.computeVertexNormals(),I}function ME(J,Q){let $=new x0;$.name="LightingTruss",J.add($);let Z=-0.42,K=3.36,U=-1.68,Y=1.68,X=Y-U,q=(U+Y)/2,N=0.125,E=0.018,W=new s0(E,E,X,10);W.rotateX(Math.PI/2);let O=[[-N,-N],[N,-N],[-N,N],[N,N]];for(let[y,k]of O){let G=new A(W,Q.aluminum);G.position.set(Z+y,K+k,q),G.castShadow=!0,$.add(G)}let D=new w(0,1,0);function F(y,k,G=0.009){let T=new w().subVectors(k,y),x=T.length(),b=new A(new s0(G,G,x,6),Q.aluminum);b.position.copy(y).add(k).multiplyScalar(0.5),b.quaternion.setFromUnitVectors(D,T.normalize()),$.add(b)}let V=15,H=X/V;for(let y=0;y<=V;y++){let k=U+y*H;if(y===0||y===V||y%2===0){let G=new w(Z-N,K-N,k),T=new w(Z+N,K-N,k),x=new w(Z+N,K+N,k),b=new w(Z-N,K+N,k);F(G,T,0.011),F(T,x,0.011),F(x,b,0.011),F(b,G,0.011)}if(y<V){let G=k+H,T=y%2===0;F(new w(Z+N,K+(T?-N:N),k),new w(Z+N,K+(T?N:-N),G)),F(new w(Z-N,K+(T?N:-N),k),new w(Z-N,K+(T?-N:N),G)),F(new w(Z+(T?-N:N),K+N,k),new w(Z+(T?N:-N),K+N,G)),F(new w(Z+(T?N:-N),K-N,k),new w(Z+(T?-N:N),K-N,G))}}let R=[-1.46,0,1.46];for(let y of R){let k=W8.height-(K+N),G=new A(new s0(0.014,0.014,k,8),Q.darkMetal);G.position.set(Z,K+N+k/2,y),$.add(G);let T=new A(new s(0.18,0.025,0.18),Q.darkMetal);T.position.set(Z,W8.height-0.014,y),$.add(T)}let B=oU(0.24,0.22,0.94,0.48,0.44),M=[Q.softboxPlain,Q.softboxHood],L=new w(-4.05,1.32,0),j=[],I=[];function C(y,k=1){let G=Z+k*N,T=K-N,x=new x0;x.position.set(G,T,y),$.add(x);let{group:b,pinTipY:p}=VE(Q,E);if(k<0)b.rotation.y=Math.PI;x.add(b);let u=T+p-0.16,m=new w(G,u,y),e=new w().subVectors(L,m),n=Math.hypot(e.x,e.z),Q0=Math.atan2(e.x,e.z),q0=Math.atan2(-e.y,n),R0=new x0;R0.position.set(0,p,0),R0.rotation.y=Q0,x.add(R0);let A0=new A(new s0(0.019,0.022,0.072,14),Q.darkMetal);A0.position.set(0,0.018,0),R0.add(A0);let i=new A(new s0(0.005,0.005,0.045,8),Q.aluminum);i.rotation.z=Math.PI/2,i.position.set(0.024,0.022,0),R0.add(i);let Y0=new A(new s(0.012,0.036,0.014),Q.darkMetal);Y0.position.set(0.046,0.022,0),R0.add(Y0);let M0=new A(new s(0.31,0.026,0.034),Q.darkMetal);M0.position.set(0,-0.022,0),M0.castShadow=!0,R0.add(M0);for(let c of[-1,1]){let d=new A(new s(0.024,0.165,0.034),Q.darkMetal);d.position.set(c*0.145,-0.095,0),d.castShadow=!0,R0.add(d);let z0=new A(new s0(0.024,0.024,0.02,14),Q.aluminum);if(z0.rotation.z=Math.PI/2,z0.position.set(c*0.164,-0.16,0),R0.add(z0),c===1){let U0=new A(new s(0.014,0.068,0.018),Q.darkMetal);U0.position.set(0.18,-0.175,-0.018),U0.rotation.x=0.5,R0.add(U0)}}let V0=new x0;V0.position.set(0,-0.16,0),V0.rotation.x=q0,R0.add(V0);let X0=new A(new s0(0.11,0.118,0.28,18),Q.darkMetal);X0.rotation.x=Math.PI/2,X0.position.set(0,0,-0.02),X0.castShadow=!0,V0.add(X0);let W0=new A(new s0(0.125,0.125,0.04,18),Q.aluminum);W0.rotation.x=Math.PI/2,W0.position.set(0,0,0.11),V0.add(W0);let v0=new A(new s0(0.082,0.102,0.055,16),Q.aluminum);v0.rotation.x=Math.PI/2,v0.position.set(0,0,-0.175),V0.add(v0);let y0=new A(new W6(0.052,0.008,8,16,Math.PI),Q.darkMetal);y0.position.set(0,0.095,-0.11),y0.rotation.y=Math.PI/2,V0.add(y0);let r=new A(B,M);r.position.set(0,0,0.34),r.castShadow=!0,V0.add(r);let N0=new A(new X8(0.88,0.43),Q.softboxDiffuser);N0.position.set(0,0,0.545),V0.add(N0),j.push(N0);let P=new d9([new w(-k*N*0.2,2*N,0.08),new w(0.06*k,N,0.11),new w(0.08*k,-0.06,0.05),new w(0,p-0.03,0)]),k0=new A(new l9(P,18,0.0038,6,!1),Q.aluminum);x.add(k0);let $0=e.clone().normalize();I.push(m.clone().addScaledVector($0,0.56))}return C(1.32,1),C(-1.32,-1),{diffuserMeshes:j,lampPositions:I,stageAimCenter:L}}function GE(J,Q,$){let Z=new x0;Z.name="WallMountedSquareSoftbox",J.add(Z);let K=W8.width/2,U=W8.bevelStartZ- -K,Y=W8.height-W8.eaveHeight,X=Math.atan2(Y,U),q=0.78,N=2.45,E=-K+q*U,W=W8.eaveHeight+q*Y,O=-Math.cos(X),D=Math.sin(X),F=0.14,V=new x0;V.position.set(N,W,E),V.rotation.x=-X,Z.add(V);let H=new A(new s(0.16,0.016,0.26),Q.darkMetal);H.position.set(0,-0.01,0),H.castShadow=!0,H.receiveShadow=!0,V.add(H);let R=new s0(0.007,0.007,0.014,6);for(let d of[-0.055,0.055])for(let z0 of[-0.095,0.095]){let U0=new A(R,Q.aluminum);U0.position.set(d,-0.02,z0),V.add(U0)}let B=new A(new s(0.036,F,0.036),Q.darkMetal);B.position.set(0,-0.01-F/2,0),B.castShadow=!0,V.add(B);let M=new w(0,-0.012,0.095),L=new w(0,-0.1,0),j=new w().subVectors(L,M),I=new A(new s(0.024,j.length(),0.024),Q.darkMetal);I.position.copy(M).add(L).multiplyScalar(0.5),I.quaternion.setFromUnitVectors(new w(0,1,0),j.clone().normalize()),I.castShadow=!0,V.add(I);let C=W+O*F,y=E+D*F,k=new A(new s(0.044,0.044,0.044),Q.darkMetal);k.position.set(N,C,y),Z.add(k);let G=0.065,T=C-0.022,x=T-G,b=new A(new s0(0.0095,0.0095,G,12),Q.aluminum);b.position.set(N,T-G/2,y),b.castShadow=!0,Z.add(b);let p=new A(new s0(0.013,0.013,0.012,12),Q.darkMetal);p.position.set(N,T-0.016,y),Z.add(p);let u=y,m=x-0.14,e=new w(N,m,u),n=new w(-1.05,1.1,0.15),Q0=new w().subVectors(n,e),q0=Math.hypot(Q0.x,Q0.z),R0=Math.atan2(Q0.x,Q0.z),A0=Math.atan2(-Q0.y,q0),i=new x0;i.position.set(N,x,u),i.rotation.y=R0,Z.add(i);let Y0=new A(new s0(0.019,0.022,0.072,14),Q.darkMetal);Y0.position.set(0,0.018,0),i.add(Y0);let M0=new A(new s0(0.005,0.005,0.045,8),Q.aluminum);M0.rotation.z=Math.PI/2,M0.position.set(0.024,0.022,0),i.add(M0);let V0=new A(new s(0.012,0.036,0.014),Q.darkMetal);V0.position.set(0.046,0.022,0),i.add(V0);let X0=new A(new s(0.31,0.026,0.034),Q.darkMetal);X0.position.set(0,-0.022,0),X0.castShadow=!0,i.add(X0);for(let d of[-1,1]){let z0=new A(new s(0.024,0.145,0.034),Q.darkMetal);z0.position.set(d*0.145,-0.088,0),z0.castShadow=!0,i.add(z0);let U0=new A(new s0(0.024,0.024,0.02,14),Q.aluminum);if(U0.rotation.z=Math.PI/2,U0.position.set(d*0.164,-0.14,0),i.add(U0),d===1){let H0=new A(new s(0.014,0.068,0.018),Q.darkMetal);H0.position.set(0.18,-0.155,-0.018),H0.rotation.x=0.5,i.add(H0)}}let W0=new x0;W0.position.set(0,-0.14,0),W0.rotation.x=A0,i.add(W0);let v0=new A(new s0(0.11,0.118,0.28,18),Q.darkMetal);v0.rotation.x=Math.PI/2,v0.position.set(0,0,-0.02),v0.castShadow=!0,W0.add(v0);let y0=new A(new s0(0.125,0.125,0.04,18),Q.aluminum);y0.rotation.x=Math.PI/2,y0.position.set(0,0,0.11),W0.add(y0);let r=new A(new s0(0.082,0.102,0.055,16),Q.aluminum);r.rotation.x=Math.PI/2,r.position.set(0,0,-0.175),W0.add(r);let N0=new A(new W6(0.052,0.008,8,16,Math.PI),Q.darkMetal);N0.position.set(0,0.095,-0.11),N0.rotation.y=Math.PI/2,W0.add(N0);let P=oU(0.22,0.22,0.62,0.62,0.42),k0=new A(P,[Q.softboxPlain,Q.softboxHood]);k0.position.set(0,0,0.33),k0.castShadow=!0,W0.add(k0);let $0=new A(new X8(0.57,0.57),Q.softboxDiffuser);$0.position.set(0,0,0.525),W0.add($0),$.diffuserMeshes.push($0);let c=Q0.clone().normalize();$.wallSpotInfo={pos:e.clone().addScaledVector(c,0.54),target:new w(-1.05,0.55,0.15)}}function kE(J,Q){let $=new x0;$.name="SuspendedPASpeakers",J.add($);let Z=new _8;Z.moveTo(-0.17,-0.13),Z.lineTo(0.17,-0.175),Z.lineTo(0.17,0.175),Z.lineTo(-0.17,0.13),Z.closePath();let K=0.56,U=new K9(Z,{depth:K,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});U.translate(0,0,-K/2);function Y(){let N=new x0,E=W8.height-3.28,W=0.23,O=Math.max(0.05,E-0.23-0.015),D=new A(new s0(0.017,0.017,O,10),Q.darkMetal);D.position.set(0,0.23+O/2,0),N.add(D);let F=new A(new s(0.16,0.022,0.16),Q.darkMetal);F.position.set(0,E-0.014,0),N.add(F);let V=new A(new s(0.032,0.022,K+0.09),Q.darkMetal);V.position.set(0,0.23,0),N.add(V);for(let M of[-1,1]){let L=new A(new s(0.032,0.25,0.02),Q.darkMetal);L.position.set(0,0.10500000000000001,M*(K/2+0.038)),N.add(L);let j=new A(new s0(0.015,0.015,0.028,10),Q.darkMetal);j.rotation.x=Math.PI/2,j.position.set(0,0,M*(K/2+0.032)),N.add(j)}let H=new x0;H.rotation.z=-0.22,N.add(H);let R=new A(U,Q.paCabinet);R.castShadow=!0,R.receiveShadow=!0,H.add(R);let B=new A(new s(0.014,0.325,K-0.025),Q.paGrille);return B.position.set(0.18,0,0),H.add(B),N}let X=Y();X.position.set(-2.45,3.28,1.38),X.rotation.y=-0.16,$.add(X);let q=Y();q.position.set(-2.45,3.28,-1.38),q.rotation.y=0.16,$.add(q)}function zE(J,Q){let $=new x0;$.name="CeilingLEDs",J.add($);let Z=[],K=[{x:-3.95,z:0,len:1.15},{x:-1.45,z:0,len:1.05},{x:1.45,z:0,len:1.18},{x:3.75,z:0,len:1.18}];for(let U of K){let Y=new x0;Y.position.set(U.x,W8.height-0.032,U.z);let X=new A(new s(U.len+0.08,0.028,0.09),Q.darkMetal);X.position.y=0.014,Y.add(X);let q=new A(new s(U.len,0.028,0.068),Q.ledTube);q.position.y=-0.008,Y.add(q),Z.push(q);for(let N of[-1,1]){let E=new A(new s(0.03,0.04,0.094),Q.aluminum);E.position.set(N*(U.len/2+0.02),0.004,0),Y.add(E)}$.add(Y)}return{tubeMeshes:Z,fixturePositions:K}}function _E(J,Q=0){let $=new x0,Z=2.28,K=0.45,U=0.42,Y=0.032,X=new A(new s(0.42,0.055,2.28),J.pewSeat);X.position.set(0,0.45,0),X.castShadow=!0,X.receiveShadow=!0,$.add(X);let q=new A(new s(0.39,0.016,2.25),J.pewSeat);q.position.set(0,0.481,0),$.add(q);let N=-0.17,E=new x0;E.position.set(0.245,0.72,0),E.rotation.z=N;let W=J.pewWood,O=new s(0.036,0.165,2.2399999999999998),D=new s(0.036,0.155,2.2399999999999998);for(let B of[O,D]){let M=B.attributes.uv;for(let L=0;L<M.count;L++)M.setXY(L,M.getX(L)+Q*0.17,M.getY(L)+Q*0.23);M.needsUpdate=!0}let F=new A(O,W);F.position.set(0,0.095,0),F.castShadow=!0,F.receiveShadow=!0,E.add(F);let V=new A(D,W);V.position.set(0,-0.085,0),V.castShadow=!0,V.receiveShadow=!0,E.add(V);for(let B of[-1.1219999999999999,1.1219999999999999]){let M=new A(new s(0.044,0.44,0.03),J.pewMetal);M.position.set(0.004,-0.02,B),M.castShadow=!0,E.add(M)}$.add(E);let H=[-1.0799999999999998,0,1.0799999999999998];for(let B of H){let M=new A(new s(0.032,0.45,0.032),J.pewMetal);M.position.set(-0.16999999999999998,0.225,B),M.castShadow=!0,$.add(M);let L=new A(new s(0.032,0.47000000000000003,0.032),J.pewMetal);L.position.set(0.19,0.225,B),L.rotation.z=-0.08,L.castShadow=!0,$.add(L);let j=new A(new s(0.39999999999999997,0.032,0.032),J.pewMetal);j.position.set(0.01,0.41200000000000003,B),$.add(j);let I=new A(new s(0.39999999999999997,0.022,0.022),J.pewMetal);I.position.set(0.01,0.14,B),$.add(I)}let R=new A(new s(0.024,0.024,2.1599999999999997),J.pewMetal);return R.position.set(0.04,0.14,0),$.add(R),$}function IE(J,Q){let $=new x0;$.name="SeatingPews",J.add($);let Z=5,K=0.5,U=0.96,Y=[1.58,-1.58],X=0;for(let q=0;q<Z;q++){let N=K+q*U;for(let E=0;E<Y.length;E++){let W=_E(Q,X++);W.position.set(N,0.002,Y[E]),$.add(W)}}}function BE(J,Q,$,Z,K){let U=new a6(14477024,1975840,0.42);Q.add(U);let Y=new c9(16774374,1.35);Y.position.set(9.5,11.5,10.5),Y.castShadow=!0,Y.shadow.mapSize.set(2048,2048),Y.shadow.camera.near=2,Y.shadow.camera.far=34,Y.shadow.camera.left=-9.5,Y.shadow.camera.right=9.5,Y.shadow.camera.top=9.5,Y.shadow.camera.bottom=-9.5,Y.shadow.bias=-0.0004,Y.shadow.normalBias=0.025,Q.add(Y);let X=new c9(13359332,0.36);X.position.set(-8,6.5,-9),Q.add(X);let q=[],N=$.stageAimCenter||new w(-4.05,1,0);if($.lampPositions.forEach((D)=>{let F=new w9(16773596,44,16,Math.PI/3.1,0.65,1.45);F.position.copy(D),F.target.position.set(N.x,0.72,N.z),F.castShadow=!0,F.shadow.mapSize.set(1024,1024),F.shadow.bias=-0.0006,F.shadow.normalBias=0.02,F.userData.baseIntensity=44,Q.add(F),Q.add(F.target),q.push(F)}),$.wallSpotInfo){let D=new w9(16773596,38,16,Math.PI/3.1,0.65,1.45);D.position.copy($.wallSpotInfo.pos),D.target.position.copy($.wallSpotInfo.target),D.castShadow=!0,D.shadow.mapSize.set(1024,1024),D.shadow.bias=-0.0006,D.shadow.normalBias=0.02,D.userData.baseIntensity=38,Q.add(D),Q.add(D.target),q.push(D)}let E=[],W=[{x:-3.95,y:W8.height-0.22,z:0,intensity:9},{x:-1.45,y:W8.height-0.22,z:0,intensity:11.5},{x:1.45,y:W8.height-0.22,z:0,intensity:12.5},{x:3.75,y:W8.height-0.22,z:0,intensity:11.5}];for(let D of W){let F=new A9(16185596,D.intensity,13.5,1.6);F.position.set(D.x,D.y,D.z),F.userData.baseIntensity=D.intensity,Q.add(F),E.push(F)}let O=new A9(14477536,2.8,3.6,1.8);return O.position.set(K.crossPosition.x+0.35,K.crossPosition.y+0.15,K.crossPosition.z),Q.add(O),{hemiLight:U,studioKey:Y,studioRim:X,softboxLights:q,ceilingLights:E,crossLight:O}}var aU={id:"hall-1",name:"Камерный зал",shortName:"Зал 1",subtitle:"Архитектурный разрез · масштаб 1:1",meta:"10.8×6.5×3.6 м · сцена, ферма, скамьи",badge:"01",iconType:"chamber",fogDensity:0.022,controls:{minDistance:1.6,maxDistance:28},defaultPreset:"hero",cameraPresets:{hero:{label:"Как на фото",pos:new w(12.2,3.05,11.9),target:new w(-0.2,1.38,-0.25),fov:33},wide_rear:{label:"Камера сзади",pos:new w(4.85,1.86,0),target:new w(-3.4,1.82,0),fov:38},right_wall:{label:"Правая стена",pos:new w(2.45,1.98,-2.94),target:new w(-3.65,1.78,0.12),fov:45},stage:{label:"Сцена",pos:new w(2.8,1.88,2.55),target:new w(-4.1,1.65,0),fov:35},truss:{label:"Ферма и свет",pos:new w(2.65,2.88,1.55),target:new w(-1.15,3.08,0),fov:38},top:{label:"Вид сверху",pos:new w(1.5,13,5.4),target:new w(-0.3,0.5,0),fov:33},side_cutaway:{label:"Разрез сбоку",fullWidth:!0,pos:new w(0,1.82,18),target:new w(0,1.66,0),fov:28}},moods:{studio:{exposure:1.08,envIntensity:0.34,hemi:0.44,studioKey:1.38,studioRim:0.38,softboxMult:1,ceilingMult:1,crossMult:1},worship:{exposure:0.98,envIntensity:0.18,hemi:0.2,studioKey:0.58,studioRim:0.24,softboxMult:1.45,ceilingMult:0.28,crossMult:1.8},inspect:{exposure:1.28,envIntensity:0.62,hemi:0.82,studioKey:1.95,studioRim:0.72,softboxMult:1.15,ceilingMult:1.35,crossMult:1.1}},toggles:[{key:"ceiling",label:"Потолочные LED-лампы",defaultValue:!1},{key:"softboxes",label:"Софтбоксы сцены",defaultValue:!0},{key:"crossGlow",label:"Подсветка креста",defaultValue:!0}],build(J){let Q=OE(J),{root:$,lights:Z,materials:K,leftWallGroup:U}=Q;return{root:$,lights:Z,materials:K,applyLighting(Y,X){let q=Boolean(X.ceiling),N=Boolean(X.softboxes),E=Boolean(X.crossGlow);Z.hemiLight.intensity=Y.hemi,Z.studioKey.intensity=Y.studioKey,Z.studioRim.intensity=Y.studioRim,Z.softboxLights.forEach((W)=>{let O=W.userData.baseIntensity||44;W.visible=N,W.intensity=N?O*Y.softboxMult:0}),K.softboxDiffuser.emissiveIntensity=N?2.2*Y.softboxMult:0.04,Z.ceilingLights.forEach((W)=>{W.visible=q,W.intensity=q?W.userData.baseIntensity*Y.ceilingMult:0}),K.ledTube.emissiveIntensity=q?3.4*Math.max(0.45,Y.ceilingMult):0.06,Z.crossLight.visible=E,Z.crossLight.intensity=E?2.8*Y.crossMult:0,K.crossGlow.emissiveIntensity=E?0.9*Y.crossMult:0},updateVisibility(Y){if(U)U.visible=Y.z<W8.width/2-0.02&&Y.x<W8.length/2+0.15&&Y.y<W8.height+0.1},dispose(){eJ($)}}}};var T9={length:19.2,width:9,backstageEndX:-3.4,prosceniumFrontX:-2.85,stageApronEndX:-0.85,auditoriumHeight:5.2,backstageHeight:6.7,stageHeight:1.05,wallThick:0.36,plinthHeight:0.32,plinthOverhang:0.32};function YZ(J,Q,$,Z){let K=Z/2,U=new Q6;return U.moveTo(J-K,Q),U.lineTo(J-K,$),U.lineTo(J+K,$),U.lineTo(J+K,Q),U.closePath(),U}function M6(J,Q,$,Z,K){let U=J.attributes.position,Y=J.attributes.uv;for(let X=0;X<U.count;X++)Y.setXY(X,(U.getX(X)-Q)/$,(U.getY(X)-Z)/K);Y.needsUpdate=!0}function rU(J,Q,$,Z,K=28,U=!1){let Y=Z-$,X=(Q*Q+Y*Y)/(2*Y),q=Z-X;for(let N=0;N<=K;N++){let E=U?1-N/K:N/K,W=-Q+E*(2*Q),O=q+Math.sqrt(Math.max(0,X*X-W*W));J.lineTo(W,O)}}function LE(){let J=new x0;J.name="AuditoriumHallDiorama";let Q=JQ(),$=QQ(),Z=mU(),K=dU(),U=uU(),Y=lU(),X=UZ(),q=cU(),N=sU(),E=nU(),W=UZ();W.repeat.set(3,2);let O={birch:new S0({map:Q.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new S0({map:Q.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new S0({color:1447961,roughness:0.88,metalness:0.05}),mintWall:new S0({map:Z,color:15398124,roughness:0.92,metalness:0.02}),creamPlaster:new S0({map:U,color:15460054,roughness:0.94,metalness:0.01}),rawConcrete:new S0({map:K,color:14670802,roughness:0.95,metalness:0.02}),agedCeiling:new S0({map:U,color:16777215,roughness:0.95,metalness:0.01}),greenTimberCeiling:new S0({map:Y,color:16777215,roughness:0.82,metalness:0.04}),floorboards:new S0({map:X,color:16051941,roughness:0.78,metalness:0.03}),stageWood:new S0({map:W,color:14077890,roughness:0.86,metalness:0.02}),blackCarpet:new S0({map:q.map,bumpMap:q.bumpMap,bumpScale:0.014,color:16777215,roughness:0.92,metalness:0}),stepTrim:new S0({color:2500907,roughness:0.62,metalness:0.18}),windowFrame:new S0({color:6443070,roughness:0.82,metalness:0.04}),creamDoor:new S0({map:Q.map,color:14208440,roughness:0.74,metalness:0.03}),windowLight:new S0({color:16775402,emissive:16773076,emissiveIntensity:2.35,roughness:0.2,side:S8}),doorLight:new S0({color:16775920,emissive:16771524,emissiveIntensity:2.6,roughness:0.2,side:S8}),darkMetal:new S0({color:1777185,roughness:0.46,metalness:0.72}),aluminum:new S0({color:13159890,roughness:0.3,metalness:0.84}),darkWood:new S0({map:E,color:16777215,roughness:0.42,metalness:0.05}),lightTimber:new S0({map:Q.map,color:13151885,roughness:0.72,metalness:0.02}),boothGlass:new S0({color:1450534,roughness:0.12,metalness:0.35,transparent:!0,opacity:0.42}),foliage:new S0({map:N.map,bumpMap:N.bumpMap,bumpScale:0.035,color:16777215,roughness:0.92,metalness:0}),whitePlastic:new S0({color:15461094,roughness:0.55,metalness:0.05}),festoonBulb:new S0({color:16776694,emissive:16771266,emissiveIntensity:2.6,roughness:0.2}),curtainValance:new S0({color:3090726,roughness:0.94,metalness:0}),foyerDark:new S0({color:1315602,roughness:0.95,metalness:0}),yellowStand:new S0({color:13345070,roughness:0.48,metalness:0.35}),diffuserWhite:new S0({color:14212320,roughness:0.65,metalness:0.05,side:S8}),pianoKeyWhite:new S0({color:15921128,roughness:0.25,metalness:0.02}),pianoKeyBlack:new S0({color:1775895,roughness:0.35,metalness:0.08}),utilityBin:new S0({color:9473668,roughness:0.68,metalness:0.04}),brass:new S0({color:13215316,roughness:0.32,metalness:0.85}),studioFloor:new S0({map:$,color:16777215,roughness:0.9,metalness:0.04})},D=new A(new u9(65,64),O.studioFloor);D.rotation.x=-Math.PI/2,D.position.y=-(T9.plinthHeight+0.1),D.receiveShadow=!0,J.add(D);let{leftWallGroup:F,rearWallGroup:V,roofGroup:H}=CE(J,O);PE(J,O);let R=wE(J,O);AE(J,O);let B=TE(J,O);Q7(B,[]),Q7(H,[]),Q7(J,[F,V,H,B]);let M=SE(J,R);return{root:J,lights:M,materials:O,leftWallGroup:F,rearWallGroup:V,roofGroup:H,propsGroup:B}}function CE(J,Q){let{length:$,width:Z,backstageEndX:K,prosceniumFrontX:U,auditoriumHeight:Y,backstageHeight:X,stageHeight:q,wallThick:N,plinthHeight:E,plinthOverhang:W}=T9,O=$/2,D=Z/2,F=new x0;F.name="Hall2Shell",J.add(F);let V=new A(new s($+2*(N+W),E,Z+2*(N+W)),Q.birch);V.position.set(0,-E/2-0.1,0),V.castShadow=!0,V.receiveShadow=!0,F.add(V);let H=new A(new s($+2*N,0.12,Z+2*N),Q.birchDarker);H.position.set(0,-0.06,0),H.castShadow=!0,H.receiveShadow=!0,F.add(H);let R=O-U,B=new A(new X8(R,Z),Q.floorboards);B.rotation.x=-Math.PI/2,B.position.set((U+O)/2,0.003,0),B.receiveShadow=!0,F.add(B);let M=new A(new s($+N,0.09,N),Q.birch);M.position.set(-N/2,0.045,D+N/2),M.castShadow=!0,M.receiveShadow=!0,F.add(M);let L=new A(new s(N,0.09,Z+2*N),Q.birch);L.position.set(O+N/2,0.045,0),L.castShadow=!0,L.receiveShadow=!0,F.add(L);let j=new A(new s(N,X+N,Z+2*N),Q.exteriorShell);j.position.set(-O-N/2,(X+N)/2,0),j.castShadow=!0,j.receiveShadow=!0,F.add(j);let I=new A(new X8(Z,X-q),Q.rawConcrete);I.rotation.y=Math.PI/2,I.position.set(-O+0.006,q+(X-q)/2,0),I.receiveShadow=!0,F.add(I);let C=new A(new s(N+0.01,X+N,0.04),Q.birch);C.position.set(-O-N/2,(X+N)/2,D+N-0.015),C.castShadow=!0,C.receiveShadow=!0,F.add(C);let y=new A(new s(0.04,X+N,N+0.01),Q.birch);y.position.set(-O-0.015,(X+N)/2,D+N/2),y.castShadow=!0,y.receiveShadow=!0,F.add(y);let k=[-8.25,-6.5,-4.75],G=0.98,T=2.05,x=4.2,b=new _8;b.moveTo(-O-N,0),b.lineTo(0.8,0),b.lineTo(0.8,3.95),b.lineTo(2.9,3.95),b.lineTo(2.9,0),b.lineTo(O,0),b.lineTo(O,Y+N),b.lineTo(U,Y+N),b.lineTo(U,X+N),b.lineTo(-O-N,X+N),b.closePath();for(let m0 of k)b.holes.push(YZ(m0,T,x,G));let p=new K9(b,{depth:N,bevelEnabled:!1}),u=new A(p,Q.exteriorShell);u.position.set(0,0,-D-N),u.castShadow=!0,u.receiveShadow=!0,F.add(u);let m=new _8;m.moveTo(-O,q),m.lineTo(K,q),m.lineTo(K,X),m.lineTo(-O,X),m.closePath();for(let m0 of k)m.holes.push(YZ(m0,T,x,G));let e=new r8(m);M6(e,-O,K- -O,q,X-q);let n=new A(e,Q.rawConcrete);n.position.set(0,0,-D+0.006),n.receiveShadow=!0,F.add(n);let Q0=new _8;Q0.moveTo(U,0),Q0.lineTo(0.8,0),Q0.lineTo(0.8,3.95),Q0.lineTo(2.9,3.95),Q0.lineTo(2.9,0),Q0.lineTo(O,0),Q0.lineTo(O,Y),Q0.lineTo(U,Y),Q0.closePath();let q0=new r8(Q0);M6(q0,U,R,0,Y);let R0=new A(q0,Q.mintWall);R0.position.set(0,0,-D+0.006),R0.receiveShadow=!0,F.add(R0);function A0(m0,e0,_,v){let l=x-T,o=(T+x)/2,h=N-0.02,E0=_+v*(h/2),_0=new A(new s(G+0.02,0.04,h),Q.rawConcrete);_0.position.set(e0,T+0.015,E0),_0.receiveShadow=!0,m0.add(_0);let T0=new A(new s(G+0.02,0.04,h),Q.rawConcrete);T0.position.set(e0,x-0.015,E0),m0.add(T0);for(let z8 of[-1,1]){let J8=new A(new s(0.04,l,h),Q.rawConcrete);J8.position.set(e0+z8*(G/2-0.015),o,E0),J8.receiveShadow=!0,m0.add(J8)}let w0=_+v*(N-0.1),p0=0.055,u0=new A(new s(G,p0,0.07),Q.windowFrame);u0.position.set(e0,x-p0/2,w0),m0.add(u0);let h0=new A(new s(G,p0,0.07),Q.windowFrame);h0.position.set(e0,T+p0/2,w0),m0.add(h0);for(let z8 of[-1,1]){let J8=new A(new s(p0,l,0.07),Q.windowFrame);J8.position.set(e0+z8*(G/2-p0/2),o,w0),m0.add(J8)}let $8=3.55,U8=new A(new s(G-0.08,0.05,0.06),Q.windowFrame);U8.position.set(e0,$8,w0),m0.add(U8);let G8=$8-T,V8=new A(new s(0.045,G8,0.055),Q.windowFrame);V8.position.set(e0,T+G8/2,w0),m0.add(V8);let Z8=new A(new s(G-0.08,0.032,0.045),Q.windowFrame);Z8.position.set(e0,2.8,w0),m0.add(Z8);let g0=new A(new X8(G-0.02,l-0.02),Q.windowLight);if(g0.position.set(e0,o,_+v*(N-0.03)),v>0)g0.rotation.y=Math.PI;m0.add(g0)}for(let m0 of k)A0(F,m0,-D,-1);let i=0.8,Y0=2.9,M0=Y0-i,V0=(i+Y0)/2,X0=3.95,W0=2.45,v0=N;for(let m0 of[i+0.015,Y0-0.015]){let e0=new A(new s(0.03,X0,v0),Q.mintWall);e0.position.set(m0,X0/2,-D-v0/2),e0.receiveShadow=!0,F.add(e0)}let y0=new A(new s(M0,0.03,v0),Q.mintWall);y0.position.set(V0,X0-0.015,-D-v0/2),F.add(y0);let r=new A(new X8(M0,X0-W0),Q.mintWall);r.position.set(V0,W0+(X0-W0)/2,-D-0.28),r.receiveShadow=!0,F.add(r);let N0=new A(new X8(M0-0.06,W0-0.04),Q.doorLight);N0.position.set(V0,W0/2,-D-N+0.01),F.add(N0);let P=-D-0.28,k0=new A(new s(M0,0.07,0.09),Q.windowFrame);k0.position.set(V0,W0,P),F.add(k0);for(let m0 of[i+0.04,Y0-0.04]){let e0=new A(new s(0.06,W0,0.09),Q.windowFrame);e0.position.set(m0,W0/2,P),F.add(e0)}let $0=(M0-0.14)/2,c=new A(new s($0,W0-0.05,0.05),Q.creamDoor);c.position.set(i+0.07+$0/2,(W0-0.05)/2,P+0.01),c.castShadow=!0,c.receiveShadow=!0,F.add(c);for(let m0 of[0.55,1.35,2.05]){let e0=new A(new s($0-0.14,0.09,0.025),Q.birchDarker);e0.position.set(i+0.07+$0/2,m0,P+0.036),F.add(e0)}let d=new x0;d.position.set(Y0-0.07,0,P+0.01),d.rotation.y=0.55;let z0=new A(new s($0,W0-0.05,0.05),Q.creamDoor);z0.position.set(-$0/2,(W0-0.05)/2,0),z0.castShadow=!0,z0.receiveShadow=!0,d.add(z0);for(let m0 of[0.55,1.35,2.05]){let e0=new A(new s($0-0.14,0.09,0.025),Q.birchDarker);e0.position.set(-$0/2,m0,0.026),d.add(e0)}F.add(d);let U0=U-K,H0=2.95,S=4.02,z=4.58,g=new _8;g.moveTo(-D,q),g.lineTo(D,q),g.lineTo(D,X),g.lineTo(-D,X),g.closePath();let J0=new Q6;J0.moveTo(-H0,q),J0.lineTo(-H0,S),rU(J0,H0,S,z,28,!1),J0.lineTo(H0,q),J0.closePath(),g.holes.push(J0);let K0=new K9(g,{depth:U0,bevelEnabled:!1});K0.rotateY(Math.PI/2);let a=K0.attributes.position,b0=K0.attributes.uv;for(let m0=0;m0<a.count;m0++)b0.setXY(m0,(a.getZ(m0)+D)/Z,(a.getY(m0)-q)/(X-q));b0.needsUpdate=!0;let G0=new A(K0,Q.rawConcrete);G0.position.set(K,0,0),G0.castShadow=!0,G0.receiveShadow=!0,F.add(G0);for(let m0 of[-D,H0]){let e0=D-H0,_=new _8;_.moveTo(m0,q),_.lineTo(m0+e0,q),_.lineTo(m0+e0,Y),_.lineTo(m0,Y),_.closePath();let v=new r8(_);M6(v,-D,Z,q,Y-q),v.rotateY(Math.PI/2);let l=new A(v,Q.mintWall);l.position.set(U+0.006,0,0),l.receiveShadow=!0,F.add(l)}let B0=new _8;B0.moveTo(-H0,S),rU(B0,H0,S,z,28,!1),B0.lineTo(H0,Y),B0.lineTo(-H0,Y),B0.closePath();let d0=new r8(B0);M6(d0,-H0,H0*2,S,Y-S),d0.rotateY(Math.PI/2);let F0=new A(d0,Q.creamPlaster);F0.position.set(U+0.006,0,0),F0.receiveShadow=!0,F.add(F0);let P0=new A(new X8(Z+2*N,X+N-Y),Q.exteriorShell);P0.rotation.y=Math.PI/2,P0.position.set(U+0.004,Y+(X+N-Y)/2,0),P0.castShadow=!0,P0.receiveShadow=!0,F.add(P0);let n0=new A(new s(U0,X-q+N,N),Q.birch);n0.position.set((K+U)/2,q+(X-q+N)/2,D+N/2),n0.castShadow=!0,n0.receiveShadow=!0,F.add(n0);let f0=new x0;f0.name="Hall2RoofCutaway",F.add(f0);let j0=U-(-O-N),l0=new A(new s(j0,N,Z+2*N),Q.exteriorShell);l0.position.set((-O-N+U)/2,X+N/2,0),l0.castShadow=!0,l0.receiveShadow=!0,f0.add(l0);let o0=K- -O,O8=new A(new X8(o0,Z),Q.greenTimberCeiling);O8.rotation.x=Math.PI/2,O8.position.set((-O+K)/2,X-0.005,0),O8.receiveShadow=!0,f0.add(O8);for(let m0 of[-1,1]){let e0=K- -O-0.25,_=new A(new s0(0.036,0.036,e0,12),Q.darkMetal);_.rotation.z=Math.PI/2,_.position.set((-O+K)/2,5.75,m0*4.28),_.castShadow=!0,F.add(_);for(let v of[-8.8,-6.5,-4.1]){let l=new A(new s(0.04,0.08,0.24),Q.darkMetal);l.position.set(v,5.75,m0*4.38),F.add(l)}}let f=new A(new s(R,N,Z+2*N),Q.exteriorShell);f.position.set((U+O)/2,Y+N/2,0),f.castShadow=!0,f.receiveShadow=!0,f0.add(f);let O0=new A(new X8(R,Z),Q.agedCeiling);O0.rotation.x=Math.PI/2,O0.position.set((U+O)/2,Y-0.005,0),O0.receiveShadow=!0,f0.add(O0);let t=new A(new s(j0+0.012,N+0.008,0.04),Q.birch);t.position.set((-O-N+U)/2,X+N/2,D+N-0.014),t.castShadow=!0,t.receiveShadow=!0,f0.add(t);let Z0=new A(new s(0.04,X-Y+N+0.008,0.04),Q.birch);Z0.position.set(U-0.014,Y+(X-Y+N)/2,D+N-0.014),Z0.castShadow=!0,Z0.receiveShadow=!0,f0.add(Z0);let L0=new A(new s(R+0.012,N+0.008,0.04),Q.birch);L0.position.set((U+O)/2,Y+N/2,D+N-0.014),L0.castShadow=!0,L0.receiveShadow=!0,f0.add(L0);let C0=new A(new s(R,0.03,N),Q.birchDarker);C0.position.set((U+O)/2,Y+0.005,D+N/2),f0.add(C0);let c0=new A(new s(0.04,N+0.008,Z+2*N+0.012),Q.birch);c0.position.set(O-0.012,Y+N/2,0),c0.castShadow=!0,c0.receiveShadow=!0,f0.add(c0);let H8=new A(new s(0.04,Y+N,N+0.008),Q.birch);H8.position.set(O-0.012,(Y+N)/2,-D-N/2),H8.castShadow=!0,H8.receiveShadow=!0,F.add(H8);let N8=new x0;N8.name="Hall2SymmetricLeftWall",N8.visible=!1,F.add(N8);let t0=new _8;t0.moveTo(-K,q),t0.lineTo(O,q),t0.lineTo(O,X),t0.lineTo(-K,X),t0.closePath();for(let m0 of k)t0.holes.push(YZ(-m0,T,x,G));let c8=new r8(t0);M6(c8,-K,O- -K,q,X-q),c8.rotateY(Math.PI);let p8=new A(c8,Q.rawConcrete);p8.position.set(0,0,D-0.008),p8.receiveShadow=!0,N8.add(p8);for(let m0 of k)A0(N8,m0,D-0.008,1);let s8=new _8;s8.moveTo(-O,0),s8.lineTo(-4.75,0),s8.lineTo(-4.75,2.15),s8.lineTo(-3.65,2.15),s8.lineTo(-3.65,0),s8.lineTo(-U,0),s8.lineTo(-U,Y),s8.lineTo(-O,Y),s8.closePath();let U9=new r8(s8);M6(U9,-O,R,0,Y),U9.rotateY(Math.PI);let n9=new A(U9,Q.mintWall);n9.position.set(0,0,D-0.008),n9.receiveShadow=!0,N8.add(n9);let G6=new A(new X8(1.08,2.13),Q.windowLight);G6.rotation.y=Math.PI,G6.position.set(4.2,1.07,D+0.16),N8.add(G6);for(let m0 of[3.65,4.75]){let e0=new A(new s(0.04,2.15,0.2),Q.creamPlaster);e0.position.set(m0,1.075,D+0.08),N8.add(e0)}let $7=new A(new s(1.14,0.04,0.2),Q.creamPlaster);$7.position.set(4.2,2.15,D+0.08),N8.add($7);let i9=new A(new s(1.24,0.26,0.08),Q.curtainValance);i9.position.set(4.2,2.08,D-0.06),N8.add(i9);let k6=new A(new s(0.22,0.95,0.09),Q.curtainValance);k6.position.set(3.68,1.65,D-0.065),k6.rotation.z=-0.06,N8.add(k6);let m8=new x0;m8.name="Hall2SymmetricRearWall",m8.visible=!1,F.add(m8);let n8=new _8;n8.moveTo(-D,0),n8.lineTo(-0.85,0),n8.lineTo(-0.85,2.25),n8.lineTo(0.65,2.25),n8.lineTo(0.65,0),n8.lineTo(D,0),n8.lineTo(D,Y),n8.lineTo(-D,Y),n8.closePath();let z6=new r8(n8);M6(z6,-D,Z,0,Y),z6.rotateY(-Math.PI/2);let Z7=new A(z6,Q.mintWall);Z7.position.set(O-0.008,0,0),Z7.receiveShadow=!0,m8.add(Z7);let K7=new A(new X8(2.1,2.45),Q.foyerDark);K7.rotation.y=-Math.PI/2,K7.position.set(O+1.25,1.225,-0.1),m8.add(K7);for(let m0 of[-1.15,0.95]){let e0=new A(new X8(1.3,2.45),Q.foyerDark);e0.rotation.y=m0<0?0:Math.PI,e0.position.set(O+0.62,1.225,m0),m8.add(e0)}let U7=new A(new X8(1.3,2.1),Q.foyerDark);U7.rotation.x=Math.PI/2,U7.position.set(O+0.62,2.45,-0.1),m8.add(U7);let m7=new A(new s(0.03,0.035,Z-0.3),Q.darkMetal);return m7.position.set(O-0.03,2.65,0),m8.add(m7),{leftWallGroup:N8,rearWallGroup:m8,roofGroup:f0}}function PE(J,Q){let{length:$,width:Z,prosceniumFrontX:K,stageApronEndX:U,stageHeight:Y,wallThick:X}=T9,q=$/2,N=Z/2,E=new x0;E.name="Hall2Stage",J.add(E);let W=K- -q,O=new A(new s(W,Y,Z),Q.exteriorShell);O.position.set((-q+K)/2,Y/2,0),O.castShadow=!0,O.receiveShadow=!0,E.add(O);let D=new A(new X8(W,Z),Q.stageWood);D.rotation.x=-Math.PI/2,D.position.set((-q+K)/2,Y+0.003,0),D.receiveShadow=!0,E.add(D);let F=new A(new X8(2.45,6.4),Q.blackCarpet);F.rotation.x=-Math.PI/2,F.position.set(K-1.225,Y+0.006,0),F.receiveShadow=!0,E.add(F);let V=new A(new s(W,Y,X),Q.birchDarker);V.position.set((-q+K)/2,Y/2,N+X/2),V.castShadow=!0,V.receiveShadow=!0,E.add(V);let H=U-K,R=6.04,B=new A(new s(H,Y,R),Q.blackCarpet);B.position.set((K+U)/2,Y/2,0),B.castShadow=!0,B.receiveShadow=!0,E.add(B);let M=new A(new s(0.032,0.032,R+0.01),Q.stepTrim);M.position.set(U-0.005,Y-0.012,0),E.add(M);let L=6,j=Y/L,I=0.28,C=N-3.02;for(let y of[-1,1]){let k=y*(3.02+C/2);for(let G=0;G<L;G++){let T=(G+1)*j,x=U-G*I,b=x-K,p=new A(new s(b,T,C),Q.blackCarpet);p.position.set(K+b/2,T/2,k),p.castShadow=!0,p.receiveShadow=!0,E.add(p);let u=new A(new s(0.024,0.02,C),Q.stepTrim);u.position.set(x-0.008,T-0.008,k),E.add(u)}}}function wE(J,Q){let{width:$,auditoriumHeight:Z}=T9,K=$/2,U=new x0;U.name="Hall2CeilingFixtures",J.add(U);let Y=[-2.1,1.2,4.5,7.8],X=[-3.4,-1.7,0,1.7,3.4],q=Z-0.28,N=0.08,E=new f7(0.055,10,8),W=new s0(0.028,0.032,0.075,10),O=new s0(0.004,0.004,0.14,6);for(let R of Y){let B=[];for(let j=0;j<=16;j++){let I=j/16,C=-K+I*$,y=q-N*Math.sin(I*Math.PI);B.push(new w(R,y,C))}let M=new d9(B),L=new A(new l9(M,24,0.008,6,!1),Q.darkMetal);U.add(L);for(let j of X){let I=(j+K)/$,C=q-N*Math.sin(I*Math.PI),y=new A(O,Q.darkMetal);y.position.set(R,C-0.07,j),U.add(y);let k=new A(W,Q.whitePlastic);k.position.set(R,C-0.155,j),U.add(k);let G=new A(E,Q.festoonBulb);G.position.set(R,C-0.23,j),G.scale.set(0.92,1.15,0.92),U.add(G)}}let D=new x0;D.position.set(3.8,Z,0);let F=new A(new s(0.22,0.025,0.22),Q.darkMetal);F.position.set(0,-0.014,0),D.add(F);let V=new A(new s0(0.018,0.018,0.62,10),Q.darkMetal);V.position.set(0,-0.32,0),V.castShadow=!0,D.add(V);let H=new A(new s(0.24,0.032,0.24),Q.darkMetal);return H.position.set(0,-0.635,0),H.castShadow=!0,D.add(H),U.add(D),{wireXs:Y,bulbY:q-0.34}}function AE(J,Q){let $=new x0;$.name="Hall2OperatorBooth",J.add($);let Z=6.6,K=9.48,U=-4.46,Y=-2.06,X=K-Z,q=Y-U,N=2.52,E=(Z+K)/2,W=(U+Y)/2,O=new A(new s(0.1,1.1,q),Q.darkWood);O.position.set(Z+0.05,0.55,W),O.castShadow=!0,O.receiveShadow=!0,$.add(O);let D=new A(new s(X-0.9,1.1,0.1),Q.darkWood);D.position.set(Z+(X-0.9)/2,0.55,Y-0.05),D.castShadow=!0,D.receiveShadow=!0,$.add(D);for(let C of[Z+0.05,Z+1.15,Z+1.98,K-0.05]){let y=new A(new s(0.1,N,0.1),Q.darkWood);y.position.set(C,N/2,Y-0.05),y.castShadow=!0,$.add(y)}for(let C of[U+0.05,W,Y-0.05]){let y=new A(new s(0.1,N,0.1),Q.darkWood);y.position.set(Z+0.05,N/2,C),y.castShadow=!0,$.add(y)}let F=new A(new s(0.84,2.2,0.08),Q.darkWood);F.position.set(K-0.48,1.1,Y-0.05),F.castShadow=!0,$.add(F);let V=new A(new s(0.025,1.1,q-0.14),Q.boothGlass);V.position.set(Z+0.05,1.65,W),$.add(V);let H=new A(new s(X-1,1.1,0.025),Q.boothGlass);H.position.set(Z+(X-0.9)/2,1.65,Y-0.05),$.add(H);let R=new A(new s(0.12,0.32,q),Q.darkWood);R.position.set(Z+0.05,2.36,W),R.castShadow=!0,$.add(R);let B=new A(new s(X,0.32,0.12),Q.darkWood);B.position.set(E,2.36,Y-0.05),B.castShadow=!0,$.add(B);let M=new A(new s(X+0.08,0.1,q+0.08),Q.darkWood);M.position.set(E,N+0.02,W),M.castShadow=!0,M.receiveShadow=!0,$.add(M);let L=new A(new s(0.62,0.06,q-0.2),Q.lightTimber);L.position.set(Z+0.42,0.98,W),$.add(L);let j=new x0;j.position.set(Z-0.28,0,W+0.42),j.rotation.z=-0.2;let I=2.65;for(let C of[-0.19,0.19]){let y=new A(new s(0.035,I,0.055),Q.aluminum);y.position.set(0,I/2,C),y.castShadow=!0,j.add(y)}for(let C=0;C<8;C++){let y=new A(new s(0.022,0.024,0.36),Q.aluminum);y.position.set(0,0.3+C*0.3,0),j.add(y)}$.add(j)}function $Q(J,Q=1.9){let $=new x0,Z=new A(new s(0.36,0.04,Q),J.darkWood);Z.position.set(0,0.44,0),Z.castShadow=!0,Z.receiveShadow=!0,$.add(Z);let K=new A(new s(0.035,0.34,Q),J.darkWood);K.position.set(-0.18,0.72,0),K.rotation.z=0.1,K.castShadow=!0,$.add(K);for(let U of[-Q/2+0.14,Q/2-0.14]){for(let X of[-0.14,0.14]){let q=new A(new s(0.03,0.44,0.03),J.darkMetal);q.position.set(X,0.22,U),q.castShadow=!0,$.add(q)}let Y=new A(new s(0.03,0.46,0.03),J.darkMetal);Y.position.set(-0.16,0.64,U),$.add(Y)}return $}function XZ(J,Q=2.05,$=J.darkMetal){let Z=new x0,K=new A(new s0(0.016,0.022,Q,8),$);K.position.y=Q/2+0.22,K.castShadow=!0,Z.add(K);for(let U=0;U<3;U++){let Y=U*Math.PI*2/3,X=new A(new s0(0.011,0.011,0.62,6),$);X.position.set(Math.cos(Y)*0.22,0.24,Math.sin(Y)*0.22),X.rotation.z=Math.cos(Y)*0.78,X.rotation.x=-Math.sin(Y)*0.78,X.castShadow=!0,Z.add(X)}return Z}function TE(J,Q){let $=new x0;$.name="Hall2Props",J.add($);let Z=T9.stageHeight,K=new x0;K.position.set(-7.65,Z,0.25);let U=new A(new s(0.16,2.25,2.15),Q.lightTimber);U.position.y=1.125,U.castShadow=!0,U.receiveShadow=!0,K.add(U);let Y=new A(new s(0.22,2.18,2.1),Q.foliage);Y.position.set(0.03,1.12,0),Y.castShadow=!0,Y.receiveShadow=!0,K.add(Y),$.add(K);let X=new x0;X.position.set(-8.1,Z,-1.75);let q=new A(new s(0.46,1.24,1.48),Q.darkWood);q.position.set(-0.08,0.62,0),q.castShadow=!0,q.receiveShadow=!0,X.add(q);let N=new A(new s(0.5,0.04,1.52),Q.darkWood);N.position.set(-0.06,1.26,0),N.castShadow=!0,X.add(N);let E=new A(new s(0.28,0.08,1.46),Q.darkWood);E.position.set(0.24,0.71,0),E.castShadow=!0,X.add(E);let W=new A(new s(0.16,0.025,1.24),Q.pianoKeyWhite);W.position.set(0.26,0.76,0),X.add(W);let O=new A(new s(0.085,0.018,1.18),Q.pianoKeyBlack);O.position.set(0.22,0.778,0),X.add(O);for(let p of[-0.66,0.66]){let u=new A(new s(0.08,0.68,0.08),Q.darkWood);u.position.set(0.32,0.34,p),u.castShadow=!0,X.add(u)}for(let p of[-0.08,0.08]){let u=new A(new s(0.1,0.02,0.03),Q.brass);u.position.set(0.19,0.08,p),X.add(u)}let D=new A(new s(0.4,0.34,0.54),Q.utilityBin);D.position.set(0.55,0.17,0.05),D.castShadow=!0,D.receiveShadow=!0,X.add(D),$.add(X);let F=new x0;F.position.set(-7.8,Z,1.95);let V=new A(new s(0.62,0.04,0.88),Q.lightTimber);V.position.y=0.76,V.castShadow=!0,F.add(V);for(let p of[-0.26,0.26])for(let u of[-0.38,0.38]){let m=new A(new s(0.045,0.76,0.045),Q.lightTimber);m.position.set(p,0.38,u),m.castShadow=!0,F.add(m)}$.add(F);let H=XZ(Q,1.55,Q.yellowStand);H.position.set(-7.8,Z,2.75);let R=new A(new s(0.04,0.04,0.36),Q.yellowStand);R.position.y=1.78,H.add(R);for(let p of[-0.14,0.14]){let u=new A(new s(0.08,0.12,0.12),Q.whitePlastic);u.position.set(0.04,1.88,p),H.add(u)}$.add(H);let B=XZ(Q,2.05);B.position.set(6.05,0,-2.75),B.rotation.y=Math.PI*0.82;let M=new A(new v7(0.56,0.42,8),Q.exteriorShell);M.rotation.x=Math.PI/2,M.position.set(0,2.28,0.12),M.castShadow=!0,B.add(M);let L=new A(new u9(0.54,8),Q.diffuserWhite);L.position.set(0,2.28,0.335),B.add(L),$.add(B);let j=XZ(Q,1.85);j.position.set(5.55,0,-3.35),j.rotation.y=Math.PI*0.9;for(let p of[1.52,2.02]){let u=new A(new s0(0.18,0.12,0.16,12),Q.darkMetal);u.rotation.x=Math.PI/2,u.position.set(0,p,0.08),u.castShadow=!0,j.add(u)}$.add(j);let I=new x0;I.position.set(6.25,0,-3.45),I.rotation.y=0.25;let C=new A(new s(0.05,0.92,0.92),Q.diffuserWhite);C.position.y=1.48,C.castShadow=!0,I.add(C);for(let p of[-0.42,0.42]){let u=new A(new s(0.035,1.04,0.035),Q.darkMetal);u.position.set(0,0.52,p),u.castShadow=!0,I.add(u);let m=new A(new s(0.32,0.025,0.04),Q.darkMetal);m.position.set(0,0.0125,p),I.add(m)}$.add(I);let y=$Q(Q,2.15);y.position.set(4.2,0,-4.05),y.rotation.y=Math.PI/2,$.add(y);let k=$Q(Q,1.8);k.position.set(9.05,0,1.7),k.rotation.y=Math.PI,$.add(k);let G=$Q(Q,1.55);G.position.set(9.05,0,3.58),G.rotation.y=Math.PI,$.add(G);let T=$Q(Q,1.55);T.position.set(9.05,0.46,3.58),T.rotation.y=Math.PI,$.add(T);let x=new x0;x.position.set(7.85,0,3.45);let b=new A(new s(0.72,0.05,0.9),Q.lightTimber);b.position.y=0.75,b.castShadow=!0,x.add(b);for(let p of[-0.31,0.31])for(let u of[-0.4,0.4]){let m=new A(new s(0.05,0.75,0.05),Q.lightTimber);m.position.set(p,0.375,u),x.add(m)}return $.add(x),$}function SE(J,Q){let $=new a6(15002856,2499616,0.52);J.add($);let Z=new c9(16774632,1.38);Z.position.set(16,19,17.5),Z.castShadow=!0,Z.shadow.mapSize.set(2048,2048),Z.shadow.camera.near=2,Z.shadow.camera.far=56,Z.shadow.camera.left=-14,Z.shadow.camera.right=14,Z.shadow.camera.top=14,Z.shadow.camera.bottom=-14,Z.shadow.bias=-0.0005,Z.shadow.normalBias=0.03,J.add(Z);let K=new c9(13162726,0.42);K.position.set(-14,11,-15),J.add(K);let U=[],Y=new w9(16773332,145,22,Math.PI/2.6,0.55,1.3);Y.position.set(-6.5,4.1,-4.35),Y.target.position.set(-6.6,1.05,0.6),Y.castShadow=!0,Y.shadow.mapSize.set(1024,1024),Y.shadow.bias=-0.0006,Y.shadow.normalBias=0.025,Y.userData.baseIntensity=145,J.add(Y),J.add(Y.target),U.push(Y);let X=new w9(16772816,120,18,Math.PI/2.8,0.6,1.35);X.position.set(1.95,2.2,-4.3),X.target.position.set(1.5,0,0.8),X.castShadow=!1,X.userData.baseIntensity=120,J.add(X),J.add(X.target),U.push(X);let q=[];for(let E of Q.wireXs){let W=new A9(16772040,22,16,1.55);W.position.set(E,Q.bulbY-0.15,0),W.userData.baseIntensity=22,J.add(W),q.push(W)}let N=new w9(16771010,65,16,Math.PI/3,0.62,1.4);return N.position.set(-3.9,5.1,0.3),N.target.position.set(-7.8,1.6,-0.5),N.userData.baseIntensity=65,J.add(N),J.add(N.target),{hemiLight:$,studioKey:Z,studioRim:K,daylightLights:U,festoonLights:q,stageSpot:N}}var tU={id:"hall-2",name:"Актовый зал",shortName:"Зал 2",subtitle:"Архитектурный разрез · по видеообзору",meta:"19.2×9.0×6.7 м · арка, сцена, будка, окна",badge:"02",iconType:"auditorium",fogDensity:0.012,controls:{minDistance:2.2,maxDistance:52},defaultPreset:"hero",cameraPresets:{hero:{label:"Общий разрез",pos:new w(22.5,7.8,21.8),target:new w(1.1,2.35,-0.4),fov:35},entrance:{label:"Вход в зал",pos:new w(7.6,2.05,0.35),target:new w(-5.5,2.45,-0.1),fov:46},from_stage:{label:"Вид со сцены",pos:new w(-2.2,2.75,0),target:new w(8.8,2.25,-0.4),fov:48},stage_front:{label:"Сцена и арка",pos:new w(3.6,2.15,0),target:new w(-5.6,2.45,0),fov:44},backstage:{label:"Закулисье",pos:new w(-2.5,2.55,2.15),target:new w(-7.8,2.55,-2.2),fov:48},top:{label:"Вид сверху",pos:new w(2.2,27.5,9.2),target:new w(1.4,0.8,0),fov:35},side_cutaway:{label:"Разрез сбоку",fullWidth:!0,pos:new w(2.1,3.1,32.5),target:new w(2.1,2.85,0),fov:30}},moods:{studio:{exposure:1.06,envIntensity:0.36,hemi:0.52,studioKey:1.38,studioRim:0.42,festoonMult:1,daylightMult:1,stageSpotMult:0.55},worship:{exposure:0.92,envIntensity:0.1,hemi:0.12,studioKey:0.24,studioRim:0.14,festoonMult:0.16,daylightMult:0.08,stageSpotMult:2.9},inspect:{exposure:1.24,envIntensity:0.62,hemi:0.88,studioKey:1.85,studioRim:0.72,festoonMult:1.3,daylightMult:1.25,stageSpotMult:0.95}},toggles:[{key:"festoon",label:"Гирлянды ламп",defaultValue:!0},{key:"daylight",label:"Дневной свет (окна)",defaultValue:!0},{key:"props",label:"Мебель и реквизит",defaultValue:!0}],build(){let J=LE(),{root:Q,lights:$,materials:Z,leftWallGroup:K,rearWallGroup:U,roofGroup:Y,propsGroup:X}=J;return{root:Q,lights:$,materials:Z,applyLighting(q,N){let E=Boolean(N.festoon),W=Boolean(N.daylight),O=Boolean(N.props);if($.hemiLight.intensity=q.hemi,$.studioKey.intensity=q.studioKey,$.studioRim.intensity=q.studioRim,$.festoonLights.forEach((D)=>{D.visible=E,D.intensity=E?D.userData.baseIntensity*q.festoonMult:0}),Z.festoonBulb.emissiveIntensity=E?2.6*Math.max(0.28,q.festoonMult):0.05,$.daylightLights.forEach((D)=>{D.visible=W,D.intensity=W?D.userData.baseIntensity*q.daylightMult:0}),Z.windowLight.emissiveIntensity=W?2.35*Math.max(0.18,q.daylightMult):0.08,Z.doorLight.emissiveIntensity=W?2.6*Math.max(0.18,q.daylightMult):0.08,$.stageSpot.visible=q.stageSpotMult>0,$.stageSpot.intensity=$.stageSpot.userData.baseIntensity*q.stageSpotMult,X)X.visible=O},updateVisibility(q){let N=T9.length/2,E=T9.width/2;if(K)K.visible=q.z<E-0.05&&q.x<N+0.25&&q.y<T9.backstageHeight+0.05;if(U)U.visible=q.x<N-0.15&&q.z<E-0.05&&q.z>-E+0.05&&q.y<T9.auditoriumHeight+0.05;if(Y)Y.visible=q.y<10.5},dispose(){eJ(Q)}}}};var s9=[aU,tU];function eU(J){return s9.find((Q)=>Q.id===J)||s9[0]}function jE(J){if(J==="auditorium")return`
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
  `}function NZ(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function JY(){let J=document.getElementById("scene-canvas");if(!J){NZ("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let Q;try{Q=new JZ({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1})}catch(c){NZ(`Ваш браузер не поддерживает WebGL: ${c?.message||c}`);return}Q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Q.setSize(window.innerWidth,window.innerHeight),Q.outputColorSpace=c6,Q.toneMapping=MJ,Q.shadowMap.enabled=!0,Q.shadowMap.type=EJ,Q.shadowMap.autoUpdate=!1,Q.shadowMap.needsUpdate=!0;let $=new n6;$.background=new Q8(723981),$.fog=new S7(723981,0.022);let Z=new g7(Q),K=Z.fromScene(new KZ,0.04).texture;$.environment=K,Z.dispose();let U=new j8(33,window.innerWidth/window.innerHeight,0.1,180),Y=new ZZ(U,J);Y.enableDamping=!0,Y.dampingFactor=0.08,Y.rotateSpeed=0.72,Y.zoomSpeed=0.85,Y.panSpeed=0.7,Y.maxPolarAngle=Math.PI*0.495,Y.autoRotate=!1,Y.autoRotateSpeed=0.55;let X=document.getElementById("hall-title"),q=document.getElementById("hall-subtitle"),N=document.getElementById("hall-count-label"),E=document.getElementById("hall-menu-count"),W=document.getElementById("btn-hall-menu"),O=document.getElementById("hall-menu"),D=document.getElementById("hall-menu-list"),F=document.getElementById("hall-switcher"),V=document.getElementById("camera-preset-grid"),H=document.getElementById("hall-toggle-list"),R=document.querySelectorAll("[data-mood]"),B=document.getElementById("toggle-autorotate"),M=document.getElementById("btn-reset"),L=document.getElementById("btn-toggle-panel"),j=document.getElementById("control-panel"),I=null,C=null,y="studio",k={},G=null,T=null,x=!1,b=0,p=0,u=!1,m=14,e=new w,n=new w;function Q0(c=2){if(b=Math.max(b,c),T===null)T=requestAnimationFrame($0)}function q0(c){if(!O||!W)return;O.classList.toggle("is-closed",!c),W.setAttribute("aria-expanded",String(c))}function R0(c){if(!I)return;let d=I.cameraPresets[c]||I.cameraPresets[I.defaultPreset];if(!d)return;if(G=null,U.position.copy(d.pos),Y.target.copy(d.target),U.fov=d.fov??33,U.updateProjectionMatrix(),Y.update(),C)C.updateVisibility(U.position);Q0(3)}function A0(c){if(!I)return;let d=I.cameraPresets[c];if(!d)return;G={startTime:performance.now(),duration:750,fromPos:U.position.clone(),toPos:d.pos.clone(),fromTarget:Y.target.clone(),toTarget:d.target.clone(),fromFov:U.fov,toFov:d.fov??33},Q0(4)}function i(){if(!I||!C)return;let c=I.moods[y]||I.moods.studio;Q.toneMappingExposure=c.exposure,$.environmentIntensity=c.envIntensity,C.applyLighting(c,k),Q.shadowMap.needsUpdate=!0,Q0(2)}function Y0(){R.forEach((c)=>{c.classList.toggle("active",c.getAttribute("data-mood")===y)})}function M0(){if(N)N.textContent=`Залы · ${s9.length}`;if(E)E.textContent=String(s9.length);if(!D)return;D.innerHTML="";for(let c of s9){let d=document.createElement("button");d.type="button",d.className="hall-option",d.setAttribute("role","menuitemradio"),d.setAttribute("data-hall-id",c.id),d.innerHTML=`
        <span class="hall-option-icon">${jE(c.iconType)}</span>
        <span class="hall-option-body">
          <span class="hall-option-title-row">
            <span class="hall-option-badge">${c.badge}</span>
            <span class="hall-option-name">${c.name}</span>
          </span>
          <span class="hall-option-meta">${c.meta}</span>
        </span>
        <span class="hall-option-check" aria-hidden="true">✓</span>
      `,d.addEventListener("click",()=>{if(q0(!1),!I||I.id!==c.id)W0(c.id,{updateUrl:!0})}),D.appendChild(d)}}function V0(c){if(!V||!I)return;V.innerHTML="";for(let[d,z0]of Object.entries(I.cameraPresets)){let U0=document.createElement("button");if(U0.type="button",U0.className=d===c?"chip active":"chip",U0.setAttribute("data-camera",d),z0.fullWidth)U0.style.gridColumn="1 / -1";U0.textContent=z0.label,U0.addEventListener("click",()=>{V.querySelectorAll("[data-camera]").forEach((H0)=>{H0.classList.toggle("active",H0===U0)}),A0(d)}),V.appendChild(U0)}}function X0(){if(!H||!I)return;H.innerHTML="",k={};for(let c of I.toggles){k[c.key]=Boolean(c.defaultValue);let d=document.createElement("label");d.className="toggle-row";let z0=document.createElement("span");z0.textContent=c.label;let U0=document.createElement("input");U0.type="checkbox",U0.id=`toggle-${c.key}`,U0.checked=k[c.key],U0.addEventListener("change",(S)=>{k[c.key]=S.target.checked,i()});let H0=document.createElement("span");H0.className="switch",H0.setAttribute("aria-hidden","true"),d.appendChild(z0),d.appendChild(U0),d.appendChild(H0),H.appendChild(d)}}function W0(c,{camKey:d=null,moodKey:z0=null,updateUrl:U0=!1}={}){let H0=eU(c);if(G=null,C)C.dispose(),C=null;if(I=H0,C=I.build($),$.add(C.root),$.fog.density=I.fogDensity??0.02,Y.minDistance=I.controls?.minDistance??1.6,Y.maxDistance=I.controls?.maxDistance??32,X)X.textContent=I.name;if(q)q.textContent=I.subtitle;if(document.title=`${I.name} — 3D-макет`,D)D.querySelectorAll("[data-hall-id]").forEach((z)=>{let g=z.getAttribute("data-hall-id")===I.id;z.classList.toggle("active",g),z.setAttribute("aria-checked",String(g))});let S=d&&I.cameraPresets[d]?d:I.defaultPreset;if(y=z0&&I.moods[z0]?z0:"studio",V0(S),X0(),Y0(),i(),R0(S),U0){let z=new URL(window.location.href);z.searchParams.set("hall",I.id),z.searchParams.delete("cam"),window.history.replaceState({},"",z.toString())}}window.__HALL_STATS__=()=>({hallId:I?I.id:null,calls:Q.info.render.calls,triangles:Q.info.render.triangles,geometries:Q.info.memory.geometries,textures:Q.info.memory.textures,programs:Q.info.programs?Q.info.programs.length:0,pixelRatio:Q.getPixelRatio()}),window.__LIST_HALLS__=()=>s9.map((c)=>({id:c.id,name:c.name,shortName:c.shortName})),window.__SWITCH_HALL__=(c,d={})=>W0(c,{updateUrl:!1,...d}),M0();let v0=new URLSearchParams(window.location.search),y0=v0.get("hall")||s9[0].id,r=v0.get("cam"),N0=v0.get("mood");if(W0(y0,{camKey:r,moodKey:N0,updateUrl:!1}),v0.get("clean")==="1")for(let c of["hud-header","control-panel","hud-footer"]){let d=document.getElementById(c);if(d)d.style.display="none"}if(W)W.addEventListener("click",(c)=>{c.stopPropagation();let d=O?.classList.contains("is-closed");q0(Boolean(d))});if(document.addEventListener("click",(c)=>{if(!F||!O||O.classList.contains("is-closed"))return;if(!F.contains(c.target))q0(!1)}),document.addEventListener("keydown",(c)=>{if(c.key==="Escape")q0(!1)}),Y.addEventListener("start",()=>{G=null,x=!0,Q0(1)}),Y.addEventListener("end",()=>{x=!1,Q0(1)}),Y.addEventListener("change",()=>{Q0(2)}),J.addEventListener("pointermove",()=>{if(x)Q0(1)},{passive:!0}),J.addEventListener("wheel",()=>Q0(1),{passive:!0}),R.forEach((c)=>{c.addEventListener("click",()=>{y=c.getAttribute("data-mood")||"studio",Y0(),i()})}),B)B.addEventListener("change",(c)=>{if(Y.autoRotate=c.target.checked,Y.autoRotate)Q0(2)});if(M)M.addEventListener("click",()=>{if(!I)return;let c=I.defaultPreset;if(V)V.querySelectorAll("[data-camera]").forEach((d)=>{d.classList.toggle("active",d.getAttribute("data-camera")===c)});A0(c)});if(L&&j)L.addEventListener("click",()=>{let c=j.classList.toggle("is-collapsed");L.setAttribute("aria-expanded",String(!c))});J.addEventListener("webglcontextlost",(c)=>{if(c.preventDefault(),T!==null)cancelAnimationFrame(T),T=null;NZ("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function P(){let{innerWidth:c,innerHeight:d}=window;U.aspect=c/d,U.updateProjectionMatrix(),Q.setSize(c,d),Q0(2)}window.addEventListener("resize",P);function k0(c){return 1-Math.pow(1-c,3)}function $0(c){if(T=null,u&&c-p<m){T=requestAnimationFrame($0);return}if(p=c,G){let z0=Math.min(1,(c-G.startTime)/G.duration),U0=k0(z0);U.position.lerpVectors(G.fromPos,G.toPos,U0),Y.target.lerpVectors(G.fromTarget,G.toTarget,U0);let H0=G.fromFov+(G.toFov-G.fromFov)*U0;if(Math.abs(H0-U.fov)>0.0001)U.fov=H0,U.updateProjectionMatrix();if(z0>=1)G=null}if(e.copy(U.position),n.copy(Y.target),Y.update(),C)C.updateVisibility(U.position);if(Q.render($,U),!u){u=!0;let z0=document.getElementById("loading-overlay");if(z0)z0.classList.add("is-hidden")}let d=e.distanceToSquared(U.position)>0.0000001||n.distanceToSquared(Y.target)>0.0000001;if(b>0)b-=1;if(G||Y.autoRotate||d||b>0)T=requestAnimationFrame($0)}Q0(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",JY);else JY();

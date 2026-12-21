var M$="172",C9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},k$=0,NQ=1,V$=2;var GQ=1,lJ=2,Z9=3,k6=0,j8=1,f8=2,w9=0,o6=1,qQ=2,EQ=3,DQ=4,L$=5,V6=100,z$=101,B$=102,I$=103,C$=104,_$=200,w$=201,A$=202,P$=203,T$=204,S$=205,j$=206,y$=207,f$=208,v$=209,b$=210,h$=211,x$=212,g$=213,p$=214,uJ=0,cJ=1,sJ=2,a6=3,nJ=4,iJ=5,oJ=6,aJ=7,m$=0,d$=1,l$=2,O9=0,u$=1,c$=2,s$=3,rJ=4,n$=5,i$=6,o$=7;var L6=301,g9=302,tJ=303,eJ=304,r6=306,t6=1000,a$=1001,r$=1002,z6=1003,t$=1004;var e6=1005;var p9=1006,J7=1007;var B6=1008;var A9=1009,e$=1010,JW=1011,JJ=1012,OQ=1013,I6=1014,P9=1015,QJ=1016,FQ=1017,RQ=1018,C6=1020,QW=35902,ZW=1021,$W=1022,$9=1023,WW=1024,KW=1025,Q7=1026,ZJ=1027,HW=1028,MQ=1029,YW=1030,kQ=1031;var VQ=1033,Z7=33776,$7=33777,W7=33778,K7=33779,LQ=35840,zQ=35841,BQ=35842,IQ=35843,CQ=36196,_Q=37492,wQ=37496,AQ=37808,PQ=37809,TQ=37810,SQ=37811,jQ=37812,yQ=37813,fQ=37814,vQ=37815,bQ=37816,hQ=37817,xQ=37818,gQ=37819,pQ=37820,mQ=37821,H7=36492,dQ=36494,lQ=36495,UW=36283,uQ=36284,cQ=36285,sQ=36286;var XW=3201;var NW=0,GW=1,m9="",_6="srgb",$J="srgb-linear",nQ="linear",Y8="srgb";var qW=512,EW=513,DW=514,iQ=515,OW=516,FW=517,RW=518,MW=519;var oQ="300 es",kW=2000;class F9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let Z=this._listeners;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let $=this._listeners[J];if($!==void 0){let W=$.indexOf(Q);if(W!==-1)$.splice(W,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let Z=this._listeners[J.type];if(Z!==void 0){J.target=this;let $=Z.slice(0);for(let W=0,K=$.length;W<K;W++)$[W].call(this,J);J.target=null}}}var _8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nZ=1234567,m6=Math.PI/180,h9=180/Math.PI;function d9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(_8[J&255]+_8[J>>8&255]+_8[J>>16&255]+_8[J>>24&255]+"-"+_8[Q&255]+_8[Q>>8&255]+"-"+_8[Q>>16&15|64]+_8[Q>>24&255]+"-"+_8[Z&63|128]+_8[Z>>8&255]+"-"+_8[Z>>16&255]+_8[Z>>24&255]+_8[$&255]+_8[$>>8&255]+_8[$>>16&255]+_8[$>>24&255]).toLowerCase()}function u0(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function aQ(J,Q){return(J%Q+Q)%Q}function fK(J,Q,Z,$,W){return $+(J-Q)*(W-$)/(Z-Q)}function vK(J,Q,Z){if(J!==Q)return(Z-J)/(Q-J);else return 0}function d6(J,Q,Z){return(1-Z)*J+Z*Q}function bK(J,Q,Z,$){return d6(J,Q,1-Math.exp(-Z*$))}function hK(J,Q=1){return Q-Math.abs(aQ(J,Q*2)-Q)}function xK(J,Q,Z){if(J<=Q)return 0;if(J>=Z)return 1;return J=(J-Q)/(Z-Q),J*J*(3-2*J)}function gK(J,Q,Z){if(J<=Q)return 0;if(J>=Z)return 1;return J=(J-Q)/(Z-Q),J*J*J*(J*(J*6-15)+10)}function pK(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function mK(J,Q){return J+Math.random()*(Q-J)}function dK(J){return J*(0.5-Math.random())}function lK(J){if(J!==void 0)nZ=J;let Q=nZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function uK(J){return J*m6}function cK(J){return J*h9}function sK(J){return(J&J-1)===0&&J!==0}function nK(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function iK(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function oK(J,Q,Z,$,W){let{cos:K,sin:H}=Math,Y=K(Z/2),X=H(Z/2),U=K((Q+$)/2),N=H((Q+$)/2),G=K((Q-$)/2),q=H((Q-$)/2),E=K(($-Q)/2),F=H(($-Q)/2);switch(W){case"XYX":J.set(Y*N,X*G,X*q,Y*U);break;case"YZY":J.set(X*q,Y*N,X*G,Y*U);break;case"ZXZ":J.set(X*G,X*q,Y*N,Y*U);break;case"XZX":J.set(Y*N,X*F,X*E,Y*U);break;case"YXY":J.set(X*E,Y*N,X*F,Y*U);break;case"ZYZ":J.set(X*F,X*E,Y*N,Y*U);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function F6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function S8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var rQ={DEG2RAD:m6,RAD2DEG:h9,generateUUID:d9,clamp:u0,euclideanModulo:aQ,mapLinear:fK,inverseLerp:vK,lerp:d6,damp:bK,pingpong:hK,smoothstep:xK,smootherstep:gK,randInt:pK,randFloat:mK,randFloatSpread:dK,seededRandom:lK,degToRad:uK,radToDeg:cK,isPowerOfTwo:sK,ceilPowerOfTwo:nK,floorPowerOfTwo:iK,setQuaternionFromProperEuler:oK,normalize:S8,denormalize:F6};class Y0{constructor(J=0,Q=0){Y0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,$=J.elements;return this.x=$[0]*Q+$[3]*Z+$[6],this.y=$[1]*Q+$[4]*Z+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(u0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(u0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),$=Math.sin(Q),W=this.x-J.x,K=this.y-J.y;return this.x=W*Z-K*$+J.x,this.y=W*$+K*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class m0{constructor(J,Q,Z,$,W,K,H,Y,X){if(m0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,$,W,K,H,Y,X)}set(J,Q,Z,$,W,K,H,Y,X){let U=this.elements;return U[0]=J,U[1]=$,U[2]=H,U[3]=Q,U[4]=W,U[5]=Y,U[6]=Z,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,$=Q.elements,W=this.elements,K=Z[0],H=Z[3],Y=Z[6],X=Z[1],U=Z[4],N=Z[7],G=Z[2],q=Z[5],E=Z[8],F=$[0],R=$[3],D=$[6],O=$[1],B=$[4],M=$[7],I=$[2],S=$[5],_=$[8];return W[0]=K*F+H*O+Y*I,W[3]=K*R+H*B+Y*S,W[6]=K*D+H*M+Y*_,W[1]=X*F+U*O+N*I,W[4]=X*R+U*B+N*S,W[7]=X*D+U*M+N*_,W[2]=G*F+q*O+E*I,W[5]=G*R+q*B+E*S,W[8]=G*D+q*M+E*_,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],W=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Q*K*U-Q*H*X-Z*W*U+Z*H*Y+$*W*X-$*K*Y}invert(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],W=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],N=U*K-H*X,G=H*Y-U*W,q=X*W-K*Y,E=Q*N+Z*G+$*q;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/E;return J[0]=N*F,J[1]=($*X-U*Z)*F,J[2]=(H*Z-$*K)*F,J[3]=G*F,J[4]=(U*Q-$*Y)*F,J[5]=($*W-H*Q)*F,J[6]=q*F,J[7]=(Z*Y-X*Q)*F,J[8]=(K*Q-Z*W)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,$,W,K,H){let Y=Math.cos(W),X=Math.sin(W);return this.set(Z*Y,Z*X,-Z*(Y*K+X*H)+K+J,-$*X,$*Y,-$*(-X*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return this.premultiply(h7.makeScale(J,Q)),this}rotate(J){return this.premultiply(h7.makeRotation(-J)),this}translate(J,Q){return this.premultiply(h7.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let $=0;$<9;$++)if(Q[$]!==Z[$])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var h7=new m0;function tQ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function c6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function VW(){let J=c6("canvas");return J.style.display="block",J}var iZ={};function l9(J){if(J in iZ)return;iZ[J]=!0,console.warn(J)}function LW(J,Q,Z){return new Promise(function($,W){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(K,Z);break;default:$()}}setTimeout(K,Z)})}function zW(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function BW(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var oZ=new m0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),aZ=new m0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function aK(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,K,H){if(this.enabled===!1||K===H||!K||!H)return W;if(this.spaces[K].transfer==="srgb")W.r=E9(W.r),W.g=E9(W.g),W.b=E9(W.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)W.applyMatrix3(this.spaces[K].toXYZ),W.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")W.r=M6(W.r),W.g=M6(W.g),W.b=M6(W.b);return W},fromWorkingColorSpace:function(W,K){return this.convert(W,this.workingColorSpace,K)},toWorkingColorSpace:function(W,K){return this.convert(W,K,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getLuminanceCoefficients:function(W,K=this.workingColorSpace){return W.fromArray(this.spaces[K].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,K,H){return W.copy(this.spaces[K].toXYZ).multiply(this.spaces[H].fromXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],$=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:$,transfer:"linear",toXYZ:oZ,fromXYZ:aZ,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:$,transfer:"srgb",toXYZ:oZ,fromXYZ:aZ,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var a0=aK();function E9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function M6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var W6;class eQ{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(W6===void 0)W6=c6("canvas");W6.width=J.width,W6.height=J.height;let Z=W6.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);Q=W6}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=c6("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let $=Z.getImageData(0,0,J.width,J.height),W=$.data;for(let K=0;K<W.length;K++)W[K]=E9(W[K]/255)*255;return Z.putImageData($,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(E9(Q[Z]/255)*255);else Q[Z]=E9(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var rK=0;class Y7{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rK++}),this.uuid=d9(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},$=this.data;if($!==null){let W;if(Array.isArray($)){W=[];for(let K=0,H=$.length;K<H;K++)if($[K].isDataTexture)W.push(x7($[K].image));else W.push(x7($[K]))}else W=x7($);Z.url=W}if(!Q)J.images[this.uuid]=Z;return Z}}function x7(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return eQ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var tK=0;class A8 extends F9{constructor(J=A8.DEFAULT_IMAGE,Q=A8.DEFAULT_MAPPING,Z=1001,$=1001,W=1006,K=1008,H=1023,Y=1009,X=A8.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:tK++}),this.uuid=d9(),this.name="",this.source=new Y7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=$,this.magFilter=W,this.minFilter=K,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new Y0(0,0),this.repeat=new Y0(1,1),this.center=new Y0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new m0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}A8.DEFAULT_IMAGE=null;A8.DEFAULT_MAPPING=300;A8.DEFAULT_ANISOTROPY=1;class W8{constructor(J=0,Q=0,Z=0,$=1){W8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=Z,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,$){return this.x=J,this.y=Q,this.z=Z,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,$=this.z,W=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*Z+K[8]*$+K[12]*W,this.y=K[1]*Q+K[5]*Z+K[9]*$+K[13]*W,this.z=K[2]*Q+K[6]*Z+K[10]*$+K[14]*W,this.w=K[3]*Q+K[7]*Z+K[11]*$+K[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,$,W,K=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],N=Y[8],G=Y[1],q=Y[5],E=Y[9],F=Y[2],R=Y[6],D=Y[10];if(Math.abs(U-G)<0.01&&Math.abs(N-F)<0.01&&Math.abs(E-R)<0.01){if(Math.abs(U+G)<0.1&&Math.abs(N+F)<0.1&&Math.abs(E+R)<0.1&&Math.abs(X+q+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(X+1)/2,M=(q+1)/2,I=(D+1)/2,S=(U+G)/4,_=(N+F)/4,P=(E+R)/4;if(B>M&&B>I)if(B<0.01)Z=0,$=0.707106781,W=0.707106781;else Z=Math.sqrt(B),$=S/Z,W=_/Z;else if(M>I)if(M<0.01)Z=0.707106781,$=0,W=0.707106781;else $=Math.sqrt(M),Z=S/$,W=P/$;else if(I<0.01)Z=0.707106781,$=0.707106781,W=0;else W=Math.sqrt(I),Z=_/W,$=P/W;return this.set(Z,$,W,Q),this}let O=Math.sqrt((R-E)*(R-E)+(N-F)*(N-F)+(G-U)*(G-U));if(Math.abs(O)<0.001)O=1;return this.x=(R-E)/O,this.y=(N-F)/O,this.z=(G-U)/O,this.w=Math.acos((X+q+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this.z=u0(this.z,J.z,Q.z),this.w=u0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this.z=u0(this.z,J,Q),this.w=u0(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(u0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class JZ extends F9{constructor(J=1,Q=1,Z={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new W8(0,0,J,Q),this.scissorTest=!1,this.viewport=new W8(0,0,J,Q);let $={width:J,height:Q,depth:1};Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Z);let W=new A8($,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace);W.flipY=!1,W.generateMipmaps=Z.generateMipmaps,W.internalFormat=Z.internalFormat,this.textures=[];let K=Z.count;for(let H=0;H<K;H++)this.textures[H]=W.clone(),this.textures[H].isRenderTargetTexture=!0,this.textures[H].renderTarget=this;this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let $=0,W=this.textures.length;$<W;$++)this.textures[$].image.width=J,this.textures[$].image.height=Q,this.textures[$].image.depth=Z;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Z=0,$=J.textures.length;Z<$;Z++)this.textures[Z]=J.textures[Z].clone(),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new Y7(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class R9 extends JZ{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class U7 extends A8{constructor(J=null,Q=1,Z=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class QZ extends A8{constructor(J=null,Q=1,Z=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class e8{constructor(J=0,Q=0,Z=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=$}static slerpFlat(J,Q,Z,$,W,K,H){let Y=Z[$+0],X=Z[$+1],U=Z[$+2],N=Z[$+3],G=W[K+0],q=W[K+1],E=W[K+2],F=W[K+3];if(H===0){J[Q+0]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=N;return}if(H===1){J[Q+0]=G,J[Q+1]=q,J[Q+2]=E,J[Q+3]=F;return}if(N!==F||Y!==G||X!==q||U!==E){let R=1-H,D=Y*G+X*q+U*E+N*F,O=D>=0?1:-1,B=1-D*D;if(B>Number.EPSILON){let I=Math.sqrt(B),S=Math.atan2(I,D*O);R=Math.sin(R*S)/I,H=Math.sin(H*S)/I}let M=H*O;if(Y=Y*R+G*M,X=X*R+q*M,U=U*R+E*M,N=N*R+F*M,R===1-H){let I=1/Math.sqrt(Y*Y+X*X+U*U+N*N);Y*=I,X*=I,U*=I,N*=I}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,Z,$,W,K){let H=Z[$],Y=Z[$+1],X=Z[$+2],U=Z[$+3],N=W[K],G=W[K+1],q=W[K+2],E=W[K+3];return J[Q]=H*E+U*N+Y*q-X*G,J[Q+1]=Y*E+U*G+X*N-H*q,J[Q+2]=X*E+U*q+H*G-Y*N,J[Q+3]=U*E-H*N-Y*G-X*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,$){return this._x=J,this._y=Q,this._z=Z,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:$,_z:W,_order:K}=J,H=Math.cos,Y=Math.sin,X=H(Z/2),U=H($/2),N=H(W/2),G=Y(Z/2),q=Y($/2),E=Y(W/2);switch(K){case"XYZ":this._x=G*U*N+X*q*E,this._y=X*q*N-G*U*E,this._z=X*U*E+G*q*N,this._w=X*U*N-G*q*E;break;case"YXZ":this._x=G*U*N+X*q*E,this._y=X*q*N-G*U*E,this._z=X*U*E-G*q*N,this._w=X*U*N+G*q*E;break;case"ZXY":this._x=G*U*N-X*q*E,this._y=X*q*N+G*U*E,this._z=X*U*E+G*q*N,this._w=X*U*N-G*q*E;break;case"ZYX":this._x=G*U*N-X*q*E,this._y=X*q*N+G*U*E,this._z=X*U*E-G*q*N,this._w=X*U*N+G*q*E;break;case"YZX":this._x=G*U*N+X*q*E,this._y=X*q*N+G*U*E,this._z=X*U*E-G*q*N,this._w=X*U*N-G*q*E;break;case"XZY":this._x=G*U*N-X*q*E,this._y=X*q*N-G*U*E,this._z=X*U*E+G*q*N,this._w=X*U*N+G*q*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,$=Math.sin(Z);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],$=Q[4],W=Q[8],K=Q[1],H=Q[5],Y=Q[9],X=Q[2],U=Q[6],N=Q[10],G=Z+H+N;if(G>0){let q=0.5/Math.sqrt(G+1);this._w=0.25/q,this._x=(U-Y)*q,this._y=(W-X)*q,this._z=(K-$)*q}else if(Z>H&&Z>N){let q=2*Math.sqrt(1+Z-H-N);this._w=(U-Y)/q,this._x=0.25*q,this._y=($+K)/q,this._z=(W+X)/q}else if(H>N){let q=2*Math.sqrt(1+H-Z-N);this._w=(W-X)/q,this._x=($+K)/q,this._y=0.25*q,this._z=(Y+U)/q}else{let q=2*Math.sqrt(1+N-Z-H);this._w=(K-$)/q,this._x=(W+X)/q,this._y=(Y+U)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<Number.EPSILON)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(u0(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let $=Math.min(1,Q/Z);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:$,_z:W,_w:K}=J,H=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=Z*U+K*H+$*X-W*Y,this._y=$*U+K*Y+W*H-Z*X,this._z=W*U+K*X+Z*Y-$*H,this._w=K*U-Z*H-$*Y-W*X,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let Z=this._x,$=this._y,W=this._z,K=this._w,H=K*J._w+Z*J._x+$*J._y+W*J._z;if(H<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,H=-H;else this.copy(J);if(H>=1)return this._w=K,this._x=Z,this._y=$,this._z=W,this;let Y=1-H*H;if(Y<=Number.EPSILON){let q=1-Q;return this._w=q*K+Q*this._w,this._x=q*Z+Q*this._x,this._y=q*$+Q*this._y,this._z=q*W+Q*this._z,this.normalize(),this}let X=Math.sqrt(Y),U=Math.atan2(X,H),N=Math.sin((1-Q)*U)/X,G=Math.sin(Q*U)/X;return this._w=K*N+this._w*G,this._x=Z*N+this._x*G,this._y=$*N+this._y*G,this._z=W*N+this._z*G,this._onChangeCallback(),this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),$=Math.sqrt(1-Z),W=Math.sqrt(Z);return this.set($*Math.sin(J),$*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(J=0,Q=0,Z=0){w.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(rZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(rZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,$=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*Z+W[6]*$,this.y=W[1]*Q+W[4]*Z+W[7]*$,this.z=W[2]*Q+W[5]*Z+W[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,$=this.z,W=J.elements,K=1/(W[3]*Q+W[7]*Z+W[11]*$+W[15]);return this.x=(W[0]*Q+W[4]*Z+W[8]*$+W[12])*K,this.y=(W[1]*Q+W[5]*Z+W[9]*$+W[13])*K,this.z=(W[2]*Q+W[6]*Z+W[10]*$+W[14])*K,this}applyQuaternion(J){let Q=this.x,Z=this.y,$=this.z,W=J.x,K=J.y,H=J.z,Y=J.w,X=2*(K*$-H*Z),U=2*(H*Q-W*$),N=2*(W*Z-K*Q);return this.x=Q+Y*X+K*N-H*U,this.y=Z+Y*U+H*X-W*N,this.z=$+Y*N+W*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,$=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*Z+W[8]*$,this.y=W[1]*Q+W[5]*Z+W[9]*$,this.z=W[2]*Q+W[6]*Z+W[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this.z=u0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this.z=u0(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(u0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:$,z:W}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=$*Y-W*H,this.y=W*K-Z*Y,this.z=Z*H-$*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return g7.copy(this).projectOnVector(J),this.sub(g7)}reflect(J){return this.sub(g7.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(u0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,$=this.z-J.z;return Q*Q+Z*Z+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let $=Math.sin(Q)*J;return this.x=$*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=$*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=$,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var g7=new w,rZ=new e8;class u9{constructor(J=new w(1/0,1/0,1/0),Q=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(i8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(i8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=i8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let W=Z.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let K=0,H=W.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,i8);else i8.fromBufferAttribute(W,K);i8.applyMatrix4(J.matrixWorld),this.expandByPoint(i8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();VJ.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();VJ.copy(Z.boundingBox)}VJ.applyMatrix4(J.matrixWorld),this.union(VJ)}}let $=J.children;for(let W=0,K=$.length;W<K;W++)this.expandByObject($[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,i8),i8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(b6),LJ.subVectors(this.max,b6),K6.subVectors(J.a,b6),H6.subVectors(J.b,b6),Y6.subVectors(J.c,b6),k9.subVectors(H6,K6),V9.subVectors(Y6,H6),y9.subVectors(K6,Y6);let Q=[0,-k9.z,k9.y,0,-V9.z,V9.y,0,-y9.z,y9.y,k9.z,0,-k9.x,V9.z,0,-V9.x,y9.z,0,-y9.x,-k9.y,k9.x,0,-V9.y,V9.x,0,-y9.y,y9.x,0];if(!p7(Q,K6,H6,Y6,LJ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!p7(Q,K6,H6,Y6,LJ))return!1;return zJ.crossVectors(k9,V9),Q=[zJ.x,zJ.y,zJ.z],p7(Q,K6,H6,Y6,LJ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,i8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(i8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return U9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),U9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),U9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),U9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),U9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),U9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),U9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),U9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(U9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var U9=[new w,new w,new w,new w,new w,new w,new w,new w],i8=new w,VJ=new u9,K6=new w,H6=new w,Y6=new w,k9=new w,V9=new w,y9=new w,b6=new w,LJ=new w,zJ=new w,f9=new w;function p7(J,Q,Z,$,W){for(let K=0,H=J.length-3;K<=H;K+=3){f9.fromArray(J,K);let Y=W.x*Math.abs(f9.x)+W.y*Math.abs(f9.y)+W.z*Math.abs(f9.z),X=Q.dot(f9),U=Z.dot(f9),N=$.dot(f9);if(Math.max(-Math.max(X,U,N),Math.min(X,U,N))>Y)return!1}return!0}var eK=new u9,h6=new w,m7=new w;class WJ{constructor(J=new w,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else eK.setFromPoints(J).getCenter(Z);let $=0;for(let W=0,K=J.length;W<K;W++)$=Math.max($,Z.distanceToSquared(J[W]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;h6.subVectors(J,this.center);let Q=h6.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),$=(Z-this.radius)*0.5;this.center.addScaledVector(h6,$/Z),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else m7.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(h6.copy(J.center).add(m7)),this.expandByPoint(h6.copy(J.center).sub(m7));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var X9=new w,d7=new w,BJ=new w,L9=new w,l7=new w,IJ=new w,u7=new w;class KJ{constructor(J=new w,Q=new w(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,X9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=X9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return X9.copy(this.origin).addScaledVector(this.direction,Q),X9.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,$){d7.copy(J).add(Q).multiplyScalar(0.5),BJ.copy(Q).sub(J).normalize(),L9.copy(this.origin).sub(d7);let W=J.distanceTo(Q)*0.5,K=-this.direction.dot(BJ),H=L9.dot(this.direction),Y=-L9.dot(BJ),X=L9.lengthSq(),U=Math.abs(1-K*K),N,G,q,E;if(U>0)if(N=K*Y-H,G=K*H-Y,E=W*U,N>=0)if(G>=-E)if(G<=E){let F=1/U;N*=F,G*=F,q=N*(N+K*G+2*H)+G*(K*N+G+2*Y)+X}else G=W,N=Math.max(0,-(K*G+H)),q=-N*N+G*(G+2*Y)+X;else G=-W,N=Math.max(0,-(K*G+H)),q=-N*N+G*(G+2*Y)+X;else if(G<=-E)N=Math.max(0,-(-K*W+H)),G=N>0?-W:Math.min(Math.max(-W,-Y),W),q=-N*N+G*(G+2*Y)+X;else if(G<=E)N=0,G=Math.min(Math.max(-W,-Y),W),q=G*(G+2*Y)+X;else N=Math.max(0,-(K*W+H)),G=N>0?W:Math.min(Math.max(-W,-Y),W),q=-N*N+G*(G+2*Y)+X;else G=K>0?-W:W,N=Math.max(0,-(K*G+H)),q=-N*N+G*(G+2*Y)+X;if(Z)Z.copy(this.origin).addScaledVector(this.direction,N);if($)$.copy(d7).addScaledVector(BJ,G);return q}intersectSphere(J,Q){X9.subVectors(J.center,this.origin);let Z=X9.dot(this.direction),$=X9.dot(X9)-Z*Z,W=J.radius*J.radius;if($>W)return null;let K=Math.sqrt(W-$),H=Z-K,Y=Z+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,$,W,K,H,Y,X=1/this.direction.x,U=1/this.direction.y,N=1/this.direction.z,G=this.origin;if(X>=0)Z=(J.min.x-G.x)*X,$=(J.max.x-G.x)*X;else Z=(J.max.x-G.x)*X,$=(J.min.x-G.x)*X;if(U>=0)W=(J.min.y-G.y)*U,K=(J.max.y-G.y)*U;else W=(J.max.y-G.y)*U,K=(J.min.y-G.y)*U;if(Z>K||W>$)return null;if(W>Z||isNaN(Z))Z=W;if(K<$||isNaN($))$=K;if(N>=0)H=(J.min.z-G.z)*N,Y=(J.max.z-G.z)*N;else H=(J.max.z-G.z)*N,Y=(J.min.z-G.z)*N;if(Z>Y||H>$)return null;if(H>Z||Z!==Z)Z=H;if(Y<$||$!==$)$=Y;if($<0)return null;return this.at(Z>=0?Z:$,Q)}intersectsBox(J){return this.intersectBox(J,X9)!==null}intersectTriangle(J,Q,Z,$,W){l7.subVectors(Q,J),IJ.subVectors(Z,J),u7.crossVectors(l7,IJ);let K=this.direction.dot(u7),H;if(K>0){if($)return null;H=1}else if(K<0)H=-1,K=-K;else return null;L9.subVectors(this.origin,J);let Y=H*this.direction.dot(IJ.crossVectors(L9,IJ));if(Y<0)return null;let X=H*this.direction.dot(l7.cross(L9));if(X<0)return null;if(Y+X>K)return null;let U=-H*L9.dot(u7);if(U<0)return null;return this.at(U/K,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class U8{constructor(J,Q,Z,$,W,K,H,Y,X,U,N,G,q,E,F,R){if(U8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,$,W,K,H,Y,X,U,N,G,q,E,F,R)}set(J,Q,Z,$,W,K,H,Y,X,U,N,G,q,E,F,R){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=Z,D[12]=$,D[1]=W,D[5]=K,D[9]=H,D[13]=Y,D[2]=X,D[6]=U,D[10]=N,D[14]=G,D[3]=q,D[7]=E,D[11]=F,D[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new U8().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,Z=J.elements,$=1/U6.setFromMatrixColumn(J,0).length(),W=1/U6.setFromMatrixColumn(J,1).length(),K=1/U6.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*$,Q[1]=Z[1]*$,Q[2]=Z[2]*$,Q[3]=0,Q[4]=Z[4]*W,Q[5]=Z[5]*W,Q[6]=Z[6]*W,Q[7]=0,Q[8]=Z[8]*K,Q[9]=Z[9]*K,Q[10]=Z[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,$=J.y,W=J.z,K=Math.cos(Z),H=Math.sin(Z),Y=Math.cos($),X=Math.sin($),U=Math.cos(W),N=Math.sin(W);if(J.order==="XYZ"){let G=K*U,q=K*N,E=H*U,F=H*N;Q[0]=Y*U,Q[4]=-Y*N,Q[8]=X,Q[1]=q+E*X,Q[5]=G-F*X,Q[9]=-H*Y,Q[2]=F-G*X,Q[6]=E+q*X,Q[10]=K*Y}else if(J.order==="YXZ"){let G=Y*U,q=Y*N,E=X*U,F=X*N;Q[0]=G+F*H,Q[4]=E*H-q,Q[8]=K*X,Q[1]=K*N,Q[5]=K*U,Q[9]=-H,Q[2]=q*H-E,Q[6]=F+G*H,Q[10]=K*Y}else if(J.order==="ZXY"){let G=Y*U,q=Y*N,E=X*U,F=X*N;Q[0]=G-F*H,Q[4]=-K*N,Q[8]=E+q*H,Q[1]=q+E*H,Q[5]=K*U,Q[9]=F-G*H,Q[2]=-K*X,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let G=K*U,q=K*N,E=H*U,F=H*N;Q[0]=Y*U,Q[4]=E*X-q,Q[8]=G*X+F,Q[1]=Y*N,Q[5]=F*X+G,Q[9]=q*X-E,Q[2]=-X,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let G=K*Y,q=K*X,E=H*Y,F=H*X;Q[0]=Y*U,Q[4]=F-G*N,Q[8]=E*N+q,Q[1]=N,Q[5]=K*U,Q[9]=-H*U,Q[2]=-X*U,Q[6]=q*N+E,Q[10]=G-F*N}else if(J.order==="XZY"){let G=K*Y,q=K*X,E=H*Y,F=H*X;Q[0]=Y*U,Q[4]=-N,Q[8]=X*U,Q[1]=G*N+F,Q[5]=K*U,Q[9]=q*N-E,Q[2]=E*N-q,Q[6]=H*U,Q[10]=F*N+G}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(JH,J,QH)}lookAt(J,Q,Z){let $=this.elements;if(x8.subVectors(J,Q),x8.lengthSq()===0)x8.z=1;if(x8.normalize(),z9.crossVectors(Z,x8),z9.lengthSq()===0){if(Math.abs(Z.z)===1)x8.x+=0.0001;else x8.z+=0.0001;x8.normalize(),z9.crossVectors(Z,x8)}return z9.normalize(),CJ.crossVectors(x8,z9),$[0]=z9.x,$[4]=CJ.x,$[8]=x8.x,$[1]=z9.y,$[5]=CJ.y,$[9]=x8.y,$[2]=z9.z,$[6]=CJ.z,$[10]=x8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,$=Q.elements,W=this.elements,K=Z[0],H=Z[4],Y=Z[8],X=Z[12],U=Z[1],N=Z[5],G=Z[9],q=Z[13],E=Z[2],F=Z[6],R=Z[10],D=Z[14],O=Z[3],B=Z[7],M=Z[11],I=Z[15],S=$[0],_=$[4],P=$[8],g=$[12],V=$[1],L=$[5],T=$[9],y=$[13],h=$[2],p=$[6],u=$[10],l=$[14],a=$[3],j=$[7],e=$[11],Q0=$[15];return W[0]=K*S+H*V+Y*h+X*a,W[4]=K*_+H*L+Y*p+X*j,W[8]=K*P+H*T+Y*u+X*e,W[12]=K*g+H*y+Y*l+X*Q0,W[1]=U*S+N*V+G*h+q*a,W[5]=U*_+N*L+G*p+q*j,W[9]=U*P+N*T+G*u+q*e,W[13]=U*g+N*y+G*l+q*Q0,W[2]=E*S+F*V+R*h+D*a,W[6]=E*_+F*L+R*p+D*j,W[10]=E*P+F*T+R*u+D*e,W[14]=E*g+F*y+R*l+D*Q0,W[3]=O*S+B*V+M*h+I*a,W[7]=O*_+B*L+M*p+I*j,W[11]=O*P+B*T+M*u+I*e,W[15]=O*g+B*y+M*l+I*Q0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],$=J[8],W=J[12],K=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],N=J[6],G=J[10],q=J[14],E=J[3],F=J[7],R=J[11],D=J[15];return E*(+W*Y*N-$*X*N-W*H*G+Z*X*G+$*H*q-Z*Y*q)+F*(+Q*Y*q-Q*X*G+W*K*G-$*K*q+$*X*U-W*Y*U)+R*(+Q*X*N-Q*H*q-W*K*N+Z*K*q+W*H*U-Z*X*U)+D*(-$*H*U-Q*Y*N+Q*H*G+$*K*N-Z*K*G+Z*Y*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Q,$[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],W=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],N=J[9],G=J[10],q=J[11],E=J[12],F=J[13],R=J[14],D=J[15],O=N*R*X-F*G*X+F*Y*q-H*R*q-N*Y*D+H*G*D,B=E*G*X-U*R*X-E*Y*q+K*R*q+U*Y*D-K*G*D,M=U*F*X-E*N*X+E*H*q-K*F*q-U*H*D+K*N*D,I=E*N*Y-U*F*Y-E*H*G+K*F*G+U*H*R-K*N*R,S=Q*O+Z*B+$*M+W*I;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/S;return J[0]=O*_,J[1]=(F*G*W-N*R*W-F*$*q+Z*R*q+N*$*D-Z*G*D)*_,J[2]=(H*R*W-F*Y*W+F*$*X-Z*R*X-H*$*D+Z*Y*D)*_,J[3]=(N*Y*W-H*G*W-N*$*X+Z*G*X+H*$*q-Z*Y*q)*_,J[4]=B*_,J[5]=(U*R*W-E*G*W+E*$*q-Q*R*q-U*$*D+Q*G*D)*_,J[6]=(E*Y*W-K*R*W-E*$*X+Q*R*X+K*$*D-Q*Y*D)*_,J[7]=(K*G*W-U*Y*W+U*$*X-Q*G*X-K*$*q+Q*Y*q)*_,J[8]=M*_,J[9]=(E*N*W-U*F*W-E*Z*q+Q*F*q+U*Z*D-Q*N*D)*_,J[10]=(K*F*W-E*H*W+E*Z*X-Q*F*X-K*Z*D+Q*H*D)*_,J[11]=(U*H*W-K*N*W-U*Z*X+Q*N*X+K*Z*q-Q*H*q)*_,J[12]=I*_,J[13]=(U*F*$-E*N*$+E*Z*G-Q*F*G-U*Z*R+Q*N*R)*_,J[14]=(E*H*$-K*F*$-E*Z*Y+Q*F*Y+K*Z*R-Q*H*R)*_,J[15]=(K*N*$-U*H*$+U*Z*Y-Q*N*Y-K*Z*G+Q*H*G)*_,this}scale(J){let Q=this.elements,Z=J.x,$=J.y,W=J.z;return Q[0]*=Z,Q[4]*=$,Q[8]*=W,Q[1]*=Z,Q[5]*=$,Q[9]*=W,Q[2]*=Z,Q[6]*=$,Q[10]*=W,Q[3]*=Z,Q[7]*=$,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,$))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),$=Math.sin(Q),W=1-Z,K=J.x,H=J.y,Y=J.z,X=W*K,U=W*H;return this.set(X*K+Z,X*H-$*Y,X*Y+$*H,0,X*H+$*Y,U*H+Z,U*Y-$*K,0,X*Y-$*H,U*Y+$*K,W*Y*Y+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,$,W,K){return this.set(1,Z,W,0,J,1,K,0,Q,$,1,0,0,0,0,1),this}compose(J,Q,Z){let $=this.elements,W=Q._x,K=Q._y,H=Q._z,Y=Q._w,X=W+W,U=K+K,N=H+H,G=W*X,q=W*U,E=W*N,F=K*U,R=K*N,D=H*N,O=Y*X,B=Y*U,M=Y*N,I=Z.x,S=Z.y,_=Z.z;return $[0]=(1-(F+D))*I,$[1]=(q+M)*I,$[2]=(E-B)*I,$[3]=0,$[4]=(q-M)*S,$[5]=(1-(G+D))*S,$[6]=(R+O)*S,$[7]=0,$[8]=(E+B)*_,$[9]=(R-O)*_,$[10]=(1-(G+F))*_,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Q,Z){let $=this.elements,W=U6.set($[0],$[1],$[2]).length(),K=U6.set($[4],$[5],$[6]).length(),H=U6.set($[8],$[9],$[10]).length();if(this.determinant()<0)W=-W;J.x=$[12],J.y=$[13],J.z=$[14],o8.copy(this);let X=1/W,U=1/K,N=1/H;return o8.elements[0]*=X,o8.elements[1]*=X,o8.elements[2]*=X,o8.elements[4]*=U,o8.elements[5]*=U,o8.elements[6]*=U,o8.elements[8]*=N,o8.elements[9]*=N,o8.elements[10]*=N,Q.setFromRotationMatrix(o8),Z.x=W,Z.y=K,Z.z=H,this}makePerspective(J,Q,Z,$,W,K,H=2000){let Y=this.elements,X=2*W/(Q-J),U=2*W/(Z-$),N=(Q+J)/(Q-J),G=(Z+$)/(Z-$),q,E;if(H===2000)q=-(K+W)/(K-W),E=-2*K*W/(K-W);else if(H===2001)q=-K/(K-W),E=-K*W/(K-W);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return Y[0]=X,Y[4]=0,Y[8]=N,Y[12]=0,Y[1]=0,Y[5]=U,Y[9]=G,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=q,Y[14]=E,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,Z,$,W,K,H=2000){let Y=this.elements,X=1/(Q-J),U=1/(Z-$),N=1/(K-W),G=(Q+J)*X,q=(Z+$)*U,E,F;if(H===2000)E=(K+W)*N,F=-2*N;else if(H===2001)E=W*N,F=-1*N;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return Y[0]=2*X,Y[4]=0,Y[8]=0,Y[12]=-G,Y[1]=0,Y[5]=2*U,Y[9]=0,Y[13]=-q,Y[2]=0,Y[6]=0,Y[10]=F,Y[14]=-E,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let $=0;$<16;$++)if(Q[$]!==Z[$])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var U6=new w,o8=new U8,JH=new w(0,0,0),QH=new w(1,1,1),z9=new w,CJ=new w,x8=new w,tZ=new U8,eZ=new e8;class t8{constructor(J=0,Q=0,Z=0,$=t8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,$=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let $=J.elements,W=$[0],K=$[4],H=$[8],Y=$[1],X=$[5],U=$[9],N=$[2],G=$[6],q=$[10];switch(Q){case"XYZ":if(this._y=Math.asin(u0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,q),this._z=Math.atan2(-K,W);else this._x=Math.atan2(G,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-u0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,q),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-N,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(u0(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-N,q),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(Y,W);break;case"ZYX":if(this._y=Math.asin(-u0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(G,q),this._z=Math.atan2(Y,W);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(u0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-N,W);else this._x=0,this._y=Math.atan2(H,q);break;case"XZY":if(this._z=Math.asin(-u0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(G,X),this._y=Math.atan2(H,W);else this._x=Math.atan2(-U,q),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return tZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(tZ,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return eZ.setFromEuler(this),this.setFromQuaternion(eZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}t8.DEFAULT_ORDER="XYZ";class X7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var ZH=0,J$=new w,X6=new e8,N9=new U8,_J=new w,x6=new w,$H=new w,WH=new e8,Q$=new w(1,0,0),Z$=new w(0,1,0),$$=new w(0,0,1),W$={type:"added"},KH={type:"removed"},N6={type:"childadded",child:null},c7={type:"childremoved",child:null};class R8 extends F9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:ZH++}),this.uuid=d9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=R8.DEFAULT_UP.clone();let J=new w,Q=new t8,Z=new e8,$=new w(1,1,1);function W(){Z.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange(W),Z._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new U8},normalMatrix:{value:new m0}}),this.matrix=new U8,this.matrixWorld=new U8,this.matrixAutoUpdate=R8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=R8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new X7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return X6.setFromAxisAngle(J,Q),this.quaternion.multiply(X6),this}rotateOnWorldAxis(J,Q){return X6.setFromAxisAngle(J,Q),this.quaternion.premultiply(X6),this}rotateX(J){return this.rotateOnAxis(Q$,J)}rotateY(J){return this.rotateOnAxis(Z$,J)}rotateZ(J){return this.rotateOnAxis($$,J)}translateOnAxis(J,Q){return J$.copy(J).applyQuaternion(this.quaternion),this.position.add(J$.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(Q$,J)}translateY(J){return this.translateOnAxis(Z$,J)}translateZ(J){return this.translateOnAxis($$,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(N9.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)_J.copy(J);else _J.set(J,Q,Z);let $=this.parent;if(this.updateWorldMatrix(!0,!1),x6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)N9.lookAt(x6,_J,this.up);else N9.lookAt(_J,x6,this.up);if(this.quaternion.setFromRotationMatrix(N9),$)N9.extractRotation($.matrixWorld),X6.setFromRotationMatrix(N9),this.quaternion.premultiply(X6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(W$),N6.child=J,this.dispatchEvent(N6),N6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(KH),c7.child=J,this.dispatchEvent(c7),c7.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),N9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),N9.multiply(J.parent.matrixWorld);return J.applyMatrix4(N9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(W$),N6.child=J,this.dispatchEvent(N6),N6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,$=this.children.length;Z<$;Z++){let K=this.children[Z].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let $=this.children;for(let W=0,K=$.length;W<K;W++)$[W].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x6,J,$H),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x6,WH,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let Z=this.parent;if(J===!0&&Z!==null)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let $=this.children;for(let W=0,K=$.length;W<K;W++)$[W].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.castShadow===!0)$.castShadow=!0;if(this.receiveShadow===!0)$.receiveShadow=!0;if(this.visible===!1)$.visible=!1;if(this.frustumCulled===!1)$.frustumCulled=!1;if(this.renderOrder!==0)$.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.matrixAutoUpdate===!1)$.matrixAutoUpdate=!1;if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.visibility=this._visibility,$.active=this._active,$.bounds=this._bounds.map((H)=>({boxInitialized:H.boxInitialized,boxMin:H.box.min.toArray(),boxMax:H.box.max.toArray(),sphereInitialized:H.sphereInitialized,sphereRadius:H.sphere.radius,sphereCenter:H.sphere.center.toArray()})),$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.geometryCount=this._geometryCount,$.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere={center:$.boundingSphere.center.toArray(),radius:$.boundingSphere.radius};if(this.boundingBox!==null)$.boundingBox={min:$.boundingBox.min.toArray(),max:$.boundingBox.max.toArray()}}function W(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=W(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let N=Y[X];W(J.shapes,N)}else W(J.shapes,Y)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(W(J.materials,this.material[Y]));$.material=H}else $.material=W(J.materials,this.material);if(this.children.length>0){$.children=[];for(let H=0;H<this.children.length;H++)$.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];$.animations.push(W(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),X=K(J.textures),U=K(J.images),N=K(J.shapes),G=K(J.skeletons),q=K(J.animations),E=K(J.nodes);if(H.length>0)Z.geometries=H;if(Y.length>0)Z.materials=Y;if(X.length>0)Z.textures=X;if(U.length>0)Z.images=U;if(N.length>0)Z.shapes=N;if(G.length>0)Z.skeletons=G;if(q.length>0)Z.animations=q;if(E.length>0)Z.nodes=E}return Z.object=$,Z;function K(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let $=J.children[Z];this.add($.clone())}return this}}R8.DEFAULT_UP=new w(0,1,0);R8.DEFAULT_MATRIX_AUTO_UPDATE=!0;R8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var a8=new w,G9=new w,s7=new w,q9=new w,G6=new w,q6=new w,K$=new w,n7=new w,i7=new w,o7=new w,a7=new W8,r7=new W8,t7=new W8;class u8{constructor(J=new w,Q=new w,Z=new w){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,$){$.subVectors(Z,Q),a8.subVectors(J,Q),$.cross(a8);let W=$.lengthSq();if(W>0)return $.multiplyScalar(1/Math.sqrt(W));return $.set(0,0,0)}static getBarycoord(J,Q,Z,$,W){a8.subVectors($,Q),G9.subVectors(Z,Q),s7.subVectors(J,Q);let K=a8.dot(a8),H=a8.dot(G9),Y=a8.dot(s7),X=G9.dot(G9),U=G9.dot(s7),N=K*X-H*H;if(N===0)return W.set(0,0,0),null;let G=1/N,q=(X*Y-H*U)*G,E=(K*U-H*Y)*G;return W.set(1-q-E,E,q)}static containsPoint(J,Q,Z,$){if(this.getBarycoord(J,Q,Z,$,q9)===null)return!1;return q9.x>=0&&q9.y>=0&&q9.x+q9.y<=1}static getInterpolation(J,Q,Z,$,W,K,H,Y){if(this.getBarycoord(J,Q,Z,$,q9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(W,q9.x),Y.addScaledVector(K,q9.y),Y.addScaledVector(H,q9.z),Y}static getInterpolatedAttribute(J,Q,Z,$,W,K){return a7.setScalar(0),r7.setScalar(0),t7.setScalar(0),a7.fromBufferAttribute(J,Q),r7.fromBufferAttribute(J,Z),t7.fromBufferAttribute(J,$),K.setScalar(0),K.addScaledVector(a7,W.x),K.addScaledVector(r7,W.y),K.addScaledVector(t7,W.z),K}static isFrontFacing(J,Q,Z,$){return a8.subVectors(Z,Q),G9.subVectors(J,Q),a8.cross(G9).dot($)<0?!0:!1}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,$){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Q,Z,$){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return a8.subVectors(this.c,this.b),G9.subVectors(this.a,this.b),a8.cross(G9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return u8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return u8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,$,W){return u8.getInterpolation(J,this.a,this.b,this.c,Q,Z,$,W)}containsPoint(J){return u8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return u8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,$=this.b,W=this.c,K,H;G6.subVectors($,Z),q6.subVectors(W,Z),n7.subVectors(J,Z);let Y=G6.dot(n7),X=q6.dot(n7);if(Y<=0&&X<=0)return Q.copy(Z);i7.subVectors(J,$);let U=G6.dot(i7),N=q6.dot(i7);if(U>=0&&N<=U)return Q.copy($);let G=Y*N-U*X;if(G<=0&&Y>=0&&U<=0)return K=Y/(Y-U),Q.copy(Z).addScaledVector(G6,K);o7.subVectors(J,W);let q=G6.dot(o7),E=q6.dot(o7);if(E>=0&&q<=E)return Q.copy(W);let F=q*X-Y*E;if(F<=0&&X>=0&&E<=0)return H=X/(X-E),Q.copy(Z).addScaledVector(q6,H);let R=U*E-q*N;if(R<=0&&N-U>=0&&q-E>=0)return K$.subVectors(W,$),H=(N-U)/(N-U+(q-E)),Q.copy($).addScaledVector(K$,H);let D=1/(R+F+G);return K=F*D,H=G*D,Q.copy(Z).addScaledVector(G6,K).addScaledVector(q6,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var IW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},B9={h:0,s:0,l:0},wJ={h:0,s:0,l:0};function e7(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class i0{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,a0.toWorkingColorSpace(this,Q),this}setRGB(J,Q,Z,$=a0.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,a0.toWorkingColorSpace(this,$),this}setHSL(J,Q,Z,$=a0.workingColorSpace){if(J=aQ(J,1),Q=u0(Q,0,1),Z=u0(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let W=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,K=2*Z-W;this.r=e7(K,W,J+0.3333333333333333),this.g=e7(K,W,J),this.b=e7(K,W,J-0.3333333333333333)}return a0.toWorkingColorSpace(this,$),this}setStyle(J,Q="srgb"){function Z(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,K=$[1],H=$[2];switch(K){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(H))return Z(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(H))return Z(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(H))return Z(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=$[1],K=W.length;if(K===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(W,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=IW[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=E9(J.r),this.g=E9(J.g),this.b=E9(J.b),this}copyLinearToSRGB(J){return this.r=M6(J.r),this.g=M6(J.g),this.b=M6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return a0.fromWorkingColorSpace(w8.copy(this),J),Math.round(u0(w8.r*255,0,255))*65536+Math.round(u0(w8.g*255,0,255))*256+Math.round(u0(w8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=a0.workingColorSpace){a0.fromWorkingColorSpace(w8.copy(this),Q);let{r:Z,g:$,b:W}=w8,K=Math.max(Z,$,W),H=Math.min(Z,$,W),Y,X,U=(H+K)/2;if(H===K)Y=0,X=0;else{let N=K-H;switch(X=U<=0.5?N/(K+H):N/(2-K-H),K){case Z:Y=($-W)/N+($<W?6:0);break;case $:Y=(W-Z)/N+2;break;case W:Y=(Z-$)/N+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=a0.workingColorSpace){return a0.fromWorkingColorSpace(w8.copy(this),Q),J.r=w8.r,J.g=w8.g,J.b=w8.b,J}getStyle(J="srgb"){a0.fromWorkingColorSpace(w8.copy(this),J);let{r:Q,g:Z,b:$}=w8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round($*255)})`}offsetHSL(J,Q,Z){return this.getHSL(B9),this.setHSL(B9.h+J,B9.s+Q,B9.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){this.getHSL(B9),J.getHSL(wJ);let Z=d6(B9.h,wJ.h,Q),$=d6(B9.s,wJ.s,Q),W=d6(B9.l,wJ.l,Q);return this.setHSL(Z,$,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,$=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*Z+W[6]*$,this.g=W[1]*Q+W[4]*Z+W[7]*$,this.b=W[2]*Q+W[5]*Z+W[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var w8=new i0;i0.NAMES=IW;var HH=0;class c9 extends F9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:HH++}),this.uuid=d9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(Z);else if($&&$.isVector3&&(Z&&Z.isVector3))$.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Z.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.shadowSide!==null)Z.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Z.blending=this.blending;if(this.side!==0)Z.side=this.side;if(this.vertexColors===!0)Z.vertexColors=!0;if(this.opacity<1)Z.opacity=this.opacity;if(this.transparent===!0)Z.transparent=!0;if(this.blendSrc!==204)Z.blendSrc=this.blendSrc;if(this.blendDst!==205)Z.blendDst=this.blendDst;if(this.blendEquation!==100)Z.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Z.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Z.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Z.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Z.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Z.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Z.depthFunc=this.depthFunc;if(this.depthTest===!1)Z.depthTest=this.depthTest;if(this.depthWrite===!1)Z.depthWrite=this.depthWrite;if(this.colorWrite===!1)Z.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Z.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Z.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Z.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Z.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Z.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Z.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Z.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Z.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Z.rotation=this.rotation;if(this.polygonOffset===!0)Z.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Z.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Z.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Z.linewidth=this.linewidth;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.dithering===!0)Z.dithering=!0;if(this.alphaTest>0)Z.alphaTest=this.alphaTest;if(this.alphaHash===!0)Z.alphaHash=!0;if(this.alphaToCoverage===!0)Z.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Z.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Z.forceSinglePass=!0;if(this.wireframe===!0)Z.wireframe=!0;if(this.wireframeLinewidth>1)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Z.flatShading=!0;if(this.visible===!1)Z.visible=!1;if(this.toneMapped===!1)Z.toneMapped=!1;if(this.fog===!1)Z.fog=!1;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function $(W){let K=[];for(let H in W){let Y=W[H];delete Y.metadata,K.push(Y)}return K}if(Q){let W=$(J.textures),K=$(J.images);if(W.length>0)Z.textures=W;if(K.length>0)Z.images=K}return Z}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let $=Q.length;Z=new Array($);for(let W=0;W!==$;++W)Z[W]=Q[W].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class w6 extends c9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var F8=new w,AJ=new Y0;class c8{constructor(J,Q,Z=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let $=0,W=this.itemSize;$<W;$++)this.array[J+$]=Q.array[Z+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)AJ.fromBufferAttribute(this,Q),AJ.applyMatrix3(J),this.setXY(Q,AJ.x,AJ.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)F8.fromBufferAttribute(this,Q),F8.applyMatrix3(J),this.setXYZ(Q,F8.x,F8.y,F8.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)F8.fromBufferAttribute(this,Q),F8.applyMatrix4(J),this.setXYZ(Q,F8.x,F8.y,F8.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)F8.fromBufferAttribute(this,Q),F8.applyNormalMatrix(J),this.setXYZ(Q,F8.x,F8.y,F8.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)F8.fromBufferAttribute(this,Q),F8.transformDirection(J),this.setXYZ(Q,F8.x,F8.y,F8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=F6(Z,this.array);return Z}setComponent(J,Q,Z){if(this.normalized)Z=S8(Z,this.array);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=F6(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=S8(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=F6(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=S8(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=F6(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=S8(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=F6(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=S8(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=S8(Q,this.array),Z=S8(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,$){if(J*=this.itemSize,this.normalized)Q=S8(Q,this.array),Z=S8(Z,this.array),$=S8($,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=$,this}setXYZW(J,Q,Z,$,W){if(J*=this.itemSize,this.normalized)Q=S8(Q,this.array),Z=S8(Z,this.array),$=S8($,this.array),W=S8(W,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=$,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class N7 extends c8{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class G7 extends c8{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class e0 extends c8{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var YH=0,l8=new U8,JQ=new R8,E6=new w,g8=new u9,g6=new u9,L8=new w;class C8 extends F9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YH++}),this.uuid=d9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((tQ(J))?G7:N7)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let W=new m0().getNormalMatrix(J);Z.applyNormalMatrix(W),Z.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return l8.makeRotationFromQuaternion(J),this.applyMatrix4(l8),this}rotateX(J){return l8.makeRotationX(J),this.applyMatrix4(l8),this}rotateY(J){return l8.makeRotationY(J),this.applyMatrix4(l8),this}rotateZ(J){return l8.makeRotationZ(J),this.applyMatrix4(l8),this}translate(J,Q,Z){return l8.makeTranslation(J,Q,Z),this.applyMatrix4(l8),this}scale(J,Q,Z){return l8.makeScale(J,Q,Z),this.applyMatrix4(l8),this}lookAt(J){return JQ.lookAt(J),JQ.updateMatrix(),this.applyMatrix4(JQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(E6).negate(),this.translate(E6.x,E6.y,E6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let $=0,W=J.length;$<W;$++){let K=J[$];Z.push(K.x,K.y,K.z||0)}this.setAttribute("position",new e0(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let $=0;$<Z;$++){let W=J[$];Q.setXYZ($,W.x,W.y,W.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new u9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,$=Q.length;Z<$;Z++){let W=Q[Z];if(g8.setFromBufferAttribute(W),this.morphTargetsRelative)L8.addVectors(this.boundingBox.min,g8.min),this.boundingBox.expandByPoint(L8),L8.addVectors(this.boundingBox.max,g8.max),this.boundingBox.expandByPoint(L8);else this.boundingBox.expandByPoint(g8.min),this.boundingBox.expandByPoint(g8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new WJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(J){let Z=this.boundingSphere.center;if(g8.setFromBufferAttribute(J),Q)for(let W=0,K=Q.length;W<K;W++){let H=Q[W];if(g6.setFromBufferAttribute(H),this.morphTargetsRelative)L8.addVectors(g8.min,g6.min),g8.expandByPoint(L8),L8.addVectors(g8.max,g6.max),g8.expandByPoint(L8);else g8.expandByPoint(g6.min),g8.expandByPoint(g6.max)}g8.getCenter(Z);let $=0;for(let W=0,K=J.count;W<K;W++)L8.fromBufferAttribute(J,W),$=Math.max($,Z.distanceToSquared(L8));if(Q)for(let W=0,K=Q.length;W<K;W++){let H=Q[W],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if(L8.fromBufferAttribute(H,X),Y)E6.fromBufferAttribute(J,X),L8.add(E6);$=Math.max($,Z.distanceToSquared(L8))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:$,uv:W}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new c8(new Float32Array(4*Z.count),4));let K=this.getAttribute("tangent"),H=[],Y=[];for(let P=0;P<Z.count;P++)H[P]=new w,Y[P]=new w;let X=new w,U=new w,N=new w,G=new Y0,q=new Y0,E=new Y0,F=new w,R=new w;function D(P,g,V){X.fromBufferAttribute(Z,P),U.fromBufferAttribute(Z,g),N.fromBufferAttribute(Z,V),G.fromBufferAttribute(W,P),q.fromBufferAttribute(W,g),E.fromBufferAttribute(W,V),U.sub(X),N.sub(X),q.sub(G),E.sub(G);let L=1/(q.x*E.y-E.x*q.y);if(!isFinite(L))return;F.copy(U).multiplyScalar(E.y).addScaledVector(N,-q.y).multiplyScalar(L),R.copy(N).multiplyScalar(q.x).addScaledVector(U,-E.x).multiplyScalar(L),H[P].add(F),H[g].add(F),H[V].add(F),Y[P].add(R),Y[g].add(R),Y[V].add(R)}let O=this.groups;if(O.length===0)O=[{start:0,count:J.count}];for(let P=0,g=O.length;P<g;++P){let V=O[P],L=V.start,T=V.count;for(let y=L,h=L+T;y<h;y+=3)D(J.getX(y+0),J.getX(y+1),J.getX(y+2))}let B=new w,M=new w,I=new w,S=new w;function _(P){I.fromBufferAttribute($,P),S.copy(I);let g=H[P];B.copy(g),B.sub(I.multiplyScalar(I.dot(g))).normalize(),M.crossVectors(S,g);let L=M.dot(Y[P])<0?-1:1;K.setXYZW(P,B.x,B.y,B.z,L)}for(let P=0,g=O.length;P<g;++P){let V=O[P],L=V.start,T=V.count;for(let y=L,h=L+T;y<h;y+=3)_(J.getX(y+0)),_(J.getX(y+1)),_(J.getX(y+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0)Z=new c8(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let G=0,q=Z.count;G<q;G++)Z.setXYZ(G,0,0,0);let $=new w,W=new w,K=new w,H=new w,Y=new w,X=new w,U=new w,N=new w;if(J)for(let G=0,q=J.count;G<q;G+=3){let E=J.getX(G+0),F=J.getX(G+1),R=J.getX(G+2);$.fromBufferAttribute(Q,E),W.fromBufferAttribute(Q,F),K.fromBufferAttribute(Q,R),U.subVectors(K,W),N.subVectors($,W),U.cross(N),H.fromBufferAttribute(Z,E),Y.fromBufferAttribute(Z,F),X.fromBufferAttribute(Z,R),H.add(U),Y.add(U),X.add(U),Z.setXYZ(E,H.x,H.y,H.z),Z.setXYZ(F,Y.x,Y.y,Y.z),Z.setXYZ(R,X.x,X.y,X.z)}else for(let G=0,q=Q.count;G<q;G+=3)$.fromBufferAttribute(Q,G+0),W.fromBufferAttribute(Q,G+1),K.fromBufferAttribute(Q,G+2),U.subVectors(K,W),N.subVectors($,W),U.cross(N),Z.setXYZ(G+0,U.x,U.y,U.z),Z.setXYZ(G+1,U.x,U.y,U.z),Z.setXYZ(G+2,U.x,U.y,U.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)L8.fromBufferAttribute(J,Q),L8.normalize(),J.setXYZ(Q,L8.x,L8.y,L8.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:N}=H,G=new X.constructor(Y.length*U),q=0,E=0;for(let F=0,R=Y.length;F<R;F++){if(H.isInterleavedBufferAttribute)q=Y[F]*H.data.stride+H.offset;else q=Y[F]*U;for(let D=0;D<U;D++)G[E++]=X[q++]}return new c8(G,U,N)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new C8,Z=this.index.array,$=this.attributes;for(let H in $){let Y=$[H],X=J(Y,Z);Q.setAttribute(H,X)}let W=this.morphAttributes;for(let H in W){let Y=[],X=W[H];for(let U=0,N=X.length;U<N;U++){let G=X[U],q=J(G,Z);Y.push(q)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let X=K[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let Y in Z){let X=Z[Y];J.data.attributes[Y]=X.toJSON(J.data)}let $={},W=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let N=0,G=X.length;N<G;N++){let q=X[N];U.push(q.toJSON(J.data))}if(U.length>0)$[Y]=U,W=!0}if(W)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere={center:H.center.toArray(),radius:H.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone(Q));let $=J.attributes;for(let X in $){let U=$[X];this.setAttribute(X,U.clone(Q))}let W=J.morphAttributes;for(let X in W){let U=[],N=W[X];for(let G=0,q=N.length;G<q;G++)U.push(N[G].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let N=K[X];this.addGroup(N.start,N.count,N.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var H$=new U8,v9=new KJ,PJ=new WJ,Y$=new w,TJ=new w,SJ=new w,jJ=new w,QQ=new w,yJ=new w,U$=new w,fJ=new w;class i extends R8{constructor(J=new C8,Q=new w6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let $=Q[Z[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=$.length;W<K;W++){let H=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=W}}}}getVertexPosition(J,Q){let Z=this.geometry,$=Z.attributes.position,W=Z.morphAttributes.position,K=Z.morphTargetsRelative;Q.fromBufferAttribute($,J);let H=this.morphTargetInfluences;if(W&&H){yJ.set(0,0,0);for(let Y=0,X=W.length;Y<X;Y++){let U=H[Y],N=W[Y];if(U===0)continue;if(QQ.fromBufferAttribute(N,J),K)yJ.addScaledVector(QQ,U);else yJ.addScaledVector(QQ.sub(Q),U)}Q.add(yJ)}return Q}raycast(J,Q){let Z=this.geometry,$=this.material,W=this.matrixWorld;if($===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(PJ.copy(Z.boundingSphere),PJ.applyMatrix4(W),v9.copy(J.ray).recast(J.near),PJ.containsPoint(v9.origin)===!1){if(v9.intersectSphere(PJ,Y$)===null)return;if(v9.origin.distanceToSquared(Y$)>(J.far-J.near)**2)return}if(H$.copy(W).invert(),v9.copy(J.ray).applyMatrix4(H$),Z.boundingBox!==null){if(v9.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,v9)}_computeIntersections(J,Q,Z){let $,W=this.geometry,K=this.material,H=W.index,Y=W.attributes.position,X=W.attributes.uv,U=W.attributes.uv1,N=W.attributes.normal,G=W.groups,q=W.drawRange;if(H!==null)if(Array.isArray(K))for(let E=0,F=G.length;E<F;E++){let R=G[E],D=K[R.materialIndex],O=Math.max(R.start,q.start),B=Math.min(H.count,Math.min(R.start+R.count,q.start+q.count));for(let M=O,I=B;M<I;M+=3){let S=H.getX(M),_=H.getX(M+1),P=H.getX(M+2);if($=vJ(this,D,J,Z,X,U,N,S,_,P),$)$.faceIndex=Math.floor(M/3),$.face.materialIndex=R.materialIndex,Q.push($)}}else{let E=Math.max(0,q.start),F=Math.min(H.count,q.start+q.count);for(let R=E,D=F;R<D;R+=3){let O=H.getX(R),B=H.getX(R+1),M=H.getX(R+2);if($=vJ(this,K,J,Z,X,U,N,O,B,M),$)$.faceIndex=Math.floor(R/3),Q.push($)}}else if(Y!==void 0)if(Array.isArray(K))for(let E=0,F=G.length;E<F;E++){let R=G[E],D=K[R.materialIndex],O=Math.max(R.start,q.start),B=Math.min(Y.count,Math.min(R.start+R.count,q.start+q.count));for(let M=O,I=B;M<I;M+=3){let S=M,_=M+1,P=M+2;if($=vJ(this,D,J,Z,X,U,N,S,_,P),$)$.faceIndex=Math.floor(M/3),$.face.materialIndex=R.materialIndex,Q.push($)}}else{let E=Math.max(0,q.start),F=Math.min(Y.count,q.start+q.count);for(let R=E,D=F;R<D;R+=3){let O=R,B=R+1,M=R+2;if($=vJ(this,K,J,Z,X,U,N,O,B,M),$)$.faceIndex=Math.floor(R/3),Q.push($)}}}}function UH(J,Q,Z,$,W,K,H,Y){let X;if(Q.side===1)X=$.intersectTriangle(H,K,W,!0,Y);else X=$.intersectTriangle(W,K,H,Q.side===0,Y);if(X===null)return null;fJ.copy(Y),fJ.applyMatrix4(J.matrixWorld);let U=Z.ray.origin.distanceTo(fJ);if(U<Z.near||U>Z.far)return null;return{distance:U,point:fJ.clone(),object:J}}function vJ(J,Q,Z,$,W,K,H,Y,X,U){J.getVertexPosition(Y,TJ),J.getVertexPosition(X,SJ),J.getVertexPosition(U,jJ);let N=UH(J,Q,Z,$,TJ,SJ,jJ,U$);if(N){let G=new w;if(u8.getBarycoord(U$,TJ,SJ,jJ,G),W)N.uv=u8.getInterpolatedAttribute(W,Y,X,U,G,new Y0);if(K)N.uv1=u8.getInterpolatedAttribute(K,Y,X,U,G,new Y0);if(H){if(N.normal=u8.getInterpolatedAttribute(H,Y,X,U,G,new w),N.normal.dot($.direction)>0)N.normal.multiplyScalar(-1)}let q={a:Y,b:X,c:U,normal:new w,materialIndex:0};u8.getNormal(TJ,SJ,jJ,q.normal),N.face=q,N.barycoord=G}return N}class S0 extends C8{constructor(J=1,Q=1,Z=1,$=1,W=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:$,heightSegments:W,depthSegments:K};let H=this;$=Math.floor($),W=Math.floor(W),K=Math.floor(K);let Y=[],X=[],U=[],N=[],G=0,q=0;E("z","y","x",-1,-1,Z,Q,J,K,W,0),E("z","y","x",1,-1,Z,Q,-J,K,W,1),E("x","z","y",1,1,J,Z,Q,$,K,2),E("x","z","y",1,-1,J,Z,-Q,$,K,3),E("x","y","z",1,-1,J,Q,Z,$,W,4),E("x","y","z",-1,-1,J,Q,-Z,$,W,5),this.setIndex(Y),this.setAttribute("position",new e0(X,3)),this.setAttribute("normal",new e0(U,3)),this.setAttribute("uv",new e0(N,2));function E(F,R,D,O,B,M,I,S,_,P,g){let V=M/_,L=I/P,T=M/2,y=I/2,h=S/2,p=_+1,u=P+1,l=0,a=0,j=new w;for(let e=0;e<u;e++){let Q0=e*L-y;for(let k0=0;k0<p;k0++){let _0=k0*V-T;j[F]=_0*O,j[R]=Q0*B,j[D]=h,X.push(j.x,j.y,j.z),j[F]=0,j[R]=0,j[D]=S>0?1:-1,U.push(j.x,j.y,j.z),N.push(k0/_),N.push(1-e/P),l+=1}}for(let e=0;e<P;e++)for(let Q0=0;Q0<_;Q0++){let k0=G+Q0+p*e,_0=G+Q0+p*(e+1),c=G+(Q0+1)+p*(e+1),K0=G+(Q0+1)+p*e;Y.push(k0,_0,K0),Y.push(_0,c,K0),a+=6}H.addGroup(q,a,g),q+=a,G+=l}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new S0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function s9(J){let Q={};for(let Z in J){Q[Z]={};for(let $ in J[Z]){let W=J[Z][$];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][$]=null;else Q[Z][$]=W.clone();else if(Array.isArray(W))Q[Z][$]=W.slice();else Q[Z][$]=W}}return Q}function P8(J){let Q={};for(let Z=0;Z<J.length;Z++){let $=s9(J[Z]);for(let W in $)Q[W]=$[W]}return Q}function XH(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function ZZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return a0.workingColorSpace}var CW={clone:s9,merge:P8},NH=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,GH=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class W9 extends c9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NH,this.fragmentShader=GH,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=s9(J.uniforms),this.uniformsGroups=XH(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let $ in this.uniforms){let K=this.uniforms[$].value;if(K&&K.isTexture)Q.uniforms[$]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[$]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[$]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[$]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[$]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[$]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[$]={type:"m4",value:K.toArray()};else Q.uniforms[$]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let $ in this.extensions)if(this.extensions[$]===!0)Z[$]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}}class q7 extends R8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new U8,this.projectionMatrix=new U8,this.projectionMatrixInverse=new U8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var I9=new w,X$=new Y0,N$=new Y0;class I8 extends q7{constructor(J=50,Q=1,Z=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=$,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=h9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(m6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return h9*2*Math.atan(Math.tan(m6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){I9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(I9.x,I9.y).multiplyScalar(-J/I9.z),I9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(I9.x,I9.y).multiplyScalar(-J/I9.z)}getViewSize(J,Q){return this.getViewBounds(J,X$,N$),Q.subVectors(N$,X$)}setViewOffset(J,Q,Z,$,W,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=$,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(m6*0.5*this.fov)/this.zoom,Z=2*Q,$=this.aspect*Z,W=-0.5*$,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=K;W+=K.offsetX*$/Y,Q-=K.offsetY*Z/X,$*=K.width/Y,Z*=K.height/X}let H=this.filmOffset;if(H!==0)W+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+$,Q,Q-Z,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var D6=-90,O6=1;class $Z extends R8{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new I8(D6,O6,J,Q);$.layers=this.layers,this.add($);let W=new I8(D6,O6,J,Q);W.layers=this.layers,this.add(W);let K=new I8(D6,O6,J,Q);K.layers=this.layers,this.add(K);let H=new I8(D6,O6,J,Q);H.layers=this.layers,this.add(H);let Y=new I8(D6,O6,J,Q);Y.layers=this.layers,this.add(Y);let X=new I8(D6,O6,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,$,W,K,H,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,K,H,Y,X,U]=this.children,N=J.getRenderTarget(),G=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),E=J.xr.enabled;J.xr.enabled=!1;let F=Z.texture.generateMipmaps;Z.texture.generateMipmaps=!1,J.setRenderTarget(Z,0,$),J.render(Q,W),J.setRenderTarget(Z,1,$),J.render(Q,K),J.setRenderTarget(Z,2,$),J.render(Q,H),J.setRenderTarget(Z,3,$),J.render(Q,Y),J.setRenderTarget(Z,4,$),J.render(Q,X),Z.texture.generateMipmaps=F,J.setRenderTarget(Z,5,$),J.render(Q,U),J.setRenderTarget(N,G,q),J.xr.enabled=E,Z.texture.needsPMREMUpdate=!0}}class E7 extends A8{constructor(J,Q,Z,$,W,K,H,Y,X,U){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,Z,$,W,K,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class WZ extends R9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},$=[Z,Z,Z,Z,Z,Z];this.texture=new E7($,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new S0(5,5,5),W=new W9({name:"CubemapFromEquirect",uniforms:s9(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=Q;let K=new i($,W),H=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new $Z(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q,Z,$){let W=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,Z,$);J.setRenderTarget(W)}}class HJ{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new i0(J),this.density=Q}clone(){return new HJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class A6 extends R8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new t8,this.environmentIntensity=1,this.environmentRotation=new t8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var ZQ=new w,qH=new w,EH=new m0;class r8{constructor(J=new w(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,$){return this.normal.set(J,Q,Z),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let $=ZQ.subVectors(Z,Q).cross(qH.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let Z=J.delta(ZQ),$=this.normal.dot(Z);if($===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/$;if(W<0||W>1)return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||EH.getNormalMatrix(J),$=this.coplanarPoint(ZQ).applyMatrix4(J),W=this.normal.applyMatrix3(Z).normalize();return this.constant=-$.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var b9=new WJ,bJ=new w;class YJ{constructor(J=new r8,Q=new r8,Z=new r8,$=new r8,W=new r8,K=new r8){this.planes=[J,Q,Z,$,W,K]}set(J,Q,Z,$,W,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy(Z),H[3].copy($),H[4].copy(W),H[5].copy(K),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000){let Z=this.planes,$=J.elements,W=$[0],K=$[1],H=$[2],Y=$[3],X=$[4],U=$[5],N=$[6],G=$[7],q=$[8],E=$[9],F=$[10],R=$[11],D=$[12],O=$[13],B=$[14],M=$[15];if(Z[0].setComponents(Y-W,G-X,R-q,M-D).normalize(),Z[1].setComponents(Y+W,G+X,R+q,M+D).normalize(),Z[2].setComponents(Y+K,G+U,R+E,M+O).normalize(),Z[3].setComponents(Y-K,G-U,R-E,M-O).normalize(),Z[4].setComponents(Y-H,G-N,R-F,M-B).normalize(),Q===2000)Z[5].setComponents(Y+H,G+N,R+F,M+B).normalize();else if(Q===2001)Z[5].setComponents(H,N,F,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();b9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();b9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(b9)}intersectsSprite(J){return b9.center.set(0,0,0),b9.radius=0.7071067811865476,b9.applyMatrix4(J.matrixWorld),this.intersectsSphere(b9)}intersectsSphere(J){let Q=this.planes,Z=J.center,$=-J.radius;for(let W=0;W<6;W++)if(Q[W].distanceToPoint(Z)<$)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let $=Q[Z];if(bJ.x=$.normal.x>0?J.max.x:J.min.x,bJ.y=$.normal.y>0?J.max.y:J.min.y,bJ.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(bJ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class K8 extends R8{constructor(){super();this.isGroup=!0,this.type="Group"}}class D7 extends A8{constructor(J,Q,Z,$,W,K,H,Y,X){super(J,Q,Z,$,W,K,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class O7 extends A8{constructor(J,Q,Z,$,W,K,H,Y,X,U=1026){if(U!==1026&&U!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Z===void 0&&U===1026)Z=1014;if(Z===void 0&&U===1027)Z=1020;super(null,$,W,K,H,Y,U,Z,X);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=H!==void 0?H:1003,this.minFilter=Y!==void 0?Y:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class s8{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let Z=this.getUtoTmapping(J);return this.getPoint(Z,Q)}getPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));return Q}getSpacedPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPointAt(Z/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],Z,$=this.getPoint(0),W=0;Q.push(0);for(let K=1;K<=J;K++)Z=this.getPoint(K/J),W+=Z.distanceTo($),Q.push(W),$=Z;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let Z=this.getLengths(),$=0,W=Z.length,K;if(Q)K=Q;else K=J*Z[W-1];let H=0,Y=W-1,X;while(H<=Y)if($=Math.floor(H+(Y-H)/2),X=Z[$]-K,X<0)H=$+1;else if(X>0)Y=$-1;else{Y=$;break}if($=Y,Z[$]===K)return $/(W-1);let U=Z[$],G=Z[$+1]-U,q=(K-U)/G;return($+q)/(W-1)}getTangent(J,Q){let $=J-0.0001,W=J+0.0001;if($<0)$=0;if(W>1)W=1;let K=this.getPoint($),H=this.getPoint(W),Y=Q||(K.isVector2?new Y0:new w);return Y.copy(H).sub(K).normalize(),Y}getTangentAt(J,Q){let Z=this.getUtoTmapping(J);return this.getTangent(Z,Q)}computeFrenetFrames(J,Q){let Z=new w,$=[],W=[],K=[],H=new w,Y=new U8;for(let q=0;q<=J;q++){let E=q/J;$[q]=this.getTangentAt(E,new w)}W[0]=new w,K[0]=new w;let X=Number.MAX_VALUE,U=Math.abs($[0].x),N=Math.abs($[0].y),G=Math.abs($[0].z);if(U<=X)X=U,Z.set(1,0,0);if(N<=X)X=N,Z.set(0,1,0);if(G<=X)Z.set(0,0,1);H.crossVectors($[0],Z).normalize(),W[0].crossVectors($[0],H),K[0].crossVectors($[0],W[0]);for(let q=1;q<=J;q++){if(W[q]=W[q-1].clone(),K[q]=K[q-1].clone(),H.crossVectors($[q-1],$[q]),H.length()>Number.EPSILON){H.normalize();let E=Math.acos(u0($[q-1].dot($[q]),-1,1));W[q].applyMatrix4(Y.makeRotationAxis(H,E))}K[q].crossVectors($[q],W[q])}if(Q===!0){let q=Math.acos(u0(W[0].dot(W[J]),-1,1));if(q/=J,$[0].dot(H.crossVectors(W[0],W[J]))>0)q=-q;for(let E=1;E<=J;E++)W[E].applyMatrix4(Y.makeRotationAxis($[E],q*E)),K[E].crossVectors($[E],W[E])}return{tangents:$,normals:W,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class UJ extends s8{constructor(J=0,Q=0,Z=1,$=1,W=0,K=Math.PI*2,H=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=Z,this.yRadius=$,this.aStartAngle=W,this.aEndAngle=K,this.aClockwise=H,this.aRotation=Y}getPoint(J,Q=new Y0){let Z=Q,$=Math.PI*2,W=this.aEndAngle-this.aStartAngle,K=Math.abs(W)<Number.EPSILON;while(W<0)W+=$;while(W>$)W-=$;if(W<Number.EPSILON)if(K)W=0;else W=$;if(this.aClockwise===!0&&!K)if(W===$)W=-$;else W=W-$;let H=this.aStartAngle+J*W,Y=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),N=Math.sin(this.aRotation),G=Y-this.aX,q=X-this.aY;Y=G*U-q*N+this.aX,X=G*N+q*U+this.aY}return Z.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class KZ extends UJ{constructor(J,Q,Z,$,W,K){super(J,Q,Z,Z,$,W,K);this.isArcCurve=!0,this.type="ArcCurve"}}function HZ(){let J=0,Q=0,Z=0,$=0;function W(K,H,Y,X){J=K,Q=Y,Z=-3*K+3*H-2*Y-X,$=2*K-2*H+Y+X}return{initCatmullRom:function(K,H,Y,X,U){W(H,Y,U*(Y-K),U*(X-H))},initNonuniformCatmullRom:function(K,H,Y,X,U,N,G){let q=(H-K)/U-(Y-K)/(U+N)+(Y-H)/N,E=(Y-H)/N-(X-H)/(N+G)+(X-Y)/G;q*=N,E*=N,W(H,Y,q,E)},calc:function(K){let H=K*K,Y=H*K;return J+Q*K+Z*H+$*Y}}}var hJ=new w,$Q=new HZ,WQ=new HZ,KQ=new HZ;class n9 extends s8{constructor(J=[],Q=!1,Z="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=Z,this.tension=$}getPoint(J,Q=new w){let Z=Q,$=this.points,W=$.length,K=(W-(this.closed?0:1))*J,H=Math.floor(K),Y=K-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/W)+1)*W;else if(Y===0&&H===W-1)H=W-2,Y=1;let X,U;if(this.closed||H>0)X=$[(H-1)%W];else hJ.subVectors($[0],$[1]).add($[0]),X=hJ;let N=$[H%W],G=$[(H+1)%W];if(this.closed||H+2<W)U=$[(H+2)%W];else hJ.subVectors($[W-1],$[W-2]).add($[W-1]),U=hJ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let q=this.curveType==="chordal"?0.5:0.25,E=Math.pow(X.distanceToSquared(N),q),F=Math.pow(N.distanceToSquared(G),q),R=Math.pow(G.distanceToSquared(U),q);if(F<0.0001)F=1;if(E<0.0001)E=F;if(R<0.0001)R=F;$Q.initNonuniformCatmullRom(X.x,N.x,G.x,U.x,E,F,R),WQ.initNonuniformCatmullRom(X.y,N.y,G.y,U.y,E,F,R),KQ.initNonuniformCatmullRom(X.z,N.z,G.z,U.z,E,F,R)}else if(this.curveType==="catmullrom")$Q.initCatmullRom(X.x,N.x,G.x,U.x,this.tension),WQ.initCatmullRom(X.y,N.y,G.y,U.y,this.tension),KQ.initCatmullRom(X.z,N.z,G.z,U.z,this.tension);return Z.set($Q.calc(Y),WQ.calc(Y),KQ.calc(Y)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let $=this.points[Q];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push(new w().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function G$(J,Q,Z,$,W){let K=($-Q)*0.5,H=(W-Z)*0.5,Y=J*J,X=J*Y;return(2*Z-2*$+K+H)*X+(-3*Z+3*$-2*K-H)*Y+K*J+Z}function DH(J,Q){let Z=1-J;return Z*Z*Q}function OH(J,Q){return 2*(1-J)*J*Q}function FH(J,Q){return J*J*Q}function l6(J,Q,Z,$){return DH(J,Q)+OH(J,Z)+FH(J,$)}function RH(J,Q){let Z=1-J;return Z*Z*Z*Q}function MH(J,Q){let Z=1-J;return 3*Z*Z*J*Q}function kH(J,Q){return 3*(1-J)*J*J*Q}function VH(J,Q){return J*J*J*Q}function u6(J,Q,Z,$,W){return RH(J,Q)+MH(J,Z)+kH(J,$)+VH(J,W)}class F7 extends s8{constructor(J=new Y0,Q=new Y0,Z=new Y0,$=new Y0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=Z,this.v3=$}getPoint(J,Q=new Y0){let Z=Q,$=this.v0,W=this.v1,K=this.v2,H=this.v3;return Z.set(u6(J,$.x,W.x,K.x,H.x),u6(J,$.y,W.y,K.y,H.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class YZ extends s8{constructor(J=new w,Q=new w,Z=new w,$=new w){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z,this.v3=$}getPoint(J,Q=new w){let Z=Q,$=this.v0,W=this.v1,K=this.v2,H=this.v3;return Z.set(u6(J,$.x,W.x,K.x,H.x),u6(J,$.y,W.y,K.y,H.y),u6(J,$.z,W.z,K.z,H.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class R7 extends s8{constructor(J=new Y0,Q=new Y0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new Y0){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new Y0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class UZ extends s8{constructor(J=new w,Q=new w){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new w){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new w){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class M7 extends s8{constructor(J=new Y0,Q=new Y0,Z=new Y0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new Y0){let Z=Q,$=this.v0,W=this.v1,K=this.v2;return Z.set(l6(J,$.x,W.x,K.x),l6(J,$.y,W.y,K.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class k7 extends s8{constructor(J=new w,Q=new w,Z=new w){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new w){let Z=Q,$=this.v0,W=this.v1,K=this.v2;return Z.set(l6(J,$.x,W.x,K.x),l6(J,$.y,W.y,K.y),l6(J,$.z,W.z,K.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class V7 extends s8{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new Y0){let Z=Q,$=this.points,W=($.length-1)*J,K=Math.floor(W),H=W-K,Y=$[K===0?K:K-1],X=$[K],U=$[K>$.length-2?$.length-1:K+1],N=$[K>$.length-3?$.length-1:K+2];return Z.set(G$(H,Y.x,X.x,U.x,N.x),G$(H,Y.y,X.y,U.y,N.y)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let $=this.points[Q];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push(new Y0().fromArray($))}return this}}var mJ=Object.freeze({__proto__:null,ArcCurve:KZ,CatmullRomCurve3:n9,CubicBezierCurve:F7,CubicBezierCurve3:YZ,EllipseCurve:UJ,LineCurve:R7,LineCurve3:UZ,QuadraticBezierCurve:M7,QuadraticBezierCurve3:k7,SplineCurve:V7});class XZ extends s8{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let Z=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mJ[Z](Q,J))}return this}getPoint(J,Q){let Z=J*this.getLength(),$=this.getCurveLengths(),W=0;while(W<$.length){if($[W]>=Z){let K=$[W]-Z,H=this.curves[W],Y=H.getLength(),X=Y===0?0:1-K/Y;return H.getPointAt(X,Q)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let Z=0,$=this.curves.length;Z<$;Z++)Q+=this.curves[Z].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],Z;for(let $=0,W=this.curves;$<W.length;$++){let K=W[$],H=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,Y=K.getPoints(H);for(let X=0;X<Y.length;X++){let U=Y[X];if(Z&&Z.equals(U))continue;Q.push(U),Z=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,Z=J.curves.length;Q<Z;Q++){let $=J.curves[Q];this.curves.push($.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,Z=this.curves.length;Q<Z;Q++){let $=this.curves[Q];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,Z=J.curves.length;Q<Z;Q++){let $=J.curves[Q];this.curves.push(new mJ[$.type]().fromJSON($))}return this}}class dJ extends XZ{constructor(J){super();if(this.type="Path",this.currentPoint=new Y0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,Z=J.length;Q<Z;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let Z=new R7(this.currentPoint.clone(),new Y0(J,Q));return this.curves.push(Z),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,Z,$){let W=new M7(this.currentPoint.clone(),new Y0(J,Q),new Y0(Z,$));return this.curves.push(W),this.currentPoint.set(Z,$),this}bezierCurveTo(J,Q,Z,$,W,K){let H=new F7(this.currentPoint.clone(),new Y0(J,Q),new Y0(Z,$),new Y0(W,K));return this.curves.push(H),this.currentPoint.set(W,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),Z=new V7(Q);return this.curves.push(Z),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,Z,$,W,K){let H=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+H,Q+Y,Z,$,W,K),this}absarc(J,Q,Z,$,W,K){return this.absellipse(J,Q,Z,Z,$,W,K),this}ellipse(J,Q,Z,$,W,K,H,Y){let X=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+X,Q+U,Z,$,W,K,H,Y),this}absellipse(J,Q,Z,$,W,K,H,Y){let X=new UJ(J,Q,Z,$,W,K,H,Y);if(this.curves.length>0){let N=X.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(X);let U=X.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class XJ extends C8{constructor(J=1,Q=32,Z=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:Z,thetaLength:$},Q=Math.max(3,Q);let W=[],K=[],H=[],Y=[],X=new w,U=new Y0;K.push(0,0,0),H.push(0,0,1),Y.push(0.5,0.5);for(let N=0,G=3;N<=Q;N++,G+=3){let q=Z+N/Q*$;X.x=J*Math.cos(q),X.y=J*Math.sin(q),K.push(X.x,X.y,X.z),H.push(0,0,1),U.x=(K[G]/J+1)/2,U.y=(K[G+1]/J+1)/2,Y.push(U.x,U.y)}for(let N=1;N<=Q;N++)W.push(N,N+1,0);this.setIndex(W),this.setAttribute("position",new e0(K,3)),this.setAttribute("normal",new e0(H,3)),this.setAttribute("uv",new e0(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new XJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class N8 extends C8{constructor(J=1,Q=1,Z=1,$=32,W=1,K=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:Z,radialSegments:$,heightSegments:W,openEnded:K,thetaStart:H,thetaLength:Y};let X=this;$=Math.floor($),W=Math.floor(W);let U=[],N=[],G=[],q=[],E=0,F=[],R=Z/2,D=0;if(O(),K===!1){if(J>0)B(!0);if(Q>0)B(!1)}this.setIndex(U),this.setAttribute("position",new e0(N,3)),this.setAttribute("normal",new e0(G,3)),this.setAttribute("uv",new e0(q,2));function O(){let M=new w,I=new w,S=0,_=(Q-J)/Z;for(let P=0;P<=W;P++){let g=[],V=P/W,L=V*(Q-J)+J;for(let T=0;T<=$;T++){let y=T/$,h=y*Y+H,p=Math.sin(h),u=Math.cos(h);I.x=L*p,I.y=-V*Z+R,I.z=L*u,N.push(I.x,I.y,I.z),M.set(p,_,u).normalize(),G.push(M.x,M.y,M.z),q.push(y,1-V),g.push(E++)}F.push(g)}for(let P=0;P<$;P++)for(let g=0;g<W;g++){let V=F[g][P],L=F[g+1][P],T=F[g+1][P+1],y=F[g][P+1];if(J>0||g!==0)U.push(V,L,y),S+=3;if(Q>0||g!==W-1)U.push(L,T,y),S+=3}X.addGroup(D,S,0),D+=S}function B(M){let I=E,S=new Y0,_=new w,P=0,g=M===!0?J:Q,V=M===!0?1:-1;for(let T=1;T<=$;T++)N.push(0,R*V,0),G.push(0,V,0),q.push(0.5,0.5),E++;let L=E;for(let T=0;T<=$;T++){let h=T/$*Y+H,p=Math.cos(h),u=Math.sin(h);_.x=g*u,_.y=R*V,_.z=g*p,N.push(_.x,_.y,_.z),G.push(0,V,0),S.x=p*0.5+0.5,S.y=u*0.5*V+0.5,q.push(S.x,S.y),E++}for(let T=0;T<$;T++){let y=I+T,h=L+T;if(M===!0)U.push(h,h+1,y);else U.push(h+1,h,y);P+=3}X.addGroup(D,P,M===!0?1:2),D+=P}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class K9 extends dJ{constructor(J){super(J);this.uuid=d9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let Z=0,$=this.holes.length;Z<$;Z++)Q[Z]=this.holes[Z].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,Z=J.holes.length;Q<Z;Q++){let $=J.holes[Q];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,Z=this.holes.length;Q<Z;Q++){let $=this.holes[Q];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,Z=J.holes.length;Q<Z;Q++){let $=J.holes[Q];this.holes.push(new dJ().fromJSON($))}return this}}var LH={triangulate:function(J,Q,Z=2){let $=Q&&Q.length,W=$?Q[0]*Z:J.length,K=_W(J,0,W,Z,!0),H=[];if(!K||K.next===K.prev)return H;let Y,X,U,N,G,q,E;if($)K=_H(J,Q,K,Z);if(J.length>80*Z){Y=U=J[0],X=N=J[1];for(let F=Z;F<W;F+=Z){if(G=J[F],q=J[F+1],G<Y)Y=G;if(q<X)X=q;if(G>U)U=G;if(q>N)N=q}E=Math.max(U-Y,N-X),E=E!==0?32767/E:0}return s6(K,H,Z,Y,X,E,0),H}};function _W(J,Q,Z,$,W){let K,H;if(W===hH(J,Q,Z,$)>0)for(K=Q;K<Z;K+=$)H=q$(K,J[K],J[K+1],H);else for(K=Z-$;K>=Q;K-=$)H=q$(K,J[K],J[K+1],H);if(H&&L7(H,H.next))i6(H),H=H.next;return H}function x9(J,Q){if(!J)return J;if(!Q)Q=J;let Z=J,$;do if($=!1,!Z.steiner&&(L7(Z,Z.next)||q8(Z.prev,Z,Z.next)===0)){if(i6(Z),Z=Q=Z.prev,Z===Z.next)break;$=!0}else Z=Z.next;while($||Z!==Q);return Q}function s6(J,Q,Z,$,W,K,H){if(!J)return;if(!H&&K)SH(J,$,W,K);let Y=J,X,U;while(J.prev!==J.next){if(X=J.prev,U=J.next,K?BH(J,$,W,K):zH(J)){Q.push(X.i/Z|0),Q.push(J.i/Z|0),Q.push(U.i/Z|0),i6(J),J=U.next,Y=U.next;continue}if(J=U,J===Y){if(!H)s6(x9(J),Q,Z,$,W,K,1);else if(H===1)J=IH(x9(J),Q,Z),s6(J,Q,Z,$,W,K,2);else if(H===2)CH(J,Q,Z,$,W,K);break}}}function zH(J){let Q=J.prev,Z=J,$=J.next;if(q8(Q,Z,$)>=0)return!1;let W=Q.x,K=Z.x,H=$.x,Y=Q.y,X=Z.y,U=$.y,N=W<K?W<H?W:H:K<H?K:H,G=Y<X?Y<U?Y:U:X<U?X:U,q=W>K?W>H?W:H:K>H?K:H,E=Y>X?Y>U?Y:U:X>U?X:U,F=$.next;while(F!==Q){if(F.x>=N&&F.x<=q&&F.y>=G&&F.y<=E&&R6(W,Y,K,X,H,U,F.x,F.y)&&q8(F.prev,F,F.next)>=0)return!1;F=F.next}return!0}function BH(J,Q,Z,$){let W=J.prev,K=J,H=J.next;if(q8(W,K,H)>=0)return!1;let Y=W.x,X=K.x,U=H.x,N=W.y,G=K.y,q=H.y,E=Y<X?Y<U?Y:U:X<U?X:U,F=N<G?N<q?N:q:G<q?G:q,R=Y>X?Y>U?Y:U:X>U?X:U,D=N>G?N>q?N:q:G>q?G:q,O=UQ(E,F,Q,Z,$),B=UQ(R,D,Q,Z,$),M=J.prevZ,I=J.nextZ;while(M&&M.z>=O&&I&&I.z<=B){if(M.x>=E&&M.x<=R&&M.y>=F&&M.y<=D&&M!==W&&M!==H&&R6(Y,N,X,G,U,q,M.x,M.y)&&q8(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,I.x>=E&&I.x<=R&&I.y>=F&&I.y<=D&&I!==W&&I!==H&&R6(Y,N,X,G,U,q,I.x,I.y)&&q8(I.prev,I,I.next)>=0)return!1;I=I.nextZ}while(M&&M.z>=O){if(M.x>=E&&M.x<=R&&M.y>=F&&M.y<=D&&M!==W&&M!==H&&R6(Y,N,X,G,U,q,M.x,M.y)&&q8(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(I&&I.z<=B){if(I.x>=E&&I.x<=R&&I.y>=F&&I.y<=D&&I!==W&&I!==H&&R6(Y,N,X,G,U,q,I.x,I.y)&&q8(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function IH(J,Q,Z){let $=J;do{let W=$.prev,K=$.next.next;if(!L7(W,K)&&wW(W,$,$.next,K)&&n6(W,K)&&n6(K,W))Q.push(W.i/Z|0),Q.push($.i/Z|0),Q.push(K.i/Z|0),i6($),i6($.next),$=J=K;$=$.next}while($!==J);return x9($)}function CH(J,Q,Z,$,W,K){let H=J;do{let Y=H.next.next;while(Y!==H.prev){if(H.i!==Y.i&&fH(H,Y)){let X=AW(H,Y);H=x9(H,H.next),X=x9(X,X.next),s6(H,Q,Z,$,W,K,0),s6(X,Q,Z,$,W,K,0);return}Y=Y.next}H=H.next}while(H!==J)}function _H(J,Q,Z,$){let W=[],K,H,Y,X,U;for(K=0,H=Q.length;K<H;K++){if(Y=Q[K]*$,X=K<H-1?Q[K+1]*$:J.length,U=_W(J,Y,X,$,!1),U===U.next)U.steiner=!0;W.push(yH(U))}W.sort(wH);for(K=0;K<W.length;K++)Z=AH(W[K],Z);return Z}function wH(J,Q){return J.x-Q.x}function AH(J,Q){let Z=PH(J,Q);if(!Z)return Q;let $=AW(Z,J);return x9($,$.next),x9(Z,Z.next)}function PH(J,Q){let Z=Q,$=-1/0,W,K=J.x,H=J.y;do{if(H<=Z.y&&H>=Z.next.y&&Z.next.y!==Z.y){let q=Z.x+(H-Z.y)*(Z.next.x-Z.x)/(Z.next.y-Z.y);if(q<=K&&q>$){if($=q,W=Z.x<Z.next.x?Z:Z.next,q===K)return W}}Z=Z.next}while(Z!==Q);if(!W)return null;let Y=W,X=W.x,U=W.y,N=1/0,G;Z=W;do{if(K>=Z.x&&Z.x>=X&&K!==Z.x&&R6(H<U?K:$,H,X,U,H<U?$:K,H,Z.x,Z.y)){if(G=Math.abs(H-Z.y)/(K-Z.x),n6(Z,J)&&(G<N||G===N&&(Z.x>W.x||Z.x===W.x&&TH(W,Z))))W=Z,N=G}Z=Z.next}while(Z!==Y);return W}function TH(J,Q){return q8(J.prev,J,Q.prev)<0&&q8(Q.next,J,J.next)<0}function SH(J,Q,Z,$){let W=J;do{if(W.z===0)W.z=UQ(W.x,W.y,Q,Z,$);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,jH(W)}function jH(J){let Q,Z,$,W,K,H,Y,X,U=1;do{Z=J,J=null,K=null,H=0;while(Z){H++,$=Z,Y=0;for(Q=0;Q<U;Q++)if(Y++,$=$.nextZ,!$)break;X=U;while(Y>0||X>0&&$){if(Y!==0&&(X===0||!$||Z.z<=$.z))W=Z,Z=Z.nextZ,Y--;else W=$,$=$.nextZ,X--;if(K)K.nextZ=W;else J=W;W.prevZ=K,K=W}Z=$}K.nextZ=null,U*=2}while(H>1);return J}function UQ(J,Q,Z,$,W){return J=(J-Z)*W|0,Q=(Q-$)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function yH(J){let Q=J,Z=J;do{if(Q.x<Z.x||Q.x===Z.x&&Q.y<Z.y)Z=Q;Q=Q.next}while(Q!==J);return Z}function R6(J,Q,Z,$,W,K,H,Y){return(W-H)*(Q-Y)>=(J-H)*(K-Y)&&(J-H)*($-Y)>=(Z-H)*(Q-Y)&&(Z-H)*(K-Y)>=(W-H)*($-Y)}function fH(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!vH(J,Q)&&(n6(J,Q)&&n6(Q,J)&&bH(J,Q)&&(q8(J.prev,J,Q.prev)||q8(J,Q.prev,Q))||L7(J,Q)&&q8(J.prev,J,J.next)>0&&q8(Q.prev,Q,Q.next)>0)}function q8(J,Q,Z){return(Q.y-J.y)*(Z.x-Q.x)-(Q.x-J.x)*(Z.y-Q.y)}function L7(J,Q){return J.x===Q.x&&J.y===Q.y}function wW(J,Q,Z,$){let W=gJ(q8(J,Q,Z)),K=gJ(q8(J,Q,$)),H=gJ(q8(Z,$,J)),Y=gJ(q8(Z,$,Q));if(W!==K&&H!==Y)return!0;if(W===0&&xJ(J,Z,Q))return!0;if(K===0&&xJ(J,$,Q))return!0;if(H===0&&xJ(Z,J,$))return!0;if(Y===0&&xJ(Z,Q,$))return!0;return!1}function xJ(J,Q,Z){return Q.x<=Math.max(J.x,Z.x)&&Q.x>=Math.min(J.x,Z.x)&&Q.y<=Math.max(J.y,Z.y)&&Q.y>=Math.min(J.y,Z.y)}function gJ(J){return J>0?1:J<0?-1:0}function vH(J,Q){let Z=J;do{if(Z.i!==J.i&&Z.next.i!==J.i&&Z.i!==Q.i&&Z.next.i!==Q.i&&wW(Z,Z.next,J,Q))return!0;Z=Z.next}while(Z!==J);return!1}function n6(J,Q){return q8(J.prev,J,J.next)<0?q8(J,Q,J.next)>=0&&q8(J,J.prev,Q)>=0:q8(J,Q,J.prev)<0||q8(J,J.next,Q)<0}function bH(J,Q){let Z=J,$=!1,W=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if(Z.y>K!==Z.next.y>K&&Z.next.y!==Z.y&&W<(Z.next.x-Z.x)*(K-Z.y)/(Z.next.y-Z.y)+Z.x)$=!$;Z=Z.next}while(Z!==J);return $}function AW(J,Q){let Z=new XQ(J.i,J.x,J.y),$=new XQ(Q.i,Q.x,Q.y),W=J.next,K=Q.prev;return J.next=Q,Q.prev=J,Z.next=W,W.prev=Z,$.next=Z,Z.prev=$,K.next=$,$.prev=K,$}function q$(J,Q,Z,$){let W=new XQ(J,Q,Z);if(!$)W.prev=W,W.next=W;else W.next=$.next,W.prev=$,$.next.prev=W,$.next=W;return W}function i6(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function XQ(J,Q,Z){this.i=J,this.x=Q,this.y=Z,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hH(J,Q,Z,$){let W=0;for(let K=Q,H=Z-$;K<Z;K+=$)W+=(J[H]-J[K])*(J[K+1]+J[H+1]),H=K;return W}class D9{static area(J){let Q=J.length,Z=0;for(let $=Q-1,W=0;W<Q;$=W++)Z+=J[$].x*J[W].y-J[W].x*J[$].y;return Z*0.5}static isClockWise(J){return D9.area(J)<0}static triangulateShape(J,Q){let Z=[],$=[],W=[];E$(J),D$(Z,J);let K=J.length;Q.forEach(E$);for(let Y=0;Y<Q.length;Y++)$.push(K),K+=Q[Y].length,D$(Z,Q[Y]);let H=LH.triangulate(Z,$);for(let Y=0;Y<H.length;Y+=3)W.push(H.slice(Y,Y+3));return W}}function E$(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function D$(J,Q){for(let Z=0;Z<Q.length;Z++)J.push(Q[Z].x),J.push(Q[Z].y)}class T9 extends C8{constructor(J=new K9([new Y0(0.5,0.5),new Y0(-0.5,0.5),new Y0(-0.5,-0.5),new Y0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let Z=this,$=[],W=[];for(let H=0,Y=J.length;H<Y;H++){let X=J[H];K(X)}this.setAttribute("position",new e0($,3)),this.setAttribute("uv",new e0(W,2)),this.computeVertexNormals();function K(H){let Y=[],X=Q.curveSegments!==void 0?Q.curveSegments:12,U=Q.steps!==void 0?Q.steps:1,N=Q.depth!==void 0?Q.depth:1,G=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,q=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,E=Q.bevelSize!==void 0?Q.bevelSize:q-0.1,F=Q.bevelOffset!==void 0?Q.bevelOffset:0,R=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,O=Q.UVGenerator!==void 0?Q.UVGenerator:xH,B,M=!1,I,S,_,P;if(D)B=D.getSpacedPoints(U),M=!0,G=!1,I=D.computeFrenetFrames(U,!1),S=new w,_=new w,P=new w;if(!G)R=0,q=0,E=0,F=0;let g=H.extractPoints(X),V=g.shape,L=g.holes;if(!D9.isClockWise(V)){V=V.reverse();for(let s=0,W0=L.length;s<W0;s++){let C=L[s];if(D9.isClockWise(C))L[s]=C.reverse()}}let y=D9.triangulateShape(V,L),h=V;for(let s=0,W0=L.length;s<W0;s++){let C=L[s];V=V.concat(C)}function p(s,W0,C){if(!W0)console.error("THREE.ExtrudeGeometry: vec does not exist");return s.clone().addScaledVector(W0,C)}let u=V.length,l=y.length;function a(s,W0,C){let L0,U0,w0,Z0=s.x-W0.x,v0=s.y-W0.y,q0=C.x-s.x,C0=C.y-s.y,A=Z0*Z0+v0*v0,k=Z0*C0-v0*q0;if(Math.abs(k)>Number.EPSILON){let x=Math.sqrt(A),r=Math.sqrt(q0*q0+C0*C0),J0=W0.x-v0/x,n=W0.y+Z0/x,j0=C.x-C0/r,E0=C.y+q0/r,z0=((j0-J0)*C0-(E0-n)*q0)/(Z0*C0-v0*q0);L0=J0+Z0*z0-s.x,U0=n+v0*z0-s.y;let g0=L0*L0+U0*U0;if(g0<=2)return new Y0(L0,U0);else w0=Math.sqrt(g0/2)}else{let x=!1;if(Z0>Number.EPSILON){if(q0>Number.EPSILON)x=!0}else if(Z0<-Number.EPSILON){if(q0<-Number.EPSILON)x=!0}else if(Math.sign(v0)===Math.sign(C0))x=!0;if(x)L0=-v0,U0=Z0,w0=Math.sqrt(A);else L0=Z0,U0=v0,w0=Math.sqrt(A/2)}return new Y0(L0/w0,U0/w0)}let j=[];for(let s=0,W0=h.length,C=W0-1,L0=s+1;s<W0;s++,C++,L0++){if(C===W0)C=0;if(L0===W0)L0=0;j[s]=a(h[s],h[C],h[L0])}let e=[],Q0,k0=j.concat();for(let s=0,W0=L.length;s<W0;s++){let C=L[s];Q0=[];for(let L0=0,U0=C.length,w0=U0-1,Z0=L0+1;L0<U0;L0++,w0++,Z0++){if(w0===U0)w0=0;if(Z0===U0)Z0=0;Q0[L0]=a(C[L0],C[w0],C[Z0])}e.push(Q0),k0=k0.concat(Q0)}for(let s=0;s<R;s++){let W0=s/R,C=q*Math.cos(W0*Math.PI/2),L0=E*Math.sin(W0*Math.PI/2)+F;for(let U0=0,w0=h.length;U0<w0;U0++){let Z0=p(h[U0],j[U0],L0);D0(Z0.x,Z0.y,-C)}for(let U0=0,w0=L.length;U0<w0;U0++){let Z0=L[U0];Q0=e[U0];for(let v0=0,q0=Z0.length;v0<q0;v0++){let C0=p(Z0[v0],Q0[v0],L0);D0(C0.x,C0.y,-C)}}}let _0=E+F;for(let s=0;s<u;s++){let W0=G?p(V[s],k0[s],_0):V[s];if(!M)D0(W0.x,W0.y,0);else _.copy(I.normals[0]).multiplyScalar(W0.x),S.copy(I.binormals[0]).multiplyScalar(W0.y),P.copy(B[0]).add(_).add(S),D0(P.x,P.y,P.z)}for(let s=1;s<=U;s++)for(let W0=0;W0<u;W0++){let C=G?p(V[W0],k0[W0],_0):V[W0];if(!M)D0(C.x,C.y,N/U*s);else _.copy(I.normals[s]).multiplyScalar(C.x),S.copy(I.binormals[s]).multiplyScalar(C.y),P.copy(B[s]).add(_).add(S),D0(P.x,P.y,P.z)}for(let s=R-1;s>=0;s--){let W0=s/R,C=q*Math.cos(W0*Math.PI/2),L0=E*Math.sin(W0*Math.PI/2)+F;for(let U0=0,w0=h.length;U0<w0;U0++){let Z0=p(h[U0],j[U0],L0);D0(Z0.x,Z0.y,N+C)}for(let U0=0,w0=L.length;U0<w0;U0++){let Z0=L[U0];Q0=e[U0];for(let v0=0,q0=Z0.length;v0<q0;v0++){let C0=p(Z0[v0],Q0[v0],L0);if(!M)D0(C0.x,C0.y,N+C);else D0(C0.x,C0.y+B[U-1].y,B[U-1].x+C)}}}c(),K0();function c(){let s=$.length/3;if(G){let W0=0,C=u*W0;for(let L0=0;L0<l;L0++){let U0=y[L0];$0(U0[2]+C,U0[1]+C,U0[0]+C)}W0=U+R*2,C=u*W0;for(let L0=0;L0<l;L0++){let U0=y[L0];$0(U0[0]+C,U0[1]+C,U0[2]+C)}}else{for(let W0=0;W0<l;W0++){let C=y[W0];$0(C[2],C[1],C[0])}for(let W0=0;W0<l;W0++){let C=y[W0];$0(C[0]+u*U,C[1]+u*U,C[2]+u*U)}}Z.addGroup(s,$.length/3-s,0)}function K0(){let s=$.length/3,W0=0;V0(h,W0),W0+=h.length;for(let C=0,L0=L.length;C<L0;C++){let U0=L[C];V0(U0,W0),W0+=U0.length}Z.addGroup(s,$.length/3-s,1)}function V0(s,W0){let C=s.length;while(--C>=0){let L0=C,U0=C-1;if(U0<0)U0=s.length-1;for(let w0=0,Z0=U+R*2;w0<Z0;w0++){let v0=u*w0,q0=u*(w0+1),C0=W0+L0+v0,A=W0+U0+v0,k=W0+U0+q0,x=W0+L0+q0;R0(C0,A,k,x)}}}function D0(s,W0,C){Y.push(s),Y.push(W0),Y.push(C)}function $0(s,W0,C){b0(s),b0(W0),b0(C);let L0=$.length/3,U0=O.generateTopUV(Z,$,L0-3,L0-2,L0-1);T0(U0[0]),T0(U0[1]),T0(U0[2])}function R0(s,W0,C,L0){b0(s),b0(W0),b0(L0),b0(W0),b0(C),b0(L0);let U0=$.length/3,w0=O.generateSideWallUV(Z,$,U0-6,U0-3,U0-2,U0-1);T0(w0[0]),T0(w0[1]),T0(w0[3]),T0(w0[1]),T0(w0[2]),T0(w0[3])}function b0(s){$.push(Y[s*3+0]),$.push(Y[s*3+1]),$.push(Y[s*3+2])}function T0(s){W.push(s.x),W.push(s.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,Z=this.parameters.options;return gH(Q,Z,J)}static fromJSON(J,Q){let Z=[];for(let W=0,K=J.shapes.length;W<K;W++){let H=Q[J.shapes[W]];Z.push(H)}let $=J.options.extrudePath;if($!==void 0)J.options.extrudePath=new mJ[$.type]().fromJSON($);return new T9(Z,J.options)}}var xH={generateTopUV:function(J,Q,Z,$,W){let K=Q[Z*3],H=Q[Z*3+1],Y=Q[$*3],X=Q[$*3+1],U=Q[W*3],N=Q[W*3+1];return[new Y0(K,H),new Y0(Y,X),new Y0(U,N)]},generateSideWallUV:function(J,Q,Z,$,W,K){let H=Q[Z*3],Y=Q[Z*3+1],X=Q[Z*3+2],U=Q[$*3],N=Q[$*3+1],G=Q[$*3+2],q=Q[W*3],E=Q[W*3+1],F=Q[W*3+2],R=Q[K*3],D=Q[K*3+1],O=Q[K*3+2];if(Math.abs(Y-N)<Math.abs(H-U))return[new Y0(H,1-X),new Y0(U,1-G),new Y0(q,1-F),new Y0(R,1-O)];else return[new Y0(Y,1-X),new Y0(N,1-G),new Y0(E,1-F),new Y0(D,1-O)]}};function gH(J,Q,Z){if(Z.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let K=J[$];Z.shapes.push(K.uuid)}else Z.shapes.push(J.uuid);if(Z.options=Object.assign({},Q),Q.extrudePath!==void 0)Z.options.extrudePath=Q.extrudePath.toJSON();return Z}class p8 extends C8{constructor(J=1,Q=1,Z=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:$};let W=J/2,K=Q/2,H=Math.floor(Z),Y=Math.floor($),X=H+1,U=Y+1,N=J/H,G=Q/Y,q=[],E=[],F=[],R=[];for(let D=0;D<U;D++){let O=D*G-K;for(let B=0;B<X;B++){let M=B*N-W;E.push(M,-O,0),F.push(0,0,1),R.push(B/H),R.push(1-D/Y)}}for(let D=0;D<Y;D++)for(let O=0;O<H;O++){let B=O+X*D,M=O+X*(D+1),I=O+1+X*(D+1),S=O+1+X*D;q.push(B,M,S),q.push(M,I,S)}this.setIndex(q),this.setAttribute("position",new e0(E,3)),this.setAttribute("normal",new e0(F,3)),this.setAttribute("uv",new e0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new p8(J.width,J.height,J.widthSegments,J.heightSegments)}}class NJ extends C8{constructor(J=new K9([new Y0(0,0.5),new Y0(-0.5,-0.5),new Y0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let Z=[],$=[],W=[],K=[],H=0,Y=0;if(Array.isArray(J)===!1)X(J);else for(let U=0;U<J.length;U++)X(J[U]),this.addGroup(H,Y,U),H+=Y,Y=0;this.setIndex(Z),this.setAttribute("position",new e0($,3)),this.setAttribute("normal",new e0(W,3)),this.setAttribute("uv",new e0(K,2));function X(U){let N=$.length/3,G=U.extractPoints(Q),q=G.shape,E=G.holes;if(D9.isClockWise(q)===!1)q=q.reverse();for(let R=0,D=E.length;R<D;R++){let O=E[R];if(D9.isClockWise(O)===!0)E[R]=O.reverse()}let F=D9.triangulateShape(q,E);for(let R=0,D=E.length;R<D;R++){let O=E[R];q=q.concat(O)}for(let R=0,D=q.length;R<D;R++){let O=q[R];$.push(O.x,O.y,0),W.push(0,0,1),K.push(O.x,O.y)}for(let R=0,D=F.length;R<D;R++){let O=F[R],B=O[0]+N,M=O[1]+N,I=O[2]+N;Z.push(B,M,I),Y+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return pH(Q,J)}static fromJSON(J,Q){let Z=[];for(let $=0,W=J.shapes.length;$<W;$++){let K=Q[J.shapes[$]];Z.push(K)}return new NJ(Z,J.curveSegments)}}function pH(J,Q){if(Q.shapes=[],Array.isArray(J))for(let Z=0,$=J.length;Z<$;Z++){let W=J[Z];Q.shapes.push(W.uuid)}else Q.shapes.push(J.uuid);return Q}class GJ extends C8{constructor(J=1,Q=32,Z=16,$=0,W=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:Z,phiStart:$,phiLength:W,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),Z=Math.max(2,Math.floor(Z));let Y=Math.min(K+H,Math.PI),X=0,U=[],N=new w,G=new w,q=[],E=[],F=[],R=[];for(let D=0;D<=Z;D++){let O=[],B=D/Z,M=0;if(D===0&&K===0)M=0.5/Q;else if(D===Z&&Y===Math.PI)M=-0.5/Q;for(let I=0;I<=Q;I++){let S=I/Q;N.x=-J*Math.cos($+S*W)*Math.sin(K+B*H),N.y=J*Math.cos(K+B*H),N.z=J*Math.sin($+S*W)*Math.sin(K+B*H),E.push(N.x,N.y,N.z),G.copy(N).normalize(),F.push(G.x,G.y,G.z),R.push(S+M,1-B),O.push(X++)}U.push(O)}for(let D=0;D<Z;D++)for(let O=0;O<Q;O++){let B=U[D][O+1],M=U[D][O],I=U[D+1][O],S=U[D+1][O+1];if(D!==0||K>0)q.push(B,M,S);if(D!==Z-1||Y<Math.PI)q.push(M,I,S)}this.setIndex(q),this.setAttribute("position",new e0(E,3)),this.setAttribute("normal",new e0(F,3)),this.setAttribute("uv",new e0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new GJ(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class i9 extends C8{constructor(J=1,Q=0.4,Z=12,$=48,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:Z,tubularSegments:$,arc:W},Z=Math.floor(Z),$=Math.floor($);let K=[],H=[],Y=[],X=[],U=new w,N=new w,G=new w;for(let q=0;q<=Z;q++)for(let E=0;E<=$;E++){let F=E/$*W,R=q/Z*Math.PI*2;N.x=(J+Q*Math.cos(R))*Math.cos(F),N.y=(J+Q*Math.cos(R))*Math.sin(F),N.z=Q*Math.sin(R),H.push(N.x,N.y,N.z),U.x=J*Math.cos(F),U.y=J*Math.sin(F),G.subVectors(N,U).normalize(),Y.push(G.x,G.y,G.z),X.push(E/$),X.push(q/Z)}for(let q=1;q<=Z;q++)for(let E=1;E<=$;E++){let F=($+1)*q+E-1,R=($+1)*(q-1)+E-1,D=($+1)*(q-1)+E,O=($+1)*q+E;K.push(F,R,O),K.push(R,D,O)}this.setIndex(K),this.setAttribute("position",new e0(H,3)),this.setAttribute("normal",new e0(Y,3)),this.setAttribute("uv",new e0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new i9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class o9 extends C8{constructor(J=new k7(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),Q=64,Z=1,$=8,W=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:Z,radialSegments:$,closed:W};let K=J.computeFrenetFrames(Q,W);this.tangents=K.tangents,this.normals=K.normals,this.binormals=K.binormals;let H=new w,Y=new w,X=new Y0,U=new w,N=[],G=[],q=[],E=[];F(),this.setIndex(E),this.setAttribute("position",new e0(N,3)),this.setAttribute("normal",new e0(G,3)),this.setAttribute("uv",new e0(q,2));function F(){for(let B=0;B<Q;B++)R(B);R(W===!1?Q:0),O(),D()}function R(B){U=J.getPointAt(B/Q,U);let M=K.normals[B],I=K.binormals[B];for(let S=0;S<=$;S++){let _=S/$*Math.PI*2,P=Math.sin(_),g=-Math.cos(_);Y.x=g*M.x+P*I.x,Y.y=g*M.y+P*I.y,Y.z=g*M.z+P*I.z,Y.normalize(),G.push(Y.x,Y.y,Y.z),H.x=U.x+Z*Y.x,H.y=U.y+Z*Y.y,H.z=U.z+Z*Y.z,N.push(H.x,H.y,H.z)}}function D(){for(let B=1;B<=Q;B++)for(let M=1;M<=$;M++){let I=($+1)*(B-1)+(M-1),S=($+1)*B+(M-1),_=($+1)*B+M,P=($+1)*(B-1)+M;E.push(I,S,P),E.push(S,_,P)}}function O(){for(let B=0;B<=Q;B++)for(let M=0;M<=$;M++)X.x=B/Q,X.y=M/$,q.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new o9(new mJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class r0 extends c9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class NZ extends c9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class GZ extends c9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function pJ(J,Q,Z){if(!J||!Z&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function mH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class P6{constructor(J,Q,Z,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,$=Q[Z],W=Q[Z-1];Z:{J:{let K;Q:{$:if(!(J<$)){for(let H=Z+2;;){if($===void 0){if(J<W)break $;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===H)break;if(W=$,$=Q[++Z],J<$)break J}K=Q.length;break Q}if(!(J>=W)){let H=Q[1];if(J<H)Z=2,W=H;for(let Y=Z-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===Y)break;if($=W,W=Q[--Z-1],J>=W)break J}K=Z,Z=0;break Q}break Z}while(Z<K){let H=Z+K>>>1;if(J<Q[H])K=H;else Z=H+1}if($=Q[Z],W=Q[Z-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,W,$)}return this.interpolate_(Z,W,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,$=this.valueSize,W=J*$;for(let K=0;K!==$;++K)Q[K]=Z[W+K];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class qZ extends P6{constructor(J,Q,Z,$){super(J,Q,Z,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let $=this.parameterPositions,W=J-2,K=J+1,H=$[W],Y=$[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,H=2*Q-Z;break;case 2402:W=$.length-2,H=Q+$[W]-$[W+1];break;default:W=J,H=Z}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*Z-Q;break;case 2402:K=1,Y=Z+$[1]-$[0];break;default:K=J-1,Y=Q}let X=(Z-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(Y-Z),this._offsetPrev=W*U,this._offsetNext=K*U}interpolate_(J,Q,Z,$){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,N=this._offsetNext,G=this._weightPrev,q=this._weightNext,E=(Z-Q)/($-Q),F=E*E,R=F*E,D=-G*R+2*G*F-G*E,O=(1+G)*R+(-1.5-2*G)*F+(-0.5+G)*E+1,B=(-1-q)*R+(1.5+q)*F+0.5*E,M=q*R-q*F;for(let I=0;I!==H;++I)W[I]=D*K[U+I]+O*K[X+I]+B*K[Y+I]+M*K[N+I];return W}}class EZ extends P6{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J,Q,Z,$){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=(Z-Q)/($-Q),N=1-U;for(let G=0;G!==H;++G)W[G]=K[X+G]*N+K[Y+G]*U;return W}}class DZ extends P6{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class J9{constructor(J,Q,Z,$){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=pJ(Q,this.TimeBufferType),this.values=pJ(Z,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:pJ(J.times,Array),values:pJ(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)Z.interpolation=$}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new DZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new EZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new qZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(Z);return console.warn("THREE.KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,$=Q.length;Z!==$;++Z)Q[Z]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,$=Q.length;Z!==$;++Z)Q[Z]*=J}return this}trim(J,Q){let Z=this.times,$=Z.length,W=0,K=$-1;while(W!==$&&Z[W]<J)++W;while(K!==-1&&Z[K]>Q)--K;if(++K,W!==0||K!==$){if(W>=K)K=Math.max(K,1),W=K-1;let H=this.getValueSize();this.times=Z.slice(W,K),this.values=this.values.slice(W*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,$=this.values,W=Z.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==W;H++){let Y=Z[H];if(typeof Y==="number"&&isNaN(Y)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){console.error("THREE.KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if($!==void 0){if(mH($))for(let H=0,Y=$.length;H!==Y;++H){let X=$[H];if(isNaN(X)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),$=this.getInterpolation()===2302,W=J.length-1,K=1;for(let H=1;H<W;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!$){let N=H*Z,G=N-Z,q=N+Z;for(let E=0;E!==Z;++E){let F=Q[N+E];if(F!==Q[G+E]||F!==Q[q+E]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let N=H*Z,G=K*Z;for(let q=0;q!==Z;++q)Q[G+q]=Q[N+q]}++K}}if(W>0){J[K]=J[W];for(let H=W*Z,Y=K*Z,X=0;X!==Z;++X)Q[Y+X]=Q[H+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),$=new this.constructor(this.name,J,Q);return $.createInterpolant=this.createInterpolant,$}}J9.prototype.TimeBufferType=Float32Array;J9.prototype.ValueBufferType=Float32Array;J9.prototype.DefaultInterpolation=2301;class a9 extends J9{constructor(J,Q,Z){super(J,Q,Z)}}a9.prototype.ValueTypeName="bool";a9.prototype.ValueBufferType=Array;a9.prototype.DefaultInterpolation=2300;a9.prototype.InterpolantFactoryMethodLinear=void 0;a9.prototype.InterpolantFactoryMethodSmooth=void 0;class OZ extends J9{}OZ.prototype.ValueTypeName="color";class FZ extends J9{}FZ.prototype.ValueTypeName="number";class RZ extends P6{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J,Q,Z,$){let W=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=(Z-Q)/($-Q),X=J*H;for(let U=X+H;X!==U;X+=4)e8.slerpFlat(W,0,K,X-H,K,X,Y);return W}}class z7 extends J9{InterpolantFactoryMethodLinear(J){return new RZ(this.times,this.values,this.getValueSize(),J)}}z7.prototype.ValueTypeName="quaternion";z7.prototype.InterpolantFactoryMethodSmooth=void 0;class r9 extends J9{constructor(J,Q,Z){super(J,Q,Z)}}r9.prototype.ValueTypeName="string";r9.prototype.ValueBufferType=Array;r9.prototype.DefaultInterpolation=2300;r9.prototype.InterpolantFactoryMethodLinear=void 0;r9.prototype.InterpolantFactoryMethodSmooth=void 0;class MZ extends J9{}MZ.prototype.ValueTypeName="vector";class kZ{constructor(J,Q,Z){let $=this,W=!1,K=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this.itemStart=function(U){if(H++,W===!1){if($.onStart!==void 0)$.onStart(U,K,H)}W=!0},this.itemEnd=function(U){if(K++,$.onProgress!==void 0)$.onProgress(U,K,H);if(K===H){if(W=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(U){if($.onError!==void 0)$.onError(U)},this.resolveURL=function(U){if(Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,N){return X.push(U,N),this},this.removeHandler=function(U){let N=X.indexOf(U);if(N!==-1)X.splice(N,2);return this},this.getHandler=function(U){for(let N=0,G=X.length;N<G;N+=2){let q=X[N],E=X[N+1];if(q.global)q.lastIndex=0;if(q.test(U))return E}return null}}}var PW=new kZ;class VZ{constructor(J){this.manager=J!==void 0?J:PW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let Z=this;return new Promise(function($,W){Z.load(J,$,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}VZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class T6 extends R8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new i0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class B7 extends T6{constructor(J,Q,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(R8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var HQ=new U8,O$=new w,F$=new w;class I7{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y0(512,512),this.map=null,this.mapPass=null,this.matrix=new U8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new YJ,this._frameExtents=new Y0(1,1),this._viewportCount=1,this._viewports=[new W8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,Z=this.matrix;O$.setFromMatrixPosition(J.matrixWorld),Q.position.copy(O$),F$.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(F$),Q.updateMatrixWorld(),HQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(HQ),Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Z.multiply(HQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class TW extends I7{constructor(){super(new I8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,Z=h9*2*J.angle*this.focus,$=this.mapSize.width/this.mapSize.height,W=J.distance||Q.far;if(Z!==Q.fov||$!==Q.aspect||W!==Q.far)Q.fov=Z,Q.aspect=$,Q.far=W,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class C7 extends T6{constructor(J,Q,Z=0,$=Math.PI/3,W=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(R8.DEFAULT_UP),this.updateMatrix(),this.target=new R8,this.distance=Z,this.angle=$,this.penumbra=W,this.decay=K,this.map=null,this.shadow=new TW}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var R$=new U8,p6=new w,YQ=new w;class SW extends I7{constructor(){super(new I8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Y0(4,2),this._viewportCount=6,this._viewports=[new W8(2,1,1,1),new W8(0,1,1,1),new W8(3,1,1,1),new W8(1,1,1,1),new W8(3,0,1,1),new W8(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(J,Q=0){let Z=this.camera,$=this.matrix,W=J.distance||Z.far;if(W!==Z.far)Z.far=W,Z.updateProjectionMatrix();p6.setFromMatrixPosition(J.matrixWorld),Z.position.copy(p6),YQ.copy(Z.position),YQ.add(this._cubeDirections[Q]),Z.up.copy(this._cubeUps[Q]),Z.lookAt(YQ),Z.updateMatrixWorld(),$.makeTranslation(-p6.x,-p6.y,-p6.z),R$.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(R$)}}class t9 extends T6{constructor(J,Q,Z=0,$=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=Z,this.decay=$,this.shadow=new SW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class _7 extends q7{constructor(J=-1,Q=1,Z=1,$=-1,W=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=$,this.near=W,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,$,W,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=$,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,$=(this.top+this.bottom)/2,W=Z-J,K=Z+J,H=$+Q,Y=$-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=X*this.view.offsetX,K=W+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(W,K,H,Y,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class jW extends I7{constructor(){super(new _7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class qJ extends T6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(R8.DEFAULT_UP),this.updateMatrix(),this.target=new R8,this.shadow=new jW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class LZ extends I8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var zZ="\\[\\]\\.:\\/",dH=new RegExp("["+zZ+"]","g"),BZ="[^"+zZ+"]",lH="[^"+zZ.replace("\\.","")+"]",uH=/((?:WC+[\/:])*)/.source.replace("WC",BZ),cH=/(WCOD+)?/.source.replace("WCOD",lH),sH=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",BZ),nH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",BZ),iH=new RegExp("^"+uH+cH+sH+nH+"$"),oH=["material","materials","bones","map"];class yW{constructor(J,Q,Z){let $=Z||$8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,$)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,$=this._bindings[Z];if($!==void 0)$.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let $=this._targetGroup.nCachedObjects_,W=Z.length;$!==W;++$)Z[$].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class $8{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||$8.parseTrackName(Q),this.node=$8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new $8(J,Q,Z);else return new $8.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(dH,"")}static parseTrackName(J){let Q=iH.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},$=Z.nodeName&&Z.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let W=Z.nodeName.substring($+1);if(oH.indexOf(W)!==-1)Z.nodeName=Z.nodeName.substring(0,$),Z.objectName=W}if(Z.propertyName===null||Z.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function(W){for(let K=0;K<W.length;K++){let H=W[K];if(H.name===Q||H.uuid===Q)return H;let Y=Z(H.children);if(Y)return Y}return null},$=Z(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let $=0,W=Z.length;$!==W;++$)J[Q++]=Z[$]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let $=0,W=Z.length;$!==W;++$)Z[$]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let $=0,W=Z.length;$!==W;++$)Z[$]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let $=0,W=Z.length;$!==W;++$)Z[$]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,$=Q.propertyName,W=Q.propertyIndex;if(!J)J=$8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let X=Q.objectIndex;switch(Z){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(X!==void 0){if(J[X]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[$];if(K===void 0){let X=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+X+"."+$+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(W!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=W}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=$;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}$8.Composite=yW;$8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$8.prototype.GetterByBindingType=[$8.prototype._getValue_direct,$8.prototype._getValue_array,$8.prototype._getValue_arrayElement,$8.prototype._getValue_toArray];$8.prototype.SetterByBindingTypeAndVersioning=[[$8.prototype._setValue_direct,$8.prototype._setValue_direct_setNeedsUpdate,$8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$8.prototype._setValue_array,$8.prototype._setValue_array_setNeedsUpdate,$8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$8.prototype._setValue_arrayElement,$8.prototype._setValue_arrayElement_setNeedsUpdate,$8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$8.prototype._setValue_fromArray,$8.prototype._setValue_fromArray_setNeedsUpdate,$8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oN=new Float32Array(1);class EJ{constructor(J=1,Q=0,Z=0){return this.radius=J,this.phi=Q,this.theta=Z,this}set(J,Q,Z){return this.radius=J,this.phi=Q,this.theta=Z,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=u0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,Z){if(this.radius=Math.sqrt(J*J+Q*Q+Z*Z),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,Z),this.phi=Math.acos(u0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class w7 extends F9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function IZ(J,Q,Z,$){let W=aH($);switch(Z){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/W.components*W.byteLength;case 1029:return J*Q/W.components*W.byteLength;case 1030:return J*Q*2/W.components*W.byteLength;case 1031:return J*Q*2/W.components*W.byteLength;case 1022:return J*Q*3/W.components*W.byteLength;case 1023:return J*Q*4/W.components*W.byteLength;case 1033:return J*Q*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${Z} format.`)}function aH(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function $K(){let J=null,Q=!1,Z=null,$=null;function W(K,H){Z(K,H),$=J.requestAnimationFrame(W)}return{start:function(){if(Q===!0)return;if(Z===null)return;$=J.requestAnimationFrame(W),Q=!0},stop:function(){J.cancelAnimationFrame($),Q=!1},setAnimationLoop:function(K){Z=K},setContext:function(K){J=K}}}function rH(J){let Q=new WeakMap;function Z(Y,X){let{array:U,usage:N}=Y,G=U.byteLength,q=J.createBuffer();J.bindBuffer(X,q),J.bufferData(X,U,N),Y.onUploadCallback();let E;if(U instanceof Float32Array)E=J.FLOAT;else if(U instanceof Uint16Array)if(Y.isFloat16BufferAttribute)E=J.HALF_FLOAT;else E=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)E=J.SHORT;else if(U instanceof Uint32Array)E=J.UNSIGNED_INT;else if(U instanceof Int32Array)E=J.INT;else if(U instanceof Int8Array)E=J.BYTE;else if(U instanceof Uint8Array)E=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)E=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:q,type:E,bytesPerElement:U.BYTES_PER_ELEMENT,version:Y.version,size:G}}function $(Y,X,U){let{array:N,updateRanges:G}=X;if(J.bindBuffer(U,Y),G.length===0)J.bufferSubData(U,0,N);else{G.sort((E,F)=>E.start-F.start);let q=0;for(let E=1;E<G.length;E++){let F=G[q],R=G[E];if(R.start<=F.start+F.count+1)F.count=Math.max(F.count,R.start+R.count-F.start);else++q,G[q]=R}G.length=q+1;for(let E=0,F=G.length;E<F;E++){let R=G[E];J.bufferSubData(U,R.start*N.BYTES_PER_ELEMENT,N,R.start,R.count)}X.clearUpdateRanges()}X.onUploadCallback()}function W(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function H(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let N=Q.get(Y);if(!N||N.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let U=Q.get(Y);if(U===void 0)Q.set(Y,Z(Y,X));else if(U.version<Y.version){if(U.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(U.buffer,Y,X),U.version=Y.version}}return{get:W,remove:K,update:H}}var tH=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eH=`#ifdef USE_ALPHAHASH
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
#endif`,JY=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$Y=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WY=`#ifdef USE_AOMAP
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
#endif`,KY=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,HY=`#ifdef USE_BATCHING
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
#endif`,YY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,UY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XY=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,NY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,GY=`#ifdef USE_IRIDESCENCE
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
#endif`,qY=`#ifdef USE_BUMPMAP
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
#endif`,EY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,DY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,FY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,RY=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,MY=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kY=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,VY=`#if defined( USE_COLOR_ALPHA )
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
#endif`,LY=`#define PI 3.141592653589793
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
} // validated`,zY=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,BY=`vec3 transformedNormal = objectNormal;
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
#endif`,IY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,CY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_Y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,AY="gl_FragColor = linearToOutputTexel( gl_FragColor );",PY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TY=`#ifdef USE_ENVMAP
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
#endif`,SY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jY=`#ifdef USE_ENVMAP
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
#endif`,yY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fY=`#ifdef USE_ENVMAP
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
#endif`,vY=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bY=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hY=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xY=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gY=`#ifdef USE_GRADIENTMAP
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
}`,pY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lY=`uniform bool receiveShadow;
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
#endif`,uY=`#ifdef USE_ENVMAP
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
#endif`,cY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nY=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oY=`PhysicalMaterial material;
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
#endif`,aY=`struct PhysicalMaterial {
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
}`,rY=`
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
#endif`,tY=`#if defined( RE_IndirectDiffuse )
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
#endif`,eY=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JU=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QU=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZU=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$U=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,KU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,HU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,YU=`#if defined( USE_POINTS_UV )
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
#endif`,UU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,NU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GU=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EU=`#ifdef USE_MORPHTARGETS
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
#endif`,DU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,FU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,RU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,VU=`#ifdef USE_NORMALMAP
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
#endif`,LU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,IU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_U=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bU=`float getShadowMask() {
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
}`,hU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xU=`#ifdef USE_SKINNING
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
#endif`,gU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pU=`#ifdef USE_SKINNING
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
#endif`,mU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cU=`#ifdef USE_TRANSMISSION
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
#endif`,sU=`#ifdef USE_TRANSMISSION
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
#endif`,nU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tU=`uniform sampler2D t2D;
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
}`,eU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JX=`#ifdef ENVMAP_TYPE_CUBE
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
}`,QX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZX=`uniform samplerCube tCube;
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
}`,WX=`#if DEPTH_PACKING == 3200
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
}`,HX=`#define DISTANCE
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
}`,UX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XX=`uniform float scale;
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
}`,NX=`uniform vec3 diffuse;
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
}`,GX=`#include <common>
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
}`,qX=`uniform vec3 diffuse;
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
}`,EX=`#define LAMBERT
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
}`,DX=`#define LAMBERT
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
}`,OX=`#define MATCAP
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
}`,FX=`#define MATCAP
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
}`,RX=`#define NORMAL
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
}`,MX=`#define NORMAL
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
}`,kX=`#define PHONG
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
}`,VX=`#define PHONG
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
}`,LX=`#define STANDARD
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
}`,zX=`#define STANDARD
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
}`,BX=`#define TOON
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
}`,CX=`uniform float size;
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
}`,_X=`uniform vec3 diffuse;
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
}`,wX=`#include <common>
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
}`,AX=`uniform vec3 color;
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
}`,PX=`uniform float rotation;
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
}`,TX=`uniform vec3 diffuse;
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
}`,c0={alphahash_fragment:tH,alphahash_pars_fragment:eH,alphamap_fragment:JY,alphamap_pars_fragment:QY,alphatest_fragment:ZY,alphatest_pars_fragment:$Y,aomap_fragment:WY,aomap_pars_fragment:KY,batching_pars_vertex:HY,batching_vertex:YY,begin_vertex:UY,beginnormal_vertex:XY,bsdfs:NY,iridescence_fragment:GY,bumpmap_pars_fragment:qY,clipping_planes_fragment:EY,clipping_planes_pars_fragment:DY,clipping_planes_pars_vertex:OY,clipping_planes_vertex:FY,color_fragment:RY,color_pars_fragment:MY,color_pars_vertex:kY,color_vertex:VY,common:LY,cube_uv_reflection_fragment:zY,defaultnormal_vertex:BY,displacementmap_pars_vertex:IY,displacementmap_vertex:CY,emissivemap_fragment:_Y,emissivemap_pars_fragment:wY,colorspace_fragment:AY,colorspace_pars_fragment:PY,envmap_fragment:TY,envmap_common_pars_fragment:SY,envmap_pars_fragment:jY,envmap_pars_vertex:yY,envmap_physical_pars_fragment:uY,envmap_vertex:fY,fog_vertex:vY,fog_pars_vertex:bY,fog_fragment:hY,fog_pars_fragment:xY,gradientmap_pars_fragment:gY,lightmap_pars_fragment:pY,lights_lambert_fragment:mY,lights_lambert_pars_fragment:dY,lights_pars_begin:lY,lights_toon_fragment:cY,lights_toon_pars_fragment:sY,lights_phong_fragment:nY,lights_phong_pars_fragment:iY,lights_physical_fragment:oY,lights_physical_pars_fragment:aY,lights_fragment_begin:rY,lights_fragment_maps:tY,lights_fragment_end:eY,logdepthbuf_fragment:JU,logdepthbuf_pars_fragment:QU,logdepthbuf_pars_vertex:ZU,logdepthbuf_vertex:$U,map_fragment:WU,map_pars_fragment:KU,map_particle_fragment:HU,map_particle_pars_fragment:YU,metalnessmap_fragment:UU,metalnessmap_pars_fragment:XU,morphinstance_vertex:NU,morphcolor_vertex:GU,morphnormal_vertex:qU,morphtarget_pars_vertex:EU,morphtarget_vertex:DU,normal_fragment_begin:OU,normal_fragment_maps:FU,normal_pars_fragment:RU,normal_pars_vertex:MU,normal_vertex:kU,normalmap_pars_fragment:VU,clearcoat_normal_fragment_begin:LU,clearcoat_normal_fragment_maps:zU,clearcoat_pars_fragment:BU,iridescence_pars_fragment:IU,opaque_fragment:CU,packing:_U,premultiplied_alpha_fragment:wU,project_vertex:AU,dithering_fragment:PU,dithering_pars_fragment:TU,roughnessmap_fragment:SU,roughnessmap_pars_fragment:jU,shadowmap_pars_fragment:yU,shadowmap_pars_vertex:fU,shadowmap_vertex:vU,shadowmask_pars_fragment:bU,skinbase_vertex:hU,skinning_pars_vertex:xU,skinning_vertex:gU,skinnormal_vertex:pU,specularmap_fragment:mU,specularmap_pars_fragment:dU,tonemapping_fragment:lU,tonemapping_pars_fragment:uU,transmission_fragment:cU,transmission_pars_fragment:sU,uv_pars_fragment:nU,uv_pars_vertex:iU,uv_vertex:oU,worldpos_vertex:aU,background_vert:rU,background_frag:tU,backgroundCube_vert:eU,backgroundCube_frag:JX,cube_vert:QX,cube_frag:ZX,depth_vert:$X,depth_frag:WX,distanceRGBA_vert:KX,distanceRGBA_frag:HX,equirect_vert:YX,equirect_frag:UX,linedashed_vert:XX,linedashed_frag:NX,meshbasic_vert:GX,meshbasic_frag:qX,meshlambert_vert:EX,meshlambert_frag:DX,meshmatcap_vert:OX,meshmatcap_frag:FX,meshnormal_vert:RX,meshnormal_frag:MX,meshphong_vert:kX,meshphong_frag:VX,meshphysical_vert:LX,meshphysical_frag:zX,meshtoon_vert:BX,meshtoon_frag:IX,points_vert:CX,points_frag:_X,shadow_vert:wX,shadow_frag:AX,sprite_vert:PX,sprite_frag:TX},G0={common:{diffuse:{value:new i0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new m0}},envmap:{envMap:{value:null},envMapRotation:{value:new m0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new m0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new m0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new m0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new m0},normalScale:{value:new Y0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new m0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new m0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new m0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new m0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new i0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0},uvTransform:{value:new m0}},sprite:{diffuse:{value:new i0(16777215)},opacity:{value:1},center:{value:new Y0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}}},H9={basic:{uniforms:P8([G0.common,G0.specularmap,G0.envmap,G0.aomap,G0.lightmap,G0.fog]),vertexShader:c0.meshbasic_vert,fragmentShader:c0.meshbasic_frag},lambert:{uniforms:P8([G0.common,G0.specularmap,G0.envmap,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.fog,G0.lights,{emissive:{value:new i0(0)}}]),vertexShader:c0.meshlambert_vert,fragmentShader:c0.meshlambert_frag},phong:{uniforms:P8([G0.common,G0.specularmap,G0.envmap,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.fog,G0.lights,{emissive:{value:new i0(0)},specular:{value:new i0(1118481)},shininess:{value:30}}]),vertexShader:c0.meshphong_vert,fragmentShader:c0.meshphong_frag},standard:{uniforms:P8([G0.common,G0.envmap,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.roughnessmap,G0.metalnessmap,G0.fog,G0.lights,{emissive:{value:new i0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag},toon:{uniforms:P8([G0.common,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.gradientmap,G0.fog,G0.lights,{emissive:{value:new i0(0)}}]),vertexShader:c0.meshtoon_vert,fragmentShader:c0.meshtoon_frag},matcap:{uniforms:P8([G0.common,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.fog,{matcap:{value:null}}]),vertexShader:c0.meshmatcap_vert,fragmentShader:c0.meshmatcap_frag},points:{uniforms:P8([G0.points,G0.fog]),vertexShader:c0.points_vert,fragmentShader:c0.points_frag},dashed:{uniforms:P8([G0.common,G0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:c0.linedashed_vert,fragmentShader:c0.linedashed_frag},depth:{uniforms:P8([G0.common,G0.displacementmap]),vertexShader:c0.depth_vert,fragmentShader:c0.depth_frag},normal:{uniforms:P8([G0.common,G0.bumpmap,G0.normalmap,G0.displacementmap,{opacity:{value:1}}]),vertexShader:c0.meshnormal_vert,fragmentShader:c0.meshnormal_frag},sprite:{uniforms:P8([G0.sprite,G0.fog]),vertexShader:c0.sprite_vert,fragmentShader:c0.sprite_frag},background:{uniforms:{uvTransform:{value:new m0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:c0.background_vert,fragmentShader:c0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new m0}},vertexShader:c0.backgroundCube_vert,fragmentShader:c0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:c0.cube_vert,fragmentShader:c0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:c0.equirect_vert,fragmentShader:c0.equirect_frag},distanceRGBA:{uniforms:P8([G0.common,G0.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:c0.distanceRGBA_vert,fragmentShader:c0.distanceRGBA_frag},shadow:{uniforms:P8([G0.lights,G0.fog,{color:{value:new i0(0)},opacity:{value:1}}]),vertexShader:c0.shadow_vert,fragmentShader:c0.shadow_frag}};H9.physical={uniforms:P8([H9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new m0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new m0},clearcoatNormalScale:{value:new Y0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new m0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new m0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new m0},sheen:{value:0},sheenColor:{value:new i0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new m0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new m0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new m0},transmissionSamplerSize:{value:new Y0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new m0},attenuationDistance:{value:0},attenuationColor:{value:new i0(0)},specularColor:{value:new i0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new m0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new m0},anisotropyVector:{value:new Y0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new m0}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag};var A7={r:0,b:0,g:0},e9=new t8,SX=new U8;function jX(J,Q,Z,$,W,K,H){let Y=new i0(0),X=K===!0?0:1,U,N,G=null,q=0,E=null;function F(M){let I=M.isScene===!0?M.background:null;if(I&&I.isTexture)I=(M.backgroundBlurriness>0?Z:Q).get(I);return I}function R(M){let I=!1,S=F(M);if(S===null)O(Y,X);else if(S&&S.isColor)O(S,1),I=!0;let _=J.xr.getEnvironmentBlendMode();if(_==="additive")$.buffers.color.setClear(0,0,0,1,H);else if(_==="alpha-blend")$.buffers.color.setClear(0,0,0,0,H);if(J.autoClear||I)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function D(M,I){let S=F(I);if(S&&(S.isCubeTexture||S.mapping===r6)){if(N===void 0)N=new i(new S0(1,1,1),new W9({name:"BackgroundCubeMaterial",uniforms:s9(H9.backgroundCube.uniforms),vertexShader:H9.backgroundCube.vertexShader,fragmentShader:H9.backgroundCube.fragmentShader,side:j8,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),N.geometry.deleteAttribute("uv"),N.onBeforeRender=function(_,P,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(N.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(N);if(e9.copy(I.backgroundRotation),e9.x*=-1,e9.y*=-1,e9.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)e9.y*=-1,e9.z*=-1;if(N.material.uniforms.envMap.value=S,N.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,N.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,N.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,N.material.uniforms.backgroundRotation.value.setFromMatrix4(SX.makeRotationFromEuler(e9)),N.material.toneMapped=a0.getTransfer(S.colorSpace)!==Y8,G!==S||q!==S.version||E!==J.toneMapping)N.material.needsUpdate=!0,G=S,q=S.version,E=J.toneMapping;N.layers.enableAll(),M.unshift(N,N.geometry,N.material,0,0,null)}else if(S&&S.isTexture){if(U===void 0)U=new i(new p8(2,2),new W9({name:"BackgroundMaterial",uniforms:s9(H9.background.uniforms),vertexShader:H9.background.vertexShader,fragmentShader:H9.background.fragmentShader,side:k6,depthTest:!1,depthWrite:!1,fog:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(U);if(U.material.uniforms.t2D.value=S,U.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,U.material.toneMapped=a0.getTransfer(S.colorSpace)!==Y8,S.matrixAutoUpdate===!0)S.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(S.matrix),G!==S||q!==S.version||E!==J.toneMapping)U.material.needsUpdate=!0,G=S,q=S.version,E=J.toneMapping;U.layers.enableAll(),M.unshift(U,U.geometry,U.material,0,0,null)}}function O(M,I){M.getRGB(A7,ZZ(J)),$.buffers.color.setClear(A7.r,A7.g,A7.b,I,H)}function B(){if(N!==void 0)N.geometry.dispose(),N.material.dispose();if(U!==void 0)U.geometry.dispose(),U.material.dispose()}return{getClearColor:function(){return Y},setClearColor:function(M,I=1){Y.set(M),X=I,O(Y,X)},getClearAlpha:function(){return X},setClearAlpha:function(M){X=M,O(Y,X)},render:R,addToRenderList:D,dispose:B}}function yX(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},W=q(null),K=W,H=!1;function Y(L,T,y,h,p){let u=!1,l=G(h,y,T);if(K!==l)K=l,U(K.object);if(u=E(L,h,y,p),u)F(L,h,y,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(u||H){if(H=!1,I(L,T,y,h),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function X(){return J.createVertexArray()}function U(L){return J.bindVertexArray(L)}function N(L){return J.deleteVertexArray(L)}function G(L,T,y){let h=y.wireframe===!0,p=$[L.id];if(p===void 0)p={},$[L.id]=p;let u=p[T.id];if(u===void 0)u={},p[T.id]=u;let l=u[h];if(l===void 0)l=q(X()),u[h]=l;return l}function q(L){let T=[],y=[],h=[];for(let p=0;p<Z;p++)T[p]=0,y[p]=0,h[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:y,attributeDivisors:h,object:L,attributes:{},index:null}}function E(L,T,y,h){let p=K.attributes,u=T.attributes,l=0,a=y.getAttributes();for(let j in a)if(a[j].location>=0){let Q0=p[j],k0=u[j];if(k0===void 0){if(j==="instanceMatrix"&&L.instanceMatrix)k0=L.instanceMatrix;if(j==="instanceColor"&&L.instanceColor)k0=L.instanceColor}if(Q0===void 0)return!0;if(Q0.attribute!==k0)return!0;if(k0&&Q0.data!==k0.data)return!0;l++}if(K.attributesNum!==l)return!0;if(K.index!==h)return!0;return!1}function F(L,T,y,h){let p={},u=T.attributes,l=0,a=y.getAttributes();for(let j in a)if(a[j].location>=0){let Q0=u[j];if(Q0===void 0){if(j==="instanceMatrix"&&L.instanceMatrix)Q0=L.instanceMatrix;if(j==="instanceColor"&&L.instanceColor)Q0=L.instanceColor}let k0={};if(k0.attribute=Q0,Q0&&Q0.data)k0.data=Q0.data;p[j]=k0,l++}K.attributes=p,K.attributesNum=l,K.index=h}function R(){let L=K.newAttributes;for(let T=0,y=L.length;T<y;T++)L[T]=0}function D(L){O(L,0)}function O(L,T){let{newAttributes:y,enabledAttributes:h,attributeDivisors:p}=K;if(y[L]=1,h[L]===0)J.enableVertexAttribArray(L),h[L]=1;if(p[L]!==T)J.vertexAttribDivisor(L,T),p[L]=T}function B(){let{newAttributes:L,enabledAttributes:T}=K;for(let y=0,h=T.length;y<h;y++)if(T[y]!==L[y])J.disableVertexAttribArray(y),T[y]=0}function M(L,T,y,h,p,u,l){if(l===!0)J.vertexAttribIPointer(L,T,y,p,u);else J.vertexAttribPointer(L,T,y,h,p,u)}function I(L,T,y,h){R();let p=h.attributes,u=y.getAttributes(),l=T.defaultAttributeValues;for(let a in u){let j=u[a];if(j.location>=0){let e=p[a];if(e===void 0){if(a==="instanceMatrix"&&L.instanceMatrix)e=L.instanceMatrix;if(a==="instanceColor"&&L.instanceColor)e=L.instanceColor}if(e!==void 0){let{normalized:Q0,itemSize:k0}=e,_0=Q.get(e);if(_0===void 0)continue;let{buffer:c,type:K0,bytesPerElement:V0}=_0,D0=K0===J.INT||K0===J.UNSIGNED_INT||e.gpuType===OQ;if(e.isInterleavedBufferAttribute){let $0=e.data,R0=$0.stride,b0=e.offset;if($0.isInstancedInterleavedBuffer){for(let T0=0;T0<j.locationSize;T0++)O(j.location+T0,$0.meshPerAttribute);if(L.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=$0.meshPerAttribute*$0.count}else for(let T0=0;T0<j.locationSize;T0++)D(j.location+T0);J.bindBuffer(J.ARRAY_BUFFER,c);for(let T0=0;T0<j.locationSize;T0++)M(j.location+T0,k0/j.locationSize,K0,Q0,R0*V0,(b0+k0/j.locationSize*T0)*V0,D0)}else{if(e.isInstancedBufferAttribute){for(let $0=0;$0<j.locationSize;$0++)O(j.location+$0,e.meshPerAttribute);if(L.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=e.meshPerAttribute*e.count}else for(let $0=0;$0<j.locationSize;$0++)D(j.location+$0);J.bindBuffer(J.ARRAY_BUFFER,c);for(let $0=0;$0<j.locationSize;$0++)M(j.location+$0,k0/j.locationSize,K0,Q0,k0*V0,k0/j.locationSize*$0*V0,D0)}}else if(l!==void 0){let Q0=l[a];if(Q0!==void 0)switch(Q0.length){case 2:J.vertexAttrib2fv(j.location,Q0);break;case 3:J.vertexAttrib3fv(j.location,Q0);break;case 4:J.vertexAttrib4fv(j.location,Q0);break;default:J.vertexAttrib1fv(j.location,Q0)}}}}B()}function S(){g();for(let L in $){let T=$[L];for(let y in T){let h=T[y];for(let p in h)N(h[p].object),delete h[p];delete T[y]}delete $[L]}}function _(L){if($[L.id]===void 0)return;let T=$[L.id];for(let y in T){let h=T[y];for(let p in h)N(h[p].object),delete h[p];delete T[y]}delete $[L.id]}function P(L){for(let T in $){let y=$[T];if(y[L.id]===void 0)continue;let h=y[L.id];for(let p in h)N(h[p].object),delete h[p];delete y[L.id]}}function g(){if(V(),H=!0,K===W)return;K=W,U(K.object)}function V(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:Y,reset:g,resetDefaultState:V,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfProgram:P,initAttributes:R,enableAttribute:D,disableUnusedAttributes:B}}function fX(J,Q,Z){let $;function W(U){$=U}function K(U,N){J.drawArrays($,U,N),Z.update(N,$,1)}function H(U,N,G){if(G===0)return;J.drawArraysInstanced($,U,N,G),Z.update(N,$,G)}function Y(U,N,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,U,0,N,0,G);let E=0;for(let F=0;F<G;F++)E+=N[F];Z.update(E,$,1)}function X(U,N,G,q){if(G===0)return;let E=Q.get("WEBGL_multi_draw");if(E===null)for(let F=0;F<U.length;F++)H(U[F],N[F],q[F]);else{E.multiDrawArraysInstancedWEBGL($,U,0,N,0,q,0,G);let F=0;for(let R=0;R<G;R++)F+=N[R]*q[R];Z.update(F,$,1)}}this.setMode=W,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y,this.renderMultiDrawInstances=X}function vX(J,Q,Z,$){let W;function K(){if(W!==void 0)return W;if(Q.has("EXT_texture_filter_anisotropic")===!0){let P=Q.get("EXT_texture_filter_anisotropic");W=J.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function H(P){if(P!==$9&&$.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(P){let g=P===QJ&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(P!==A9&&$.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==P9&&!g)return!1;return!0}function X(P){if(P==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=Z.precision!==void 0?Z.precision:"highp",N=X(U);if(N!==U)console.warn("THREE.WebGLRenderer:",U,"not supported, using",N,"instead."),U=N;let G=Z.logarithmicDepthBuffer===!0,q=Z.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),E=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),M=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),S=F>0,_=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:G,reverseDepthBuffer:q,maxTextures:E,maxVertexTextures:F,maxTextureSize:R,maxCubemapSize:D,maxAttributes:O,maxVertexUniforms:B,maxVaryings:M,maxFragmentUniforms:I,vertexTextures:S,maxSamples:_}}function bX(J){let Q=this,Z=null,$=0,W=!1,K=!1,H=new r8,Y=new m0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(G,q){let E=G.length!==0||q||$!==0||W;return W=q,$=G.length,E},this.beginShadows=function(){K=!0,N(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(G,q){Z=N(G,q,0)},this.setState=function(G,q,E){let{clippingPlanes:F,clipIntersection:R,clipShadows:D}=G,O=J.get(G);if(!W||F===null||F.length===0||K&&!D)if(K)N(null);else U();else{let B=K?0:$,M=B*4,I=O.clippingState||null;X.value=I,I=N(F,q,M,E);for(let S=0;S!==M;++S)I[S]=Z[S];O.clippingState=I,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=B}};function U(){if(X.value!==Z)X.value=Z,X.needsUpdate=$>0;Q.numPlanes=$,Q.numIntersection=0}function N(G,q,E,F){let R=G!==null?G.length:0,D=null;if(R!==0){if(D=X.value,F!==!0||D===null){let O=E+R*4,B=q.matrixWorldInverse;if(Y.getNormalMatrix(B),D===null||D.length<O)D=new Float32Array(O);for(let M=0,I=E;M!==R;++M,I+=4)H.copy(G[M]).applyMatrix4(B,Y),H.normal.toArray(D,I),D[I+3]=H.constant}X.value=D,X.needsUpdate=!0}return Q.numPlanes=R,Q.numIntersection=0,D}}function hX(J){let Q=new WeakMap;function Z(H,Y){if(Y===tJ)H.mapping=L6;else if(Y===eJ)H.mapping=g9;return H}function $(H){if(H&&H.isTexture){let Y=H.mapping;if(Y===tJ||Y===eJ)if(Q.has(H)){let X=Q.get(H).texture;return Z(X,H.mapping)}else{let X=H.image;if(X&&X.height>0){let U=new WZ(X.height);return U.fromEquirectangularTexture(J,H),Q.set(H,U),H.addEventListener("dispose",W),Z(U.texture,H.mapping)}else return null}}return H}function W(H){let Y=H.target;Y.removeEventListener("dispose",W);let X=Q.get(Y);if(X!==void 0)Q.delete(Y),X.dispose()}function K(){Q=new WeakMap}return{get:$,dispose:K}}var j6=4,fW=[0.125,0.215,0.35,0.446,0.526,0.582],Z6=20,CZ=new _7,vW=new i0,_Z=null,wZ=0,AZ=0,PZ=!1,Q6=(1+Math.sqrt(5))/2,S6=1/Q6,bW=[new w(-Q6,S6,0),new w(Q6,S6,0),new w(-S6,0,Q6),new w(S6,0,Q6),new w(0,Q6,-S6),new w(0,Q6,S6),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class FJ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,Z=0.1,$=100){_Z=this._renderer.getRenderTarget(),wZ=this._renderer.getActiveCubeFace(),AZ=this._renderer.getActiveMipmapLevel(),PZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let W=this._allocateTargets();if(W.depthBuffer=!0,this._sceneToCubeUV(J,Z,$,W),Q>0)this._blur(W,0,0,Q);return this._applyPMREM(W),this._cleanup(W),W}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=gW(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=xW(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(_Z,wZ,AZ),this._renderer.xr.enabled=PZ,J.scissorTest=!1,P7(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===L6||J.mapping===g9)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);_Z=this._renderer.getRenderTarget(),wZ=this._renderer.getActiveCubeFace(),AZ=this._renderer.getActiveMipmapLevel(),PZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Z=Q||this._allocateTargets();return this._textureToCubeUV(J,Z),this._applyPMREM(Z),this._cleanup(Z),Z}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,Z={magFilter:p9,minFilter:p9,generateMipmaps:!1,type:QJ,format:$9,colorSpace:$J,depthBuffer:!1},$=hW(J,Q,Z);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=hW(J,Q,Z);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xX(W)),this._blurMaterial=gX(W,J,Q)}return $}_compileMaterial(J){let Q=new i(this._lodPlanes[0],J);this._renderer.compile(Q,CZ)}_sceneToCubeUV(J,Q,Z,$){let H=new I8(90,1,Q,Z),Y=[1,-1,1,1,1,1],X=[1,1,1,-1,-1,-1],U=this._renderer,N=U.autoClear,G=U.toneMapping;U.getClearColor(vW),U.toneMapping=O9,U.autoClear=!1;let q=new w6({name:"PMREM.Background",side:j8,depthWrite:!1,depthTest:!1}),E=new i(new S0,q),F=!1,R=J.background;if(R){if(R.isColor)q.color.copy(R),J.background=null,F=!0}else q.color.copy(vW),F=!0;for(let D=0;D<6;D++){let O=D%3;if(O===0)H.up.set(0,Y[D],0),H.lookAt(X[D],0,0);else if(O===1)H.up.set(0,0,Y[D]),H.lookAt(0,X[D],0);else H.up.set(0,Y[D],0),H.lookAt(0,0,X[D]);let B=this._cubeSize;if(P7($,O*B,D>2?B:0,B,B),U.setRenderTarget($),F)U.render(E,H);U.render(J,H)}E.geometry.dispose(),E.material.dispose(),U.toneMapping=G,U.autoClear=N,J.background=R}_textureToCubeUV(J,Q){let Z=this._renderer,$=J.mapping===L6||J.mapping===g9;if($){if(this._cubemapMaterial===null)this._cubemapMaterial=gW();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=xW();let W=$?this._cubemapMaterial:this._equirectMaterial,K=new i(this._lodPlanes[0],W),H=W.uniforms;H.envMap.value=J;let Y=this._cubeSize;P7(Q,0,0,3*Y,2*Y),Z.setRenderTarget(Q),Z.render(K,CZ)}_applyPMREM(J){let Q=this._renderer,Z=Q.autoClear;Q.autoClear=!1;let $=this._lodPlanes.length;for(let W=1;W<$;W++){let K=Math.sqrt(this._sigmas[W]*this._sigmas[W]-this._sigmas[W-1]*this._sigmas[W-1]),H=bW[($-W-1)%bW.length];this._blur(J,W-1,W,K,H)}Q.autoClear=Z}_blur(J,Q,Z,$,W){let K=this._pingPongRenderTarget;this._halfBlur(J,K,Q,Z,$,"latitudinal",W),this._halfBlur(K,J,Z,Z,$,"longitudinal",W)}_halfBlur(J,Q,Z,$,W,K,H){let Y=this._renderer,X=this._blurMaterial;if(K!=="latitudinal"&&K!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let U=3,N=new i(this._lodPlanes[$],X),G=X.uniforms,q=this._sizeLods[Z]-1,E=isFinite(W)?Math.PI/(2*q):2*Math.PI/(2*Z6-1),F=W/E,R=isFinite(W)?1+Math.floor(U*F):Z6;if(R>Z6)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${Z6}`);let D=[],O=0;for(let _=0;_<Z6;++_){let P=_/F,g=Math.exp(-P*P/2);if(D.push(g),_===0)O+=g;else if(_<R)O+=2*g}for(let _=0;_<D.length;_++)D[_]=D[_]/O;if(G.envMap.value=J.texture,G.samples.value=R,G.weights.value=D,G.latitudinal.value=K==="latitudinal",H)G.poleAxis.value=H;let{_lodMax:B}=this;G.dTheta.value=E,G.mipInt.value=B-Z;let M=this._sizeLods[$],I=3*M*($>B-j6?$-B+j6:0),S=4*(this._cubeSize-M);P7(Q,I,S,3*M,2*M),Y.setRenderTarget(Q),Y.render(N,CZ)}}function xX(J){let Q=[],Z=[],$=[],W=J,K=J-j6+1+fW.length;for(let H=0;H<K;H++){let Y=Math.pow(2,W);Z.push(Y);let X=1/Y;if(H>J-j6)X=fW[H-J+j6-1];else if(H===0)X=0;$.push(X);let U=1/(Y-2),N=-U,G=1+U,q=[N,N,G,N,G,G,N,N,G,G,N,G],E=6,F=6,R=3,D=2,O=1,B=new Float32Array(R*F*E),M=new Float32Array(D*F*E),I=new Float32Array(O*F*E);for(let _=0;_<E;_++){let P=_%3*2/3-1,g=_>2?0:-1,V=[P,g,0,P+0.6666666666666666,g,0,P+0.6666666666666666,g+1,0,P,g,0,P+0.6666666666666666,g+1,0,P,g+1,0];B.set(V,R*F*_),M.set(q,D*F*_);let L=[_,_,_,_,_,_];I.set(L,O*F*_)}let S=new C8;if(S.setAttribute("position",new c8(B,R)),S.setAttribute("uv",new c8(M,D)),S.setAttribute("faceIndex",new c8(I,O)),Q.push(S),W>j6)W--}return{lodPlanes:Q,sizeLods:Z,sigmas:$}}function hW(J,Q,Z){let $=new R9(J,Q,Z);return $.texture.mapping=r6,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function P7(J,Q,Z,$,W){J.viewport.set(Q,Z,$,W),J.scissor.set(Q,Z,$,W)}function gX(J,Q,Z){let $=new Float32Array(Z6),W=new w(0,1,0);return new W9({name:"SphericalGaussianBlur",defines:{n:Z6,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/Z,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:jZ(),fragmentShader:`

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
		`,blending:w9,depthTest:!1,depthWrite:!1})}function xW(){return new W9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jZ(),fragmentShader:`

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
		`,blending:w9,depthTest:!1,depthWrite:!1})}function gW(){return new W9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:w9,depthTest:!1,depthWrite:!1})}function jZ(){return`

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
	`}function pX(J){let Q=new WeakMap,Z=null;function $(Y){if(Y&&Y.isTexture){let X=Y.mapping,U=X===tJ||X===eJ,N=X===L6||X===g9;if(U||N){let G=Q.get(Y),q=G!==void 0?G.texture.pmremVersion:0;if(Y.isRenderTargetTexture&&Y.pmremVersion!==q){if(Z===null)Z=new FJ(J);return G=U?Z.fromEquirectangular(Y,G):Z.fromCubemap(Y,G),G.texture.pmremVersion=Y.pmremVersion,Q.set(Y,G),G.texture}else if(G!==void 0)return G.texture;else{let E=Y.image;if(U&&E&&E.height>0||N&&E&&W(E)){if(Z===null)Z=new FJ(J);return G=U?Z.fromEquirectangular(Y):Z.fromCubemap(Y),G.texture.pmremVersion=Y.pmremVersion,Q.set(Y,G),Y.addEventListener("dispose",K),G.texture}else return null}}}return Y}function W(Y){let X=0,U=6;for(let N=0;N<U;N++)if(Y[N]!==void 0)X++;return X===U}function K(Y){let X=Y.target;X.removeEventListener("dispose",K);let U=Q.get(X);if(U!==void 0)Q.delete(X),U.dispose()}function H(){if(Q=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:$,dispose:H}}function mX(J){let Q={};function Z($){if(Q[$]!==void 0)return Q[$];let W;switch($){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension($)}return Q[$]=W,W}return{has:function($){return Z($)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function($){let W=Z($);if(W===null)l9("THREE.WebGLRenderer: "+$+" extension not supported.");return W}}}function dX(J,Q,Z,$){let W={},K=new WeakMap;function H(G){let q=G.target;if(q.index!==null)Q.remove(q.index);for(let F in q.attributes)Q.remove(q.attributes[F]);q.removeEventListener("dispose",H),delete W[q.id];let E=K.get(q);if(E)Q.remove(E),K.delete(q);if($.releaseStatesOfGeometry(q),q.isInstancedBufferGeometry===!0)delete q._maxInstanceCount;Z.memory.geometries--}function Y(G,q){if(W[q.id]===!0)return q;return q.addEventListener("dispose",H),W[q.id]=!0,Z.memory.geometries++,q}function X(G){let q=G.attributes;for(let E in q)Q.update(q[E],J.ARRAY_BUFFER)}function U(G){let q=[],E=G.index,F=G.attributes.position,R=0;if(E!==null){let B=E.array;R=E.version;for(let M=0,I=B.length;M<I;M+=3){let S=B[M+0],_=B[M+1],P=B[M+2];q.push(S,_,_,P,P,S)}}else if(F!==void 0){let B=F.array;R=F.version;for(let M=0,I=B.length/3-1;M<I;M+=3){let S=M+0,_=M+1,P=M+2;q.push(S,_,_,P,P,S)}}else return;let D=new((tQ(q))?G7:N7)(q,1);D.version=R;let O=K.get(G);if(O)Q.remove(O);K.set(G,D)}function N(G){let q=K.get(G);if(q){let E=G.index;if(E!==null){if(q.version<E.version)U(G)}}else U(G);return K.get(G)}return{get:Y,update:X,getWireframeAttribute:N}}function lX(J,Q,Z){let $;function W(q){$=q}let K,H;function Y(q){K=q.type,H=q.bytesPerElement}function X(q,E){J.drawElements($,E,K,q*H),Z.update(E,$,1)}function U(q,E,F){if(F===0)return;J.drawElementsInstanced($,E,K,q*H,F),Z.update(E,$,F)}function N(q,E,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,E,0,K,q,0,F);let D=0;for(let O=0;O<F;O++)D+=E[O];Z.update(D,$,1)}function G(q,E,F,R){if(F===0)return;let D=Q.get("WEBGL_multi_draw");if(D===null)for(let O=0;O<q.length;O++)U(q[O]/H,E[O],R[O]);else{D.multiDrawElementsInstancedWEBGL($,E,0,K,q,0,R,0,F);let O=0;for(let B=0;B<F;B++)O+=E[B]*R[B];Z.update(O,$,1)}}this.setMode=W,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=N,this.renderMultiDrawInstances=G}function uX(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function $(K,H,Y){switch(Z.calls++,H){case J.TRIANGLES:Z.triangles+=Y*(K/3);break;case J.LINES:Z.lines+=Y*(K/2);break;case J.LINE_STRIP:Z.lines+=Y*(K-1);break;case J.LINE_LOOP:Z.lines+=Y*K;break;case J.POINTS:Z.points+=Y*K;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",H);break}}function W(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:W,update:$}}function cX(J,Q,Z){let $=new WeakMap,W=new W8;function K(H,Y,X){let U=H.morphTargetInfluences,N=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,G=N!==void 0?N.length:0,q=$.get(Y);if(q===void 0||q.count!==G){let V=function(){P.dispose(),$.delete(Y),Y.removeEventListener("dispose",V)};if(q!==void 0)q.texture.dispose();let E=Y.morphAttributes.position!==void 0,F=Y.morphAttributes.normal!==void 0,R=Y.morphAttributes.color!==void 0,D=Y.morphAttributes.position||[],O=Y.morphAttributes.normal||[],B=Y.morphAttributes.color||[],M=0;if(E===!0)M=1;if(F===!0)M=2;if(R===!0)M=3;let I=Y.attributes.position.count*M,S=1;if(I>Q.maxTextureSize)S=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let _=new Float32Array(I*S*4*G),P=new U7(_,I,S,G);P.type=P9,P.needsUpdate=!0;let g=M*4;for(let L=0;L<G;L++){let T=D[L],y=O[L],h=B[L],p=I*S*4*L;for(let u=0;u<T.count;u++){let l=u*g;if(E===!0)W.fromBufferAttribute(T,u),_[p+l+0]=W.x,_[p+l+1]=W.y,_[p+l+2]=W.z,_[p+l+3]=0;if(F===!0)W.fromBufferAttribute(y,u),_[p+l+4]=W.x,_[p+l+5]=W.y,_[p+l+6]=W.z,_[p+l+7]=0;if(R===!0)W.fromBufferAttribute(h,u),_[p+l+8]=W.x,_[p+l+9]=W.y,_[p+l+10]=W.z,_[p+l+11]=h.itemSize===4?W.w:1}}q={count:G,texture:P,size:new Y0(I,S)},$.set(Y,q),Y.addEventListener("dispose",V)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,Z);else{let E=0;for(let R=0;R<U.length;R++)E+=U[R];let F=Y.morphTargetsRelative?1:1-E;X.getUniforms().setValue(J,"morphTargetBaseInfluence",F),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",q.texture,Z),X.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:K}}function sX(J,Q,Z,$){let W=new WeakMap;function K(X){let U=$.render.frame,N=X.geometry,G=Q.get(X,N);if(W.get(G)!==U)Q.update(G),W.set(G,U);if(X.isInstancedMesh){if(X.hasEventListener("dispose",Y)===!1)X.addEventListener("dispose",Y);if(W.get(X)!==U){if(Z.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)Z.update(X.instanceColor,J.ARRAY_BUFFER);W.set(X,U)}}if(X.isSkinnedMesh){let q=X.skeleton;if(W.get(q)!==U)q.update(),W.set(q,U)}return G}function H(){W=new WeakMap}function Y(X){let U=X.target;if(U.removeEventListener("dispose",Y),Z.remove(U.instanceMatrix),U.instanceColor!==null)Z.remove(U.instanceColor)}return{update:K,dispose:H}}var WK=new A8,pW=new O7(1,1),KK=new U7,HK=new QZ,YK=new E7,mW=[],dW=[],lW=new Float32Array(16),uW=new Float32Array(9),cW=new Float32Array(4);function y6(J,Q,Z){let $=J[0];if($<=0||$>0)return J;let W=Q*Z,K=mW[W];if(K===void 0)K=new Float32Array(W),mW[W]=K;if(Q!==0){$.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=Z,J[H].toArray(K,Y)}return K}function M8(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,$=J.length;Z<$;Z++)if(J[Z]!==Q[Z])return!1;return!0}function k8(J,Q){for(let Z=0,$=Q.length;Z<$;Z++)J[Z]=Q[Z]}function j7(J,Q){let Z=dW[Q];if(Z===void 0)Z=new Int32Array(Q),dW[Q]=Z;for(let $=0;$!==Q;++$)Z[$]=J.allocateTextureUnit();return Z}function nX(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function iX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(M8(Z,Q))return;J.uniform2fv(this.addr,Q),k8(Z,Q)}}function oX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(M8(Z,Q))return;J.uniform3fv(this.addr,Q),k8(Z,Q)}}function aX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(M8(Z,Q))return;J.uniform4fv(this.addr,Q),k8(Z,Q)}}function rX(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(M8(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),k8(Z,Q)}else{if(M8(Z,$))return;cW.set($),J.uniformMatrix2fv(this.addr,!1,cW),k8(Z,$)}}function tX(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(M8(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),k8(Z,Q)}else{if(M8(Z,$))return;uW.set($),J.uniformMatrix3fv(this.addr,!1,uW),k8(Z,$)}}function eX(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(M8(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),k8(Z,Q)}else{if(M8(Z,$))return;lW.set($),J.uniformMatrix4fv(this.addr,!1,lW),k8(Z,$)}}function J1(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function Q1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(M8(Z,Q))return;J.uniform2iv(this.addr,Q),k8(Z,Q)}}function Z1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(M8(Z,Q))return;J.uniform3iv(this.addr,Q),k8(Z,Q)}}function $1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(M8(Z,Q))return;J.uniform4iv(this.addr,Q),k8(Z,Q)}}function W1(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function K1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(M8(Z,Q))return;J.uniform2uiv(this.addr,Q),k8(Z,Q)}}function H1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(M8(Z,Q))return;J.uniform3uiv(this.addr,Q),k8(Z,Q)}}function Y1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(M8(Z,Q))return;J.uniform4uiv(this.addr,Q),k8(Z,Q)}}function U1(J,Q,Z){let $=this.cache,W=Z.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;let K;if(this.type===J.SAMPLER_2D_SHADOW)pW.compareFunction=iQ,K=pW;else K=WK;Z.setTexture2D(Q||K,W)}function X1(J,Q,Z){let $=this.cache,W=Z.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Z.setTexture3D(Q||HK,W)}function N1(J,Q,Z){let $=this.cache,W=Z.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Z.setTextureCube(Q||YK,W)}function G1(J,Q,Z){let $=this.cache,W=Z.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Z.setTexture2DArray(Q||KK,W)}function q1(J){switch(J){case 5126:return nX;case 35664:return iX;case 35665:return oX;case 35666:return aX;case 35674:return rX;case 35675:return tX;case 35676:return eX;case 5124:case 35670:return J1;case 35667:case 35671:return Q1;case 35668:case 35672:return Z1;case 35669:case 35673:return $1;case 5125:return W1;case 36294:return K1;case 36295:return H1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return G1}}function E1(J,Q){J.uniform1fv(this.addr,Q)}function D1(J,Q){let Z=y6(Q,this.size,2);J.uniform2fv(this.addr,Z)}function O1(J,Q){let Z=y6(Q,this.size,3);J.uniform3fv(this.addr,Z)}function F1(J,Q){let Z=y6(Q,this.size,4);J.uniform4fv(this.addr,Z)}function R1(J,Q){let Z=y6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function M1(J,Q){let Z=y6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function k1(J,Q){let Z=y6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function V1(J,Q){J.uniform1iv(this.addr,Q)}function L1(J,Q){J.uniform2iv(this.addr,Q)}function z1(J,Q){J.uniform3iv(this.addr,Q)}function B1(J,Q){J.uniform4iv(this.addr,Q)}function I1(J,Q){J.uniform1uiv(this.addr,Q)}function C1(J,Q){J.uniform2uiv(this.addr,Q)}function _1(J,Q){J.uniform3uiv(this.addr,Q)}function w1(J,Q){J.uniform4uiv(this.addr,Q)}function A1(J,Q,Z){let $=this.cache,W=Q.length,K=j7(Z,W);if(!M8($,K))J.uniform1iv(this.addr,K),k8($,K);for(let H=0;H!==W;++H)Z.setTexture2D(Q[H]||WK,K[H])}function P1(J,Q,Z){let $=this.cache,W=Q.length,K=j7(Z,W);if(!M8($,K))J.uniform1iv(this.addr,K),k8($,K);for(let H=0;H!==W;++H)Z.setTexture3D(Q[H]||HK,K[H])}function T1(J,Q,Z){let $=this.cache,W=Q.length,K=j7(Z,W);if(!M8($,K))J.uniform1iv(this.addr,K),k8($,K);for(let H=0;H!==W;++H)Z.setTextureCube(Q[H]||YK,K[H])}function S1(J,Q,Z){let $=this.cache,W=Q.length,K=j7(Z,W);if(!M8($,K))J.uniform1iv(this.addr,K),k8($,K);for(let H=0;H!==W;++H)Z.setTexture2DArray(Q[H]||KK,K[H])}function j1(J){switch(J){case 5126:return E1;case 35664:return D1;case 35665:return O1;case 35666:return F1;case 35674:return R1;case 35675:return M1;case 35676:return k1;case 5124:case 35670:return V1;case 35667:case 35671:return L1;case 35668:case 35672:return z1;case 35669:case 35673:return B1;case 5125:return I1;case 36294:return C1;case 36295:return _1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return S1}}class UK{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=q1(Q.type)}}class XK{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=j1(Q.type)}}class NK{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let $=this.seq;for(let W=0,K=$.length;W!==K;++W){let H=$[W];H.setValue(J,Q[H.id],Z)}}}var TZ=/(\w+)(\])?(\[|\.)?/g;function sW(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function y1(J,Q,Z){let $=J.name,W=$.length;TZ.lastIndex=0;while(!0){let K=TZ.exec($),H=TZ.lastIndex,Y=K[1],X=K[2]==="]",U=K[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===W){sW(Z,U===void 0?new UK(Y,J,Q):new XK(Y,J,Q));break}else{let G=Z.map[Y];if(G===void 0)G=new NK(Y),sW(Z,G);Z=G}}}class OJ{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let $=0;$<Z;++$){let W=J.getActiveUniform(Q,$),K=J.getUniformLocation(Q,W.name);y1(W,K,this)}}setValue(J,Q,Z,$){let W=this.map[Q];if(W!==void 0)W.setValue(J,Z,$)}setOptional(J,Q,Z){let $=Q[Z];if($!==void 0)this.setValue(J,Z,$)}static upload(J,Q,Z,$){for(let W=0,K=Q.length;W!==K;++W){let H=Q[W],Y=Z[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,$)}}static seqWithValue(J,Q){let Z=[];for(let $=0,W=J.length;$!==W;++$){let K=J[$];if(K.id in Q)Z.push(K)}return Z}}function nW(J,Q,Z){let $=J.createShader(Q);return J.shaderSource($,Z),J.compileShader($),$}var f1=37297,v1=0;function b1(J,Q){let Z=J.split(`
`),$=[],W=Math.max(Q-6,0),K=Math.min(Q+6,Z.length);for(let H=W;H<K;H++){let Y=H+1;$.push(`${Y===Q?">":" "} ${Y}: ${Z[H]}`)}return $.join(`
`)}var iW=new m0;function h1(J){a0._getMatrix(iW,a0.workingColorSpace,J);let Q=`mat3( ${iW.elements.map((Z)=>Z.toFixed(4))} )`;switch(a0.getTransfer(J)){case nQ:return[Q,"LinearTransferOETF"];case Y8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function oW(J,Q,Z){let $=J.getShaderParameter(Q,J.COMPILE_STATUS),W=J.getShaderInfoLog(Q).trim();if($&&W==="")return"";let K=/ERROR: 0:(\d+)/.exec(W);if(K){let H=parseInt(K[1]);return Z.toUpperCase()+`

`+W+`

`+b1(J.getShaderSource(Q),H)}else return W}function x1(J,Q){let Z=h1(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( value.rgb * ${Z[0]}, value.a ) );`,"}"].join(`
`)}function g1(J,Q){let Z;switch(Q){case u$:Z="Linear";break;case c$:Z="Reinhard";break;case s$:Z="Cineon";break;case rJ:Z="ACESFilmic";break;case i$:Z="AgX";break;case o$:Z="Neutral";break;case n$:Z="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),Z="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var T7=new w;function p1(){a0.getLuminanceCoefficients(T7);let J=T7.x.toFixed(4),Q=T7.y.toFixed(4),Z=T7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function m1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(DJ).join(`
`)}function d1(J){let Q=[];for(let Z in J){let $=J[Z];if($===!1)continue;Q.push("#define "+Z+" "+$)}return Q.join(`
`)}function l1(J,Q){let Z={},$=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let W=0;W<$;W++){let K=J.getActiveAttrib(Q,W),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;Z[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return Z}function DJ(J){return J!==""}function aW(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function rW(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function SZ(J){return J.replace(u1,s1)}var c1=new Map;function s1(J,Q){let Z=c0[Q];if(Z===void 0){let $=c1.get(Q);if($!==void 0)Z=c0[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,$);else throw new Error("Can not resolve #include <"+Q+">")}return SZ(Z)}var n1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tW(J){return J.replace(n1,i1)}function i1(J,Q,Z,$){let W="";for(let K=parseInt(Q);K<parseInt(Z);K++)W+=$.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return W}function eW(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function o1(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===GQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===lJ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===Z9)Q="SHADOWMAP_TYPE_VSM";return Q}function a1(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case L6:case g9:Q="ENVMAP_TYPE_CUBE";break;case r6:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function r1(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case g9:Q="ENVMAP_MODE_REFRACTION";break}return Q}function t1(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case m$:Q="ENVMAP_BLENDING_MULTIPLY";break;case d$:Q="ENVMAP_BLENDING_MIX";break;case l$:Q="ENVMAP_BLENDING_ADD";break}return Q}function e1(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let Z=Math.log2(Q)-2,$=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:$,maxMip:Z}}function JN(J,Q,Z,$){let W=J.getContext(),K=Z.defines,H=Z.vertexShader,Y=Z.fragmentShader,X=o1(Z),U=a1(Z),N=r1(Z),G=t1(Z),q=e1(Z),E=m1(Z),F=d1(K),R=W.createProgram(),D,O,B=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(D=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F].filter(DJ).join(`
`),D.length>0)D+=`
`;if(O=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F].filter(DJ).join(`
`),O.length>0)O+=`
`}else D=[eW(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+N:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+X:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Z.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(DJ).join(`
`),O=[eW(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+U:"",Z.envMap?"#define "+N:"",Z.envMap?"#define "+G:"",q?"#define CUBEUV_TEXEL_WIDTH "+q.texelWidth:"",q?"#define CUBEUV_TEXEL_HEIGHT "+q.texelHeight:"",q?"#define CUBEUV_MAX_MIP "+q.maxMip+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor||Z.batchingColor?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+X:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Z.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==O9?"#define TONE_MAPPING":"",Z.toneMapping!==O9?c0.tonemapping_pars_fragment:"",Z.toneMapping!==O9?g1("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",c0.colorspace_pars_fragment,x1("linearToOutputTexel",Z.outputColorSpace),p1(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(DJ).join(`
`);if(H=SZ(H),H=aW(H,Z),H=rW(H,Z),Y=SZ(Y),Y=aW(Y,Z),Y=rW(Y,Z),H=tW(H),Y=tW(Y),Z.isRawShaderMaterial!==!0)B=`#version 300 es
`,D=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,O=["#define varying in",Z.glslVersion===oQ?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===oQ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let M=B+D+H,I=B+O+Y,S=nW(W,W.VERTEX_SHADER,M),_=nW(W,W.FRAGMENT_SHADER,I);if(W.attachShader(R,S),W.attachShader(R,_),Z.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Z.index0AttributeName);else if(Z.morphTargets===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function P(T){if(J.debug.checkShaderErrors){let y=W.getProgramInfoLog(R).trim(),h=W.getShaderInfoLog(S).trim(),p=W.getShaderInfoLog(_).trim(),u=!0,l=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(u=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,S,_);else{let a=oW(W,S,"vertex"),j=oW(W,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+y+`
`+a+`
`+j)}else if(y!=="")console.warn("THREE.WebGLProgram: Program Info Log:",y);else if(h===""||p==="")l=!1;if(l)T.diagnostics={runnable:u,programLog:y,vertexShader:{log:h,prefix:D},fragmentShader:{log:p,prefix:O}}}W.deleteShader(S),W.deleteShader(_),g=new OJ(W,R),V=l1(W,R)}let g;this.getUniforms=function(){if(g===void 0)P(this);return g};let V;this.getAttributes=function(){if(V===void 0)P(this);return V};let L=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=W.getProgramParameter(R,f1);return L},this.destroy=function(){$.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=v1++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=S,this.fragmentShader=_,this}var QN=0;class GK{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:Z}=J,$=this._getShaderStage(Q),W=this._getShaderStage(Z),K=this._getShaderCacheForMaterial(J);if(K.has($)===!1)K.add($),$.usedTimes++;if(K.has(W)===!1)K.add(W),W.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new qK(J),Q.set(J,Z);return Z}}class qK{constructor(J){this.id=QN++,this.code=J,this.usedTimes=0}}function ZN(J,Q,Z,$,W,K,H){let Y=new X7,X=new GK,U=new Set,N=[],G=W.logarithmicDepthBuffer,q=W.vertexTextures,E=W.precision,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(V){if(U.add(V),V===0)return"uv";return`uv${V}`}function D(V,L,T,y,h){let p=y.fog,u=h.geometry,l=V.isMeshStandardMaterial?y.environment:null,a=(V.isMeshStandardMaterial?Z:Q).get(V.envMap||l),j=!!a&&a.mapping===r6?a.image.height:null,e=F[V.type];if(V.precision!==null){if(E=W.getMaxPrecision(V.precision),E!==V.precision)console.warn("THREE.WebGLProgram.getParameters:",V.precision,"not supported, using",E,"instead.")}let Q0=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,k0=Q0!==void 0?Q0.length:0,_0=0;if(u.morphAttributes.position!==void 0)_0=1;if(u.morphAttributes.normal!==void 0)_0=2;if(u.morphAttributes.color!==void 0)_0=3;let c,K0,V0,D0;if(e){let J8=H9[e];c=J8.vertexShader,K0=J8.fragmentShader}else c=V.vertexShader,K0=V.fragmentShader,X.update(V),V0=X.getVertexShaderID(V),D0=X.getFragmentShaderID(V);let $0=J.getRenderTarget(),R0=J.state.buffers.depth.getReversed(),b0=h.isInstancedMesh===!0,T0=h.isBatchedMesh===!0,s=!!V.map,W0=!!V.matcap,C=!!a,L0=!!V.aoMap,U0=!!V.lightMap,w0=!!V.bumpMap,Z0=!!V.normalMap,v0=!!V.displacementMap,q0=!!V.emissiveMap,C0=!!V.metalnessMap,A=!!V.roughnessMap,k=V.anisotropy>0,x=V.clearcoat>0,r=V.dispersion>0,J0=V.iridescence>0,n=V.sheen>0,j0=V.transmission>0,E0=k&&!!V.anisotropyMap,z0=x&&!!V.clearcoatMap,g0=x&&!!V.clearcoatNormalMap,N0=x&&!!V.clearcoatRoughnessMap,B0=J0&&!!V.iridescenceMap,n0=J0&&!!V.iridescenceThicknessMap,h0=n&&!!V.sheenColorMap,A0=n&&!!V.sheenRoughnessMap,d0=!!V.specularMap,s0=!!V.specularColorMap,G8=!!V.specularIntensityMap,f=j0&&!!V.transmissionMap,X0=j0&&!!V.thicknessMap,o=!!V.gradientMap,t=!!V.alphaMap,M0=V.alphaTest>0,F0=!!V.alphaHash,l0=!!V.extensions,E8=O9;if(V.toneMapped){if($0===null||$0.isXRRenderTarget===!0)E8=J.toneMapping}let z8={shaderID:e,shaderType:V.type,shaderName:V.name,vertexShader:c,fragmentShader:K0,defines:V.defines,customVertexShaderID:V0,customFragmentShaderID:D0,isRawShaderMaterial:V.isRawShaderMaterial===!0,glslVersion:V.glslVersion,precision:E,batching:T0,batchingColor:T0&&h._colorsTexture!==null,instancing:b0,instancingColor:b0&&h.instanceColor!==null,instancingMorph:b0&&h.morphTexture!==null,supportsVertexTextures:q,outputColorSpace:$0===null?J.outputColorSpace:$0.isXRRenderTarget===!0?$0.texture.colorSpace:$J,alphaToCoverage:!!V.alphaToCoverage,map:s,matcap:W0,envMap:C,envMapMode:C&&a.mapping,envMapCubeUVHeight:j,aoMap:L0,lightMap:U0,bumpMap:w0,normalMap:Z0,displacementMap:q&&v0,emissiveMap:q0,normalMapObjectSpace:Z0&&V.normalMapType===GW,normalMapTangentSpace:Z0&&V.normalMapType===NW,metalnessMap:C0,roughnessMap:A,anisotropy:k,anisotropyMap:E0,clearcoat:x,clearcoatMap:z0,clearcoatNormalMap:g0,clearcoatRoughnessMap:N0,dispersion:r,iridescence:J0,iridescenceMap:B0,iridescenceThicknessMap:n0,sheen:n,sheenColorMap:h0,sheenRoughnessMap:A0,specularMap:d0,specularColorMap:s0,specularIntensityMap:G8,transmission:j0,transmissionMap:f,thicknessMap:X0,gradientMap:o,opaque:V.transparent===!1&&V.blending===o6&&V.alphaToCoverage===!1,alphaMap:t,alphaTest:M0,alphaHash:F0,combine:V.combine,mapUv:s&&R(V.map.channel),aoMapUv:L0&&R(V.aoMap.channel),lightMapUv:U0&&R(V.lightMap.channel),bumpMapUv:w0&&R(V.bumpMap.channel),normalMapUv:Z0&&R(V.normalMap.channel),displacementMapUv:v0&&R(V.displacementMap.channel),emissiveMapUv:q0&&R(V.emissiveMap.channel),metalnessMapUv:C0&&R(V.metalnessMap.channel),roughnessMapUv:A&&R(V.roughnessMap.channel),anisotropyMapUv:E0&&R(V.anisotropyMap.channel),clearcoatMapUv:z0&&R(V.clearcoatMap.channel),clearcoatNormalMapUv:g0&&R(V.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N0&&R(V.clearcoatRoughnessMap.channel),iridescenceMapUv:B0&&R(V.iridescenceMap.channel),iridescenceThicknessMapUv:n0&&R(V.iridescenceThicknessMap.channel),sheenColorMapUv:h0&&R(V.sheenColorMap.channel),sheenRoughnessMapUv:A0&&R(V.sheenRoughnessMap.channel),specularMapUv:d0&&R(V.specularMap.channel),specularColorMapUv:s0&&R(V.specularColorMap.channel),specularIntensityMapUv:G8&&R(V.specularIntensityMap.channel),transmissionMapUv:f&&R(V.transmissionMap.channel),thicknessMapUv:X0&&R(V.thicknessMap.channel),alphaMapUv:t&&R(V.alphaMap.channel),vertexTangents:!!u.attributes.tangent&&(Z0||k),vertexColors:V.vertexColors,vertexAlphas:V.vertexColors===!0&&!!u.attributes.color&&u.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!u.attributes.uv&&(s||t),fog:!!p,useFog:V.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:V.flatShading===!0,sizeAttenuation:V.sizeAttenuation===!0,logarithmicDepthBuffer:G,reverseDepthBuffer:R0,skinning:h.isSkinnedMesh===!0,morphTargets:u.morphAttributes.position!==void 0,morphNormals:u.morphAttributes.normal!==void 0,morphColors:u.morphAttributes.color!==void 0,morphTargetsCount:k0,morphTextureStride:_0,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:H.numPlanes,numClipIntersection:H.numIntersection,dithering:V.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:E8,decodeVideoTexture:s&&V.map.isVideoTexture===!0&&a0.getTransfer(V.map.colorSpace)===Y8,decodeVideoTextureEmissive:q0&&V.emissiveMap.isVideoTexture===!0&&a0.getTransfer(V.emissiveMap.colorSpace)===Y8,premultipliedAlpha:V.premultipliedAlpha,doubleSided:V.side===f8,flipSided:V.side===j8,useDepthPacking:V.depthPacking>=0,depthPacking:V.depthPacking||0,index0AttributeName:V.index0AttributeName,extensionClipCullDistance:l0&&V.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(l0&&V.extensions.multiDraw===!0||T0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:V.customProgramCacheKey()};return z8.vertexUv1s=U.has(1),z8.vertexUv2s=U.has(2),z8.vertexUv3s=U.has(3),U.clear(),z8}function O(V){let L=[];if(V.shaderID)L.push(V.shaderID);else L.push(V.customVertexShaderID),L.push(V.customFragmentShaderID);if(V.defines!==void 0)for(let T in V.defines)L.push(T),L.push(V.defines[T]);if(V.isRawShaderMaterial===!1)B(L,V),M(L,V),L.push(J.outputColorSpace);return L.push(V.customProgramCacheKey),L.join()}function B(V,L){V.push(L.precision),V.push(L.outputColorSpace),V.push(L.envMapMode),V.push(L.envMapCubeUVHeight),V.push(L.mapUv),V.push(L.alphaMapUv),V.push(L.lightMapUv),V.push(L.aoMapUv),V.push(L.bumpMapUv),V.push(L.normalMapUv),V.push(L.displacementMapUv),V.push(L.emissiveMapUv),V.push(L.metalnessMapUv),V.push(L.roughnessMapUv),V.push(L.anisotropyMapUv),V.push(L.clearcoatMapUv),V.push(L.clearcoatNormalMapUv),V.push(L.clearcoatRoughnessMapUv),V.push(L.iridescenceMapUv),V.push(L.iridescenceThicknessMapUv),V.push(L.sheenColorMapUv),V.push(L.sheenRoughnessMapUv),V.push(L.specularMapUv),V.push(L.specularColorMapUv),V.push(L.specularIntensityMapUv),V.push(L.transmissionMapUv),V.push(L.thicknessMapUv),V.push(L.combine),V.push(L.fogExp2),V.push(L.sizeAttenuation),V.push(L.morphTargetsCount),V.push(L.morphAttributeCount),V.push(L.numDirLights),V.push(L.numPointLights),V.push(L.numSpotLights),V.push(L.numSpotLightMaps),V.push(L.numHemiLights),V.push(L.numRectAreaLights),V.push(L.numDirLightShadows),V.push(L.numPointLightShadows),V.push(L.numSpotLightShadows),V.push(L.numSpotLightShadowsWithMaps),V.push(L.numLightProbes),V.push(L.shadowMapType),V.push(L.toneMapping),V.push(L.numClippingPlanes),V.push(L.numClipIntersection),V.push(L.depthPacking)}function M(V,L){if(Y.disableAll(),L.supportsVertexTextures)Y.enable(0);if(L.instancing)Y.enable(1);if(L.instancingColor)Y.enable(2);if(L.instancingMorph)Y.enable(3);if(L.matcap)Y.enable(4);if(L.envMap)Y.enable(5);if(L.normalMapObjectSpace)Y.enable(6);if(L.normalMapTangentSpace)Y.enable(7);if(L.clearcoat)Y.enable(8);if(L.iridescence)Y.enable(9);if(L.alphaTest)Y.enable(10);if(L.vertexColors)Y.enable(11);if(L.vertexAlphas)Y.enable(12);if(L.vertexUv1s)Y.enable(13);if(L.vertexUv2s)Y.enable(14);if(L.vertexUv3s)Y.enable(15);if(L.vertexTangents)Y.enable(16);if(L.anisotropy)Y.enable(17);if(L.alphaHash)Y.enable(18);if(L.batching)Y.enable(19);if(L.dispersion)Y.enable(20);if(L.batchingColor)Y.enable(21);if(V.push(Y.mask),Y.disableAll(),L.fog)Y.enable(0);if(L.useFog)Y.enable(1);if(L.flatShading)Y.enable(2);if(L.logarithmicDepthBuffer)Y.enable(3);if(L.reverseDepthBuffer)Y.enable(4);if(L.skinning)Y.enable(5);if(L.morphTargets)Y.enable(6);if(L.morphNormals)Y.enable(7);if(L.morphColors)Y.enable(8);if(L.premultipliedAlpha)Y.enable(9);if(L.shadowMapEnabled)Y.enable(10);if(L.doubleSided)Y.enable(11);if(L.flipSided)Y.enable(12);if(L.useDepthPacking)Y.enable(13);if(L.dithering)Y.enable(14);if(L.transmission)Y.enable(15);if(L.sheen)Y.enable(16);if(L.opaque)Y.enable(17);if(L.pointsUvs)Y.enable(18);if(L.decodeVideoTexture)Y.enable(19);if(L.decodeVideoTextureEmissive)Y.enable(20);if(L.alphaToCoverage)Y.enable(21);V.push(Y.mask)}function I(V){let L=F[V.type],T;if(L){let y=H9[L];T=CW.clone(y.uniforms)}else T=V.uniforms;return T}function S(V,L){let T;for(let y=0,h=N.length;y<h;y++){let p=N[y];if(p.cacheKey===L){T=p,++T.usedTimes;break}}if(T===void 0)T=new JN(J,L,V,K),N.push(T);return T}function _(V){if(--V.usedTimes===0){let L=N.indexOf(V);N[L]=N[N.length-1],N.pop(),V.destroy()}}function P(V){X.remove(V)}function g(){X.dispose()}return{getParameters:D,getProgramCacheKey:O,getUniforms:I,acquireProgram:S,releaseProgram:_,releaseShaderCache:P,programs:N,dispose:g}}function $N(){let J=new WeakMap;function Q(H){return J.has(H)}function Z(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function $(H){J.delete(H)}function W(H,Y,X){J.get(H)[Y]=X}function K(){J=new WeakMap}return{has:Q,get:Z,remove:$,update:W,dispose:K}}function WN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function JK(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function QK(){let J=[],Q=0,Z=[],$=[],W=[];function K(){Q=0,Z.length=0,$.length=0,W.length=0}function H(G,q,E,F,R,D){let O=J[Q];if(O===void 0)O={id:G.id,object:G,geometry:q,material:E,groupOrder:F,renderOrder:G.renderOrder,z:R,group:D},J[Q]=O;else O.id=G.id,O.object=G,O.geometry=q,O.material=E,O.groupOrder=F,O.renderOrder=G.renderOrder,O.z=R,O.group=D;return Q++,O}function Y(G,q,E,F,R,D){let O=H(G,q,E,F,R,D);if(E.transmission>0)$.push(O);else if(E.transparent===!0)W.push(O);else Z.push(O)}function X(G,q,E,F,R,D){let O=H(G,q,E,F,R,D);if(E.transmission>0)$.unshift(O);else if(E.transparent===!0)W.unshift(O);else Z.unshift(O)}function U(G,q){if(Z.length>1)Z.sort(G||WN);if($.length>1)$.sort(q||JK);if(W.length>1)W.sort(q||JK)}function N(){for(let G=Q,q=J.length;G<q;G++){let E=J[G];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:Z,transmissive:$,transparent:W,init:K,push:Y,unshift:X,finish:N,sort:U}}function KN(){let J=new WeakMap;function Q($,W){let K=J.get($),H;if(K===void 0)H=new QK,J.set($,[H]);else if(W>=K.length)H=new QK,K.push(H);else H=K[W];return H}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function HN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={direction:new w,color:new i0};break;case"SpotLight":Z={position:new w,direction:new w,color:new i0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new w,color:new i0,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new w,skyColor:new i0,groundColor:new i0};break;case"RectAreaLight":Z={color:new i0,position:new w,halfWidth:new w,halfHeight:new w};break}return J[Q.id]=Z,Z}}}function YN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y0};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y0};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var UN=0;function XN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function NN(J){let Q=new HN,Z=YN(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)$.probe.push(new w);let W=new w,K=new U8,H=new U8;function Y(U){let N=0,G=0,q=0;for(let V=0;V<9;V++)$.probe[V].set(0,0,0);let E=0,F=0,R=0,D=0,O=0,B=0,M=0,I=0,S=0,_=0,P=0;U.sort(XN);for(let V=0,L=U.length;V<L;V++){let T=U[V],y=T.color,h=T.intensity,p=T.distance,u=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)N+=y.r*h,G+=y.g*h,q+=y.b*h;else if(T.isLightProbe){for(let l=0;l<9;l++)$.probe[l].addScaledVector(T.sh.coefficients[l],h);P++}else if(T.isDirectionalLight){let l=Q.get(T);if(l.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let a=T.shadow,j=Z.get(T);j.shadowIntensity=a.intensity,j.shadowBias=a.bias,j.shadowNormalBias=a.normalBias,j.shadowRadius=a.radius,j.shadowMapSize=a.mapSize,$.directionalShadow[E]=j,$.directionalShadowMap[E]=u,$.directionalShadowMatrix[E]=T.shadow.matrix,B++}$.directional[E]=l,E++}else if(T.isSpotLight){let l=Q.get(T);l.position.setFromMatrixPosition(T.matrixWorld),l.color.copy(y).multiplyScalar(h),l.distance=p,l.coneCos=Math.cos(T.angle),l.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),l.decay=T.decay,$.spot[R]=l;let a=T.shadow;if(T.map){if($.spotLightMap[S]=T.map,S++,a.updateMatrices(T),T.castShadow)_++}if($.spotLightMatrix[R]=a.matrix,T.castShadow){let j=Z.get(T);j.shadowIntensity=a.intensity,j.shadowBias=a.bias,j.shadowNormalBias=a.normalBias,j.shadowRadius=a.radius,j.shadowMapSize=a.mapSize,$.spotShadow[R]=j,$.spotShadowMap[R]=u,I++}R++}else if(T.isRectAreaLight){let l=Q.get(T);l.color.copy(y).multiplyScalar(h),l.halfWidth.set(T.width*0.5,0,0),l.halfHeight.set(0,T.height*0.5,0),$.rectArea[D]=l,D++}else if(T.isPointLight){let l=Q.get(T);if(l.color.copy(T.color).multiplyScalar(T.intensity),l.distance=T.distance,l.decay=T.decay,T.castShadow){let a=T.shadow,j=Z.get(T);j.shadowIntensity=a.intensity,j.shadowBias=a.bias,j.shadowNormalBias=a.normalBias,j.shadowRadius=a.radius,j.shadowMapSize=a.mapSize,j.shadowCameraNear=a.camera.near,j.shadowCameraFar=a.camera.far,$.pointShadow[F]=j,$.pointShadowMap[F]=u,$.pointShadowMatrix[F]=T.shadow.matrix,M++}$.point[F]=l,F++}else if(T.isHemisphereLight){let l=Q.get(T);l.skyColor.copy(T.color).multiplyScalar(h),l.groundColor.copy(T.groundColor).multiplyScalar(h),$.hemi[O]=l,O++}}if(D>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=G0.LTC_FLOAT_1,$.rectAreaLTC2=G0.LTC_FLOAT_2;else $.rectAreaLTC1=G0.LTC_HALF_1,$.rectAreaLTC2=G0.LTC_HALF_2;$.ambient[0]=N,$.ambient[1]=G,$.ambient[2]=q;let g=$.hash;if(g.directionalLength!==E||g.pointLength!==F||g.spotLength!==R||g.rectAreaLength!==D||g.hemiLength!==O||g.numDirectionalShadows!==B||g.numPointShadows!==M||g.numSpotShadows!==I||g.numSpotMaps!==S||g.numLightProbes!==P)$.directional.length=E,$.spot.length=R,$.rectArea.length=D,$.point.length=F,$.hemi.length=O,$.directionalShadow.length=B,$.directionalShadowMap.length=B,$.pointShadow.length=M,$.pointShadowMap.length=M,$.spotShadow.length=I,$.spotShadowMap.length=I,$.directionalShadowMatrix.length=B,$.pointShadowMatrix.length=M,$.spotLightMatrix.length=I+S-_,$.spotLightMap.length=S,$.numSpotLightShadowsWithMaps=_,$.numLightProbes=P,g.directionalLength=E,g.pointLength=F,g.spotLength=R,g.rectAreaLength=D,g.hemiLength=O,g.numDirectionalShadows=B,g.numPointShadows=M,g.numSpotShadows=I,g.numSpotMaps=S,g.numLightProbes=P,$.version=UN++}function X(U,N){let G=0,q=0,E=0,F=0,R=0,D=N.matrixWorldInverse;for(let O=0,B=U.length;O<B;O++){let M=U[O];if(M.isDirectionalLight){let I=$.directional[G];I.direction.setFromMatrixPosition(M.matrixWorld),W.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(W),I.direction.transformDirection(D),G++}else if(M.isSpotLight){let I=$.spot[E];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(D),I.direction.setFromMatrixPosition(M.matrixWorld),W.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(W),I.direction.transformDirection(D),E++}else if(M.isRectAreaLight){let I=$.rectArea[F];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(D),H.identity(),K.copy(M.matrixWorld),K.premultiply(D),H.extractRotation(K),I.halfWidth.set(M.width*0.5,0,0),I.halfHeight.set(0,M.height*0.5,0),I.halfWidth.applyMatrix4(H),I.halfHeight.applyMatrix4(H),F++}else if(M.isPointLight){let I=$.point[q];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(D),q++}else if(M.isHemisphereLight){let I=$.hemi[R];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(D),R++}}}return{setup:Y,setupView:X,state:$}}function ZK(J){let Q=new NN(J),Z=[],$=[];function W(N){U.camera=N,Z.length=0,$.length=0}function K(N){Z.push(N)}function H(N){$.push(N)}function Y(){Q.setup(Z)}function X(N){Q.setupView(Z,N)}let U={lightsArray:Z,shadowsArray:$,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:W,state:U,setupLights:Y,setupLightsView:X,pushLight:K,pushShadow:H}}function GN(J){let Q=new WeakMap;function Z(W,K=0){let H=Q.get(W),Y;if(H===void 0)Y=new ZK(J),Q.set(W,[Y]);else if(K>=H.length)Y=new ZK(J),H.push(Y);else Y=H[K];return Y}function $(){Q=new WeakMap}return{get:Z,dispose:$}}var qN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EN=`uniform sampler2D shadow_pass;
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
}`;function DN(J,Q,Z){let $=new YJ,W=new Y0,K=new Y0,H=new W8,Y=new NZ({depthPacking:XW}),X=new GZ,U={},N=Z.maxTextureSize,G={[k6]:j8,[j8]:k6,[f8]:f8},q=new W9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y0},radius:{value:4}},vertexShader:qN,fragmentShader:EN}),E=q.clone();E.defines.HORIZONTAL_PASS=1;let F=new C8;F.setAttribute("position",new c8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new i(F,q),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=GQ;let O=this.type;this.render=function(_,P,g){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(_.length===0)return;let V=J.getRenderTarget(),L=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),y=J.state;y.setBlending(w9),y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let h=O!==Z9&&this.type===Z9,p=O===Z9&&this.type!==Z9;for(let u=0,l=_.length;u<l;u++){let a=_[u],j=a.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;W.copy(j.mapSize);let e=j.getFrameExtents();if(W.multiply(e),K.copy(j.mapSize),W.x>N||W.y>N){if(W.x>N)K.x=Math.floor(N/e.x),W.x=K.x*e.x,j.mapSize.x=K.x;if(W.y>N)K.y=Math.floor(N/e.y),W.y=K.y*e.y,j.mapSize.y=K.y}if(j.map===null||h===!0||p===!0){let k0=this.type!==Z9?{minFilter:z6,magFilter:z6}:{};if(j.map!==null)j.map.dispose();j.map=new R9(W.x,W.y,k0),j.map.texture.name=a.name+".shadowMap",j.camera.updateProjectionMatrix()}J.setRenderTarget(j.map),J.clear();let Q0=j.getViewportCount();for(let k0=0;k0<Q0;k0++){let _0=j.getViewport(k0);H.set(K.x*_0.x,K.y*_0.y,K.x*_0.z,K.y*_0.w),y.viewport(H),j.updateMatrices(a,k0),$=j.getFrustum(),I(P,g,j.camera,a,this.type)}if(j.isPointLightShadow!==!0&&this.type===Z9)B(j,g);j.needsUpdate=!1}O=this.type,D.needsUpdate=!1,J.setRenderTarget(V,L,T)};function B(_,P){let g=Q.update(R);if(q.defines.VSM_SAMPLES!==_.blurSamples)q.defines.VSM_SAMPLES=_.blurSamples,E.defines.VSM_SAMPLES=_.blurSamples,q.needsUpdate=!0,E.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new R9(W.x,W.y);q.uniforms.shadow_pass.value=_.map.texture,q.uniforms.resolution.value=_.mapSize,q.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(P,null,g,q,R,null),E.uniforms.shadow_pass.value=_.mapPass.texture,E.uniforms.resolution.value=_.mapSize,E.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(P,null,g,E,R,null)}function M(_,P,g,V){let L=null,T=g.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(T!==void 0)L=T;else if(L=g.isPointLight===!0?X:Y,J.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let y=L.uuid,h=P.uuid,p=U[y];if(p===void 0)p={},U[y]=p;let u=p[h];if(u===void 0)u=L.clone(),p[h]=u,P.addEventListener("dispose",S);L=u}if(L.visible=P.visible,L.wireframe=P.wireframe,V===Z9)L.side=P.shadowSide!==null?P.shadowSide:P.side;else L.side=P.shadowSide!==null?P.shadowSide:G[P.side];if(L.alphaMap=P.alphaMap,L.alphaTest=P.alphaTest,L.map=P.map,L.clipShadows=P.clipShadows,L.clippingPlanes=P.clippingPlanes,L.clipIntersection=P.clipIntersection,L.displacementMap=P.displacementMap,L.displacementScale=P.displacementScale,L.displacementBias=P.displacementBias,L.wireframeLinewidth=P.wireframeLinewidth,L.linewidth=P.linewidth,g.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let y=J.properties.get(L);y.light=g}return L}function I(_,P,g,V,L){if(_.visible===!1)return;if(_.layers.test(P.layers)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&L===Z9)&&(!_.frustumCulled||$.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,_.matrixWorld);let h=Q.update(_),p=_.material;if(Array.isArray(p)){let u=h.groups;for(let l=0,a=u.length;l<a;l++){let j=u[l],e=p[j.materialIndex];if(e&&e.visible){let Q0=M(_,e,V,L);_.onBeforeShadow(J,_,P,g,h,Q0,j),J.renderBufferDirect(g,null,h,Q0,_,j),_.onAfterShadow(J,_,P,g,h,Q0,j)}}}else if(p.visible){let u=M(_,p,V,L);_.onBeforeShadow(J,_,P,g,h,u,null),J.renderBufferDirect(g,null,h,u,_,null),_.onAfterShadow(J,_,P,g,h,u,null)}}}let y=_.children;for(let h=0,p=y.length;h<p;h++)I(y[h],P,g,V,L)}function S(_){_.target.removeEventListener("dispose",S);for(let g in U){let V=U[g],L=_.target.uuid;if(L in V)V[L].dispose(),delete V[L]}}}var ON={[uJ]:cJ,[sJ]:oJ,[nJ]:aJ,[a6]:iJ,[cJ]:uJ,[oJ]:sJ,[aJ]:nJ,[iJ]:a6};function FN(J,Q){function Z(){let f=!1,X0=new W8,o=null,t=new W8(0,0,0,0);return{setMask:function(M0){if(o!==M0&&!f)J.colorMask(M0,M0,M0,M0),o=M0},setLocked:function(M0){f=M0},setClear:function(M0,F0,l0,E8,z8){if(z8===!0)M0*=E8,F0*=E8,l0*=E8;if(X0.set(M0,F0,l0,E8),t.equals(X0)===!1)J.clearColor(M0,F0,l0,E8),t.copy(X0)},reset:function(){f=!1,o=null,t.set(-1,0,0,0)}}}function $(){let f=!1,X0=!1,o=null,t=null,M0=null;return{setReversed:function(F0){if(X0!==F0){let l0=Q.get("EXT_clip_control");if(X0)l0.clipControlEXT(l0.LOWER_LEFT_EXT,l0.ZERO_TO_ONE_EXT);else l0.clipControlEXT(l0.LOWER_LEFT_EXT,l0.NEGATIVE_ONE_TO_ONE_EXT);let E8=M0;M0=null,this.setClear(E8)}X0=F0},getReversed:function(){return X0},setTest:function(F0){if(F0)$0(J.DEPTH_TEST);else R0(J.DEPTH_TEST)},setMask:function(F0){if(o!==F0&&!f)J.depthMask(F0),o=F0},setFunc:function(F0){if(X0)F0=ON[F0];if(t!==F0){switch(F0){case uJ:J.depthFunc(J.NEVER);break;case cJ:J.depthFunc(J.ALWAYS);break;case sJ:J.depthFunc(J.LESS);break;case a6:J.depthFunc(J.LEQUAL);break;case nJ:J.depthFunc(J.EQUAL);break;case iJ:J.depthFunc(J.GEQUAL);break;case oJ:J.depthFunc(J.GREATER);break;case aJ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}t=F0}},setLocked:function(F0){f=F0},setClear:function(F0){if(M0!==F0){if(X0)F0=1-F0;J.clearDepth(F0),M0=F0}},reset:function(){f=!1,o=null,t=null,M0=null,X0=!1}}}function W(){let f=!1,X0=null,o=null,t=null,M0=null,F0=null,l0=null,E8=null,z8=null;return{setTest:function(J8){if(!f)if(J8)$0(J.STENCIL_TEST);else R0(J.STENCIL_TEST)},setMask:function(J8){if(X0!==J8&&!f)J.stencilMask(J8),X0=J8},setFunc:function(J8,Y9,Q9){if(o!==J8||t!==Y9||M0!==Q9)J.stencilFunc(J8,Y9,Q9),o=J8,t=Y9,M0=Q9},setOp:function(J8,Y9,Q9){if(F0!==J8||l0!==Y9||E8!==Q9)J.stencilOp(J8,Y9,Q9),F0=J8,l0=Y9,E8=Q9},setLocked:function(J8){f=J8},setClear:function(J8){if(z8!==J8)J.clearStencil(J8),z8=J8},reset:function(){f=!1,X0=null,o=null,t=null,M0=null,F0=null,l0=null,E8=null,z8=null}}}let K=new Z,H=new $,Y=new W,X=new WeakMap,U=new WeakMap,N={},G={},q=new WeakMap,E=[],F=null,R=!1,D=null,O=null,B=null,M=null,I=null,S=null,_=null,P=new i0(0,0,0),g=0,V=!1,L=null,T=null,y=null,h=null,p=null,u=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),l=!1,a=0,j=J.getParameter(J.VERSION);if(j.indexOf("WebGL")!==-1)a=parseFloat(/^WebGL (\d)/.exec(j)[1]),l=a>=1;else if(j.indexOf("OpenGL ES")!==-1)a=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),l=a>=2;let e=null,Q0={},k0=J.getParameter(J.SCISSOR_BOX),_0=J.getParameter(J.VIEWPORT),c=new W8().fromArray(k0),K0=new W8().fromArray(_0);function V0(f,X0,o,t){let M0=new Uint8Array(4),F0=J.createTexture();J.bindTexture(f,F0),J.texParameteri(f,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(f,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let l0=0;l0<o;l0++)if(f===J.TEXTURE_3D||f===J.TEXTURE_2D_ARRAY)J.texImage3D(X0,0,J.RGBA,1,1,t,0,J.RGBA,J.UNSIGNED_BYTE,M0);else J.texImage2D(X0+l0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,M0);return F0}let D0={};D0[J.TEXTURE_2D]=V0(J.TEXTURE_2D,J.TEXTURE_2D,1),D0[J.TEXTURE_CUBE_MAP]=V0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),D0[J.TEXTURE_2D_ARRAY]=V0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),D0[J.TEXTURE_3D]=V0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),$0(J.DEPTH_TEST),H.setFunc(a6),w0(!1),Z0(NQ),$0(J.CULL_FACE),L0(w9);function $0(f){if(N[f]!==!0)J.enable(f),N[f]=!0}function R0(f){if(N[f]!==!1)J.disable(f),N[f]=!1}function b0(f,X0){if(G[f]!==X0){if(J.bindFramebuffer(f,X0),G[f]=X0,f===J.DRAW_FRAMEBUFFER)G[J.FRAMEBUFFER]=X0;if(f===J.FRAMEBUFFER)G[J.DRAW_FRAMEBUFFER]=X0;return!0}return!1}function T0(f,X0){let o=E,t=!1;if(f){if(o=q.get(X0),o===void 0)o=[],q.set(X0,o);let M0=f.textures;if(o.length!==M0.length||o[0]!==J.COLOR_ATTACHMENT0){for(let F0=0,l0=M0.length;F0<l0;F0++)o[F0]=J.COLOR_ATTACHMENT0+F0;o.length=M0.length,t=!0}}else if(o[0]!==J.BACK)o[0]=J.BACK,t=!0;if(t)J.drawBuffers(o)}function s(f){if(F!==f)return J.useProgram(f),F=f,!0;return!1}let W0={[V6]:J.FUNC_ADD,[z$]:J.FUNC_SUBTRACT,[B$]:J.FUNC_REVERSE_SUBTRACT};W0[I$]=J.MIN,W0[C$]=J.MAX;let C={[_$]:J.ZERO,[w$]:J.ONE,[A$]:J.SRC_COLOR,[T$]:J.SRC_ALPHA,[b$]:J.SRC_ALPHA_SATURATE,[f$]:J.DST_COLOR,[j$]:J.DST_ALPHA,[P$]:J.ONE_MINUS_SRC_COLOR,[S$]:J.ONE_MINUS_SRC_ALPHA,[v$]:J.ONE_MINUS_DST_COLOR,[y$]:J.ONE_MINUS_DST_ALPHA,[h$]:J.CONSTANT_COLOR,[x$]:J.ONE_MINUS_CONSTANT_COLOR,[g$]:J.CONSTANT_ALPHA,[p$]:J.ONE_MINUS_CONSTANT_ALPHA};function L0(f,X0,o,t,M0,F0,l0,E8,z8,J8){if(f===w9){if(R===!0)R0(J.BLEND),R=!1;return}if(R===!1)$0(J.BLEND),R=!0;if(f!==L$){if(f!==D||J8!==V){if(O!==V6||I!==V6)J.blendEquation(J.FUNC_ADD),O=V6,I=V6;if(J8)switch(f){case o6:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case qQ:J.blendFunc(J.ONE,J.ONE);break;case EQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case DQ:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",f);break}else switch(f){case o6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case qQ:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case EQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case DQ:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",f);break}B=null,M=null,S=null,_=null,P.set(0,0,0),g=0,D=f,V=J8}return}if(M0=M0||X0,F0=F0||o,l0=l0||t,X0!==O||M0!==I)J.blendEquationSeparate(W0[X0],W0[M0]),O=X0,I=M0;if(o!==B||t!==M||F0!==S||l0!==_)J.blendFuncSeparate(C[o],C[t],C[F0],C[l0]),B=o,M=t,S=F0,_=l0;if(E8.equals(P)===!1||z8!==g)J.blendColor(E8.r,E8.g,E8.b,z8),P.copy(E8),g=z8;D=f,V=!1}function U0(f,X0){f.side===f8?R0(J.CULL_FACE):$0(J.CULL_FACE);let o=f.side===j8;if(X0)o=!o;w0(o),f.blending===o6&&f.transparent===!1?L0(w9):L0(f.blending,f.blendEquation,f.blendSrc,f.blendDst,f.blendEquationAlpha,f.blendSrcAlpha,f.blendDstAlpha,f.blendColor,f.blendAlpha,f.premultipliedAlpha),H.setFunc(f.depthFunc),H.setTest(f.depthTest),H.setMask(f.depthWrite),K.setMask(f.colorWrite);let t=f.stencilWrite;if(Y.setTest(t),t)Y.setMask(f.stencilWriteMask),Y.setFunc(f.stencilFunc,f.stencilRef,f.stencilFuncMask),Y.setOp(f.stencilFail,f.stencilZFail,f.stencilZPass);q0(f.polygonOffset,f.polygonOffsetFactor,f.polygonOffsetUnits),f.alphaToCoverage===!0?$0(J.SAMPLE_ALPHA_TO_COVERAGE):R0(J.SAMPLE_ALPHA_TO_COVERAGE)}function w0(f){if(L!==f){if(f)J.frontFace(J.CW);else J.frontFace(J.CCW);L=f}}function Z0(f){if(f!==k$){if($0(J.CULL_FACE),f!==T)if(f===NQ)J.cullFace(J.BACK);else if(f===V$)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else R0(J.CULL_FACE);T=f}function v0(f){if(f!==y){if(l)J.lineWidth(f);y=f}}function q0(f,X0,o){if(f){if($0(J.POLYGON_OFFSET_FILL),h!==X0||p!==o)J.polygonOffset(X0,o),h=X0,p=o}else R0(J.POLYGON_OFFSET_FILL)}function C0(f){if(f)$0(J.SCISSOR_TEST);else R0(J.SCISSOR_TEST)}function A(f){if(f===void 0)f=J.TEXTURE0+u-1;if(e!==f)J.activeTexture(f),e=f}function k(f,X0,o){if(o===void 0)if(e===null)o=J.TEXTURE0+u-1;else o=e;let t=Q0[o];if(t===void 0)t={type:void 0,texture:void 0},Q0[o]=t;if(t.type!==f||t.texture!==X0){if(e!==o)J.activeTexture(o),e=o;J.bindTexture(f,X0||D0[f]),t.type=f,t.texture=X0}}function x(){let f=Q0[e];if(f!==void 0&&f.type!==void 0)J.bindTexture(f.type,null),f.type=void 0,f.texture=void 0}function r(){try{J.compressedTexImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function J0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function n(){try{J.texSubImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function j0(){try{J.texSubImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function E0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function z0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function g0(){try{J.texStorage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function N0(){try{J.texStorage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function B0(){try{J.texImage2D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function n0(){try{J.texImage3D.apply(J,arguments)}catch(f){console.error("THREE.WebGLState:",f)}}function h0(f){if(c.equals(f)===!1)J.scissor(f.x,f.y,f.z,f.w),c.copy(f)}function A0(f){if(K0.equals(f)===!1)J.viewport(f.x,f.y,f.z,f.w),K0.copy(f)}function d0(f,X0){let o=U.get(X0);if(o===void 0)o=new WeakMap,U.set(X0,o);let t=o.get(f);if(t===void 0)t=J.getUniformBlockIndex(X0,f.name),o.set(f,t)}function s0(f,X0){let t=U.get(X0).get(f);if(X.get(X0)!==t)J.uniformBlockBinding(X0,t,f.__bindingPointIndex),X.set(X0,t)}function G8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),N={},e=null,Q0={},G={},q=new WeakMap,E=[],F=null,R=!1,D=null,O=null,B=null,M=null,I=null,S=null,_=null,P=new i0(0,0,0),g=0,V=!1,L=null,T=null,y=null,h=null,p=null,c.set(0,0,J.canvas.width,J.canvas.height),K0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:$0,disable:R0,bindFramebuffer:b0,drawBuffers:T0,useProgram:s,setBlending:L0,setMaterial:U0,setFlipSided:w0,setCullFace:Z0,setLineWidth:v0,setPolygonOffset:q0,setScissorTest:C0,activeTexture:A,bindTexture:k,unbindTexture:x,compressedTexImage2D:r,compressedTexImage3D:J0,texImage2D:B0,texImage3D:n0,updateUBOMapping:d0,uniformBlockBinding:s0,texStorage2D:g0,texStorage3D:N0,texSubImage2D:n,texSubImage3D:j0,compressedTexSubImage2D:E0,compressedTexSubImage3D:z0,scissor:h0,viewport:A0,reset:G8}}function RN(J,Q,Z,$,W,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new Y0,N=new WeakMap,G,q=new WeakMap,E=!1;try{E=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function F(A,k){return E?new OffscreenCanvas(A,k):c6("canvas")}function R(A,k,x){let r=1,J0=C0(A);if(J0.width>x||J0.height>x)r=x/Math.max(J0.width,J0.height);if(r<1)if(typeof HTMLImageElement!=="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&A instanceof VideoFrame){let n=Math.floor(r*J0.width),j0=Math.floor(r*J0.height);if(G===void 0)G=F(n,j0);let E0=k?F(n,j0):G;return E0.width=n,E0.height=j0,E0.getContext("2d").drawImage(A,0,0,n,j0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J0.width+"x"+J0.height+") to ("+n+"x"+j0+")."),E0}else{if("data"in A)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J0.width+"x"+J0.height+").");return A}return A}function D(A){return A.generateMipmaps}function O(A){J.generateMipmap(A)}function B(A){if(A.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function M(A,k,x,r,J0=!1){if(A!==null){if(J[A]!==void 0)return J[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let n=k;if(k===J.RED){if(x===J.FLOAT)n=J.R32F;if(x===J.HALF_FLOAT)n=J.R16F;if(x===J.UNSIGNED_BYTE)n=J.R8}if(k===J.RED_INTEGER){if(x===J.UNSIGNED_BYTE)n=J.R8UI;if(x===J.UNSIGNED_SHORT)n=J.R16UI;if(x===J.UNSIGNED_INT)n=J.R32UI;if(x===J.BYTE)n=J.R8I;if(x===J.SHORT)n=J.R16I;if(x===J.INT)n=J.R32I}if(k===J.RG){if(x===J.FLOAT)n=J.RG32F;if(x===J.HALF_FLOAT)n=J.RG16F;if(x===J.UNSIGNED_BYTE)n=J.RG8}if(k===J.RG_INTEGER){if(x===J.UNSIGNED_BYTE)n=J.RG8UI;if(x===J.UNSIGNED_SHORT)n=J.RG16UI;if(x===J.UNSIGNED_INT)n=J.RG32UI;if(x===J.BYTE)n=J.RG8I;if(x===J.SHORT)n=J.RG16I;if(x===J.INT)n=J.RG32I}if(k===J.RGB_INTEGER){if(x===J.UNSIGNED_BYTE)n=J.RGB8UI;if(x===J.UNSIGNED_SHORT)n=J.RGB16UI;if(x===J.UNSIGNED_INT)n=J.RGB32UI;if(x===J.BYTE)n=J.RGB8I;if(x===J.SHORT)n=J.RGB16I;if(x===J.INT)n=J.RGB32I}if(k===J.RGBA_INTEGER){if(x===J.UNSIGNED_BYTE)n=J.RGBA8UI;if(x===J.UNSIGNED_SHORT)n=J.RGBA16UI;if(x===J.UNSIGNED_INT)n=J.RGBA32UI;if(x===J.BYTE)n=J.RGBA8I;if(x===J.SHORT)n=J.RGBA16I;if(x===J.INT)n=J.RGBA32I}if(k===J.RGB){if(x===J.UNSIGNED_INT_5_9_9_9_REV)n=J.RGB9_E5}if(k===J.RGBA){let j0=J0?nQ:a0.getTransfer(r);if(x===J.FLOAT)n=J.RGBA32F;if(x===J.HALF_FLOAT)n=J.RGBA16F;if(x===J.UNSIGNED_BYTE)n=j0===Y8?J.SRGB8_ALPHA8:J.RGBA8;if(x===J.UNSIGNED_SHORT_4_4_4_4)n=J.RGBA4;if(x===J.UNSIGNED_SHORT_5_5_5_1)n=J.RGB5_A1}if(n===J.R16F||n===J.R32F||n===J.RG16F||n===J.RG32F||n===J.RGBA16F||n===J.RGBA32F)Q.get("EXT_color_buffer_float");return n}function I(A,k){let x;if(A){if(k===null||k===I6||k===C6)x=J.DEPTH24_STENCIL8;else if(k===P9)x=J.DEPTH32F_STENCIL8;else if(k===JJ)x=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(k===null||k===I6||k===C6)x=J.DEPTH_COMPONENT24;else if(k===P9)x=J.DEPTH_COMPONENT32F;else if(k===JJ)x=J.DEPTH_COMPONENT16;return x}function S(A,k){if(D(A)===!0||A.isFramebufferTexture&&A.minFilter!==z6&&A.minFilter!==p9)return Math.log2(Math.max(k.width,k.height))+1;else if(A.mipmaps!==void 0&&A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return k.mipmaps.length;else return 1}function _(A){let k=A.target;if(k.removeEventListener("dispose",_),g(k),k.isVideoTexture)N.delete(k)}function P(A){let k=A.target;k.removeEventListener("dispose",P),L(k)}function g(A){let k=$.get(A);if(k.__webglInit===void 0)return;let x=A.source,r=q.get(x);if(r){let J0=r[k.__cacheKey];if(J0.usedTimes--,J0.usedTimes===0)V(A);if(Object.keys(r).length===0)q.delete(x)}$.remove(A)}function V(A){let k=$.get(A);J.deleteTexture(k.__webglTexture);let x=A.source,r=q.get(x);delete r[k.__cacheKey],H.memory.textures--}function L(A){let k=$.get(A);if(A.depthTexture)A.depthTexture.dispose(),$.remove(A.depthTexture);if(A.isWebGLCubeRenderTarget)for(let r=0;r<6;r++){if(Array.isArray(k.__webglFramebuffer[r]))for(let J0=0;J0<k.__webglFramebuffer[r].length;J0++)J.deleteFramebuffer(k.__webglFramebuffer[r][J0]);else J.deleteFramebuffer(k.__webglFramebuffer[r]);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer[r])}else{if(Array.isArray(k.__webglFramebuffer))for(let r=0;r<k.__webglFramebuffer.length;r++)J.deleteFramebuffer(k.__webglFramebuffer[r]);else J.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer);if(k.__webglMultisampledFramebuffer)J.deleteFramebuffer(k.__webglMultisampledFramebuffer);if(k.__webglColorRenderbuffer){for(let r=0;r<k.__webglColorRenderbuffer.length;r++)if(k.__webglColorRenderbuffer[r])J.deleteRenderbuffer(k.__webglColorRenderbuffer[r])}if(k.__webglDepthRenderbuffer)J.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let x=A.textures;for(let r=0,J0=x.length;r<J0;r++){let n=$.get(x[r]);if(n.__webglTexture)J.deleteTexture(n.__webglTexture),H.memory.textures--;$.remove(x[r])}$.remove(A)}let T=0;function y(){T=0}function h(){let A=T;if(A>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+W.maxTextures);return T+=1,A}function p(A){let k=[];return k.push(A.wrapS),k.push(A.wrapT),k.push(A.wrapR||0),k.push(A.magFilter),k.push(A.minFilter),k.push(A.anisotropy),k.push(A.internalFormat),k.push(A.format),k.push(A.type),k.push(A.generateMipmaps),k.push(A.premultiplyAlpha),k.push(A.flipY),k.push(A.unpackAlignment),k.push(A.colorSpace),k.join()}function u(A,k){let x=$.get(A);if(A.isVideoTexture)v0(A);if(A.isRenderTargetTexture===!1&&A.version>0&&x.__version!==A.version){let r=A.image;if(r===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(r.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K0(x,A,k);return}}Z.bindTexture(J.TEXTURE_2D,x.__webglTexture,J.TEXTURE0+k)}function l(A,k){let x=$.get(A);if(A.version>0&&x.__version!==A.version){K0(x,A,k);return}Z.bindTexture(J.TEXTURE_2D_ARRAY,x.__webglTexture,J.TEXTURE0+k)}function a(A,k){let x=$.get(A);if(A.version>0&&x.__version!==A.version){K0(x,A,k);return}Z.bindTexture(J.TEXTURE_3D,x.__webglTexture,J.TEXTURE0+k)}function j(A,k){let x=$.get(A);if(A.version>0&&x.__version!==A.version){V0(x,A,k);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,x.__webglTexture,J.TEXTURE0+k)}let e={[t6]:J.REPEAT,[a$]:J.CLAMP_TO_EDGE,[r$]:J.MIRRORED_REPEAT},Q0={[z6]:J.NEAREST,[t$]:J.NEAREST_MIPMAP_NEAREST,[e6]:J.NEAREST_MIPMAP_LINEAR,[p9]:J.LINEAR,[J7]:J.LINEAR_MIPMAP_NEAREST,[B6]:J.LINEAR_MIPMAP_LINEAR},k0={[qW]:J.NEVER,[MW]:J.ALWAYS,[EW]:J.LESS,[iQ]:J.LEQUAL,[DW]:J.EQUAL,[RW]:J.GEQUAL,[OW]:J.GREATER,[FW]:J.NOTEQUAL};function _0(A,k){if(k.type===P9&&Q.has("OES_texture_float_linear")===!1&&(k.magFilter===p9||k.magFilter===J7||k.magFilter===e6||k.magFilter===B6||k.minFilter===p9||k.minFilter===J7||k.minFilter===e6||k.minFilter===B6))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(A,J.TEXTURE_WRAP_S,e[k.wrapS]),J.texParameteri(A,J.TEXTURE_WRAP_T,e[k.wrapT]),A===J.TEXTURE_3D||A===J.TEXTURE_2D_ARRAY)J.texParameteri(A,J.TEXTURE_WRAP_R,e[k.wrapR]);if(J.texParameteri(A,J.TEXTURE_MAG_FILTER,Q0[k.magFilter]),J.texParameteri(A,J.TEXTURE_MIN_FILTER,Q0[k.minFilter]),k.compareFunction)J.texParameteri(A,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(A,J.TEXTURE_COMPARE_FUNC,k0[k.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===z6)return;if(k.minFilter!==e6&&k.minFilter!==B6)return;if(k.type===P9&&Q.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||$.get(k).__currentAnisotropy){let x=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(A,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,W.getMaxAnisotropy())),$.get(k).__currentAnisotropy=k.anisotropy}}}function c(A,k){let x=!1;if(A.__webglInit===void 0)A.__webglInit=!0,k.addEventListener("dispose",_);let r=k.source,J0=q.get(r);if(J0===void 0)J0={},q.set(r,J0);let n=p(k);if(n!==A.__cacheKey){if(J0[n]===void 0)J0[n]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,x=!0;J0[n].usedTimes++;let j0=J0[A.__cacheKey];if(j0!==void 0){if(J0[A.__cacheKey].usedTimes--,j0.usedTimes===0)V(k)}A.__cacheKey=n,A.__webglTexture=J0[n].texture}return x}function K0(A,k,x){let r=J.TEXTURE_2D;if(k.isDataArrayTexture||k.isCompressedArrayTexture)r=J.TEXTURE_2D_ARRAY;if(k.isData3DTexture)r=J.TEXTURE_3D;let J0=c(A,k),n=k.source;Z.bindTexture(r,A.__webglTexture,J.TEXTURE0+x);let j0=$.get(n);if(n.version!==j0.__version||J0===!0){Z.activeTexture(J.TEXTURE0+x);let E0=a0.getPrimaries(a0.workingColorSpace),z0=k.colorSpace===m9?null:a0.getPrimaries(k.colorSpace),g0=k.colorSpace===m9||E0===z0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,g0);let N0=R(k.image,!1,W.maxTextureSize);N0=q0(k,N0);let B0=K.convert(k.format,k.colorSpace),n0=K.convert(k.type),h0=M(k.internalFormat,B0,n0,k.colorSpace,k.isVideoTexture);_0(r,k);let A0,d0=k.mipmaps,s0=k.isVideoTexture!==!0,G8=j0.__version===void 0||J0===!0,f=n.dataReady,X0=S(k,N0);if(k.isDepthTexture){if(h0=I(k.format===ZJ,k.type),G8)if(s0)Z.texStorage2D(J.TEXTURE_2D,1,h0,N0.width,N0.height);else Z.texImage2D(J.TEXTURE_2D,0,h0,N0.width,N0.height,0,B0,n0,null)}else if(k.isDataTexture)if(d0.length>0){if(s0&&G8)Z.texStorage2D(J.TEXTURE_2D,X0,h0,d0[0].width,d0[0].height);for(let o=0,t=d0.length;o<t;o++)if(A0=d0[o],s0){if(f)Z.texSubImage2D(J.TEXTURE_2D,o,0,0,A0.width,A0.height,B0,n0,A0.data)}else Z.texImage2D(J.TEXTURE_2D,o,h0,A0.width,A0.height,0,B0,n0,A0.data);k.generateMipmaps=!1}else if(s0){if(G8)Z.texStorage2D(J.TEXTURE_2D,X0,h0,N0.width,N0.height);if(f)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,N0.width,N0.height,B0,n0,N0.data)}else Z.texImage2D(J.TEXTURE_2D,0,h0,N0.width,N0.height,0,B0,n0,N0.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){if(s0&&G8)Z.texStorage3D(J.TEXTURE_2D_ARRAY,X0,h0,d0[0].width,d0[0].height,N0.depth);for(let o=0,t=d0.length;o<t;o++)if(A0=d0[o],k.format!==$9)if(B0!==null)if(s0){if(f)if(k.layerUpdates.size>0){let M0=IZ(A0.width,A0.height,k.format,k.type);for(let F0 of k.layerUpdates){let l0=A0.data.subarray(F0*M0/A0.data.BYTES_PER_ELEMENT,(F0+1)*M0/A0.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,o,0,0,F0,A0.width,A0.height,1,B0,l0)}k.clearLayerUpdates()}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,o,0,0,0,A0.width,A0.height,N0.depth,B0,A0.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,o,h0,A0.width,A0.height,N0.depth,0,A0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(f)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,o,0,0,0,A0.width,A0.height,N0.depth,B0,n0,A0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,o,h0,A0.width,A0.height,N0.depth,0,B0,n0,A0.data)}else{if(s0&&G8)Z.texStorage2D(J.TEXTURE_2D,X0,h0,d0[0].width,d0[0].height);for(let o=0,t=d0.length;o<t;o++)if(A0=d0[o],k.format!==$9)if(B0!==null)if(s0){if(f)Z.compressedTexSubImage2D(J.TEXTURE_2D,o,0,0,A0.width,A0.height,B0,A0.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,o,h0,A0.width,A0.height,0,A0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(f)Z.texSubImage2D(J.TEXTURE_2D,o,0,0,A0.width,A0.height,B0,n0,A0.data)}else Z.texImage2D(J.TEXTURE_2D,o,h0,A0.width,A0.height,0,B0,n0,A0.data)}else if(k.isDataArrayTexture)if(s0){if(G8)Z.texStorage3D(J.TEXTURE_2D_ARRAY,X0,h0,N0.width,N0.height,N0.depth);if(f)if(k.layerUpdates.size>0){let o=IZ(N0.width,N0.height,k.format,k.type);for(let t of k.layerUpdates){let M0=N0.data.subarray(t*o/N0.data.BYTES_PER_ELEMENT,(t+1)*o/N0.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,t,N0.width,N0.height,1,B0,n0,M0)}k.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,N0.width,N0.height,N0.depth,B0,n0,N0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,h0,N0.width,N0.height,N0.depth,0,B0,n0,N0.data);else if(k.isData3DTexture)if(s0){if(G8)Z.texStorage3D(J.TEXTURE_3D,X0,h0,N0.width,N0.height,N0.depth);if(f)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,N0.width,N0.height,N0.depth,B0,n0,N0.data)}else Z.texImage3D(J.TEXTURE_3D,0,h0,N0.width,N0.height,N0.depth,0,B0,n0,N0.data);else if(k.isFramebufferTexture){if(G8)if(s0)Z.texStorage2D(J.TEXTURE_2D,X0,h0,N0.width,N0.height);else{let{width:o,height:t}=N0;for(let M0=0;M0<X0;M0++)Z.texImage2D(J.TEXTURE_2D,M0,h0,o,t,0,B0,n0,null),o>>=1,t>>=1}}else if(d0.length>0){if(s0&&G8){let o=C0(d0[0]);Z.texStorage2D(J.TEXTURE_2D,X0,h0,o.width,o.height)}for(let o=0,t=d0.length;o<t;o++)if(A0=d0[o],s0){if(f)Z.texSubImage2D(J.TEXTURE_2D,o,0,0,B0,n0,A0)}else Z.texImage2D(J.TEXTURE_2D,o,h0,B0,n0,A0);k.generateMipmaps=!1}else if(s0){if(G8){let o=C0(N0);Z.texStorage2D(J.TEXTURE_2D,X0,h0,o.width,o.height)}if(f)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,B0,n0,N0)}else Z.texImage2D(J.TEXTURE_2D,0,h0,B0,n0,N0);if(D(k))O(r);if(j0.__version=n.version,k.onUpdate)k.onUpdate(k)}A.__version=k.version}function V0(A,k,x){if(k.image.length!==6)return;let r=c(A,k),J0=k.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,A.__webglTexture,J.TEXTURE0+x);let n=$.get(J0);if(J0.version!==n.__version||r===!0){Z.activeTexture(J.TEXTURE0+x);let j0=a0.getPrimaries(a0.workingColorSpace),E0=k.colorSpace===m9?null:a0.getPrimaries(k.colorSpace),z0=k.colorSpace===m9||j0===E0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,z0);let g0=k.isCompressedTexture||k.image[0].isCompressedTexture,N0=k.image[0]&&k.image[0].isDataTexture,B0=[];for(let t=0;t<6;t++){if(!g0&&!N0)B0[t]=R(k.image[t],!0,W.maxCubemapSize);else B0[t]=N0?k.image[t].image:k.image[t];B0[t]=q0(k,B0[t])}let n0=B0[0],h0=K.convert(k.format,k.colorSpace),A0=K.convert(k.type),d0=M(k.internalFormat,h0,A0,k.colorSpace),s0=k.isVideoTexture!==!0,G8=n.__version===void 0||r===!0,f=J0.dataReady,X0=S(k,n0);_0(J.TEXTURE_CUBE_MAP,k);let o;if(g0){if(s0&&G8)Z.texStorage2D(J.TEXTURE_CUBE_MAP,X0,d0,n0.width,n0.height);for(let t=0;t<6;t++){o=B0[t].mipmaps;for(let M0=0;M0<o.length;M0++){let F0=o[M0];if(k.format!==$9)if(h0!==null)if(s0){if(f)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,M0,0,0,F0.width,F0.height,h0,F0.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,M0,d0,F0.width,F0.height,0,F0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(s0){if(f)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,M0,0,0,F0.width,F0.height,h0,A0,F0.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,M0,d0,F0.width,F0.height,0,h0,A0,F0.data)}}}else{if(o=k.mipmaps,s0&&G8){if(o.length>0)X0++;let t=C0(B0[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,X0,d0,t.width,t.height)}for(let t=0;t<6;t++)if(N0){if(s0){if(f)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,B0[t].width,B0[t].height,h0,A0,B0[t].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,d0,B0[t].width,B0[t].height,0,h0,A0,B0[t].data);for(let M0=0;M0<o.length;M0++){let l0=o[M0].image[t].image;if(s0){if(f)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,M0+1,0,0,l0.width,l0.height,h0,A0,l0.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,M0+1,d0,l0.width,l0.height,0,h0,A0,l0.data)}}else{if(s0){if(f)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h0,A0,B0[t])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,d0,h0,A0,B0[t]);for(let M0=0;M0<o.length;M0++){let F0=o[M0];if(s0){if(f)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,M0+1,0,0,h0,A0,F0.image[t])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+t,M0+1,d0,h0,A0,F0.image[t])}}}if(D(k))O(J.TEXTURE_CUBE_MAP);if(n.__version=J0.version,k.onUpdate)k.onUpdate(k)}A.__version=k.version}function D0(A,k,x,r,J0,n){let j0=K.convert(x.format,x.colorSpace),E0=K.convert(x.type),z0=M(x.internalFormat,j0,E0,x.colorSpace),g0=$.get(k),N0=$.get(x);if(N0.__renderTarget=k,!g0.__hasExternalTextures){let B0=Math.max(1,k.width>>n),n0=Math.max(1,k.height>>n);if(J0===J.TEXTURE_3D||J0===J.TEXTURE_2D_ARRAY)Z.texImage3D(J0,n,z0,B0,n0,k.depth,0,j0,E0,null);else Z.texImage2D(J0,n,z0,B0,n0,0,j0,E0,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,A),Z0(k))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,r,J0,N0.__webglTexture,0,w0(k));else if(J0===J.TEXTURE_2D||J0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&J0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,r,J0,N0.__webglTexture,n);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function $0(A,k,x){if(J.bindRenderbuffer(J.RENDERBUFFER,A),k.depthBuffer){let r=k.depthTexture,J0=r&&r.isDepthTexture?r.type:null,n=I(k.stencilBuffer,J0),j0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,E0=w0(k);if(Z0(k))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0,n,k.width,k.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0,n,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,n,k.width,k.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,j0,J.RENDERBUFFER,A)}else{let r=k.textures;for(let J0=0;J0<r.length;J0++){let n=r[J0],j0=K.convert(n.format,n.colorSpace),E0=K.convert(n.type),z0=M(n.internalFormat,j0,E0,n.colorSpace),g0=w0(k);if(x&&Z0(k)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,g0,z0,k.width,k.height);else if(Z0(k))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,g0,z0,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,z0,k.width,k.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function R0(A,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(Z.bindFramebuffer(J.FRAMEBUFFER,A),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let r=$.get(k.depthTexture);if(r.__renderTarget=k,!r.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0;u(k.depthTexture,0);let J0=r.__webglTexture,n=w0(k);if(k.depthTexture.format===Q7)if(Z0(k))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,J0,0,n);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,J0,0);else if(k.depthTexture.format===ZJ)if(Z0(k))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,J0,0,n);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,J0,0);else throw new Error("Unknown depthTexture format")}function b0(A){let k=$.get(A),x=A.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==A.depthTexture){let r=A.depthTexture;if(k.__depthDisposeCallback)k.__depthDisposeCallback();if(r){let J0=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,r.removeEventListener("dispose",J0)};r.addEventListener("dispose",J0),k.__depthDisposeCallback=J0}k.__boundDepthTexture=r}if(A.depthTexture&&!k.__autoAllocateDepthBuffer){if(x)throw new Error("target.depthTexture not supported in Cube render targets");R0(k.__webglFramebuffer,A)}else if(x){k.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(Z.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[r]),k.__webglDepthbuffer[r]===void 0)k.__webglDepthbuffer[r]=J.createRenderbuffer(),$0(k.__webglDepthbuffer[r],A,!1);else{let J0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,n=k.__webglDepthbuffer[r];J.bindRenderbuffer(J.RENDERBUFFER,n),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,n)}}else if(Z.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=J.createRenderbuffer(),$0(k.__webglDepthbuffer,A,!1);else{let r=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,J0=k.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,J0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,J0)}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function T0(A,k,x){let r=$.get(A);if(k!==void 0)D0(r.__webglFramebuffer,A,A.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(x!==void 0)b0(A)}function s(A){let k=A.texture,x=$.get(A),r=$.get(k);A.addEventListener("dispose",P);let J0=A.textures,n=A.isWebGLCubeRenderTarget===!0,j0=J0.length>1;if(!j0){if(r.__webglTexture===void 0)r.__webglTexture=J.createTexture();r.__version=k.version,H.memory.textures++}if(n){x.__webglFramebuffer=[];for(let E0=0;E0<6;E0++)if(k.mipmaps&&k.mipmaps.length>0){x.__webglFramebuffer[E0]=[];for(let z0=0;z0<k.mipmaps.length;z0++)x.__webglFramebuffer[E0][z0]=J.createFramebuffer()}else x.__webglFramebuffer[E0]=J.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){x.__webglFramebuffer=[];for(let E0=0;E0<k.mipmaps.length;E0++)x.__webglFramebuffer[E0]=J.createFramebuffer()}else x.__webglFramebuffer=J.createFramebuffer();if(j0)for(let E0=0,z0=J0.length;E0<z0;E0++){let g0=$.get(J0[E0]);if(g0.__webglTexture===void 0)g0.__webglTexture=J.createTexture(),H.memory.textures++}if(A.samples>0&&Z0(A)===!1){x.__webglMultisampledFramebuffer=J.createFramebuffer(),x.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,x.__webglMultisampledFramebuffer);for(let E0=0;E0<J0.length;E0++){let z0=J0[E0];x.__webglColorRenderbuffer[E0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,x.__webglColorRenderbuffer[E0]);let g0=K.convert(z0.format,z0.colorSpace),N0=K.convert(z0.type),B0=M(z0.internalFormat,g0,N0,z0.colorSpace,A.isXRRenderTarget===!0),n0=w0(A);J.renderbufferStorageMultisample(J.RENDERBUFFER,n0,B0,A.width,A.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.RENDERBUFFER,x.__webglColorRenderbuffer[E0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),A.depthBuffer)x.__webglDepthRenderbuffer=J.createRenderbuffer(),$0(x.__webglDepthRenderbuffer,A,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(n){Z.bindTexture(J.TEXTURE_CUBE_MAP,r.__webglTexture),_0(J.TEXTURE_CUBE_MAP,k);for(let E0=0;E0<6;E0++)if(k.mipmaps&&k.mipmaps.length>0)for(let z0=0;z0<k.mipmaps.length;z0++)D0(x.__webglFramebuffer[E0][z0],A,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,z0);else D0(x.__webglFramebuffer[E0],A,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+E0,0);if(D(k))O(J.TEXTURE_CUBE_MAP);Z.unbindTexture()}else if(j0){for(let E0=0,z0=J0.length;E0<z0;E0++){let g0=J0[E0],N0=$.get(g0);if(Z.bindTexture(J.TEXTURE_2D,N0.__webglTexture),_0(J.TEXTURE_2D,g0),D0(x.__webglFramebuffer,A,g0,J.COLOR_ATTACHMENT0+E0,J.TEXTURE_2D,0),D(g0))O(J.TEXTURE_2D)}Z.unbindTexture()}else{let E0=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)E0=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(E0,r.__webglTexture),_0(E0,k),k.mipmaps&&k.mipmaps.length>0)for(let z0=0;z0<k.mipmaps.length;z0++)D0(x.__webglFramebuffer[z0],A,k,J.COLOR_ATTACHMENT0,E0,z0);else D0(x.__webglFramebuffer,A,k,J.COLOR_ATTACHMENT0,E0,0);if(D(k))O(E0);Z.unbindTexture()}if(A.depthBuffer)b0(A)}function W0(A){let k=A.textures;for(let x=0,r=k.length;x<r;x++){let J0=k[x];if(D(J0)){let n=B(A),j0=$.get(J0).__webglTexture;Z.bindTexture(n,j0),O(n),Z.unbindTexture()}}}let C=[],L0=[];function U0(A){if(A.samples>0){if(Z0(A)===!1){let{textures:k,width:x,height:r}=A,J0=J.COLOR_BUFFER_BIT,n=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,j0=$.get(A),E0=k.length>1;if(E0)for(let z0=0;z0<k.length;z0++)Z.bindFramebuffer(J.FRAMEBUFFER,j0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+z0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,j0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+z0,J.TEXTURE_2D,null,0);Z.bindFramebuffer(J.READ_FRAMEBUFFER,j0.__webglMultisampledFramebuffer),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,j0.__webglFramebuffer);for(let z0=0;z0<k.length;z0++){if(A.resolveDepthBuffer){if(A.depthBuffer)J0|=J.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)J0|=J.STENCIL_BUFFER_BIT}if(E0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,j0.__webglColorRenderbuffer[z0]);let g0=$.get(k[z0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,g0,0)}if(J.blitFramebuffer(0,0,x,r,0,0,x,r,J0,J.NEAREST),X===!0){if(C.length=0,L0.length=0,C.push(J.COLOR_ATTACHMENT0+z0),A.depthBuffer&&A.resolveDepthBuffer===!1)C.push(n),L0.push(n),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,L0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,C)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),E0)for(let z0=0;z0<k.length;z0++){Z.bindFramebuffer(J.FRAMEBUFFER,j0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+z0,J.RENDERBUFFER,j0.__webglColorRenderbuffer[z0]);let g0=$.get(k[z0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,j0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+z0,J.TEXTURE_2D,g0,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,j0.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&X){let k=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[k])}}}function w0(A){return Math.min(W.maxSamples,A.samples)}function Z0(A){let k=$.get(A);return A.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function v0(A){let k=H.render.frame;if(N.get(A)!==k)N.set(A,k),A.update()}function q0(A,k){let{colorSpace:x,format:r,type:J0}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return k;if(x!==$J&&x!==m9)if(a0.getTransfer(x)===Y8){if(r!==$9||J0!==A9)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",x);return k}function C0(A){if(typeof HTMLImageElement!=="undefined"&&A instanceof HTMLImageElement)U.width=A.naturalWidth||A.width,U.height=A.naturalHeight||A.height;else if(typeof VideoFrame!=="undefined"&&A instanceof VideoFrame)U.width=A.displayWidth,U.height=A.displayHeight;else U.width=A.width,U.height=A.height;return U}this.allocateTextureUnit=h,this.resetTextureUnits=y,this.setTexture2D=u,this.setTexture2DArray=l,this.setTexture3D=a,this.setTextureCube=j,this.rebindTextures=T0,this.setupRenderTarget=s,this.updateRenderTargetMipmap=W0,this.updateMultisampleRenderTarget=U0,this.setupDepthRenderbuffer=b0,this.setupFrameBufferTexture=D0,this.useMultisampledRTT=Z0}function MN(J,Q){function Z($,W=m9){let K,H=a0.getTransfer(W);if($===A9)return J.UNSIGNED_BYTE;if($===FQ)return J.UNSIGNED_SHORT_4_4_4_4;if($===RQ)return J.UNSIGNED_SHORT_5_5_5_1;if($===QW)return J.UNSIGNED_INT_5_9_9_9_REV;if($===e$)return J.BYTE;if($===JW)return J.SHORT;if($===JJ)return J.UNSIGNED_SHORT;if($===OQ)return J.INT;if($===I6)return J.UNSIGNED_INT;if($===P9)return J.FLOAT;if($===QJ)return J.HALF_FLOAT;if($===ZW)return J.ALPHA;if($===$W)return J.RGB;if($===$9)return J.RGBA;if($===WW)return J.LUMINANCE;if($===KW)return J.LUMINANCE_ALPHA;if($===Q7)return J.DEPTH_COMPONENT;if($===ZJ)return J.DEPTH_STENCIL;if($===HW)return J.RED;if($===MQ)return J.RED_INTEGER;if($===YW)return J.RG;if($===kQ)return J.RG_INTEGER;if($===VQ)return J.RGBA_INTEGER;if($===Z7||$===$7||$===W7||$===K7)if(H===Y8)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if($===Z7)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===$7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===W7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===K7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if($===Z7)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===$7)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===W7)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===K7)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===LQ||$===zQ||$===BQ||$===IQ)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if($===LQ)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===zQ)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===BQ)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===IQ)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===CQ||$===_Q||$===wQ)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if($===CQ||$===_Q)return H===Y8?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if($===wQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===AQ||$===PQ||$===TQ||$===SQ||$===jQ||$===yQ||$===fQ||$===vQ||$===bQ||$===hQ||$===xQ||$===gQ||$===pQ||$===mQ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if($===AQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===PQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===TQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===SQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===jQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===yQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===fQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===vQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===bQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===hQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===xQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===gQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===pQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===mQ)return H===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===H7||$===dQ||$===lQ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if($===H7)return H===Y8?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===dQ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===lQ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===UW||$===uQ||$===cQ||$===sQ)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if($===H7)return K.COMPRESSED_RED_RGTC1_EXT;if($===uQ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===cQ)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===sQ)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===C6)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:Z}}var kN={type:"move"};class S7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new K8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new K8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new K8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let $=null,W=null,K=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let F of J.hand.values()){let R=Q.getJointPose(F,Z),D=this._getHandJoint(X,F);if(R!==null)D.matrix.fromArray(R.transform.matrix),D.matrix.decompose(D.position,D.rotation,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=R.radius;D.visible=R!==null}let U=X.joints["index-finger-tip"],N=X.joints["thumb-tip"],G=U.position.distanceTo(N.position),q=0.02,E=0.005;if(X.inputState.pinching&&G>q+E)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&G<=q-E)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(W=Q.getPose(J.gripSpace,Z),W!==null){if(Y.matrix.fromArray(W.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,W.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(W.linearVelocity);else Y.hasLinearVelocity=!1;if(W.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(W.angularVelocity);else Y.hasAngularVelocity=!1}}if(H!==null){if($=Q.getPose(J.targetRaySpace,Z),$===null&&W!==null)$=W;if($!==null){if(H.matrix.fromArray($.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,$.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy($.linearVelocity);else H.hasLinearVelocity=!1;if($.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy($.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(kN)}}}if(H!==null)H.visible=$!==null;if(Y!==null)Y.visible=W!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new K8;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}var VN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LN=`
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

}`;class EK{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,Z){if(this.texture===null){let $=new A8,W=J.properties.get($);if(W.__webglTexture=Q.texture,Q.depthNear!==Z.depthNear||Q.depthFar!==Z.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new W9({vertexShader:VN,fragmentShader:LN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new i(new p8(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class DK extends F9{constructor(J,Q){super();let Z=this,$=null,W=1,K=null,H="local-floor",Y=1,X=null,U=null,N=null,G=null,q=null,E=null,F=new EK,R=Q.getContextAttributes(),D=null,O=null,B=[],M=[],I=new Y0,S=null,_=new I8;_.viewport=new W8;let P=new I8;P.viewport=new W8;let g=[_,P],V=new LZ,L=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(c){let K0=B[c];if(K0===void 0)K0=new S7,B[c]=K0;return K0.getTargetRaySpace()},this.getControllerGrip=function(c){let K0=B[c];if(K0===void 0)K0=new S7,B[c]=K0;return K0.getGripSpace()},this.getHand=function(c){let K0=B[c];if(K0===void 0)K0=new S7,B[c]=K0;return K0.getHandSpace()};function y(c){let K0=M.indexOf(c.inputSource);if(K0===-1)return;let V0=B[K0];if(V0!==void 0)V0.update(c.inputSource,c.frame,X||K),V0.dispatchEvent({type:c.type,data:c.inputSource})}function h(){$.removeEventListener("select",y),$.removeEventListener("selectstart",y),$.removeEventListener("selectend",y),$.removeEventListener("squeeze",y),$.removeEventListener("squeezestart",y),$.removeEventListener("squeezeend",y),$.removeEventListener("end",h),$.removeEventListener("inputsourceschange",p);for(let c=0;c<B.length;c++){let K0=M[c];if(K0===null)continue;M[c]=null,B[c].disconnect(K0)}L=null,T=null,F.reset(),J.setRenderTarget(D),q=null,G=null,N=null,$=null,O=null,_0.stop(),Z.isPresenting=!1,J.setPixelRatio(S),J.setSize(I.width,I.height,!1),Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(c){if(W=c,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(c){if(H=c,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(c){X=c},this.getBaseLayer=function(){return G!==null?G:q},this.getBinding=function(){return N},this.getFrame=function(){return E},this.getSession=function(){return $},this.setSession=async function(c){if($=c,$!==null){if(D=J.getRenderTarget(),$.addEventListener("select",y),$.addEventListener("selectstart",y),$.addEventListener("selectend",y),$.addEventListener("squeeze",y),$.addEventListener("squeezestart",y),$.addEventListener("squeezeend",y),$.addEventListener("end",h),$.addEventListener("inputsourceschange",p),R.xrCompatible!==!0)await Q.makeXRCompatible();if(S=J.getPixelRatio(),J.getSize(I),!($.enabledFeatures!==void 0&&$.enabledFeatures.includes("layers"))){let V0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:W};q=new XRWebGLLayer($,Q,V0),$.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),O=new R9(q.framebufferWidth,q.framebufferHeight,{format:$9,type:A9,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let V0=null,D0=null,$0=null;if(R.depth)$0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,V0=R.stencil?ZJ:Q7,D0=R.stencil?C6:I6;let R0={colorFormat:Q.RGBA8,depthFormat:$0,scaleFactor:W};N=new XRWebGLBinding($,Q),G=N.createProjectionLayer(R0),$.updateRenderState({layers:[G]}),J.setPixelRatio(1),J.setSize(G.textureWidth,G.textureHeight,!1),O=new R9(G.textureWidth,G.textureHeight,{format:$9,type:A9,depthTexture:new O7(G.textureWidth,G.textureHeight,D0,void 0,void 0,void 0,void 0,void 0,void 0,V0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(Y),X=null,K=await $.requestReferenceSpace(H),_0.setContext($),_0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return F.getDepthTexture()};function p(c){for(let K0=0;K0<c.removed.length;K0++){let V0=c.removed[K0],D0=M.indexOf(V0);if(D0>=0)M[D0]=null,B[D0].disconnect(V0)}for(let K0=0;K0<c.added.length;K0++){let V0=c.added[K0],D0=M.indexOf(V0);if(D0===-1){for(let R0=0;R0<B.length;R0++)if(R0>=M.length){M.push(V0),D0=R0;break}else if(M[R0]===null){M[R0]=V0,D0=R0;break}if(D0===-1)break}let $0=B[D0];if($0)$0.connect(V0)}}let u=new w,l=new w;function a(c,K0,V0){u.setFromMatrixPosition(K0.matrixWorld),l.setFromMatrixPosition(V0.matrixWorld);let D0=u.distanceTo(l),$0=K0.projectionMatrix.elements,R0=V0.projectionMatrix.elements,b0=$0[14]/($0[10]-1),T0=$0[14]/($0[10]+1),s=($0[9]+1)/$0[5],W0=($0[9]-1)/$0[5],C=($0[8]-1)/$0[0],L0=(R0[8]+1)/R0[0],U0=b0*C,w0=b0*L0,Z0=D0/(-C+L0),v0=Z0*-C;if(K0.matrixWorld.decompose(c.position,c.quaternion,c.scale),c.translateX(v0),c.translateZ(Z0),c.matrixWorld.compose(c.position,c.quaternion,c.scale),c.matrixWorldInverse.copy(c.matrixWorld).invert(),$0[10]===-1)c.projectionMatrix.copy(K0.projectionMatrix),c.projectionMatrixInverse.copy(K0.projectionMatrixInverse);else{let q0=b0+Z0,C0=T0+Z0,A=U0-v0,k=w0+(D0-v0),x=s*T0/C0*q0,r=W0*T0/C0*q0;c.projectionMatrix.makePerspective(A,k,x,r,q0,C0),c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}}function j(c,K0){if(K0===null)c.matrixWorld.copy(c.matrix);else c.matrixWorld.multiplyMatrices(K0.matrixWorld,c.matrix);c.matrixWorldInverse.copy(c.matrixWorld).invert()}this.updateCamera=function(c){if($===null)return;let{near:K0,far:V0}=c;if(F.texture!==null){if(F.depthNear>0)K0=F.depthNear;if(F.depthFar>0)V0=F.depthFar}if(V.near=P.near=_.near=K0,V.far=P.far=_.far=V0,L!==V.near||T!==V.far)$.updateRenderState({depthNear:V.near,depthFar:V.far}),L=V.near,T=V.far;_.layers.mask=c.layers.mask|2,P.layers.mask=c.layers.mask|4,V.layers.mask=_.layers.mask|P.layers.mask;let D0=c.parent,$0=V.cameras;j(V,D0);for(let R0=0;R0<$0.length;R0++)j($0[R0],D0);if($0.length===2)a(V,_,P);else V.projectionMatrix.copy(_.projectionMatrix);e(c,V,D0)};function e(c,K0,V0){if(V0===null)c.matrix.copy(K0.matrixWorld);else c.matrix.copy(V0.matrixWorld),c.matrix.invert(),c.matrix.multiply(K0.matrixWorld);if(c.matrix.decompose(c.position,c.quaternion,c.scale),c.updateMatrixWorld(!0),c.projectionMatrix.copy(K0.projectionMatrix),c.projectionMatrixInverse.copy(K0.projectionMatrixInverse),c.isPerspectiveCamera)c.fov=h9*2*Math.atan(1/c.projectionMatrix.elements[5]),c.zoom=1}this.getCamera=function(){return V},this.getFoveation=function(){if(G===null&&q===null)return;return Y},this.setFoveation=function(c){if(Y=c,G!==null)G.fixedFoveation=c;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=c},this.hasDepthSensing=function(){return F.texture!==null},this.getDepthSensingMesh=function(){return F.getMesh(V)};let Q0=null;function k0(c,K0){if(U=K0.getViewerPose(X||K),E=K0,U!==null){let V0=U.views;if(q!==null)J.setRenderTargetFramebuffer(O,q.framebuffer),J.setRenderTarget(O);let D0=!1;if(V0.length!==V.cameras.length)V.cameras.length=0,D0=!0;for(let R0=0;R0<V0.length;R0++){let b0=V0[R0],T0=null;if(q!==null)T0=q.getViewport(b0);else{let W0=N.getViewSubImage(G,b0);if(T0=W0.viewport,R0===0)J.setRenderTargetTextures(O,W0.colorTexture,G.ignoreDepthValues?void 0:W0.depthStencilTexture),J.setRenderTarget(O)}let s=g[R0];if(s===void 0)s=new I8,s.layers.enable(R0),s.viewport=new W8,g[R0]=s;if(s.matrix.fromArray(b0.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(b0.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(T0.x,T0.y,T0.width,T0.height),R0===0)V.matrix.copy(s.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);if(D0===!0)V.cameras.push(s)}let $0=$.enabledFeatures;if($0&&$0.includes("depth-sensing")){let R0=N.getDepthInformation(V0[0]);if(R0&&R0.isValid&&R0.texture)F.init(J,R0,$.renderState)}}for(let V0=0;V0<B.length;V0++){let D0=M[V0],$0=B[V0];if(D0!==null&&$0!==void 0)$0.update(D0,K0,X||K)}if(Q0)Q0(c,K0);if(K0.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:K0});E=null}let _0=new $K;_0.setAnimationLoop(k0),this.setAnimationLoop=function(c){Q0=c},this.dispose=function(){}}}var J6=new t8,zN=new U8;function BN(J,Q){function Z(D,O){if(D.matrixAutoUpdate===!0)D.updateMatrix();O.value.copy(D.matrix)}function $(D,O){if(O.color.getRGB(D.fogColor.value,ZZ(J)),O.isFog)D.fogNear.value=O.near,D.fogFar.value=O.far;else if(O.isFogExp2)D.fogDensity.value=O.density}function W(D,O,B,M,I){if(O.isMeshBasicMaterial)K(D,O);else if(O.isMeshLambertMaterial)K(D,O);else if(O.isMeshToonMaterial)K(D,O),G(D,O);else if(O.isMeshPhongMaterial)K(D,O),N(D,O);else if(O.isMeshStandardMaterial){if(K(D,O),q(D,O),O.isMeshPhysicalMaterial)E(D,O,I)}else if(O.isMeshMatcapMaterial)K(D,O),F(D,O);else if(O.isMeshDepthMaterial)K(D,O);else if(O.isMeshDistanceMaterial)K(D,O),R(D,O);else if(O.isMeshNormalMaterial)K(D,O);else if(O.isLineBasicMaterial){if(H(D,O),O.isLineDashedMaterial)Y(D,O)}else if(O.isPointsMaterial)X(D,O,B,M);else if(O.isSpriteMaterial)U(D,O);else if(O.isShadowMaterial)D.color.value.copy(O.color),D.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function K(D,O){if(D.opacity.value=O.opacity,O.color)D.diffuse.value.copy(O.color);if(O.emissive)D.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)D.map.value=O.map,Z(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,Z(O.alphaMap,D.alphaMapTransform);if(O.bumpMap){if(D.bumpMap.value=O.bumpMap,Z(O.bumpMap,D.bumpMapTransform),D.bumpScale.value=O.bumpScale,O.side===j8)D.bumpScale.value*=-1}if(O.normalMap){if(D.normalMap.value=O.normalMap,Z(O.normalMap,D.normalMapTransform),D.normalScale.value.copy(O.normalScale),O.side===j8)D.normalScale.value.negate()}if(O.displacementMap)D.displacementMap.value=O.displacementMap,Z(O.displacementMap,D.displacementMapTransform),D.displacementScale.value=O.displacementScale,D.displacementBias.value=O.displacementBias;if(O.emissiveMap)D.emissiveMap.value=O.emissiveMap,Z(O.emissiveMap,D.emissiveMapTransform);if(O.specularMap)D.specularMap.value=O.specularMap,Z(O.specularMap,D.specularMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest;let B=Q.get(O),M=B.envMap,I=B.envMapRotation;if(M){if(D.envMap.value=M,J6.copy(I),J6.x*=-1,J6.y*=-1,J6.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1)J6.y*=-1,J6.z*=-1;D.envMapRotation.value.setFromMatrix4(zN.makeRotationFromEuler(J6)),D.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,D.reflectivity.value=O.reflectivity,D.ior.value=O.ior,D.refractionRatio.value=O.refractionRatio}if(O.lightMap)D.lightMap.value=O.lightMap,D.lightMapIntensity.value=O.lightMapIntensity,Z(O.lightMap,D.lightMapTransform);if(O.aoMap)D.aoMap.value=O.aoMap,D.aoMapIntensity.value=O.aoMapIntensity,Z(O.aoMap,D.aoMapTransform)}function H(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,O.map)D.map.value=O.map,Z(O.map,D.mapTransform)}function Y(D,O){D.dashSize.value=O.dashSize,D.totalSize.value=O.dashSize+O.gapSize,D.scale.value=O.scale}function X(D,O,B,M){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.size.value=O.size*B,D.scale.value=M*0.5,O.map)D.map.value=O.map,Z(O.map,D.uvTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,Z(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function U(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.rotation.value=O.rotation,O.map)D.map.value=O.map,Z(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,Z(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function N(D,O){D.specular.value.copy(O.specular),D.shininess.value=Math.max(O.shininess,0.0001)}function G(D,O){if(O.gradientMap)D.gradientMap.value=O.gradientMap}function q(D,O){if(D.metalness.value=O.metalness,O.metalnessMap)D.metalnessMap.value=O.metalnessMap,Z(O.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=O.roughness,O.roughnessMap)D.roughnessMap.value=O.roughnessMap,Z(O.roughnessMap,D.roughnessMapTransform);if(O.envMap)D.envMapIntensity.value=O.envMapIntensity}function E(D,O,B){if(D.ior.value=O.ior,O.sheen>0){if(D.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),D.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)D.sheenColorMap.value=O.sheenColorMap,Z(O.sheenColorMap,D.sheenColorMapTransform);if(O.sheenRoughnessMap)D.sheenRoughnessMap.value=O.sheenRoughnessMap,Z(O.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(D.clearcoat.value=O.clearcoat,D.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)D.clearcoatMap.value=O.clearcoatMap,Z(O.clearcoatMap,D.clearcoatMapTransform);if(O.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,Z(O.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(D.clearcoatNormalMap.value=O.clearcoatNormalMap,Z(O.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===j8)D.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)D.dispersion.value=O.dispersion;if(O.iridescence>0){if(D.iridescence.value=O.iridescence,D.iridescenceIOR.value=O.iridescenceIOR,D.iridescenceThicknessMinimum.value=O.iridescenceThicknessRange[0],D.iridescenceThicknessMaximum.value=O.iridescenceThicknessRange[1],O.iridescenceMap)D.iridescenceMap.value=O.iridescenceMap,Z(O.iridescenceMap,D.iridescenceMapTransform);if(O.iridescenceThicknessMap)D.iridescenceThicknessMap.value=O.iridescenceThicknessMap,Z(O.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(O.transmission>0){if(D.transmission.value=O.transmission,D.transmissionSamplerMap.value=B.texture,D.transmissionSamplerSize.value.set(B.width,B.height),O.transmissionMap)D.transmissionMap.value=O.transmissionMap,Z(O.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=O.thickness,O.thicknessMap)D.thicknessMap.value=O.thicknessMap,Z(O.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=O.attenuationDistance,D.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(D.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)D.anisotropyMap.value=O.anisotropyMap,Z(O.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=O.specularIntensity,D.specularColor.value.copy(O.specularColor),O.specularColorMap)D.specularColorMap.value=O.specularColorMap,Z(O.specularColorMap,D.specularColorMapTransform);if(O.specularIntensityMap)D.specularIntensityMap.value=O.specularIntensityMap,Z(O.specularIntensityMap,D.specularIntensityMapTransform)}function F(D,O){if(O.matcap)D.matcap.value=O.matcap}function R(D,O){let B=Q.get(O).light;D.referencePosition.value.setFromMatrixPosition(B.matrixWorld),D.nearDistance.value=B.shadow.camera.near,D.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:W}}function IN(J,Q,Z,$){let W={},K={},H=[],Y=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function X(B,M){let I=M.program;$.uniformBlockBinding(B,I)}function U(B,M){let I=W[B.id];if(I===void 0)F(B),I=N(B),W[B.id]=I,B.addEventListener("dispose",D);let S=M.program;$.updateUBOMapping(B,S);let _=Q.render.frame;if(K[B.id]!==_)q(B),K[B.id]=_}function N(B){let M=G();B.__bindingPointIndex=M;let I=J.createBuffer(),S=B.__size,_=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,I),J.bufferData(J.UNIFORM_BUFFER,S,_),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,M,I),I}function G(){for(let B=0;B<Y;B++)if(H.indexOf(B)===-1)return H.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function q(B){let M=W[B.id],I=B.uniforms,S=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,M);for(let _=0,P=I.length;_<P;_++){let g=Array.isArray(I[_])?I[_]:[I[_]];for(let V=0,L=g.length;V<L;V++){let T=g[V];if(E(T,_,V,S)===!0){let y=T.__offset,h=Array.isArray(T.value)?T.value:[T.value],p=0;for(let u=0;u<h.length;u++){let l=h[u],a=R(l);if(typeof l==="number"||typeof l==="boolean")T.__data[0]=l,J.bufferSubData(J.UNIFORM_BUFFER,y+p,T.__data);else if(l.isMatrix3)T.__data[0]=l.elements[0],T.__data[1]=l.elements[1],T.__data[2]=l.elements[2],T.__data[3]=0,T.__data[4]=l.elements[3],T.__data[5]=l.elements[4],T.__data[6]=l.elements[5],T.__data[7]=0,T.__data[8]=l.elements[6],T.__data[9]=l.elements[7],T.__data[10]=l.elements[8],T.__data[11]=0;else l.toArray(T.__data,p),p+=a.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,y,T.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(B,M,I,S){let _=B.value,P=M+"_"+I;if(S[P]===void 0){if(typeof _==="number"||typeof _==="boolean")S[P]=_;else S[P]=_.clone();return!0}else{let g=S[P];if(typeof _==="number"||typeof _==="boolean"){if(g!==_)return S[P]=_,!0}else if(g.equals(_)===!1)return g.copy(_),!0}return!1}function F(B){let M=B.uniforms,I=0,S=16;for(let P=0,g=M.length;P<g;P++){let V=Array.isArray(M[P])?M[P]:[M[P]];for(let L=0,T=V.length;L<T;L++){let y=V[L],h=Array.isArray(y.value)?y.value:[y.value];for(let p=0,u=h.length;p<u;p++){let l=h[p],a=R(l),j=I%S,e=j%a.boundary,Q0=j+e;if(I+=e,Q0!==0&&S-Q0<a.storage)I+=S-Q0;y.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=I,I+=a.storage}}}let _=I%S;if(_>0)I+=S-_;return B.__size=I,B.__cache={},this}function R(B){let M={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")M.boundary=4,M.storage=4;else if(B.isVector2)M.boundary=8,M.storage=8;else if(B.isVector3||B.isColor)M.boundary=16,M.storage=12;else if(B.isVector4)M.boundary=16,M.storage=16;else if(B.isMatrix3)M.boundary=48,M.storage=48;else if(B.isMatrix4)M.boundary=64,M.storage=64;else if(B.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B);return M}function D(B){let M=B.target;M.removeEventListener("dispose",D);let I=H.indexOf(M.__bindingPointIndex);H.splice(I,1),J.deleteBuffer(W[M.id]),delete W[M.id],delete K[M.id]}function O(){for(let B in W)J.deleteBuffer(W[B]);H=[],W={},K={}}return{bind:X,update:U,dispose:O}}class yZ{constructor(J={}){let{canvas:Q=VW(),context:Z=null,depth:$=!0,stencil:W=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:N=!1,reverseDepthBuffer:G=!1}=J;this.isWebGLRenderer=!0;let q;if(Z!==null){if(typeof WebGLRenderingContext!=="undefined"&&Z instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");q=Z.getContextAttributes().alpha}else q=K;let E=new Uint32Array(4),F=new Int32Array(4),R=null,D=null,O=[],B=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_6,this.toneMapping=O9,this.toneMappingExposure=1;let M=this,I=!1,S=0,_=0,P=null,g=-1,V=null,L=new W8,T=new W8,y=null,h=new i0(0),p=0,u=Q.width,l=Q.height,a=1,j=null,e=null,Q0=new W8(0,0,u,l),k0=new W8(0,0,u,l),_0=!1,c=new YJ,K0=!1,V0=!1;this.transmissionResolutionScale=1;let D0=new U8,$0=new U8,R0=new w,b0=new W8,T0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},s=!1;function W0(){return P===null?a:1}let C=Z;function L0(z,v){return Q.getContext(z,v)}try{let z={alpha:!0,depth:$,stencil:W,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${M$}`);if(Q.addEventListener("webglcontextlost",o,!1),Q.addEventListener("webglcontextrestored",t,!1),Q.addEventListener("webglcontextcreationerror",M0,!1),C===null){if(C=L0("webgl2",z),C===null)if(L0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let U0,w0,Z0,v0,q0,C0,A,k,x,r,J0,n,j0,E0,z0,g0,N0,B0,n0,h0,A0,d0,s0,G8;function f(){if(U0=new mX(C),U0.init(),d0=new MN(C,U0),w0=new vX(C,U0,J,d0),Z0=new FN(C,U0),w0.reverseDepthBuffer&&G)Z0.buffers.depth.setReversed(!0);v0=new uX(C),q0=new $N,C0=new RN(C,U0,Z0,q0,w0,d0,v0),A=new hX(M),k=new pX(M),x=new rH(C),s0=new yX(C,x),r=new dX(C,x,v0,s0),J0=new sX(C,r,x,v0),n0=new cX(C,w0,C0),g0=new bX(q0),n=new ZN(M,A,k,U0,w0,s0,g0),j0=new BN(M,q0),E0=new KN,z0=new GN(U0),B0=new jX(M,A,k,Z0,J0,q,Y),N0=new DN(M,J0,w0),G8=new IN(C,v0,w0,Z0),h0=new fX(C,U0,v0),A0=new lX(C,U0,v0),v0.programs=n.programs,M.capabilities=w0,M.extensions=U0,M.properties=q0,M.renderLists=E0,M.shadowMap=N0,M.state=Z0,M.info=v0}f();let X0=new DK(M,C);this.xr=X0,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let z=U0.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=U0.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return a},this.setPixelRatio=function(z){if(z===void 0)return;a=z,this.setSize(u,l,!1)},this.getSize=function(z){return z.set(u,l)},this.setSize=function(z,v,m=!0){if(X0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(u=z,l=v,Q.width=Math.floor(z*a),Q.height=Math.floor(v*a),m===!0)Q.style.width=z+"px",Q.style.height=v+"px";this.setViewport(0,0,z,v)},this.getDrawingBufferSize=function(z){return z.set(u*a,l*a).floor()},this.setDrawingBufferSize=function(z,v,m){u=z,l=v,a=m,Q.width=Math.floor(z*m),Q.height=Math.floor(v*m),this.setViewport(0,0,z,v)},this.getCurrentViewport=function(z){return z.copy(L)},this.getViewport=function(z){return z.copy(Q0)},this.setViewport=function(z,v,m,d){if(z.isVector4)Q0.set(z.x,z.y,z.z,z.w);else Q0.set(z,v,m,d);Z0.viewport(L.copy(Q0).multiplyScalar(a).round())},this.getScissor=function(z){return z.copy(k0)},this.setScissor=function(z,v,m,d){if(z.isVector4)k0.set(z.x,z.y,z.z,z.w);else k0.set(z,v,m,d);Z0.scissor(T.copy(k0).multiplyScalar(a).round())},this.getScissorTest=function(){return _0},this.setScissorTest=function(z){Z0.setScissorTest(_0=z)},this.setOpaqueSort=function(z){j=z},this.setTransparentSort=function(z){e=z},this.getClearColor=function(z){return z.copy(B0.getClearColor())},this.setClearColor=function(){B0.setClearColor.apply(B0,arguments)},this.getClearAlpha=function(){return B0.getClearAlpha()},this.setClearAlpha=function(){B0.setClearAlpha.apply(B0,arguments)},this.clear=function(z=!0,v=!0,m=!0){let d=0;if(z){let b=!1;if(P!==null){let H0=P.texture.format;b=H0===VQ||H0===kQ||H0===MQ}if(b){let H0=P.texture.type,O0=H0===A9||H0===I6||H0===JJ||H0===C6||H0===FQ||H0===RQ,I0=B0.getClearColor(),P0=B0.getClearAlpha(),x0=I0.r,p0=I0.g,y0=I0.b;if(O0)E[0]=x0,E[1]=p0,E[2]=y0,E[3]=P0,C.clearBufferuiv(C.COLOR,0,E);else F[0]=x0,F[1]=p0,F[2]=y0,F[3]=P0,C.clearBufferiv(C.COLOR,0,F)}else d|=C.COLOR_BUFFER_BIT}if(v)d|=C.DEPTH_BUFFER_BIT;if(m)d|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);C.clear(d)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",o,!1),Q.removeEventListener("webglcontextrestored",t,!1),Q.removeEventListener("webglcontextcreationerror",M0,!1),B0.dispose(),E0.dispose(),z0.dispose(),q0.dispose(),A.dispose(),k.dispose(),J0.dispose(),s0.dispose(),G8.dispose(),n.dispose(),X0.dispose(),X0.removeEventListener("sessionstart",Q9),X0.removeEventListener("sessionend",mZ),S9.stop()};function o(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function t(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let z=v0.autoReset,v=N0.enabled,m=N0.autoUpdate,d=N0.needsUpdate,b=N0.type;f(),v0.autoReset=z,N0.enabled=v,N0.autoUpdate=m,N0.needsUpdate=d,N0.type=b}function M0(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function F0(z){let v=z.target;v.removeEventListener("dispose",F0),l0(v)}function l0(z){E8(z),q0.remove(z)}function E8(z){let v=q0.get(z).programs;if(v!==void 0){if(v.forEach(function(m){n.releaseProgram(m)}),z.isShaderMaterial)n.releaseShaderCache(z)}}this.renderBufferDirect=function(z,v,m,d,b,H0){if(v===null)v=T0;let O0=b.isMesh&&b.matrixWorld.determinant()<0,I0=AK(z,v,m,d,b);Z0.setMaterial(d,O0);let P0=m.index,x0=1;if(d.wireframe===!0){if(P0=r.getWireframeAttribute(m),P0===void 0)return;x0=2}let p0=m.drawRange,y0=m.attributes.position,o0=p0.start*x0,Q8=(p0.start+p0.count)*x0;if(H0!==null)o0=Math.max(o0,H0.start*x0),Q8=Math.min(Q8,(H0.start+H0.count)*x0);if(P0!==null)o0=Math.max(o0,0),Q8=Math.min(Q8,P0.count);else if(y0!==void 0&&y0!==null)o0=Math.max(o0,0),Q8=Math.min(Q8,y0.count);let O8=Q8-o0;if(O8<0||O8===1/0)return;s0.setup(b,d,I0,m,P0);let D8,t0=h0;if(P0!==null)D8=x.get(P0),t0=A0,t0.setIndex(D8);if(b.isMesh)if(d.wireframe===!0)Z0.setLineWidth(d.wireframeLinewidth*W0()),t0.setMode(C.LINES);else t0.setMode(C.TRIANGLES);else if(b.isLine){let f0=d.linewidth;if(f0===void 0)f0=1;if(Z0.setLineWidth(f0*W0()),b.isLineSegments)t0.setMode(C.LINES);else if(b.isLineLoop)t0.setMode(C.LINE_LOOP);else t0.setMode(C.LINE_STRIP)}else if(b.isPoints)t0.setMode(C.POINTS);else if(b.isSprite)t0.setMode(C.TRIANGLES);if(b.isBatchedMesh)if(b._multiDrawInstances!==null)t0.renderMultiDrawInstances(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount,b._multiDrawInstances);else if(!U0.get("WEBGL_multi_draw")){let{_multiDrawStarts:f0,_multiDrawCounts:B8,_multiDrawCount:Z8}=b,n8=P0?x.get(P0).bytesPerElement:1,$6=q0.get(d).currentProgram.getUniforms();for(let h8=0;h8<Z8;h8++)$6.setValue(C,"_gl_DrawID",h8),t0.render(f0[h8]/n8,B8[h8])}else t0.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else if(b.isInstancedMesh)t0.renderInstances(o0,O8,b.count);else if(m.isInstancedBufferGeometry){let f0=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,B8=Math.min(m.instanceCount,f0);t0.renderInstances(o0,O8,B8)}else t0.render(o0,O8)};function z8(z,v,m){if(z.transparent===!0&&z.side===f8&&z.forceSinglePass===!1)z.side=j8,z.needsUpdate=!0,kJ(z,v,m),z.side=k6,z.needsUpdate=!0,kJ(z,v,m),z.side=f8;else kJ(z,v,m)}this.compile=function(z,v,m=null){if(m===null)m=z;if(D=z0.get(m),D.init(v),B.push(D),m.traverseVisible(function(b){if(b.isLight&&b.layers.test(v.layers)){if(D.pushLight(b),b.castShadow)D.pushShadow(b)}}),z!==m)z.traverseVisible(function(b){if(b.isLight&&b.layers.test(v.layers)){if(D.pushLight(b),b.castShadow)D.pushShadow(b)}});D.setupLights();let d=new Set;return z.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let H0=b.material;if(H0)if(Array.isArray(H0))for(let O0=0;O0<H0.length;O0++){let I0=H0[O0];z8(I0,m,b),d.add(I0)}else z8(H0,m,b),d.add(H0)}),B.pop(),D=null,d},this.compileAsync=function(z,v,m=null){let d=this.compile(z,v,m);return new Promise((b)=>{function H0(){if(d.forEach(function(O0){if(q0.get(O0).currentProgram.isReady())d.delete(O0)}),d.size===0){b(z);return}setTimeout(H0,10)}if(U0.get("KHR_parallel_shader_compile")!==null)H0();else setTimeout(H0,10)})};let J8=null;function Y9(z){if(J8)J8(z)}function Q9(){S9.stop()}function mZ(){S9.start()}let S9=new $K;if(S9.setAnimationLoop(Y9),typeof self!=="undefined")S9.setContext(self);this.setAnimationLoop=function(z){J8=z,X0.setAnimationLoop(z),z===null?S9.stop():S9.start()},X0.addEventListener("sessionstart",Q9),X0.addEventListener("sessionend",mZ),this.render=function(z,v){if(v!==void 0&&v.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(X0.enabled===!0&&X0.isPresenting===!0){if(X0.cameraAutoUpdate===!0)X0.updateCamera(v);v=X0.getCamera()}if(z.isScene===!0)z.onBeforeRender(M,z,v,P);if(D=z0.get(z,B.length),D.init(v),B.push(D),$0.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),c.setFromProjectionMatrix($0),V0=this.localClippingEnabled,K0=g0.init(this.clippingPlanes,V0),R=E0.get(z,O.length),R.init(),O.push(R),X0.enabled===!0&&X0.isPresenting===!0){let H0=M.xr.getDepthSensingMesh();if(H0!==null)v7(H0,v,-1/0,M.sortObjects)}if(v7(z,v,0,M.sortObjects),R.finish(),M.sortObjects===!0)R.sort(j,e);if(s=X0.enabled===!1||X0.isPresenting===!1||X0.hasDepthSensing()===!1,s)B0.addToRenderList(R,z);if(this.info.render.frame++,K0===!0)g0.beginShadows();let m=D.state.shadowsArray;if(N0.render(m,z,v),K0===!0)g0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:d,transmissive:b}=R;if(D.setupLights(),v.isArrayCamera){let H0=v.cameras;if(b.length>0)for(let O0=0,I0=H0.length;O0<I0;O0++){let P0=H0[O0];lZ(d,b,z,P0)}if(s)B0.render(z);for(let O0=0,I0=H0.length;O0<I0;O0++){let P0=H0[O0];dZ(R,z,P0,P0.viewport)}}else{if(b.length>0)lZ(d,b,z,v);if(s)B0.render(z);dZ(R,z,v)}if(P!==null&&_===0)C0.updateMultisampleRenderTarget(P),C0.updateRenderTargetMipmap(P);if(z.isScene===!0)z.onAfterRender(M,z,v);if(s0.resetDefaultState(),g=-1,V=null,B.pop(),B.length>0){if(D=B[B.length-1],K0===!0)g0.setGlobalState(M.clippingPlanes,D.state.camera)}else D=null;if(O.pop(),O.length>0)R=O[O.length-1];else R=null};function v7(z,v,m,d){if(z.visible===!1)return;if(z.layers.test(v.layers)){if(z.isGroup)m=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(v)}else if(z.isLight){if(D.pushLight(z),z.castShadow)D.pushShadow(z)}else if(z.isSprite){if(!z.frustumCulled||c.intersectsSprite(z)){if(d)b0.setFromMatrixPosition(z.matrixWorld).applyMatrix4($0);let O0=J0.update(z),I0=z.material;if(I0.visible)R.push(z,O0,I0,m,b0.z,null)}}else if(z.isMesh||z.isLine||z.isPoints){if(!z.frustumCulled||c.intersectsObject(z)){let O0=J0.update(z),I0=z.material;if(d){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();b0.copy(z.boundingSphere.center)}else{if(O0.boundingSphere===null)O0.computeBoundingSphere();b0.copy(O0.boundingSphere.center)}b0.applyMatrix4(z.matrixWorld).applyMatrix4($0)}if(Array.isArray(I0)){let P0=O0.groups;for(let x0=0,p0=P0.length;x0<p0;x0++){let y0=P0[x0],o0=I0[y0.materialIndex];if(o0&&o0.visible)R.push(z,O0,o0,m,b0.z,y0)}}else if(I0.visible)R.push(z,O0,I0,m,b0.z,null)}}}let H0=z.children;for(let O0=0,I0=H0.length;O0<I0;O0++)v7(H0[O0],v,m,d)}function dZ(z,v,m,d){let{opaque:b,transmissive:H0,transparent:O0}=z;if(D.setupLightsView(m),K0===!0)g0.setGlobalState(M.clippingPlanes,m);if(d)Z0.viewport(L.copy(d));if(b.length>0)MJ(b,v,m);if(H0.length>0)MJ(H0,v,m);if(O0.length>0)MJ(O0,v,m);Z0.buffers.depth.setTest(!0),Z0.buffers.depth.setMask(!0),Z0.buffers.color.setMask(!0),Z0.setPolygonOffset(!1)}function lZ(z,v,m,d){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[d.id]===void 0)D.state.transmissionRenderTarget[d.id]=new R9(1,1,{generateMipmaps:!0,type:U0.has("EXT_color_buffer_half_float")||U0.has("EXT_color_buffer_float")?QJ:A9,minFilter:B6,samples:4,stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:a0.workingColorSpace});let H0=D.state.transmissionRenderTarget[d.id],O0=d.viewport||L;H0.setSize(O0.z*M.transmissionResolutionScale,O0.w*M.transmissionResolutionScale);let I0=M.getRenderTarget();if(M.setRenderTarget(H0),M.getClearColor(h),p=M.getClearAlpha(),p<1)M.setClearColor(16777215,0.5);if(M.clear(),s)B0.render(m);let P0=M.toneMapping;M.toneMapping=O9;let x0=d.viewport;if(d.viewport!==void 0)d.viewport=void 0;if(D.setupLightsView(d),K0===!0)g0.setGlobalState(M.clippingPlanes,d);if(MJ(z,m,d),C0.updateMultisampleRenderTarget(H0),C0.updateRenderTargetMipmap(H0),U0.has("WEBGL_multisampled_render_to_texture")===!1){let p0=!1;for(let y0=0,o0=v.length;y0<o0;y0++){let Q8=v[y0],O8=Q8.object,D8=Q8.geometry,t0=Q8.material,f0=Q8.group;if(t0.side===f8&&O8.layers.test(d.layers)){let B8=t0.side;t0.side=j8,t0.needsUpdate=!0,uZ(O8,m,d,D8,t0,f0),t0.side=B8,t0.needsUpdate=!0,p0=!0}}if(p0===!0)C0.updateMultisampleRenderTarget(H0),C0.updateRenderTargetMipmap(H0)}if(M.setRenderTarget(I0),M.setClearColor(h,p),x0!==void 0)d.viewport=x0;M.toneMapping=P0}function MJ(z,v,m){let d=v.isScene===!0?v.overrideMaterial:null;for(let b=0,H0=z.length;b<H0;b++){let O0=z[b],I0=O0.object,P0=O0.geometry,x0=d===null?O0.material:d,p0=O0.group;if(I0.layers.test(m.layers))uZ(I0,v,m,P0,x0,p0)}}function uZ(z,v,m,d,b,H0){if(z.onBeforeRender(M,v,m,d,b,H0),z.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),b.onBeforeRender(M,v,m,d,z,H0),b.transparent===!0&&b.side===f8&&b.forceSinglePass===!1)b.side=j8,b.needsUpdate=!0,M.renderBufferDirect(m,v,d,b,z,H0),b.side=k6,b.needsUpdate=!0,M.renderBufferDirect(m,v,d,b,z,H0),b.side=f8;else M.renderBufferDirect(m,v,d,b,z,H0);z.onAfterRender(M,v,m,d,b,H0)}function kJ(z,v,m){if(v.isScene!==!0)v=T0;let d=q0.get(z),b=D.state.lights,H0=D.state.shadowsArray,O0=b.state.version,I0=n.getParameters(z,b.state,H0,v,m),P0=n.getProgramCacheKey(I0),x0=d.programs;if(d.environment=z.isMeshStandardMaterial?v.environment:null,d.fog=v.fog,d.envMap=(z.isMeshStandardMaterial?k:A).get(z.envMap||d.environment),d.envMapRotation=d.environment!==null&&z.envMap===null?v.environmentRotation:z.envMapRotation,x0===void 0)z.addEventListener("dispose",F0),x0=new Map,d.programs=x0;let p0=x0.get(P0);if(p0!==void 0){if(d.currentProgram===p0&&d.lightsStateVersion===O0)return sZ(z,I0),p0}else I0.uniforms=n.getUniforms(z),z.onBeforeCompile(I0,M),p0=n.acquireProgram(I0,P0),x0.set(P0,p0),d.uniforms=I0.uniforms;let y0=d.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)y0.clippingPlanes=g0.uniform;if(sZ(z,I0),d.needsLights=TK(z),d.lightsStateVersion=O0,d.needsLights)y0.ambientLightColor.value=b.state.ambient,y0.lightProbe.value=b.state.probe,y0.directionalLights.value=b.state.directional,y0.directionalLightShadows.value=b.state.directionalShadow,y0.spotLights.value=b.state.spot,y0.spotLightShadows.value=b.state.spotShadow,y0.rectAreaLights.value=b.state.rectArea,y0.ltc_1.value=b.state.rectAreaLTC1,y0.ltc_2.value=b.state.rectAreaLTC2,y0.pointLights.value=b.state.point,y0.pointLightShadows.value=b.state.pointShadow,y0.hemisphereLights.value=b.state.hemi,y0.directionalShadowMap.value=b.state.directionalShadowMap,y0.directionalShadowMatrix.value=b.state.directionalShadowMatrix,y0.spotShadowMap.value=b.state.spotShadowMap,y0.spotLightMatrix.value=b.state.spotLightMatrix,y0.spotLightMap.value=b.state.spotLightMap,y0.pointShadowMap.value=b.state.pointShadowMap,y0.pointShadowMatrix.value=b.state.pointShadowMatrix;return d.currentProgram=p0,d.uniformsList=null,p0}function cZ(z){if(z.uniformsList===null){let v=z.currentProgram.getUniforms();z.uniformsList=OJ.seqWithValue(v.seq,z.uniforms)}return z.uniformsList}function sZ(z,v){let m=q0.get(z);m.outputColorSpace=v.outputColorSpace,m.batching=v.batching,m.batchingColor=v.batchingColor,m.instancing=v.instancing,m.instancingColor=v.instancingColor,m.instancingMorph=v.instancingMorph,m.skinning=v.skinning,m.morphTargets=v.morphTargets,m.morphNormals=v.morphNormals,m.morphColors=v.morphColors,m.morphTargetsCount=v.morphTargetsCount,m.numClippingPlanes=v.numClippingPlanes,m.numIntersection=v.numClipIntersection,m.vertexAlphas=v.vertexAlphas,m.vertexTangents=v.vertexTangents,m.toneMapping=v.toneMapping}function AK(z,v,m,d,b){if(v.isScene!==!0)v=T0;C0.resetTextureUnits();let H0=v.fog,O0=d.isMeshStandardMaterial?v.environment:null,I0=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$J,P0=(d.isMeshStandardMaterial?k:A).get(d.envMap||O0),x0=d.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,p0=!!m.attributes.tangent&&(!!d.normalMap||d.anisotropy>0),y0=!!m.morphAttributes.position,o0=!!m.morphAttributes.normal,Q8=!!m.morphAttributes.color,O8=O9;if(d.toneMapped){if(P===null||P.isXRRenderTarget===!0)O8=M.toneMapping}let D8=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,t0=D8!==void 0?D8.length:0,f0=q0.get(d),B8=D.state.lights;if(K0===!0){if(V0===!0||z!==V){let T8=z===V&&d.id===g;g0.setState(d,z,T8)}}let Z8=!1;if(d.version===f0.__version){if(f0.needsLights&&f0.lightsStateVersion!==B8.state.version)Z8=!0;else if(f0.outputColorSpace!==I0)Z8=!0;else if(b.isBatchedMesh&&f0.batching===!1)Z8=!0;else if(!b.isBatchedMesh&&f0.batching===!0)Z8=!0;else if(b.isBatchedMesh&&f0.batchingColor===!0&&b.colorTexture===null)Z8=!0;else if(b.isBatchedMesh&&f0.batchingColor===!1&&b.colorTexture!==null)Z8=!0;else if(b.isInstancedMesh&&f0.instancing===!1)Z8=!0;else if(!b.isInstancedMesh&&f0.instancing===!0)Z8=!0;else if(b.isSkinnedMesh&&f0.skinning===!1)Z8=!0;else if(!b.isSkinnedMesh&&f0.skinning===!0)Z8=!0;else if(b.isInstancedMesh&&f0.instancingColor===!0&&b.instanceColor===null)Z8=!0;else if(b.isInstancedMesh&&f0.instancingColor===!1&&b.instanceColor!==null)Z8=!0;else if(b.isInstancedMesh&&f0.instancingMorph===!0&&b.morphTexture===null)Z8=!0;else if(b.isInstancedMesh&&f0.instancingMorph===!1&&b.morphTexture!==null)Z8=!0;else if(f0.envMap!==P0)Z8=!0;else if(d.fog===!0&&f0.fog!==H0)Z8=!0;else if(f0.numClippingPlanes!==void 0&&(f0.numClippingPlanes!==g0.numPlanes||f0.numIntersection!==g0.numIntersection))Z8=!0;else if(f0.vertexAlphas!==x0)Z8=!0;else if(f0.vertexTangents!==p0)Z8=!0;else if(f0.morphTargets!==y0)Z8=!0;else if(f0.morphNormals!==o0)Z8=!0;else if(f0.morphColors!==Q8)Z8=!0;else if(f0.toneMapping!==O8)Z8=!0;else if(f0.morphTargetsCount!==t0)Z8=!0}else Z8=!0,f0.__version=d.version;let n8=f0.currentProgram;if(Z8===!0)n8=kJ(d,v,b);let $6=!1,h8=!1,v6=!1,X8=n8.getUniforms(),m8=f0.uniforms;if(Z0.useProgram(n8.program))$6=!0,h8=!0,v6=!0;if(d.id!==g)g=d.id,h8=!0;if($6||V!==z){if(Z0.buffers.depth.getReversed())D0.copy(z.projectionMatrix),zW(D0),BW(D0),X8.setValue(C,"projectionMatrix",D0);else X8.setValue(C,"projectionMatrix",z.projectionMatrix);X8.setValue(C,"viewMatrix",z.matrixWorldInverse);let y8=X8.map.cameraPosition;if(y8!==void 0)y8.setValue(C,R0.setFromMatrixPosition(z.matrixWorld));if(w0.logarithmicDepthBuffer)X8.setValue(C,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(d.isMeshPhongMaterial||d.isMeshToonMaterial||d.isMeshLambertMaterial||d.isMeshBasicMaterial||d.isMeshStandardMaterial||d.isShaderMaterial)X8.setValue(C,"isOrthographic",z.isOrthographicCamera===!0);if(V!==z)V=z,h8=!0,v6=!0}if(b.isSkinnedMesh){X8.setOptional(C,b,"bindMatrix"),X8.setOptional(C,b,"bindMatrixInverse");let T8=b.skeleton;if(T8){if(T8.boneTexture===null)T8.computeBoneTexture();X8.setValue(C,"boneTexture",T8.boneTexture,C0)}}if(b.isBatchedMesh){if(X8.setOptional(C,b,"batchingTexture"),X8.setValue(C,"batchingTexture",b._matricesTexture,C0),X8.setOptional(C,b,"batchingIdTexture"),X8.setValue(C,"batchingIdTexture",b._indirectTexture,C0),X8.setOptional(C,b,"batchingColorTexture"),b._colorsTexture!==null)X8.setValue(C,"batchingColorTexture",b._colorsTexture,C0)}let d8=m.morphAttributes;if(d8.position!==void 0||d8.normal!==void 0||d8.color!==void 0)n0.update(b,m,n8);if(h8||f0.receiveShadow!==b.receiveShadow)f0.receiveShadow=b.receiveShadow,X8.setValue(C,"receiveShadow",b.receiveShadow);if(d.isMeshGouraudMaterial&&d.envMap!==null)m8.envMap.value=P0,m8.flipEnvMap.value=P0.isCubeTexture&&P0.isRenderTargetTexture===!1?-1:1;if(d.isMeshStandardMaterial&&d.envMap===null&&v.environment!==null)m8.envMapIntensity.value=v.environmentIntensity;if(h8){if(X8.setValue(C,"toneMappingExposure",M.toneMappingExposure),f0.needsLights)PK(m8,v6);if(H0&&d.fog===!0)j0.refreshFogUniforms(m8,H0);j0.refreshMaterialUniforms(m8,d,a,l,D.state.transmissionRenderTarget[z.id]),OJ.upload(C,cZ(f0),m8,C0)}if(d.isShaderMaterial&&d.uniformsNeedUpdate===!0)OJ.upload(C,cZ(f0),m8,C0),d.uniformsNeedUpdate=!1;if(d.isSpriteMaterial)X8.setValue(C,"center",b.center);if(X8.setValue(C,"modelViewMatrix",b.modelViewMatrix),X8.setValue(C,"normalMatrix",b.normalMatrix),X8.setValue(C,"modelMatrix",b.matrixWorld),d.isShaderMaterial||d.isRawShaderMaterial){let T8=d.uniformsGroups;for(let y8=0,b7=T8.length;y8<b7;y8++){let j9=T8[y8];G8.update(j9,n8),G8.bind(j9,n8)}}return n8}function PK(z,v){z.ambientLightColor.needsUpdate=v,z.lightProbe.needsUpdate=v,z.directionalLights.needsUpdate=v,z.directionalLightShadows.needsUpdate=v,z.pointLights.needsUpdate=v,z.pointLightShadows.needsUpdate=v,z.spotLights.needsUpdate=v,z.spotLightShadows.needsUpdate=v,z.rectAreaLights.needsUpdate=v,z.hemisphereLights.needsUpdate=v}function TK(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(z,v,m){q0.get(z.texture).__webglTexture=v,q0.get(z.depthTexture).__webglTexture=m;let d=q0.get(z);if(d.__hasExternalTextures=!0,d.__autoAllocateDepthBuffer=m===void 0,!d.__autoAllocateDepthBuffer){if(U0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),d.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(z,v){let m=q0.get(z);m.__webglFramebuffer=v,m.__useDefaultFramebuffer=v===void 0};let SK=C.createFramebuffer();this.setRenderTarget=function(z,v=0,m=0){P=z,S=v,_=m;let d=!0,b=null,H0=!1,O0=!1;if(z){let P0=q0.get(z);if(P0.__useDefaultFramebuffer!==void 0)Z0.bindFramebuffer(C.FRAMEBUFFER,null),d=!1;else if(P0.__webglFramebuffer===void 0)C0.setupRenderTarget(z);else if(P0.__hasExternalTextures)C0.rebindTextures(z,q0.get(z.texture).__webglTexture,q0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let y0=z.depthTexture;if(P0.__boundDepthTexture!==y0){if(y0!==null&&q0.has(y0)&&(z.width!==y0.image.width||z.height!==y0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C0.setupDepthRenderbuffer(z)}}let x0=z.texture;if(x0.isData3DTexture||x0.isDataArrayTexture||x0.isCompressedArrayTexture)O0=!0;let p0=q0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(p0[v]))b=p0[v][m];else b=p0[v];H0=!0}else if(z.samples>0&&C0.useMultisampledRTT(z)===!1)b=q0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(p0))b=p0[m];else b=p0;L.copy(z.viewport),T.copy(z.scissor),y=z.scissorTest}else L.copy(Q0).multiplyScalar(a).floor(),T.copy(k0).multiplyScalar(a).floor(),y=_0;if(m!==0)b=SK;if(Z0.bindFramebuffer(C.FRAMEBUFFER,b)&&d)Z0.drawBuffers(z,b);if(Z0.viewport(L),Z0.scissor(T),Z0.setScissorTest(y),H0){let P0=q0.get(z.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+v,P0.__webglTexture,m)}else if(O0){let P0=q0.get(z.texture),x0=v;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,P0.__webglTexture,m,x0)}else if(z!==null&&m!==0){let P0=q0.get(z.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,P0.__webglTexture,m)}g=-1},this.readRenderTargetPixels=function(z,v,m,d,b,H0,O0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let I0=q0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&O0!==void 0)I0=I0[O0];if(I0){Z0.bindFramebuffer(C.FRAMEBUFFER,I0);try{let P0=z.texture,x0=P0.format,p0=P0.type;if(!w0.textureFormatReadable(x0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!w0.textureTypeReadable(p0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=z.width-d&&(m>=0&&m<=z.height-b))C.readPixels(v,m,d,b,d0.convert(x0),d0.convert(p0),H0)}finally{let P0=P!==null?q0.get(P).__webglFramebuffer:null;Z0.bindFramebuffer(C.FRAMEBUFFER,P0)}}},this.readRenderTargetPixelsAsync=async function(z,v,m,d,b,H0,O0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let I0=q0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&O0!==void 0)I0=I0[O0];if(I0){let P0=z.texture,x0=P0.format,p0=P0.type;if(!w0.textureFormatReadable(x0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!w0.textureTypeReadable(p0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(v>=0&&v<=z.width-d&&(m>=0&&m<=z.height-b)){Z0.bindFramebuffer(C.FRAMEBUFFER,I0);let y0=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,y0),C.bufferData(C.PIXEL_PACK_BUFFER,H0.byteLength,C.STREAM_READ),C.readPixels(v,m,d,b,d0.convert(x0),d0.convert(p0),0);let o0=P!==null?q0.get(P).__webglFramebuffer:null;Z0.bindFramebuffer(C.FRAMEBUFFER,o0);let Q8=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await LW(C,Q8,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,y0),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,H0),C.deleteBuffer(y0),C.deleteSync(Q8),H0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,v=null,m=0){if(z.isTexture!==!0)l9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),v=arguments[0]||null,z=arguments[1];let d=Math.pow(2,-m),b=Math.floor(z.image.width*d),H0=Math.floor(z.image.height*d),O0=v!==null?v.x:0,I0=v!==null?v.y:0;C0.setTexture2D(z,0),C.copyTexSubImage2D(C.TEXTURE_2D,m,0,0,O0,I0,b,H0),Z0.unbindTexture()};let jK=C.createFramebuffer(),yK=C.createFramebuffer();if(this.copyTextureToTexture=function(z,v,m=null,d=null,b=0,H0=null){if(z.isTexture!==!0)l9("WebGLRenderer: copyTextureToTexture function signature has changed."),d=arguments[0]||null,z=arguments[1],v=arguments[2],H0=arguments[3]||0,m=null;if(H0===null)if(b!==0)l9("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),H0=b,b=0;else H0=0;let O0,I0,P0,x0,p0,y0,o0,Q8,O8,D8=z.isCompressedTexture?z.mipmaps[H0]:z.image;if(m!==null)O0=m.max.x-m.min.x,I0=m.max.y-m.min.y,P0=m.isBox3?m.max.z-m.min.z:1,x0=m.min.x,p0=m.min.y,y0=m.isBox3?m.min.z:0;else{let d8=Math.pow(2,-b);if(O0=Math.floor(D8.width*d8),I0=Math.floor(D8.height*d8),z.isDataArrayTexture)P0=D8.depth;else if(z.isData3DTexture)P0=Math.floor(D8.depth*d8);else P0=1;x0=0,p0=0,y0=0}if(d!==null)o0=d.x,Q8=d.y,O8=d.z;else o0=0,Q8=0,O8=0;let t0=d0.convert(v.format),f0=d0.convert(v.type),B8;if(v.isData3DTexture)C0.setTexture3D(v,0),B8=C.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)C0.setTexture2DArray(v,0),B8=C.TEXTURE_2D_ARRAY;else C0.setTexture2D(v,0),B8=C.TEXTURE_2D;C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,v.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,v.unpackAlignment);let Z8=C.getParameter(C.UNPACK_ROW_LENGTH),n8=C.getParameter(C.UNPACK_IMAGE_HEIGHT),$6=C.getParameter(C.UNPACK_SKIP_PIXELS),h8=C.getParameter(C.UNPACK_SKIP_ROWS),v6=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,D8.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,D8.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,x0),C.pixelStorei(C.UNPACK_SKIP_ROWS,p0),C.pixelStorei(C.UNPACK_SKIP_IMAGES,y0);let X8=z.isDataArrayTexture||z.isData3DTexture,m8=v.isDataArrayTexture||v.isData3DTexture;if(z.isDepthTexture){let d8=q0.get(z),T8=q0.get(v),y8=q0.get(d8.__renderTarget),b7=q0.get(T8.__renderTarget);Z0.bindFramebuffer(C.READ_FRAMEBUFFER,y8.__webglFramebuffer),Z0.bindFramebuffer(C.DRAW_FRAMEBUFFER,b7.__webglFramebuffer);for(let j9=0;j9<P0;j9++){if(X8)C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q0.get(z).__webglTexture,b,y0+j9),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q0.get(v).__webglTexture,H0,O8+j9);C.blitFramebuffer(x0,p0,O0,I0,o0,Q8,O0,I0,C.DEPTH_BUFFER_BIT,C.NEAREST)}Z0.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z0.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(b!==0||z.isRenderTargetTexture||q0.has(z)){let d8=q0.get(z),T8=q0.get(v);Z0.bindFramebuffer(C.READ_FRAMEBUFFER,jK),Z0.bindFramebuffer(C.DRAW_FRAMEBUFFER,yK);for(let y8=0;y8<P0;y8++){if(X8)C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,d8.__webglTexture,b,y0+y8);else C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,d8.__webglTexture,b);if(m8)C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,T8.__webglTexture,H0,O8+y8);else C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,T8.__webglTexture,H0);if(b!==0)C.blitFramebuffer(x0,p0,O0,I0,o0,Q8,O0,I0,C.COLOR_BUFFER_BIT,C.NEAREST);else if(m8)C.copyTexSubImage3D(B8,H0,o0,Q8,O8+y8,x0,p0,O0,I0);else C.copyTexSubImage2D(B8,H0,o0,Q8,x0,p0,O0,I0)}Z0.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z0.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(m8)if(z.isDataTexture||z.isData3DTexture)C.texSubImage3D(B8,H0,o0,Q8,O8,O0,I0,P0,t0,f0,D8.data);else if(v.isCompressedArrayTexture)C.compressedTexSubImage3D(B8,H0,o0,Q8,O8,O0,I0,P0,t0,D8.data);else C.texSubImage3D(B8,H0,o0,Q8,O8,O0,I0,P0,t0,f0,D8);else if(z.isDataTexture)C.texSubImage2D(C.TEXTURE_2D,H0,o0,Q8,O0,I0,t0,f0,D8.data);else if(z.isCompressedTexture)C.compressedTexSubImage2D(C.TEXTURE_2D,H0,o0,Q8,D8.width,D8.height,t0,D8.data);else C.texSubImage2D(C.TEXTURE_2D,H0,o0,Q8,O0,I0,t0,f0,D8);if(C.pixelStorei(C.UNPACK_ROW_LENGTH,Z8),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,n8),C.pixelStorei(C.UNPACK_SKIP_PIXELS,$6),C.pixelStorei(C.UNPACK_SKIP_ROWS,h8),C.pixelStorei(C.UNPACK_SKIP_IMAGES,v6),H0===0&&v.generateMipmaps)C.generateMipmap(B8);Z0.unbindTexture()},this.copyTextureToTexture3D=function(z,v,m=null,d=null,b=0){if(z.isTexture!==!0)l9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),m=arguments[0]||null,d=arguments[1]||null,z=arguments[2],v=arguments[3],b=arguments[4]||0;return l9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,v,m,d,b)},this.initRenderTarget=function(z){if(q0.get(z).__webglFramebuffer===void 0)C0.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)C0.setTextureCube(z,0);else if(z.isData3DTexture)C0.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)C0.setTexture2DArray(z,0);else C0.setTexture2D(z,0);Z0.unbindTexture()},this.resetState=function(){S=0,_=0,P=null,Z0.reset(),s0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=a0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=a0._getUnpackColorSpace()}}var OK={type:"change"},bZ={type:"start"},RK={type:"end"},y7=new KJ,FK=new r8,CN=Math.cos(70*rQ.DEG2RAD),V8=new w,v8=2*Math.PI,H8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vZ=0.000001;class hZ extends w7{constructor(J,Q=null){super(J,Q);if(this.state=H8.NONE,this.enabled=!0,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:C9.ROTATE,MIDDLE:C9.DOLLY,RIGHT:C9.PAN},this.touches={ONE:_9.ROTATE,TWO:_9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new e8,this._lastTargetPosition=new w,this._quat=new e8().setFromUnitVectors(J.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new EJ,this._sphericalDelta=new EJ,this._scale=1,this._panOffset=new w,this._rotateStart=new Y0,this._rotateEnd=new Y0,this._rotateDelta=new Y0,this._panStart=new Y0,this._panEnd=new Y0,this._panDelta=new Y0,this._dollyStart=new Y0,this._dollyEnd=new Y0,this._dollyDelta=new Y0,this._dollyDirection=new w,this._mouse=new Y0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wN.bind(this),this._onPointerDown=_N.bind(this),this._onPointerUp=AN.bind(this),this._onContextMenu=vN.bind(this),this._onMouseWheel=SN.bind(this),this._onKeyDown=jN.bind(this),this._onTouchStart=yN.bind(this),this._onTouchMove=fN.bind(this),this._onMouseDown=PN.bind(this),this._onMouseMove=TN.bind(this),this._interceptControlDown=bN.bind(this),this._interceptControlUp=hN.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(OK),this.update(),this.state=H8.NONE}update(J=null){let Q=this.object.position;if(V8.copy(Q).sub(this.target),V8.applyQuaternion(this._quat),this._spherical.setFromVector3(V8),this.autoRotate&&this.state===H8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Z=this.minAzimuthAngle,$=this.maxAzimuthAngle;if(isFinite(Z)&&isFinite($)){if(Z<-Math.PI)Z+=v8;else if(Z>Math.PI)Z-=v8;if($<-Math.PI)$+=v8;else if($>Math.PI)$-=v8;if(Z<=$)this._spherical.theta=Math.max(Z,Math.min($,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Z+$)/2?Math.max(Z,this._spherical.theta):Math.min($,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let W=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let K=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),W=K!=this._spherical.radius}if(V8.setFromSpherical(this._spherical),V8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(V8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let K=null;if(this.object.isPerspectiveCamera){let H=V8.length();K=this._clampDistance(H*this._scale);let Y=H-K;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),W=!!Y}else if(this.object.isOrthographicCamera){let H=new w(this._mouse.x,this._mouse.y,0);H.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),W=Y!==this.object.zoom;let X=new w(this._mouse.x,this._mouse.y,0);X.unproject(this.object),this.object.position.sub(X).add(H),this.object.updateMatrixWorld(),K=V8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(K!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(K).add(this.object.position);else if(y7.origin.copy(this.object.position),y7.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(y7.direction))<CN)this.object.lookAt(this.target);else FK.setFromNormalAndCoplanarPoint(this.object.up,this.target),y7.intersectPlane(FK,this.target)}else if(this.object.isOrthographicCamera){let K=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),K!==this.object.zoom)this.object.updateProjectionMatrix(),W=!0}if(this._scale=1,this._performCursorZoom=!1,W||this._lastPosition.distanceToSquared(this.object.position)>vZ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vZ||this._lastTargetPosition.distanceToSquared(this.target)>vZ)return this.dispatchEvent(OK),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return v8/60*this.autoRotateSpeed*J;else return v8/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){V8.setFromMatrixColumn(Q,0),V8.multiplyScalar(-J),this._panOffset.add(V8)}_panUp(J,Q){if(this.screenSpacePanning===!0)V8.setFromMatrixColumn(Q,1);else V8.setFromMatrixColumn(Q,0),V8.crossVectors(this.object.up,V8);V8.multiplyScalar(J),this._panOffset.add(V8)}_pan(J,Q){let Z=this.domElement;if(this.object.isPerspectiveCamera){let $=this.object.position;V8.copy($).sub(this.target);let W=V8.length();W*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*W/Z.clientHeight,this.object.matrix),this._panUp(2*Q*W/Z.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/Z.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/Z.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Z=this.domElement.getBoundingClientRect(),$=J-Z.left,W=Q-Z.top,K=Z.width,H=Z.height;this._mouse.x=$/K*2-1,this._mouse.y=-(W/H)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(v8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(v8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(v8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-v8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(v8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-v8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+Q.x),$=0.5*(J.pageY+Q.y);this._rotateStart.set(Z,$)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+Q.x),$=0.5*(J.pageY+Q.y);this._panStart.set(Z,$)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),Z=J.pageX-Q.x,$=J.pageY-Q.y,W=Math.sqrt(Z*Z+$*$);this._dollyStart.set(0,W)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let Z=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Z.x),W=0.5*(J.pageY+Z.y);this._rotateEnd.set($,W)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(v8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(v8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+Q.x),$=0.5*(J.pageY+Q.y);this._panEnd.set(Z,$)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),Z=J.pageX-Q.x,$=J.pageY-Q.y,W=Math.sqrt(Z*Z+$*$);this._dollyEnd.set(0,W),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let K=(J.pageX+Q.x)*0.5,H=(J.pageY+Q.y)*0.5;this._updateZoomParameters(K,H)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new Y0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,Z={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:Z.deltaY*=16;break;case 2:Z.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)Z.deltaY*=10;return Z}}function _N(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function wN(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function AN(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(RK),this.state=H8.NONE;break;case 1:let Q=this._pointers[0],Z=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:Z.x,pageY:Z.y});break}}function PN(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case C9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=H8.DOLLY;break;case C9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=H8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=H8.ROTATE}break;case C9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=H8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=H8.PAN}break;default:this.state=H8.NONE}if(this.state!==H8.NONE)this.dispatchEvent(bZ)}function TN(J){switch(this.state){case H8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case H8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case H8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function SN(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==H8.NONE)return;J.preventDefault(),this.dispatchEvent(bZ),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(RK)}function jN(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function yN(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case _9.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=H8.TOUCH_ROTATE;break;case _9.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=H8.TOUCH_PAN;break;default:this.state=H8.NONE}break;case 2:switch(this.touches.TWO){case _9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=H8.TOUCH_DOLLY_PAN;break;case _9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=H8.TOUCH_DOLLY_ROTATE;break;default:this.state=H8.NONE}break;default:this.state=H8.NONE}if(this.state!==H8.NONE)this.dispatchEvent(bZ)}function fN(J){switch(this._trackPointer(J),this.state){case H8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case H8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case H8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case H8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=H8.NONE}}function vN(J){if(this.enabled===!1)return;J.preventDefault()}function bN(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function hN(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class xZ extends A6{constructor(){super();let J=new S0;J.deleteAttribute("uv");let Q=new r0({side:j8}),Z=new r0,$=new t9(16777215,900,28,2);$.position.set(0.418,16.199,0.3),this.add($);let W=new i(J,Q);W.position.set(-0.757,13.219,0.717),W.scale.set(31.713,28.305,28.591),this.add(W);let K=new i(J,Z);K.position.set(-10.906,2.009,1.846),K.rotation.set(0,-0.195,0),K.scale.set(2.328,7.905,4.651),this.add(K);let H=new i(J,Z);H.position.set(-5.607,-0.754,-0.758),H.rotation.set(0,0.994,0),H.scale.set(1.97,1.534,3.955),this.add(H);let Y=new i(J,Z);Y.position.set(6.167,0.857,7.803),Y.rotation.set(0,0.561,0),Y.scale.set(3.927,6.285,3.687),this.add(Y);let X=new i(J,Z);X.position.set(-2.017,0.018,6.124),X.rotation.set(0,0.333,0),X.scale.set(2.002,4.566,2.064),this.add(X);let U=new i(J,Z);U.position.set(2.291,-0.756,-2.621),U.rotation.set(0,-0.286,0),U.scale.set(1.546,1.552,1.496),this.add(U);let N=new i(J,Z);N.position.set(-2.193,-0.369,-5.547),N.rotation.set(0,0.516,0),N.scale.set(3.875,3.487,2.986),this.add(N);let G=new i(J,f6(50));G.position.set(-16.116,14.37,8.208),G.scale.set(0.1,2.428,2.739),this.add(G);let q=new i(J,f6(50));q.position.set(-16.109,18.021,-8.207),q.scale.set(0.1,2.425,2.751),this.add(q);let E=new i(J,f6(17));E.position.set(14.904,12.198,-1.832),E.scale.set(0.15,4.265,6.331),this.add(E);let F=new i(J,f6(43));F.position.set(-0.462,8.89,14.52),F.scale.set(4.38,5.441,0.088),this.add(F);let R=new i(J,f6(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let D=new i(J,f6(100));D.position.set(0,20,0),D.scale.set(1,0.1,1),this.add(D)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function f6(J){let Q=new w6;return Q.color.setScalar(J),Q}function RJ(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function M9(J,Q=1,Z=1,$=!0){let W=new D7(J);if(W.wrapS=t6,W.wrapT=t6,W.repeat.set(Q,Z),W.anisotropy=8,$)W.colorSpace=_6;return W.needsUpdate=!0,W}function MK(){let Z=document.createElement("canvas");Z.width=1024,Z.height=512;let $=Z.getContext("2d"),W=document.createElement("canvas");W.width=1024,W.height=512;let K=W.getContext("2d"),H=RJ(4021),Y=$.createLinearGradient(0,0,1024,512);Y.addColorStop(0,"#9c5227"),Y.addColorStop(0.28,"#be6b35"),Y.addColorStop(0.55,"#8e451e"),Y.addColorStop(0.82,"#c57239"),Y.addColorStop(1,"#984d23"),$.fillStyle=Y,$.fillRect(0,0,1024,512),K.fillStyle="#4c4c4c",K.fillRect(0,0,1024,512);for(let X=0;X<4;X++){let U=X*512/4,N=128,G=(H()-0.5)*26;$.fillStyle=G>0?`rgba(255,180,105,${G/255})`:`rgba(38,14,4,${-G/255})`,$.fillRect(0,U,1024,128)}for(let X=0;X<512;X+=2){let U=0.005+H()*0.004,N=2+H()*6,G=H()*Math.PI*2,q=H()>0.42,E=0.05+H()*0.16;$.strokeStyle=q?`rgba(42, 16, 6, ${E})`:`rgba(240, 158, 86, ${E*0.85})`,$.lineWidth=1+H()*2.2,$.beginPath();for(let F=0;F<=1024;F+=24){let R=X+Math.sin(F*U+G)*N;if(F===0)$.moveTo(F,R);else $.lineTo(F,R)}$.stroke(),K.strokeStyle=q?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",K.lineWidth=1.5,K.beginPath();for(let F=0;F<=1024;F+=32){let R=X+Math.sin(F*U+G)*N;if(F===0)K.moveTo(F,R);else K.lineTo(F,R)}K.stroke()}for(let X=0;X<7;X++){let U=80+H()*864,N=40+H()*432,G=18+H()*34,q=7+H()*13,E=$.createRadialGradient(U,N,1,U,N,G);E.addColorStop(0,"rgba(34, 12, 4, 0.72)"),E.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),E.addColorStop(1,"rgba(66, 26, 9, 0)"),$.save(),$.translate(U,N),$.scale(1,q/G),$.fillStyle=E,$.beginPath(),$.arc(0,0,G,0,Math.PI*2),$.fill(),$.restore()}return{map:M9(Z,1,1,!0),roughnessMap:M9(W,1,1,!1)}}function kK(){let Z=document.createElement("canvas");Z.width=512,Z.height=512;let $=Z.getContext("2d"),W=RJ(8842),K=$.createLinearGradient(0,0,512,512);K.addColorStop(0,"#c8b6a2"),K.addColorStop(0.5,"#d5c4b0"),K.addColorStop(1,"#bda893"),$.fillStyle=K,$.fillRect(0,0,512,512);for(let H=0;H<240;H++){let Y=W()*512,X=0.04+W()*0.1;$.strokeStyle=W()>0.45?`rgba(115, 92, 70, ${X})`:`rgba(248, 238, 224, ${X})`,$.lineWidth=0.8+W()*2.5,$.beginPath(),$.moveTo(0,Y),$.bezierCurveTo(168.96,Y+(W()-0.5)*14,337.92,Y+(W()-0.5)*14,512,Y+(W()-0.5)*6),$.stroke()}for(let H=0;H<2800;H++){let Y=W()*512,X=W()*512;$.fillStyle=W()>0.5?"rgba(95,78,62,0.06)":"rgba(255,248,238,0.05)",$.fillRect(Y,X,2,1.5)}return{map:M9(Z,2,2,!0)}}function VK(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let Z=Q.getContext("2d"),$=document.createElement("canvas");$.width=512,$.height=512;let W=$.getContext("2d"),K=RJ(5190);Z.fillStyle="#365140",Z.fillRect(0,0,512,512);for(let H=0;H<60;H++){let Y=K()*512,X=K()*512,U=36+K()*90,N=Z.createRadialGradient(Y,X,2,Y,X,U),G=K()>0.45;N.addColorStop(0,G?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),N.addColorStop(1,"rgba(42, 64, 51, 0)"),Z.fillStyle=N,Z.beginPath(),Z.arc(Y,X,U,0,Math.PI*2),Z.fill()}W.fillStyle="#808080",W.fillRect(0,0,512,512);for(let H=0;H<24000;H++){let Y=K()*512,X=K()*512,U=K();Z.fillStyle=U>0.52?"rgba(116, 148, 126, 0.12)":"rgba(16, 28, 20, 0.16)",Z.fillRect(Y,X,1.8,1.8);let N=Math.floor(95+U*75);W.fillStyle=`rgb(${N},${N},${N})`,W.fillRect(Y,X,2,2)}return{map:M9(Q,4,3,!0),bumpMap:M9($,6,4,!1)}}function LK(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let Z=Q.getContext("2d"),$=RJ(7712);Z.fillStyle="#151916",Z.fillRect(0,0,512,512);for(let W=0;W<90;W++){let K=$()*512,H=$()*512,Y=45+$()*120,X=$(),U=X<0.42?"rgba(38, 46, 36, 0.19)":X<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let N of[-512,0,512])for(let G of[-512,0,512]){let q=K+N,E=H+G;if(q+Y<0||q-Y>512||E+Y<0||E-Y>512)continue;let F=Z.createRadialGradient(q,E,4,q,E,Y);F.addColorStop(0,U),F.addColorStop(1,"rgba(20, 24, 20, 0)"),Z.fillStyle=F,Z.beginPath(),Z.arc(q,E,Y,0,Math.PI*2),Z.fill()}}for(let W=0;W<14000;W++){let K=$()*512,H=$()*512;Z.fillStyle=$()>0.5?"rgba(255,255,245,0.022)":"rgba(0,0,0,0.05)",Z.fillRect(K,H,1.5,1.5)}return M9(Q,1,1,!0)}function zK(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let Z=Q.getContext("2d");Z.fillStyle="#1a1c1d",Z.fillRect(0,0,256,256);let $=8;for(let W=0;W<256;W+=$){let K=W/$%2===0?0:$/2;for(let H=0;H<256;H+=$)Z.fillStyle="#070809",Z.beginPath(),Z.arc(H+K,W,2.3,0,Math.PI*2),Z.fill()}return M9(Q,3,2,!0)}function BK(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let Z=Q.getContext("2d"),$=RJ(9921),W=Z.createRadialGradient(512,512,40,512,512,512);W.addColorStop(0,"#222526"),W.addColorStop(0.45,"#151718"),W.addColorStop(0.85,"#0d0e10"),W.addColorStop(1,"#090a0b"),Z.fillStyle=W,Z.fillRect(0,0,1024,1024);for(let K=0;K<90;K++){let H=$()*1024,Y=$()*1024,X=40+$()*140,U=Z.createRadialGradient(H,Y,2,H,Y,X);U.addColorStop(0,$()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),U.addColorStop(1,"rgba(18, 20, 21, 0)"),Z.fillStyle=U,Z.beginPath(),Z.arc(H,Y,X,0,Math.PI*2),Z.fill()}return M9(Q,1,1,!0)}function IK(){let Z=document.createElement("canvas");Z.width=512,Z.height=256;let $=Z.getContext("2d");$.fillStyle="#141618",$.fillRect(0,0,512,256),$.strokeStyle="rgba(255,255,255,0.03)",$.lineWidth=1;for(let W=0;W<512;W+=8)$.beginPath(),$.moveTo(W,0),$.lineTo(W,256),$.stroke();for(let W=0;W<256;W+=8)$.beginPath(),$.moveTo(0,W),$.lineTo(512,W),$.stroke();return $.fillStyle="rgba(210, 214, 218, 0.55)",$.font="bold 20px sans-serif",$.textAlign="center",$.fillText("STUDIO PRO",256,222),$.fillStyle="rgba(180, 184, 188, 0.35)",$.font="11px sans-serif",$.fillText("SOFTBOX 90×60",256,238),M9(Z,1,1,!0)}var b8={length:10.8,width:6.5,height:3.55,eaveHeight:2.22,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function _K(J){let Q=new K8;Q.name="WorshipHallDiorama",J.add(Q);let Z=MK(),$=kK(),W=VK(),K=LK(),H=zK(),Y=BK(),X=IK(),U={birch:new r0({map:$.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new r0({map:$.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new r0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new r0({map:K,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new r0({map:K,color:13159878,roughness:0.95,metalness:0.02}),carpet:new r0({map:W.map,bumpMap:W.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new r0({map:W.map,bumpMap:W.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new r0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new r0({color:855822,roughness:0.96,metalness:0}),pewWood:new r0({map:Z.map,roughnessMap:Z.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new r0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new r0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new r0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new r0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new r0({color:1513754,roughness:0.72,metalness:0.14}),speakerGrille:new r0({map:H,color:2764080,roughness:0.55,metalness:0.55}),paCabinet:new r0({color:2760476,roughness:0.52,metalness:0.28}),paCone:new r0({color:7030589,roughness:0.42,metalness:0.25}),softboxHood:new r0({map:X,color:16777215,roughness:0.82,metalness:0.05,side:f8}),softboxPlain:new r0({color:1316376,roughness:0.84,metalness:0.05,side:f8}),softboxDiffuser:new r0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:f8}),ledTube:new r0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new r0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new r0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new r0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new r0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new r0({map:Y,color:16777215,roughness:0.9,metalness:0.04})},N=new i(new XJ(46,64),U.studioFloor);N.rotation.x=-Math.PI/2,N.position.y=-(b8.plinthHeight+0.08),N.receiveShadow=!0,Q.add(N),xN(Q,U),gN(Q,U),pN(Q,U);let G=mN(Q,U),q=lN(Q,U);uN(Q,U);let E=cN(Q,U);nN(Q,U);let F=iN(J,Q,q,E,G);return{root:Q,lights:F,materials:U,softboxParts:q,ceilingParts:E,crossGlowParts:G}}function xN(J,Q){let{length:Z,width:$,height:W,eaveHeight:K,bevelStartZ:H,wallThick:Y,plinthHeight:X,plinthOverhang:U}=b8,N=Z/2,G=$/2,q=new K8;q.name="DioramaShell",J.add(q);let E=new i(new S0(Z+2*(Y+U),X,$+2*(Y+U)),Q.birch);E.position.set(0,-X/2-0.08,0),E.castShadow=!0,E.receiveShadow=!0,q.add(E);let F=new i(new S0(Z+2*Y,0.1,$+2*Y),Q.birchDarker);F.position.set(0,-0.05,0),F.castShadow=!0,F.receiveShadow=!0,q.add(F);let R=new i(new p8(Z,$),Q.carpet);R.rotation.x=-Math.PI/2,R.position.set(0,0.002,0),R.receiveShadow=!0,q.add(R);let D=new i(new S0(Z+Y,0.075,Y),Q.birch);D.position.set(-Y/2,0.0375,G+Y/2),D.castShadow=!0,D.receiveShadow=!0,q.add(D);let O=new i(new S0(Y,0.075,$+2*Y),Q.birch);O.position.set(N+Y/2,0.0375,0),O.castShadow=!0,O.receiveShadow=!0,q.add(O);let B=new K9;B.moveTo(-(G+Y),0),B.lineTo(G+Y,0),B.lineTo(G+Y,K+0.06),B.lineTo(-(H-0.05),W+Y),B.lineTo(-(G+Y),W+Y),B.closePath();let M=new T9(B,{depth:Y,bevelEnabled:!1});M.rotateY(Math.PI/2);let I=new i(M,Q.exteriorShell);I.position.set(-N-Y,0,0),I.castShadow=!0,I.receiveShadow=!0,q.add(I);let S=new K9;S.moveTo(-G,0),S.lineTo(G,0),S.lineTo(G,K),S.lineTo(-H,W),S.lineTo(-G,W),S.closePath();let _=new NJ(S);_.rotateY(Math.PI/2);let P=_.attributes.position,g=_.attributes.uv;for(let W0=0;W0<P.count;W0++)g.setXY(W0,(P.getZ(W0)+G)/$,P.getY(W0)/W);g.needsUpdate=!0;let V=new i(_,Q.interiorWall);V.position.set(-N+0.005,0,0),V.receiveShadow=!0,q.add(V);let L=new i(new S0(Y+0.008,W+Y,0.03),Q.birch);L.position.set(-N-Y/2,(W+Y)/2,G+Y-0.01),L.castShadow=!0,L.receiveShadow=!0,q.add(L);let T=new i(new S0(0.03,W+Y,Y+0.008),Q.birch);T.position.set(-N-0.01,(W+Y)/2,G+Y/2),T.castShadow=!0,T.receiveShadow=!0,q.add(T);let y=new i(new S0(Z+Y,K+0.06,Y),Q.exteriorShell);y.position.set(-Y/2,(K+0.06)/2,-G-Y/2),y.castShadow=!0,y.receiveShadow=!0,q.add(y);let h=new i(new p8(Z,K),Q.interiorWall);h.position.set(0,K/2,-G+0.004),h.receiveShadow=!0,q.add(h);let p=H- -G,u=W-K,l=Math.hypot(p,u),a=Math.atan2(u,p),j=(-G+H)/2,e=(K+W)/2,Q0=new K8;Q0.position.set(0,e,j),Q0.rotation.x=-a;let k0=new i(new S0(Z+Y,Y,l+0.14),Q.exteriorShell);k0.position.set(-Y/2,Y/2,0),k0.castShadow=!0,k0.receiveShadow=!0,Q0.add(k0);let _0=new i(new p8(Z,l+0.02),Q.ceilingDark);_0.rotation.x=Math.PI/2,_0.position.set(0,-0.003,0),_0.receiveShadow=!0,Q0.add(_0),q.add(Q0);let c=G+Y-H,K0=(H+G+Y)/2,V0=new i(new S0(Z+Y,Y,c),Q.exteriorShell);V0.position.set(-Y/2,W+Y/2,K0-0.028),V0.castShadow=!0,V0.receiveShadow=!0,q.add(V0);let D0=new i(new p8(Z,G-H+0.02),Q.ceilingDark);D0.rotation.x=Math.PI/2,D0.position.set(0,W-0.003,(H+G)/2),D0.receiveShadow=!0,q.add(D0);let $0=new i(new S0(Z+Y+0.012,Y+0.006,0.036),Q.birch);$0.position.set(-Y/2,W+Y/2,G+Y-0.008),$0.castShadow=!0,$0.receiveShadow=!0,q.add($0);let R0=new K9;R0.moveTo(-(G+Y),W),R0.lineTo(-H,W),R0.lineTo(G,K),R0.lineTo(G,0),R0.lineTo(G+Y,0),R0.lineTo(G+Y,K+0.08),R0.lineTo(-(H-0.06),W+Y),R0.lineTo(-(G+Y),W+Y),R0.closePath();let b0=new T9(R0,{depth:0.032,bevelEnabled:!1});b0.rotateY(Math.PI/2);let T0=new i(b0,Q.birch);T0.position.set(N-0.004,0,0),T0.castShadow=!0,T0.receiveShadow=!0,q.add(T0);let s=new i(new S0(Z+Y,0.025,Y),Q.birchDarker);s.position.set(-Y/2,W+0.004,G+Y/2),q.add(s)}function gN(J,Q){let{length:Z,width:$}=b8,W=Z/2,K=$/2,H=new K8;H.name="CurvedStage",J.add(H);function Y(G,q,E,F,R){let D=new K9,O=40;D.moveTo(-W,-K),D.lineTo(-W,K);for(let _=0;_<=40;_++){let P=_/40,g=K-P*$,V=g/K,L=G+q*Math.cos(V*(Math.PI/2));D.lineTo(L,g)}D.closePath();let B=new T9(D,{depth:E,bevelEnabled:!1,curveSegments:32});B.rotateX(-Math.PI/2);let M=B.attributes.position,I=B.attributes.uv;for(let _=0;_<M.count;_++)I.setXY(_,(M.getX(_)+W)*0.18,(M.getZ(_)+K)*0.18);I.needsUpdate=!0;let S=new i(B,[R,Q.stepTrim]);return S.position.y=F,S.castShadow=!0,S.receiveShadow=!0,S}let X=Y(-2.42,0.42,0.2,0.001,Q.carpet);H.add(X);let U=Y(-2.82,0.4,0.21,0.201,Q.stageCarpet);H.add(U);function N(G,q,E){let F=[],R=36;for(let B=0;B<=36;B++){let M=B/36,I=-K+M*$,S=I/K,_=G+q*Math.cos(S*(Math.PI/2))+0.008;F.push(new w(_,E,I))}let D=new n9(F),O=new i(new o9(D,44,0.014,8,!1),Q.stepTrim);O.castShadow=!0,H.add(O)}N(-2.42,0.42,0.198),N(-2.82,0.4,0.408)}function CK(J){let Q=new K8,Z=new K9;Z.moveTo(0,0),Z.lineTo(0.42,0),Z.lineTo(0.42,0.11),Z.lineTo(0.14,0.34),Z.lineTo(0.02,0.32),Z.lineTo(0,0.22),Z.closePath();let $=new T9(Z,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});$.translate(-0.21,0,-0.31);let W=new i($,J.speakerBox);W.castShadow=!0,W.receiveShadow=!0,Q.add(W);let K=Math.atan2(0.23000000000000004,0.27999999999999997),H=Math.hypot(0.27999999999999997,0.23000000000000004),Y=new i(new S0(H*0.88,0.014,0.54),J.speakerGrille);Y.position.set(0.075,0.228,0),Y.rotation.z=-K,Y.castShadow=!0,Q.add(Y);let X=new S0(0.12,0.06,0.018);for(let U of[-1,1]){let N=new i(X,J.darkMetal);N.position.set(-0.02,0.13,U*0.315),Q.add(N)}return Q}function pN(J,Q){let $=CK(Q);$.position.set(-3.12,0.412,2.02),$.rotation.y=Math.PI+0.32,J.add($);let W=new n9([new w(-3.32,0.432,2.25),new w(-3.65,0.424,2.55),new w(-4.25,0.424,2.75),new w(-4.95,0.424,2.6),new w(-5.32,0.424,2.2)]),K=new i(new o9(W,28,0.011,6,!1),Q.pewMetal);K.castShadow=!0,J.add(K);let H=CK(Q);H.position.set(-3.08,0.412,-1.68),H.rotation.y=Math.PI-0.36,J.add(H)}function mN(J,Q){let Z=-b8.length/2,$=0.41,W=new K8;W.name="StageCurtains";function K(y,h,p){let u=Math.abs(h-y),l=Math.max(8,Math.floor(u/0.11)),a=p-0.41,j=new p8(u,a,l*4,2),e=j.attributes.position;for(let k0=0;k0<e.count;k0++){let _0=e.getX(k0),c=Math.sin(_0/u*l*Math.PI*2)*0.055;e.setZ(k0,c)}j.computeVertexNormals();let Q0=new i(j,Q.curtain);Q0.rotation.y=Math.PI/2,Q0.position.set(Z+0.11,0.41+a/2,(y+h)/2),Q0.castShadow=!0,Q0.receiveShadow=!0,W.add(Q0)}K(2.12,3.22,b8.height-0.04),K(-3.2,-1.78,b8.eaveHeight+0.55),J.add(W);let H=new K8;H.position.set(Z+0.095,1.98,1.52);let Y=new i(new S0(0.055,1.26,0.064),Q.crossMetal);Y.castShadow=!0,H.add(Y);let X=new i(new S0(0.055,0.064,0.74),Q.crossMetal);X.position.set(0,0.23,0),X.castShadow=!0,H.add(X);let U=new i(new S0(0.018,1.28,0.084),Q.crossGlow);U.position.set(-0.032,0,0),H.add(U);let N=new i(new S0(0.018,0.084,0.76),Q.crossGlow);N.position.set(-0.032,0.23,0),H.add(N),J.add(H);let G=-4.25,q=0.32,E=2.42,F=new K8;F.name="CeilingSuspendedTV",F.position.set(G,E,q);let R=b8.height-E,D=new i(new S0(0.24,0.024,0.24),Q.darkMetal);D.position.set(-0.08,R-0.014,0),F.add(D);let O=new N8(0.008,0.008,0.018,8);for(let y of[-0.08,0.08])for(let h of[-0.08,0.08]){let p=new i(O,Q.aluminum);p.position.set(-0.08+y,R-0.026,h),F.add(p)}let B=R*0.55,M=R-B+0.04,I=new i(new N8(0.026,0.026,B,14),Q.darkMetal);I.position.set(-0.08,R-B/2,0),I.castShadow=!0,F.add(I);let S=new i(new N8(0.034,0.034,0.05,14),Q.aluminum);S.position.set(-0.08,R-B,0),F.add(S);let _=new i(new N8(0.02,0.02,M,14),Q.darkMetal);_.position.set(-0.08,M/2-0.02,0),_.castShadow=!0,F.add(_);let P=new K8;P.rotation.z=-0.09,F.add(P);let g=new i(new S0(0.07,0.16,0.14),Q.darkMetal);g.position.set(-0.055,0,0),P.add(g);let V=new i(new S0(0.025,0.06,0.58),Q.darkMetal);V.position.set(-0.035,0,0),P.add(V);for(let y of[-0.24,0.24]){let h=new i(new S0(0.022,0.42,0.035),Q.darkMetal);h.position.set(-0.025,0,y),P.add(h)}let L=new i(new S0(0.048,0.78,1.36),Q.tvBezel);L.castShadow=!0,L.receiveShadow=!0,P.add(L);let T=new i(new p8(1.31,0.73),Q.tvScreen);return T.rotation.y=Math.PI/2,T.position.set(0.026,0,0),P.add(T),J.add(F),{glowMeshes:[U,N],crossPosition:H.position.clone()}}function dN(J,Q=0.018){let Z=new K8;Z.name="HalfCouplerClamp";let $=Q+0.017,W=0.046,K=new i(new i9(Q+0.009,0.011,10,22),J.aluminum);K.scale.set(1,1,1.85),K.castShadow=!0,Z.add(K);let H=new i(new S0(0.026,0.024,W),J.aluminum);H.position.set(-$-0.004,0,0),Z.add(H);let Y=new i(new N8(0.0055,0.0055,W+0.01,8),J.darkMetal);Y.rotation.x=Math.PI/2,Y.position.set(-$-0.008,0,0),Z.add(Y);let X=new i(new S0(0.032,0.028,W*0.85),J.aluminum);X.position.set($+0.006,0.004,0),Z.add(X);let U=new i(new N8(0.0055,0.0055,0.075,8),J.aluminum);U.rotation.z=Math.PI/2,U.position.set($+0.026,0.006,0),Z.add(U);let N=new i(new N8(0.013,0.013,0.02,12),J.darkMetal);N.rotation.z=Math.PI/2,N.position.set($+0.056,0.006,0),Z.add(N);let G=new i(new S0(0.014,0.068,0.018),J.darkMetal);G.position.set($+0.062,0.006,0),G.rotation.x=0.35,Z.add(G);let q=new i(new S0(0.034,0.026,0.042),J.aluminum);q.position.set(0,-$-0.004,0),Z.add(q);let E=0.11,F=new i(new N8(0.0095,0.0095,E,12),J.aluminum);F.position.set(0,-$-0.014-E/2,0),F.castShadow=!0,Z.add(F);let R=new i(new N8(0.013,0.013,0.012,12),J.darkMetal);return R.position.set(0,-$-0.022,0),Z.add(R),{group:Z,pinTipY:-$-0.014-E}}function lN(J,Q){let Z=new K8;Z.name="LightingTruss",J.add(Z);let $=-2.18,W=2.94,K=-1.92,H=2.18,Y=H-K,X=(K+H)/2,U=0.125,N=0.018,G=new N8(N,N,Y,10);G.rotateX(Math.PI/2);let q=[[-U,-U],[U,-U],[-U,U],[U,U]];for(let[V,L]of q){let T=new i(G,Q.aluminum);T.position.set($+V,W+L,X),T.castShadow=!0,Z.add(T)}let E=new w(0,1,0);function F(V,L,T=0.009){let y=new w().subVectors(L,V),h=y.length(),p=new i(new N8(T,T,h,6),Q.aluminum);p.position.copy(V).add(L).multiplyScalar(0.5),p.quaternion.setFromUnitVectors(E,y.normalize()),Z.add(p)}let R=15,D=Y/R;for(let V=0;V<=R;V++){let L=K+V*D;if(V===0||V===R||V%2===0){let T=new w($-U,W-U,L),y=new w($+U,W-U,L),h=new w($+U,W+U,L),p=new w($-U,W+U,L);F(T,y,0.011),F(y,h,0.011),F(h,p,0.011),F(p,T,0.011)}if(V<R){let T=L+D,y=V%2===0;F(new w($+U,W+(y?-U:U),L),new w($+U,W+(y?U:-U),T)),F(new w($-U,W+(y?U:-U),L),new w($-U,W+(y?-U:U),T)),F(new w($+(y?-U:U),W+U,L),new w($+(y?U:-U),W+U,T)),F(new w($+(y?U:-U),W-U,L),new w($+(y?-U:U),W-U,T))}}let O=[-1.58,0.15,1.88];for(let V of O){let L=b8.height-(W+U),T=new i(new N8(0.014,0.014,L,8),Q.darkMetal);T.position.set($,W+U+L/2,V),Z.add(T);let y=new i(new S0(0.18,0.025,0.18),Q.darkMetal);y.position.set($,b8.height-0.014,V),Z.add(y)}function B(V,L,T,y,h){let p=V/2,u=L/2,l=T/2,a=y/2,j=-h/2,e=h/2,Q0=[],k0=[];function _0(W0,C,L0,U0,w0=!1){if(Q0.push(...W0,...C,...L0,...W0,...L0,...U0),w0)k0.push(1,0,0,0,0,1,1,0,0,1,1,1);else k0.push(0,0,1,0,1,1,0,0,1,1,0,1)}let c=[-p,u,j],K0=[p,u,j],V0=[p,-u,j],D0=[-p,-u,j],$0=[-l,a,e],R0=[l,a,e],b0=[l,-a,e],T0=[-l,-a,e];_0(c,K0,R0,$0),_0(D0,c,$0,T0),_0(K0,V0,b0,R0),_0(b0,T0,D0,V0,!1);let s=new C8;return s.setAttribute("position",new e0(Q0,3)),s.setAttribute("uv",new e0(k0,2)),s.addGroup(0,18,0),s.addGroup(18,6,1),s.computeVertexNormals(),s}let M=B(0.24,0.22,0.94,0.48,0.44),I=[Q.softboxPlain,Q.softboxHood],S=new w(-4.05,1.32,0),_=[],P=[];function g(V,L=1){let T=$+L*U,y=W-U,h=new K8;h.position.set(T,y,V),Z.add(h);let{group:p,pinTipY:u}=dN(Q,N);if(L<0)p.rotation.y=Math.PI;h.add(p);let l=y+u-0.16,a=new w(T,l,V),j=new w().subVectors(S,a),e=Math.hypot(j.x,j.z),Q0=Math.atan2(j.x,j.z),k0=Math.atan2(-j.y,e),_0=new K8;_0.position.set(0,u,0),_0.rotation.y=Q0,h.add(_0);let c=new i(new N8(0.019,0.022,0.072,14),Q.darkMetal);c.position.set(0,0.018,0),_0.add(c);let K0=new i(new N8(0.005,0.005,0.045,8),Q.aluminum);K0.rotation.z=Math.PI/2,K0.position.set(0.024,0.022,0),_0.add(K0);let V0=new i(new S0(0.012,0.036,0.014),Q.darkMetal);V0.position.set(0.046,0.022,0),_0.add(V0);let D0=new i(new S0(0.31,0.026,0.034),Q.darkMetal);D0.position.set(0,-0.022,0),D0.castShadow=!0,_0.add(D0);for(let Z0 of[-1,1]){let v0=new i(new S0(0.024,0.165,0.034),Q.darkMetal);v0.position.set(Z0*0.145,-0.095,0),v0.castShadow=!0,_0.add(v0);let q0=new i(new N8(0.024,0.024,0.02,14),Q.aluminum);if(q0.rotation.z=Math.PI/2,q0.position.set(Z0*0.164,-0.16,0),_0.add(q0),Z0===1){let C0=new i(new S0(0.014,0.068,0.018),Q.darkMetal);C0.position.set(0.18,-0.175,-0.018),C0.rotation.x=0.5,_0.add(C0)}}let $0=new K8;$0.position.set(0,-0.16,0),$0.rotation.x=k0,_0.add($0);let R0=new i(new N8(0.11,0.118,0.28,18),Q.darkMetal);R0.rotation.x=Math.PI/2,R0.position.set(0,0,-0.02),R0.castShadow=!0,$0.add(R0);let b0=new i(new N8(0.125,0.125,0.04,18),Q.aluminum);b0.rotation.x=Math.PI/2,b0.position.set(0,0,0.11),$0.add(b0);let T0=new i(new N8(0.082,0.102,0.055,16),Q.aluminum);T0.rotation.x=Math.PI/2,T0.position.set(0,0,-0.175),$0.add(T0);let s=new i(new i9(0.052,0.008,8,16,Math.PI),Q.darkMetal);s.position.set(0,0.095,-0.11),s.rotation.y=Math.PI/2,$0.add(s);let W0=new i(M,I);W0.position.set(0,0,0.34),W0.castShadow=!0,$0.add(W0);let C=new i(new p8(0.88,0.43),Q.softboxDiffuser);C.position.set(0,0,0.545),$0.add(C),_.push(C);let L0=new n9([new w(-L*U*0.2,2*U,0.08),new w(0.06*L,U,0.11),new w(0.08*L,-0.06,0.05),new w(0,u-0.03,0)]),U0=new i(new o9(L0,18,0.0038,6,!1),Q.aluminum);h.add(U0);let w0=j.clone().normalize();P.push(a.clone().addScaledVector(w0,0.56))}return g(1.58,1),g(-1.42,-1),{diffuserMeshes:_,lampPositions:P,stageAimCenter:S}}function uN(J,Q){let Z=new K8;Z.name="SuspendedPASpeakers",J.add(Z);function $(){let H=new K8,Y=new i(new S0(0.54,0.44,0.6),Q.paCabinet);Y.castShadow=!0,Y.receiveShadow=!0,H.add(Y);let X=new i(new S0(0.04,0.38,0.54),Q.darkMetal);X.position.set(0.27,0,0),H.add(X);let U=new i(new i9(0.14,0.018,12,24),Q.paCone);U.rotation.y=Math.PI/2,U.position.set(0.295,-0.01,-0.09),H.add(U);let N=new i(new N8(0.135,0.042,0.055,20),Q.paCone);N.rotation.z=-Math.PI/2,N.position.set(0.27,-0.01,-0.09),H.add(N);let G=new i(new GJ(0.045,14,10),Q.darkMetal);G.scale.set(0.5,1,1),G.position.set(0.26,-0.01,-0.09),H.add(G);let q=new i(new S0(0.05,0.15,0.15),Q.paCone);q.position.set(0.285,0.04,0.15),H.add(q);let E=new i(new N8(0.018,0.018,0.42,10),Q.darkMetal);E.position.set(0,0.38,0),H.add(E);let F=new i(new S0(0.18,0.024,0.18),Q.darkMetal);return F.position.set(0,0.56,0),H.add(F),H}let W=$();W.position.set(-4.25,2.98,1.84),W.rotation.z=-0.2,W.rotation.y=-0.22,Z.add(W);let K=$();K.position.set(-4.25,2.98,-1.18),K.rotation.z=-0.2,K.rotation.y=0.22,Z.add(K)}function cN(J,Q){let Z=new K8;Z.name="CeilingLEDs",J.add(Z);let $=[],W=[{x:-2.4,z:0.72,len:1.15},{x:-0.2,z:0.22,len:1.18},{x:2.35,z:-0.22,len:1.25},{x:-3.2,z:2.05,len:0.95}];for(let K of W){let H=new K8;H.position.set(K.x,b8.height-0.032,K.z);let Y=new i(new S0(K.len+0.08,0.028,0.09),Q.darkMetal);Y.position.y=0.014,H.add(Y);let X=new i(new S0(K.len,0.028,0.068),Q.ledTube);X.position.y=-0.008,H.add(X),$.push(X);for(let U of[-1,1]){let N=new i(new S0(0.03,0.04,0.094),Q.aluminum);N.position.set(U*(K.len/2+0.02),0.004,0),H.add(N)}Z.add(H)}return{tubeMeshes:$,fixturePositions:W}}function sN(J,Q=0){let Z=new K8,$=2.28,W=0.45,K=0.42,H=0.032,Y=new i(new S0(0.42,0.055,2.28),J.pewSeat);Y.position.set(0,0.45,0),Y.castShadow=!0,Y.receiveShadow=!0,Z.add(Y);let X=new i(new S0(0.39,0.016,2.25),J.pewSeat);X.position.set(0,0.481,0),Z.add(X);let U=-0.17,N=new K8;N.position.set(0.245,0.72,0),N.rotation.z=U;let G=J.pewWood,q=new S0(0.036,0.165,2.2399999999999998),E=new S0(0.036,0.155,2.2399999999999998);for(let B of[q,E]){let M=B.attributes.uv;for(let I=0;I<M.count;I++)M.setXY(I,M.getX(I)+Q*0.17,M.getY(I)+Q*0.23);M.needsUpdate=!0}let F=new i(q,G);F.position.set(0,0.095,0),F.castShadow=!0,F.receiveShadow=!0,N.add(F);let R=new i(E,G);R.position.set(0,-0.085,0),R.castShadow=!0,R.receiveShadow=!0,N.add(R);for(let B of[-1.1219999999999999,1.1219999999999999]){let M=new i(new S0(0.044,0.44,0.03),J.pewMetal);M.position.set(0.004,-0.02,B),M.castShadow=!0,N.add(M)}Z.add(N);let D=[-1.0799999999999998,0,1.0799999999999998];for(let B of D){let M=new i(new S0(0.032,0.45,0.032),J.pewMetal);M.position.set(-0.16999999999999998,0.225,B),M.castShadow=!0,Z.add(M);let I=new i(new S0(0.032,0.47000000000000003,0.032),J.pewMetal);I.position.set(0.19,0.225,B),I.rotation.z=-0.08,I.castShadow=!0,Z.add(I);let S=new i(new S0(0.39999999999999997,0.032,0.032),J.pewMetal);S.position.set(0.01,0.41200000000000003,B),Z.add(S);let _=new i(new S0(0.39999999999999997,0.022,0.022),J.pewMetal);_.position.set(0.01,0.14,B),Z.add(_)}let O=new i(new S0(0.024,0.024,2.1599999999999997),J.pewMetal);return O.position.set(0.04,0.14,0),Z.add(O),Z}function nN(J,Q){let Z=new K8;Z.name="SeatingPews",J.add(Z);let $=7,W=-1.42,K=0.96,H=[1.58,-1.58],Y=0;for(let X=0;X<$;X++){let U=W+X*K;for(let N=0;N<H.length;N++){let G=sN(Q,Y++);G.position.set(U,0.002,H[N]),Z.add(G)}}}function iN(J,Q,Z,$,W){let K=new B7(14477024,1975840,0.42);J.add(K);let H=new qJ(16774374,1.35);H.position.set(9.5,11.5,10.5),H.castShadow=!0,H.shadow.mapSize.set(2048,2048),H.shadow.camera.near=2,H.shadow.camera.far=34,H.shadow.camera.left=-9.5,H.shadow.camera.right=9.5,H.shadow.camera.top=9.5,H.shadow.camera.bottom=-9.5,H.shadow.bias=-0.0004,H.shadow.normalBias=0.025,J.add(H);let Y=new qJ(13359332,0.36);Y.position.set(-8,6.5,-9),J.add(Y);let X=[],U=Z.stageAimCenter||new w(-4.05,1,0);Z.lampPositions.forEach((E)=>{let F=new C7(16773596,28,12,Math.PI/3,0.65,1.45);F.position.copy(E),F.target.position.set(U.x,0.65,U.z),F.castShadow=!0,F.shadow.mapSize.set(1024,1024),F.shadow.bias=-0.0006,F.shadow.normalBias=0.02,Q.add(F),Q.add(F.target),X.push(F)});let N=[],G=[{x:-1.4,y:b8.height-0.22,z:0.6,intensity:11.5},{x:0.7,y:b8.height-0.22,z:0.15,intensity:13.5},{x:3.1,y:b8.height-0.22,z:-0.1,intensity:12},{x:1.5,y:b8.height-0.25,z:1.85,intensity:7.5}];for(let E of G){let F=new t9(16185596,E.intensity,13.5,1.6);F.position.set(E.x,E.y,E.z),F.userData.baseIntensity=E.intensity,Q.add(F),N.push(F)}let q=new t9(14477536,2.8,3.6,1.8);return q.position.set(W.crossPosition.x+0.35,W.crossPosition.y+0.15,W.crossPosition.z),Q.add(q),{hemiLight:K,studioKey:H,studioRim:Y,softboxLights:X,ceilingLights:N,crossLight:q}}var gZ={hero:{pos:new w(12.2,3.05,11.9),target:new w(-0.2,1.38,-0.25)},stage:{pos:new w(2.35,1.92,2.75),target:new w(-4.15,1.55,0.3)},audience:{pos:new w(4.4,1.52,0.35),target:new w(-4.2,1.55,0.2)},truss:{pos:new w(1.15,2.75,2.85),target:new w(-2.65,2.68,0.15)},top:{pos:new w(1.5,13,5.4),target:new w(-0.3,0.5,0)},rear:{pos:new w(11.4,3.4,-6.2),target:new w(-0.6,1.2,0.1)}},f7={studio:{exposure:1.08,envIntensity:0.34,hemi:0.44,studioKey:1.38,studioRim:0.38,softboxMult:1,ceilingMult:1,crossMult:1},worship:{exposure:0.98,envIntensity:0.18,hemi:0.2,studioKey:0.58,studioRim:0.24,softboxMult:1.45,ceilingMult:0.28,crossMult:1.8},inspect:{exposure:1.28,envIntensity:0.62,hemi:0.82,studioKey:1.95,studioRim:0.72,softboxMult:1.15,ceilingMult:1.35,crossMult:1.1}};function pZ(J){let Q=document.getElementById("error-banner"),Z=document.getElementById("loading-overlay");if(Z)Z.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function wK(){let J=document.getElementById("scene-canvas");if(!J){pZ("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let Q;try{Q=new yZ({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1})}catch(j){pZ(`Ваш браузер не поддерживает WebGL: ${j?.message||j}`);return}Q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Q.setSize(window.innerWidth,window.innerHeight),Q.outputColorSpace=_6,Q.toneMapping=rJ,Q.toneMappingExposure=f7.studio.exposure,Q.shadowMap.enabled=!0,Q.shadowMap.type=lJ,Q.shadowMap.autoUpdate=!1,Q.shadowMap.needsUpdate=!0;let Z=new A6;Z.background=new i0(723981),Z.fog=new HJ(723981,0.022);let $=new FJ(Q),W=$.fromScene(new xZ,0.04).texture;Z.environment=W,Z.environmentIntensity=f7.studio.envIntensity,$.dispose();let K=new I8(33,window.innerWidth/window.innerHeight,0.1,120);K.position.copy(gZ.hero.pos);let H=new hZ(K,J);H.target.copy(gZ.hero.target),H.enableDamping=!0,H.dampingFactor=0.08,H.rotateSpeed=0.72,H.zoomSpeed=0.85,H.panSpeed=0.7,H.minDistance=2.4,H.maxDistance=28,H.maxPolarAngle=Math.PI*0.495,H.autoRotate=!1,H.autoRotateSpeed=0.55,H.update();let Y=_K(Z),X="studio",U=!0,N=!0,G=!0,q=null,E=null,F=!1,R=0,D=new w,O=new w;function B(j=2){if(R=Math.max(R,j),E===null)E=requestAnimationFrame(a)}function M(j){let e=gZ[j];if(!e)return;q={startTime:performance.now(),duration:750,fromPos:K.position.clone(),toPos:e.pos.clone(),fromTarget:H.target.clone(),toTarget:e.target.clone()},B(4)}function I(){let j=f7[X]||f7.studio;Q.toneMappingExposure=j.exposure,Z.environmentIntensity=j.envIntensity,Y.lights.hemiLight.intensity=j.hemi,Y.lights.studioKey.intensity=j.studioKey,Y.lights.studioRim.intensity=j.studioRim,Y.lights.softboxLights.forEach((e)=>{e.intensity=N?26*j.softboxMult:0}),Y.materials.softboxDiffuser.emissiveIntensity=N?2.2*j.softboxMult:0.04,Y.lights.ceilingLights.forEach((e)=>{e.intensity=U?e.userData.baseIntensity*j.ceilingMult:0}),Y.materials.ledTube.emissiveIntensity=U?3.4*Math.max(0.45,j.ceilingMult):0.06,Y.lights.crossLight.intensity=G?2.8*j.crossMult:0,Y.materials.crossGlow.emissiveIntensity=G?0.9*j.crossMult:0,Q.shadowMap.needsUpdate=!0,B(2)}I(),H.addEventListener("start",()=>{q=null,F=!0,B(4)}),H.addEventListener("end",()=>{F=!1,B(10)}),H.addEventListener("change",()=>{B(2)});let S=document.querySelectorAll("[data-camera]");S.forEach((j)=>{j.addEventListener("click",()=>{let e=j.getAttribute("data-camera");S.forEach((Q0)=>Q0.classList.toggle("active",Q0===j)),M(e)})});let _=document.querySelectorAll("[data-mood]");_.forEach((j)=>{j.addEventListener("click",()=>{X=j.getAttribute("data-mood")||"studio",_.forEach((e)=>e.classList.toggle("active",e===j)),I()})});let P=document.getElementById("toggle-ceiling");if(P)P.addEventListener("change",(j)=>{U=j.target.checked,I()});let g=document.getElementById("toggle-softboxes");if(g)g.addEventListener("change",(j)=>{N=j.target.checked,I()});let V=document.getElementById("toggle-cross-glow");if(V)V.addEventListener("change",(j)=>{G=j.target.checked,I()});let L=document.getElementById("toggle-autorotate");if(L)L.addEventListener("change",(j)=>{if(H.autoRotate=j.target.checked,H.autoRotate)B(2)});let T=document.getElementById("btn-reset");if(T)T.addEventListener("click",()=>{S.forEach((j)=>j.classList.toggle("active",j.getAttribute("data-camera")==="hero")),M("hero")});let y=document.getElementById("btn-toggle-panel"),h=document.getElementById("control-panel");if(y&&h)y.addEventListener("click",()=>{let j=h.classList.toggle("is-collapsed");y.setAttribute("aria-expanded",String(!j))});J.addEventListener("webglcontextlost",(j)=>{if(j.preventDefault(),E!==null)cancelAnimationFrame(E),E=null;pZ("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function p(){let{innerWidth:j,innerHeight:e}=window;K.aspect=j/e,K.updateProjectionMatrix(),Q.setSize(j,e),B(2)}window.addEventListener("resize",p);function u(j){return 1-Math.pow(1-j,3)}let l=!1;function a(j){if(E=null,q){let Q0=Math.min(1,(j-q.startTime)/q.duration),k0=u(Q0);if(K.position.lerpVectors(q.fromPos,q.toPos,k0),H.target.lerpVectors(q.fromTarget,q.toTarget,k0),Q0>=1)q=null}if(D.copy(K.position),O.copy(H.target),H.update(),Q.render(Z,K),!l){l=!0;let Q0=document.getElementById("loading-overlay");if(Q0)Q0.classList.add("is-hidden")}let e=D.distanceToSquared(K.position)>0.0000001||O.distanceToSquared(H.target)>0.0000001;if(R>0)R-=1;if(q||H.autoRotate||F||e||R>0)E=requestAnimationFrame(a)}B(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",wK);else wK();

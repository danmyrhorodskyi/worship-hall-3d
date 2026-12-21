var R$="172",w9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},M$=0,NQ=1,k$=2;var GQ=1,uJ=2,$9=3,F6=0,y8=1,b8=2,A9=0,o6=1,qQ=2,EQ=3,DQ=4,V$=5,R6=100,L$=101,z$=102,B$=103,I$=104,C$=200,w$=201,_$=202,A$=203,P$=204,T$=205,S$=206,j$=207,y$=208,f$=209,v$=210,b$=211,h$=212,x$=213,g$=214,cJ=0,sJ=1,nJ=2,a6=3,iJ=4,oJ=5,aJ=6,rJ=7,p$=0,m$=1,d$=2,O9=0,l$=1,u$=2,c$=3,tJ=4,s$=5,n$=6,i$=7;var M6=301,g9=302,eJ=303,J7=304,r6=306,t6=1000,o$=1001,a$=1002,k6=1003,r$=1004;var e6=1005;var p9=1006,Q7=1007;var V6=1008;var P9=1009,t$=1010,e$=1011,JJ=1012,OQ=1013,L6=1014,T9=1015,QJ=1016,FQ=1017,RQ=1018,z6=1020,JW=35902,QW=1021,ZW=1022,W9=1023,$W=1024,WW=1025,Z7=1026,ZJ=1027,KW=1028,MQ=1029,HW=1030,kQ=1031;var VQ=1033,$7=33776,W7=33777,K7=33778,H7=33779,LQ=35840,zQ=35841,BQ=35842,IQ=35843,CQ=36196,wQ=37492,_Q=37496,AQ=37808,PQ=37809,TQ=37810,SQ=37811,jQ=37812,yQ=37813,fQ=37814,vQ=37815,bQ=37816,hQ=37817,xQ=37818,gQ=37819,pQ=37820,mQ=37821,Y7=36492,dQ=36494,lQ=36495,YW=36283,uQ=36284,cQ=36285,sQ=36286;var UW=3201;var XW=0,NW=1,m9="",B6="srgb",$J="srgb-linear",nQ="linear",Y8="srgb";var GW=512,qW=513,EW=514,iQ=515,DW=516,OW=517,FW=518,RW=519;var oQ="300 es",MW=2000;class F9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let Z=this._listeners;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let $=this._listeners[J];if($!==void 0){let W=$.indexOf(Q);if(W!==-1)$.splice(W,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let Z=this._listeners[J.type];if(Z!==void 0){J.target=this;let $=Z.slice(0);for(let W=0,K=$.length;W<K;W++)$[W].call(this,J);J.target=null}}}var w8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sZ=1234567,m6=Math.PI/180,h9=180/Math.PI;function d9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(w8[J&255]+w8[J>>8&255]+w8[J>>16&255]+w8[J>>24&255]+"-"+w8[Q&255]+w8[Q>>8&255]+"-"+w8[Q>>16&15|64]+w8[Q>>24&255]+"-"+w8[Z&63|128]+w8[Z>>8&255]+"-"+w8[Z>>16&255]+w8[Z>>24&255]+w8[$&255]+w8[$>>8&255]+w8[$>>16&255]+w8[$>>24&255]).toLowerCase()}function u0(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function aQ(J,Q){return(J%Q+Q)%Q}function yK(J,Q,Z,$,W){return $+(J-Q)*(W-$)/(Z-Q)}function fK(J,Q,Z){if(J!==Q)return(Z-J)/(Q-J);else return 0}function d6(J,Q,Z){return(1-Z)*J+Z*Q}function vK(J,Q,Z,$){return d6(J,Q,1-Math.exp(-Z*$))}function bK(J,Q=1){return Q-Math.abs(aQ(J,Q*2)-Q)}function hK(J,Q,Z){if(J<=Q)return 0;if(J>=Z)return 1;return J=(J-Q)/(Z-Q),J*J*(3-2*J)}function xK(J,Q,Z){if(J<=Q)return 0;if(J>=Z)return 1;return J=(J-Q)/(Z-Q),J*J*J*(J*(J*6-15)+10)}function gK(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function pK(J,Q){return J+Math.random()*(Q-J)}function mK(J){return J*(0.5-Math.random())}function dK(J){if(J!==void 0)sZ=J;let Q=sZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function lK(J){return J*m6}function uK(J){return J*h9}function cK(J){return(J&J-1)===0&&J!==0}function sK(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function nK(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function iK(J,Q,Z,$,W){let{cos:K,sin:Y}=Math,H=K(Z/2),X=Y(Z/2),U=K((Q+$)/2),N=Y((Q+$)/2),G=K((Q-$)/2),q=Y((Q-$)/2),E=K(($-Q)/2),F=Y(($-Q)/2);switch(W){case"XYX":J.set(H*N,X*G,X*q,H*U);break;case"YZY":J.set(X*q,H*N,X*G,H*U);break;case"ZXZ":J.set(X*G,X*q,H*N,H*U);break;case"XZX":J.set(H*N,X*F,X*E,H*U);break;case"YXY":J.set(X*E,H*N,X*F,H*U);break;case"ZYZ":J.set(X*F,X*E,H*N,H*U);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function E6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function j8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var rQ={DEG2RAD:m6,RAD2DEG:h9,generateUUID:d9,clamp:u0,euclideanModulo:aQ,mapLinear:yK,inverseLerp:fK,lerp:d6,damp:vK,pingpong:bK,smoothstep:hK,smootherstep:xK,randInt:gK,randFloat:pK,randFloatSpread:mK,seededRandom:dK,degToRad:lK,radToDeg:uK,isPowerOfTwo:cK,ceilPowerOfTwo:sK,floorPowerOfTwo:nK,setQuaternionFromProperEuler:iK,normalize:j8,denormalize:E6};class X0{constructor(J=0,Q=0){X0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,$=J.elements;return this.x=$[0]*Q+$[3]*Z+$[6],this.y=$[1]*Q+$[4]*Z+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(u0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(u0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),$=Math.sin(Q),W=this.x-J.x,K=this.y-J.y;return this.x=W*Z-K*$+J.x,this.y=W*$+K*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class m0{constructor(J,Q,Z,$,W,K,Y,H,X){if(m0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,$,W,K,Y,H,X)}set(J,Q,Z,$,W,K,Y,H,X){let U=this.elements;return U[0]=J,U[1]=$,U[2]=Y,U[3]=Q,U[4]=W,U[5]=H,U[6]=Z,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,$=Q.elements,W=this.elements,K=Z[0],Y=Z[3],H=Z[6],X=Z[1],U=Z[4],N=Z[7],G=Z[2],q=Z[5],E=Z[8],F=$[0],R=$[3],D=$[6],O=$[1],B=$[4],M=$[7],C=$[2],S=$[5],w=$[8];return W[0]=K*F+Y*O+H*C,W[3]=K*R+Y*B+H*S,W[6]=K*D+Y*M+H*w,W[1]=X*F+U*O+N*C,W[4]=X*R+U*B+N*S,W[7]=X*D+U*M+N*w,W[2]=G*F+q*O+E*C,W[5]=G*R+q*B+E*S,W[8]=G*D+q*M+E*w,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],W=J[3],K=J[4],Y=J[5],H=J[6],X=J[7],U=J[8];return Q*K*U-Q*Y*X-Z*W*U+Z*Y*H+$*W*X-$*K*H}invert(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],W=J[3],K=J[4],Y=J[5],H=J[6],X=J[7],U=J[8],N=U*K-Y*X,G=Y*H-U*W,q=X*W-K*H,E=Q*N+Z*G+$*q;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/E;return J[0]=N*F,J[1]=($*X-U*Z)*F,J[2]=(Y*Z-$*K)*F,J[3]=G*F,J[4]=(U*Q-$*H)*F,J[5]=($*W-Y*Q)*F,J[6]=q*F,J[7]=(Z*H-X*Q)*F,J[8]=(K*Q-Z*W)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,$,W,K,Y){let H=Math.cos(W),X=Math.sin(W);return this.set(Z*H,Z*X,-Z*(H*K+X*Y)+K+J,-$*X,$*H,-$*(-X*K+H*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply(h7.makeScale(J,Q)),this}rotate(J){return this.premultiply(h7.makeRotation(-J)),this}translate(J,Q){return this.premultiply(h7.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let $=0;$<9;$++)if(Q[$]!==Z[$])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var h7=new m0;function tQ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function c6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function kW(){let J=c6("canvas");return J.style.display="block",J}var nZ={};function l9(J){if(J in nZ)return;nZ[J]=!0,console.warn(J)}function VW(J,Q,Z){return new Promise(function($,W){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(K,Z);break;default:$()}}setTimeout(K,Z)})}function LW(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function zW(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var iZ=new m0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),oZ=new m0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function oK(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,K,Y){if(this.enabled===!1||K===Y||!K||!Y)return W;if(this.spaces[K].transfer==="srgb")W.r=E9(W.r),W.g=E9(W.g),W.b=E9(W.b);if(this.spaces[K].primaries!==this.spaces[Y].primaries)W.applyMatrix3(this.spaces[K].toXYZ),W.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")W.r=O6(W.r),W.g=O6(W.g),W.b=O6(W.b);return W},fromWorkingColorSpace:function(W,K){return this.convert(W,this.workingColorSpace,K)},toWorkingColorSpace:function(W,K){return this.convert(W,K,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getLuminanceCoefficients:function(W,K=this.workingColorSpace){return W.fromArray(this.spaces[K].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,K,Y){return W.copy(this.spaces[K].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],$=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:$,transfer:"linear",toXYZ:iZ,fromXYZ:oZ,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:$,transfer:"srgb",toXYZ:iZ,fromXYZ:oZ,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var a0=oK();function E9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function O6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var Q6;class eQ{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(Q6===void 0)Q6=c6("canvas");Q6.width=J.width,Q6.height=J.height;let Z=Q6.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);Q=Q6}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=c6("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let $=Z.getImageData(0,0,J.width,J.height),W=$.data;for(let K=0;K<W.length;K++)W[K]=E9(W[K]/255)*255;return Z.putImageData($,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(E9(Q[Z]/255)*255);else Q[Z]=E9(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var aK=0;class U7{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:aK++}),this.uuid=d9(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},$=this.data;if($!==null){let W;if(Array.isArray($)){W=[];for(let K=0,Y=$.length;K<Y;K++)if($[K].isDataTexture)W.push(x7($[K].image));else W.push(x7($[K]))}else W=x7($);Z.url=W}if(!Q)J.images[this.uuid]=Z;return Z}}function x7(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return eQ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var rK=0;class A8 extends F9{constructor(J=A8.DEFAULT_IMAGE,Q=A8.DEFAULT_MAPPING,Z=1001,$=1001,W=1006,K=1008,Y=1023,H=1009,X=A8.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:rK++}),this.uuid=d9(),this.name="",this.source=new U7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=$,this.magFilter=W,this.minFilter=K,this.anisotropy=X,this.format=Y,this.internalFormat=null,this.type=H,this.offset=new X0(0,0),this.repeat=new X0(1,1),this.center=new X0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new m0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}A8.DEFAULT_IMAGE=null;A8.DEFAULT_MAPPING=300;A8.DEFAULT_ANISOTROPY=1;class W8{constructor(J=0,Q=0,Z=0,$=1){W8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=Z,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,$){return this.x=J,this.y=Q,this.z=Z,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,$=this.z,W=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*Z+K[8]*$+K[12]*W,this.y=K[1]*Q+K[5]*Z+K[9]*$+K[13]*W,this.z=K[2]*Q+K[6]*Z+K[10]*$+K[14]*W,this.w=K[3]*Q+K[7]*Z+K[11]*$+K[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,$,W,K=0.01,Y=0.1,H=J.elements,X=H[0],U=H[4],N=H[8],G=H[1],q=H[5],E=H[9],F=H[2],R=H[6],D=H[10];if(Math.abs(U-G)<0.01&&Math.abs(N-F)<0.01&&Math.abs(E-R)<0.01){if(Math.abs(U+G)<0.1&&Math.abs(N+F)<0.1&&Math.abs(E+R)<0.1&&Math.abs(X+q+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(X+1)/2,M=(q+1)/2,C=(D+1)/2,S=(U+G)/4,w=(N+F)/4,P=(E+R)/4;if(B>M&&B>C)if(B<0.01)Z=0,$=0.707106781,W=0.707106781;else Z=Math.sqrt(B),$=S/Z,W=w/Z;else if(M>C)if(M<0.01)Z=0.707106781,$=0,W=0.707106781;else $=Math.sqrt(M),Z=S/$,W=P/$;else if(C<0.01)Z=0.707106781,$=0.707106781,W=0;else W=Math.sqrt(C),Z=w/W,$=P/W;return this.set(Z,$,W,Q),this}let O=Math.sqrt((R-E)*(R-E)+(N-F)*(N-F)+(G-U)*(G-U));if(Math.abs(O)<0.001)O=1;return this.x=(R-E)/O,this.y=(N-F)/O,this.z=(G-U)/O,this.w=Math.acos((X+q+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this.z=u0(this.z,J.z,Q.z),this.w=u0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this.z=u0(this.z,J,Q),this.w=u0(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(u0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class JZ extends F9{constructor(J=1,Q=1,Z={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new W8(0,0,J,Q),this.scissorTest=!1,this.viewport=new W8(0,0,J,Q);let $={width:J,height:Q,depth:1};Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Z);let W=new A8($,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace);W.flipY=!1,W.generateMipmaps=Z.generateMipmaps,W.internalFormat=Z.internalFormat,this.textures=[];let K=Z.count;for(let Y=0;Y<K;Y++)this.textures[Y]=W.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let $=0,W=this.textures.length;$<W;$++)this.textures[$].image.width=J,this.textures[$].image.height=Q,this.textures[$].image.depth=Z;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Z=0,$=J.textures.length;Z<$;Z++)this.textures[Z]=J.textures[Z].clone(),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new U7(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class R9 extends JZ{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class X7 extends A8{constructor(J=null,Q=1,Z=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class QZ extends A8{constructor(J=null,Q=1,Z=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class e8{constructor(J=0,Q=0,Z=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=$}static slerpFlat(J,Q,Z,$,W,K,Y){let H=Z[$+0],X=Z[$+1],U=Z[$+2],N=Z[$+3],G=W[K+0],q=W[K+1],E=W[K+2],F=W[K+3];if(Y===0){J[Q+0]=H,J[Q+1]=X,J[Q+2]=U,J[Q+3]=N;return}if(Y===1){J[Q+0]=G,J[Q+1]=q,J[Q+2]=E,J[Q+3]=F;return}if(N!==F||H!==G||X!==q||U!==E){let R=1-Y,D=H*G+X*q+U*E+N*F,O=D>=0?1:-1,B=1-D*D;if(B>Number.EPSILON){let C=Math.sqrt(B),S=Math.atan2(C,D*O);R=Math.sin(R*S)/C,Y=Math.sin(Y*S)/C}let M=Y*O;if(H=H*R+G*M,X=X*R+q*M,U=U*R+E*M,N=N*R+F*M,R===1-Y){let C=1/Math.sqrt(H*H+X*X+U*U+N*N);H*=C,X*=C,U*=C,N*=C}}J[Q]=H,J[Q+1]=X,J[Q+2]=U,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,Z,$,W,K){let Y=Z[$],H=Z[$+1],X=Z[$+2],U=Z[$+3],N=W[K],G=W[K+1],q=W[K+2],E=W[K+3];return J[Q]=Y*E+U*N+H*q-X*G,J[Q+1]=H*E+U*G+X*N-Y*q,J[Q+2]=X*E+U*q+Y*G-H*N,J[Q+3]=U*E-Y*N-H*G-X*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,$){return this._x=J,this._y=Q,this._z=Z,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:$,_z:W,_order:K}=J,Y=Math.cos,H=Math.sin,X=Y(Z/2),U=Y($/2),N=Y(W/2),G=H(Z/2),q=H($/2),E=H(W/2);switch(K){case"XYZ":this._x=G*U*N+X*q*E,this._y=X*q*N-G*U*E,this._z=X*U*E+G*q*N,this._w=X*U*N-G*q*E;break;case"YXZ":this._x=G*U*N+X*q*E,this._y=X*q*N-G*U*E,this._z=X*U*E-G*q*N,this._w=X*U*N+G*q*E;break;case"ZXY":this._x=G*U*N-X*q*E,this._y=X*q*N+G*U*E,this._z=X*U*E+G*q*N,this._w=X*U*N-G*q*E;break;case"ZYX":this._x=G*U*N-X*q*E,this._y=X*q*N+G*U*E,this._z=X*U*E-G*q*N,this._w=X*U*N+G*q*E;break;case"YZX":this._x=G*U*N+X*q*E,this._y=X*q*N+G*U*E,this._z=X*U*E-G*q*N,this._w=X*U*N-G*q*E;break;case"XZY":this._x=G*U*N-X*q*E,this._y=X*q*N-G*U*E,this._z=X*U*E+G*q*N,this._w=X*U*N+G*q*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,$=Math.sin(Z);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],$=Q[4],W=Q[8],K=Q[1],Y=Q[5],H=Q[9],X=Q[2],U=Q[6],N=Q[10],G=Z+Y+N;if(G>0){let q=0.5/Math.sqrt(G+1);this._w=0.25/q,this._x=(U-H)*q,this._y=(W-X)*q,this._z=(K-$)*q}else if(Z>Y&&Z>N){let q=2*Math.sqrt(1+Z-Y-N);this._w=(U-H)/q,this._x=0.25*q,this._y=($+K)/q,this._z=(W+X)/q}else if(Y>N){let q=2*Math.sqrt(1+Y-Z-N);this._w=(W-X)/q,this._x=($+K)/q,this._y=0.25*q,this._z=(H+U)/q}else{let q=2*Math.sqrt(1+N-Z-Y);this._w=(K-$)/q,this._x=(W+X)/q,this._y=(H+U)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<Number.EPSILON)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(u0(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let $=Math.min(1,Q/Z);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:$,_z:W,_w:K}=J,Y=Q._x,H=Q._y,X=Q._z,U=Q._w;return this._x=Z*U+K*Y+$*X-W*H,this._y=$*U+K*H+W*Y-Z*X,this._z=W*U+K*X+Z*H-$*Y,this._w=K*U-Z*Y-$*H-W*X,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let Z=this._x,$=this._y,W=this._z,K=this._w,Y=K*J._w+Z*J._x+$*J._y+W*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=K,this._x=Z,this._y=$,this._z=W,this;let H=1-Y*Y;if(H<=Number.EPSILON){let q=1-Q;return this._w=q*K+Q*this._w,this._x=q*Z+Q*this._x,this._y=q*$+Q*this._y,this._z=q*W+Q*this._z,this.normalize(),this}let X=Math.sqrt(H),U=Math.atan2(X,Y),N=Math.sin((1-Q)*U)/X,G=Math.sin(Q*U)/X;return this._w=K*N+this._w*G,this._x=Z*N+this._x*G,this._y=$*N+this._y*G,this._z=W*N+this._z*G,this._onChangeCallback(),this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),$=Math.sqrt(1-Z),W=Math.sqrt(Z);return this.set($*Math.sin(J),$*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class _{constructor(J=0,Q=0,Z=0){_.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(aZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(aZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,$=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*Z+W[6]*$,this.y=W[1]*Q+W[4]*Z+W[7]*$,this.z=W[2]*Q+W[5]*Z+W[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,$=this.z,W=J.elements,K=1/(W[3]*Q+W[7]*Z+W[11]*$+W[15]);return this.x=(W[0]*Q+W[4]*Z+W[8]*$+W[12])*K,this.y=(W[1]*Q+W[5]*Z+W[9]*$+W[13])*K,this.z=(W[2]*Q+W[6]*Z+W[10]*$+W[14])*K,this}applyQuaternion(J){let Q=this.x,Z=this.y,$=this.z,W=J.x,K=J.y,Y=J.z,H=J.w,X=2*(K*$-Y*Z),U=2*(Y*Q-W*$),N=2*(W*Z-K*Q);return this.x=Q+H*X+K*N-Y*U,this.y=Z+H*U+Y*X-W*N,this.z=$+H*N+W*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,$=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*Z+W[8]*$,this.y=W[1]*Q+W[5]*Z+W[9]*$,this.z=W[2]*Q+W[6]*Z+W[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this.z=u0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this.z=u0(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(u0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:$,z:W}=J,K=Q.x,Y=Q.y,H=Q.z;return this.x=$*H-W*Y,this.y=W*K-Z*H,this.z=Z*Y-$*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return g7.copy(this).projectOnVector(J),this.sub(g7)}reflect(J){return this.sub(g7.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(u0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,$=this.z-J.z;return Q*Q+Z*Z+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let $=Math.sin(Q)*J;return this.x=$*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=$*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=$,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var g7=new _,aZ=new e8;class u9{constructor(J=new _(1/0,1/0,1/0),Q=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(i8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(i8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=i8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let W=Z.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let K=0,Y=W.count;K<Y;K++){if(J.isMesh===!0)J.getVertexPosition(K,i8);else i8.fromBufferAttribute(W,K);i8.applyMatrix4(J.matrixWorld),this.expandByPoint(i8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();LJ.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();LJ.copy(Z.boundingBox)}LJ.applyMatrix4(J.matrixWorld),this.union(LJ)}}let $=J.children;for(let W=0,K=$.length;W<K;W++)this.expandByObject($[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,i8),i8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(b6),zJ.subVectors(this.max,b6),Z6.subVectors(J.a,b6),$6.subVectors(J.b,b6),W6.subVectors(J.c,b6),V9.subVectors($6,Z6),L9.subVectors(W6,$6),y9.subVectors(Z6,W6);let Q=[0,-V9.z,V9.y,0,-L9.z,L9.y,0,-y9.z,y9.y,V9.z,0,-V9.x,L9.z,0,-L9.x,y9.z,0,-y9.x,-V9.y,V9.x,0,-L9.y,L9.x,0,-y9.y,y9.x,0];if(!p7(Q,Z6,$6,W6,zJ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!p7(Q,Z6,$6,W6,zJ))return!1;return BJ.crossVectors(V9,L9),Q=[BJ.x,BJ.y,BJ.z],p7(Q,Z6,$6,W6,zJ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,i8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(i8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return U9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),U9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),U9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),U9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),U9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),U9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),U9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),U9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(U9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var U9=[new _,new _,new _,new _,new _,new _,new _,new _],i8=new _,LJ=new u9,Z6=new _,$6=new _,W6=new _,V9=new _,L9=new _,y9=new _,b6=new _,zJ=new _,BJ=new _,f9=new _;function p7(J,Q,Z,$,W){for(let K=0,Y=J.length-3;K<=Y;K+=3){f9.fromArray(J,K);let H=W.x*Math.abs(f9.x)+W.y*Math.abs(f9.y)+W.z*Math.abs(f9.z),X=Q.dot(f9),U=Z.dot(f9),N=$.dot(f9);if(Math.max(-Math.max(X,U,N),Math.min(X,U,N))>H)return!1}return!0}var tK=new u9,h6=new _,m7=new _;class WJ{constructor(J=new _,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else tK.setFromPoints(J).getCenter(Z);let $=0;for(let W=0,K=J.length;W<K;W++)$=Math.max($,Z.distanceToSquared(J[W]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;h6.subVectors(J,this.center);let Q=h6.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),$=(Z-this.radius)*0.5;this.center.addScaledVector(h6,$/Z),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else m7.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(h6.copy(J.center).add(m7)),this.expandByPoint(h6.copy(J.center).sub(m7));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var X9=new _,d7=new _,IJ=new _,z9=new _,l7=new _,CJ=new _,u7=new _;class KJ{constructor(J=new _,Q=new _(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,X9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=X9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return X9.copy(this.origin).addScaledVector(this.direction,Q),X9.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,$){d7.copy(J).add(Q).multiplyScalar(0.5),IJ.copy(Q).sub(J).normalize(),z9.copy(this.origin).sub(d7);let W=J.distanceTo(Q)*0.5,K=-this.direction.dot(IJ),Y=z9.dot(this.direction),H=-z9.dot(IJ),X=z9.lengthSq(),U=Math.abs(1-K*K),N,G,q,E;if(U>0)if(N=K*H-Y,G=K*Y-H,E=W*U,N>=0)if(G>=-E)if(G<=E){let F=1/U;N*=F,G*=F,q=N*(N+K*G+2*Y)+G*(K*N+G+2*H)+X}else G=W,N=Math.max(0,-(K*G+Y)),q=-N*N+G*(G+2*H)+X;else G=-W,N=Math.max(0,-(K*G+Y)),q=-N*N+G*(G+2*H)+X;else if(G<=-E)N=Math.max(0,-(-K*W+Y)),G=N>0?-W:Math.min(Math.max(-W,-H),W),q=-N*N+G*(G+2*H)+X;else if(G<=E)N=0,G=Math.min(Math.max(-W,-H),W),q=G*(G+2*H)+X;else N=Math.max(0,-(K*W+Y)),G=N>0?W:Math.min(Math.max(-W,-H),W),q=-N*N+G*(G+2*H)+X;else G=K>0?-W:W,N=Math.max(0,-(K*G+Y)),q=-N*N+G*(G+2*H)+X;if(Z)Z.copy(this.origin).addScaledVector(this.direction,N);if($)$.copy(d7).addScaledVector(IJ,G);return q}intersectSphere(J,Q){X9.subVectors(J.center,this.origin);let Z=X9.dot(this.direction),$=X9.dot(X9)-Z*Z,W=J.radius*J.radius;if($>W)return null;let K=Math.sqrt(W-$),Y=Z-K,H=Z+K;if(H<0)return null;if(Y<0)return this.at(H,Q);return this.at(Y,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,$,W,K,Y,H,X=1/this.direction.x,U=1/this.direction.y,N=1/this.direction.z,G=this.origin;if(X>=0)Z=(J.min.x-G.x)*X,$=(J.max.x-G.x)*X;else Z=(J.max.x-G.x)*X,$=(J.min.x-G.x)*X;if(U>=0)W=(J.min.y-G.y)*U,K=(J.max.y-G.y)*U;else W=(J.max.y-G.y)*U,K=(J.min.y-G.y)*U;if(Z>K||W>$)return null;if(W>Z||isNaN(Z))Z=W;if(K<$||isNaN($))$=K;if(N>=0)Y=(J.min.z-G.z)*N,H=(J.max.z-G.z)*N;else Y=(J.max.z-G.z)*N,H=(J.min.z-G.z)*N;if(Z>H||Y>$)return null;if(Y>Z||Z!==Z)Z=Y;if(H<$||$!==$)$=H;if($<0)return null;return this.at(Z>=0?Z:$,Q)}intersectsBox(J){return this.intersectBox(J,X9)!==null}intersectTriangle(J,Q,Z,$,W){l7.subVectors(Q,J),CJ.subVectors(Z,J),u7.crossVectors(l7,CJ);let K=this.direction.dot(u7),Y;if(K>0){if($)return null;Y=1}else if(K<0)Y=-1,K=-K;else return null;z9.subVectors(this.origin,J);let H=Y*this.direction.dot(CJ.crossVectors(z9,CJ));if(H<0)return null;let X=Y*this.direction.dot(l7.cross(z9));if(X<0)return null;if(H+X>K)return null;let U=-Y*z9.dot(u7);if(U<0)return null;return this.at(U/K,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class U8{constructor(J,Q,Z,$,W,K,Y,H,X,U,N,G,q,E,F,R){if(U8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,$,W,K,Y,H,X,U,N,G,q,E,F,R)}set(J,Q,Z,$,W,K,Y,H,X,U,N,G,q,E,F,R){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=Z,D[12]=$,D[1]=W,D[5]=K,D[9]=Y,D[13]=H,D[2]=X,D[6]=U,D[10]=N,D[14]=G,D[3]=q,D[7]=E,D[11]=F,D[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new U8().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,Z=J.elements,$=1/K6.setFromMatrixColumn(J,0).length(),W=1/K6.setFromMatrixColumn(J,1).length(),K=1/K6.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*$,Q[1]=Z[1]*$,Q[2]=Z[2]*$,Q[3]=0,Q[4]=Z[4]*W,Q[5]=Z[5]*W,Q[6]=Z[6]*W,Q[7]=0,Q[8]=Z[8]*K,Q[9]=Z[9]*K,Q[10]=Z[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,$=J.y,W=J.z,K=Math.cos(Z),Y=Math.sin(Z),H=Math.cos($),X=Math.sin($),U=Math.cos(W),N=Math.sin(W);if(J.order==="XYZ"){let G=K*U,q=K*N,E=Y*U,F=Y*N;Q[0]=H*U,Q[4]=-H*N,Q[8]=X,Q[1]=q+E*X,Q[5]=G-F*X,Q[9]=-Y*H,Q[2]=F-G*X,Q[6]=E+q*X,Q[10]=K*H}else if(J.order==="YXZ"){let G=H*U,q=H*N,E=X*U,F=X*N;Q[0]=G+F*Y,Q[4]=E*Y-q,Q[8]=K*X,Q[1]=K*N,Q[5]=K*U,Q[9]=-Y,Q[2]=q*Y-E,Q[6]=F+G*Y,Q[10]=K*H}else if(J.order==="ZXY"){let G=H*U,q=H*N,E=X*U,F=X*N;Q[0]=G-F*Y,Q[4]=-K*N,Q[8]=E+q*Y,Q[1]=q+E*Y,Q[5]=K*U,Q[9]=F-G*Y,Q[2]=-K*X,Q[6]=Y,Q[10]=K*H}else if(J.order==="ZYX"){let G=K*U,q=K*N,E=Y*U,F=Y*N;Q[0]=H*U,Q[4]=E*X-q,Q[8]=G*X+F,Q[1]=H*N,Q[5]=F*X+G,Q[9]=q*X-E,Q[2]=-X,Q[6]=Y*H,Q[10]=K*H}else if(J.order==="YZX"){let G=K*H,q=K*X,E=Y*H,F=Y*X;Q[0]=H*U,Q[4]=F-G*N,Q[8]=E*N+q,Q[1]=N,Q[5]=K*U,Q[9]=-Y*U,Q[2]=-X*U,Q[6]=q*N+E,Q[10]=G-F*N}else if(J.order==="XZY"){let G=K*H,q=K*X,E=Y*H,F=Y*X;Q[0]=H*U,Q[4]=-N,Q[8]=X*U,Q[1]=G*N+F,Q[5]=K*U,Q[9]=q*N-E,Q[2]=E*N-q,Q[6]=Y*U,Q[10]=F*N+G}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(eK,J,JH)}lookAt(J,Q,Z){let $=this.elements;if(g8.subVectors(J,Q),g8.lengthSq()===0)g8.z=1;if(g8.normalize(),B9.crossVectors(Z,g8),B9.lengthSq()===0){if(Math.abs(Z.z)===1)g8.x+=0.0001;else g8.z+=0.0001;g8.normalize(),B9.crossVectors(Z,g8)}return B9.normalize(),wJ.crossVectors(g8,B9),$[0]=B9.x,$[4]=wJ.x,$[8]=g8.x,$[1]=B9.y,$[5]=wJ.y,$[9]=g8.y,$[2]=B9.z,$[6]=wJ.z,$[10]=g8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,$=Q.elements,W=this.elements,K=Z[0],Y=Z[4],H=Z[8],X=Z[12],U=Z[1],N=Z[5],G=Z[9],q=Z[13],E=Z[2],F=Z[6],R=Z[10],D=Z[14],O=Z[3],B=Z[7],M=Z[11],C=Z[15],S=$[0],w=$[4],P=$[8],x=$[12],V=$[1],L=$[5],T=$[9],y=$[13],h=$[2],g=$[6],c=$[10],d=$[14],r=$[3],p=$[7],N0=$[11],Y0=$[15];return W[0]=K*S+Y*V+H*h+X*r,W[4]=K*w+Y*L+H*g+X*p,W[8]=K*P+Y*T+H*c+X*N0,W[12]=K*x+Y*y+H*d+X*Y0,W[1]=U*S+N*V+G*h+q*r,W[5]=U*w+N*L+G*g+q*p,W[9]=U*P+N*T+G*c+q*N0,W[13]=U*x+N*y+G*d+q*Y0,W[2]=E*S+F*V+R*h+D*r,W[6]=E*w+F*L+R*g+D*p,W[10]=E*P+F*T+R*c+D*N0,W[14]=E*x+F*y+R*d+D*Y0,W[3]=O*S+B*V+M*h+C*r,W[7]=O*w+B*L+M*g+C*p,W[11]=O*P+B*T+M*c+C*N0,W[15]=O*x+B*y+M*d+C*Y0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],$=J[8],W=J[12],K=J[1],Y=J[5],H=J[9],X=J[13],U=J[2],N=J[6],G=J[10],q=J[14],E=J[3],F=J[7],R=J[11],D=J[15];return E*(+W*H*N-$*X*N-W*Y*G+Z*X*G+$*Y*q-Z*H*q)+F*(+Q*H*q-Q*X*G+W*K*G-$*K*q+$*X*U-W*H*U)+R*(+Q*X*N-Q*Y*q-W*K*N+Z*K*q+W*Y*U-Z*X*U)+D*(-$*Y*U-Q*H*N+Q*Y*G+$*K*N-Z*K*G+Z*H*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Q,$[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],W=J[3],K=J[4],Y=J[5],H=J[6],X=J[7],U=J[8],N=J[9],G=J[10],q=J[11],E=J[12],F=J[13],R=J[14],D=J[15],O=N*R*X-F*G*X+F*H*q-Y*R*q-N*H*D+Y*G*D,B=E*G*X-U*R*X-E*H*q+K*R*q+U*H*D-K*G*D,M=U*F*X-E*N*X+E*Y*q-K*F*q-U*Y*D+K*N*D,C=E*N*H-U*F*H-E*Y*G+K*F*G+U*Y*R-K*N*R,S=Q*O+Z*B+$*M+W*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return J[0]=O*w,J[1]=(F*G*W-N*R*W-F*$*q+Z*R*q+N*$*D-Z*G*D)*w,J[2]=(Y*R*W-F*H*W+F*$*X-Z*R*X-Y*$*D+Z*H*D)*w,J[3]=(N*H*W-Y*G*W-N*$*X+Z*G*X+Y*$*q-Z*H*q)*w,J[4]=B*w,J[5]=(U*R*W-E*G*W+E*$*q-Q*R*q-U*$*D+Q*G*D)*w,J[6]=(E*H*W-K*R*W-E*$*X+Q*R*X+K*$*D-Q*H*D)*w,J[7]=(K*G*W-U*H*W+U*$*X-Q*G*X-K*$*q+Q*H*q)*w,J[8]=M*w,J[9]=(E*N*W-U*F*W-E*Z*q+Q*F*q+U*Z*D-Q*N*D)*w,J[10]=(K*F*W-E*Y*W+E*Z*X-Q*F*X-K*Z*D+Q*Y*D)*w,J[11]=(U*Y*W-K*N*W-U*Z*X+Q*N*X+K*Z*q-Q*Y*q)*w,J[12]=C*w,J[13]=(U*F*$-E*N*$+E*Z*G-Q*F*G-U*Z*R+Q*N*R)*w,J[14]=(E*Y*$-K*F*$-E*Z*H+Q*F*H+K*Z*R-Q*Y*R)*w,J[15]=(K*N*$-U*Y*$+U*Z*H-Q*N*H-K*Z*G+Q*Y*G)*w,this}scale(J){let Q=this.elements,Z=J.x,$=J.y,W=J.z;return Q[0]*=Z,Q[4]*=$,Q[8]*=W,Q[1]*=Z,Q[5]*=$,Q[9]*=W,Q[2]*=Z,Q[6]*=$,Q[10]*=W,Q[3]*=Z,Q[7]*=$,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,$))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),$=Math.sin(Q),W=1-Z,K=J.x,Y=J.y,H=J.z,X=W*K,U=W*Y;return this.set(X*K+Z,X*Y-$*H,X*H+$*Y,0,X*Y+$*H,U*Y+Z,U*H-$*K,0,X*H-$*Y,U*H+$*K,W*H*H+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,$,W,K){return this.set(1,Z,W,0,J,1,K,0,Q,$,1,0,0,0,0,1),this}compose(J,Q,Z){let $=this.elements,W=Q._x,K=Q._y,Y=Q._z,H=Q._w,X=W+W,U=K+K,N=Y+Y,G=W*X,q=W*U,E=W*N,F=K*U,R=K*N,D=Y*N,O=H*X,B=H*U,M=H*N,C=Z.x,S=Z.y,w=Z.z;return $[0]=(1-(F+D))*C,$[1]=(q+M)*C,$[2]=(E-B)*C,$[3]=0,$[4]=(q-M)*S,$[5]=(1-(G+D))*S,$[6]=(R+O)*S,$[7]=0,$[8]=(E+B)*w,$[9]=(R-O)*w,$[10]=(1-(G+F))*w,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Q,Z){let $=this.elements,W=K6.set($[0],$[1],$[2]).length(),K=K6.set($[4],$[5],$[6]).length(),Y=K6.set($[8],$[9],$[10]).length();if(this.determinant()<0)W=-W;J.x=$[12],J.y=$[13],J.z=$[14],o8.copy(this);let X=1/W,U=1/K,N=1/Y;return o8.elements[0]*=X,o8.elements[1]*=X,o8.elements[2]*=X,o8.elements[4]*=U,o8.elements[5]*=U,o8.elements[6]*=U,o8.elements[8]*=N,o8.elements[9]*=N,o8.elements[10]*=N,Q.setFromRotationMatrix(o8),Z.x=W,Z.y=K,Z.z=Y,this}makePerspective(J,Q,Z,$,W,K,Y=2000){let H=this.elements,X=2*W/(Q-J),U=2*W/(Z-$),N=(Q+J)/(Q-J),G=(Z+$)/(Z-$),q,E;if(Y===2000)q=-(K+W)/(K-W),E=-2*K*W/(K-W);else if(Y===2001)q=-K/(K-W),E=-K*W/(K-W);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return H[0]=X,H[4]=0,H[8]=N,H[12]=0,H[1]=0,H[5]=U,H[9]=G,H[13]=0,H[2]=0,H[6]=0,H[10]=q,H[14]=E,H[3]=0,H[7]=0,H[11]=-1,H[15]=0,this}makeOrthographic(J,Q,Z,$,W,K,Y=2000){let H=this.elements,X=1/(Q-J),U=1/(Z-$),N=1/(K-W),G=(Q+J)*X,q=(Z+$)*U,E,F;if(Y===2000)E=(K+W)*N,F=-2*N;else if(Y===2001)E=W*N,F=-1*N;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return H[0]=2*X,H[4]=0,H[8]=0,H[12]=-G,H[1]=0,H[5]=2*U,H[9]=0,H[13]=-q,H[2]=0,H[6]=0,H[10]=F,H[14]=-E,H[3]=0,H[7]=0,H[11]=0,H[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let $=0;$<16;$++)if(Q[$]!==Z[$])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var K6=new _,o8=new U8,eK=new _(0,0,0),JH=new _(1,1,1),B9=new _,wJ=new _,g8=new _,rZ=new U8,tZ=new e8;class t8{constructor(J=0,Q=0,Z=0,$=t8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,$=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let $=J.elements,W=$[0],K=$[4],Y=$[8],H=$[1],X=$[5],U=$[9],N=$[2],G=$[6],q=$[10];switch(Q){case"XYZ":if(this._y=Math.asin(u0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,q),this._z=Math.atan2(-K,W);else this._x=Math.atan2(G,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-u0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(Y,q),this._z=Math.atan2(H,X);else this._y=Math.atan2(-N,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(u0(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-N,q),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(H,W);break;case"ZYX":if(this._y=Math.asin(-u0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(G,q),this._z=Math.atan2(H,W);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(u0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-N,W);else this._x=0,this._y=Math.atan2(Y,q);break;case"XZY":if(this._z=Math.asin(-u0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(G,X),this._y=Math.atan2(Y,W);else this._x=Math.atan2(-U,q),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return rZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(rZ,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return tZ.setFromEuler(this),this.setFromQuaternion(tZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}t8.DEFAULT_ORDER="XYZ";class N7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var QH=0,eZ=new _,H6=new e8,N9=new U8,_J=new _,x6=new _,ZH=new _,$H=new e8,J$=new _(1,0,0),Q$=new _(0,1,0),Z$=new _(0,0,1),$$={type:"added"},WH={type:"removed"},Y6={type:"childadded",child:null},c7={type:"childremoved",child:null};class M8 extends F9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:QH++}),this.uuid=d9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=M8.DEFAULT_UP.clone();let J=new _,Q=new t8,Z=new e8,$=new _(1,1,1);function W(){Z.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange(W),Z._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new U8},normalMatrix:{value:new m0}}),this.matrix=new U8,this.matrixWorld=new U8,this.matrixAutoUpdate=M8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=M8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new N7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return H6.setFromAxisAngle(J,Q),this.quaternion.multiply(H6),this}rotateOnWorldAxis(J,Q){return H6.setFromAxisAngle(J,Q),this.quaternion.premultiply(H6),this}rotateX(J){return this.rotateOnAxis(J$,J)}rotateY(J){return this.rotateOnAxis(Q$,J)}rotateZ(J){return this.rotateOnAxis(Z$,J)}translateOnAxis(J,Q){return eZ.copy(J).applyQuaternion(this.quaternion),this.position.add(eZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(J$,J)}translateY(J){return this.translateOnAxis(Q$,J)}translateZ(J){return this.translateOnAxis(Z$,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(N9.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)_J.copy(J);else _J.set(J,Q,Z);let $=this.parent;if(this.updateWorldMatrix(!0,!1),x6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)N9.lookAt(x6,_J,this.up);else N9.lookAt(_J,x6,this.up);if(this.quaternion.setFromRotationMatrix(N9),$)N9.extractRotation($.matrixWorld),H6.setFromRotationMatrix(N9),this.quaternion.premultiply(H6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent($$),Y6.child=J,this.dispatchEvent(Y6),Y6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(WH),c7.child=J,this.dispatchEvent(c7),c7.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),N9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),N9.multiply(J.parent.matrixWorld);return J.applyMatrix4(N9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent($$),Y6.child=J,this.dispatchEvent(Y6),Y6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,$=this.children.length;Z<$;Z++){let K=this.children[Z].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let $=this.children;for(let W=0,K=$.length;W<K;W++)$[W].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x6,J,ZH),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x6,$H,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let Z=this.parent;if(J===!0&&Z!==null)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let $=this.children;for(let W=0,K=$.length;W<K;W++)$[W].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.castShadow===!0)$.castShadow=!0;if(this.receiveShadow===!0)$.receiveShadow=!0;if(this.visible===!1)$.visible=!1;if(this.frustumCulled===!1)$.frustumCulled=!1;if(this.renderOrder!==0)$.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.matrixAutoUpdate===!1)$.matrixAutoUpdate=!1;if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.visibility=this._visibility,$.active=this._active,$.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.geometryCount=this._geometryCount,$.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere={center:$.boundingSphere.center.toArray(),radius:$.boundingSphere.radius};if(this.boundingBox!==null)$.boundingBox={min:$.boundingBox.min.toArray(),max:$.boundingBox.max.toArray()}}function W(Y,H){if(Y[H.uuid]===void 0)Y[H.uuid]=H.toJSON(J);return H.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=W(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let H=Y.shapes;if(Array.isArray(H))for(let X=0,U=H.length;X<U;X++){let N=H[X];W(J.shapes,N)}else W(J.shapes,H)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let H=0,X=this.material.length;H<X;H++)Y.push(W(J.materials,this.material[H]));$.material=Y}else $.material=W(J.materials,this.material);if(this.children.length>0){$.children=[];for(let Y=0;Y<this.children.length;Y++)$.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let Y=0;Y<this.animations.length;Y++){let H=this.animations[Y];$.animations.push(W(J.animations,H))}}if(Q){let Y=K(J.geometries),H=K(J.materials),X=K(J.textures),U=K(J.images),N=K(J.shapes),G=K(J.skeletons),q=K(J.animations),E=K(J.nodes);if(Y.length>0)Z.geometries=Y;if(H.length>0)Z.materials=H;if(X.length>0)Z.textures=X;if(U.length>0)Z.images=U;if(N.length>0)Z.shapes=N;if(G.length>0)Z.skeletons=G;if(q.length>0)Z.animations=q;if(E.length>0)Z.nodes=E}return Z.object=$,Z;function K(Y){let H=[];for(let X in Y){let U=Y[X];delete U.metadata,H.push(U)}return H}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let $=J.children[Z];this.add($.clone())}return this}}M8.DEFAULT_UP=new _(0,1,0);M8.DEFAULT_MATRIX_AUTO_UPDATE=!0;M8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var a8=new _,G9=new _,s7=new _,q9=new _,U6=new _,X6=new _,W$=new _,n7=new _,i7=new _,o7=new _,a7=new W8,r7=new W8,t7=new W8;class u8{constructor(J=new _,Q=new _,Z=new _){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,$){$.subVectors(Z,Q),a8.subVectors(J,Q),$.cross(a8);let W=$.lengthSq();if(W>0)return $.multiplyScalar(1/Math.sqrt(W));return $.set(0,0,0)}static getBarycoord(J,Q,Z,$,W){a8.subVectors($,Q),G9.subVectors(Z,Q),s7.subVectors(J,Q);let K=a8.dot(a8),Y=a8.dot(G9),H=a8.dot(s7),X=G9.dot(G9),U=G9.dot(s7),N=K*X-Y*Y;if(N===0)return W.set(0,0,0),null;let G=1/N,q=(X*H-Y*U)*G,E=(K*U-Y*H)*G;return W.set(1-q-E,E,q)}static containsPoint(J,Q,Z,$){if(this.getBarycoord(J,Q,Z,$,q9)===null)return!1;return q9.x>=0&&q9.y>=0&&q9.x+q9.y<=1}static getInterpolation(J,Q,Z,$,W,K,Y,H){if(this.getBarycoord(J,Q,Z,$,q9)===null){if(H.x=0,H.y=0,"z"in H)H.z=0;if("w"in H)H.w=0;return null}return H.setScalar(0),H.addScaledVector(W,q9.x),H.addScaledVector(K,q9.y),H.addScaledVector(Y,q9.z),H}static getInterpolatedAttribute(J,Q,Z,$,W,K){return a7.setScalar(0),r7.setScalar(0),t7.setScalar(0),a7.fromBufferAttribute(J,Q),r7.fromBufferAttribute(J,Z),t7.fromBufferAttribute(J,$),K.setScalar(0),K.addScaledVector(a7,W.x),K.addScaledVector(r7,W.y),K.addScaledVector(t7,W.z),K}static isFrontFacing(J,Q,Z,$){return a8.subVectors(Z,Q),G9.subVectors(J,Q),a8.cross(G9).dot($)<0?!0:!1}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,$){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Q,Z,$){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return a8.subVectors(this.c,this.b),G9.subVectors(this.a,this.b),a8.cross(G9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return u8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return u8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,$,W){return u8.getInterpolation(J,this.a,this.b,this.c,Q,Z,$,W)}containsPoint(J){return u8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return u8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,$=this.b,W=this.c,K,Y;U6.subVectors($,Z),X6.subVectors(W,Z),n7.subVectors(J,Z);let H=U6.dot(n7),X=X6.dot(n7);if(H<=0&&X<=0)return Q.copy(Z);i7.subVectors(J,$);let U=U6.dot(i7),N=X6.dot(i7);if(U>=0&&N<=U)return Q.copy($);let G=H*N-U*X;if(G<=0&&H>=0&&U<=0)return K=H/(H-U),Q.copy(Z).addScaledVector(U6,K);o7.subVectors(J,W);let q=U6.dot(o7),E=X6.dot(o7);if(E>=0&&q<=E)return Q.copy(W);let F=q*X-H*E;if(F<=0&&X>=0&&E<=0)return Y=X/(X-E),Q.copy(Z).addScaledVector(X6,Y);let R=U*E-q*N;if(R<=0&&N-U>=0&&q-E>=0)return W$.subVectors(W,$),Y=(N-U)/(N-U+(q-E)),Q.copy($).addScaledVector(W$,Y);let D=1/(R+F+G);return K=F*D,Y=G*D,Q.copy(Z).addScaledVector(U6,K).addScaledVector(X6,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var BW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},I9={h:0,s:0,l:0},AJ={h:0,s:0,l:0};function e7(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class i0{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,a0.toWorkingColorSpace(this,Q),this}setRGB(J,Q,Z,$=a0.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,a0.toWorkingColorSpace(this,$),this}setHSL(J,Q,Z,$=a0.workingColorSpace){if(J=aQ(J,1),Q=u0(Q,0,1),Z=u0(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let W=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,K=2*Z-W;this.r=e7(K,W,J+0.3333333333333333),this.g=e7(K,W,J),this.b=e7(K,W,J-0.3333333333333333)}return a0.toWorkingColorSpace(this,$),this}setStyle(J,Q="srgb"){function Z(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,K=$[1],Y=$[2];switch(K){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=$[1],K=W.length;if(K===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(W,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=BW[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=E9(J.r),this.g=E9(J.g),this.b=E9(J.b),this}copyLinearToSRGB(J){return this.r=O6(J.r),this.g=O6(J.g),this.b=O6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return a0.fromWorkingColorSpace(_8.copy(this),J),Math.round(u0(_8.r*255,0,255))*65536+Math.round(u0(_8.g*255,0,255))*256+Math.round(u0(_8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=a0.workingColorSpace){a0.fromWorkingColorSpace(_8.copy(this),Q);let{r:Z,g:$,b:W}=_8,K=Math.max(Z,$,W),Y=Math.min(Z,$,W),H,X,U=(Y+K)/2;if(Y===K)H=0,X=0;else{let N=K-Y;switch(X=U<=0.5?N/(K+Y):N/(2-K-Y),K){case Z:H=($-W)/N+($<W?6:0);break;case $:H=(W-Z)/N+2;break;case W:H=(Z-$)/N+4;break}H/=6}return J.h=H,J.s=X,J.l=U,J}getRGB(J,Q=a0.workingColorSpace){return a0.fromWorkingColorSpace(_8.copy(this),Q),J.r=_8.r,J.g=_8.g,J.b=_8.b,J}getStyle(J="srgb"){a0.fromWorkingColorSpace(_8.copy(this),J);let{r:Q,g:Z,b:$}=_8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round($*255)})`}offsetHSL(J,Q,Z){return this.getHSL(I9),this.setHSL(I9.h+J,I9.s+Q,I9.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){this.getHSL(I9),J.getHSL(AJ);let Z=d6(I9.h,AJ.h,Q),$=d6(I9.s,AJ.s,Q),W=d6(I9.l,AJ.l,Q);return this.setHSL(Z,$,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,$=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*Z+W[6]*$,this.g=W[1]*Q+W[4]*Z+W[7]*$,this.b=W[2]*Q+W[5]*Z+W[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var _8=new i0;i0.NAMES=BW;var KH=0;class c9 extends F9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:KH++}),this.uuid=d9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(Z);else if($&&$.isVector3&&(Z&&Z.isVector3))$.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Z.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.shadowSide!==null)Z.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Z.blending=this.blending;if(this.side!==0)Z.side=this.side;if(this.vertexColors===!0)Z.vertexColors=!0;if(this.opacity<1)Z.opacity=this.opacity;if(this.transparent===!0)Z.transparent=!0;if(this.blendSrc!==204)Z.blendSrc=this.blendSrc;if(this.blendDst!==205)Z.blendDst=this.blendDst;if(this.blendEquation!==100)Z.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Z.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Z.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Z.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Z.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Z.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Z.depthFunc=this.depthFunc;if(this.depthTest===!1)Z.depthTest=this.depthTest;if(this.depthWrite===!1)Z.depthWrite=this.depthWrite;if(this.colorWrite===!1)Z.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Z.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Z.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Z.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Z.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Z.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Z.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Z.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Z.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Z.rotation=this.rotation;if(this.polygonOffset===!0)Z.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Z.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Z.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Z.linewidth=this.linewidth;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.dithering===!0)Z.dithering=!0;if(this.alphaTest>0)Z.alphaTest=this.alphaTest;if(this.alphaHash===!0)Z.alphaHash=!0;if(this.alphaToCoverage===!0)Z.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Z.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Z.forceSinglePass=!0;if(this.wireframe===!0)Z.wireframe=!0;if(this.wireframeLinewidth>1)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Z.flatShading=!0;if(this.visible===!1)Z.visible=!1;if(this.toneMapped===!1)Z.toneMapped=!1;if(this.fog===!1)Z.fog=!1;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function $(W){let K=[];for(let Y in W){let H=W[Y];delete H.metadata,K.push(H)}return K}if(Q){let W=$(J.textures),K=$(J.images);if(W.length>0)Z.textures=W;if(K.length>0)Z.images=K}return Z}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let $=Q.length;Z=new Array($);for(let W=0;W!==$;++W)Z[W]=Q[W].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class I6 extends c9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var R8=new _,PJ=new X0;class c8{constructor(J,Q,Z=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let $=0,W=this.itemSize;$<W;$++)this.array[J+$]=Q.array[Z+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)PJ.fromBufferAttribute(this,Q),PJ.applyMatrix3(J),this.setXY(Q,PJ.x,PJ.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)R8.fromBufferAttribute(this,Q),R8.applyMatrix3(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)R8.fromBufferAttribute(this,Q),R8.applyMatrix4(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)R8.fromBufferAttribute(this,Q),R8.applyNormalMatrix(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)R8.fromBufferAttribute(this,Q),R8.transformDirection(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=E6(Z,this.array);return Z}setComponent(J,Q,Z){if(this.normalized)Z=j8(Z,this.array);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=E6(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=j8(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=E6(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=j8(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=E6(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=j8(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=E6(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=j8(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=j8(Q,this.array),Z=j8(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,$){if(J*=this.itemSize,this.normalized)Q=j8(Q,this.array),Z=j8(Z,this.array),$=j8($,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=$,this}setXYZW(J,Q,Z,$,W){if(J*=this.itemSize,this.normalized)Q=j8(Q,this.array),Z=j8(Z,this.array),$=j8($,this.array),W=j8(W,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=$,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class G7 extends c8{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class q7 extends c8{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class K8 extends c8{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var HH=0,l8=new U8,JQ=new M8,N6=new _,p8=new u9,g6=new u9,z8=new _;class P8 extends F9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:HH++}),this.uuid=d9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((tQ(J))?q7:G7)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let W=new m0().getNormalMatrix(J);Z.applyNormalMatrix(W),Z.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return l8.makeRotationFromQuaternion(J),this.applyMatrix4(l8),this}rotateX(J){return l8.makeRotationX(J),this.applyMatrix4(l8),this}rotateY(J){return l8.makeRotationY(J),this.applyMatrix4(l8),this}rotateZ(J){return l8.makeRotationZ(J),this.applyMatrix4(l8),this}translate(J,Q,Z){return l8.makeTranslation(J,Q,Z),this.applyMatrix4(l8),this}scale(J,Q,Z){return l8.makeScale(J,Q,Z),this.applyMatrix4(l8),this}lookAt(J){return JQ.lookAt(J),JQ.updateMatrix(),this.applyMatrix4(JQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(N6).negate(),this.translate(N6.x,N6.y,N6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let $=0,W=J.length;$<W;$++){let K=J[$];Z.push(K.x,K.y,K.z||0)}this.setAttribute("position",new K8(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let $=0;$<Z;$++){let W=J[$];Q.setXYZ($,W.x,W.y,W.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new u9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,$=Q.length;Z<$;Z++){let W=Q[Z];if(p8.setFromBufferAttribute(W),this.morphTargetsRelative)z8.addVectors(this.boundingBox.min,p8.min),this.boundingBox.expandByPoint(z8),z8.addVectors(this.boundingBox.max,p8.max),this.boundingBox.expandByPoint(z8);else this.boundingBox.expandByPoint(p8.min),this.boundingBox.expandByPoint(p8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new WJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(J){let Z=this.boundingSphere.center;if(p8.setFromBufferAttribute(J),Q)for(let W=0,K=Q.length;W<K;W++){let Y=Q[W];if(g6.setFromBufferAttribute(Y),this.morphTargetsRelative)z8.addVectors(p8.min,g6.min),p8.expandByPoint(z8),z8.addVectors(p8.max,g6.max),p8.expandByPoint(z8);else p8.expandByPoint(g6.min),p8.expandByPoint(g6.max)}p8.getCenter(Z);let $=0;for(let W=0,K=J.count;W<K;W++)z8.fromBufferAttribute(J,W),$=Math.max($,Z.distanceToSquared(z8));if(Q)for(let W=0,K=Q.length;W<K;W++){let Y=Q[W],H=this.morphTargetsRelative;for(let X=0,U=Y.count;X<U;X++){if(z8.fromBufferAttribute(Y,X),H)N6.fromBufferAttribute(J,X),z8.add(N6);$=Math.max($,Z.distanceToSquared(z8))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:$,uv:W}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new c8(new Float32Array(4*Z.count),4));let K=this.getAttribute("tangent"),Y=[],H=[];for(let P=0;P<Z.count;P++)Y[P]=new _,H[P]=new _;let X=new _,U=new _,N=new _,G=new X0,q=new X0,E=new X0,F=new _,R=new _;function D(P,x,V){X.fromBufferAttribute(Z,P),U.fromBufferAttribute(Z,x),N.fromBufferAttribute(Z,V),G.fromBufferAttribute(W,P),q.fromBufferAttribute(W,x),E.fromBufferAttribute(W,V),U.sub(X),N.sub(X),q.sub(G),E.sub(G);let L=1/(q.x*E.y-E.x*q.y);if(!isFinite(L))return;F.copy(U).multiplyScalar(E.y).addScaledVector(N,-q.y).multiplyScalar(L),R.copy(N).multiplyScalar(q.x).addScaledVector(U,-E.x).multiplyScalar(L),Y[P].add(F),Y[x].add(F),Y[V].add(F),H[P].add(R),H[x].add(R),H[V].add(R)}let O=this.groups;if(O.length===0)O=[{start:0,count:J.count}];for(let P=0,x=O.length;P<x;++P){let V=O[P],L=V.start,T=V.count;for(let y=L,h=L+T;y<h;y+=3)D(J.getX(y+0),J.getX(y+1),J.getX(y+2))}let B=new _,M=new _,C=new _,S=new _;function w(P){C.fromBufferAttribute($,P),S.copy(C);let x=Y[P];B.copy(x),B.sub(C.multiplyScalar(C.dot(x))).normalize(),M.crossVectors(S,x);let L=M.dot(H[P])<0?-1:1;K.setXYZW(P,B.x,B.y,B.z,L)}for(let P=0,x=O.length;P<x;++P){let V=O[P],L=V.start,T=V.count;for(let y=L,h=L+T;y<h;y+=3)w(J.getX(y+0)),w(J.getX(y+1)),w(J.getX(y+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0)Z=new c8(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let G=0,q=Z.count;G<q;G++)Z.setXYZ(G,0,0,0);let $=new _,W=new _,K=new _,Y=new _,H=new _,X=new _,U=new _,N=new _;if(J)for(let G=0,q=J.count;G<q;G+=3){let E=J.getX(G+0),F=J.getX(G+1),R=J.getX(G+2);$.fromBufferAttribute(Q,E),W.fromBufferAttribute(Q,F),K.fromBufferAttribute(Q,R),U.subVectors(K,W),N.subVectors($,W),U.cross(N),Y.fromBufferAttribute(Z,E),H.fromBufferAttribute(Z,F),X.fromBufferAttribute(Z,R),Y.add(U),H.add(U),X.add(U),Z.setXYZ(E,Y.x,Y.y,Y.z),Z.setXYZ(F,H.x,H.y,H.z),Z.setXYZ(R,X.x,X.y,X.z)}else for(let G=0,q=Q.count;G<q;G+=3)$.fromBufferAttribute(Q,G+0),W.fromBufferAttribute(Q,G+1),K.fromBufferAttribute(Q,G+2),U.subVectors(K,W),N.subVectors($,W),U.cross(N),Z.setXYZ(G+0,U.x,U.y,U.z),Z.setXYZ(G+1,U.x,U.y,U.z),Z.setXYZ(G+2,U.x,U.y,U.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)z8.fromBufferAttribute(J,Q),z8.normalize(),J.setXYZ(Q,z8.x,z8.y,z8.z)}toNonIndexed(){function J(Y,H){let{array:X,itemSize:U,normalized:N}=Y,G=new X.constructor(H.length*U),q=0,E=0;for(let F=0,R=H.length;F<R;F++){if(Y.isInterleavedBufferAttribute)q=H[F]*Y.data.stride+Y.offset;else q=H[F]*U;for(let D=0;D<U;D++)G[E++]=X[q++]}return new c8(G,U,N)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new P8,Z=this.index.array,$=this.attributes;for(let Y in $){let H=$[Y],X=J(H,Z);Q.setAttribute(Y,X)}let W=this.morphAttributes;for(let Y in W){let H=[],X=W[Y];for(let U=0,N=X.length;U<N;U++){let G=X[U],q=J(G,Z);H.push(q)}Q.morphAttributes[Y]=H}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let Y=0,H=K.length;Y<H;Y++){let X=K[Y];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let H=this.parameters;for(let X in H)if(H[X]!==void 0)J[X]=H[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let H in Z){let X=Z[H];J.data.attributes[H]=X.toJSON(J.data)}let $={},W=!1;for(let H in this.morphAttributes){let X=this.morphAttributes[H],U=[];for(let N=0,G=X.length;N<G;N++){let q=X[N];U.push(q.toJSON(J.data))}if(U.length>0)$[H]=U,W=!0}if(W)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone(Q));let $=J.attributes;for(let X in $){let U=$[X];this.setAttribute(X,U.clone(Q))}let W=J.morphAttributes;for(let X in W){let U=[],N=W[X];for(let G=0,q=N.length;G<q;G++)U.push(N[G].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let N=K[X];this.addGroup(N.start,N.count,N.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let H=J.boundingSphere;if(H!==null)this.boundingSphere=H.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var K$=new U8,v9=new KJ,TJ=new WJ,H$=new _,SJ=new _,jJ=new _,yJ=new _,QQ=new _,fJ=new _,Y$=new _,vJ=new _;class o extends M8{constructor(J=new P8,Q=new I6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let $=Q[Z[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=$.length;W<K;W++){let Y=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}getVertexPosition(J,Q){let Z=this.geometry,$=Z.attributes.position,W=Z.morphAttributes.position,K=Z.morphTargetsRelative;Q.fromBufferAttribute($,J);let Y=this.morphTargetInfluences;if(W&&Y){fJ.set(0,0,0);for(let H=0,X=W.length;H<X;H++){let U=Y[H],N=W[H];if(U===0)continue;if(QQ.fromBufferAttribute(N,J),K)fJ.addScaledVector(QQ,U);else fJ.addScaledVector(QQ.sub(Q),U)}Q.add(fJ)}return Q}raycast(J,Q){let Z=this.geometry,$=this.material,W=this.matrixWorld;if($===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(TJ.copy(Z.boundingSphere),TJ.applyMatrix4(W),v9.copy(J.ray).recast(J.near),TJ.containsPoint(v9.origin)===!1){if(v9.intersectSphere(TJ,H$)===null)return;if(v9.origin.distanceToSquared(H$)>(J.far-J.near)**2)return}if(K$.copy(W).invert(),v9.copy(J.ray).applyMatrix4(K$),Z.boundingBox!==null){if(v9.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,v9)}_computeIntersections(J,Q,Z){let $,W=this.geometry,K=this.material,Y=W.index,H=W.attributes.position,X=W.attributes.uv,U=W.attributes.uv1,N=W.attributes.normal,G=W.groups,q=W.drawRange;if(Y!==null)if(Array.isArray(K))for(let E=0,F=G.length;E<F;E++){let R=G[E],D=K[R.materialIndex],O=Math.max(R.start,q.start),B=Math.min(Y.count,Math.min(R.start+R.count,q.start+q.count));for(let M=O,C=B;M<C;M+=3){let S=Y.getX(M),w=Y.getX(M+1),P=Y.getX(M+2);if($=bJ(this,D,J,Z,X,U,N,S,w,P),$)$.faceIndex=Math.floor(M/3),$.face.materialIndex=R.materialIndex,Q.push($)}}else{let E=Math.max(0,q.start),F=Math.min(Y.count,q.start+q.count);for(let R=E,D=F;R<D;R+=3){let O=Y.getX(R),B=Y.getX(R+1),M=Y.getX(R+2);if($=bJ(this,K,J,Z,X,U,N,O,B,M),$)$.faceIndex=Math.floor(R/3),Q.push($)}}else if(H!==void 0)if(Array.isArray(K))for(let E=0,F=G.length;E<F;E++){let R=G[E],D=K[R.materialIndex],O=Math.max(R.start,q.start),B=Math.min(H.count,Math.min(R.start+R.count,q.start+q.count));for(let M=O,C=B;M<C;M+=3){let S=M,w=M+1,P=M+2;if($=bJ(this,D,J,Z,X,U,N,S,w,P),$)$.faceIndex=Math.floor(M/3),$.face.materialIndex=R.materialIndex,Q.push($)}}else{let E=Math.max(0,q.start),F=Math.min(H.count,q.start+q.count);for(let R=E,D=F;R<D;R+=3){let O=R,B=R+1,M=R+2;if($=bJ(this,K,J,Z,X,U,N,O,B,M),$)$.faceIndex=Math.floor(R/3),Q.push($)}}}}function YH(J,Q,Z,$,W,K,Y,H){let X;if(Q.side===1)X=$.intersectTriangle(Y,K,W,!0,H);else X=$.intersectTriangle(W,K,Y,Q.side===0,H);if(X===null)return null;vJ.copy(H),vJ.applyMatrix4(J.matrixWorld);let U=Z.ray.origin.distanceTo(vJ);if(U<Z.near||U>Z.far)return null;return{distance:U,point:vJ.clone(),object:J}}function bJ(J,Q,Z,$,W,K,Y,H,X,U){J.getVertexPosition(H,SJ),J.getVertexPosition(X,jJ),J.getVertexPosition(U,yJ);let N=YH(J,Q,Z,$,SJ,jJ,yJ,Y$);if(N){let G=new _;if(u8.getBarycoord(Y$,SJ,jJ,yJ,G),W)N.uv=u8.getInterpolatedAttribute(W,H,X,U,G,new X0);if(K)N.uv1=u8.getInterpolatedAttribute(K,H,X,U,G,new X0);if(Y){if(N.normal=u8.getInterpolatedAttribute(Y,H,X,U,G,new _),N.normal.dot($.direction)>0)N.normal.multiplyScalar(-1)}let q={a:H,b:X,c:U,normal:new _,materialIndex:0};u8.getNormal(SJ,jJ,yJ,q.normal),N.face=q,N.barycoord=G}return N}class S0 extends P8{constructor(J=1,Q=1,Z=1,$=1,W=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:$,heightSegments:W,depthSegments:K};let Y=this;$=Math.floor($),W=Math.floor(W),K=Math.floor(K);let H=[],X=[],U=[],N=[],G=0,q=0;E("z","y","x",-1,-1,Z,Q,J,K,W,0),E("z","y","x",1,-1,Z,Q,-J,K,W,1),E("x","z","y",1,1,J,Z,Q,$,K,2),E("x","z","y",1,-1,J,Z,-Q,$,K,3),E("x","y","z",1,-1,J,Q,Z,$,W,4),E("x","y","z",-1,-1,J,Q,-Z,$,W,5),this.setIndex(H),this.setAttribute("position",new K8(X,3)),this.setAttribute("normal",new K8(U,3)),this.setAttribute("uv",new K8(N,2));function E(F,R,D,O,B,M,C,S,w,P,x){let V=M/w,L=C/P,T=M/2,y=C/2,h=S/2,g=w+1,c=P+1,d=0,r=0,p=new _;for(let N0=0;N0<c;N0++){let Y0=N0*L-y;for(let s=0;s<g;s++){let W0=s*V-T;p[F]=W0*O,p[R]=Y0*B,p[D]=h,X.push(p.x,p.y,p.z),p[F]=0,p[R]=0,p[D]=S>0?1:-1,U.push(p.x,p.y,p.z),N.push(s/w),N.push(1-N0/P),d+=1}}for(let N0=0;N0<P;N0++)for(let Y0=0;Y0<w;Y0++){let s=G+Y0+g*N0,W0=G+Y0+g*(N0+1),u=G+(Y0+1)+g*(N0+1),Q0=G+(Y0+1)+g*N0;H.push(s,W0,Q0),H.push(W0,u,Q0),r+=6}Y.addGroup(q,r,x),q+=r,G+=d}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new S0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function s9(J){let Q={};for(let Z in J){Q[Z]={};for(let $ in J[Z]){let W=J[Z][$];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][$]=null;else Q[Z][$]=W.clone();else if(Array.isArray(W))Q[Z][$]=W.slice();else Q[Z][$]=W}}return Q}function T8(J){let Q={};for(let Z=0;Z<J.length;Z++){let $=s9(J[Z]);for(let W in $)Q[W]=$[W]}return Q}function UH(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function ZZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return a0.workingColorSpace}var IW={clone:s9,merge:T8},XH=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,NH=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class K9 extends c9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=XH,this.fragmentShader=NH,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=s9(J.uniforms),this.uniformsGroups=UH(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let $ in this.uniforms){let K=this.uniforms[$].value;if(K&&K.isTexture)Q.uniforms[$]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[$]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[$]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[$]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[$]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[$]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[$]={type:"m4",value:K.toArray()};else Q.uniforms[$]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let $ in this.extensions)if(this.extensions[$]===!0)Z[$]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}}class E7 extends M8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new U8,this.projectionMatrix=new U8,this.projectionMatrixInverse=new U8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var C9=new _,U$=new X0,X$=new X0;class C8 extends E7{constructor(J=50,Q=1,Z=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=$,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=h9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(m6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return h9*2*Math.atan(Math.tan(m6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){C9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(C9.x,C9.y).multiplyScalar(-J/C9.z),C9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(C9.x,C9.y).multiplyScalar(-J/C9.z)}getViewSize(J,Q){return this.getViewBounds(J,U$,X$),Q.subVectors(X$,U$)}setViewOffset(J,Q,Z,$,W,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=$,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(m6*0.5*this.fov)/this.zoom,Z=2*Q,$=this.aspect*Z,W=-0.5*$,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:H,fullHeight:X}=K;W+=K.offsetX*$/H,Q-=K.offsetY*Z/X,$*=K.width/H,Z*=K.height/X}let Y=this.filmOffset;if(Y!==0)W+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+$,Q,Q-Z,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var G6=-90,q6=1;class $Z extends M8{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new C8(G6,q6,J,Q);$.layers=this.layers,this.add($);let W=new C8(G6,q6,J,Q);W.layers=this.layers,this.add(W);let K=new C8(G6,q6,J,Q);K.layers=this.layers,this.add(K);let Y=new C8(G6,q6,J,Q);Y.layers=this.layers,this.add(Y);let H=new C8(G6,q6,J,Q);H.layers=this.layers,this.add(H);let X=new C8(G6,q6,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,$,W,K,Y,H]=Q;for(let X of Q)this.remove(X);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),H.up.set(0,1,0),H.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),H.up.set(0,-1,0),H.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,K,Y,H,X,U]=this.children,N=J.getRenderTarget(),G=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),E=J.xr.enabled;J.xr.enabled=!1;let F=Z.texture.generateMipmaps;Z.texture.generateMipmaps=!1,J.setRenderTarget(Z,0,$),J.render(Q,W),J.setRenderTarget(Z,1,$),J.render(Q,K),J.setRenderTarget(Z,2,$),J.render(Q,Y),J.setRenderTarget(Z,3,$),J.render(Q,H),J.setRenderTarget(Z,4,$),J.render(Q,X),Z.texture.generateMipmaps=F,J.setRenderTarget(Z,5,$),J.render(Q,U),J.setRenderTarget(N,G,q),J.xr.enabled=E,Z.texture.needsPMREMUpdate=!0}}class D7 extends A8{constructor(J,Q,Z,$,W,K,Y,H,X,U){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,Z,$,W,K,Y,H,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class WZ extends R9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},$=[Z,Z,Z,Z,Z,Z];this.texture=new D7($,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new S0(5,5,5),W=new K9({name:"CubemapFromEquirect",uniforms:s9(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=Q;let K=new o($,W),Y=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new $Z(1,10,this).update(J,K),Q.minFilter=Y,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q,Z,$){let W=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,Z,$);J.setRenderTarget(W)}}class HJ{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new i0(J),this.density=Q}clone(){return new HJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class C6 extends M8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new t8,this.environmentIntensity=1,this.environmentRotation=new t8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var ZQ=new _,GH=new _,qH=new m0;class r8{constructor(J=new _(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,$){return this.normal.set(J,Q,Z),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let $=ZQ.subVectors(Z,Q).cross(GH.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let Z=J.delta(ZQ),$=this.normal.dot(Z);if($===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/$;if(W<0||W>1)return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||qH.getNormalMatrix(J),$=this.coplanarPoint(ZQ).applyMatrix4(J),W=this.normal.applyMatrix3(Z).normalize();return this.constant=-$.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var b9=new WJ,hJ=new _;class YJ{constructor(J=new r8,Q=new r8,Z=new r8,$=new r8,W=new r8,K=new r8){this.planes=[J,Q,Z,$,W,K]}set(J,Q,Z,$,W,K){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy(Z),Y[3].copy($),Y[4].copy(W),Y[5].copy(K),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000){let Z=this.planes,$=J.elements,W=$[0],K=$[1],Y=$[2],H=$[3],X=$[4],U=$[5],N=$[6],G=$[7],q=$[8],E=$[9],F=$[10],R=$[11],D=$[12],O=$[13],B=$[14],M=$[15];if(Z[0].setComponents(H-W,G-X,R-q,M-D).normalize(),Z[1].setComponents(H+W,G+X,R+q,M+D).normalize(),Z[2].setComponents(H+K,G+U,R+E,M+O).normalize(),Z[3].setComponents(H-K,G-U,R-E,M-O).normalize(),Z[4].setComponents(H-Y,G-N,R-F,M-B).normalize(),Q===2000)Z[5].setComponents(H+Y,G+N,R+F,M+B).normalize();else if(Q===2001)Z[5].setComponents(Y,N,F,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();b9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();b9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(b9)}intersectsSprite(J){return b9.center.set(0,0,0),b9.radius=0.7071067811865476,b9.applyMatrix4(J.matrixWorld),this.intersectsSphere(b9)}intersectsSphere(J){let Q=this.planes,Z=J.center,$=-J.radius;for(let W=0;W<6;W++)if(Q[W].distanceToPoint(Z)<$)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let $=Q[Z];if(hJ.x=$.normal.x>0?J.max.x:J.min.x,hJ.y=$.normal.y>0?J.max.y:J.min.y,hJ.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(hJ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class e0 extends M8{constructor(){super();this.isGroup=!0,this.type="Group"}}class O7 extends A8{constructor(J,Q,Z,$,W,K,Y,H,X){super(J,Q,Z,$,W,K,Y,H,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class F7 extends A8{constructor(J,Q,Z,$,W,K,Y,H,X,U=1026){if(U!==1026&&U!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Z===void 0&&U===1026)Z=1014;if(Z===void 0&&U===1027)Z=1020;super(null,$,W,K,Y,H,U,Z,X);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=Y!==void 0?Y:1003,this.minFilter=H!==void 0?H:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class s8{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let Z=this.getUtoTmapping(J);return this.getPoint(Z,Q)}getPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));return Q}getSpacedPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPointAt(Z/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],Z,$=this.getPoint(0),W=0;Q.push(0);for(let K=1;K<=J;K++)Z=this.getPoint(K/J),W+=Z.distanceTo($),Q.push(W),$=Z;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let Z=this.getLengths(),$=0,W=Z.length,K;if(Q)K=Q;else K=J*Z[W-1];let Y=0,H=W-1,X;while(Y<=H)if($=Math.floor(Y+(H-Y)/2),X=Z[$]-K,X<0)Y=$+1;else if(X>0)H=$-1;else{H=$;break}if($=H,Z[$]===K)return $/(W-1);let U=Z[$],G=Z[$+1]-U,q=(K-U)/G;return($+q)/(W-1)}getTangent(J,Q){let $=J-0.0001,W=J+0.0001;if($<0)$=0;if(W>1)W=1;let K=this.getPoint($),Y=this.getPoint(W),H=Q||(K.isVector2?new X0:new _);return H.copy(Y).sub(K).normalize(),H}getTangentAt(J,Q){let Z=this.getUtoTmapping(J);return this.getTangent(Z,Q)}computeFrenetFrames(J,Q){let Z=new _,$=[],W=[],K=[],Y=new _,H=new U8;for(let q=0;q<=J;q++){let E=q/J;$[q]=this.getTangentAt(E,new _)}W[0]=new _,K[0]=new _;let X=Number.MAX_VALUE,U=Math.abs($[0].x),N=Math.abs($[0].y),G=Math.abs($[0].z);if(U<=X)X=U,Z.set(1,0,0);if(N<=X)X=N,Z.set(0,1,0);if(G<=X)Z.set(0,0,1);Y.crossVectors($[0],Z).normalize(),W[0].crossVectors($[0],Y),K[0].crossVectors($[0],W[0]);for(let q=1;q<=J;q++){if(W[q]=W[q-1].clone(),K[q]=K[q-1].clone(),Y.crossVectors($[q-1],$[q]),Y.length()>Number.EPSILON){Y.normalize();let E=Math.acos(u0($[q-1].dot($[q]),-1,1));W[q].applyMatrix4(H.makeRotationAxis(Y,E))}K[q].crossVectors($[q],W[q])}if(Q===!0){let q=Math.acos(u0(W[0].dot(W[J]),-1,1));if(q/=J,$[0].dot(Y.crossVectors(W[0],W[J]))>0)q=-q;for(let E=1;E<=J;E++)W[E].applyMatrix4(H.makeRotationAxis($[E],q*E)),K[E].crossVectors($[E],W[E])}return{tangents:$,normals:W,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class UJ extends s8{constructor(J=0,Q=0,Z=1,$=1,W=0,K=Math.PI*2,Y=!1,H=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=Z,this.yRadius=$,this.aStartAngle=W,this.aEndAngle=K,this.aClockwise=Y,this.aRotation=H}getPoint(J,Q=new X0){let Z=Q,$=Math.PI*2,W=this.aEndAngle-this.aStartAngle,K=Math.abs(W)<Number.EPSILON;while(W<0)W+=$;while(W>$)W-=$;if(W<Number.EPSILON)if(K)W=0;else W=$;if(this.aClockwise===!0&&!K)if(W===$)W=-$;else W=W-$;let Y=this.aStartAngle+J*W,H=this.aX+this.xRadius*Math.cos(Y),X=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let U=Math.cos(this.aRotation),N=Math.sin(this.aRotation),G=H-this.aX,q=X-this.aY;H=G*U-q*N+this.aX,X=G*N+q*U+this.aY}return Z.set(H,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class KZ extends UJ{constructor(J,Q,Z,$,W,K){super(J,Q,Z,Z,$,W,K);this.isArcCurve=!0,this.type="ArcCurve"}}function HZ(){let J=0,Q=0,Z=0,$=0;function W(K,Y,H,X){J=K,Q=H,Z=-3*K+3*Y-2*H-X,$=2*K-2*Y+H+X}return{initCatmullRom:function(K,Y,H,X,U){W(Y,H,U*(H-K),U*(X-Y))},initNonuniformCatmullRom:function(K,Y,H,X,U,N,G){let q=(Y-K)/U-(H-K)/(U+N)+(H-Y)/N,E=(H-Y)/N-(X-Y)/(N+G)+(X-H)/G;q*=N,E*=N,W(Y,H,q,E)},calc:function(K){let Y=K*K,H=Y*K;return J+Q*K+Z*Y+$*H}}}var xJ=new _,$Q=new HZ,WQ=new HZ,KQ=new HZ;class w6 extends s8{constructor(J=[],Q=!1,Z="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=Z,this.tension=$}getPoint(J,Q=new _){let Z=Q,$=this.points,W=$.length,K=(W-(this.closed?0:1))*J,Y=Math.floor(K),H=K-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/W)+1)*W;else if(H===0&&Y===W-1)Y=W-2,H=1;let X,U;if(this.closed||Y>0)X=$[(Y-1)%W];else xJ.subVectors($[0],$[1]).add($[0]),X=xJ;let N=$[Y%W],G=$[(Y+1)%W];if(this.closed||Y+2<W)U=$[(Y+2)%W];else xJ.subVectors($[W-1],$[W-2]).add($[W-1]),U=xJ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let q=this.curveType==="chordal"?0.5:0.25,E=Math.pow(X.distanceToSquared(N),q),F=Math.pow(N.distanceToSquared(G),q),R=Math.pow(G.distanceToSquared(U),q);if(F<0.0001)F=1;if(E<0.0001)E=F;if(R<0.0001)R=F;$Q.initNonuniformCatmullRom(X.x,N.x,G.x,U.x,E,F,R),WQ.initNonuniformCatmullRom(X.y,N.y,G.y,U.y,E,F,R),KQ.initNonuniformCatmullRom(X.z,N.z,G.z,U.z,E,F,R)}else if(this.curveType==="catmullrom")$Q.initCatmullRom(X.x,N.x,G.x,U.x,this.tension),WQ.initCatmullRom(X.y,N.y,G.y,U.y,this.tension),KQ.initCatmullRom(X.z,N.z,G.z,U.z,this.tension);return Z.set($Q.calc(H),WQ.calc(H),KQ.calc(H)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let $=this.points[Q];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push(new _().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function N$(J,Q,Z,$,W){let K=($-Q)*0.5,Y=(W-Z)*0.5,H=J*J,X=J*H;return(2*Z-2*$+K+Y)*X+(-3*Z+3*$-2*K-Y)*H+K*J+Z}function EH(J,Q){let Z=1-J;return Z*Z*Q}function DH(J,Q){return 2*(1-J)*J*Q}function OH(J,Q){return J*J*Q}function l6(J,Q,Z,$){return EH(J,Q)+DH(J,Z)+OH(J,$)}function FH(J,Q){let Z=1-J;return Z*Z*Z*Q}function RH(J,Q){let Z=1-J;return 3*Z*Z*J*Q}function MH(J,Q){return 3*(1-J)*J*J*Q}function kH(J,Q){return J*J*J*Q}function u6(J,Q,Z,$,W){return FH(J,Q)+RH(J,Z)+MH(J,$)+kH(J,W)}class R7 extends s8{constructor(J=new X0,Q=new X0,Z=new X0,$=new X0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=Z,this.v3=$}getPoint(J,Q=new X0){let Z=Q,$=this.v0,W=this.v1,K=this.v2,Y=this.v3;return Z.set(u6(J,$.x,W.x,K.x,Y.x),u6(J,$.y,W.y,K.y,Y.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class YZ extends s8{constructor(J=new _,Q=new _,Z=new _,$=new _){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z,this.v3=$}getPoint(J,Q=new _){let Z=Q,$=this.v0,W=this.v1,K=this.v2,Y=this.v3;return Z.set(u6(J,$.x,W.x,K.x,Y.x),u6(J,$.y,W.y,K.y,Y.y),u6(J,$.z,W.z,K.z,Y.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class M7 extends s8{constructor(J=new X0,Q=new X0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new X0){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new X0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class UZ extends s8{constructor(J=new _,Q=new _){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new _){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new _){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class k7 extends s8{constructor(J=new X0,Q=new X0,Z=new X0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new X0){let Z=Q,$=this.v0,W=this.v1,K=this.v2;return Z.set(l6(J,$.x,W.x,K.x),l6(J,$.y,W.y,K.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class V7 extends s8{constructor(J=new _,Q=new _,Z=new _){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new _){let Z=Q,$=this.v0,W=this.v1,K=this.v2;return Z.set(l6(J,$.x,W.x,K.x),l6(J,$.y,W.y,K.y),l6(J,$.z,W.z,K.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class L7 extends s8{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new X0){let Z=Q,$=this.points,W=($.length-1)*J,K=Math.floor(W),Y=W-K,H=$[K===0?K:K-1],X=$[K],U=$[K>$.length-2?$.length-1:K+1],N=$[K>$.length-3?$.length-1:K+2];return Z.set(N$(Y,H.x,X.x,U.x,N.x),N$(Y,H.y,X.y,U.y,N.y)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let $=this.points[Q];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push(new X0().fromArray($))}return this}}var dJ=Object.freeze({__proto__:null,ArcCurve:KZ,CatmullRomCurve3:w6,CubicBezierCurve:R7,CubicBezierCurve3:YZ,EllipseCurve:UJ,LineCurve:M7,LineCurve3:UZ,QuadraticBezierCurve:k7,QuadraticBezierCurve3:V7,SplineCurve:L7});class XZ extends s8{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let Z=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dJ[Z](Q,J))}return this}getPoint(J,Q){let Z=J*this.getLength(),$=this.getCurveLengths(),W=0;while(W<$.length){if($[W]>=Z){let K=$[W]-Z,Y=this.curves[W],H=Y.getLength(),X=H===0?0:1-K/H;return Y.getPointAt(X,Q)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let Z=0,$=this.curves.length;Z<$;Z++)Q+=this.curves[Z].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],Z;for(let $=0,W=this.curves;$<W.length;$++){let K=W[$],Y=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,H=K.getPoints(Y);for(let X=0;X<H.length;X++){let U=H[X];if(Z&&Z.equals(U))continue;Q.push(U),Z=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,Z=J.curves.length;Q<Z;Q++){let $=J.curves[Q];this.curves.push($.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,Z=this.curves.length;Q<Z;Q++){let $=this.curves[Q];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,Z=J.curves.length;Q<Z;Q++){let $=J.curves[Q];this.curves.push(new dJ[$.type]().fromJSON($))}return this}}class lJ extends XZ{constructor(J){super();if(this.type="Path",this.currentPoint=new X0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,Z=J.length;Q<Z;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let Z=new M7(this.currentPoint.clone(),new X0(J,Q));return this.curves.push(Z),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,Z,$){let W=new k7(this.currentPoint.clone(),new X0(J,Q),new X0(Z,$));return this.curves.push(W),this.currentPoint.set(Z,$),this}bezierCurveTo(J,Q,Z,$,W,K){let Y=new R7(this.currentPoint.clone(),new X0(J,Q),new X0(Z,$),new X0(W,K));return this.curves.push(Y),this.currentPoint.set(W,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),Z=new L7(Q);return this.curves.push(Z),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,Z,$,W,K){let Y=this.currentPoint.x,H=this.currentPoint.y;return this.absarc(J+Y,Q+H,Z,$,W,K),this}absarc(J,Q,Z,$,W,K){return this.absellipse(J,Q,Z,Z,$,W,K),this}ellipse(J,Q,Z,$,W,K,Y,H){let X=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+X,Q+U,Z,$,W,K,Y,H),this}absellipse(J,Q,Z,$,W,K,Y,H){let X=new UJ(J,Q,Z,$,W,K,Y,H);if(this.curves.length>0){let N=X.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(X);let U=X.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class XJ extends P8{constructor(J=1,Q=32,Z=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:Z,thetaLength:$},Q=Math.max(3,Q);let W=[],K=[],Y=[],H=[],X=new _,U=new X0;K.push(0,0,0),Y.push(0,0,1),H.push(0.5,0.5);for(let N=0,G=3;N<=Q;N++,G+=3){let q=Z+N/Q*$;X.x=J*Math.cos(q),X.y=J*Math.sin(q),K.push(X.x,X.y,X.z),Y.push(0,0,1),U.x=(K[G]/J+1)/2,U.y=(K[G+1]/J+1)/2,H.push(U.x,U.y)}for(let N=1;N<=Q;N++)W.push(N,N+1,0);this.setIndex(W),this.setAttribute("position",new K8(K,3)),this.setAttribute("normal",new K8(Y,3)),this.setAttribute("uv",new K8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new XJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class X8 extends P8{constructor(J=1,Q=1,Z=1,$=32,W=1,K=!1,Y=0,H=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:Z,radialSegments:$,heightSegments:W,openEnded:K,thetaStart:Y,thetaLength:H};let X=this;$=Math.floor($),W=Math.floor(W);let U=[],N=[],G=[],q=[],E=0,F=[],R=Z/2,D=0;if(O(),K===!1){if(J>0)B(!0);if(Q>0)B(!1)}this.setIndex(U),this.setAttribute("position",new K8(N,3)),this.setAttribute("normal",new K8(G,3)),this.setAttribute("uv",new K8(q,2));function O(){let M=new _,C=new _,S=0,w=(Q-J)/Z;for(let P=0;P<=W;P++){let x=[],V=P/W,L=V*(Q-J)+J;for(let T=0;T<=$;T++){let y=T/$,h=y*H+Y,g=Math.sin(h),c=Math.cos(h);C.x=L*g,C.y=-V*Z+R,C.z=L*c,N.push(C.x,C.y,C.z),M.set(g,w,c).normalize(),G.push(M.x,M.y,M.z),q.push(y,1-V),x.push(E++)}F.push(x)}for(let P=0;P<$;P++)for(let x=0;x<W;x++){let V=F[x][P],L=F[x+1][P],T=F[x+1][P+1],y=F[x][P+1];if(J>0||x!==0)U.push(V,L,y),S+=3;if(Q>0||x!==W-1)U.push(L,T,y),S+=3}X.addGroup(D,S,0),D+=S}function B(M){let C=E,S=new X0,w=new _,P=0,x=M===!0?J:Q,V=M===!0?1:-1;for(let T=1;T<=$;T++)N.push(0,R*V,0),G.push(0,V,0),q.push(0.5,0.5),E++;let L=E;for(let T=0;T<=$;T++){let h=T/$*H+Y,g=Math.cos(h),c=Math.sin(h);w.x=x*c,w.y=R*V,w.z=x*g,N.push(w.x,w.y,w.z),G.push(0,V,0),S.x=g*0.5+0.5,S.y=c*0.5*V+0.5,q.push(S.x,S.y),E++}for(let T=0;T<$;T++){let y=C+T,h=L+T;if(M===!0)U.push(h,h+1,y);else U.push(h+1,h,y);P+=3}X.addGroup(D,P,M===!0?1:2),D+=P}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new X8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class J9 extends lJ{constructor(J){super(J);this.uuid=d9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let Z=0,$=this.holes.length;Z<$;Z++)Q[Z]=this.holes[Z].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,Z=J.holes.length;Q<Z;Q++){let $=J.holes[Q];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,Z=this.holes.length;Q<Z;Q++){let $=this.holes[Q];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,Z=J.holes.length;Q<Z;Q++){let $=J.holes[Q];this.holes.push(new lJ().fromJSON($))}return this}}var VH={triangulate:function(J,Q,Z=2){let $=Q&&Q.length,W=$?Q[0]*Z:J.length,K=CW(J,0,W,Z,!0),Y=[];if(!K||K.next===K.prev)return Y;let H,X,U,N,G,q,E;if($)K=CH(J,Q,K,Z);if(J.length>80*Z){H=U=J[0],X=N=J[1];for(let F=Z;F<W;F+=Z){if(G=J[F],q=J[F+1],G<H)H=G;if(q<X)X=q;if(G>U)U=G;if(q>N)N=q}E=Math.max(U-H,N-X),E=E!==0?32767/E:0}return s6(K,Y,Z,H,X,E,0),Y}};function CW(J,Q,Z,$,W){let K,Y;if(W===bH(J,Q,Z,$)>0)for(K=Q;K<Z;K+=$)Y=G$(K,J[K],J[K+1],Y);else for(K=Z-$;K>=Q;K-=$)Y=G$(K,J[K],J[K+1],Y);if(Y&&z7(Y,Y.next))i6(Y),Y=Y.next;return Y}function x9(J,Q){if(!J)return J;if(!Q)Q=J;let Z=J,$;do if($=!1,!Z.steiner&&(z7(Z,Z.next)||E8(Z.prev,Z,Z.next)===0)){if(i6(Z),Z=Q=Z.prev,Z===Z.next)break;$=!0}else Z=Z.next;while($||Z!==Q);return Q}function s6(J,Q,Z,$,W,K,Y){if(!J)return;if(!Y&&K)TH(J,$,W,K);let H=J,X,U;while(J.prev!==J.next){if(X=J.prev,U=J.next,K?zH(J,$,W,K):LH(J)){Q.push(X.i/Z|0),Q.push(J.i/Z|0),Q.push(U.i/Z|0),i6(J),J=U.next,H=U.next;continue}if(J=U,J===H){if(!Y)s6(x9(J),Q,Z,$,W,K,1);else if(Y===1)J=BH(x9(J),Q,Z),s6(J,Q,Z,$,W,K,2);else if(Y===2)IH(J,Q,Z,$,W,K);break}}}function LH(J){let Q=J.prev,Z=J,$=J.next;if(E8(Q,Z,$)>=0)return!1;let W=Q.x,K=Z.x,Y=$.x,H=Q.y,X=Z.y,U=$.y,N=W<K?W<Y?W:Y:K<Y?K:Y,G=H<X?H<U?H:U:X<U?X:U,q=W>K?W>Y?W:Y:K>Y?K:Y,E=H>X?H>U?H:U:X>U?X:U,F=$.next;while(F!==Q){if(F.x>=N&&F.x<=q&&F.y>=G&&F.y<=E&&D6(W,H,K,X,Y,U,F.x,F.y)&&E8(F.prev,F,F.next)>=0)return!1;F=F.next}return!0}function zH(J,Q,Z,$){let W=J.prev,K=J,Y=J.next;if(E8(W,K,Y)>=0)return!1;let H=W.x,X=K.x,U=Y.x,N=W.y,G=K.y,q=Y.y,E=H<X?H<U?H:U:X<U?X:U,F=N<G?N<q?N:q:G<q?G:q,R=H>X?H>U?H:U:X>U?X:U,D=N>G?N>q?N:q:G>q?G:q,O=UQ(E,F,Q,Z,$),B=UQ(R,D,Q,Z,$),M=J.prevZ,C=J.nextZ;while(M&&M.z>=O&&C&&C.z<=B){if(M.x>=E&&M.x<=R&&M.y>=F&&M.y<=D&&M!==W&&M!==Y&&D6(H,N,X,G,U,q,M.x,M.y)&&E8(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,C.x>=E&&C.x<=R&&C.y>=F&&C.y<=D&&C!==W&&C!==Y&&D6(H,N,X,G,U,q,C.x,C.y)&&E8(C.prev,C,C.next)>=0)return!1;C=C.nextZ}while(M&&M.z>=O){if(M.x>=E&&M.x<=R&&M.y>=F&&M.y<=D&&M!==W&&M!==Y&&D6(H,N,X,G,U,q,M.x,M.y)&&E8(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(C&&C.z<=B){if(C.x>=E&&C.x<=R&&C.y>=F&&C.y<=D&&C!==W&&C!==Y&&D6(H,N,X,G,U,q,C.x,C.y)&&E8(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function BH(J,Q,Z){let $=J;do{let W=$.prev,K=$.next.next;if(!z7(W,K)&&wW(W,$,$.next,K)&&n6(W,K)&&n6(K,W))Q.push(W.i/Z|0),Q.push($.i/Z|0),Q.push(K.i/Z|0),i6($),i6($.next),$=J=K;$=$.next}while($!==J);return x9($)}function IH(J,Q,Z,$,W,K){let Y=J;do{let H=Y.next.next;while(H!==Y.prev){if(Y.i!==H.i&&yH(Y,H)){let X=_W(Y,H);Y=x9(Y,Y.next),X=x9(X,X.next),s6(Y,Q,Z,$,W,K,0),s6(X,Q,Z,$,W,K,0);return}H=H.next}Y=Y.next}while(Y!==J)}function CH(J,Q,Z,$){let W=[],K,Y,H,X,U;for(K=0,Y=Q.length;K<Y;K++){if(H=Q[K]*$,X=K<Y-1?Q[K+1]*$:J.length,U=CW(J,H,X,$,!1),U===U.next)U.steiner=!0;W.push(jH(U))}W.sort(wH);for(K=0;K<W.length;K++)Z=_H(W[K],Z);return Z}function wH(J,Q){return J.x-Q.x}function _H(J,Q){let Z=AH(J,Q);if(!Z)return Q;let $=_W(Z,J);return x9($,$.next),x9(Z,Z.next)}function AH(J,Q){let Z=Q,$=-1/0,W,K=J.x,Y=J.y;do{if(Y<=Z.y&&Y>=Z.next.y&&Z.next.y!==Z.y){let q=Z.x+(Y-Z.y)*(Z.next.x-Z.x)/(Z.next.y-Z.y);if(q<=K&&q>$){if($=q,W=Z.x<Z.next.x?Z:Z.next,q===K)return W}}Z=Z.next}while(Z!==Q);if(!W)return null;let H=W,X=W.x,U=W.y,N=1/0,G;Z=W;do{if(K>=Z.x&&Z.x>=X&&K!==Z.x&&D6(Y<U?K:$,Y,X,U,Y<U?$:K,Y,Z.x,Z.y)){if(G=Math.abs(Y-Z.y)/(K-Z.x),n6(Z,J)&&(G<N||G===N&&(Z.x>W.x||Z.x===W.x&&PH(W,Z))))W=Z,N=G}Z=Z.next}while(Z!==H);return W}function PH(J,Q){return E8(J.prev,J,Q.prev)<0&&E8(Q.next,J,J.next)<0}function TH(J,Q,Z,$){let W=J;do{if(W.z===0)W.z=UQ(W.x,W.y,Q,Z,$);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,SH(W)}function SH(J){let Q,Z,$,W,K,Y,H,X,U=1;do{Z=J,J=null,K=null,Y=0;while(Z){Y++,$=Z,H=0;for(Q=0;Q<U;Q++)if(H++,$=$.nextZ,!$)break;X=U;while(H>0||X>0&&$){if(H!==0&&(X===0||!$||Z.z<=$.z))W=Z,Z=Z.nextZ,H--;else W=$,$=$.nextZ,X--;if(K)K.nextZ=W;else J=W;W.prevZ=K,K=W}Z=$}K.nextZ=null,U*=2}while(Y>1);return J}function UQ(J,Q,Z,$,W){return J=(J-Z)*W|0,Q=(Q-$)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function jH(J){let Q=J,Z=J;do{if(Q.x<Z.x||Q.x===Z.x&&Q.y<Z.y)Z=Q;Q=Q.next}while(Q!==J);return Z}function D6(J,Q,Z,$,W,K,Y,H){return(W-Y)*(Q-H)>=(J-Y)*(K-H)&&(J-Y)*($-H)>=(Z-Y)*(Q-H)&&(Z-Y)*(K-H)>=(W-Y)*($-H)}function yH(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!fH(J,Q)&&(n6(J,Q)&&n6(Q,J)&&vH(J,Q)&&(E8(J.prev,J,Q.prev)||E8(J,Q.prev,Q))||z7(J,Q)&&E8(J.prev,J,J.next)>0&&E8(Q.prev,Q,Q.next)>0)}function E8(J,Q,Z){return(Q.y-J.y)*(Z.x-Q.x)-(Q.x-J.x)*(Z.y-Q.y)}function z7(J,Q){return J.x===Q.x&&J.y===Q.y}function wW(J,Q,Z,$){let W=pJ(E8(J,Q,Z)),K=pJ(E8(J,Q,$)),Y=pJ(E8(Z,$,J)),H=pJ(E8(Z,$,Q));if(W!==K&&Y!==H)return!0;if(W===0&&gJ(J,Z,Q))return!0;if(K===0&&gJ(J,$,Q))return!0;if(Y===0&&gJ(Z,J,$))return!0;if(H===0&&gJ(Z,Q,$))return!0;return!1}function gJ(J,Q,Z){return Q.x<=Math.max(J.x,Z.x)&&Q.x>=Math.min(J.x,Z.x)&&Q.y<=Math.max(J.y,Z.y)&&Q.y>=Math.min(J.y,Z.y)}function pJ(J){return J>0?1:J<0?-1:0}function fH(J,Q){let Z=J;do{if(Z.i!==J.i&&Z.next.i!==J.i&&Z.i!==Q.i&&Z.next.i!==Q.i&&wW(Z,Z.next,J,Q))return!0;Z=Z.next}while(Z!==J);return!1}function n6(J,Q){return E8(J.prev,J,J.next)<0?E8(J,Q,J.next)>=0&&E8(J,J.prev,Q)>=0:E8(J,Q,J.prev)<0||E8(J,J.next,Q)<0}function vH(J,Q){let Z=J,$=!1,W=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if(Z.y>K!==Z.next.y>K&&Z.next.y!==Z.y&&W<(Z.next.x-Z.x)*(K-Z.y)/(Z.next.y-Z.y)+Z.x)$=!$;Z=Z.next}while(Z!==J);return $}function _W(J,Q){let Z=new XQ(J.i,J.x,J.y),$=new XQ(Q.i,Q.x,Q.y),W=J.next,K=Q.prev;return J.next=Q,Q.prev=J,Z.next=W,W.prev=Z,$.next=Z,Z.prev=$,K.next=$,$.prev=K,$}function G$(J,Q,Z,$){let W=new XQ(J,Q,Z);if(!$)W.prev=W,W.next=W;else W.next=$.next,W.prev=$,$.next.prev=W,$.next=W;return W}function i6(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function XQ(J,Q,Z){this.i=J,this.x=Q,this.y=Z,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bH(J,Q,Z,$){let W=0;for(let K=Q,Y=Z-$;K<Z;K+=$)W+=(J[Y]-J[K])*(J[K+1]+J[Y+1]),Y=K;return W}class D9{static area(J){let Q=J.length,Z=0;for(let $=Q-1,W=0;W<Q;$=W++)Z+=J[$].x*J[W].y-J[W].x*J[$].y;return Z*0.5}static isClockWise(J){return D9.area(J)<0}static triangulateShape(J,Q){let Z=[],$=[],W=[];q$(J),E$(Z,J);let K=J.length;Q.forEach(q$);for(let H=0;H<Q.length;H++)$.push(K),K+=Q[H].length,E$(Z,Q[H]);let Y=VH.triangulate(Z,$);for(let H=0;H<Y.length;H+=3)W.push(Y.slice(H,H+3));return W}}function q$(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function E$(J,Q){for(let Z=0;Z<Q.length;Z++)J.push(Q[Z].x),J.push(Q[Z].y)}class M9 extends P8{constructor(J=new J9([new X0(0.5,0.5),new X0(-0.5,0.5),new X0(-0.5,-0.5),new X0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let Z=this,$=[],W=[];for(let Y=0,H=J.length;Y<H;Y++){let X=J[Y];K(X)}this.setAttribute("position",new K8($,3)),this.setAttribute("uv",new K8(W,2)),this.computeVertexNormals();function K(Y){let H=[],X=Q.curveSegments!==void 0?Q.curveSegments:12,U=Q.steps!==void 0?Q.steps:1,N=Q.depth!==void 0?Q.depth:1,G=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,q=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,E=Q.bevelSize!==void 0?Q.bevelSize:q-0.1,F=Q.bevelOffset!==void 0?Q.bevelOffset:0,R=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,O=Q.UVGenerator!==void 0?Q.UVGenerator:hH,B,M=!1,C,S,w,P;if(D)B=D.getSpacedPoints(U),M=!0,G=!1,C=D.computeFrenetFrames(U,!1),S=new _,w=new _,P=new _;if(!G)R=0,q=0,E=0,F=0;let x=Y.extractPoints(X),V=x.shape,L=x.holes;if(!D9.isClockWise(V)){V=V.reverse();for(let n=0,K0=L.length;n<K0;n++){let I=L[n];if(D9.isClockWise(I))L[n]=I.reverse()}}let y=D9.triangulateShape(V,L),h=V;for(let n=0,K0=L.length;n<K0;n++){let I=L[n];V=V.concat(I)}function g(n,K0,I){if(!K0)console.error("THREE.ExtrudeGeometry: vec does not exist");return n.clone().addScaledVector(K0,I)}let c=V.length,d=y.length;function r(n,K0,I){let M0,H0,z0,Z0=n.x-K0.x,b0=n.y-K0.y,F0=I.x-n.x,_0=I.y-n.y,A=Z0*Z0+b0*b0,k=Z0*_0-b0*F0;if(Math.abs(k)>Number.EPSILON){let b=Math.sqrt(A),t=Math.sqrt(F0*F0+_0*_0),J0=K0.x-b0/b,i=K0.y+Z0/b,j0=I.x-_0/t,R0=I.y+F0/t,I0=((j0-J0)*_0-(R0-i)*F0)/(Z0*_0-b0*F0);M0=J0+Z0*I0-n.x,H0=i+b0*I0-n.y;let g0=M0*M0+H0*H0;if(g0<=2)return new X0(M0,H0);else z0=Math.sqrt(g0/2)}else{let b=!1;if(Z0>Number.EPSILON){if(F0>Number.EPSILON)b=!0}else if(Z0<-Number.EPSILON){if(F0<-Number.EPSILON)b=!0}else if(Math.sign(b0)===Math.sign(_0))b=!0;if(b)M0=-b0,H0=Z0,z0=Math.sqrt(A);else M0=Z0,H0=b0,z0=Math.sqrt(A/2)}return new X0(M0/z0,H0/z0)}let p=[];for(let n=0,K0=h.length,I=K0-1,M0=n+1;n<K0;n++,I++,M0++){if(I===K0)I=0;if(M0===K0)M0=0;p[n]=r(h[n],h[I],h[M0])}let N0=[],Y0,s=p.concat();for(let n=0,K0=L.length;n<K0;n++){let I=L[n];Y0=[];for(let M0=0,H0=I.length,z0=H0-1,Z0=M0+1;M0<H0;M0++,z0++,Z0++){if(z0===H0)z0=0;if(Z0===H0)Z0=0;Y0[M0]=r(I[M0],I[z0],I[Z0])}N0.push(Y0),s=s.concat(Y0)}for(let n=0;n<R;n++){let K0=n/R,I=q*Math.cos(K0*Math.PI/2),M0=E*Math.sin(K0*Math.PI/2)+F;for(let H0=0,z0=h.length;H0<z0;H0++){let Z0=g(h[H0],p[H0],M0);O0(Z0.x,Z0.y,-I)}for(let H0=0,z0=L.length;H0<z0;H0++){let Z0=L[H0];Y0=N0[H0];for(let b0=0,F0=Z0.length;b0<F0;b0++){let _0=g(Z0[b0],Y0[b0],M0);O0(_0.x,_0.y,-I)}}}let W0=E+F;for(let n=0;n<c;n++){let K0=G?g(V[n],s[n],W0):V[n];if(!M)O0(K0.x,K0.y,0);else w.copy(C.normals[0]).multiplyScalar(K0.x),S.copy(C.binormals[0]).multiplyScalar(K0.y),P.copy(B[0]).add(w).add(S),O0(P.x,P.y,P.z)}for(let n=1;n<=U;n++)for(let K0=0;K0<c;K0++){let I=G?g(V[K0],s[K0],W0):V[K0];if(!M)O0(I.x,I.y,N/U*n);else w.copy(C.normals[n]).multiplyScalar(I.x),S.copy(C.binormals[n]).multiplyScalar(I.y),P.copy(B[n]).add(w).add(S),O0(P.x,P.y,P.z)}for(let n=R-1;n>=0;n--){let K0=n/R,I=q*Math.cos(K0*Math.PI/2),M0=E*Math.sin(K0*Math.PI/2)+F;for(let H0=0,z0=h.length;H0<z0;H0++){let Z0=g(h[H0],p[H0],M0);O0(Z0.x,Z0.y,N+I)}for(let H0=0,z0=L.length;H0<z0;H0++){let Z0=L[H0];Y0=N0[H0];for(let b0=0,F0=Z0.length;b0<F0;b0++){let _0=g(Z0[b0],Y0[b0],M0);if(!M)O0(_0.x,_0.y,N+I);else O0(_0.x,_0.y+B[U-1].y,B[U-1].x+I)}}}u(),Q0();function u(){let n=$.length/3;if(G){let K0=0,I=c*K0;for(let M0=0;M0<d;M0++){let H0=y[M0];$0(H0[2]+I,H0[1]+I,H0[0]+I)}K0=U+R*2,I=c*K0;for(let M0=0;M0<d;M0++){let H0=y[M0];$0(H0[0]+I,H0[1]+I,H0[2]+I)}}else{for(let K0=0;K0<d;K0++){let I=y[K0];$0(I[2],I[1],I[0])}for(let K0=0;K0<d;K0++){let I=y[K0];$0(I[0]+c*U,I[1]+c*U,I[2]+c*U)}}Z.addGroup(n,$.length/3-n,0)}function Q0(){let n=$.length/3,K0=0;D0(h,K0),K0+=h.length;for(let I=0,M0=L.length;I<M0;I++){let H0=L[I];D0(H0,K0),K0+=H0.length}Z.addGroup(n,$.length/3-n,1)}function D0(n,K0){let I=n.length;while(--I>=0){let M0=I,H0=I-1;if(H0<0)H0=n.length-1;for(let z0=0,Z0=U+R*2;z0<Z0;z0++){let b0=c*z0,F0=c*(z0+1),_0=K0+M0+b0,A=K0+H0+b0,k=K0+H0+F0,b=K0+M0+F0;V0(_0,A,k,b)}}}function O0(n,K0,I){H.push(n),H.push(K0),H.push(I)}function $0(n,K0,I){v0(n),v0(K0),v0(I);let M0=$.length/3,H0=O.generateTopUV(Z,$,M0-3,M0-2,M0-1);T0(H0[0]),T0(H0[1]),T0(H0[2])}function V0(n,K0,I,M0){v0(n),v0(K0),v0(M0),v0(K0),v0(I),v0(M0);let H0=$.length/3,z0=O.generateSideWallUV(Z,$,H0-6,H0-3,H0-2,H0-1);T0(z0[0]),T0(z0[1]),T0(z0[3]),T0(z0[1]),T0(z0[2]),T0(z0[3])}function v0(n){$.push(H[n*3+0]),$.push(H[n*3+1]),$.push(H[n*3+2])}function T0(n){W.push(n.x),W.push(n.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,Z=this.parameters.options;return xH(Q,Z,J)}static fromJSON(J,Q){let Z=[];for(let W=0,K=J.shapes.length;W<K;W++){let Y=Q[J.shapes[W]];Z.push(Y)}let $=J.options.extrudePath;if($!==void 0)J.options.extrudePath=new dJ[$.type]().fromJSON($);return new M9(Z,J.options)}}var hH={generateTopUV:function(J,Q,Z,$,W){let K=Q[Z*3],Y=Q[Z*3+1],H=Q[$*3],X=Q[$*3+1],U=Q[W*3],N=Q[W*3+1];return[new X0(K,Y),new X0(H,X),new X0(U,N)]},generateSideWallUV:function(J,Q,Z,$,W,K){let Y=Q[Z*3],H=Q[Z*3+1],X=Q[Z*3+2],U=Q[$*3],N=Q[$*3+1],G=Q[$*3+2],q=Q[W*3],E=Q[W*3+1],F=Q[W*3+2],R=Q[K*3],D=Q[K*3+1],O=Q[K*3+2];if(Math.abs(H-N)<Math.abs(Y-U))return[new X0(Y,1-X),new X0(U,1-G),new X0(q,1-F),new X0(R,1-O)];else return[new X0(H,1-X),new X0(N,1-G),new X0(E,1-F),new X0(D,1-O)]}};function xH(J,Q,Z){if(Z.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let K=J[$];Z.shapes.push(K.uuid)}else Z.shapes.push(J.uuid);if(Z.options=Object.assign({},Q),Q.extrudePath!==void 0)Z.options.extrudePath=Q.extrudePath.toJSON();return Z}class f8 extends P8{constructor(J=1,Q=1,Z=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:$};let W=J/2,K=Q/2,Y=Math.floor(Z),H=Math.floor($),X=Y+1,U=H+1,N=J/Y,G=Q/H,q=[],E=[],F=[],R=[];for(let D=0;D<U;D++){let O=D*G-K;for(let B=0;B<X;B++){let M=B*N-W;E.push(M,-O,0),F.push(0,0,1),R.push(B/Y),R.push(1-D/H)}}for(let D=0;D<H;D++)for(let O=0;O<Y;O++){let B=O+X*D,M=O+X*(D+1),C=O+1+X*(D+1),S=O+1+X*D;q.push(B,M,S),q.push(M,C,S)}this.setIndex(q),this.setAttribute("position",new K8(E,3)),this.setAttribute("normal",new K8(F,3)),this.setAttribute("uv",new K8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f8(J.width,J.height,J.widthSegments,J.heightSegments)}}class NJ extends P8{constructor(J=new J9([new X0(0,0.5),new X0(-0.5,-0.5),new X0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let Z=[],$=[],W=[],K=[],Y=0,H=0;if(Array.isArray(J)===!1)X(J);else for(let U=0;U<J.length;U++)X(J[U]),this.addGroup(Y,H,U),Y+=H,H=0;this.setIndex(Z),this.setAttribute("position",new K8($,3)),this.setAttribute("normal",new K8(W,3)),this.setAttribute("uv",new K8(K,2));function X(U){let N=$.length/3,G=U.extractPoints(Q),q=G.shape,E=G.holes;if(D9.isClockWise(q)===!1)q=q.reverse();for(let R=0,D=E.length;R<D;R++){let O=E[R];if(D9.isClockWise(O)===!0)E[R]=O.reverse()}let F=D9.triangulateShape(q,E);for(let R=0,D=E.length;R<D;R++){let O=E[R];q=q.concat(O)}for(let R=0,D=q.length;R<D;R++){let O=q[R];$.push(O.x,O.y,0),W.push(0,0,1),K.push(O.x,O.y)}for(let R=0,D=F.length;R<D;R++){let O=F[R],B=O[0]+N,M=O[1]+N,C=O[2]+N;Z.push(B,M,C),H+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return gH(Q,J)}static fromJSON(J,Q){let Z=[];for(let $=0,W=J.shapes.length;$<W;$++){let K=Q[J.shapes[$]];Z.push(K)}return new NJ(Z,J.curveSegments)}}function gH(J,Q){if(Q.shapes=[],Array.isArray(J))for(let Z=0,$=J.length;Z<$;Z++){let W=J[Z];Q.shapes.push(W.uuid)}else Q.shapes.push(J.uuid);return Q}class _6 extends P8{constructor(J=1,Q=0.4,Z=12,$=48,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:Z,tubularSegments:$,arc:W},Z=Math.floor(Z),$=Math.floor($);let K=[],Y=[],H=[],X=[],U=new _,N=new _,G=new _;for(let q=0;q<=Z;q++)for(let E=0;E<=$;E++){let F=E/$*W,R=q/Z*Math.PI*2;N.x=(J+Q*Math.cos(R))*Math.cos(F),N.y=(J+Q*Math.cos(R))*Math.sin(F),N.z=Q*Math.sin(R),Y.push(N.x,N.y,N.z),U.x=J*Math.cos(F),U.y=J*Math.sin(F),G.subVectors(N,U).normalize(),H.push(G.x,G.y,G.z),X.push(E/$),X.push(q/Z)}for(let q=1;q<=Z;q++)for(let E=1;E<=$;E++){let F=($+1)*q+E-1,R=($+1)*(q-1)+E-1,D=($+1)*(q-1)+E,O=($+1)*q+E;K.push(F,R,O),K.push(R,D,O)}this.setIndex(K),this.setAttribute("position",new K8(Y,3)),this.setAttribute("normal",new K8(H,3)),this.setAttribute("uv",new K8(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new _6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class A6 extends P8{constructor(J=new V7(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),Q=64,Z=1,$=8,W=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:Z,radialSegments:$,closed:W};let K=J.computeFrenetFrames(Q,W);this.tangents=K.tangents,this.normals=K.normals,this.binormals=K.binormals;let Y=new _,H=new _,X=new X0,U=new _,N=[],G=[],q=[],E=[];F(),this.setIndex(E),this.setAttribute("position",new K8(N,3)),this.setAttribute("normal",new K8(G,3)),this.setAttribute("uv",new K8(q,2));function F(){for(let B=0;B<Q;B++)R(B);R(W===!1?Q:0),O(),D()}function R(B){U=J.getPointAt(B/Q,U);let M=K.normals[B],C=K.binormals[B];for(let S=0;S<=$;S++){let w=S/$*Math.PI*2,P=Math.sin(w),x=-Math.cos(w);H.x=x*M.x+P*C.x,H.y=x*M.y+P*C.y,H.z=x*M.z+P*C.z,H.normalize(),G.push(H.x,H.y,H.z),Y.x=U.x+Z*H.x,Y.y=U.y+Z*H.y,Y.z=U.z+Z*H.z,N.push(Y.x,Y.y,Y.z)}}function D(){for(let B=1;B<=Q;B++)for(let M=1;M<=$;M++){let C=($+1)*(B-1)+(M-1),S=($+1)*B+(M-1),w=($+1)*B+M,P=($+1)*(B-1)+M;E.push(C,S,P),E.push(S,w,P)}}function O(){for(let B=0;B<=Q;B++)for(let M=0;M<=$;M++)X.x=B/Q,X.y=M/$,q.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new A6(new dJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class r0 extends c9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class NZ extends c9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class GZ extends c9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function mJ(J,Q,Z){if(!J||!Z&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function pH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class P6{constructor(J,Q,Z,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,$=Q[Z],W=Q[Z-1];Z:{J:{let K;Q:{$:if(!(J<$)){for(let Y=Z+2;;){if($===void 0){if(J<W)break $;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===Y)break;if(W=$,$=Q[++Z],J<$)break J}K=Q.length;break Q}if(!(J>=W)){let Y=Q[1];if(J<Y)Z=2,W=Y;for(let H=Z-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===H)break;if($=W,W=Q[--Z-1],J>=W)break J}K=Z,Z=0;break Q}break Z}while(Z<K){let Y=Z+K>>>1;if(J<Q[Y])K=Y;else Z=Y+1}if($=Q[Z],W=Q[Z-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,W,$)}return this.interpolate_(Z,W,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,$=this.valueSize,W=J*$;for(let K=0;K!==$;++K)Q[K]=Z[W+K];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class qZ extends P6{constructor(J,Q,Z,$){super(J,Q,Z,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let $=this.parameterPositions,W=J-2,K=J+1,Y=$[W],H=$[K];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,Y=2*Q-Z;break;case 2402:W=$.length-2,Y=Q+$[W]-$[W+1];break;default:W=J,Y=Z}if(H===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,H=2*Z-Q;break;case 2402:K=1,H=Z+$[1]-$[0];break;default:K=J-1,H=Q}let X=(Z-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-Y),this._weightNext=X/(H-Z),this._offsetPrev=W*U,this._offsetNext=K*U}interpolate_(J,Q,Z,$){let W=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,H=J*Y,X=H-Y,U=this._offsetPrev,N=this._offsetNext,G=this._weightPrev,q=this._weightNext,E=(Z-Q)/($-Q),F=E*E,R=F*E,D=-G*R+2*G*F-G*E,O=(1+G)*R+(-1.5-2*G)*F+(-0.5+G)*E+1,B=(-1-q)*R+(1.5+q)*F+0.5*E,M=q*R-q*F;for(let C=0;C!==Y;++C)W[C]=D*K[U+C]+O*K[X+C]+B*K[H+C]+M*K[N+C];return W}}class EZ extends P6{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J,Q,Z,$){let W=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,H=J*Y,X=H-Y,U=(Z-Q)/($-Q),N=1-U;for(let G=0;G!==Y;++G)W[G]=K[X+G]*N+K[H+G]*U;return W}}class DZ extends P6{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class Q9{constructor(J,Q,Z,$){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=mJ(Q,this.TimeBufferType),this.values=mJ(Z,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:mJ(J.times,Array),values:mJ(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)Z.interpolation=$}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new DZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new EZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new qZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(Z);return console.warn("THREE.KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,$=Q.length;Z!==$;++Z)Q[Z]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,$=Q.length;Z!==$;++Z)Q[Z]*=J}return this}trim(J,Q){let Z=this.times,$=Z.length,W=0,K=$-1;while(W!==$&&Z[W]<J)++W;while(K!==-1&&Z[K]>Q)--K;if(++K,W!==0||K!==$){if(W>=K)K=Math.max(K,1),W=K-1;let Y=this.getValueSize();this.times=Z.slice(W,K),this.values=this.values.slice(W*Y,K*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,$=this.values,W=Z.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let Y=0;Y!==W;Y++){let H=Z[Y];if(typeof H==="number"&&isNaN(H)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,H),J=!1;break}if(K!==null&&K>H){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,H,K),J=!1;break}K=H}if($!==void 0){if(pH($))for(let Y=0,H=$.length;Y!==H;++Y){let X=$[Y];if(isNaN(X)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),$=this.getInterpolation()===2302,W=J.length-1,K=1;for(let Y=1;Y<W;++Y){let H=!1,X=J[Y],U=J[Y+1];if(X!==U&&(Y!==1||X!==J[0]))if(!$){let N=Y*Z,G=N-Z,q=N+Z;for(let E=0;E!==Z;++E){let F=Q[N+E];if(F!==Q[G+E]||F!==Q[q+E]){H=!0;break}}}else H=!0;if(H){if(Y!==K){J[K]=J[Y];let N=Y*Z,G=K*Z;for(let q=0;q!==Z;++q)Q[G+q]=Q[N+q]}++K}}if(W>0){J[K]=J[W];for(let Y=W*Z,H=K*Z,X=0;X!==Z;++X)Q[H+X]=Q[Y+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),$=new this.constructor(this.name,J,Q);return $.createInterpolant=this.createInterpolant,$}}Q9.prototype.TimeBufferType=Float32Array;Q9.prototype.ValueBufferType=Float32Array;Q9.prototype.DefaultInterpolation=2301;class n9 extends Q9{constructor(J,Q,Z){super(J,Q,Z)}}n9.prototype.ValueTypeName="bool";n9.prototype.ValueBufferType=Array;n9.prototype.DefaultInterpolation=2300;n9.prototype.InterpolantFactoryMethodLinear=void 0;n9.prototype.InterpolantFactoryMethodSmooth=void 0;class OZ extends Q9{}OZ.prototype.ValueTypeName="color";class FZ extends Q9{}FZ.prototype.ValueTypeName="number";class RZ extends P6{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J,Q,Z,$){let W=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,H=(Z-Q)/($-Q),X=J*Y;for(let U=X+Y;X!==U;X+=4)e8.slerpFlat(W,0,K,X-Y,K,X,H);return W}}class B7 extends Q9{InterpolantFactoryMethodLinear(J){return new RZ(this.times,this.values,this.getValueSize(),J)}}B7.prototype.ValueTypeName="quaternion";B7.prototype.InterpolantFactoryMethodSmooth=void 0;class i9 extends Q9{constructor(J,Q,Z){super(J,Q,Z)}}i9.prototype.ValueTypeName="string";i9.prototype.ValueBufferType=Array;i9.prototype.DefaultInterpolation=2300;i9.prototype.InterpolantFactoryMethodLinear=void 0;i9.prototype.InterpolantFactoryMethodSmooth=void 0;class MZ extends Q9{}MZ.prototype.ValueTypeName="vector";class kZ{constructor(J,Q,Z){let $=this,W=!1,K=0,Y=0,H=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this.itemStart=function(U){if(Y++,W===!1){if($.onStart!==void 0)$.onStart(U,K,Y)}W=!0},this.itemEnd=function(U){if(K++,$.onProgress!==void 0)$.onProgress(U,K,Y);if(K===Y){if(W=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(U){if($.onError!==void 0)$.onError(U)},this.resolveURL=function(U){if(H)return H(U);return U},this.setURLModifier=function(U){return H=U,this},this.addHandler=function(U,N){return X.push(U,N),this},this.removeHandler=function(U){let N=X.indexOf(U);if(N!==-1)X.splice(N,2);return this},this.getHandler=function(U){for(let N=0,G=X.length;N<G;N+=2){let q=X[N],E=X[N+1];if(q.global)q.lastIndex=0;if(q.test(U))return E}return null}}}var AW=new kZ;class VZ{constructor(J){this.manager=J!==void 0?J:AW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let Z=this;return new Promise(function($,W){Z.load(J,$,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}VZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class T6 extends M8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new i0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class I7 extends T6{constructor(J,Q,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(M8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var HQ=new U8,D$=new _,O$=new _;class C7{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new X0(512,512),this.map=null,this.mapPass=null,this.matrix=new U8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new YJ,this._frameExtents=new X0(1,1),this._viewportCount=1,this._viewports=[new W8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,Z=this.matrix;D$.setFromMatrixPosition(J.matrixWorld),Q.position.copy(D$),O$.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(O$),Q.updateMatrixWorld(),HQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(HQ),Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Z.multiply(HQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class PW extends C7{constructor(){super(new C8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,Z=h9*2*J.angle*this.focus,$=this.mapSize.width/this.mapSize.height,W=J.distance||Q.far;if(Z!==Q.fov||$!==Q.aspect||W!==Q.far)Q.fov=Z,Q.aspect=$,Q.far=W,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class w7 extends T6{constructor(J,Q,Z=0,$=Math.PI/3,W=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(M8.DEFAULT_UP),this.updateMatrix(),this.target=new M8,this.distance=Z,this.angle=$,this.penumbra=W,this.decay=K,this.map=null,this.shadow=new PW}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var F$=new U8,p6=new _,YQ=new _;class TW extends C7{constructor(){super(new C8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new X0(4,2),this._viewportCount=6,this._viewports=[new W8(2,1,1,1),new W8(0,1,1,1),new W8(3,1,1,1),new W8(1,1,1,1),new W8(3,0,1,1),new W8(1,0,1,1)],this._cubeDirections=[new _(1,0,0),new _(-1,0,0),new _(0,0,1),new _(0,0,-1),new _(0,1,0),new _(0,-1,0)],this._cubeUps=[new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,0,1),new _(0,0,-1)]}updateMatrices(J,Q=0){let Z=this.camera,$=this.matrix,W=J.distance||Z.far;if(W!==Z.far)Z.far=W,Z.updateProjectionMatrix();p6.setFromMatrixPosition(J.matrixWorld),Z.position.copy(p6),YQ.copy(Z.position),YQ.add(this._cubeDirections[Q]),Z.up.copy(this._cubeUps[Q]),Z.lookAt(YQ),Z.updateMatrixWorld(),$.makeTranslation(-p6.x,-p6.y,-p6.z),F$.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(F$)}}class o9 extends T6{constructor(J,Q,Z=0,$=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=Z,this.decay=$,this.shadow=new TW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class _7 extends E7{constructor(J=-1,Q=1,Z=1,$=-1,W=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=$,this.near=W,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,$,W,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=$,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,$=(this.top+this.bottom)/2,W=Z-J,K=Z+J,Y=$+Q,H=$-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=X*this.view.offsetX,K=W+X*this.view.width,Y-=U*this.view.offsetY,H=Y-U*this.view.height}this.projectionMatrix.makeOrthographic(W,K,Y,H,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class SW extends C7{constructor(){super(new _7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class GJ extends T6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(M8.DEFAULT_UP),this.updateMatrix(),this.target=new M8,this.shadow=new SW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class LZ extends C8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var zZ="\\[\\]\\.:\\/",mH=new RegExp("["+zZ+"]","g"),BZ="[^"+zZ+"]",dH="[^"+zZ.replace("\\.","")+"]",lH=/((?:WC+[\/:])*)/.source.replace("WC",BZ),uH=/(WCOD+)?/.source.replace("WCOD",dH),cH=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",BZ),sH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",BZ),nH=new RegExp("^"+lH+uH+cH+sH+"$"),iH=["material","materials","bones","map"];class jW{constructor(J,Q,Z){let $=Z||$8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,$)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,$=this._bindings[Z];if($!==void 0)$.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let $=this._targetGroup.nCachedObjects_,W=Z.length;$!==W;++$)Z[$].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class $8{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||$8.parseTrackName(Q),this.node=$8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new $8(J,Q,Z);else return new $8.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(mH,"")}static parseTrackName(J){let Q=nH.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},$=Z.nodeName&&Z.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let W=Z.nodeName.substring($+1);if(iH.indexOf(W)!==-1)Z.nodeName=Z.nodeName.substring(0,$),Z.objectName=W}if(Z.propertyName===null||Z.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function(W){for(let K=0;K<W.length;K++){let Y=W[K];if(Y.name===Q||Y.uuid===Q)return Y;let H=Z(Y.children);if(H)return H}return null},$=Z(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let $=0,W=Z.length;$!==W;++$)J[Q++]=Z[$]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let $=0,W=Z.length;$!==W;++$)Z[$]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let $=0,W=Z.length;$!==W;++$)Z[$]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let $=0,W=Z.length;$!==W;++$)Z[$]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,$=Q.propertyName,W=Q.propertyIndex;if(!J)J=$8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let X=Q.objectIndex;switch(Z){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(X!==void 0){if(J[X]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[$];if(K===void 0){let X=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+X+"."+$+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let H=this.BindingType.Direct;if(W!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}H=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=W}else if(K.fromArray!==void 0&&K.toArray!==void 0)H=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))H=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=$;this.getValue=this.GetterByBindingType[H],this.setValue=this.SetterByBindingTypeAndVersioning[H][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}$8.Composite=jW;$8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$8.prototype.GetterByBindingType=[$8.prototype._getValue_direct,$8.prototype._getValue_array,$8.prototype._getValue_arrayElement,$8.prototype._getValue_toArray];$8.prototype.SetterByBindingTypeAndVersioning=[[$8.prototype._setValue_direct,$8.prototype._setValue_direct_setNeedsUpdate,$8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$8.prototype._setValue_array,$8.prototype._setValue_array_setNeedsUpdate,$8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$8.prototype._setValue_arrayElement,$8.prototype._setValue_arrayElement_setNeedsUpdate,$8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$8.prototype._setValue_fromArray,$8.prototype._setValue_fromArray_setNeedsUpdate,$8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iN=new Float32Array(1);class qJ{constructor(J=1,Q=0,Z=0){return this.radius=J,this.phi=Q,this.theta=Z,this}set(J,Q,Z){return this.radius=J,this.phi=Q,this.theta=Z,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=u0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,Z){if(this.radius=Math.sqrt(J*J+Q*Q+Z*Z),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,Z),this.phi=Math.acos(u0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class A7 extends F9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function IZ(J,Q,Z,$){let W=oH($);switch(Z){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/W.components*W.byteLength;case 1029:return J*Q/W.components*W.byteLength;case 1030:return J*Q*2/W.components*W.byteLength;case 1031:return J*Q*2/W.components*W.byteLength;case 1022:return J*Q*3/W.components*W.byteLength;case 1023:return J*Q*4/W.components*W.byteLength;case 1033:return J*Q*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${Z} format.`)}function oH(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function ZK(){let J=null,Q=!1,Z=null,$=null;function W(K,Y){Z(K,Y),$=J.requestAnimationFrame(W)}return{start:function(){if(Q===!0)return;if(Z===null)return;$=J.requestAnimationFrame(W),Q=!0},stop:function(){J.cancelAnimationFrame($),Q=!1},setAnimationLoop:function(K){Z=K},setContext:function(K){J=K}}}function aH(J){let Q=new WeakMap;function Z(H,X){let{array:U,usage:N}=H,G=U.byteLength,q=J.createBuffer();J.bindBuffer(X,q),J.bufferData(X,U,N),H.onUploadCallback();let E;if(U instanceof Float32Array)E=J.FLOAT;else if(U instanceof Uint16Array)if(H.isFloat16BufferAttribute)E=J.HALF_FLOAT;else E=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)E=J.SHORT;else if(U instanceof Uint32Array)E=J.UNSIGNED_INT;else if(U instanceof Int32Array)E=J.INT;else if(U instanceof Int8Array)E=J.BYTE;else if(U instanceof Uint8Array)E=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)E=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:q,type:E,bytesPerElement:U.BYTES_PER_ELEMENT,version:H.version,size:G}}function $(H,X,U){let{array:N,updateRanges:G}=X;if(J.bindBuffer(U,H),G.length===0)J.bufferSubData(U,0,N);else{G.sort((E,F)=>E.start-F.start);let q=0;for(let E=1;E<G.length;E++){let F=G[q],R=G[E];if(R.start<=F.start+F.count+1)F.count=Math.max(F.count,R.start+R.count-F.start);else++q,G[q]=R}G.length=q+1;for(let E=0,F=G.length;E<F;E++){let R=G[E];J.bufferSubData(U,R.start*N.BYTES_PER_ELEMENT,N,R.start,R.count)}X.clearUpdateRanges()}X.onUploadCallback()}function W(H){if(H.isInterleavedBufferAttribute)H=H.data;return Q.get(H)}function K(H){if(H.isInterleavedBufferAttribute)H=H.data;let X=Q.get(H);if(X)J.deleteBuffer(X.buffer),Q.delete(H)}function Y(H,X){if(H.isInterleavedBufferAttribute)H=H.data;if(H.isGLBufferAttribute){let N=Q.get(H);if(!N||N.version<H.version)Q.set(H,{buffer:H.buffer,type:H.type,bytesPerElement:H.elementSize,version:H.version});return}let U=Q.get(H);if(U===void 0)Q.set(H,Z(H,X));else if(U.version<H.version){if(U.size!==H.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(U.buffer,H,X),U.version=H.version}}return{get:W,remove:K,update:Y}}var rH=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tH=`#ifdef USE_ALPHAHASH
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
#endif`,eH=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZY=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$Y=`#ifdef USE_AOMAP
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
#endif`,WY=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KY=`#ifdef USE_BATCHING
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
#endif`,HY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,UY=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NY=`#ifdef USE_IRIDESCENCE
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
#endif`,GY=`#ifdef USE_BUMPMAP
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
#endif`,qY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,EY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,FY=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,RY=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,MY=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kY=`#if defined( USE_COLOR_ALPHA )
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
#endif`,VY=`#define PI 3.141592653589793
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
} // validated`,LY=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zY=`vec3 transformedNormal = objectNormal;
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
#endif`,BY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,IY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,CY=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_Y="gl_FragColor = linearToOutputTexel( gl_FragColor );",AY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PY=`#ifdef USE_ENVMAP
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
#endif`,TY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,SY=`#ifdef USE_ENVMAP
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
#endif`,jY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yY=`#ifdef USE_ENVMAP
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
#endif`,fY=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vY=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bY=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hY=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xY=`#ifdef USE_GRADIENTMAP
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
}`,gY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dY=`uniform bool receiveShadow;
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
#endif`,lY=`#ifdef USE_ENVMAP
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
#endif`,uY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sY=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iY=`PhysicalMaterial material;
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
#endif`,oY=`struct PhysicalMaterial {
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
}`,aY=`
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
#endif`,rY=`#if defined( RE_IndirectDiffuse )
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
#endif`,tY=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eY=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JU=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QU=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZU=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$U=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,KU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HU=`#if defined( USE_POINTS_UV )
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
#endif`,YU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,UU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NU=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qU=`#ifdef USE_MORPHTARGETS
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
#endif`,EU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,OU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,FU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kU=`#ifdef USE_NORMALMAP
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
#endif`,VU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,BU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,IU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CU=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,_U=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vU=`float getShadowMask() {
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
}`,bU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hU=`#ifdef USE_SKINNING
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
#endif`,xU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gU=`#ifdef USE_SKINNING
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
#endif`,pU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uU=`#ifdef USE_TRANSMISSION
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
#endif`,cU=`#ifdef USE_TRANSMISSION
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
#endif`,sU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,aU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rU=`uniform sampler2D t2D;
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
}`,tU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eU=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ZX=`#include <common>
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
}`,$X=`#if DEPTH_PACKING == 3200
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
}`,WX=`#define DISTANCE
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
}`,KX=`#define DISTANCE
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
}`,HX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UX=`uniform float scale;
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
}`,NX=`#include <common>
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
}`,GX=`uniform vec3 diffuse;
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
}`,qX=`#define LAMBERT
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
}`,EX=`#define LAMBERT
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
}`,DX=`#define MATCAP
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
}`,OX=`#define MATCAP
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
}`,FX=`#define NORMAL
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
}`,RX=`#define NORMAL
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
}`,MX=`#define PHONG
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
}`,kX=`#define PHONG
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
}`,VX=`#define STANDARD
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
}`,LX=`#define STANDARD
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
}`,zX=`#define TOON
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
}`,BX=`#define TOON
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
}`,IX=`uniform float size;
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
}`,CX=`uniform vec3 diffuse;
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
}`,_X=`uniform vec3 color;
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
}`,PX=`uniform vec3 diffuse;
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
}`,c0={alphahash_fragment:rH,alphahash_pars_fragment:tH,alphamap_fragment:eH,alphamap_pars_fragment:JY,alphatest_fragment:QY,alphatest_pars_fragment:ZY,aomap_fragment:$Y,aomap_pars_fragment:WY,batching_pars_vertex:KY,batching_vertex:HY,begin_vertex:YY,beginnormal_vertex:UY,bsdfs:XY,iridescence_fragment:NY,bumpmap_pars_fragment:GY,clipping_planes_fragment:qY,clipping_planes_pars_fragment:EY,clipping_planes_pars_vertex:DY,clipping_planes_vertex:OY,color_fragment:FY,color_pars_fragment:RY,color_pars_vertex:MY,color_vertex:kY,common:VY,cube_uv_reflection_fragment:LY,defaultnormal_vertex:zY,displacementmap_pars_vertex:BY,displacementmap_vertex:IY,emissivemap_fragment:CY,emissivemap_pars_fragment:wY,colorspace_fragment:_Y,colorspace_pars_fragment:AY,envmap_fragment:PY,envmap_common_pars_fragment:TY,envmap_pars_fragment:SY,envmap_pars_vertex:jY,envmap_physical_pars_fragment:lY,envmap_vertex:yY,fog_vertex:fY,fog_pars_vertex:vY,fog_fragment:bY,fog_pars_fragment:hY,gradientmap_pars_fragment:xY,lightmap_pars_fragment:gY,lights_lambert_fragment:pY,lights_lambert_pars_fragment:mY,lights_pars_begin:dY,lights_toon_fragment:uY,lights_toon_pars_fragment:cY,lights_phong_fragment:sY,lights_phong_pars_fragment:nY,lights_physical_fragment:iY,lights_physical_pars_fragment:oY,lights_fragment_begin:aY,lights_fragment_maps:rY,lights_fragment_end:tY,logdepthbuf_fragment:eY,logdepthbuf_pars_fragment:JU,logdepthbuf_pars_vertex:QU,logdepthbuf_vertex:ZU,map_fragment:$U,map_pars_fragment:WU,map_particle_fragment:KU,map_particle_pars_fragment:HU,metalnessmap_fragment:YU,metalnessmap_pars_fragment:UU,morphinstance_vertex:XU,morphcolor_vertex:NU,morphnormal_vertex:GU,morphtarget_pars_vertex:qU,morphtarget_vertex:EU,normal_fragment_begin:DU,normal_fragment_maps:OU,normal_pars_fragment:FU,normal_pars_vertex:RU,normal_vertex:MU,normalmap_pars_fragment:kU,clearcoat_normal_fragment_begin:VU,clearcoat_normal_fragment_maps:LU,clearcoat_pars_fragment:zU,iridescence_pars_fragment:BU,opaque_fragment:IU,packing:CU,premultiplied_alpha_fragment:wU,project_vertex:_U,dithering_fragment:AU,dithering_pars_fragment:PU,roughnessmap_fragment:TU,roughnessmap_pars_fragment:SU,shadowmap_pars_fragment:jU,shadowmap_pars_vertex:yU,shadowmap_vertex:fU,shadowmask_pars_fragment:vU,skinbase_vertex:bU,skinning_pars_vertex:hU,skinning_vertex:xU,skinnormal_vertex:gU,specularmap_fragment:pU,specularmap_pars_fragment:mU,tonemapping_fragment:dU,tonemapping_pars_fragment:lU,transmission_fragment:uU,transmission_pars_fragment:cU,uv_pars_fragment:sU,uv_pars_vertex:nU,uv_vertex:iU,worldpos_vertex:oU,background_vert:aU,background_frag:rU,backgroundCube_vert:tU,backgroundCube_frag:eU,cube_vert:JX,cube_frag:QX,depth_vert:ZX,depth_frag:$X,distanceRGBA_vert:WX,distanceRGBA_frag:KX,equirect_vert:HX,equirect_frag:YX,linedashed_vert:UX,linedashed_frag:XX,meshbasic_vert:NX,meshbasic_frag:GX,meshlambert_vert:qX,meshlambert_frag:EX,meshmatcap_vert:DX,meshmatcap_frag:OX,meshnormal_vert:FX,meshnormal_frag:RX,meshphong_vert:MX,meshphong_frag:kX,meshphysical_vert:VX,meshphysical_frag:LX,meshtoon_vert:zX,meshtoon_frag:BX,points_vert:IX,points_frag:CX,shadow_vert:wX,shadow_frag:_X,sprite_vert:AX,sprite_frag:PX},E0={common:{diffuse:{value:new i0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new m0}},envmap:{envMap:{value:null},envMapRotation:{value:new m0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new m0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new m0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new m0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new m0},normalScale:{value:new X0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new m0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new m0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new m0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new m0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new i0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0},uvTransform:{value:new m0}},sprite:{diffuse:{value:new i0(16777215)},opacity:{value:1},center:{value:new X0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}}},H9={basic:{uniforms:T8([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.fog]),vertexShader:c0.meshbasic_vert,fragmentShader:c0.meshbasic_frag},lambert:{uniforms:T8([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,E0.lights,{emissive:{value:new i0(0)}}]),vertexShader:c0.meshlambert_vert,fragmentShader:c0.meshlambert_frag},phong:{uniforms:T8([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,E0.lights,{emissive:{value:new i0(0)},specular:{value:new i0(1118481)},shininess:{value:30}}]),vertexShader:c0.meshphong_vert,fragmentShader:c0.meshphong_frag},standard:{uniforms:T8([E0.common,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.roughnessmap,E0.metalnessmap,E0.fog,E0.lights,{emissive:{value:new i0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag},toon:{uniforms:T8([E0.common,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.gradientmap,E0.fog,E0.lights,{emissive:{value:new i0(0)}}]),vertexShader:c0.meshtoon_vert,fragmentShader:c0.meshtoon_frag},matcap:{uniforms:T8([E0.common,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,{matcap:{value:null}}]),vertexShader:c0.meshmatcap_vert,fragmentShader:c0.meshmatcap_frag},points:{uniforms:T8([E0.points,E0.fog]),vertexShader:c0.points_vert,fragmentShader:c0.points_frag},dashed:{uniforms:T8([E0.common,E0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:c0.linedashed_vert,fragmentShader:c0.linedashed_frag},depth:{uniforms:T8([E0.common,E0.displacementmap]),vertexShader:c0.depth_vert,fragmentShader:c0.depth_frag},normal:{uniforms:T8([E0.common,E0.bumpmap,E0.normalmap,E0.displacementmap,{opacity:{value:1}}]),vertexShader:c0.meshnormal_vert,fragmentShader:c0.meshnormal_frag},sprite:{uniforms:T8([E0.sprite,E0.fog]),vertexShader:c0.sprite_vert,fragmentShader:c0.sprite_frag},background:{uniforms:{uvTransform:{value:new m0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:c0.background_vert,fragmentShader:c0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new m0}},vertexShader:c0.backgroundCube_vert,fragmentShader:c0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:c0.cube_vert,fragmentShader:c0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:c0.equirect_vert,fragmentShader:c0.equirect_frag},distanceRGBA:{uniforms:T8([E0.common,E0.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:c0.distanceRGBA_vert,fragmentShader:c0.distanceRGBA_frag},shadow:{uniforms:T8([E0.lights,E0.fog,{color:{value:new i0(0)},opacity:{value:1}}]),vertexShader:c0.shadow_vert,fragmentShader:c0.shadow_frag}};H9.physical={uniforms:T8([H9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new m0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new m0},clearcoatNormalScale:{value:new X0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new m0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new m0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new m0},sheen:{value:0},sheenColor:{value:new i0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new m0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new m0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new m0},transmissionSamplerSize:{value:new X0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new m0},attenuationDistance:{value:0},attenuationColor:{value:new i0(0)},specularColor:{value:new i0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new m0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new m0},anisotropyVector:{value:new X0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new m0}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag};var P7={r:0,b:0,g:0},a9=new t8,TX=new U8;function SX(J,Q,Z,$,W,K,Y){let H=new i0(0),X=K===!0?0:1,U,N,G=null,q=0,E=null;function F(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture)C=(M.backgroundBlurriness>0?Z:Q).get(C);return C}function R(M){let C=!1,S=F(M);if(S===null)O(H,X);else if(S&&S.isColor)O(S,1),C=!0;let w=J.xr.getEnvironmentBlendMode();if(w==="additive")$.buffers.color.setClear(0,0,0,1,Y);else if(w==="alpha-blend")$.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||C)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function D(M,C){let S=F(C);if(S&&(S.isCubeTexture||S.mapping===r6)){if(N===void 0)N=new o(new S0(1,1,1),new K9({name:"BackgroundCubeMaterial",uniforms:s9(H9.backgroundCube.uniforms),vertexShader:H9.backgroundCube.vertexShader,fragmentShader:H9.backgroundCube.fragmentShader,side:y8,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),N.geometry.deleteAttribute("uv"),N.onBeforeRender=function(w,P,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(N.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(N);if(a9.copy(C.backgroundRotation),a9.x*=-1,a9.y*=-1,a9.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)a9.y*=-1,a9.z*=-1;if(N.material.uniforms.envMap.value=S,N.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,N.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,N.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,N.material.uniforms.backgroundRotation.value.setFromMatrix4(TX.makeRotationFromEuler(a9)),N.material.toneMapped=a0.getTransfer(S.colorSpace)!==Y8,G!==S||q!==S.version||E!==J.toneMapping)N.material.needsUpdate=!0,G=S,q=S.version,E=J.toneMapping;N.layers.enableAll(),M.unshift(N,N.geometry,N.material,0,0,null)}else if(S&&S.isTexture){if(U===void 0)U=new o(new f8(2,2),new K9({name:"BackgroundMaterial",uniforms:s9(H9.background.uniforms),vertexShader:H9.background.vertexShader,fragmentShader:H9.background.fragmentShader,side:F6,depthTest:!1,depthWrite:!1,fog:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(U);if(U.material.uniforms.t2D.value=S,U.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,U.material.toneMapped=a0.getTransfer(S.colorSpace)!==Y8,S.matrixAutoUpdate===!0)S.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(S.matrix),G!==S||q!==S.version||E!==J.toneMapping)U.material.needsUpdate=!0,G=S,q=S.version,E=J.toneMapping;U.layers.enableAll(),M.unshift(U,U.geometry,U.material,0,0,null)}}function O(M,C){M.getRGB(P7,ZZ(J)),$.buffers.color.setClear(P7.r,P7.g,P7.b,C,Y)}function B(){if(N!==void 0)N.geometry.dispose(),N.material.dispose();if(U!==void 0)U.geometry.dispose(),U.material.dispose()}return{getClearColor:function(){return H},setClearColor:function(M,C=1){H.set(M),X=C,O(H,X)},getClearAlpha:function(){return X},setClearAlpha:function(M){X=M,O(H,X)},render:R,addToRenderList:D,dispose:B}}function jX(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},W=q(null),K=W,Y=!1;function H(L,T,y,h,g){let c=!1,d=G(h,y,T);if(K!==d)K=d,U(K.object);if(c=E(L,h,y,g),c)F(L,h,y,g);if(g!==null)Q.update(g,J.ELEMENT_ARRAY_BUFFER);if(c||Y){if(Y=!1,C(L,T,y,h),g!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(g).buffer)}}function X(){return J.createVertexArray()}function U(L){return J.bindVertexArray(L)}function N(L){return J.deleteVertexArray(L)}function G(L,T,y){let h=y.wireframe===!0,g=$[L.id];if(g===void 0)g={},$[L.id]=g;let c=g[T.id];if(c===void 0)c={},g[T.id]=c;let d=c[h];if(d===void 0)d=q(X()),c[h]=d;return d}function q(L){let T=[],y=[],h=[];for(let g=0;g<Z;g++)T[g]=0,y[g]=0,h[g]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:y,attributeDivisors:h,object:L,attributes:{},index:null}}function E(L,T,y,h){let g=K.attributes,c=T.attributes,d=0,r=y.getAttributes();for(let p in r)if(r[p].location>=0){let Y0=g[p],s=c[p];if(s===void 0){if(p==="instanceMatrix"&&L.instanceMatrix)s=L.instanceMatrix;if(p==="instanceColor"&&L.instanceColor)s=L.instanceColor}if(Y0===void 0)return!0;if(Y0.attribute!==s)return!0;if(s&&Y0.data!==s.data)return!0;d++}if(K.attributesNum!==d)return!0;if(K.index!==h)return!0;return!1}function F(L,T,y,h){let g={},c=T.attributes,d=0,r=y.getAttributes();for(let p in r)if(r[p].location>=0){let Y0=c[p];if(Y0===void 0){if(p==="instanceMatrix"&&L.instanceMatrix)Y0=L.instanceMatrix;if(p==="instanceColor"&&L.instanceColor)Y0=L.instanceColor}let s={};if(s.attribute=Y0,Y0&&Y0.data)s.data=Y0.data;g[p]=s,d++}K.attributes=g,K.attributesNum=d,K.index=h}function R(){let L=K.newAttributes;for(let T=0,y=L.length;T<y;T++)L[T]=0}function D(L){O(L,0)}function O(L,T){let{newAttributes:y,enabledAttributes:h,attributeDivisors:g}=K;if(y[L]=1,h[L]===0)J.enableVertexAttribArray(L),h[L]=1;if(g[L]!==T)J.vertexAttribDivisor(L,T),g[L]=T}function B(){let{newAttributes:L,enabledAttributes:T}=K;for(let y=0,h=T.length;y<h;y++)if(T[y]!==L[y])J.disableVertexAttribArray(y),T[y]=0}function M(L,T,y,h,g,c,d){if(d===!0)J.vertexAttribIPointer(L,T,y,g,c);else J.vertexAttribPointer(L,T,y,h,g,c)}function C(L,T,y,h){R();let g=h.attributes,c=y.getAttributes(),d=T.defaultAttributeValues;for(let r in c){let p=c[r];if(p.location>=0){let N0=g[r];if(N0===void 0){if(r==="instanceMatrix"&&L.instanceMatrix)N0=L.instanceMatrix;if(r==="instanceColor"&&L.instanceColor)N0=L.instanceColor}if(N0!==void 0){let{normalized:Y0,itemSize:s}=N0,W0=Q.get(N0);if(W0===void 0)continue;let{buffer:u,type:Q0,bytesPerElement:D0}=W0,O0=Q0===J.INT||Q0===J.UNSIGNED_INT||N0.gpuType===OQ;if(N0.isInterleavedBufferAttribute){let $0=N0.data,V0=$0.stride,v0=N0.offset;if($0.isInstancedInterleavedBuffer){for(let T0=0;T0<p.locationSize;T0++)O(p.location+T0,$0.meshPerAttribute);if(L.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=$0.meshPerAttribute*$0.count}else for(let T0=0;T0<p.locationSize;T0++)D(p.location+T0);J.bindBuffer(J.ARRAY_BUFFER,u);for(let T0=0;T0<p.locationSize;T0++)M(p.location+T0,s/p.locationSize,Q0,Y0,V0*D0,(v0+s/p.locationSize*T0)*D0,O0)}else{if(N0.isInstancedBufferAttribute){for(let $0=0;$0<p.locationSize;$0++)O(p.location+$0,N0.meshPerAttribute);if(L.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=N0.meshPerAttribute*N0.count}else for(let $0=0;$0<p.locationSize;$0++)D(p.location+$0);J.bindBuffer(J.ARRAY_BUFFER,u);for(let $0=0;$0<p.locationSize;$0++)M(p.location+$0,s/p.locationSize,Q0,Y0,s*D0,s/p.locationSize*$0*D0,O0)}}else if(d!==void 0){let Y0=d[r];if(Y0!==void 0)switch(Y0.length){case 2:J.vertexAttrib2fv(p.location,Y0);break;case 3:J.vertexAttrib3fv(p.location,Y0);break;case 4:J.vertexAttrib4fv(p.location,Y0);break;default:J.vertexAttrib1fv(p.location,Y0)}}}}B()}function S(){x();for(let L in $){let T=$[L];for(let y in T){let h=T[y];for(let g in h)N(h[g].object),delete h[g];delete T[y]}delete $[L]}}function w(L){if($[L.id]===void 0)return;let T=$[L.id];for(let y in T){let h=T[y];for(let g in h)N(h[g].object),delete h[g];delete T[y]}delete $[L.id]}function P(L){for(let T in $){let y=$[T];if(y[L.id]===void 0)continue;let h=y[L.id];for(let g in h)N(h[g].object),delete h[g];delete y[L.id]}}function x(){if(V(),Y=!0,K===W)return;K=W,U(K.object)}function V(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:H,reset:x,resetDefaultState:V,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:R,enableAttribute:D,disableUnusedAttributes:B}}function yX(J,Q,Z){let $;function W(U){$=U}function K(U,N){J.drawArrays($,U,N),Z.update(N,$,1)}function Y(U,N,G){if(G===0)return;J.drawArraysInstanced($,U,N,G),Z.update(N,$,G)}function H(U,N,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,U,0,N,0,G);let E=0;for(let F=0;F<G;F++)E+=N[F];Z.update(E,$,1)}function X(U,N,G,q){if(G===0)return;let E=Q.get("WEBGL_multi_draw");if(E===null)for(let F=0;F<U.length;F++)Y(U[F],N[F],q[F]);else{E.multiDrawArraysInstancedWEBGL($,U,0,N,0,q,0,G);let F=0;for(let R=0;R<G;R++)F+=N[R]*q[R];Z.update(F,$,1)}}this.setMode=W,this.render=K,this.renderInstances=Y,this.renderMultiDraw=H,this.renderMultiDrawInstances=X}function fX(J,Q,Z,$){let W;function K(){if(W!==void 0)return W;if(Q.has("EXT_texture_filter_anisotropic")===!0){let P=Q.get("EXT_texture_filter_anisotropic");W=J.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function Y(P){if(P!==W9&&$.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function H(P){let x=P===QJ&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(P!==P9&&$.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==T9&&!x)return!1;return!0}function X(P){if(P==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=Z.precision!==void 0?Z.precision:"highp",N=X(U);if(N!==U)console.warn("THREE.WebGLRenderer:",U,"not supported, using",N,"instead."),U=N;let G=Z.logarithmicDepthBuffer===!0,q=Z.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),E=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),M=J.getParameter(J.MAX_VARYING_VECTORS),C=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),S=F>0,w=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:Y,textureTypeReadable:H,precision:U,logarithmicDepthBuffer:G,reverseDepthBuffer:q,maxTextures:E,maxVertexTextures:F,maxTextureSize:R,maxCubemapSize:D,maxAttributes:O,maxVertexUniforms:B,maxVaryings:M,maxFragmentUniforms:C,vertexTextures:S,maxSamples:w}}function vX(J){let Q=this,Z=null,$=0,W=!1,K=!1,Y=new r8,H=new m0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(G,q){let E=G.length!==0||q||$!==0||W;return W=q,$=G.length,E},this.beginShadows=function(){K=!0,N(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(G,q){Z=N(G,q,0)},this.setState=function(G,q,E){let{clippingPlanes:F,clipIntersection:R,clipShadows:D}=G,O=J.get(G);if(!W||F===null||F.length===0||K&&!D)if(K)N(null);else U();else{let B=K?0:$,M=B*4,C=O.clippingState||null;X.value=C,C=N(F,q,M,E);for(let S=0;S!==M;++S)C[S]=Z[S];O.clippingState=C,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=B}};function U(){if(X.value!==Z)X.value=Z,X.needsUpdate=$>0;Q.numPlanes=$,Q.numIntersection=0}function N(G,q,E,F){let R=G!==null?G.length:0,D=null;if(R!==0){if(D=X.value,F!==!0||D===null){let O=E+R*4,B=q.matrixWorldInverse;if(H.getNormalMatrix(B),D===null||D.length<O)D=new Float32Array(O);for(let M=0,C=E;M!==R;++M,C+=4)Y.copy(G[M]).applyMatrix4(B,H),Y.normal.toArray(D,C),D[C+3]=Y.constant}X.value=D,X.needsUpdate=!0}return Q.numPlanes=R,Q.numIntersection=0,D}}function bX(J){let Q=new WeakMap;function Z(Y,H){if(H===eJ)Y.mapping=M6;else if(H===J7)Y.mapping=g9;return Y}function $(Y){if(Y&&Y.isTexture){let H=Y.mapping;if(H===eJ||H===J7)if(Q.has(Y)){let X=Q.get(Y).texture;return Z(X,Y.mapping)}else{let X=Y.image;if(X&&X.height>0){let U=new WZ(X.height);return U.fromEquirectangularTexture(J,Y),Q.set(Y,U),Y.addEventListener("dispose",W),Z(U.texture,Y.mapping)}else return null}}return Y}function W(Y){let H=Y.target;H.removeEventListener("dispose",W);let X=Q.get(H);if(X!==void 0)Q.delete(H),X.dispose()}function K(){Q=new WeakMap}return{get:$,dispose:K}}var j6=4,yW=[0.125,0.215,0.35,0.446,0.526,0.582],e9=20,CZ=new _7,fW=new i0,wZ=null,_Z=0,AZ=0,PZ=!1,t9=(1+Math.sqrt(5))/2,S6=1/t9,vW=[new _(-t9,S6,0),new _(t9,S6,0),new _(-S6,0,t9),new _(S6,0,t9),new _(0,t9,-S6),new _(0,t9,S6),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)];class OJ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,Z=0.1,$=100){wZ=this._renderer.getRenderTarget(),_Z=this._renderer.getActiveCubeFace(),AZ=this._renderer.getActiveMipmapLevel(),PZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let W=this._allocateTargets();if(W.depthBuffer=!0,this._sceneToCubeUV(J,Z,$,W),Q>0)this._blur(W,0,0,Q);return this._applyPMREM(W),this._cleanup(W),W}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=xW(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=hW(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(wZ,_Z,AZ),this._renderer.xr.enabled=PZ,J.scissorTest=!1,T7(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===M6||J.mapping===g9)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);wZ=this._renderer.getRenderTarget(),_Z=this._renderer.getActiveCubeFace(),AZ=this._renderer.getActiveMipmapLevel(),PZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Z=Q||this._allocateTargets();return this._textureToCubeUV(J,Z),this._applyPMREM(Z),this._cleanup(Z),Z}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,Z={magFilter:p9,minFilter:p9,generateMipmaps:!1,type:QJ,format:W9,colorSpace:$J,depthBuffer:!1},$=bW(J,Q,Z);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=bW(J,Q,Z);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hX(W)),this._blurMaterial=xX(W,J,Q)}return $}_compileMaterial(J){let Q=new o(this._lodPlanes[0],J);this._renderer.compile(Q,CZ)}_sceneToCubeUV(J,Q,Z,$){let Y=new C8(90,1,Q,Z),H=[1,-1,1,1,1,1],X=[1,1,1,-1,-1,-1],U=this._renderer,N=U.autoClear,G=U.toneMapping;U.getClearColor(fW),U.toneMapping=O9,U.autoClear=!1;let q=new I6({name:"PMREM.Background",side:y8,depthWrite:!1,depthTest:!1}),E=new o(new S0,q),F=!1,R=J.background;if(R){if(R.isColor)q.color.copy(R),J.background=null,F=!0}else q.color.copy(fW),F=!0;for(let D=0;D<6;D++){let O=D%3;if(O===0)Y.up.set(0,H[D],0),Y.lookAt(X[D],0,0);else if(O===1)Y.up.set(0,0,H[D]),Y.lookAt(0,X[D],0);else Y.up.set(0,H[D],0),Y.lookAt(0,0,X[D]);let B=this._cubeSize;if(T7($,O*B,D>2?B:0,B,B),U.setRenderTarget($),F)U.render(E,Y);U.render(J,Y)}E.geometry.dispose(),E.material.dispose(),U.toneMapping=G,U.autoClear=N,J.background=R}_textureToCubeUV(J,Q){let Z=this._renderer,$=J.mapping===M6||J.mapping===g9;if($){if(this._cubemapMaterial===null)this._cubemapMaterial=xW();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=hW();let W=$?this._cubemapMaterial:this._equirectMaterial,K=new o(this._lodPlanes[0],W),Y=W.uniforms;Y.envMap.value=J;let H=this._cubeSize;T7(Q,0,0,3*H,2*H),Z.setRenderTarget(Q),Z.render(K,CZ)}_applyPMREM(J){let Q=this._renderer,Z=Q.autoClear;Q.autoClear=!1;let $=this._lodPlanes.length;for(let W=1;W<$;W++){let K=Math.sqrt(this._sigmas[W]*this._sigmas[W]-this._sigmas[W-1]*this._sigmas[W-1]),Y=vW[($-W-1)%vW.length];this._blur(J,W-1,W,K,Y)}Q.autoClear=Z}_blur(J,Q,Z,$,W){let K=this._pingPongRenderTarget;this._halfBlur(J,K,Q,Z,$,"latitudinal",W),this._halfBlur(K,J,Z,Z,$,"longitudinal",W)}_halfBlur(J,Q,Z,$,W,K,Y){let H=this._renderer,X=this._blurMaterial;if(K!=="latitudinal"&&K!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let U=3,N=new o(this._lodPlanes[$],X),G=X.uniforms,q=this._sizeLods[Z]-1,E=isFinite(W)?Math.PI/(2*q):2*Math.PI/(2*e9-1),F=W/E,R=isFinite(W)?1+Math.floor(U*F):e9;if(R>e9)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${e9}`);let D=[],O=0;for(let w=0;w<e9;++w){let P=w/F,x=Math.exp(-P*P/2);if(D.push(x),w===0)O+=x;else if(w<R)O+=2*x}for(let w=0;w<D.length;w++)D[w]=D[w]/O;if(G.envMap.value=J.texture,G.samples.value=R,G.weights.value=D,G.latitudinal.value=K==="latitudinal",Y)G.poleAxis.value=Y;let{_lodMax:B}=this;G.dTheta.value=E,G.mipInt.value=B-Z;let M=this._sizeLods[$],C=3*M*($>B-j6?$-B+j6:0),S=4*(this._cubeSize-M);T7(Q,C,S,3*M,2*M),H.setRenderTarget(Q),H.render(N,CZ)}}function hX(J){let Q=[],Z=[],$=[],W=J,K=J-j6+1+yW.length;for(let Y=0;Y<K;Y++){let H=Math.pow(2,W);Z.push(H);let X=1/H;if(Y>J-j6)X=yW[Y-J+j6-1];else if(Y===0)X=0;$.push(X);let U=1/(H-2),N=-U,G=1+U,q=[N,N,G,N,G,G,N,N,G,G,N,G],E=6,F=6,R=3,D=2,O=1,B=new Float32Array(R*F*E),M=new Float32Array(D*F*E),C=new Float32Array(O*F*E);for(let w=0;w<E;w++){let P=w%3*2/3-1,x=w>2?0:-1,V=[P,x,0,P+0.6666666666666666,x,0,P+0.6666666666666666,x+1,0,P,x,0,P+0.6666666666666666,x+1,0,P,x+1,0];B.set(V,R*F*w),M.set(q,D*F*w);let L=[w,w,w,w,w,w];C.set(L,O*F*w)}let S=new P8;if(S.setAttribute("position",new c8(B,R)),S.setAttribute("uv",new c8(M,D)),S.setAttribute("faceIndex",new c8(C,O)),Q.push(S),W>j6)W--}return{lodPlanes:Q,sizeLods:Z,sigmas:$}}function bW(J,Q,Z){let $=new R9(J,Q,Z);return $.texture.mapping=r6,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function T7(J,Q,Z,$,W){J.viewport.set(Q,Z,$,W),J.scissor.set(Q,Z,$,W)}function xX(J,Q,Z){let $=new Float32Array(e9),W=new _(0,1,0);return new K9({name:"SphericalGaussianBlur",defines:{n:e9,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/Z,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:jZ(),fragmentShader:`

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
		`,blending:A9,depthTest:!1,depthWrite:!1})}function hW(){return new K9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jZ(),fragmentShader:`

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
		`,blending:A9,depthTest:!1,depthWrite:!1})}function xW(){return new K9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:A9,depthTest:!1,depthWrite:!1})}function jZ(){return`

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
	`}function gX(J){let Q=new WeakMap,Z=null;function $(H){if(H&&H.isTexture){let X=H.mapping,U=X===eJ||X===J7,N=X===M6||X===g9;if(U||N){let G=Q.get(H),q=G!==void 0?G.texture.pmremVersion:0;if(H.isRenderTargetTexture&&H.pmremVersion!==q){if(Z===null)Z=new OJ(J);return G=U?Z.fromEquirectangular(H,G):Z.fromCubemap(H,G),G.texture.pmremVersion=H.pmremVersion,Q.set(H,G),G.texture}else if(G!==void 0)return G.texture;else{let E=H.image;if(U&&E&&E.height>0||N&&E&&W(E)){if(Z===null)Z=new OJ(J);return G=U?Z.fromEquirectangular(H):Z.fromCubemap(H),G.texture.pmremVersion=H.pmremVersion,Q.set(H,G),H.addEventListener("dispose",K),G.texture}else return null}}}return H}function W(H){let X=0,U=6;for(let N=0;N<U;N++)if(H[N]!==void 0)X++;return X===U}function K(H){let X=H.target;X.removeEventListener("dispose",K);let U=Q.get(X);if(U!==void 0)Q.delete(X),U.dispose()}function Y(){if(Q=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:$,dispose:Y}}function pX(J){let Q={};function Z($){if(Q[$]!==void 0)return Q[$];let W;switch($){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension($)}return Q[$]=W,W}return{has:function($){return Z($)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function($){let W=Z($);if(W===null)l9("THREE.WebGLRenderer: "+$+" extension not supported.");return W}}}function mX(J,Q,Z,$){let W={},K=new WeakMap;function Y(G){let q=G.target;if(q.index!==null)Q.remove(q.index);for(let F in q.attributes)Q.remove(q.attributes[F]);q.removeEventListener("dispose",Y),delete W[q.id];let E=K.get(q);if(E)Q.remove(E),K.delete(q);if($.releaseStatesOfGeometry(q),q.isInstancedBufferGeometry===!0)delete q._maxInstanceCount;Z.memory.geometries--}function H(G,q){if(W[q.id]===!0)return q;return q.addEventListener("dispose",Y),W[q.id]=!0,Z.memory.geometries++,q}function X(G){let q=G.attributes;for(let E in q)Q.update(q[E],J.ARRAY_BUFFER)}function U(G){let q=[],E=G.index,F=G.attributes.position,R=0;if(E!==null){let B=E.array;R=E.version;for(let M=0,C=B.length;M<C;M+=3){let S=B[M+0],w=B[M+1],P=B[M+2];q.push(S,w,w,P,P,S)}}else if(F!==void 0){let B=F.array;R=F.version;for(let M=0,C=B.length/3-1;M<C;M+=3){let S=M+0,w=M+1,P=M+2;q.push(S,w,w,P,P,S)}}else return;let D=new((tQ(q))?q7:G7)(q,1);D.version=R;let O=K.get(G);if(O)Q.remove(O);K.set(G,D)}function N(G){let q=K.get(G);if(q){let E=G.index;if(E!==null){if(q.version<E.version)U(G)}}else U(G);return K.get(G)}return{get:H,update:X,getWireframeAttribute:N}}function dX(J,Q,Z){let $;function W(q){$=q}let K,Y;function H(q){K=q.type,Y=q.bytesPerElement}function X(q,E){J.drawElements($,E,K,q*Y),Z.update(E,$,1)}function U(q,E,F){if(F===0)return;J.drawElementsInstanced($,E,K,q*Y,F),Z.update(E,$,F)}function N(q,E,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,E,0,K,q,0,F);let D=0;for(let O=0;O<F;O++)D+=E[O];Z.update(D,$,1)}function G(q,E,F,R){if(F===0)return;let D=Q.get("WEBGL_multi_draw");if(D===null)for(let O=0;O<q.length;O++)U(q[O]/Y,E[O],R[O]);else{D.multiDrawElementsInstancedWEBGL($,E,0,K,q,0,R,0,F);let O=0;for(let B=0;B<F;B++)O+=E[B]*R[B];Z.update(O,$,1)}}this.setMode=W,this.setIndex=H,this.render=X,this.renderInstances=U,this.renderMultiDraw=N,this.renderMultiDrawInstances=G}function lX(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function $(K,Y,H){switch(Z.calls++,Y){case J.TRIANGLES:Z.triangles+=H*(K/3);break;case J.LINES:Z.lines+=H*(K/2);break;case J.LINE_STRIP:Z.lines+=H*(K-1);break;case J.LINE_LOOP:Z.lines+=H*K;break;case J.POINTS:Z.points+=H*K;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function W(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:W,update:$}}function uX(J,Q,Z){let $=new WeakMap,W=new W8;function K(Y,H,X){let U=Y.morphTargetInfluences,N=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,G=N!==void 0?N.length:0,q=$.get(H);if(q===void 0||q.count!==G){let V=function(){P.dispose(),$.delete(H),H.removeEventListener("dispose",V)};if(q!==void 0)q.texture.dispose();let E=H.morphAttributes.position!==void 0,F=H.morphAttributes.normal!==void 0,R=H.morphAttributes.color!==void 0,D=H.morphAttributes.position||[],O=H.morphAttributes.normal||[],B=H.morphAttributes.color||[],M=0;if(E===!0)M=1;if(F===!0)M=2;if(R===!0)M=3;let C=H.attributes.position.count*M,S=1;if(C>Q.maxTextureSize)S=Math.ceil(C/Q.maxTextureSize),C=Q.maxTextureSize;let w=new Float32Array(C*S*4*G),P=new X7(w,C,S,G);P.type=T9,P.needsUpdate=!0;let x=M*4;for(let L=0;L<G;L++){let T=D[L],y=O[L],h=B[L],g=C*S*4*L;for(let c=0;c<T.count;c++){let d=c*x;if(E===!0)W.fromBufferAttribute(T,c),w[g+d+0]=W.x,w[g+d+1]=W.y,w[g+d+2]=W.z,w[g+d+3]=0;if(F===!0)W.fromBufferAttribute(y,c),w[g+d+4]=W.x,w[g+d+5]=W.y,w[g+d+6]=W.z,w[g+d+7]=0;if(R===!0)W.fromBufferAttribute(h,c),w[g+d+8]=W.x,w[g+d+9]=W.y,w[g+d+10]=W.z,w[g+d+11]=h.itemSize===4?W.w:1}}q={count:G,texture:P,size:new X0(C,S)},$.set(H,q),H.addEventListener("dispose",V)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",Y.morphTexture,Z);else{let E=0;for(let R=0;R<U.length;R++)E+=U[R];let F=H.morphTargetsRelative?1:1-E;X.getUniforms().setValue(J,"morphTargetBaseInfluence",F),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",q.texture,Z),X.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:K}}function cX(J,Q,Z,$){let W=new WeakMap;function K(X){let U=$.render.frame,N=X.geometry,G=Q.get(X,N);if(W.get(G)!==U)Q.update(G),W.set(G,U);if(X.isInstancedMesh){if(X.hasEventListener("dispose",H)===!1)X.addEventListener("dispose",H);if(W.get(X)!==U){if(Z.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)Z.update(X.instanceColor,J.ARRAY_BUFFER);W.set(X,U)}}if(X.isSkinnedMesh){let q=X.skeleton;if(W.get(q)!==U)q.update(),W.set(q,U)}return G}function Y(){W=new WeakMap}function H(X){let U=X.target;if(U.removeEventListener("dispose",H),Z.remove(U.instanceMatrix),U.instanceColor!==null)Z.remove(U.instanceColor)}return{update:K,dispose:Y}}var $K=new A8,gW=new F7(1,1),WK=new X7,KK=new QZ,HK=new D7,pW=[],mW=[],dW=new Float32Array(16),lW=new Float32Array(9),uW=new Float32Array(4);function y6(J,Q,Z){let $=J[0];if($<=0||$>0)return J;let W=Q*Z,K=pW[W];if(K===void 0)K=new Float32Array(W),pW[W]=K;if(Q!==0){$.toArray(K,0);for(let Y=1,H=0;Y!==Q;++Y)H+=Z,J[Y].toArray(K,H)}return K}function k8(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,$=J.length;Z<$;Z++)if(J[Z]!==Q[Z])return!1;return!0}function V8(J,Q){for(let Z=0,$=Q.length;Z<$;Z++)J[Z]=Q[Z]}function y7(J,Q){let Z=mW[Q];if(Z===void 0)Z=new Int32Array(Q),mW[Q]=Z;for(let $=0;$!==Q;++$)Z[$]=J.allocateTextureUnit();return Z}function sX(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function nX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(k8(Z,Q))return;J.uniform2fv(this.addr,Q),V8(Z,Q)}}function iX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(k8(Z,Q))return;J.uniform3fv(this.addr,Q),V8(Z,Q)}}function oX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(k8(Z,Q))return;J.uniform4fv(this.addr,Q),V8(Z,Q)}}function aX(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(k8(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),V8(Z,Q)}else{if(k8(Z,$))return;uW.set($),J.uniformMatrix2fv(this.addr,!1,uW),V8(Z,$)}}function rX(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(k8(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),V8(Z,Q)}else{if(k8(Z,$))return;lW.set($),J.uniformMatrix3fv(this.addr,!1,lW),V8(Z,$)}}function tX(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(k8(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),V8(Z,Q)}else{if(k8(Z,$))return;dW.set($),J.uniformMatrix4fv(this.addr,!1,dW),V8(Z,$)}}function eX(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function J1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(k8(Z,Q))return;J.uniform2iv(this.addr,Q),V8(Z,Q)}}function Q1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(k8(Z,Q))return;J.uniform3iv(this.addr,Q),V8(Z,Q)}}function Z1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(k8(Z,Q))return;J.uniform4iv(this.addr,Q),V8(Z,Q)}}function $1(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function W1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(k8(Z,Q))return;J.uniform2uiv(this.addr,Q),V8(Z,Q)}}function K1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(k8(Z,Q))return;J.uniform3uiv(this.addr,Q),V8(Z,Q)}}function H1(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(k8(Z,Q))return;J.uniform4uiv(this.addr,Q),V8(Z,Q)}}function Y1(J,Q,Z){let $=this.cache,W=Z.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;let K;if(this.type===J.SAMPLER_2D_SHADOW)gW.compareFunction=iQ,K=gW;else K=$K;Z.setTexture2D(Q||K,W)}function U1(J,Q,Z){let $=this.cache,W=Z.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Z.setTexture3D(Q||KK,W)}function X1(J,Q,Z){let $=this.cache,W=Z.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Z.setTextureCube(Q||HK,W)}function N1(J,Q,Z){let $=this.cache,W=Z.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Z.setTexture2DArray(Q||WK,W)}function G1(J){switch(J){case 5126:return sX;case 35664:return nX;case 35665:return iX;case 35666:return oX;case 35674:return aX;case 35675:return rX;case 35676:return tX;case 5124:case 35670:return eX;case 35667:case 35671:return J1;case 35668:case 35672:return Q1;case 35669:case 35673:return Z1;case 5125:return $1;case 36294:return W1;case 36295:return K1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return N1}}function q1(J,Q){J.uniform1fv(this.addr,Q)}function E1(J,Q){let Z=y6(Q,this.size,2);J.uniform2fv(this.addr,Z)}function D1(J,Q){let Z=y6(Q,this.size,3);J.uniform3fv(this.addr,Z)}function O1(J,Q){let Z=y6(Q,this.size,4);J.uniform4fv(this.addr,Z)}function F1(J,Q){let Z=y6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function R1(J,Q){let Z=y6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function M1(J,Q){let Z=y6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function k1(J,Q){J.uniform1iv(this.addr,Q)}function V1(J,Q){J.uniform2iv(this.addr,Q)}function L1(J,Q){J.uniform3iv(this.addr,Q)}function z1(J,Q){J.uniform4iv(this.addr,Q)}function B1(J,Q){J.uniform1uiv(this.addr,Q)}function I1(J,Q){J.uniform2uiv(this.addr,Q)}function C1(J,Q){J.uniform3uiv(this.addr,Q)}function w1(J,Q){J.uniform4uiv(this.addr,Q)}function _1(J,Q,Z){let $=this.cache,W=Q.length,K=y7(Z,W);if(!k8($,K))J.uniform1iv(this.addr,K),V8($,K);for(let Y=0;Y!==W;++Y)Z.setTexture2D(Q[Y]||$K,K[Y])}function A1(J,Q,Z){let $=this.cache,W=Q.length,K=y7(Z,W);if(!k8($,K))J.uniform1iv(this.addr,K),V8($,K);for(let Y=0;Y!==W;++Y)Z.setTexture3D(Q[Y]||KK,K[Y])}function P1(J,Q,Z){let $=this.cache,W=Q.length,K=y7(Z,W);if(!k8($,K))J.uniform1iv(this.addr,K),V8($,K);for(let Y=0;Y!==W;++Y)Z.setTextureCube(Q[Y]||HK,K[Y])}function T1(J,Q,Z){let $=this.cache,W=Q.length,K=y7(Z,W);if(!k8($,K))J.uniform1iv(this.addr,K),V8($,K);for(let Y=0;Y!==W;++Y)Z.setTexture2DArray(Q[Y]||WK,K[Y])}function S1(J){switch(J){case 5126:return q1;case 35664:return E1;case 35665:return D1;case 35666:return O1;case 35674:return F1;case 35675:return R1;case 35676:return M1;case 5124:case 35670:return k1;case 35667:case 35671:return V1;case 35668:case 35672:return L1;case 35669:case 35673:return z1;case 5125:return B1;case 36294:return I1;case 36295:return C1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return T1}}class YK{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=G1(Q.type)}}class UK{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=S1(Q.type)}}class XK{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let $=this.seq;for(let W=0,K=$.length;W!==K;++W){let Y=$[W];Y.setValue(J,Q[Y.id],Z)}}}var TZ=/(\w+)(\])?(\[|\.)?/g;function cW(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function j1(J,Q,Z){let $=J.name,W=$.length;TZ.lastIndex=0;while(!0){let K=TZ.exec($),Y=TZ.lastIndex,H=K[1],X=K[2]==="]",U=K[3];if(X)H=H|0;if(U===void 0||U==="["&&Y+2===W){cW(Z,U===void 0?new YK(H,J,Q):new UK(H,J,Q));break}else{let G=Z.map[H];if(G===void 0)G=new XK(H),cW(Z,G);Z=G}}}class DJ{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let $=0;$<Z;++$){let W=J.getActiveUniform(Q,$),K=J.getUniformLocation(Q,W.name);j1(W,K,this)}}setValue(J,Q,Z,$){let W=this.map[Q];if(W!==void 0)W.setValue(J,Z,$)}setOptional(J,Q,Z){let $=Q[Z];if($!==void 0)this.setValue(J,Z,$)}static upload(J,Q,Z,$){for(let W=0,K=Q.length;W!==K;++W){let Y=Q[W],H=Z[Y.id];if(H.needsUpdate!==!1)Y.setValue(J,H.value,$)}}static seqWithValue(J,Q){let Z=[];for(let $=0,W=J.length;$!==W;++$){let K=J[$];if(K.id in Q)Z.push(K)}return Z}}function sW(J,Q,Z){let $=J.createShader(Q);return J.shaderSource($,Z),J.compileShader($),$}var y1=37297,f1=0;function v1(J,Q){let Z=J.split(`
`),$=[],W=Math.max(Q-6,0),K=Math.min(Q+6,Z.length);for(let Y=W;Y<K;Y++){let H=Y+1;$.push(`${H===Q?">":" "} ${H}: ${Z[Y]}`)}return $.join(`
`)}var nW=new m0;function b1(J){a0._getMatrix(nW,a0.workingColorSpace,J);let Q=`mat3( ${nW.elements.map((Z)=>Z.toFixed(4))} )`;switch(a0.getTransfer(J)){case nQ:return[Q,"LinearTransferOETF"];case Y8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function iW(J,Q,Z){let $=J.getShaderParameter(Q,J.COMPILE_STATUS),W=J.getShaderInfoLog(Q).trim();if($&&W==="")return"";let K=/ERROR: 0:(\d+)/.exec(W);if(K){let Y=parseInt(K[1]);return Z.toUpperCase()+`

`+W+`

`+v1(J.getShaderSource(Q),Y)}else return W}function h1(J,Q){let Z=b1(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( value.rgb * ${Z[0]}, value.a ) );`,"}"].join(`
`)}function x1(J,Q){let Z;switch(Q){case l$:Z="Linear";break;case u$:Z="Reinhard";break;case c$:Z="Cineon";break;case tJ:Z="ACESFilmic";break;case n$:Z="AgX";break;case i$:Z="Neutral";break;case s$:Z="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),Z="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var S7=new _;function g1(){a0.getLuminanceCoefficients(S7);let J=S7.x.toFixed(4),Q=S7.y.toFixed(4),Z=S7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function p1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(EJ).join(`
`)}function m1(J){let Q=[];for(let Z in J){let $=J[Z];if($===!1)continue;Q.push("#define "+Z+" "+$)}return Q.join(`
`)}function d1(J,Q){let Z={},$=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let W=0;W<$;W++){let K=J.getActiveAttrib(Q,W),Y=K.name,H=1;if(K.type===J.FLOAT_MAT2)H=2;if(K.type===J.FLOAT_MAT3)H=3;if(K.type===J.FLOAT_MAT4)H=4;Z[Y]={type:K.type,location:J.getAttribLocation(Q,Y),locationSize:H}}return Z}function EJ(J){return J!==""}function oW(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function aW(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var l1=/^[ \t]*#include +<([\w\d./]+)>/gm;function SZ(J){return J.replace(l1,c1)}var u1=new Map;function c1(J,Q){let Z=c0[Q];if(Z===void 0){let $=u1.get(Q);if($!==void 0)Z=c0[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,$);else throw new Error("Can not resolve #include <"+Q+">")}return SZ(Z)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rW(J){return J.replace(s1,n1)}function n1(J,Q,Z,$){let W="";for(let K=parseInt(Q);K<parseInt(Z);K++)W+=$.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return W}function tW(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function i1(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===GQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===uJ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===$9)Q="SHADOWMAP_TYPE_VSM";return Q}function o1(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case M6:case g9:Q="ENVMAP_TYPE_CUBE";break;case r6:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function a1(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case g9:Q="ENVMAP_MODE_REFRACTION";break}return Q}function r1(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case p$:Q="ENVMAP_BLENDING_MULTIPLY";break;case m$:Q="ENVMAP_BLENDING_MIX";break;case d$:Q="ENVMAP_BLENDING_ADD";break}return Q}function t1(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let Z=Math.log2(Q)-2,$=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:$,maxMip:Z}}function e1(J,Q,Z,$){let W=J.getContext(),K=Z.defines,Y=Z.vertexShader,H=Z.fragmentShader,X=i1(Z),U=o1(Z),N=a1(Z),G=r1(Z),q=t1(Z),E=p1(Z),F=m1(K),R=W.createProgram(),D,O,B=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(D=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F].filter(EJ).join(`
`),D.length>0)D+=`
`;if(O=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F].filter(EJ).join(`
`),O.length>0)O+=`
`}else D=[tW(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+N:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+X:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Z.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(EJ).join(`
`),O=[tW(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,F,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+U:"",Z.envMap?"#define "+N:"",Z.envMap?"#define "+G:"",q?"#define CUBEUV_TEXEL_WIDTH "+q.texelWidth:"",q?"#define CUBEUV_TEXEL_HEIGHT "+q.texelHeight:"",q?"#define CUBEUV_MAX_MIP "+q.maxMip+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor||Z.batchingColor?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+X:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Z.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==O9?"#define TONE_MAPPING":"",Z.toneMapping!==O9?c0.tonemapping_pars_fragment:"",Z.toneMapping!==O9?x1("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",c0.colorspace_pars_fragment,h1("linearToOutputTexel",Z.outputColorSpace),g1(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(EJ).join(`
`);if(Y=SZ(Y),Y=oW(Y,Z),Y=aW(Y,Z),H=SZ(H),H=oW(H,Z),H=aW(H,Z),Y=rW(Y),H=rW(H),Z.isRawShaderMaterial!==!0)B=`#version 300 es
`,D=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,O=["#define varying in",Z.glslVersion===oQ?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===oQ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let M=B+D+Y,C=B+O+H,S=sW(W,W.VERTEX_SHADER,M),w=sW(W,W.FRAGMENT_SHADER,C);if(W.attachShader(R,S),W.attachShader(R,w),Z.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Z.index0AttributeName);else if(Z.morphTargets===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function P(T){if(J.debug.checkShaderErrors){let y=W.getProgramInfoLog(R).trim(),h=W.getShaderInfoLog(S).trim(),g=W.getShaderInfoLog(w).trim(),c=!0,d=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(c=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,S,w);else{let r=iW(W,S,"vertex"),p=iW(W,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+y+`
`+r+`
`+p)}else if(y!=="")console.warn("THREE.WebGLProgram: Program Info Log:",y);else if(h===""||g==="")d=!1;if(d)T.diagnostics={runnable:c,programLog:y,vertexShader:{log:h,prefix:D},fragmentShader:{log:g,prefix:O}}}W.deleteShader(S),W.deleteShader(w),x=new DJ(W,R),V=d1(W,R)}let x;this.getUniforms=function(){if(x===void 0)P(this);return x};let V;this.getAttributes=function(){if(V===void 0)P(this);return V};let L=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=W.getProgramParameter(R,y1);return L},this.destroy=function(){$.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=f1++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=S,this.fragmentShader=w,this}var JN=0;class NK{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:Z}=J,$=this._getShaderStage(Q),W=this._getShaderStage(Z),K=this._getShaderCacheForMaterial(J);if(K.has($)===!1)K.add($),$.usedTimes++;if(K.has(W)===!1)K.add(W),W.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new GK(J),Q.set(J,Z);return Z}}class GK{constructor(J){this.id=JN++,this.code=J,this.usedTimes=0}}function QN(J,Q,Z,$,W,K,Y){let H=new N7,X=new NK,U=new Set,N=[],G=W.logarithmicDepthBuffer,q=W.vertexTextures,E=W.precision,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(V){if(U.add(V),V===0)return"uv";return`uv${V}`}function D(V,L,T,y,h){let g=y.fog,c=h.geometry,d=V.isMeshStandardMaterial?y.environment:null,r=(V.isMeshStandardMaterial?Z:Q).get(V.envMap||d),p=!!r&&r.mapping===r6?r.image.height:null,N0=F[V.type];if(V.precision!==null){if(E=W.getMaxPrecision(V.precision),E!==V.precision)console.warn("THREE.WebGLProgram.getParameters:",V.precision,"not supported, using",E,"instead.")}let Y0=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,s=Y0!==void 0?Y0.length:0,W0=0;if(c.morphAttributes.position!==void 0)W0=1;if(c.morphAttributes.normal!==void 0)W0=2;if(c.morphAttributes.color!==void 0)W0=3;let u,Q0,D0,O0;if(N0){let J8=H9[N0];u=J8.vertexShader,Q0=J8.fragmentShader}else u=V.vertexShader,Q0=V.fragmentShader,X.update(V),D0=X.getVertexShaderID(V),O0=X.getFragmentShaderID(V);let $0=J.getRenderTarget(),V0=J.state.buffers.depth.getReversed(),v0=h.isInstancedMesh===!0,T0=h.isBatchedMesh===!0,n=!!V.map,K0=!!V.matcap,I=!!r,M0=!!V.aoMap,H0=!!V.lightMap,z0=!!V.bumpMap,Z0=!!V.normalMap,b0=!!V.displacementMap,F0=!!V.emissiveMap,_0=!!V.metalnessMap,A=!!V.roughnessMap,k=V.anisotropy>0,b=V.clearcoat>0,t=V.dispersion>0,J0=V.iridescence>0,i=V.sheen>0,j0=V.transmission>0,R0=k&&!!V.anisotropyMap,I0=b&&!!V.clearcoatMap,g0=b&&!!V.clearcoatNormalMap,q0=b&&!!V.clearcoatRoughnessMap,C0=J0&&!!V.iridescenceMap,n0=J0&&!!V.iridescenceThicknessMap,h0=i&&!!V.sheenColorMap,A0=i&&!!V.sheenRoughnessMap,d0=!!V.specularMap,s0=!!V.specularColorMap,q8=!!V.specularIntensityMap,j=j0&&!!V.transmissionMap,G0=j0&&!!V.thicknessMap,a=!!V.gradientMap,e=!!V.alphaMap,B0=V.alphaTest>0,L0=!!V.alphaHash,l0=!!V.extensions,D8=O9;if(V.toneMapped){if($0===null||$0.isXRRenderTarget===!0)D8=J.toneMapping}let B8={shaderID:N0,shaderType:V.type,shaderName:V.name,vertexShader:u,fragmentShader:Q0,defines:V.defines,customVertexShaderID:D0,customFragmentShaderID:O0,isRawShaderMaterial:V.isRawShaderMaterial===!0,glslVersion:V.glslVersion,precision:E,batching:T0,batchingColor:T0&&h._colorsTexture!==null,instancing:v0,instancingColor:v0&&h.instanceColor!==null,instancingMorph:v0&&h.morphTexture!==null,supportsVertexTextures:q,outputColorSpace:$0===null?J.outputColorSpace:$0.isXRRenderTarget===!0?$0.texture.colorSpace:$J,alphaToCoverage:!!V.alphaToCoverage,map:n,matcap:K0,envMap:I,envMapMode:I&&r.mapping,envMapCubeUVHeight:p,aoMap:M0,lightMap:H0,bumpMap:z0,normalMap:Z0,displacementMap:q&&b0,emissiveMap:F0,normalMapObjectSpace:Z0&&V.normalMapType===NW,normalMapTangentSpace:Z0&&V.normalMapType===XW,metalnessMap:_0,roughnessMap:A,anisotropy:k,anisotropyMap:R0,clearcoat:b,clearcoatMap:I0,clearcoatNormalMap:g0,clearcoatRoughnessMap:q0,dispersion:t,iridescence:J0,iridescenceMap:C0,iridescenceThicknessMap:n0,sheen:i,sheenColorMap:h0,sheenRoughnessMap:A0,specularMap:d0,specularColorMap:s0,specularIntensityMap:q8,transmission:j0,transmissionMap:j,thicknessMap:G0,gradientMap:a,opaque:V.transparent===!1&&V.blending===o6&&V.alphaToCoverage===!1,alphaMap:e,alphaTest:B0,alphaHash:L0,combine:V.combine,mapUv:n&&R(V.map.channel),aoMapUv:M0&&R(V.aoMap.channel),lightMapUv:H0&&R(V.lightMap.channel),bumpMapUv:z0&&R(V.bumpMap.channel),normalMapUv:Z0&&R(V.normalMap.channel),displacementMapUv:b0&&R(V.displacementMap.channel),emissiveMapUv:F0&&R(V.emissiveMap.channel),metalnessMapUv:_0&&R(V.metalnessMap.channel),roughnessMapUv:A&&R(V.roughnessMap.channel),anisotropyMapUv:R0&&R(V.anisotropyMap.channel),clearcoatMapUv:I0&&R(V.clearcoatMap.channel),clearcoatNormalMapUv:g0&&R(V.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q0&&R(V.clearcoatRoughnessMap.channel),iridescenceMapUv:C0&&R(V.iridescenceMap.channel),iridescenceThicknessMapUv:n0&&R(V.iridescenceThicknessMap.channel),sheenColorMapUv:h0&&R(V.sheenColorMap.channel),sheenRoughnessMapUv:A0&&R(V.sheenRoughnessMap.channel),specularMapUv:d0&&R(V.specularMap.channel),specularColorMapUv:s0&&R(V.specularColorMap.channel),specularIntensityMapUv:q8&&R(V.specularIntensityMap.channel),transmissionMapUv:j&&R(V.transmissionMap.channel),thicknessMapUv:G0&&R(V.thicknessMap.channel),alphaMapUv:e&&R(V.alphaMap.channel),vertexTangents:!!c.attributes.tangent&&(Z0||k),vertexColors:V.vertexColors,vertexAlphas:V.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!c.attributes.uv&&(n||e),fog:!!g,useFog:V.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:V.flatShading===!0,sizeAttenuation:V.sizeAttenuation===!0,logarithmicDepthBuffer:G,reverseDepthBuffer:V0,skinning:h.isSkinnedMesh===!0,morphTargets:c.morphAttributes.position!==void 0,morphNormals:c.morphAttributes.normal!==void 0,morphColors:c.morphAttributes.color!==void 0,morphTargetsCount:s,morphTextureStride:W0,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:V.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:D8,decodeVideoTexture:n&&V.map.isVideoTexture===!0&&a0.getTransfer(V.map.colorSpace)===Y8,decodeVideoTextureEmissive:F0&&V.emissiveMap.isVideoTexture===!0&&a0.getTransfer(V.emissiveMap.colorSpace)===Y8,premultipliedAlpha:V.premultipliedAlpha,doubleSided:V.side===b8,flipSided:V.side===y8,useDepthPacking:V.depthPacking>=0,depthPacking:V.depthPacking||0,index0AttributeName:V.index0AttributeName,extensionClipCullDistance:l0&&V.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(l0&&V.extensions.multiDraw===!0||T0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:V.customProgramCacheKey()};return B8.vertexUv1s=U.has(1),B8.vertexUv2s=U.has(2),B8.vertexUv3s=U.has(3),U.clear(),B8}function O(V){let L=[];if(V.shaderID)L.push(V.shaderID);else L.push(V.customVertexShaderID),L.push(V.customFragmentShaderID);if(V.defines!==void 0)for(let T in V.defines)L.push(T),L.push(V.defines[T]);if(V.isRawShaderMaterial===!1)B(L,V),M(L,V),L.push(J.outputColorSpace);return L.push(V.customProgramCacheKey),L.join()}function B(V,L){V.push(L.precision),V.push(L.outputColorSpace),V.push(L.envMapMode),V.push(L.envMapCubeUVHeight),V.push(L.mapUv),V.push(L.alphaMapUv),V.push(L.lightMapUv),V.push(L.aoMapUv),V.push(L.bumpMapUv),V.push(L.normalMapUv),V.push(L.displacementMapUv),V.push(L.emissiveMapUv),V.push(L.metalnessMapUv),V.push(L.roughnessMapUv),V.push(L.anisotropyMapUv),V.push(L.clearcoatMapUv),V.push(L.clearcoatNormalMapUv),V.push(L.clearcoatRoughnessMapUv),V.push(L.iridescenceMapUv),V.push(L.iridescenceThicknessMapUv),V.push(L.sheenColorMapUv),V.push(L.sheenRoughnessMapUv),V.push(L.specularMapUv),V.push(L.specularColorMapUv),V.push(L.specularIntensityMapUv),V.push(L.transmissionMapUv),V.push(L.thicknessMapUv),V.push(L.combine),V.push(L.fogExp2),V.push(L.sizeAttenuation),V.push(L.morphTargetsCount),V.push(L.morphAttributeCount),V.push(L.numDirLights),V.push(L.numPointLights),V.push(L.numSpotLights),V.push(L.numSpotLightMaps),V.push(L.numHemiLights),V.push(L.numRectAreaLights),V.push(L.numDirLightShadows),V.push(L.numPointLightShadows),V.push(L.numSpotLightShadows),V.push(L.numSpotLightShadowsWithMaps),V.push(L.numLightProbes),V.push(L.shadowMapType),V.push(L.toneMapping),V.push(L.numClippingPlanes),V.push(L.numClipIntersection),V.push(L.depthPacking)}function M(V,L){if(H.disableAll(),L.supportsVertexTextures)H.enable(0);if(L.instancing)H.enable(1);if(L.instancingColor)H.enable(2);if(L.instancingMorph)H.enable(3);if(L.matcap)H.enable(4);if(L.envMap)H.enable(5);if(L.normalMapObjectSpace)H.enable(6);if(L.normalMapTangentSpace)H.enable(7);if(L.clearcoat)H.enable(8);if(L.iridescence)H.enable(9);if(L.alphaTest)H.enable(10);if(L.vertexColors)H.enable(11);if(L.vertexAlphas)H.enable(12);if(L.vertexUv1s)H.enable(13);if(L.vertexUv2s)H.enable(14);if(L.vertexUv3s)H.enable(15);if(L.vertexTangents)H.enable(16);if(L.anisotropy)H.enable(17);if(L.alphaHash)H.enable(18);if(L.batching)H.enable(19);if(L.dispersion)H.enable(20);if(L.batchingColor)H.enable(21);if(V.push(H.mask),H.disableAll(),L.fog)H.enable(0);if(L.useFog)H.enable(1);if(L.flatShading)H.enable(2);if(L.logarithmicDepthBuffer)H.enable(3);if(L.reverseDepthBuffer)H.enable(4);if(L.skinning)H.enable(5);if(L.morphTargets)H.enable(6);if(L.morphNormals)H.enable(7);if(L.morphColors)H.enable(8);if(L.premultipliedAlpha)H.enable(9);if(L.shadowMapEnabled)H.enable(10);if(L.doubleSided)H.enable(11);if(L.flipSided)H.enable(12);if(L.useDepthPacking)H.enable(13);if(L.dithering)H.enable(14);if(L.transmission)H.enable(15);if(L.sheen)H.enable(16);if(L.opaque)H.enable(17);if(L.pointsUvs)H.enable(18);if(L.decodeVideoTexture)H.enable(19);if(L.decodeVideoTextureEmissive)H.enable(20);if(L.alphaToCoverage)H.enable(21);V.push(H.mask)}function C(V){let L=F[V.type],T;if(L){let y=H9[L];T=IW.clone(y.uniforms)}else T=V.uniforms;return T}function S(V,L){let T;for(let y=0,h=N.length;y<h;y++){let g=N[y];if(g.cacheKey===L){T=g,++T.usedTimes;break}}if(T===void 0)T=new e1(J,L,V,K),N.push(T);return T}function w(V){if(--V.usedTimes===0){let L=N.indexOf(V);N[L]=N[N.length-1],N.pop(),V.destroy()}}function P(V){X.remove(V)}function x(){X.dispose()}return{getParameters:D,getProgramCacheKey:O,getUniforms:C,acquireProgram:S,releaseProgram:w,releaseShaderCache:P,programs:N,dispose:x}}function ZN(){let J=new WeakMap;function Q(Y){return J.has(Y)}function Z(Y){let H=J.get(Y);if(H===void 0)H={},J.set(Y,H);return H}function $(Y){J.delete(Y)}function W(Y,H,X){J.get(Y)[H]=X}function K(){J=new WeakMap}return{has:Q,get:Z,remove:$,update:W,dispose:K}}function $N(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function eW(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function JK(){let J=[],Q=0,Z=[],$=[],W=[];function K(){Q=0,Z.length=0,$.length=0,W.length=0}function Y(G,q,E,F,R,D){let O=J[Q];if(O===void 0)O={id:G.id,object:G,geometry:q,material:E,groupOrder:F,renderOrder:G.renderOrder,z:R,group:D},J[Q]=O;else O.id=G.id,O.object=G,O.geometry=q,O.material=E,O.groupOrder=F,O.renderOrder=G.renderOrder,O.z=R,O.group=D;return Q++,O}function H(G,q,E,F,R,D){let O=Y(G,q,E,F,R,D);if(E.transmission>0)$.push(O);else if(E.transparent===!0)W.push(O);else Z.push(O)}function X(G,q,E,F,R,D){let O=Y(G,q,E,F,R,D);if(E.transmission>0)$.unshift(O);else if(E.transparent===!0)W.unshift(O);else Z.unshift(O)}function U(G,q){if(Z.length>1)Z.sort(G||$N);if($.length>1)$.sort(q||eW);if(W.length>1)W.sort(q||eW)}function N(){for(let G=Q,q=J.length;G<q;G++){let E=J[G];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:Z,transmissive:$,transparent:W,init:K,push:H,unshift:X,finish:N,sort:U}}function WN(){let J=new WeakMap;function Q($,W){let K=J.get($),Y;if(K===void 0)Y=new JK,J.set($,[Y]);else if(W>=K.length)Y=new JK,K.push(Y);else Y=K[W];return Y}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function KN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={direction:new _,color:new i0};break;case"SpotLight":Z={position:new _,direction:new _,color:new i0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new _,color:new i0,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new _,skyColor:new i0,groundColor:new i0};break;case"RectAreaLight":Z={color:new i0,position:new _,halfWidth:new _,halfHeight:new _};break}return J[Q.id]=Z,Z}}}function HN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X0};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X0};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var YN=0;function UN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function XN(J){let Q=new KN,Z=HN(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)$.probe.push(new _);let W=new _,K=new U8,Y=new U8;function H(U){let N=0,G=0,q=0;for(let V=0;V<9;V++)$.probe[V].set(0,0,0);let E=0,F=0,R=0,D=0,O=0,B=0,M=0,C=0,S=0,w=0,P=0;U.sort(UN);for(let V=0,L=U.length;V<L;V++){let T=U[V],y=T.color,h=T.intensity,g=T.distance,c=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)N+=y.r*h,G+=y.g*h,q+=y.b*h;else if(T.isLightProbe){for(let d=0;d<9;d++)$.probe[d].addScaledVector(T.sh.coefficients[d],h);P++}else if(T.isDirectionalLight){let d=Q.get(T);if(d.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let r=T.shadow,p=Z.get(T);p.shadowIntensity=r.intensity,p.shadowBias=r.bias,p.shadowNormalBias=r.normalBias,p.shadowRadius=r.radius,p.shadowMapSize=r.mapSize,$.directionalShadow[E]=p,$.directionalShadowMap[E]=c,$.directionalShadowMatrix[E]=T.shadow.matrix,B++}$.directional[E]=d,E++}else if(T.isSpotLight){let d=Q.get(T);d.position.setFromMatrixPosition(T.matrixWorld),d.color.copy(y).multiplyScalar(h),d.distance=g,d.coneCos=Math.cos(T.angle),d.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),d.decay=T.decay,$.spot[R]=d;let r=T.shadow;if(T.map){if($.spotLightMap[S]=T.map,S++,r.updateMatrices(T),T.castShadow)w++}if($.spotLightMatrix[R]=r.matrix,T.castShadow){let p=Z.get(T);p.shadowIntensity=r.intensity,p.shadowBias=r.bias,p.shadowNormalBias=r.normalBias,p.shadowRadius=r.radius,p.shadowMapSize=r.mapSize,$.spotShadow[R]=p,$.spotShadowMap[R]=c,C++}R++}else if(T.isRectAreaLight){let d=Q.get(T);d.color.copy(y).multiplyScalar(h),d.halfWidth.set(T.width*0.5,0,0),d.halfHeight.set(0,T.height*0.5,0),$.rectArea[D]=d,D++}else if(T.isPointLight){let d=Q.get(T);if(d.color.copy(T.color).multiplyScalar(T.intensity),d.distance=T.distance,d.decay=T.decay,T.castShadow){let r=T.shadow,p=Z.get(T);p.shadowIntensity=r.intensity,p.shadowBias=r.bias,p.shadowNormalBias=r.normalBias,p.shadowRadius=r.radius,p.shadowMapSize=r.mapSize,p.shadowCameraNear=r.camera.near,p.shadowCameraFar=r.camera.far,$.pointShadow[F]=p,$.pointShadowMap[F]=c,$.pointShadowMatrix[F]=T.shadow.matrix,M++}$.point[F]=d,F++}else if(T.isHemisphereLight){let d=Q.get(T);d.skyColor.copy(T.color).multiplyScalar(h),d.groundColor.copy(T.groundColor).multiplyScalar(h),$.hemi[O]=d,O++}}if(D>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=E0.LTC_FLOAT_1,$.rectAreaLTC2=E0.LTC_FLOAT_2;else $.rectAreaLTC1=E0.LTC_HALF_1,$.rectAreaLTC2=E0.LTC_HALF_2;$.ambient[0]=N,$.ambient[1]=G,$.ambient[2]=q;let x=$.hash;if(x.directionalLength!==E||x.pointLength!==F||x.spotLength!==R||x.rectAreaLength!==D||x.hemiLength!==O||x.numDirectionalShadows!==B||x.numPointShadows!==M||x.numSpotShadows!==C||x.numSpotMaps!==S||x.numLightProbes!==P)$.directional.length=E,$.spot.length=R,$.rectArea.length=D,$.point.length=F,$.hemi.length=O,$.directionalShadow.length=B,$.directionalShadowMap.length=B,$.pointShadow.length=M,$.pointShadowMap.length=M,$.spotShadow.length=C,$.spotShadowMap.length=C,$.directionalShadowMatrix.length=B,$.pointShadowMatrix.length=M,$.spotLightMatrix.length=C+S-w,$.spotLightMap.length=S,$.numSpotLightShadowsWithMaps=w,$.numLightProbes=P,x.directionalLength=E,x.pointLength=F,x.spotLength=R,x.rectAreaLength=D,x.hemiLength=O,x.numDirectionalShadows=B,x.numPointShadows=M,x.numSpotShadows=C,x.numSpotMaps=S,x.numLightProbes=P,$.version=YN++}function X(U,N){let G=0,q=0,E=0,F=0,R=0,D=N.matrixWorldInverse;for(let O=0,B=U.length;O<B;O++){let M=U[O];if(M.isDirectionalLight){let C=$.directional[G];C.direction.setFromMatrixPosition(M.matrixWorld),W.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(W),C.direction.transformDirection(D),G++}else if(M.isSpotLight){let C=$.spot[E];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(D),C.direction.setFromMatrixPosition(M.matrixWorld),W.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(W),C.direction.transformDirection(D),E++}else if(M.isRectAreaLight){let C=$.rectArea[F];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(D),Y.identity(),K.copy(M.matrixWorld),K.premultiply(D),Y.extractRotation(K),C.halfWidth.set(M.width*0.5,0,0),C.halfHeight.set(0,M.height*0.5,0),C.halfWidth.applyMatrix4(Y),C.halfHeight.applyMatrix4(Y),F++}else if(M.isPointLight){let C=$.point[q];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(D),q++}else if(M.isHemisphereLight){let C=$.hemi[R];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(D),R++}}}return{setup:H,setupView:X,state:$}}function QK(J){let Q=new XN(J),Z=[],$=[];function W(N){U.camera=N,Z.length=0,$.length=0}function K(N){Z.push(N)}function Y(N){$.push(N)}function H(){Q.setup(Z)}function X(N){Q.setupView(Z,N)}let U={lightsArray:Z,shadowsArray:$,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:W,state:U,setupLights:H,setupLightsView:X,pushLight:K,pushShadow:Y}}function NN(J){let Q=new WeakMap;function Z(W,K=0){let Y=Q.get(W),H;if(Y===void 0)H=new QK(J),Q.set(W,[H]);else if(K>=Y.length)H=new QK(J),Y.push(H);else H=Y[K];return H}function $(){Q=new WeakMap}return{get:Z,dispose:$}}var GN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qN=`uniform sampler2D shadow_pass;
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
}`;function EN(J,Q,Z){let $=new YJ,W=new X0,K=new X0,Y=new W8,H=new NZ({depthPacking:UW}),X=new GZ,U={},N=Z.maxTextureSize,G={[F6]:y8,[y8]:F6,[b8]:b8},q=new K9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X0},radius:{value:4}},vertexShader:GN,fragmentShader:qN}),E=q.clone();E.defines.HORIZONTAL_PASS=1;let F=new P8;F.setAttribute("position",new c8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new o(F,q),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=GQ;let O=this.type;this.render=function(w,P,x){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(w.length===0)return;let V=J.getRenderTarget(),L=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),y=J.state;y.setBlending(A9),y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let h=O!==$9&&this.type===$9,g=O===$9&&this.type!==$9;for(let c=0,d=w.length;c<d;c++){let r=w[c],p=r.shadow;if(p===void 0){console.warn("THREE.WebGLShadowMap:",r,"has no shadow.");continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;W.copy(p.mapSize);let N0=p.getFrameExtents();if(W.multiply(N0),K.copy(p.mapSize),W.x>N||W.y>N){if(W.x>N)K.x=Math.floor(N/N0.x),W.x=K.x*N0.x,p.mapSize.x=K.x;if(W.y>N)K.y=Math.floor(N/N0.y),W.y=K.y*N0.y,p.mapSize.y=K.y}if(p.map===null||h===!0||g===!0){let s=this.type!==$9?{minFilter:k6,magFilter:k6}:{};if(p.map!==null)p.map.dispose();p.map=new R9(W.x,W.y,s),p.map.texture.name=r.name+".shadowMap",p.camera.updateProjectionMatrix()}J.setRenderTarget(p.map),J.clear();let Y0=p.getViewportCount();for(let s=0;s<Y0;s++){let W0=p.getViewport(s);Y.set(K.x*W0.x,K.y*W0.y,K.x*W0.z,K.y*W0.w),y.viewport(Y),p.updateMatrices(r,s),$=p.getFrustum(),C(P,x,p.camera,r,this.type)}if(p.isPointLightShadow!==!0&&this.type===$9)B(p,x);p.needsUpdate=!1}O=this.type,D.needsUpdate=!1,J.setRenderTarget(V,L,T)};function B(w,P){let x=Q.update(R);if(q.defines.VSM_SAMPLES!==w.blurSamples)q.defines.VSM_SAMPLES=w.blurSamples,E.defines.VSM_SAMPLES=w.blurSamples,q.needsUpdate=!0,E.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new R9(W.x,W.y);q.uniforms.shadow_pass.value=w.map.texture,q.uniforms.resolution.value=w.mapSize,q.uniforms.radius.value=w.radius,J.setRenderTarget(w.mapPass),J.clear(),J.renderBufferDirect(P,null,x,q,R,null),E.uniforms.shadow_pass.value=w.mapPass.texture,E.uniforms.resolution.value=w.mapSize,E.uniforms.radius.value=w.radius,J.setRenderTarget(w.map),J.clear(),J.renderBufferDirect(P,null,x,E,R,null)}function M(w,P,x,V){let L=null,T=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)L=T;else if(L=x.isPointLight===!0?X:H,J.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let y=L.uuid,h=P.uuid,g=U[y];if(g===void 0)g={},U[y]=g;let c=g[h];if(c===void 0)c=L.clone(),g[h]=c,P.addEventListener("dispose",S);L=c}if(L.visible=P.visible,L.wireframe=P.wireframe,V===$9)L.side=P.shadowSide!==null?P.shadowSide:P.side;else L.side=P.shadowSide!==null?P.shadowSide:G[P.side];if(L.alphaMap=P.alphaMap,L.alphaTest=P.alphaTest,L.map=P.map,L.clipShadows=P.clipShadows,L.clippingPlanes=P.clippingPlanes,L.clipIntersection=P.clipIntersection,L.displacementMap=P.displacementMap,L.displacementScale=P.displacementScale,L.displacementBias=P.displacementBias,L.wireframeLinewidth=P.wireframeLinewidth,L.linewidth=P.linewidth,x.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let y=J.properties.get(L);y.light=x}return L}function C(w,P,x,V,L){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&L===$9)&&(!w.frustumCulled||$.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let h=Q.update(w),g=w.material;if(Array.isArray(g)){let c=h.groups;for(let d=0,r=c.length;d<r;d++){let p=c[d],N0=g[p.materialIndex];if(N0&&N0.visible){let Y0=M(w,N0,V,L);w.onBeforeShadow(J,w,P,x,h,Y0,p),J.renderBufferDirect(x,null,h,Y0,w,p),w.onAfterShadow(J,w,P,x,h,Y0,p)}}}else if(g.visible){let c=M(w,g,V,L);w.onBeforeShadow(J,w,P,x,h,c,null),J.renderBufferDirect(x,null,h,c,w,null),w.onAfterShadow(J,w,P,x,h,c,null)}}}let y=w.children;for(let h=0,g=y.length;h<g;h++)C(y[h],P,x,V,L)}function S(w){w.target.removeEventListener("dispose",S);for(let x in U){let V=U[x],L=w.target.uuid;if(L in V)V[L].dispose(),delete V[L]}}}var DN={[cJ]:sJ,[nJ]:aJ,[iJ]:rJ,[a6]:oJ,[sJ]:cJ,[aJ]:nJ,[rJ]:iJ,[oJ]:a6};function ON(J,Q){function Z(){let j=!1,G0=new W8,a=null,e=new W8(0,0,0,0);return{setMask:function(B0){if(a!==B0&&!j)J.colorMask(B0,B0,B0,B0),a=B0},setLocked:function(B0){j=B0},setClear:function(B0,L0,l0,D8,B8){if(B8===!0)B0*=D8,L0*=D8,l0*=D8;if(G0.set(B0,L0,l0,D8),e.equals(G0)===!1)J.clearColor(B0,L0,l0,D8),e.copy(G0)},reset:function(){j=!1,a=null,e.set(-1,0,0,0)}}}function $(){let j=!1,G0=!1,a=null,e=null,B0=null;return{setReversed:function(L0){if(G0!==L0){let l0=Q.get("EXT_clip_control");if(G0)l0.clipControlEXT(l0.LOWER_LEFT_EXT,l0.ZERO_TO_ONE_EXT);else l0.clipControlEXT(l0.LOWER_LEFT_EXT,l0.NEGATIVE_ONE_TO_ONE_EXT);let D8=B0;B0=null,this.setClear(D8)}G0=L0},getReversed:function(){return G0},setTest:function(L0){if(L0)$0(J.DEPTH_TEST);else V0(J.DEPTH_TEST)},setMask:function(L0){if(a!==L0&&!j)J.depthMask(L0),a=L0},setFunc:function(L0){if(G0)L0=DN[L0];if(e!==L0){switch(L0){case cJ:J.depthFunc(J.NEVER);break;case sJ:J.depthFunc(J.ALWAYS);break;case nJ:J.depthFunc(J.LESS);break;case a6:J.depthFunc(J.LEQUAL);break;case iJ:J.depthFunc(J.EQUAL);break;case oJ:J.depthFunc(J.GEQUAL);break;case aJ:J.depthFunc(J.GREATER);break;case rJ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}e=L0}},setLocked:function(L0){j=L0},setClear:function(L0){if(B0!==L0){if(G0)L0=1-L0;J.clearDepth(L0),B0=L0}},reset:function(){j=!1,a=null,e=null,B0=null,G0=!1}}}function W(){let j=!1,G0=null,a=null,e=null,B0=null,L0=null,l0=null,D8=null,B8=null;return{setTest:function(J8){if(!j)if(J8)$0(J.STENCIL_TEST);else V0(J.STENCIL_TEST)},setMask:function(J8){if(G0!==J8&&!j)J.stencilMask(J8),G0=J8},setFunc:function(J8,Y9,Z9){if(a!==J8||e!==Y9||B0!==Z9)J.stencilFunc(J8,Y9,Z9),a=J8,e=Y9,B0=Z9},setOp:function(J8,Y9,Z9){if(L0!==J8||l0!==Y9||D8!==Z9)J.stencilOp(J8,Y9,Z9),L0=J8,l0=Y9,D8=Z9},setLocked:function(J8){j=J8},setClear:function(J8){if(B8!==J8)J.clearStencil(J8),B8=J8},reset:function(){j=!1,G0=null,a=null,e=null,B0=null,L0=null,l0=null,D8=null,B8=null}}}let K=new Z,Y=new $,H=new W,X=new WeakMap,U=new WeakMap,N={},G={},q=new WeakMap,E=[],F=null,R=!1,D=null,O=null,B=null,M=null,C=null,S=null,w=null,P=new i0(0,0,0),x=0,V=!1,L=null,T=null,y=null,h=null,g=null,c=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,r=0,p=J.getParameter(J.VERSION);if(p.indexOf("WebGL")!==-1)r=parseFloat(/^WebGL (\d)/.exec(p)[1]),d=r>=1;else if(p.indexOf("OpenGL ES")!==-1)r=parseFloat(/^OpenGL ES (\d)/.exec(p)[1]),d=r>=2;let N0=null,Y0={},s=J.getParameter(J.SCISSOR_BOX),W0=J.getParameter(J.VIEWPORT),u=new W8().fromArray(s),Q0=new W8().fromArray(W0);function D0(j,G0,a,e){let B0=new Uint8Array(4),L0=J.createTexture();J.bindTexture(j,L0),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let l0=0;l0<a;l0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(G0,0,J.RGBA,1,1,e,0,J.RGBA,J.UNSIGNED_BYTE,B0);else J.texImage2D(G0+l0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,B0);return L0}let O0={};O0[J.TEXTURE_2D]=D0(J.TEXTURE_2D,J.TEXTURE_2D,1),O0[J.TEXTURE_CUBE_MAP]=D0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),O0[J.TEXTURE_2D_ARRAY]=D0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),O0[J.TEXTURE_3D]=D0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),Y.setClear(1),H.setClear(0),$0(J.DEPTH_TEST),Y.setFunc(a6),z0(!1),Z0(NQ),$0(J.CULL_FACE),M0(A9);function $0(j){if(N[j]!==!0)J.enable(j),N[j]=!0}function V0(j){if(N[j]!==!1)J.disable(j),N[j]=!1}function v0(j,G0){if(G[j]!==G0){if(J.bindFramebuffer(j,G0),G[j]=G0,j===J.DRAW_FRAMEBUFFER)G[J.FRAMEBUFFER]=G0;if(j===J.FRAMEBUFFER)G[J.DRAW_FRAMEBUFFER]=G0;return!0}return!1}function T0(j,G0){let a=E,e=!1;if(j){if(a=q.get(G0),a===void 0)a=[],q.set(G0,a);let B0=j.textures;if(a.length!==B0.length||a[0]!==J.COLOR_ATTACHMENT0){for(let L0=0,l0=B0.length;L0<l0;L0++)a[L0]=J.COLOR_ATTACHMENT0+L0;a.length=B0.length,e=!0}}else if(a[0]!==J.BACK)a[0]=J.BACK,e=!0;if(e)J.drawBuffers(a)}function n(j){if(F!==j)return J.useProgram(j),F=j,!0;return!1}let K0={[R6]:J.FUNC_ADD,[L$]:J.FUNC_SUBTRACT,[z$]:J.FUNC_REVERSE_SUBTRACT};K0[B$]=J.MIN,K0[I$]=J.MAX;let I={[C$]:J.ZERO,[w$]:J.ONE,[_$]:J.SRC_COLOR,[P$]:J.SRC_ALPHA,[v$]:J.SRC_ALPHA_SATURATE,[y$]:J.DST_COLOR,[S$]:J.DST_ALPHA,[A$]:J.ONE_MINUS_SRC_COLOR,[T$]:J.ONE_MINUS_SRC_ALPHA,[f$]:J.ONE_MINUS_DST_COLOR,[j$]:J.ONE_MINUS_DST_ALPHA,[b$]:J.CONSTANT_COLOR,[h$]:J.ONE_MINUS_CONSTANT_COLOR,[x$]:J.CONSTANT_ALPHA,[g$]:J.ONE_MINUS_CONSTANT_ALPHA};function M0(j,G0,a,e,B0,L0,l0,D8,B8,J8){if(j===A9){if(R===!0)V0(J.BLEND),R=!1;return}if(R===!1)$0(J.BLEND),R=!0;if(j!==V$){if(j!==D||J8!==V){if(O!==R6||C!==R6)J.blendEquation(J.FUNC_ADD),O=R6,C=R6;if(J8)switch(j){case o6:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case qQ:J.blendFunc(J.ONE,J.ONE);break;case EQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case DQ:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case o6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case qQ:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case EQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case DQ:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}B=null,M=null,S=null,w=null,P.set(0,0,0),x=0,D=j,V=J8}return}if(B0=B0||G0,L0=L0||a,l0=l0||e,G0!==O||B0!==C)J.blendEquationSeparate(K0[G0],K0[B0]),O=G0,C=B0;if(a!==B||e!==M||L0!==S||l0!==w)J.blendFuncSeparate(I[a],I[e],I[L0],I[l0]),B=a,M=e,S=L0,w=l0;if(D8.equals(P)===!1||B8!==x)J.blendColor(D8.r,D8.g,D8.b,B8),P.copy(D8),x=B8;D=j,V=!1}function H0(j,G0){j.side===b8?V0(J.CULL_FACE):$0(J.CULL_FACE);let a=j.side===y8;if(G0)a=!a;z0(a),j.blending===o6&&j.transparent===!1?M0(A9):M0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),Y.setFunc(j.depthFunc),Y.setTest(j.depthTest),Y.setMask(j.depthWrite),K.setMask(j.colorWrite);let e=j.stencilWrite;if(H.setTest(e),e)H.setMask(j.stencilWriteMask),H.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),H.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);F0(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?$0(J.SAMPLE_ALPHA_TO_COVERAGE):V0(J.SAMPLE_ALPHA_TO_COVERAGE)}function z0(j){if(L!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);L=j}}function Z0(j){if(j!==M$){if($0(J.CULL_FACE),j!==T)if(j===NQ)J.cullFace(J.BACK);else if(j===k$)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else V0(J.CULL_FACE);T=j}function b0(j){if(j!==y){if(d)J.lineWidth(j);y=j}}function F0(j,G0,a){if(j){if($0(J.POLYGON_OFFSET_FILL),h!==G0||g!==a)J.polygonOffset(G0,a),h=G0,g=a}else V0(J.POLYGON_OFFSET_FILL)}function _0(j){if(j)$0(J.SCISSOR_TEST);else V0(J.SCISSOR_TEST)}function A(j){if(j===void 0)j=J.TEXTURE0+c-1;if(N0!==j)J.activeTexture(j),N0=j}function k(j,G0,a){if(a===void 0)if(N0===null)a=J.TEXTURE0+c-1;else a=N0;let e=Y0[a];if(e===void 0)e={type:void 0,texture:void 0},Y0[a]=e;if(e.type!==j||e.texture!==G0){if(N0!==a)J.activeTexture(a),N0=a;J.bindTexture(j,G0||O0[j]),e.type=j,e.texture=G0}}function b(){let j=Y0[N0];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function t(){try{J.compressedTexImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function J0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function i(){try{J.texSubImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function j0(){try{J.texSubImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function R0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function I0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function g0(){try{J.texStorage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function q0(){try{J.texStorage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function C0(){try{J.texImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function n0(){try{J.texImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function h0(j){if(u.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),u.copy(j)}function A0(j){if(Q0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),Q0.copy(j)}function d0(j,G0){let a=U.get(G0);if(a===void 0)a=new WeakMap,U.set(G0,a);let e=a.get(j);if(e===void 0)e=J.getUniformBlockIndex(G0,j.name),a.set(j,e)}function s0(j,G0){let e=U.get(G0).get(j);if(X.get(G0)!==e)J.uniformBlockBinding(G0,e,j.__bindingPointIndex),X.set(G0,e)}function q8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),N={},N0=null,Y0={},G={},q=new WeakMap,E=[],F=null,R=!1,D=null,O=null,B=null,M=null,C=null,S=null,w=null,P=new i0(0,0,0),x=0,V=!1,L=null,T=null,y=null,h=null,g=null,u.set(0,0,J.canvas.width,J.canvas.height),Q0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),Y.reset(),H.reset()}return{buffers:{color:K,depth:Y,stencil:H},enable:$0,disable:V0,bindFramebuffer:v0,drawBuffers:T0,useProgram:n,setBlending:M0,setMaterial:H0,setFlipSided:z0,setCullFace:Z0,setLineWidth:b0,setPolygonOffset:F0,setScissorTest:_0,activeTexture:A,bindTexture:k,unbindTexture:b,compressedTexImage2D:t,compressedTexImage3D:J0,texImage2D:C0,texImage3D:n0,updateUBOMapping:d0,uniformBlockBinding:s0,texStorage2D:g0,texStorage3D:q0,texSubImage2D:i,texSubImage3D:j0,compressedTexSubImage2D:R0,compressedTexSubImage3D:I0,scissor:h0,viewport:A0,reset:q8}}function FN(J,Q,Z,$,W,K,Y){let H=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new X0,N=new WeakMap,G,q=new WeakMap,E=!1;try{E=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function F(A,k){return E?new OffscreenCanvas(A,k):c6("canvas")}function R(A,k,b){let t=1,J0=_0(A);if(J0.width>b||J0.height>b)t=b/Math.max(J0.width,J0.height);if(t<1)if(typeof HTMLImageElement!=="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&A instanceof VideoFrame){let i=Math.floor(t*J0.width),j0=Math.floor(t*J0.height);if(G===void 0)G=F(i,j0);let R0=k?F(i,j0):G;return R0.width=i,R0.height=j0,R0.getContext("2d").drawImage(A,0,0,i,j0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J0.width+"x"+J0.height+") to ("+i+"x"+j0+")."),R0}else{if("data"in A)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J0.width+"x"+J0.height+").");return A}return A}function D(A){return A.generateMipmaps}function O(A){J.generateMipmap(A)}function B(A){if(A.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function M(A,k,b,t,J0=!1){if(A!==null){if(J[A]!==void 0)return J[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let i=k;if(k===J.RED){if(b===J.FLOAT)i=J.R32F;if(b===J.HALF_FLOAT)i=J.R16F;if(b===J.UNSIGNED_BYTE)i=J.R8}if(k===J.RED_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.R8UI;if(b===J.UNSIGNED_SHORT)i=J.R16UI;if(b===J.UNSIGNED_INT)i=J.R32UI;if(b===J.BYTE)i=J.R8I;if(b===J.SHORT)i=J.R16I;if(b===J.INT)i=J.R32I}if(k===J.RG){if(b===J.FLOAT)i=J.RG32F;if(b===J.HALF_FLOAT)i=J.RG16F;if(b===J.UNSIGNED_BYTE)i=J.RG8}if(k===J.RG_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RG8UI;if(b===J.UNSIGNED_SHORT)i=J.RG16UI;if(b===J.UNSIGNED_INT)i=J.RG32UI;if(b===J.BYTE)i=J.RG8I;if(b===J.SHORT)i=J.RG16I;if(b===J.INT)i=J.RG32I}if(k===J.RGB_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RGB8UI;if(b===J.UNSIGNED_SHORT)i=J.RGB16UI;if(b===J.UNSIGNED_INT)i=J.RGB32UI;if(b===J.BYTE)i=J.RGB8I;if(b===J.SHORT)i=J.RGB16I;if(b===J.INT)i=J.RGB32I}if(k===J.RGBA_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(b===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(b===J.UNSIGNED_INT)i=J.RGBA32UI;if(b===J.BYTE)i=J.RGBA8I;if(b===J.SHORT)i=J.RGBA16I;if(b===J.INT)i=J.RGBA32I}if(k===J.RGB){if(b===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5}if(k===J.RGBA){let j0=J0?nQ:a0.getTransfer(t);if(b===J.FLOAT)i=J.RGBA32F;if(b===J.HALF_FLOAT)i=J.RGBA16F;if(b===J.UNSIGNED_BYTE)i=j0===Y8?J.SRGB8_ALPHA8:J.RGBA8;if(b===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(b===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Q.get("EXT_color_buffer_float");return i}function C(A,k){let b;if(A){if(k===null||k===L6||k===z6)b=J.DEPTH24_STENCIL8;else if(k===T9)b=J.DEPTH32F_STENCIL8;else if(k===JJ)b=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(k===null||k===L6||k===z6)b=J.DEPTH_COMPONENT24;else if(k===T9)b=J.DEPTH_COMPONENT32F;else if(k===JJ)b=J.DEPTH_COMPONENT16;return b}function S(A,k){if(D(A)===!0||A.isFramebufferTexture&&A.minFilter!==k6&&A.minFilter!==p9)return Math.log2(Math.max(k.width,k.height))+1;else if(A.mipmaps!==void 0&&A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return k.mipmaps.length;else return 1}function w(A){let k=A.target;if(k.removeEventListener("dispose",w),x(k),k.isVideoTexture)N.delete(k)}function P(A){let k=A.target;k.removeEventListener("dispose",P),L(k)}function x(A){let k=$.get(A);if(k.__webglInit===void 0)return;let b=A.source,t=q.get(b);if(t){let J0=t[k.__cacheKey];if(J0.usedTimes--,J0.usedTimes===0)V(A);if(Object.keys(t).length===0)q.delete(b)}$.remove(A)}function V(A){let k=$.get(A);J.deleteTexture(k.__webglTexture);let b=A.source,t=q.get(b);delete t[k.__cacheKey],Y.memory.textures--}function L(A){let k=$.get(A);if(A.depthTexture)A.depthTexture.dispose(),$.remove(A.depthTexture);if(A.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(k.__webglFramebuffer[t]))for(let J0=0;J0<k.__webglFramebuffer[t].length;J0++)J.deleteFramebuffer(k.__webglFramebuffer[t][J0]);else J.deleteFramebuffer(k.__webglFramebuffer[t]);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer[t])}else{if(Array.isArray(k.__webglFramebuffer))for(let t=0;t<k.__webglFramebuffer.length;t++)J.deleteFramebuffer(k.__webglFramebuffer[t]);else J.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer);if(k.__webglMultisampledFramebuffer)J.deleteFramebuffer(k.__webglMultisampledFramebuffer);if(k.__webglColorRenderbuffer){for(let t=0;t<k.__webglColorRenderbuffer.length;t++)if(k.__webglColorRenderbuffer[t])J.deleteRenderbuffer(k.__webglColorRenderbuffer[t])}if(k.__webglDepthRenderbuffer)J.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let b=A.textures;for(let t=0,J0=b.length;t<J0;t++){let i=$.get(b[t]);if(i.__webglTexture)J.deleteTexture(i.__webglTexture),Y.memory.textures--;$.remove(b[t])}$.remove(A)}let T=0;function y(){T=0}function h(){let A=T;if(A>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+W.maxTextures);return T+=1,A}function g(A){let k=[];return k.push(A.wrapS),k.push(A.wrapT),k.push(A.wrapR||0),k.push(A.magFilter),k.push(A.minFilter),k.push(A.anisotropy),k.push(A.internalFormat),k.push(A.format),k.push(A.type),k.push(A.generateMipmaps),k.push(A.premultiplyAlpha),k.push(A.flipY),k.push(A.unpackAlignment),k.push(A.colorSpace),k.join()}function c(A,k){let b=$.get(A);if(A.isVideoTexture)b0(A);if(A.isRenderTargetTexture===!1&&A.version>0&&b.__version!==A.version){let t=A.image;if(t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q0(b,A,k);return}}Z.bindTexture(J.TEXTURE_2D,b.__webglTexture,J.TEXTURE0+k)}function d(A,k){let b=$.get(A);if(A.version>0&&b.__version!==A.version){Q0(b,A,k);return}Z.bindTexture(J.TEXTURE_2D_ARRAY,b.__webglTexture,J.TEXTURE0+k)}function r(A,k){let b=$.get(A);if(A.version>0&&b.__version!==A.version){Q0(b,A,k);return}Z.bindTexture(J.TEXTURE_3D,b.__webglTexture,J.TEXTURE0+k)}function p(A,k){let b=$.get(A);if(A.version>0&&b.__version!==A.version){D0(b,A,k);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,b.__webglTexture,J.TEXTURE0+k)}let N0={[t6]:J.REPEAT,[o$]:J.CLAMP_TO_EDGE,[a$]:J.MIRRORED_REPEAT},Y0={[k6]:J.NEAREST,[r$]:J.NEAREST_MIPMAP_NEAREST,[e6]:J.NEAREST_MIPMAP_LINEAR,[p9]:J.LINEAR,[Q7]:J.LINEAR_MIPMAP_NEAREST,[V6]:J.LINEAR_MIPMAP_LINEAR},s={[GW]:J.NEVER,[RW]:J.ALWAYS,[qW]:J.LESS,[iQ]:J.LEQUAL,[EW]:J.EQUAL,[FW]:J.GEQUAL,[DW]:J.GREATER,[OW]:J.NOTEQUAL};function W0(A,k){if(k.type===T9&&Q.has("OES_texture_float_linear")===!1&&(k.magFilter===p9||k.magFilter===Q7||k.magFilter===e6||k.magFilter===V6||k.minFilter===p9||k.minFilter===Q7||k.minFilter===e6||k.minFilter===V6))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(A,J.TEXTURE_WRAP_S,N0[k.wrapS]),J.texParameteri(A,J.TEXTURE_WRAP_T,N0[k.wrapT]),A===J.TEXTURE_3D||A===J.TEXTURE_2D_ARRAY)J.texParameteri(A,J.TEXTURE_WRAP_R,N0[k.wrapR]);if(J.texParameteri(A,J.TEXTURE_MAG_FILTER,Y0[k.magFilter]),J.texParameteri(A,J.TEXTURE_MIN_FILTER,Y0[k.minFilter]),k.compareFunction)J.texParameteri(A,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(A,J.TEXTURE_COMPARE_FUNC,s[k.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===k6)return;if(k.minFilter!==e6&&k.minFilter!==V6)return;if(k.type===T9&&Q.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||$.get(k).__currentAnisotropy){let b=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(A,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,W.getMaxAnisotropy())),$.get(k).__currentAnisotropy=k.anisotropy}}}function u(A,k){let b=!1;if(A.__webglInit===void 0)A.__webglInit=!0,k.addEventListener("dispose",w);let t=k.source,J0=q.get(t);if(J0===void 0)J0={},q.set(t,J0);let i=g(k);if(i!==A.__cacheKey){if(J0[i]===void 0)J0[i]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,b=!0;J0[i].usedTimes++;let j0=J0[A.__cacheKey];if(j0!==void 0){if(J0[A.__cacheKey].usedTimes--,j0.usedTimes===0)V(k)}A.__cacheKey=i,A.__webglTexture=J0[i].texture}return b}function Q0(A,k,b){let t=J.TEXTURE_2D;if(k.isDataArrayTexture||k.isCompressedArrayTexture)t=J.TEXTURE_2D_ARRAY;if(k.isData3DTexture)t=J.TEXTURE_3D;let J0=u(A,k),i=k.source;Z.bindTexture(t,A.__webglTexture,J.TEXTURE0+b);let j0=$.get(i);if(i.version!==j0.__version||J0===!0){Z.activeTexture(J.TEXTURE0+b);let R0=a0.getPrimaries(a0.workingColorSpace),I0=k.colorSpace===m9?null:a0.getPrimaries(k.colorSpace),g0=k.colorSpace===m9||R0===I0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,g0);let q0=R(k.image,!1,W.maxTextureSize);q0=F0(k,q0);let C0=K.convert(k.format,k.colorSpace),n0=K.convert(k.type),h0=M(k.internalFormat,C0,n0,k.colorSpace,k.isVideoTexture);W0(t,k);let A0,d0=k.mipmaps,s0=k.isVideoTexture!==!0,q8=j0.__version===void 0||J0===!0,j=i.dataReady,G0=S(k,q0);if(k.isDepthTexture){if(h0=C(k.format===ZJ,k.type),q8)if(s0)Z.texStorage2D(J.TEXTURE_2D,1,h0,q0.width,q0.height);else Z.texImage2D(J.TEXTURE_2D,0,h0,q0.width,q0.height,0,C0,n0,null)}else if(k.isDataTexture)if(d0.length>0){if(s0&&q8)Z.texStorage2D(J.TEXTURE_2D,G0,h0,d0[0].width,d0[0].height);for(let a=0,e=d0.length;a<e;a++)if(A0=d0[a],s0){if(j)Z.texSubImage2D(J.TEXTURE_2D,a,0,0,A0.width,A0.height,C0,n0,A0.data)}else Z.texImage2D(J.TEXTURE_2D,a,h0,A0.width,A0.height,0,C0,n0,A0.data);k.generateMipmaps=!1}else if(s0){if(q8)Z.texStorage2D(J.TEXTURE_2D,G0,h0,q0.width,q0.height);if(j)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,q0.width,q0.height,C0,n0,q0.data)}else Z.texImage2D(J.TEXTURE_2D,0,h0,q0.width,q0.height,0,C0,n0,q0.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){if(s0&&q8)Z.texStorage3D(J.TEXTURE_2D_ARRAY,G0,h0,d0[0].width,d0[0].height,q0.depth);for(let a=0,e=d0.length;a<e;a++)if(A0=d0[a],k.format!==W9)if(C0!==null)if(s0){if(j)if(k.layerUpdates.size>0){let B0=IZ(A0.width,A0.height,k.format,k.type);for(let L0 of k.layerUpdates){let l0=A0.data.subarray(L0*B0/A0.data.BYTES_PER_ELEMENT,(L0+1)*B0/A0.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,L0,A0.width,A0.height,1,C0,l0)}k.clearLayerUpdates()}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,0,A0.width,A0.height,q0.depth,C0,A0.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,a,h0,A0.width,A0.height,q0.depth,0,A0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(j)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,0,A0.width,A0.height,q0.depth,C0,n0,A0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,a,h0,A0.width,A0.height,q0.depth,0,C0,n0,A0.data)}else{if(s0&&q8)Z.texStorage2D(J.TEXTURE_2D,G0,h0,d0[0].width,d0[0].height);for(let a=0,e=d0.length;a<e;a++)if(A0=d0[a],k.format!==W9)if(C0!==null)if(s0){if(j)Z.compressedTexSubImage2D(J.TEXTURE_2D,a,0,0,A0.width,A0.height,C0,A0.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,a,h0,A0.width,A0.height,0,A0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(j)Z.texSubImage2D(J.TEXTURE_2D,a,0,0,A0.width,A0.height,C0,n0,A0.data)}else Z.texImage2D(J.TEXTURE_2D,a,h0,A0.width,A0.height,0,C0,n0,A0.data)}else if(k.isDataArrayTexture)if(s0){if(q8)Z.texStorage3D(J.TEXTURE_2D_ARRAY,G0,h0,q0.width,q0.height,q0.depth);if(j)if(k.layerUpdates.size>0){let a=IZ(q0.width,q0.height,k.format,k.type);for(let e of k.layerUpdates){let B0=q0.data.subarray(e*a/q0.data.BYTES_PER_ELEMENT,(e+1)*a/q0.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,e,q0.width,q0.height,1,C0,n0,B0)}k.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,q0.width,q0.height,q0.depth,C0,n0,q0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,h0,q0.width,q0.height,q0.depth,0,C0,n0,q0.data);else if(k.isData3DTexture)if(s0){if(q8)Z.texStorage3D(J.TEXTURE_3D,G0,h0,q0.width,q0.height,q0.depth);if(j)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,q0.width,q0.height,q0.depth,C0,n0,q0.data)}else Z.texImage3D(J.TEXTURE_3D,0,h0,q0.width,q0.height,q0.depth,0,C0,n0,q0.data);else if(k.isFramebufferTexture){if(q8)if(s0)Z.texStorage2D(J.TEXTURE_2D,G0,h0,q0.width,q0.height);else{let{width:a,height:e}=q0;for(let B0=0;B0<G0;B0++)Z.texImage2D(J.TEXTURE_2D,B0,h0,a,e,0,C0,n0,null),a>>=1,e>>=1}}else if(d0.length>0){if(s0&&q8){let a=_0(d0[0]);Z.texStorage2D(J.TEXTURE_2D,G0,h0,a.width,a.height)}for(let a=0,e=d0.length;a<e;a++)if(A0=d0[a],s0){if(j)Z.texSubImage2D(J.TEXTURE_2D,a,0,0,C0,n0,A0)}else Z.texImage2D(J.TEXTURE_2D,a,h0,C0,n0,A0);k.generateMipmaps=!1}else if(s0){if(q8){let a=_0(q0);Z.texStorage2D(J.TEXTURE_2D,G0,h0,a.width,a.height)}if(j)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,C0,n0,q0)}else Z.texImage2D(J.TEXTURE_2D,0,h0,C0,n0,q0);if(D(k))O(t);if(j0.__version=i.version,k.onUpdate)k.onUpdate(k)}A.__version=k.version}function D0(A,k,b){if(k.image.length!==6)return;let t=u(A,k),J0=k.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,A.__webglTexture,J.TEXTURE0+b);let i=$.get(J0);if(J0.version!==i.__version||t===!0){Z.activeTexture(J.TEXTURE0+b);let j0=a0.getPrimaries(a0.workingColorSpace),R0=k.colorSpace===m9?null:a0.getPrimaries(k.colorSpace),I0=k.colorSpace===m9||j0===R0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,I0);let g0=k.isCompressedTexture||k.image[0].isCompressedTexture,q0=k.image[0]&&k.image[0].isDataTexture,C0=[];for(let e=0;e<6;e++){if(!g0&&!q0)C0[e]=R(k.image[e],!0,W.maxCubemapSize);else C0[e]=q0?k.image[e].image:k.image[e];C0[e]=F0(k,C0[e])}let n0=C0[0],h0=K.convert(k.format,k.colorSpace),A0=K.convert(k.type),d0=M(k.internalFormat,h0,A0,k.colorSpace),s0=k.isVideoTexture!==!0,q8=i.__version===void 0||t===!0,j=J0.dataReady,G0=S(k,n0);W0(J.TEXTURE_CUBE_MAP,k);let a;if(g0){if(s0&&q8)Z.texStorage2D(J.TEXTURE_CUBE_MAP,G0,d0,n0.width,n0.height);for(let e=0;e<6;e++){a=C0[e].mipmaps;for(let B0=0;B0<a.length;B0++){let L0=a[B0];if(k.format!==W9)if(h0!==null)if(s0){if(j)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,0,0,L0.width,L0.height,h0,L0.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,d0,L0.width,L0.height,0,L0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(s0){if(j)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,0,0,L0.width,L0.height,h0,A0,L0.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,d0,L0.width,L0.height,0,h0,A0,L0.data)}}}else{if(a=k.mipmaps,s0&&q8){if(a.length>0)G0++;let e=_0(C0[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,G0,d0,e.width,e.height)}for(let e=0;e<6;e++)if(q0){if(s0){if(j)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,C0[e].width,C0[e].height,h0,A0,C0[e].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,d0,C0[e].width,C0[e].height,0,h0,A0,C0[e].data);for(let B0=0;B0<a.length;B0++){let l0=a[B0].image[e].image;if(s0){if(j)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,0,0,l0.width,l0.height,h0,A0,l0.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,d0,l0.width,l0.height,0,h0,A0,l0.data)}}else{if(s0){if(j)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,h0,A0,C0[e])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,d0,h0,A0,C0[e]);for(let B0=0;B0<a.length;B0++){let L0=a[B0];if(s0){if(j)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,0,0,h0,A0,L0.image[e])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,d0,h0,A0,L0.image[e])}}}if(D(k))O(J.TEXTURE_CUBE_MAP);if(i.__version=J0.version,k.onUpdate)k.onUpdate(k)}A.__version=k.version}function O0(A,k,b,t,J0,i){let j0=K.convert(b.format,b.colorSpace),R0=K.convert(b.type),I0=M(b.internalFormat,j0,R0,b.colorSpace),g0=$.get(k),q0=$.get(b);if(q0.__renderTarget=k,!g0.__hasExternalTextures){let C0=Math.max(1,k.width>>i),n0=Math.max(1,k.height>>i);if(J0===J.TEXTURE_3D||J0===J.TEXTURE_2D_ARRAY)Z.texImage3D(J0,i,I0,C0,n0,k.depth,0,j0,R0,null);else Z.texImage2D(J0,i,I0,C0,n0,0,j0,R0,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,A),Z0(k))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,t,J0,q0.__webglTexture,0,z0(k));else if(J0===J.TEXTURE_2D||J0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&J0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,t,J0,q0.__webglTexture,i);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function $0(A,k,b){if(J.bindRenderbuffer(J.RENDERBUFFER,A),k.depthBuffer){let t=k.depthTexture,J0=t&&t.isDepthTexture?t.type:null,i=C(k.stencilBuffer,J0),j0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,R0=z0(k);if(Z0(k))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0,i,k.width,k.height);else if(b)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0,i,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,i,k.width,k.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,j0,J.RENDERBUFFER,A)}else{let t=k.textures;for(let J0=0;J0<t.length;J0++){let i=t[J0],j0=K.convert(i.format,i.colorSpace),R0=K.convert(i.type),I0=M(i.internalFormat,j0,R0,i.colorSpace),g0=z0(k);if(b&&Z0(k)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,g0,I0,k.width,k.height);else if(Z0(k))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,g0,I0,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,I0,k.width,k.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function V0(A,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(Z.bindFramebuffer(J.FRAMEBUFFER,A),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let t=$.get(k.depthTexture);if(t.__renderTarget=k,!t.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0;c(k.depthTexture,0);let J0=t.__webglTexture,i=z0(k);if(k.depthTexture.format===Z7)if(Z0(k))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,J0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,J0,0);else if(k.depthTexture.format===ZJ)if(Z0(k))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,J0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,J0,0);else throw new Error("Unknown depthTexture format")}function v0(A){let k=$.get(A),b=A.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==A.depthTexture){let t=A.depthTexture;if(k.__depthDisposeCallback)k.__depthDisposeCallback();if(t){let J0=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,t.removeEventListener("dispose",J0)};t.addEventListener("dispose",J0),k.__depthDisposeCallback=J0}k.__boundDepthTexture=t}if(A.depthTexture&&!k.__autoAllocateDepthBuffer){if(b)throw new Error("target.depthTexture not supported in Cube render targets");V0(k.__webglFramebuffer,A)}else if(b){k.__webglDepthbuffer=[];for(let t=0;t<6;t++)if(Z.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[t]),k.__webglDepthbuffer[t]===void 0)k.__webglDepthbuffer[t]=J.createRenderbuffer(),$0(k.__webglDepthbuffer[t],A,!1);else{let J0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,i=k.__webglDepthbuffer[t];J.bindRenderbuffer(J.RENDERBUFFER,i),J.framebufferRenderbuffer(J.FRAMEBUFFER,J0,J.RENDERBUFFER,i)}}else if(Z.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=J.createRenderbuffer(),$0(k.__webglDepthbuffer,A,!1);else{let t=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,J0=k.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,J0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,J0)}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function T0(A,k,b){let t=$.get(A);if(k!==void 0)O0(t.__webglFramebuffer,A,A.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(b!==void 0)v0(A)}function n(A){let k=A.texture,b=$.get(A),t=$.get(k);A.addEventListener("dispose",P);let J0=A.textures,i=A.isWebGLCubeRenderTarget===!0,j0=J0.length>1;if(!j0){if(t.__webglTexture===void 0)t.__webglTexture=J.createTexture();t.__version=k.version,Y.memory.textures++}if(i){b.__webglFramebuffer=[];for(let R0=0;R0<6;R0++)if(k.mipmaps&&k.mipmaps.length>0){b.__webglFramebuffer[R0]=[];for(let I0=0;I0<k.mipmaps.length;I0++)b.__webglFramebuffer[R0][I0]=J.createFramebuffer()}else b.__webglFramebuffer[R0]=J.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){b.__webglFramebuffer=[];for(let R0=0;R0<k.mipmaps.length;R0++)b.__webglFramebuffer[R0]=J.createFramebuffer()}else b.__webglFramebuffer=J.createFramebuffer();if(j0)for(let R0=0,I0=J0.length;R0<I0;R0++){let g0=$.get(J0[R0]);if(g0.__webglTexture===void 0)g0.__webglTexture=J.createTexture(),Y.memory.textures++}if(A.samples>0&&Z0(A)===!1){b.__webglMultisampledFramebuffer=J.createFramebuffer(),b.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let R0=0;R0<J0.length;R0++){let I0=J0[R0];b.__webglColorRenderbuffer[R0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,b.__webglColorRenderbuffer[R0]);let g0=K.convert(I0.format,I0.colorSpace),q0=K.convert(I0.type),C0=M(I0.internalFormat,g0,q0,I0.colorSpace,A.isXRRenderTarget===!0),n0=z0(A);J.renderbufferStorageMultisample(J.RENDERBUFFER,n0,C0,A.width,A.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+R0,J.RENDERBUFFER,b.__webglColorRenderbuffer[R0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),A.depthBuffer)b.__webglDepthRenderbuffer=J.createRenderbuffer(),$0(b.__webglDepthRenderbuffer,A,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(i){Z.bindTexture(J.TEXTURE_CUBE_MAP,t.__webglTexture),W0(J.TEXTURE_CUBE_MAP,k);for(let R0=0;R0<6;R0++)if(k.mipmaps&&k.mipmaps.length>0)for(let I0=0;I0<k.mipmaps.length;I0++)O0(b.__webglFramebuffer[R0][I0],A,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,I0);else O0(b.__webglFramebuffer[R0],A,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0);if(D(k))O(J.TEXTURE_CUBE_MAP);Z.unbindTexture()}else if(j0){for(let R0=0,I0=J0.length;R0<I0;R0++){let g0=J0[R0],q0=$.get(g0);if(Z.bindTexture(J.TEXTURE_2D,q0.__webglTexture),W0(J.TEXTURE_2D,g0),O0(b.__webglFramebuffer,A,g0,J.COLOR_ATTACHMENT0+R0,J.TEXTURE_2D,0),D(g0))O(J.TEXTURE_2D)}Z.unbindTexture()}else{let R0=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)R0=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(R0,t.__webglTexture),W0(R0,k),k.mipmaps&&k.mipmaps.length>0)for(let I0=0;I0<k.mipmaps.length;I0++)O0(b.__webglFramebuffer[I0],A,k,J.COLOR_ATTACHMENT0,R0,I0);else O0(b.__webglFramebuffer,A,k,J.COLOR_ATTACHMENT0,R0,0);if(D(k))O(R0);Z.unbindTexture()}if(A.depthBuffer)v0(A)}function K0(A){let k=A.textures;for(let b=0,t=k.length;b<t;b++){let J0=k[b];if(D(J0)){let i=B(A),j0=$.get(J0).__webglTexture;Z.bindTexture(i,j0),O(i),Z.unbindTexture()}}}let I=[],M0=[];function H0(A){if(A.samples>0){if(Z0(A)===!1){let{textures:k,width:b,height:t}=A,J0=J.COLOR_BUFFER_BIT,i=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,j0=$.get(A),R0=k.length>1;if(R0)for(let I0=0;I0<k.length;I0++)Z.bindFramebuffer(J.FRAMEBUFFER,j0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,j0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.TEXTURE_2D,null,0);Z.bindFramebuffer(J.READ_FRAMEBUFFER,j0.__webglMultisampledFramebuffer),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,j0.__webglFramebuffer);for(let I0=0;I0<k.length;I0++){if(A.resolveDepthBuffer){if(A.depthBuffer)J0|=J.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)J0|=J.STENCIL_BUFFER_BIT}if(R0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,j0.__webglColorRenderbuffer[I0]);let g0=$.get(k[I0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,g0,0)}if(J.blitFramebuffer(0,0,b,t,0,0,b,t,J0,J.NEAREST),X===!0){if(I.length=0,M0.length=0,I.push(J.COLOR_ATTACHMENT0+I0),A.depthBuffer&&A.resolveDepthBuffer===!1)I.push(i),M0.push(i),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,M0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,I)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),R0)for(let I0=0;I0<k.length;I0++){Z.bindFramebuffer(J.FRAMEBUFFER,j0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.RENDERBUFFER,j0.__webglColorRenderbuffer[I0]);let g0=$.get(k[I0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,j0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.TEXTURE_2D,g0,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,j0.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&X){let k=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[k])}}}function z0(A){return Math.min(W.maxSamples,A.samples)}function Z0(A){let k=$.get(A);return A.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function b0(A){let k=Y.render.frame;if(N.get(A)!==k)N.set(A,k),A.update()}function F0(A,k){let{colorSpace:b,format:t,type:J0}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return k;if(b!==$J&&b!==m9)if(a0.getTransfer(b)===Y8){if(t!==W9||J0!==P9)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",b);return k}function _0(A){if(typeof HTMLImageElement!=="undefined"&&A instanceof HTMLImageElement)U.width=A.naturalWidth||A.width,U.height=A.naturalHeight||A.height;else if(typeof VideoFrame!=="undefined"&&A instanceof VideoFrame)U.width=A.displayWidth,U.height=A.displayHeight;else U.width=A.width,U.height=A.height;return U}this.allocateTextureUnit=h,this.resetTextureUnits=y,this.setTexture2D=c,this.setTexture2DArray=d,this.setTexture3D=r,this.setTextureCube=p,this.rebindTextures=T0,this.setupRenderTarget=n,this.updateRenderTargetMipmap=K0,this.updateMultisampleRenderTarget=H0,this.setupDepthRenderbuffer=v0,this.setupFrameBufferTexture=O0,this.useMultisampledRTT=Z0}function RN(J,Q){function Z($,W=m9){let K,Y=a0.getTransfer(W);if($===P9)return J.UNSIGNED_BYTE;if($===FQ)return J.UNSIGNED_SHORT_4_4_4_4;if($===RQ)return J.UNSIGNED_SHORT_5_5_5_1;if($===JW)return J.UNSIGNED_INT_5_9_9_9_REV;if($===t$)return J.BYTE;if($===e$)return J.SHORT;if($===JJ)return J.UNSIGNED_SHORT;if($===OQ)return J.INT;if($===L6)return J.UNSIGNED_INT;if($===T9)return J.FLOAT;if($===QJ)return J.HALF_FLOAT;if($===QW)return J.ALPHA;if($===ZW)return J.RGB;if($===W9)return J.RGBA;if($===$W)return J.LUMINANCE;if($===WW)return J.LUMINANCE_ALPHA;if($===Z7)return J.DEPTH_COMPONENT;if($===ZJ)return J.DEPTH_STENCIL;if($===KW)return J.RED;if($===MQ)return J.RED_INTEGER;if($===HW)return J.RG;if($===kQ)return J.RG_INTEGER;if($===VQ)return J.RGBA_INTEGER;if($===$7||$===W7||$===K7||$===H7)if(Y===Y8)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if($===$7)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===W7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===K7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===H7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if($===$7)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===W7)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===K7)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===H7)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===LQ||$===zQ||$===BQ||$===IQ)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if($===LQ)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===zQ)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===BQ)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===IQ)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===CQ||$===wQ||$===_Q)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if($===CQ||$===wQ)return Y===Y8?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if($===_Q)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===AQ||$===PQ||$===TQ||$===SQ||$===jQ||$===yQ||$===fQ||$===vQ||$===bQ||$===hQ||$===xQ||$===gQ||$===pQ||$===mQ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if($===AQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===PQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===TQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===SQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===jQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===yQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===fQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===vQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===bQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===hQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===xQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===gQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===pQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===mQ)return Y===Y8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===Y7||$===dQ||$===lQ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if($===Y7)return Y===Y8?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===dQ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===lQ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===YW||$===uQ||$===cQ||$===sQ)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if($===Y7)return K.COMPRESSED_RED_RGTC1_EXT;if($===uQ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===cQ)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===sQ)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===z6)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:Z}}var MN={type:"move"};class j7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new e0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new e0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new e0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let $=null,W=null,K=null,Y=this._targetRay,H=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let F of J.hand.values()){let R=Q.getJointPose(F,Z),D=this._getHandJoint(X,F);if(R!==null)D.matrix.fromArray(R.transform.matrix),D.matrix.decompose(D.position,D.rotation,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=R.radius;D.visible=R!==null}let U=X.joints["index-finger-tip"],N=X.joints["thumb-tip"],G=U.position.distanceTo(N.position),q=0.02,E=0.005;if(X.inputState.pinching&&G>q+E)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&G<=q-E)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(H!==null&&J.gripSpace){if(W=Q.getPose(J.gripSpace,Z),W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1}}if(Y!==null){if($=Q.getPose(J.targetRaySpace,Z),$===null&&W!==null)$=W;if($!==null){if(Y.matrix.fromArray($.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,$.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy($.linearVelocity);else Y.hasLinearVelocity=!1;if($.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy($.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(MN)}}}if(Y!==null)Y.visible=$!==null;if(H!==null)H.visible=W!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new e0;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}var kN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VN=`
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

}`;class qK{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,Z){if(this.texture===null){let $=new A8,W=J.properties.get($);if(W.__webglTexture=Q.texture,Q.depthNear!==Z.depthNear||Q.depthFar!==Z.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new K9({vertexShader:kN,fragmentShader:VN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new o(new f8(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class EK extends F9{constructor(J,Q){super();let Z=this,$=null,W=1,K=null,Y="local-floor",H=1,X=null,U=null,N=null,G=null,q=null,E=null,F=new qK,R=Q.getContextAttributes(),D=null,O=null,B=[],M=[],C=new X0,S=null,w=new C8;w.viewport=new W8;let P=new C8;P.viewport=new W8;let x=[w,P],V=new LZ,L=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(u){let Q0=B[u];if(Q0===void 0)Q0=new j7,B[u]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(u){let Q0=B[u];if(Q0===void 0)Q0=new j7,B[u]=Q0;return Q0.getGripSpace()},this.getHand=function(u){let Q0=B[u];if(Q0===void 0)Q0=new j7,B[u]=Q0;return Q0.getHandSpace()};function y(u){let Q0=M.indexOf(u.inputSource);if(Q0===-1)return;let D0=B[Q0];if(D0!==void 0)D0.update(u.inputSource,u.frame,X||K),D0.dispatchEvent({type:u.type,data:u.inputSource})}function h(){$.removeEventListener("select",y),$.removeEventListener("selectstart",y),$.removeEventListener("selectend",y),$.removeEventListener("squeeze",y),$.removeEventListener("squeezestart",y),$.removeEventListener("squeezeend",y),$.removeEventListener("end",h),$.removeEventListener("inputsourceschange",g);for(let u=0;u<B.length;u++){let Q0=M[u];if(Q0===null)continue;M[u]=null,B[u].disconnect(Q0)}L=null,T=null,F.reset(),J.setRenderTarget(D),q=null,G=null,N=null,$=null,O=null,W0.stop(),Z.isPresenting=!1,J.setPixelRatio(S),J.setSize(C.width,C.height,!1),Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(u){if(W=u,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(u){if(Y=u,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(u){X=u},this.getBaseLayer=function(){return G!==null?G:q},this.getBinding=function(){return N},this.getFrame=function(){return E},this.getSession=function(){return $},this.setSession=async function(u){if($=u,$!==null){if(D=J.getRenderTarget(),$.addEventListener("select",y),$.addEventListener("selectstart",y),$.addEventListener("selectend",y),$.addEventListener("squeeze",y),$.addEventListener("squeezestart",y),$.addEventListener("squeezeend",y),$.addEventListener("end",h),$.addEventListener("inputsourceschange",g),R.xrCompatible!==!0)await Q.makeXRCompatible();if(S=J.getPixelRatio(),J.getSize(C),!($.enabledFeatures!==void 0&&$.enabledFeatures.includes("layers"))){let D0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:W};q=new XRWebGLLayer($,Q,D0),$.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),O=new R9(q.framebufferWidth,q.framebufferHeight,{format:W9,type:P9,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let D0=null,O0=null,$0=null;if(R.depth)$0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,D0=R.stencil?ZJ:Z7,O0=R.stencil?z6:L6;let V0={colorFormat:Q.RGBA8,depthFormat:$0,scaleFactor:W};N=new XRWebGLBinding($,Q),G=N.createProjectionLayer(V0),$.updateRenderState({layers:[G]}),J.setPixelRatio(1),J.setSize(G.textureWidth,G.textureHeight,!1),O=new R9(G.textureWidth,G.textureHeight,{format:W9,type:P9,depthTexture:new F7(G.textureWidth,G.textureHeight,O0,void 0,void 0,void 0,void 0,void 0,void 0,D0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(H),X=null,K=await $.requestReferenceSpace(Y),W0.setContext($),W0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return F.getDepthTexture()};function g(u){for(let Q0=0;Q0<u.removed.length;Q0++){let D0=u.removed[Q0],O0=M.indexOf(D0);if(O0>=0)M[O0]=null,B[O0].disconnect(D0)}for(let Q0=0;Q0<u.added.length;Q0++){let D0=u.added[Q0],O0=M.indexOf(D0);if(O0===-1){for(let V0=0;V0<B.length;V0++)if(V0>=M.length){M.push(D0),O0=V0;break}else if(M[V0]===null){M[V0]=D0,O0=V0;break}if(O0===-1)break}let $0=B[O0];if($0)$0.connect(D0)}}let c=new _,d=new _;function r(u,Q0,D0){c.setFromMatrixPosition(Q0.matrixWorld),d.setFromMatrixPosition(D0.matrixWorld);let O0=c.distanceTo(d),$0=Q0.projectionMatrix.elements,V0=D0.projectionMatrix.elements,v0=$0[14]/($0[10]-1),T0=$0[14]/($0[10]+1),n=($0[9]+1)/$0[5],K0=($0[9]-1)/$0[5],I=($0[8]-1)/$0[0],M0=(V0[8]+1)/V0[0],H0=v0*I,z0=v0*M0,Z0=O0/(-I+M0),b0=Z0*-I;if(Q0.matrixWorld.decompose(u.position,u.quaternion,u.scale),u.translateX(b0),u.translateZ(Z0),u.matrixWorld.compose(u.position,u.quaternion,u.scale),u.matrixWorldInverse.copy(u.matrixWorld).invert(),$0[10]===-1)u.projectionMatrix.copy(Q0.projectionMatrix),u.projectionMatrixInverse.copy(Q0.projectionMatrixInverse);else{let F0=v0+Z0,_0=T0+Z0,A=H0-b0,k=z0+(O0-b0),b=n*T0/_0*F0,t=K0*T0/_0*F0;u.projectionMatrix.makePerspective(A,k,b,t,F0,_0),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}}function p(u,Q0){if(Q0===null)u.matrixWorld.copy(u.matrix);else u.matrixWorld.multiplyMatrices(Q0.matrixWorld,u.matrix);u.matrixWorldInverse.copy(u.matrixWorld).invert()}this.updateCamera=function(u){if($===null)return;let{near:Q0,far:D0}=u;if(F.texture!==null){if(F.depthNear>0)Q0=F.depthNear;if(F.depthFar>0)D0=F.depthFar}if(V.near=P.near=w.near=Q0,V.far=P.far=w.far=D0,L!==V.near||T!==V.far)$.updateRenderState({depthNear:V.near,depthFar:V.far}),L=V.near,T=V.far;w.layers.mask=u.layers.mask|2,P.layers.mask=u.layers.mask|4,V.layers.mask=w.layers.mask|P.layers.mask;let O0=u.parent,$0=V.cameras;p(V,O0);for(let V0=0;V0<$0.length;V0++)p($0[V0],O0);if($0.length===2)r(V,w,P);else V.projectionMatrix.copy(w.projectionMatrix);N0(u,V,O0)};function N0(u,Q0,D0){if(D0===null)u.matrix.copy(Q0.matrixWorld);else u.matrix.copy(D0.matrixWorld),u.matrix.invert(),u.matrix.multiply(Q0.matrixWorld);if(u.matrix.decompose(u.position,u.quaternion,u.scale),u.updateMatrixWorld(!0),u.projectionMatrix.copy(Q0.projectionMatrix),u.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),u.isPerspectiveCamera)u.fov=h9*2*Math.atan(1/u.projectionMatrix.elements[5]),u.zoom=1}this.getCamera=function(){return V},this.getFoveation=function(){if(G===null&&q===null)return;return H},this.setFoveation=function(u){if(H=u,G!==null)G.fixedFoveation=u;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=u},this.hasDepthSensing=function(){return F.texture!==null},this.getDepthSensingMesh=function(){return F.getMesh(V)};let Y0=null;function s(u,Q0){if(U=Q0.getViewerPose(X||K),E=Q0,U!==null){let D0=U.views;if(q!==null)J.setRenderTargetFramebuffer(O,q.framebuffer),J.setRenderTarget(O);let O0=!1;if(D0.length!==V.cameras.length)V.cameras.length=0,O0=!0;for(let V0=0;V0<D0.length;V0++){let v0=D0[V0],T0=null;if(q!==null)T0=q.getViewport(v0);else{let K0=N.getViewSubImage(G,v0);if(T0=K0.viewport,V0===0)J.setRenderTargetTextures(O,K0.colorTexture,G.ignoreDepthValues?void 0:K0.depthStencilTexture),J.setRenderTarget(O)}let n=x[V0];if(n===void 0)n=new C8,n.layers.enable(V0),n.viewport=new W8,x[V0]=n;if(n.matrix.fromArray(v0.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.projectionMatrix.fromArray(v0.projectionMatrix),n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n.viewport.set(T0.x,T0.y,T0.width,T0.height),V0===0)V.matrix.copy(n.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);if(O0===!0)V.cameras.push(n)}let $0=$.enabledFeatures;if($0&&$0.includes("depth-sensing")){let V0=N.getDepthInformation(D0[0]);if(V0&&V0.isValid&&V0.texture)F.init(J,V0,$.renderState)}}for(let D0=0;D0<B.length;D0++){let O0=M[D0],$0=B[D0];if(O0!==null&&$0!==void 0)$0.update(O0,Q0,X||K)}if(Y0)Y0(u,Q0);if(Q0.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:Q0});E=null}let W0=new ZK;W0.setAnimationLoop(s),this.setAnimationLoop=function(u){Y0=u},this.dispose=function(){}}}var r9=new t8,LN=new U8;function zN(J,Q){function Z(D,O){if(D.matrixAutoUpdate===!0)D.updateMatrix();O.value.copy(D.matrix)}function $(D,O){if(O.color.getRGB(D.fogColor.value,ZZ(J)),O.isFog)D.fogNear.value=O.near,D.fogFar.value=O.far;else if(O.isFogExp2)D.fogDensity.value=O.density}function W(D,O,B,M,C){if(O.isMeshBasicMaterial)K(D,O);else if(O.isMeshLambertMaterial)K(D,O);else if(O.isMeshToonMaterial)K(D,O),G(D,O);else if(O.isMeshPhongMaterial)K(D,O),N(D,O);else if(O.isMeshStandardMaterial){if(K(D,O),q(D,O),O.isMeshPhysicalMaterial)E(D,O,C)}else if(O.isMeshMatcapMaterial)K(D,O),F(D,O);else if(O.isMeshDepthMaterial)K(D,O);else if(O.isMeshDistanceMaterial)K(D,O),R(D,O);else if(O.isMeshNormalMaterial)K(D,O);else if(O.isLineBasicMaterial){if(Y(D,O),O.isLineDashedMaterial)H(D,O)}else if(O.isPointsMaterial)X(D,O,B,M);else if(O.isSpriteMaterial)U(D,O);else if(O.isShadowMaterial)D.color.value.copy(O.color),D.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function K(D,O){if(D.opacity.value=O.opacity,O.color)D.diffuse.value.copy(O.color);if(O.emissive)D.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)D.map.value=O.map,Z(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,Z(O.alphaMap,D.alphaMapTransform);if(O.bumpMap){if(D.bumpMap.value=O.bumpMap,Z(O.bumpMap,D.bumpMapTransform),D.bumpScale.value=O.bumpScale,O.side===y8)D.bumpScale.value*=-1}if(O.normalMap){if(D.normalMap.value=O.normalMap,Z(O.normalMap,D.normalMapTransform),D.normalScale.value.copy(O.normalScale),O.side===y8)D.normalScale.value.negate()}if(O.displacementMap)D.displacementMap.value=O.displacementMap,Z(O.displacementMap,D.displacementMapTransform),D.displacementScale.value=O.displacementScale,D.displacementBias.value=O.displacementBias;if(O.emissiveMap)D.emissiveMap.value=O.emissiveMap,Z(O.emissiveMap,D.emissiveMapTransform);if(O.specularMap)D.specularMap.value=O.specularMap,Z(O.specularMap,D.specularMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest;let B=Q.get(O),M=B.envMap,C=B.envMapRotation;if(M){if(D.envMap.value=M,r9.copy(C),r9.x*=-1,r9.y*=-1,r9.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1)r9.y*=-1,r9.z*=-1;D.envMapRotation.value.setFromMatrix4(LN.makeRotationFromEuler(r9)),D.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,D.reflectivity.value=O.reflectivity,D.ior.value=O.ior,D.refractionRatio.value=O.refractionRatio}if(O.lightMap)D.lightMap.value=O.lightMap,D.lightMapIntensity.value=O.lightMapIntensity,Z(O.lightMap,D.lightMapTransform);if(O.aoMap)D.aoMap.value=O.aoMap,D.aoMapIntensity.value=O.aoMapIntensity,Z(O.aoMap,D.aoMapTransform)}function Y(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,O.map)D.map.value=O.map,Z(O.map,D.mapTransform)}function H(D,O){D.dashSize.value=O.dashSize,D.totalSize.value=O.dashSize+O.gapSize,D.scale.value=O.scale}function X(D,O,B,M){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.size.value=O.size*B,D.scale.value=M*0.5,O.map)D.map.value=O.map,Z(O.map,D.uvTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,Z(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function U(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.rotation.value=O.rotation,O.map)D.map.value=O.map,Z(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,Z(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function N(D,O){D.specular.value.copy(O.specular),D.shininess.value=Math.max(O.shininess,0.0001)}function G(D,O){if(O.gradientMap)D.gradientMap.value=O.gradientMap}function q(D,O){if(D.metalness.value=O.metalness,O.metalnessMap)D.metalnessMap.value=O.metalnessMap,Z(O.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=O.roughness,O.roughnessMap)D.roughnessMap.value=O.roughnessMap,Z(O.roughnessMap,D.roughnessMapTransform);if(O.envMap)D.envMapIntensity.value=O.envMapIntensity}function E(D,O,B){if(D.ior.value=O.ior,O.sheen>0){if(D.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),D.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)D.sheenColorMap.value=O.sheenColorMap,Z(O.sheenColorMap,D.sheenColorMapTransform);if(O.sheenRoughnessMap)D.sheenRoughnessMap.value=O.sheenRoughnessMap,Z(O.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(D.clearcoat.value=O.clearcoat,D.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)D.clearcoatMap.value=O.clearcoatMap,Z(O.clearcoatMap,D.clearcoatMapTransform);if(O.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,Z(O.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(D.clearcoatNormalMap.value=O.clearcoatNormalMap,Z(O.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===y8)D.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)D.dispersion.value=O.dispersion;if(O.iridescence>0){if(D.iridescence.value=O.iridescence,D.iridescenceIOR.value=O.iridescenceIOR,D.iridescenceThicknessMinimum.value=O.iridescenceThicknessRange[0],D.iridescenceThicknessMaximum.value=O.iridescenceThicknessRange[1],O.iridescenceMap)D.iridescenceMap.value=O.iridescenceMap,Z(O.iridescenceMap,D.iridescenceMapTransform);if(O.iridescenceThicknessMap)D.iridescenceThicknessMap.value=O.iridescenceThicknessMap,Z(O.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(O.transmission>0){if(D.transmission.value=O.transmission,D.transmissionSamplerMap.value=B.texture,D.transmissionSamplerSize.value.set(B.width,B.height),O.transmissionMap)D.transmissionMap.value=O.transmissionMap,Z(O.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=O.thickness,O.thicknessMap)D.thicknessMap.value=O.thicknessMap,Z(O.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=O.attenuationDistance,D.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(D.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)D.anisotropyMap.value=O.anisotropyMap,Z(O.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=O.specularIntensity,D.specularColor.value.copy(O.specularColor),O.specularColorMap)D.specularColorMap.value=O.specularColorMap,Z(O.specularColorMap,D.specularColorMapTransform);if(O.specularIntensityMap)D.specularIntensityMap.value=O.specularIntensityMap,Z(O.specularIntensityMap,D.specularIntensityMapTransform)}function F(D,O){if(O.matcap)D.matcap.value=O.matcap}function R(D,O){let B=Q.get(O).light;D.referencePosition.value.setFromMatrixPosition(B.matrixWorld),D.nearDistance.value=B.shadow.camera.near,D.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:W}}function BN(J,Q,Z,$){let W={},K={},Y=[],H=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function X(B,M){let C=M.program;$.uniformBlockBinding(B,C)}function U(B,M){let C=W[B.id];if(C===void 0)F(B),C=N(B),W[B.id]=C,B.addEventListener("dispose",D);let S=M.program;$.updateUBOMapping(B,S);let w=Q.render.frame;if(K[B.id]!==w)q(B),K[B.id]=w}function N(B){let M=G();B.__bindingPointIndex=M;let C=J.createBuffer(),S=B.__size,w=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,C),J.bufferData(J.UNIFORM_BUFFER,S,w),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,M,C),C}function G(){for(let B=0;B<H;B++)if(Y.indexOf(B)===-1)return Y.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function q(B){let M=W[B.id],C=B.uniforms,S=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,M);for(let w=0,P=C.length;w<P;w++){let x=Array.isArray(C[w])?C[w]:[C[w]];for(let V=0,L=x.length;V<L;V++){let T=x[V];if(E(T,w,V,S)===!0){let y=T.__offset,h=Array.isArray(T.value)?T.value:[T.value],g=0;for(let c=0;c<h.length;c++){let d=h[c],r=R(d);if(typeof d==="number"||typeof d==="boolean")T.__data[0]=d,J.bufferSubData(J.UNIFORM_BUFFER,y+g,T.__data);else if(d.isMatrix3)T.__data[0]=d.elements[0],T.__data[1]=d.elements[1],T.__data[2]=d.elements[2],T.__data[3]=0,T.__data[4]=d.elements[3],T.__data[5]=d.elements[4],T.__data[6]=d.elements[5],T.__data[7]=0,T.__data[8]=d.elements[6],T.__data[9]=d.elements[7],T.__data[10]=d.elements[8],T.__data[11]=0;else d.toArray(T.__data,g),g+=r.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,y,T.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(B,M,C,S){let w=B.value,P=M+"_"+C;if(S[P]===void 0){if(typeof w==="number"||typeof w==="boolean")S[P]=w;else S[P]=w.clone();return!0}else{let x=S[P];if(typeof w==="number"||typeof w==="boolean"){if(x!==w)return S[P]=w,!0}else if(x.equals(w)===!1)return x.copy(w),!0}return!1}function F(B){let M=B.uniforms,C=0,S=16;for(let P=0,x=M.length;P<x;P++){let V=Array.isArray(M[P])?M[P]:[M[P]];for(let L=0,T=V.length;L<T;L++){let y=V[L],h=Array.isArray(y.value)?y.value:[y.value];for(let g=0,c=h.length;g<c;g++){let d=h[g],r=R(d),p=C%S,N0=p%r.boundary,Y0=p+N0;if(C+=N0,Y0!==0&&S-Y0<r.storage)C+=S-Y0;y.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=C,C+=r.storage}}}let w=C%S;if(w>0)C+=S-w;return B.__size=C,B.__cache={},this}function R(B){let M={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")M.boundary=4,M.storage=4;else if(B.isVector2)M.boundary=8,M.storage=8;else if(B.isVector3||B.isColor)M.boundary=16,M.storage=12;else if(B.isVector4)M.boundary=16,M.storage=16;else if(B.isMatrix3)M.boundary=48,M.storage=48;else if(B.isMatrix4)M.boundary=64,M.storage=64;else if(B.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B);return M}function D(B){let M=B.target;M.removeEventListener("dispose",D);let C=Y.indexOf(M.__bindingPointIndex);Y.splice(C,1),J.deleteBuffer(W[M.id]),delete W[M.id],delete K[M.id]}function O(){for(let B in W)J.deleteBuffer(W[B]);Y=[],W={},K={}}return{bind:X,update:U,dispose:O}}class yZ{constructor(J={}){let{canvas:Q=kW(),context:Z=null,depth:$=!0,stencil:W=!1,alpha:K=!1,antialias:Y=!1,premultipliedAlpha:H=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:N=!1,reverseDepthBuffer:G=!1}=J;this.isWebGLRenderer=!0;let q;if(Z!==null){if(typeof WebGLRenderingContext!=="undefined"&&Z instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");q=Z.getContextAttributes().alpha}else q=K;let E=new Uint32Array(4),F=new Int32Array(4),R=null,D=null,O=[],B=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=B6,this.toneMapping=O9,this.toneMappingExposure=1;let M=this,C=!1,S=0,w=0,P=null,x=-1,V=null,L=new W8,T=new W8,y=null,h=new i0(0),g=0,c=Q.width,d=Q.height,r=1,p=null,N0=null,Y0=new W8(0,0,c,d),s=new W8(0,0,c,d),W0=!1,u=new YJ,Q0=!1,D0=!1;this.transmissionResolutionScale=1;let O0=new U8,$0=new U8,V0=new _,v0=new W8,T0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},n=!1;function K0(){return P===null?r:1}let I=Z;function M0(z,f){return Q.getContext(z,f)}try{let z={alpha:!0,depth:$,stencil:W,antialias:Y,premultipliedAlpha:H,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${R$}`);if(Q.addEventListener("webglcontextlost",a,!1),Q.addEventListener("webglcontextrestored",e,!1),Q.addEventListener("webglcontextcreationerror",B0,!1),I===null){if(I=M0("webgl2",z),I===null)if(M0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let H0,z0,Z0,b0,F0,_0,A,k,b,t,J0,i,j0,R0,I0,g0,q0,C0,n0,h0,A0,d0,s0,q8;function j(){if(H0=new pX(I),H0.init(),d0=new RN(I,H0),z0=new fX(I,H0,J,d0),Z0=new ON(I,H0),z0.reverseDepthBuffer&&G)Z0.buffers.depth.setReversed(!0);b0=new lX(I),F0=new ZN,_0=new FN(I,H0,Z0,F0,z0,d0,b0),A=new bX(M),k=new gX(M),b=new aH(I),s0=new jX(I,b),t=new mX(I,b,b0,s0),J0=new cX(I,t,b,b0),n0=new uX(I,z0,_0),g0=new vX(F0),i=new QN(M,A,k,H0,z0,s0,g0),j0=new zN(M,F0),R0=new WN,I0=new NN(H0),C0=new SX(M,A,k,Z0,J0,q,H),q0=new EN(M,J0,z0),q8=new BN(I,b0,z0,Z0),h0=new yX(I,H0,b0),A0=new dX(I,H0,b0),b0.programs=i.programs,M.capabilities=z0,M.extensions=H0,M.properties=F0,M.renderLists=R0,M.shadowMap=q0,M.state=Z0,M.info=b0}j();let G0=new EK(M,I);this.xr=G0,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let z=H0.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=H0.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return r},this.setPixelRatio=function(z){if(z===void 0)return;r=z,this.setSize(c,d,!1)},this.getSize=function(z){return z.set(c,d)},this.setSize=function(z,f,m=!0){if(G0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(c=z,d=f,Q.width=Math.floor(z*r),Q.height=Math.floor(f*r),m===!0)Q.style.width=z+"px",Q.style.height=f+"px";this.setViewport(0,0,z,f)},this.getDrawingBufferSize=function(z){return z.set(c*r,d*r).floor()},this.setDrawingBufferSize=function(z,f,m){c=z,d=f,r=m,Q.width=Math.floor(z*m),Q.height=Math.floor(f*m),this.setViewport(0,0,z,f)},this.getCurrentViewport=function(z){return z.copy(L)},this.getViewport=function(z){return z.copy(Y0)},this.setViewport=function(z,f,m,l){if(z.isVector4)Y0.set(z.x,z.y,z.z,z.w);else Y0.set(z,f,m,l);Z0.viewport(L.copy(Y0).multiplyScalar(r).round())},this.getScissor=function(z){return z.copy(s)},this.setScissor=function(z,f,m,l){if(z.isVector4)s.set(z.x,z.y,z.z,z.w);else s.set(z,f,m,l);Z0.scissor(T.copy(s).multiplyScalar(r).round())},this.getScissorTest=function(){return W0},this.setScissorTest=function(z){Z0.setScissorTest(W0=z)},this.setOpaqueSort=function(z){p=z},this.setTransparentSort=function(z){N0=z},this.getClearColor=function(z){return z.copy(C0.getClearColor())},this.setClearColor=function(){C0.setClearColor.apply(C0,arguments)},this.getClearAlpha=function(){return C0.getClearAlpha()},this.setClearAlpha=function(){C0.setClearAlpha.apply(C0,arguments)},this.clear=function(z=!0,f=!0,m=!0){let l=0;if(z){let v=!1;if(P!==null){let U0=P.texture.format;v=U0===VQ||U0===kQ||U0===MQ}if(v){let U0=P.texture.type,k0=U0===P9||U0===L6||U0===JJ||U0===z6||U0===FQ||U0===RQ,w0=C0.getClearColor(),P0=C0.getClearAlpha(),x0=w0.r,p0=w0.g,y0=w0.b;if(k0)E[0]=x0,E[1]=p0,E[2]=y0,E[3]=P0,I.clearBufferuiv(I.COLOR,0,E);else F[0]=x0,F[1]=p0,F[2]=y0,F[3]=P0,I.clearBufferiv(I.COLOR,0,F)}else l|=I.COLOR_BUFFER_BIT}if(f)l|=I.DEPTH_BUFFER_BIT;if(m)l|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);I.clear(l)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",a,!1),Q.removeEventListener("webglcontextrestored",e,!1),Q.removeEventListener("webglcontextcreationerror",B0,!1),C0.dispose(),R0.dispose(),I0.dispose(),F0.dispose(),A.dispose(),k.dispose(),J0.dispose(),s0.dispose(),q8.dispose(),i.dispose(),G0.dispose(),G0.removeEventListener("sessionstart",Z9),G0.removeEventListener("sessionend",pZ),S9.stop()};function a(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function e(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let z=b0.autoReset,f=q0.enabled,m=q0.autoUpdate,l=q0.needsUpdate,v=q0.type;j(),b0.autoReset=z,q0.enabled=f,q0.autoUpdate=m,q0.needsUpdate=l,q0.type=v}function B0(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function L0(z){let f=z.target;f.removeEventListener("dispose",L0),l0(f)}function l0(z){D8(z),F0.remove(z)}function D8(z){let f=F0.get(z).programs;if(f!==void 0){if(f.forEach(function(m){i.releaseProgram(m)}),z.isShaderMaterial)i.releaseShaderCache(z)}}this.renderBufferDirect=function(z,f,m,l,v,U0){if(f===null)f=T0;let k0=v.isMesh&&v.matrixWorld.determinant()<0,w0=_K(z,f,m,l,v);Z0.setMaterial(l,k0);let P0=m.index,x0=1;if(l.wireframe===!0){if(P0=t.getWireframeAttribute(m),P0===void 0)return;x0=2}let p0=m.drawRange,y0=m.attributes.position,o0=p0.start*x0,Q8=(p0.start+p0.count)*x0;if(U0!==null)o0=Math.max(o0,U0.start*x0),Q8=Math.min(Q8,(U0.start+U0.count)*x0);if(P0!==null)o0=Math.max(o0,0),Q8=Math.min(Q8,P0.count);else if(y0!==void 0&&y0!==null)o0=Math.max(o0,0),Q8=Math.min(Q8,y0.count);let F8=Q8-o0;if(F8<0||F8===1/0)return;s0.setup(v,l,w0,m,P0);let O8,t0=h0;if(P0!==null)O8=b.get(P0),t0=A0,t0.setIndex(O8);if(v.isMesh)if(l.wireframe===!0)Z0.setLineWidth(l.wireframeLinewidth*K0()),t0.setMode(I.LINES);else t0.setMode(I.TRIANGLES);else if(v.isLine){let f0=l.linewidth;if(f0===void 0)f0=1;if(Z0.setLineWidth(f0*K0()),v.isLineSegments)t0.setMode(I.LINES);else if(v.isLineLoop)t0.setMode(I.LINE_LOOP);else t0.setMode(I.LINE_STRIP)}else if(v.isPoints)t0.setMode(I.POINTS);else if(v.isSprite)t0.setMode(I.TRIANGLES);if(v.isBatchedMesh)if(v._multiDrawInstances!==null)t0.renderMultiDrawInstances(v._multiDrawStarts,v._multiDrawCounts,v._multiDrawCount,v._multiDrawInstances);else if(!H0.get("WEBGL_multi_draw")){let{_multiDrawStarts:f0,_multiDrawCounts:I8,_multiDrawCount:Z8}=v,n8=P0?b.get(P0).bytesPerElement:1,J6=F0.get(l).currentProgram.getUniforms();for(let x8=0;x8<Z8;x8++)J6.setValue(I,"_gl_DrawID",x8),t0.render(f0[x8]/n8,I8[x8])}else t0.renderMultiDraw(v._multiDrawStarts,v._multiDrawCounts,v._multiDrawCount);else if(v.isInstancedMesh)t0.renderInstances(o0,F8,v.count);else if(m.isInstancedBufferGeometry){let f0=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,I8=Math.min(m.instanceCount,f0);t0.renderInstances(o0,F8,I8)}else t0.render(o0,F8)};function B8(z,f,m){if(z.transparent===!0&&z.side===b8&&z.forceSinglePass===!1)z.side=y8,z.needsUpdate=!0,VJ(z,f,m),z.side=F6,z.needsUpdate=!0,VJ(z,f,m),z.side=b8;else VJ(z,f,m)}this.compile=function(z,f,m=null){if(m===null)m=z;if(D=I0.get(m),D.init(f),B.push(D),m.traverseVisible(function(v){if(v.isLight&&v.layers.test(f.layers)){if(D.pushLight(v),v.castShadow)D.pushShadow(v)}}),z!==m)z.traverseVisible(function(v){if(v.isLight&&v.layers.test(f.layers)){if(D.pushLight(v),v.castShadow)D.pushShadow(v)}});D.setupLights();let l=new Set;return z.traverse(function(v){if(!(v.isMesh||v.isPoints||v.isLine||v.isSprite))return;let U0=v.material;if(U0)if(Array.isArray(U0))for(let k0=0;k0<U0.length;k0++){let w0=U0[k0];B8(w0,m,v),l.add(w0)}else B8(U0,m,v),l.add(U0)}),B.pop(),D=null,l},this.compileAsync=function(z,f,m=null){let l=this.compile(z,f,m);return new Promise((v)=>{function U0(){if(l.forEach(function(k0){if(F0.get(k0).currentProgram.isReady())l.delete(k0)}),l.size===0){v(z);return}setTimeout(U0,10)}if(H0.get("KHR_parallel_shader_compile")!==null)U0();else setTimeout(U0,10)})};let J8=null;function Y9(z){if(J8)J8(z)}function Z9(){S9.stop()}function pZ(){S9.start()}let S9=new ZK;if(S9.setAnimationLoop(Y9),typeof self!=="undefined")S9.setContext(self);this.setAnimationLoop=function(z){J8=z,G0.setAnimationLoop(z),z===null?S9.stop():S9.start()},G0.addEventListener("sessionstart",Z9),G0.addEventListener("sessionend",pZ),this.render=function(z,f){if(f!==void 0&&f.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(f.parent===null&&f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(G0.enabled===!0&&G0.isPresenting===!0){if(G0.cameraAutoUpdate===!0)G0.updateCamera(f);f=G0.getCamera()}if(z.isScene===!0)z.onBeforeRender(M,z,f,P);if(D=I0.get(z,B.length),D.init(f),B.push(D),$0.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),u.setFromProjectionMatrix($0),D0=this.localClippingEnabled,Q0=g0.init(this.clippingPlanes,D0),R=R0.get(z,O.length),R.init(),O.push(R),G0.enabled===!0&&G0.isPresenting===!0){let U0=M.xr.getDepthSensingMesh();if(U0!==null)v7(U0,f,-1/0,M.sortObjects)}if(v7(z,f,0,M.sortObjects),R.finish(),M.sortObjects===!0)R.sort(p,N0);if(n=G0.enabled===!1||G0.isPresenting===!1||G0.hasDepthSensing()===!1,n)C0.addToRenderList(R,z);if(this.info.render.frame++,Q0===!0)g0.beginShadows();let m=D.state.shadowsArray;if(q0.render(m,z,f),Q0===!0)g0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:l,transmissive:v}=R;if(D.setupLights(),f.isArrayCamera){let U0=f.cameras;if(v.length>0)for(let k0=0,w0=U0.length;k0<w0;k0++){let P0=U0[k0];dZ(l,v,z,P0)}if(n)C0.render(z);for(let k0=0,w0=U0.length;k0<w0;k0++){let P0=U0[k0];mZ(R,z,P0,P0.viewport)}}else{if(v.length>0)dZ(l,v,z,f);if(n)C0.render(z);mZ(R,z,f)}if(P!==null&&w===0)_0.updateMultisampleRenderTarget(P),_0.updateRenderTargetMipmap(P);if(z.isScene===!0)z.onAfterRender(M,z,f);if(s0.resetDefaultState(),x=-1,V=null,B.pop(),B.length>0){if(D=B[B.length-1],Q0===!0)g0.setGlobalState(M.clippingPlanes,D.state.camera)}else D=null;if(O.pop(),O.length>0)R=O[O.length-1];else R=null};function v7(z,f,m,l){if(z.visible===!1)return;if(z.layers.test(f.layers)){if(z.isGroup)m=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(f)}else if(z.isLight){if(D.pushLight(z),z.castShadow)D.pushShadow(z)}else if(z.isSprite){if(!z.frustumCulled||u.intersectsSprite(z)){if(l)v0.setFromMatrixPosition(z.matrixWorld).applyMatrix4($0);let k0=J0.update(z),w0=z.material;if(w0.visible)R.push(z,k0,w0,m,v0.z,null)}}else if(z.isMesh||z.isLine||z.isPoints){if(!z.frustumCulled||u.intersectsObject(z)){let k0=J0.update(z),w0=z.material;if(l){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();v0.copy(z.boundingSphere.center)}else{if(k0.boundingSphere===null)k0.computeBoundingSphere();v0.copy(k0.boundingSphere.center)}v0.applyMatrix4(z.matrixWorld).applyMatrix4($0)}if(Array.isArray(w0)){let P0=k0.groups;for(let x0=0,p0=P0.length;x0<p0;x0++){let y0=P0[x0],o0=w0[y0.materialIndex];if(o0&&o0.visible)R.push(z,k0,o0,m,v0.z,y0)}}else if(w0.visible)R.push(z,k0,w0,m,v0.z,null)}}}let U0=z.children;for(let k0=0,w0=U0.length;k0<w0;k0++)v7(U0[k0],f,m,l)}function mZ(z,f,m,l){let{opaque:v,transmissive:U0,transparent:k0}=z;if(D.setupLightsView(m),Q0===!0)g0.setGlobalState(M.clippingPlanes,m);if(l)Z0.viewport(L.copy(l));if(v.length>0)kJ(v,f,m);if(U0.length>0)kJ(U0,f,m);if(k0.length>0)kJ(k0,f,m);Z0.buffers.depth.setTest(!0),Z0.buffers.depth.setMask(!0),Z0.buffers.color.setMask(!0),Z0.setPolygonOffset(!1)}function dZ(z,f,m,l){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[l.id]===void 0)D.state.transmissionRenderTarget[l.id]=new R9(1,1,{generateMipmaps:!0,type:H0.has("EXT_color_buffer_half_float")||H0.has("EXT_color_buffer_float")?QJ:P9,minFilter:V6,samples:4,stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:a0.workingColorSpace});let U0=D.state.transmissionRenderTarget[l.id],k0=l.viewport||L;U0.setSize(k0.z*M.transmissionResolutionScale,k0.w*M.transmissionResolutionScale);let w0=M.getRenderTarget();if(M.setRenderTarget(U0),M.getClearColor(h),g=M.getClearAlpha(),g<1)M.setClearColor(16777215,0.5);if(M.clear(),n)C0.render(m);let P0=M.toneMapping;M.toneMapping=O9;let x0=l.viewport;if(l.viewport!==void 0)l.viewport=void 0;if(D.setupLightsView(l),Q0===!0)g0.setGlobalState(M.clippingPlanes,l);if(kJ(z,m,l),_0.updateMultisampleRenderTarget(U0),_0.updateRenderTargetMipmap(U0),H0.has("WEBGL_multisampled_render_to_texture")===!1){let p0=!1;for(let y0=0,o0=f.length;y0<o0;y0++){let Q8=f[y0],F8=Q8.object,O8=Q8.geometry,t0=Q8.material,f0=Q8.group;if(t0.side===b8&&F8.layers.test(l.layers)){let I8=t0.side;t0.side=y8,t0.needsUpdate=!0,lZ(F8,m,l,O8,t0,f0),t0.side=I8,t0.needsUpdate=!0,p0=!0}}if(p0===!0)_0.updateMultisampleRenderTarget(U0),_0.updateRenderTargetMipmap(U0)}if(M.setRenderTarget(w0),M.setClearColor(h,g),x0!==void 0)l.viewport=x0;M.toneMapping=P0}function kJ(z,f,m){let l=f.isScene===!0?f.overrideMaterial:null;for(let v=0,U0=z.length;v<U0;v++){let k0=z[v],w0=k0.object,P0=k0.geometry,x0=l===null?k0.material:l,p0=k0.group;if(w0.layers.test(m.layers))lZ(w0,f,m,P0,x0,p0)}}function lZ(z,f,m,l,v,U0){if(z.onBeforeRender(M,f,m,l,v,U0),z.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),v.onBeforeRender(M,f,m,l,z,U0),v.transparent===!0&&v.side===b8&&v.forceSinglePass===!1)v.side=y8,v.needsUpdate=!0,M.renderBufferDirect(m,f,l,v,z,U0),v.side=F6,v.needsUpdate=!0,M.renderBufferDirect(m,f,l,v,z,U0),v.side=b8;else M.renderBufferDirect(m,f,l,v,z,U0);z.onAfterRender(M,f,m,l,v,U0)}function VJ(z,f,m){if(f.isScene!==!0)f=T0;let l=F0.get(z),v=D.state.lights,U0=D.state.shadowsArray,k0=v.state.version,w0=i.getParameters(z,v.state,U0,f,m),P0=i.getProgramCacheKey(w0),x0=l.programs;if(l.environment=z.isMeshStandardMaterial?f.environment:null,l.fog=f.fog,l.envMap=(z.isMeshStandardMaterial?k:A).get(z.envMap||l.environment),l.envMapRotation=l.environment!==null&&z.envMap===null?f.environmentRotation:z.envMapRotation,x0===void 0)z.addEventListener("dispose",L0),x0=new Map,l.programs=x0;let p0=x0.get(P0);if(p0!==void 0){if(l.currentProgram===p0&&l.lightsStateVersion===k0)return cZ(z,w0),p0}else w0.uniforms=i.getUniforms(z),z.onBeforeCompile(w0,M),p0=i.acquireProgram(w0,P0),x0.set(P0,p0),l.uniforms=w0.uniforms;let y0=l.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)y0.clippingPlanes=g0.uniform;if(cZ(z,w0),l.needsLights=PK(z),l.lightsStateVersion=k0,l.needsLights)y0.ambientLightColor.value=v.state.ambient,y0.lightProbe.value=v.state.probe,y0.directionalLights.value=v.state.directional,y0.directionalLightShadows.value=v.state.directionalShadow,y0.spotLights.value=v.state.spot,y0.spotLightShadows.value=v.state.spotShadow,y0.rectAreaLights.value=v.state.rectArea,y0.ltc_1.value=v.state.rectAreaLTC1,y0.ltc_2.value=v.state.rectAreaLTC2,y0.pointLights.value=v.state.point,y0.pointLightShadows.value=v.state.pointShadow,y0.hemisphereLights.value=v.state.hemi,y0.directionalShadowMap.value=v.state.directionalShadowMap,y0.directionalShadowMatrix.value=v.state.directionalShadowMatrix,y0.spotShadowMap.value=v.state.spotShadowMap,y0.spotLightMatrix.value=v.state.spotLightMatrix,y0.spotLightMap.value=v.state.spotLightMap,y0.pointShadowMap.value=v.state.pointShadowMap,y0.pointShadowMatrix.value=v.state.pointShadowMatrix;return l.currentProgram=p0,l.uniformsList=null,p0}function uZ(z){if(z.uniformsList===null){let f=z.currentProgram.getUniforms();z.uniformsList=DJ.seqWithValue(f.seq,z.uniforms)}return z.uniformsList}function cZ(z,f){let m=F0.get(z);m.outputColorSpace=f.outputColorSpace,m.batching=f.batching,m.batchingColor=f.batchingColor,m.instancing=f.instancing,m.instancingColor=f.instancingColor,m.instancingMorph=f.instancingMorph,m.skinning=f.skinning,m.morphTargets=f.morphTargets,m.morphNormals=f.morphNormals,m.morphColors=f.morphColors,m.morphTargetsCount=f.morphTargetsCount,m.numClippingPlanes=f.numClippingPlanes,m.numIntersection=f.numClipIntersection,m.vertexAlphas=f.vertexAlphas,m.vertexTangents=f.vertexTangents,m.toneMapping=f.toneMapping}function _K(z,f,m,l,v){if(f.isScene!==!0)f=T0;_0.resetTextureUnits();let U0=f.fog,k0=l.isMeshStandardMaterial?f.environment:null,w0=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$J,P0=(l.isMeshStandardMaterial?k:A).get(l.envMap||k0),x0=l.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,p0=!!m.attributes.tangent&&(!!l.normalMap||l.anisotropy>0),y0=!!m.morphAttributes.position,o0=!!m.morphAttributes.normal,Q8=!!m.morphAttributes.color,F8=O9;if(l.toneMapped){if(P===null||P.isXRRenderTarget===!0)F8=M.toneMapping}let O8=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,t0=O8!==void 0?O8.length:0,f0=F0.get(l),I8=D.state.lights;if(Q0===!0){if(D0===!0||z!==V){let S8=z===V&&l.id===x;g0.setState(l,z,S8)}}let Z8=!1;if(l.version===f0.__version){if(f0.needsLights&&f0.lightsStateVersion!==I8.state.version)Z8=!0;else if(f0.outputColorSpace!==w0)Z8=!0;else if(v.isBatchedMesh&&f0.batching===!1)Z8=!0;else if(!v.isBatchedMesh&&f0.batching===!0)Z8=!0;else if(v.isBatchedMesh&&f0.batchingColor===!0&&v.colorTexture===null)Z8=!0;else if(v.isBatchedMesh&&f0.batchingColor===!1&&v.colorTexture!==null)Z8=!0;else if(v.isInstancedMesh&&f0.instancing===!1)Z8=!0;else if(!v.isInstancedMesh&&f0.instancing===!0)Z8=!0;else if(v.isSkinnedMesh&&f0.skinning===!1)Z8=!0;else if(!v.isSkinnedMesh&&f0.skinning===!0)Z8=!0;else if(v.isInstancedMesh&&f0.instancingColor===!0&&v.instanceColor===null)Z8=!0;else if(v.isInstancedMesh&&f0.instancingColor===!1&&v.instanceColor!==null)Z8=!0;else if(v.isInstancedMesh&&f0.instancingMorph===!0&&v.morphTexture===null)Z8=!0;else if(v.isInstancedMesh&&f0.instancingMorph===!1&&v.morphTexture!==null)Z8=!0;else if(f0.envMap!==P0)Z8=!0;else if(l.fog===!0&&f0.fog!==U0)Z8=!0;else if(f0.numClippingPlanes!==void 0&&(f0.numClippingPlanes!==g0.numPlanes||f0.numIntersection!==g0.numIntersection))Z8=!0;else if(f0.vertexAlphas!==x0)Z8=!0;else if(f0.vertexTangents!==p0)Z8=!0;else if(f0.morphTargets!==y0)Z8=!0;else if(f0.morphNormals!==o0)Z8=!0;else if(f0.morphColors!==Q8)Z8=!0;else if(f0.toneMapping!==F8)Z8=!0;else if(f0.morphTargetsCount!==t0)Z8=!0}else Z8=!0,f0.__version=l.version;let n8=f0.currentProgram;if(Z8===!0)n8=VJ(l,f,v);let J6=!1,x8=!1,v6=!1,G8=n8.getUniforms(),m8=f0.uniforms;if(Z0.useProgram(n8.program))J6=!0,x8=!0,v6=!0;if(l.id!==x)x=l.id,x8=!0;if(J6||V!==z){if(Z0.buffers.depth.getReversed())O0.copy(z.projectionMatrix),LW(O0),zW(O0),G8.setValue(I,"projectionMatrix",O0);else G8.setValue(I,"projectionMatrix",z.projectionMatrix);G8.setValue(I,"viewMatrix",z.matrixWorldInverse);let v8=G8.map.cameraPosition;if(v8!==void 0)v8.setValue(I,V0.setFromMatrixPosition(z.matrixWorld));if(z0.logarithmicDepthBuffer)G8.setValue(I,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(l.isMeshPhongMaterial||l.isMeshToonMaterial||l.isMeshLambertMaterial||l.isMeshBasicMaterial||l.isMeshStandardMaterial||l.isShaderMaterial)G8.setValue(I,"isOrthographic",z.isOrthographicCamera===!0);if(V!==z)V=z,x8=!0,v6=!0}if(v.isSkinnedMesh){G8.setOptional(I,v,"bindMatrix"),G8.setOptional(I,v,"bindMatrixInverse");let S8=v.skeleton;if(S8){if(S8.boneTexture===null)S8.computeBoneTexture();G8.setValue(I,"boneTexture",S8.boneTexture,_0)}}if(v.isBatchedMesh){if(G8.setOptional(I,v,"batchingTexture"),G8.setValue(I,"batchingTexture",v._matricesTexture,_0),G8.setOptional(I,v,"batchingIdTexture"),G8.setValue(I,"batchingIdTexture",v._indirectTexture,_0),G8.setOptional(I,v,"batchingColorTexture"),v._colorsTexture!==null)G8.setValue(I,"batchingColorTexture",v._colorsTexture,_0)}let d8=m.morphAttributes;if(d8.position!==void 0||d8.normal!==void 0||d8.color!==void 0)n0.update(v,m,n8);if(x8||f0.receiveShadow!==v.receiveShadow)f0.receiveShadow=v.receiveShadow,G8.setValue(I,"receiveShadow",v.receiveShadow);if(l.isMeshGouraudMaterial&&l.envMap!==null)m8.envMap.value=P0,m8.flipEnvMap.value=P0.isCubeTexture&&P0.isRenderTargetTexture===!1?-1:1;if(l.isMeshStandardMaterial&&l.envMap===null&&f.environment!==null)m8.envMapIntensity.value=f.environmentIntensity;if(x8){if(G8.setValue(I,"toneMappingExposure",M.toneMappingExposure),f0.needsLights)AK(m8,v6);if(U0&&l.fog===!0)j0.refreshFogUniforms(m8,U0);j0.refreshMaterialUniforms(m8,l,r,d,D.state.transmissionRenderTarget[z.id]),DJ.upload(I,uZ(f0),m8,_0)}if(l.isShaderMaterial&&l.uniformsNeedUpdate===!0)DJ.upload(I,uZ(f0),m8,_0),l.uniformsNeedUpdate=!1;if(l.isSpriteMaterial)G8.setValue(I,"center",v.center);if(G8.setValue(I,"modelViewMatrix",v.modelViewMatrix),G8.setValue(I,"normalMatrix",v.normalMatrix),G8.setValue(I,"modelMatrix",v.matrixWorld),l.isShaderMaterial||l.isRawShaderMaterial){let S8=l.uniformsGroups;for(let v8=0,b7=S8.length;v8<b7;v8++){let j9=S8[v8];q8.update(j9,n8),q8.bind(j9,n8)}}return n8}function AK(z,f){z.ambientLightColor.needsUpdate=f,z.lightProbe.needsUpdate=f,z.directionalLights.needsUpdate=f,z.directionalLightShadows.needsUpdate=f,z.pointLights.needsUpdate=f,z.pointLightShadows.needsUpdate=f,z.spotLights.needsUpdate=f,z.spotLightShadows.needsUpdate=f,z.rectAreaLights.needsUpdate=f,z.hemisphereLights.needsUpdate=f}function PK(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(z,f,m){F0.get(z.texture).__webglTexture=f,F0.get(z.depthTexture).__webglTexture=m;let l=F0.get(z);if(l.__hasExternalTextures=!0,l.__autoAllocateDepthBuffer=m===void 0,!l.__autoAllocateDepthBuffer){if(H0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),l.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(z,f){let m=F0.get(z);m.__webglFramebuffer=f,m.__useDefaultFramebuffer=f===void 0};let TK=I.createFramebuffer();this.setRenderTarget=function(z,f=0,m=0){P=z,S=f,w=m;let l=!0,v=null,U0=!1,k0=!1;if(z){let P0=F0.get(z);if(P0.__useDefaultFramebuffer!==void 0)Z0.bindFramebuffer(I.FRAMEBUFFER,null),l=!1;else if(P0.__webglFramebuffer===void 0)_0.setupRenderTarget(z);else if(P0.__hasExternalTextures)_0.rebindTextures(z,F0.get(z.texture).__webglTexture,F0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let y0=z.depthTexture;if(P0.__boundDepthTexture!==y0){if(y0!==null&&F0.has(y0)&&(z.width!==y0.image.width||z.height!==y0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_0.setupDepthRenderbuffer(z)}}let x0=z.texture;if(x0.isData3DTexture||x0.isDataArrayTexture||x0.isCompressedArrayTexture)k0=!0;let p0=F0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(p0[f]))v=p0[f][m];else v=p0[f];U0=!0}else if(z.samples>0&&_0.useMultisampledRTT(z)===!1)v=F0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(p0))v=p0[m];else v=p0;L.copy(z.viewport),T.copy(z.scissor),y=z.scissorTest}else L.copy(Y0).multiplyScalar(r).floor(),T.copy(s).multiplyScalar(r).floor(),y=W0;if(m!==0)v=TK;if(Z0.bindFramebuffer(I.FRAMEBUFFER,v)&&l)Z0.drawBuffers(z,v);if(Z0.viewport(L),Z0.scissor(T),Z0.setScissorTest(y),U0){let P0=F0.get(z.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+f,P0.__webglTexture,m)}else if(k0){let P0=F0.get(z.texture),x0=f;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,P0.__webglTexture,m,x0)}else if(z!==null&&m!==0){let P0=F0.get(z.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,P0.__webglTexture,m)}x=-1},this.readRenderTargetPixels=function(z,f,m,l,v,U0,k0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let w0=F0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&k0!==void 0)w0=w0[k0];if(w0){Z0.bindFramebuffer(I.FRAMEBUFFER,w0);try{let P0=z.texture,x0=P0.format,p0=P0.type;if(!z0.textureFormatReadable(x0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z0.textureTypeReadable(p0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(f>=0&&f<=z.width-l&&(m>=0&&m<=z.height-v))I.readPixels(f,m,l,v,d0.convert(x0),d0.convert(p0),U0)}finally{let P0=P!==null?F0.get(P).__webglFramebuffer:null;Z0.bindFramebuffer(I.FRAMEBUFFER,P0)}}},this.readRenderTargetPixelsAsync=async function(z,f,m,l,v,U0,k0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let w0=F0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&k0!==void 0)w0=w0[k0];if(w0){let P0=z.texture,x0=P0.format,p0=P0.type;if(!z0.textureFormatReadable(x0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z0.textureTypeReadable(p0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(f>=0&&f<=z.width-l&&(m>=0&&m<=z.height-v)){Z0.bindFramebuffer(I.FRAMEBUFFER,w0);let y0=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,y0),I.bufferData(I.PIXEL_PACK_BUFFER,U0.byteLength,I.STREAM_READ),I.readPixels(f,m,l,v,d0.convert(x0),d0.convert(p0),0);let o0=P!==null?F0.get(P).__webglFramebuffer:null;Z0.bindFramebuffer(I.FRAMEBUFFER,o0);let Q8=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await VW(I,Q8,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,y0),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,U0),I.deleteBuffer(y0),I.deleteSync(Q8),U0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,f=null,m=0){if(z.isTexture!==!0)l9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),f=arguments[0]||null,z=arguments[1];let l=Math.pow(2,-m),v=Math.floor(z.image.width*l),U0=Math.floor(z.image.height*l),k0=f!==null?f.x:0,w0=f!==null?f.y:0;_0.setTexture2D(z,0),I.copyTexSubImage2D(I.TEXTURE_2D,m,0,0,k0,w0,v,U0),Z0.unbindTexture()};let SK=I.createFramebuffer(),jK=I.createFramebuffer();if(this.copyTextureToTexture=function(z,f,m=null,l=null,v=0,U0=null){if(z.isTexture!==!0)l9("WebGLRenderer: copyTextureToTexture function signature has changed."),l=arguments[0]||null,z=arguments[1],f=arguments[2],U0=arguments[3]||0,m=null;if(U0===null)if(v!==0)l9("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),U0=v,v=0;else U0=0;let k0,w0,P0,x0,p0,y0,o0,Q8,F8,O8=z.isCompressedTexture?z.mipmaps[U0]:z.image;if(m!==null)k0=m.max.x-m.min.x,w0=m.max.y-m.min.y,P0=m.isBox3?m.max.z-m.min.z:1,x0=m.min.x,p0=m.min.y,y0=m.isBox3?m.min.z:0;else{let d8=Math.pow(2,-v);if(k0=Math.floor(O8.width*d8),w0=Math.floor(O8.height*d8),z.isDataArrayTexture)P0=O8.depth;else if(z.isData3DTexture)P0=Math.floor(O8.depth*d8);else P0=1;x0=0,p0=0,y0=0}if(l!==null)o0=l.x,Q8=l.y,F8=l.z;else o0=0,Q8=0,F8=0;let t0=d0.convert(f.format),f0=d0.convert(f.type),I8;if(f.isData3DTexture)_0.setTexture3D(f,0),I8=I.TEXTURE_3D;else if(f.isDataArrayTexture||f.isCompressedArrayTexture)_0.setTexture2DArray(f,0),I8=I.TEXTURE_2D_ARRAY;else _0.setTexture2D(f,0),I8=I.TEXTURE_2D;I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,f.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,f.unpackAlignment);let Z8=I.getParameter(I.UNPACK_ROW_LENGTH),n8=I.getParameter(I.UNPACK_IMAGE_HEIGHT),J6=I.getParameter(I.UNPACK_SKIP_PIXELS),x8=I.getParameter(I.UNPACK_SKIP_ROWS),v6=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,O8.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,O8.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,x0),I.pixelStorei(I.UNPACK_SKIP_ROWS,p0),I.pixelStorei(I.UNPACK_SKIP_IMAGES,y0);let G8=z.isDataArrayTexture||z.isData3DTexture,m8=f.isDataArrayTexture||f.isData3DTexture;if(z.isDepthTexture){let d8=F0.get(z),S8=F0.get(f),v8=F0.get(d8.__renderTarget),b7=F0.get(S8.__renderTarget);Z0.bindFramebuffer(I.READ_FRAMEBUFFER,v8.__webglFramebuffer),Z0.bindFramebuffer(I.DRAW_FRAMEBUFFER,b7.__webglFramebuffer);for(let j9=0;j9<P0;j9++){if(G8)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,F0.get(z).__webglTexture,v,y0+j9),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,F0.get(f).__webglTexture,U0,F8+j9);I.blitFramebuffer(x0,p0,k0,w0,o0,Q8,k0,w0,I.DEPTH_BUFFER_BIT,I.NEAREST)}Z0.bindFramebuffer(I.READ_FRAMEBUFFER,null),Z0.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(v!==0||z.isRenderTargetTexture||F0.has(z)){let d8=F0.get(z),S8=F0.get(f);Z0.bindFramebuffer(I.READ_FRAMEBUFFER,SK),Z0.bindFramebuffer(I.DRAW_FRAMEBUFFER,jK);for(let v8=0;v8<P0;v8++){if(G8)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,d8.__webglTexture,v,y0+v8);else I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,d8.__webglTexture,v);if(m8)I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,S8.__webglTexture,U0,F8+v8);else I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,S8.__webglTexture,U0);if(v!==0)I.blitFramebuffer(x0,p0,k0,w0,o0,Q8,k0,w0,I.COLOR_BUFFER_BIT,I.NEAREST);else if(m8)I.copyTexSubImage3D(I8,U0,o0,Q8,F8+v8,x0,p0,k0,w0);else I.copyTexSubImage2D(I8,U0,o0,Q8,x0,p0,k0,w0)}Z0.bindFramebuffer(I.READ_FRAMEBUFFER,null),Z0.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(m8)if(z.isDataTexture||z.isData3DTexture)I.texSubImage3D(I8,U0,o0,Q8,F8,k0,w0,P0,t0,f0,O8.data);else if(f.isCompressedArrayTexture)I.compressedTexSubImage3D(I8,U0,o0,Q8,F8,k0,w0,P0,t0,O8.data);else I.texSubImage3D(I8,U0,o0,Q8,F8,k0,w0,P0,t0,f0,O8);else if(z.isDataTexture)I.texSubImage2D(I.TEXTURE_2D,U0,o0,Q8,k0,w0,t0,f0,O8.data);else if(z.isCompressedTexture)I.compressedTexSubImage2D(I.TEXTURE_2D,U0,o0,Q8,O8.width,O8.height,t0,O8.data);else I.texSubImage2D(I.TEXTURE_2D,U0,o0,Q8,k0,w0,t0,f0,O8);if(I.pixelStorei(I.UNPACK_ROW_LENGTH,Z8),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,n8),I.pixelStorei(I.UNPACK_SKIP_PIXELS,J6),I.pixelStorei(I.UNPACK_SKIP_ROWS,x8),I.pixelStorei(I.UNPACK_SKIP_IMAGES,v6),U0===0&&f.generateMipmaps)I.generateMipmap(I8);Z0.unbindTexture()},this.copyTextureToTexture3D=function(z,f,m=null,l=null,v=0){if(z.isTexture!==!0)l9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),m=arguments[0]||null,l=arguments[1]||null,z=arguments[2],f=arguments[3],v=arguments[4]||0;return l9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,f,m,l,v)},this.initRenderTarget=function(z){if(F0.get(z).__webglFramebuffer===void 0)_0.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)_0.setTextureCube(z,0);else if(z.isData3DTexture)_0.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)_0.setTexture2DArray(z,0);else _0.setTexture2D(z,0);Z0.unbindTexture()},this.resetState=function(){S=0,w=0,P=null,Z0.reset(),s0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return MW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=a0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=a0._getUnpackColorSpace()}}var DK={type:"change"},bZ={type:"start"},FK={type:"end"},f7=new KJ,OK=new r8,IN=Math.cos(70*rQ.DEG2RAD),L8=new _,h8=2*Math.PI,H8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vZ=0.000001;class hZ extends A7{constructor(J,Q=null){super(J,Q);if(this.state=H8.NONE,this.enabled=!0,this.target=new _,this.cursor=new _,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:w9.ROTATE,MIDDLE:w9.DOLLY,RIGHT:w9.PAN},this.touches={ONE:_9.ROTATE,TWO:_9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new _,this._lastQuaternion=new e8,this._lastTargetPosition=new _,this._quat=new e8().setFromUnitVectors(J.up,new _(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qJ,this._sphericalDelta=new qJ,this._scale=1,this._panOffset=new _,this._rotateStart=new X0,this._rotateEnd=new X0,this._rotateDelta=new X0,this._panStart=new X0,this._panEnd=new X0,this._panDelta=new X0,this._dollyStart=new X0,this._dollyEnd=new X0,this._dollyDelta=new X0,this._dollyDirection=new _,this._mouse=new X0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wN.bind(this),this._onPointerDown=CN.bind(this),this._onPointerUp=_N.bind(this),this._onContextMenu=fN.bind(this),this._onMouseWheel=TN.bind(this),this._onKeyDown=SN.bind(this),this._onTouchStart=jN.bind(this),this._onTouchMove=yN.bind(this),this._onMouseDown=AN.bind(this),this._onMouseMove=PN.bind(this),this._interceptControlDown=vN.bind(this),this._interceptControlUp=bN.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(DK),this.update(),this.state=H8.NONE}update(J=null){let Q=this.object.position;if(L8.copy(Q).sub(this.target),L8.applyQuaternion(this._quat),this._spherical.setFromVector3(L8),this.autoRotate&&this.state===H8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Z=this.minAzimuthAngle,$=this.maxAzimuthAngle;if(isFinite(Z)&&isFinite($)){if(Z<-Math.PI)Z+=h8;else if(Z>Math.PI)Z-=h8;if($<-Math.PI)$+=h8;else if($>Math.PI)$-=h8;if(Z<=$)this._spherical.theta=Math.max(Z,Math.min($,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Z+$)/2?Math.max(Z,this._spherical.theta):Math.min($,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let W=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let K=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),W=K!=this._spherical.radius}if(L8.setFromSpherical(this._spherical),L8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(L8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let K=null;if(this.object.isPerspectiveCamera){let Y=L8.length();K=this._clampDistance(Y*this._scale);let H=Y-K;this.object.position.addScaledVector(this._dollyDirection,H),this.object.updateMatrixWorld(),W=!!H}else if(this.object.isOrthographicCamera){let Y=new _(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let H=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),W=H!==this.object.zoom;let X=new _(this._mouse.x,this._mouse.y,0);X.unproject(this.object),this.object.position.sub(X).add(Y),this.object.updateMatrixWorld(),K=L8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(K!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(K).add(this.object.position);else if(f7.origin.copy(this.object.position),f7.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(f7.direction))<IN)this.object.lookAt(this.target);else OK.setFromNormalAndCoplanarPoint(this.object.up,this.target),f7.intersectPlane(OK,this.target)}else if(this.object.isOrthographicCamera){let K=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),K!==this.object.zoom)this.object.updateProjectionMatrix(),W=!0}if(this._scale=1,this._performCursorZoom=!1,W||this._lastPosition.distanceToSquared(this.object.position)>vZ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vZ||this._lastTargetPosition.distanceToSquared(this.target)>vZ)return this.dispatchEvent(DK),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return h8/60*this.autoRotateSpeed*J;else return h8/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){L8.setFromMatrixColumn(Q,0),L8.multiplyScalar(-J),this._panOffset.add(L8)}_panUp(J,Q){if(this.screenSpacePanning===!0)L8.setFromMatrixColumn(Q,1);else L8.setFromMatrixColumn(Q,0),L8.crossVectors(this.object.up,L8);L8.multiplyScalar(J),this._panOffset.add(L8)}_pan(J,Q){let Z=this.domElement;if(this.object.isPerspectiveCamera){let $=this.object.position;L8.copy($).sub(this.target);let W=L8.length();W*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*W/Z.clientHeight,this.object.matrix),this._panUp(2*Q*W/Z.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/Z.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/Z.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Z=this.domElement.getBoundingClientRect(),$=J-Z.left,W=Q-Z.top,K=Z.width,Y=Z.height;this._mouse.x=$/K*2-1,this._mouse.y=-(W/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(h8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(h8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(h8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-h8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(h8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-h8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+Q.x),$=0.5*(J.pageY+Q.y);this._rotateStart.set(Z,$)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+Q.x),$=0.5*(J.pageY+Q.y);this._panStart.set(Z,$)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),Z=J.pageX-Q.x,$=J.pageY-Q.y,W=Math.sqrt(Z*Z+$*$);this._dollyStart.set(0,W)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let Z=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Z.x),W=0.5*(J.pageY+Z.y);this._rotateEnd.set($,W)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(h8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(h8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+Q.x),$=0.5*(J.pageY+Q.y);this._panEnd.set(Z,$)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),Z=J.pageX-Q.x,$=J.pageY-Q.y,W=Math.sqrt(Z*Z+$*$);this._dollyEnd.set(0,W),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let K=(J.pageX+Q.x)*0.5,Y=(J.pageY+Q.y)*0.5;this._updateZoomParameters(K,Y)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new X0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,Z={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:Z.deltaY*=16;break;case 2:Z.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)Z.deltaY*=10;return Z}}function CN(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function wN(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function _N(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(FK),this.state=H8.NONE;break;case 1:let Q=this._pointers[0],Z=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:Z.x,pageY:Z.y});break}}function AN(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case w9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=H8.DOLLY;break;case w9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=H8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=H8.ROTATE}break;case w9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=H8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=H8.PAN}break;default:this.state=H8.NONE}if(this.state!==H8.NONE)this.dispatchEvent(bZ)}function PN(J){switch(this.state){case H8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case H8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case H8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function TN(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==H8.NONE)return;J.preventDefault(),this.dispatchEvent(bZ),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(FK)}function SN(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function jN(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case _9.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=H8.TOUCH_ROTATE;break;case _9.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=H8.TOUCH_PAN;break;default:this.state=H8.NONE}break;case 2:switch(this.touches.TWO){case _9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=H8.TOUCH_DOLLY_PAN;break;case _9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=H8.TOUCH_DOLLY_ROTATE;break;default:this.state=H8.NONE}break;default:this.state=H8.NONE}if(this.state!==H8.NONE)this.dispatchEvent(bZ)}function yN(J){switch(this._trackPointer(J),this.state){case H8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case H8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case H8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case H8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=H8.NONE}}function fN(J){if(this.enabled===!1)return;J.preventDefault()}function vN(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function bN(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class xZ extends C6{constructor(){super();let J=new S0;J.deleteAttribute("uv");let Q=new r0({side:y8}),Z=new r0,$=new o9(16777215,900,28,2);$.position.set(0.418,16.199,0.3),this.add($);let W=new o(J,Q);W.position.set(-0.757,13.219,0.717),W.scale.set(31.713,28.305,28.591),this.add(W);let K=new o(J,Z);K.position.set(-10.906,2.009,1.846),K.rotation.set(0,-0.195,0),K.scale.set(2.328,7.905,4.651),this.add(K);let Y=new o(J,Z);Y.position.set(-5.607,-0.754,-0.758),Y.rotation.set(0,0.994,0),Y.scale.set(1.97,1.534,3.955),this.add(Y);let H=new o(J,Z);H.position.set(6.167,0.857,7.803),H.rotation.set(0,0.561,0),H.scale.set(3.927,6.285,3.687),this.add(H);let X=new o(J,Z);X.position.set(-2.017,0.018,6.124),X.rotation.set(0,0.333,0),X.scale.set(2.002,4.566,2.064),this.add(X);let U=new o(J,Z);U.position.set(2.291,-0.756,-2.621),U.rotation.set(0,-0.286,0),U.scale.set(1.546,1.552,1.496),this.add(U);let N=new o(J,Z);N.position.set(-2.193,-0.369,-5.547),N.rotation.set(0,0.516,0),N.scale.set(3.875,3.487,2.986),this.add(N);let G=new o(J,f6(50));G.position.set(-16.116,14.37,8.208),G.scale.set(0.1,2.428,2.739),this.add(G);let q=new o(J,f6(50));q.position.set(-16.109,18.021,-8.207),q.scale.set(0.1,2.425,2.751),this.add(q);let E=new o(J,f6(17));E.position.set(14.904,12.198,-1.832),E.scale.set(0.15,4.265,6.331),this.add(E);let F=new o(J,f6(43));F.position.set(-0.462,8.89,14.52),F.scale.set(4.38,5.441,0.088),this.add(F);let R=new o(J,f6(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let D=new o(J,f6(100));D.position.set(0,20,0),D.scale.set(1,0.1,1),this.add(D)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function f6(J){let Q=new I6;return Q.color.setScalar(J),Q}function FJ(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function k9(J,Q=1,Z=1,$=!0){let W=new O7(J);if(W.wrapS=t6,W.wrapT=t6,W.repeat.set(Q,Z),W.anisotropy=8,$)W.colorSpace=B6;return W.needsUpdate=!0,W}function RK(){let Z=document.createElement("canvas");Z.width=1024,Z.height=512;let $=Z.getContext("2d"),W=document.createElement("canvas");W.width=1024,W.height=512;let K=W.getContext("2d"),Y=FJ(4021),H=$.createLinearGradient(0,0,1024,512);H.addColorStop(0,"#9c5227"),H.addColorStop(0.28,"#be6b35"),H.addColorStop(0.55,"#8e451e"),H.addColorStop(0.82,"#c57239"),H.addColorStop(1,"#984d23"),$.fillStyle=H,$.fillRect(0,0,1024,512),K.fillStyle="#4c4c4c",K.fillRect(0,0,1024,512);for(let X=0;X<4;X++){let U=X*512/4,N=128,G=(Y()-0.5)*26;$.fillStyle=G>0?`rgba(255,180,105,${G/255})`:`rgba(38,14,4,${-G/255})`,$.fillRect(0,U,1024,128)}for(let X=0;X<512;X+=2){let U=0.005+Y()*0.004,N=2+Y()*6,G=Y()*Math.PI*2,q=Y()>0.42,E=0.05+Y()*0.16;$.strokeStyle=q?`rgba(42, 16, 6, ${E})`:`rgba(240, 158, 86, ${E*0.85})`,$.lineWidth=1+Y()*2.2,$.beginPath();for(let F=0;F<=1024;F+=24){let R=X+Math.sin(F*U+G)*N;if(F===0)$.moveTo(F,R);else $.lineTo(F,R)}$.stroke(),K.strokeStyle=q?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",K.lineWidth=1.5,K.beginPath();for(let F=0;F<=1024;F+=32){let R=X+Math.sin(F*U+G)*N;if(F===0)K.moveTo(F,R);else K.lineTo(F,R)}K.stroke()}for(let X=0;X<7;X++){let U=80+Y()*864,N=40+Y()*432,G=18+Y()*34,q=7+Y()*13,E=$.createRadialGradient(U,N,1,U,N,G);E.addColorStop(0,"rgba(34, 12, 4, 0.72)"),E.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),E.addColorStop(1,"rgba(66, 26, 9, 0)"),$.save(),$.translate(U,N),$.scale(1,q/G),$.fillStyle=E,$.beginPath(),$.arc(0,0,G,0,Math.PI*2),$.fill(),$.restore()}return{map:k9(Z,1,1,!0),roughnessMap:k9(W,1,1,!1)}}function MK(){let Z=document.createElement("canvas");Z.width=512,Z.height=512;let $=Z.getContext("2d"),W=FJ(8842),K=$.createLinearGradient(0,0,512,512);K.addColorStop(0,"#c8b6a2"),K.addColorStop(0.5,"#d5c4b0"),K.addColorStop(1,"#bda893"),$.fillStyle=K,$.fillRect(0,0,512,512);for(let Y=0;Y<240;Y++){let H=W()*512,X=0.04+W()*0.1;$.strokeStyle=W()>0.45?`rgba(115, 92, 70, ${X})`:`rgba(248, 238, 224, ${X})`,$.lineWidth=0.8+W()*2.5,$.beginPath(),$.moveTo(0,H),$.bezierCurveTo(168.96,H+(W()-0.5)*14,337.92,H+(W()-0.5)*14,512,H+(W()-0.5)*6),$.stroke()}for(let Y=0;Y<2800;Y++){let H=W()*512,X=W()*512;$.fillStyle=W()>0.5?"rgba(95,78,62,0.06)":"rgba(255,248,238,0.05)",$.fillRect(H,X,2,1.5)}return{map:k9(Z,2,2,!0)}}function kK(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let Z=Q.getContext("2d"),$=document.createElement("canvas");$.width=512,$.height=512;let W=$.getContext("2d"),K=FJ(5190);Z.fillStyle="#365140",Z.fillRect(0,0,512,512);for(let Y=0;Y<60;Y++){let H=K()*512,X=K()*512,U=36+K()*90,N=Z.createRadialGradient(H,X,2,H,X,U),G=K()>0.45;N.addColorStop(0,G?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),N.addColorStop(1,"rgba(42, 64, 51, 0)"),Z.fillStyle=N,Z.beginPath(),Z.arc(H,X,U,0,Math.PI*2),Z.fill()}W.fillStyle="#808080",W.fillRect(0,0,512,512);for(let Y=0;Y<24000;Y++){let H=K()*512,X=K()*512,U=K();Z.fillStyle=U>0.52?"rgba(116, 148, 126, 0.12)":"rgba(16, 28, 20, 0.16)",Z.fillRect(H,X,1.8,1.8);let N=Math.floor(95+U*75);W.fillStyle=`rgb(${N},${N},${N})`,W.fillRect(H,X,2,2)}return{map:k9(Q,4,3,!0),bumpMap:k9($,6,4,!1)}}function VK(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let Z=Q.getContext("2d"),$=FJ(7712);Z.fillStyle="#151916",Z.fillRect(0,0,512,512);for(let W=0;W<90;W++){let K=$()*512,Y=$()*512,H=45+$()*120,X=$(),U=X<0.42?"rgba(38, 46, 36, 0.19)":X<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let N of[-512,0,512])for(let G of[-512,0,512]){let q=K+N,E=Y+G;if(q+H<0||q-H>512||E+H<0||E-H>512)continue;let F=Z.createRadialGradient(q,E,4,q,E,H);F.addColorStop(0,U),F.addColorStop(1,"rgba(20, 24, 20, 0)"),Z.fillStyle=F,Z.beginPath(),Z.arc(q,E,H,0,Math.PI*2),Z.fill()}}for(let W=0;W<14000;W++){let K=$()*512,Y=$()*512;Z.fillStyle=$()>0.5?"rgba(255,255,245,0.022)":"rgba(0,0,0,0.05)",Z.fillRect(K,Y,1.5,1.5)}return k9(Q,1,1,!0)}function LK(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let Z=Q.getContext("2d");Z.fillStyle="#1a1c1d",Z.fillRect(0,0,256,256);let $=8;for(let W=0;W<256;W+=$){let K=W/$%2===0?0:$/2;for(let Y=0;Y<256;Y+=$)Z.fillStyle="#070809",Z.beginPath(),Z.arc(Y+K,W,2.3,0,Math.PI*2),Z.fill()}return k9(Q,3,2,!0)}function zK(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let Z=Q.getContext("2d"),$=FJ(9921),W=Z.createRadialGradient(512,512,40,512,512,512);W.addColorStop(0,"#222526"),W.addColorStop(0.45,"#151718"),W.addColorStop(0.85,"#0d0e10"),W.addColorStop(1,"#090a0b"),Z.fillStyle=W,Z.fillRect(0,0,1024,1024);for(let K=0;K<90;K++){let Y=$()*1024,H=$()*1024,X=40+$()*140,U=Z.createRadialGradient(Y,H,2,Y,H,X);U.addColorStop(0,$()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),U.addColorStop(1,"rgba(18, 20, 21, 0)"),Z.fillStyle=U,Z.beginPath(),Z.arc(Y,H,X,0,Math.PI*2),Z.fill()}return k9(Q,1,1,!0)}function BK(){let Z=document.createElement("canvas");Z.width=512,Z.height=256;let $=Z.getContext("2d");$.fillStyle="#141618",$.fillRect(0,0,512,256),$.strokeStyle="rgba(255,255,255,0.03)",$.lineWidth=1;for(let W=0;W<512;W+=8)$.beginPath(),$.moveTo(W,0),$.lineTo(W,256),$.stroke();for(let W=0;W<256;W+=8)$.beginPath(),$.moveTo(0,W),$.lineTo(512,W),$.stroke();return $.fillStyle="rgba(210, 214, 218, 0.55)",$.font="bold 20px sans-serif",$.textAlign="center",$.fillText("STUDIO PRO",256,222),$.fillStyle="rgba(180, 184, 188, 0.35)",$.font="11px sans-serif",$.fillText("SOFTBOX 90×60",256,238),k9(Z,1,1,!0)}var N8={length:10.8,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function CK(J){let Q=new e0;Q.name="WorshipHallDiorama",J.add(Q);let Z=RK(),$=MK(),W=kK(),K=VK(),Y=LK(),H=zK(),X=BK(),U={birch:new r0({map:$.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new r0({map:$.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new r0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new r0({map:K,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new r0({map:K,color:13159878,roughness:0.95,metalness:0.02}),carpet:new r0({map:W.map,bumpMap:W.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new r0({map:W.map,bumpMap:W.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new r0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new r0({color:855822,roughness:0.96,metalness:0}),pewWood:new r0({map:Z.map,roughnessMap:Z.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new r0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new r0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new r0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new r0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new r0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new r0({map:Y,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new r0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new r0({map:Y,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new r0({map:X,color:16777215,roughness:0.82,metalness:0.05,side:b8}),softboxPlain:new r0({color:1316376,roughness:0.84,metalness:0.05,side:b8}),softboxDiffuser:new r0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:b8}),ledTube:new r0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new r0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new r0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new r0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new r0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new r0({map:H,color:16777215,roughness:0.9,metalness:0.04})},N=new o(new XJ(46,64),U.studioFloor);N.rotation.x=-Math.PI/2,N.position.y=-(N8.plinthHeight+0.08),N.receiveShadow=!0,Q.add(N);let G=hN(Q,U);xN(Q,U),gN(Q,U);let q=pN(Q,U),E=dN(Q,U);lN(Q,U);let F=uN(Q,U);sN(Q,U);let R=nN(J,Q,E,F,q);return{root:Q,lights:R,materials:U,softboxParts:E,ceilingParts:F,crossGlowParts:q,leftWallGroup:G}}function hN(J,Q){let{length:Z,width:$,height:W,eaveHeight:K,bevelStartZ:Y,wallThick:H,plinthHeight:X,plinthOverhang:U}=N8,N=Z/2,G=$/2,q=new e0;q.name="DioramaShell",J.add(q);let E=new o(new S0(Z+2*(H+U),X,$+2*(H+U)),Q.birch);E.position.set(0,-X/2-0.08,0),E.castShadow=!0,E.receiveShadow=!0,q.add(E);let F=new o(new S0(Z+2*H,0.1,$+2*H),Q.birchDarker);F.position.set(0,-0.05,0),F.castShadow=!0,F.receiveShadow=!0,q.add(F);let R=new o(new f8(Z,$),Q.carpet);R.rotation.x=-Math.PI/2,R.position.set(0,0.002,0),R.receiveShadow=!0,q.add(R);let D=new o(new S0(Z+H,0.075,H),Q.birch);D.position.set(-H/2,0.0375,G+H/2),D.castShadow=!0,D.receiveShadow=!0,q.add(D);let O=new o(new S0(H,0.075,$+2*H),Q.birch);O.position.set(N+H/2,0.0375,0),O.castShadow=!0,O.receiveShadow=!0,q.add(O);let B=new J9;B.moveTo(-(G+H),0),B.lineTo(G+H,0),B.lineTo(G+H,K+0.06),B.lineTo(-(Y-0.05),W+H),B.lineTo(-(G+H),W+H),B.closePath();let M=new M9(B,{depth:H,bevelEnabled:!1});M.rotateY(Math.PI/2);let C=new o(M,Q.exteriorShell);C.position.set(-N-H,0,0),C.castShadow=!0,C.receiveShadow=!0,q.add(C);let S=new J9;S.moveTo(-G,0),S.lineTo(G,0),S.lineTo(G,K),S.lineTo(-Y,W),S.lineTo(-G,W),S.closePath();let w=new NJ(S);w.rotateY(Math.PI/2);let P=w.attributes.position,x=w.attributes.uv;for(let z0=0;z0<P.count;z0++)x.setXY(z0,(P.getZ(z0)+G)/$,P.getY(z0)/W);x.needsUpdate=!0;let V=new o(w,Q.interiorWall);V.position.set(-N+0.005,0,0),V.receiveShadow=!0,q.add(V);let L=new o(new S0(H+0.008,W+H,0.03),Q.birch);L.position.set(-N-H/2,(W+H)/2,G+H-0.01),L.castShadow=!0,L.receiveShadow=!0,q.add(L);let T=new o(new S0(0.03,W+H,H+0.008),Q.birch);T.position.set(-N-0.01,(W+H)/2,G+H/2),T.castShadow=!0,T.receiveShadow=!0,q.add(T);let y=new o(new S0(Z+H,K+0.06,H),Q.exteriorShell);y.position.set(-H/2,(K+0.06)/2,-G-H/2),y.castShadow=!0,y.receiveShadow=!0,q.add(y);let h=new o(new f8(Z,K),Q.interiorWall);h.position.set(0,K/2,-G+0.004),h.receiveShadow=!0,q.add(h);let g=Y- -G,c=W-K,d=Math.hypot(g,c),r=Math.atan2(c,g),p=(-G+Y)/2,N0=(K+W)/2,Y0=new e0;Y0.position.set(0,N0,p),Y0.rotation.x=-r;let s=new o(new S0(Z+H,H,d+0.14),Q.exteriorShell);s.position.set(-H/2,H/2,0),s.castShadow=!0,s.receiveShadow=!0,Y0.add(s);let W0=new o(new f8(Z,d+0.02),Q.ceilingDark);W0.rotation.x=Math.PI/2,W0.position.set(0,-0.003,0),W0.receiveShadow=!0,Y0.add(W0),q.add(Y0);let u=G+H-Y,Q0=(Y+G+H)/2,D0=new o(new S0(Z+H,H,u),Q.exteriorShell);D0.position.set(-H/2,W+H/2,Q0-0.028),D0.castShadow=!0,D0.receiveShadow=!0,q.add(D0);let O0=new o(new f8(Z,G-Y+0.02),Q.ceilingDark);O0.rotation.x=Math.PI/2,O0.position.set(0,W-0.003,(Y+G)/2),O0.receiveShadow=!0,q.add(O0);let $0=new o(new S0(Z+H+0.012,H+0.006,0.036),Q.birch);$0.position.set(-H/2,W+H/2,G+H-0.008),$0.castShadow=!0,$0.receiveShadow=!0,q.add($0);let V0=new J9;V0.moveTo(-(G+H),W),V0.lineTo(-Y,W),V0.lineTo(G,K),V0.lineTo(G,0),V0.lineTo(G+H,0),V0.lineTo(G+H,K+0.08),V0.lineTo(-(Y-0.06),W+H),V0.lineTo(-(G+H),W+H),V0.closePath();let v0=new M9(V0,{depth:0.032,bevelEnabled:!1});v0.rotateY(Math.PI/2);let T0=new o(v0,Q.birch);T0.position.set(N-0.004,0,0),T0.castShadow=!0,T0.receiveShadow=!0,q.add(T0);let n=new o(new S0(Z+H,0.025,H),Q.birchDarker);n.position.set(-H/2,W+0.004,G+H/2),q.add(n);let K0=new e0;K0.name="SymmetricLeftWall",K0.visible=!1,q.add(K0);let I=new o(new f8(Z+0.04,K),Q.interiorWall);I.rotation.y=Math.PI,I.position.set(0,K/2,G-0.008),I.castShadow=!1,I.receiveShadow=!0,K0.add(I);let M0=new e0;M0.position.set(0,N0,-p),M0.rotation.x=r;let H0=new o(new f8(Z+0.04,d+0.04),Q.ceilingDark);return H0.rotation.x=Math.PI/2,H0.position.set(0,-0.003,0),H0.castShadow=!1,H0.receiveShadow=!0,M0.add(H0),K0.add(M0),K0}function xN(J,Q){let{length:Z,width:$}=N8,W=Z/2,K=$/2,Y=new e0;Y.name="CurvedStage",J.add(Y);function H(G,q,E,F,R){let D=new J9,O=40;D.moveTo(-W,-K),D.lineTo(-W,K);for(let w=0;w<=40;w++){let P=w/40,x=K-P*$,V=x/K,L=G+q*Math.cos(V*(Math.PI/2));D.lineTo(L,x)}D.closePath();let B=new M9(D,{depth:E,bevelEnabled:!1,curveSegments:32});B.rotateX(-Math.PI/2);let M=B.attributes.position,C=B.attributes.uv;for(let w=0;w<M.count;w++)C.setXY(w,(M.getX(w)+W)*0.18,(M.getZ(w)+K)*0.18);C.needsUpdate=!0;let S=new o(B,[R,Q.stepTrim]);return S.position.y=F,S.castShadow=!0,S.receiveShadow=!0,S}let X=H(-2.42,0.42,0.2,0.001,Q.carpet);Y.add(X);let U=H(-2.82,0.4,0.21,0.201,Q.stageCarpet);Y.add(U);function N(G,q,E){let F=[],R=36;for(let B=0;B<=36;B++){let M=B/36,C=-K+M*$,S=C/K,w=G+q*Math.cos(S*(Math.PI/2))+0.008;F.push(new _(w,E,C))}let D=new w6(F),O=new o(new A6(D,44,0.014,8,!1),Q.stepTrim);O.castShadow=!0,Y.add(O)}N(-2.42,0.42,0.198),N(-2.82,0.4,0.408)}function IK(J){let Q=new e0,Z=new J9;Z.moveTo(0,0),Z.lineTo(0.42,0),Z.lineTo(0.42,0.11),Z.lineTo(0.14,0.34),Z.lineTo(0.02,0.32),Z.lineTo(0,0.22),Z.closePath();let $=new M9(Z,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});$.translate(-0.21,0,-0.31);let W=new o($,J.speakerBox);W.castShadow=!0,W.receiveShadow=!0,Q.add(W);let K=Math.atan2(0.23000000000000004,0.27999999999999997),Y=Math.hypot(0.27999999999999997,0.23000000000000004),H=new o(new S0(Y*0.88,0.014,0.54),J.speakerGrille);H.position.set(0.075,0.228,0),H.rotation.z=-K,H.castShadow=!0,Q.add(H);let X=new S0(0.12,0.06,0.018);for(let U of[-1,1]){let N=new o(X,J.darkMetal);N.position.set(-0.02,0.13,U*0.315),Q.add(N)}return Q}function gN(J,Q){let $=IK(Q);$.position.set(-3.12,0.412,2.02),$.rotation.y=Math.PI+0.32,J.add($);let W=IK(Q);W.position.set(-3.08,0.412,-1.68),W.rotation.y=Math.PI-0.36,J.add(W)}function pN(J,Q){let Z=-N8.length/2,$=N8.width/2,W=0.41,K=new e0;K.name="StageCurtains";let Y=-$+0.03,X=$-0.03-Y,U=44,N=U*4,q=new f8(X,1,N,6),E=q.attributes.position;for(let s=0;s<E.count;s++){let W0=E.getX(s),u=E.getY(s)+0.5,Q0=-W0,D0=N8.height-0.025;if(Q0<N8.bevelStartZ){let v0=(N8.bevelStartZ-Q0)/(N8.bevelStartZ- -$);D0=N8.height-0.025-v0*(N8.height-N8.eaveHeight)}let O0=0.41+u*(D0-0.41),$0=0.048*(0.72+0.28*(1-u)),V0=Math.sin(W0/X*U*Math.PI*2)*$0+Math.sin(W0/X*(U*0.37)*Math.PI*2)*0.012;E.setY(s,O0),E.setZ(s,V0)}q.computeVertexNormals();let F=new o(q,Q.curtain);F.rotation.y=Math.PI/2,F.position.set(Z+0.09,0,0),F.castShadow=!0,F.receiveShadow=!0,K.add(F),J.add(K);let R=new e0;R.position.set(Z+0.21,2.02,0);let D=new o(new S0(0.055,1.32,0.068),Q.crossMetal);D.castShadow=!0,R.add(D);let O=new o(new S0(0.055,0.068,0.78),Q.crossMetal);O.position.set(0,0.24,0),O.castShadow=!0,R.add(O);let B=new o(new S0(0.018,1.34,0.088),Q.crossGlow);B.position.set(-0.032,0,0),R.add(B);let M=new o(new S0(0.018,0.088,0.8),Q.crossGlow);M.position.set(-0.032,0.24,0),R.add(M);for(let s of[-0.42,0.24]){let W0=new o(new X8(0.012,0.012,0.16,8),Q.darkMetal);W0.rotation.z=Math.PI/2,W0.position.set(-0.1,s,0),R.add(W0)}J.add(R);let C=-2.45,S=0,w=3.08,P=new e0;P.name="CeilingSuspendedTV",P.position.set(C,w,S);let x=N8.height-w,V=new o(new S0(0.24,0.024,0.24),Q.darkMetal);V.position.set(-0.08,x-0.014,0),P.add(V);let L=new X8(0.008,0.008,0.018,8);for(let s of[-0.08,0.08])for(let W0 of[-0.08,0.08]){let u=new o(L,Q.aluminum);u.position.set(-0.08+s,x-0.026,W0),P.add(u)}let T=x*0.55,y=x-T+0.04,h=new o(new X8(0.026,0.026,T,14),Q.darkMetal);h.position.set(-0.08,x-T/2,0),h.castShadow=!0,P.add(h);let g=new o(new X8(0.034,0.034,0.05,14),Q.aluminum);g.position.set(-0.08,x-T,0),P.add(g);let c=new o(new X8(0.02,0.02,y,14),Q.darkMetal);c.position.set(-0.08,y/2-0.02,0),c.castShadow=!0,P.add(c);let d=new e0;d.rotation.z=-0.09,P.add(d);let r=new o(new S0(0.07,0.16,0.14),Q.darkMetal);r.position.set(-0.055,0,0),d.add(r);let p=new o(new S0(0.025,0.06,0.58),Q.darkMetal);p.position.set(-0.035,0,0),d.add(p);for(let s of[-0.24,0.24]){let W0=new o(new S0(0.022,0.42,0.035),Q.darkMetal);W0.position.set(-0.025,0,s),d.add(W0)}let N0=new o(new S0(0.048,0.78,1.36),Q.tvBezel);N0.castShadow=!0,N0.receiveShadow=!0,d.add(N0);let Y0=new o(new f8(1.31,0.73),Q.tvScreen);return Y0.rotation.y=Math.PI/2,Y0.position.set(0.026,0,0),d.add(Y0),J.add(P),{glowMeshes:[B,M],crossPosition:R.position.clone()}}function mN(J,Q=0.018){let Z=new e0;Z.name="HalfCouplerClamp";let $=Q+0.017,W=0.046,K=new o(new _6(Q+0.009,0.011,10,22),J.aluminum);K.scale.set(1,1,1.85),K.castShadow=!0,Z.add(K);let Y=new o(new S0(0.026,0.024,W),J.aluminum);Y.position.set(-$-0.004,0,0),Z.add(Y);let H=new o(new X8(0.0055,0.0055,W+0.01,8),J.darkMetal);H.rotation.x=Math.PI/2,H.position.set(-$-0.008,0,0),Z.add(H);let X=new o(new S0(0.032,0.028,W*0.85),J.aluminum);X.position.set($+0.006,0.004,0),Z.add(X);let U=new o(new X8(0.0055,0.0055,0.075,8),J.aluminum);U.rotation.z=Math.PI/2,U.position.set($+0.026,0.006,0),Z.add(U);let N=new o(new X8(0.013,0.013,0.02,12),J.darkMetal);N.rotation.z=Math.PI/2,N.position.set($+0.056,0.006,0),Z.add(N);let G=new o(new S0(0.014,0.068,0.018),J.darkMetal);G.position.set($+0.062,0.006,0),G.rotation.x=0.35,Z.add(G);let q=new o(new S0(0.034,0.026,0.042),J.aluminum);q.position.set(0,-$-0.004,0),Z.add(q);let E=0.11,F=new o(new X8(0.0095,0.0095,E,12),J.aluminum);F.position.set(0,-$-0.014-E/2,0),F.castShadow=!0,Z.add(F);let R=new o(new X8(0.013,0.013,0.012,12),J.darkMetal);return R.position.set(0,-$-0.022,0),Z.add(R),{group:Z,pinTipY:-$-0.014-E}}function dN(J,Q){let Z=new e0;Z.name="LightingTruss",J.add(Z);let $=-0.42,W=3.36,K=-1.68,Y=1.68,H=Y-K,X=(K+Y)/2,U=0.125,N=0.018,G=new X8(N,N,H,10);G.rotateX(Math.PI/2);let q=[[-U,-U],[U,-U],[-U,U],[U,U]];for(let[V,L]of q){let T=new o(G,Q.aluminum);T.position.set($+V,W+L,X),T.castShadow=!0,Z.add(T)}let E=new _(0,1,0);function F(V,L,T=0.009){let y=new _().subVectors(L,V),h=y.length(),g=new o(new X8(T,T,h,6),Q.aluminum);g.position.copy(V).add(L).multiplyScalar(0.5),g.quaternion.setFromUnitVectors(E,y.normalize()),Z.add(g)}let R=15,D=H/R;for(let V=0;V<=R;V++){let L=K+V*D;if(V===0||V===R||V%2===0){let T=new _($-U,W-U,L),y=new _($+U,W-U,L),h=new _($+U,W+U,L),g=new _($-U,W+U,L);F(T,y,0.011),F(y,h,0.011),F(h,g,0.011),F(g,T,0.011)}if(V<R){let T=L+D,y=V%2===0;F(new _($+U,W+(y?-U:U),L),new _($+U,W+(y?U:-U),T)),F(new _($-U,W+(y?U:-U),L),new _($-U,W+(y?-U:U),T)),F(new _($+(y?-U:U),W+U,L),new _($+(y?U:-U),W+U,T)),F(new _($+(y?U:-U),W-U,L),new _($+(y?-U:U),W-U,T))}}let O=[-1.46,0,1.46];for(let V of O){let L=N8.height-(W+U),T=new o(new X8(0.014,0.014,L,8),Q.darkMetal);T.position.set($,W+U+L/2,V),Z.add(T);let y=new o(new S0(0.18,0.025,0.18),Q.darkMetal);y.position.set($,N8.height-0.014,V),Z.add(y)}function B(V,L,T,y,h){let g=V/2,c=L/2,d=T/2,r=y/2,p=-h/2,N0=h/2,Y0=[],s=[];function W0(K0,I,M0,H0,z0=!1){if(Y0.push(...K0,...I,...M0,...K0,...M0,...H0),z0)s.push(1,0,0,0,0,1,1,0,0,1,1,1);else s.push(0,0,1,0,1,1,0,0,1,1,0,1)}let u=[-g,c,p],Q0=[g,c,p],D0=[g,-c,p],O0=[-g,-c,p],$0=[-d,r,N0],V0=[d,r,N0],v0=[d,-r,N0],T0=[-d,-r,N0];W0(u,Q0,V0,$0),W0(O0,u,$0,T0),W0(Q0,D0,v0,V0),W0(v0,T0,O0,D0,!1);let n=new P8;return n.setAttribute("position",new K8(Y0,3)),n.setAttribute("uv",new K8(s,2)),n.addGroup(0,18,0),n.addGroup(18,6,1),n.computeVertexNormals(),n}let M=B(0.24,0.22,0.94,0.48,0.44),C=[Q.softboxPlain,Q.softboxHood],S=new _(-4.05,1.32,0),w=[],P=[];function x(V,L=1){let T=$+L*U,y=W-U,h=new e0;h.position.set(T,y,V),Z.add(h);let{group:g,pinTipY:c}=mN(Q,N);if(L<0)g.rotation.y=Math.PI;h.add(g);let d=y+c-0.16,r=new _(T,d,V),p=new _().subVectors(S,r),N0=Math.hypot(p.x,p.z),Y0=Math.atan2(p.x,p.z),s=Math.atan2(-p.y,N0),W0=new e0;W0.position.set(0,c,0),W0.rotation.y=Y0,h.add(W0);let u=new o(new X8(0.019,0.022,0.072,14),Q.darkMetal);u.position.set(0,0.018,0),W0.add(u);let Q0=new o(new X8(0.005,0.005,0.045,8),Q.aluminum);Q0.rotation.z=Math.PI/2,Q0.position.set(0.024,0.022,0),W0.add(Q0);let D0=new o(new S0(0.012,0.036,0.014),Q.darkMetal);D0.position.set(0.046,0.022,0),W0.add(D0);let O0=new o(new S0(0.31,0.026,0.034),Q.darkMetal);O0.position.set(0,-0.022,0),O0.castShadow=!0,W0.add(O0);for(let Z0 of[-1,1]){let b0=new o(new S0(0.024,0.165,0.034),Q.darkMetal);b0.position.set(Z0*0.145,-0.095,0),b0.castShadow=!0,W0.add(b0);let F0=new o(new X8(0.024,0.024,0.02,14),Q.aluminum);if(F0.rotation.z=Math.PI/2,F0.position.set(Z0*0.164,-0.16,0),W0.add(F0),Z0===1){let _0=new o(new S0(0.014,0.068,0.018),Q.darkMetal);_0.position.set(0.18,-0.175,-0.018),_0.rotation.x=0.5,W0.add(_0)}}let $0=new e0;$0.position.set(0,-0.16,0),$0.rotation.x=s,W0.add($0);let V0=new o(new X8(0.11,0.118,0.28,18),Q.darkMetal);V0.rotation.x=Math.PI/2,V0.position.set(0,0,-0.02),V0.castShadow=!0,$0.add(V0);let v0=new o(new X8(0.125,0.125,0.04,18),Q.aluminum);v0.rotation.x=Math.PI/2,v0.position.set(0,0,0.11),$0.add(v0);let T0=new o(new X8(0.082,0.102,0.055,16),Q.aluminum);T0.rotation.x=Math.PI/2,T0.position.set(0,0,-0.175),$0.add(T0);let n=new o(new _6(0.052,0.008,8,16,Math.PI),Q.darkMetal);n.position.set(0,0.095,-0.11),n.rotation.y=Math.PI/2,$0.add(n);let K0=new o(M,C);K0.position.set(0,0,0.34),K0.castShadow=!0,$0.add(K0);let I=new o(new f8(0.88,0.43),Q.softboxDiffuser);I.position.set(0,0,0.545),$0.add(I),w.push(I);let M0=new w6([new _(-L*U*0.2,2*U,0.08),new _(0.06*L,U,0.11),new _(0.08*L,-0.06,0.05),new _(0,c-0.03,0)]),H0=new o(new A6(M0,18,0.0038,6,!1),Q.aluminum);h.add(H0);let z0=p.clone().normalize();P.push(r.clone().addScaledVector(z0,0.56))}return x(1.32,1),x(-1.32,-1),{diffuserMeshes:w,lampPositions:P,stageAimCenter:S}}function lN(J,Q){let Z=new e0;Z.name="SuspendedPASpeakers",J.add(Z);let $=new J9;$.moveTo(-0.17,-0.13),$.lineTo(0.17,-0.175),$.lineTo(0.17,0.175),$.lineTo(-0.17,0.13),$.closePath();let W=0.56,K=new M9($,{depth:W,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});K.translate(0,0,-W/2);function Y(){let U=new e0,N=N8.height-3.28,G=0.23,q=Math.max(0.05,N-0.23-0.015),E=new o(new X8(0.017,0.017,q,10),Q.darkMetal);E.position.set(0,0.23+q/2,0),U.add(E);let F=new o(new S0(0.16,0.022,0.16),Q.darkMetal);F.position.set(0,N-0.014,0),U.add(F);let R=new o(new S0(0.032,0.022,W+0.09),Q.darkMetal);R.position.set(0,0.23,0),U.add(R);for(let M of[-1,1]){let C=new o(new S0(0.032,0.25,0.02),Q.darkMetal);C.position.set(0,0.10500000000000001,M*(W/2+0.038)),U.add(C);let S=new o(new X8(0.015,0.015,0.028,10),Q.darkMetal);S.rotation.x=Math.PI/2,S.position.set(0,0,M*(W/2+0.032)),U.add(S)}let D=new e0;D.rotation.z=-0.22,U.add(D);let O=new o(K,Q.paCabinet);O.castShadow=!0,O.receiveShadow=!0,D.add(O);let B=new o(new S0(0.014,0.325,W-0.025),Q.paGrille);return B.position.set(0.18,0,0),D.add(B),U}let H=Y();H.position.set(-2.45,3.28,1.38),H.rotation.y=-0.16,Z.add(H);let X=Y();X.position.set(-2.45,3.28,-1.38),X.rotation.y=0.16,Z.add(X)}function uN(J,Q){let Z=new e0;Z.name="CeilingLEDs",J.add(Z);let $=[],W=[{x:-3.95,z:0,len:1.15},{x:-1.45,z:0,len:1.05},{x:1.45,z:0,len:1.18},{x:3.75,z:0,len:1.18}];for(let K of W){let Y=new e0;Y.position.set(K.x,N8.height-0.032,K.z);let H=new o(new S0(K.len+0.08,0.028,0.09),Q.darkMetal);H.position.y=0.014,Y.add(H);let X=new o(new S0(K.len,0.028,0.068),Q.ledTube);X.position.y=-0.008,Y.add(X),$.push(X);for(let U of[-1,1]){let N=new o(new S0(0.03,0.04,0.094),Q.aluminum);N.position.set(U*(K.len/2+0.02),0.004,0),Y.add(N)}Z.add(Y)}return{tubeMeshes:$,fixturePositions:W}}function cN(J,Q=0){let Z=new e0,$=2.28,W=0.45,K=0.42,Y=0.032,H=new o(new S0(0.42,0.055,2.28),J.pewSeat);H.position.set(0,0.45,0),H.castShadow=!0,H.receiveShadow=!0,Z.add(H);let X=new o(new S0(0.39,0.016,2.25),J.pewSeat);X.position.set(0,0.481,0),Z.add(X);let U=-0.17,N=new e0;N.position.set(0.245,0.72,0),N.rotation.z=U;let G=J.pewWood,q=new S0(0.036,0.165,2.2399999999999998),E=new S0(0.036,0.155,2.2399999999999998);for(let B of[q,E]){let M=B.attributes.uv;for(let C=0;C<M.count;C++)M.setXY(C,M.getX(C)+Q*0.17,M.getY(C)+Q*0.23);M.needsUpdate=!0}let F=new o(q,G);F.position.set(0,0.095,0),F.castShadow=!0,F.receiveShadow=!0,N.add(F);let R=new o(E,G);R.position.set(0,-0.085,0),R.castShadow=!0,R.receiveShadow=!0,N.add(R);for(let B of[-1.1219999999999999,1.1219999999999999]){let M=new o(new S0(0.044,0.44,0.03),J.pewMetal);M.position.set(0.004,-0.02,B),M.castShadow=!0,N.add(M)}Z.add(N);let D=[-1.0799999999999998,0,1.0799999999999998];for(let B of D){let M=new o(new S0(0.032,0.45,0.032),J.pewMetal);M.position.set(-0.16999999999999998,0.225,B),M.castShadow=!0,Z.add(M);let C=new o(new S0(0.032,0.47000000000000003,0.032),J.pewMetal);C.position.set(0.19,0.225,B),C.rotation.z=-0.08,C.castShadow=!0,Z.add(C);let S=new o(new S0(0.39999999999999997,0.032,0.032),J.pewMetal);S.position.set(0.01,0.41200000000000003,B),Z.add(S);let w=new o(new S0(0.39999999999999997,0.022,0.022),J.pewMetal);w.position.set(0.01,0.14,B),Z.add(w)}let O=new o(new S0(0.024,0.024,2.1599999999999997),J.pewMetal);return O.position.set(0.04,0.14,0),Z.add(O),Z}function sN(J,Q){let Z=new e0;Z.name="SeatingPews",J.add(Z);let $=7,W=-1.42,K=0.96,Y=[1.58,-1.58],H=0;for(let X=0;X<$;X++){let U=W+X*K;for(let N=0;N<Y.length;N++){let G=cN(Q,H++);G.position.set(U,0.002,Y[N]),Z.add(G)}}}function nN(J,Q,Z,$,W){let K=new I7(14477024,1975840,0.42);J.add(K);let Y=new GJ(16774374,1.35);Y.position.set(9.5,11.5,10.5),Y.castShadow=!0,Y.shadow.mapSize.set(2048,2048),Y.shadow.camera.near=2,Y.shadow.camera.far=34,Y.shadow.camera.left=-9.5,Y.shadow.camera.right=9.5,Y.shadow.camera.top=9.5,Y.shadow.camera.bottom=-9.5,Y.shadow.bias=-0.0004,Y.shadow.normalBias=0.025,J.add(Y);let H=new GJ(13359332,0.36);H.position.set(-8,6.5,-9),J.add(H);let X=[],U=Z.stageAimCenter||new _(-4.05,1,0);Z.lampPositions.forEach((E)=>{let F=new w7(16773596,44,16,Math.PI/3.1,0.65,1.45);F.position.copy(E),F.target.position.set(U.x,0.72,U.z),F.castShadow=!0,F.shadow.mapSize.set(1024,1024),F.shadow.bias=-0.0006,F.shadow.normalBias=0.02,Q.add(F),Q.add(F.target),X.push(F)});let N=[],G=[{x:-3.95,y:N8.height-0.22,z:0,intensity:9},{x:-1.45,y:N8.height-0.22,z:0,intensity:11.5},{x:1.45,y:N8.height-0.22,z:0,intensity:12.5},{x:3.75,y:N8.height-0.22,z:0,intensity:11.5}];for(let E of G){let F=new o9(16185596,E.intensity,13.5,1.6);F.position.set(E.x,E.y,E.z),F.userData.baseIntensity=E.intensity,Q.add(F),N.push(F)}let q=new o9(14477536,2.8,3.6,1.8);return q.position.set(W.crossPosition.x+0.35,W.crossPosition.y+0.15,W.crossPosition.z),Q.add(q),{hemiLight:K,studioKey:Y,studioRim:H,softboxLights:X,ceilingLights:N,crossLight:q}}var RJ={hero:{pos:new _(12.2,3.05,11.9),target:new _(-0.2,1.38,-0.25),fov:33},wide_rear:{pos:new _(4.85,1.86,0),target:new _(-3.4,1.82,0),fov:38},right_wall:{pos:new _(2.45,1.98,-2.94),target:new _(-3.65,1.78,0.12),fov:45},stage:{pos:new _(2.8,1.88,2.55),target:new _(-4.1,1.65,0),fov:35},truss:{pos:new _(2.65,2.88,1.55),target:new _(-1.15,3.08,0),fov:38},top:{pos:new _(1.5,13,5.4),target:new _(-0.3,0.5,0),fov:33},side_cutaway:{pos:new _(0,1.82,18),target:new _(0,1.66,0),fov:28}},MJ={studio:{exposure:1.08,envIntensity:0.34,hemi:0.44,studioKey:1.38,studioRim:0.38,softboxMult:1,ceilingMult:1,crossMult:1},worship:{exposure:0.98,envIntensity:0.18,hemi:0.2,studioKey:0.58,studioRim:0.24,softboxMult:1.45,ceilingMult:0.28,crossMult:1.8},inspect:{exposure:1.28,envIntensity:0.62,hemi:0.82,studioKey:1.95,studioRim:0.72,softboxMult:1.15,ceilingMult:1.35,crossMult:1.1}};function gZ(J){let Q=document.getElementById("error-banner"),Z=document.getElementById("loading-overlay");if(Z)Z.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function wK(){let J=document.getElementById("scene-canvas");if(!J){gZ("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let Q;try{Q=new yZ({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1})}catch(s){gZ(`Ваш браузер не поддерживает WebGL: ${s?.message||s}`);return}Q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Q.setSize(window.innerWidth,window.innerHeight),Q.outputColorSpace=B6,Q.toneMapping=tJ,Q.toneMappingExposure=MJ.studio.exposure,Q.shadowMap.enabled=!0,Q.shadowMap.type=uJ,Q.shadowMap.autoUpdate=!1,Q.shadowMap.needsUpdate=!0;let Z=new C6;Z.background=new i0(723981),Z.fog=new HJ(723981,0.022);let $=new OJ(Q),W=$.fromScene(new xZ,0.04).texture;Z.environment=W,Z.environmentIntensity=MJ.studio.envIntensity,$.dispose();let K=new C8(33,window.innerWidth/window.innerHeight,0.1,120);K.position.copy(RJ.hero.pos);let Y=new hZ(K,J);Y.target.copy(RJ.hero.target),Y.enableDamping=!0,Y.dampingFactor=0.08,Y.rotateSpeed=0.72,Y.zoomSpeed=0.85,Y.panSpeed=0.7,Y.minDistance=1.6,Y.maxDistance=28,Y.maxPolarAngle=Math.PI*0.495,Y.autoRotate=!1,Y.autoRotateSpeed=0.55,Y.update();let H=CK(Z),X="studio",U=!0,N=!0,G=!0,q=null,E=null,F=!1,R=0,D=new _,O=new _;function B(s=2){if(R=Math.max(R,s),E===null)E=requestAnimationFrame(Y0)}function M(s){let W0=RJ[s];if(!W0)return;q={startTime:performance.now(),duration:750,fromPos:K.position.clone(),toPos:W0.pos.clone(),fromTarget:Y.target.clone(),toTarget:W0.target.clone(),fromFov:K.fov,toFov:W0.fov??33},B(4)}function C(){let s=MJ[X]||MJ.studio;Q.toneMappingExposure=s.exposure,Z.environmentIntensity=s.envIntensity,H.lights.hemiLight.intensity=s.hemi,H.lights.studioKey.intensity=s.studioKey,H.lights.studioRim.intensity=s.studioRim,H.lights.softboxLights.forEach((W0)=>{W0.intensity=N?44*s.softboxMult:0}),H.materials.softboxDiffuser.emissiveIntensity=N?2.2*s.softboxMult:0.04,H.lights.ceilingLights.forEach((W0)=>{W0.intensity=U?W0.userData.baseIntensity*s.ceilingMult:0}),H.materials.ledTube.emissiveIntensity=U?3.4*Math.max(0.45,s.ceilingMult):0.06,H.lights.crossLight.intensity=G?2.8*s.crossMult:0,H.materials.crossGlow.emissiveIntensity=G?0.9*s.crossMult:0,Q.shadowMap.needsUpdate=!0,B(2)}C();let S=new URLSearchParams(window.location.search),w=S.get("mood");if(w&&MJ[w])X=w,C();let P=S.get("cam");if(P&&RJ[P]){let s=RJ[P];K.position.copy(s.pos),Y.target.copy(s.target),K.fov=s.fov??33,K.updateProjectionMatrix(),Y.update(),B(3)}if(S.get("clean")==="1")for(let s of["hud-header","control-panel","hud-footer"]){let W0=document.getElementById(s);if(W0)W0.style.display="none"}Y.addEventListener("start",()=>{q=null,F=!0,B(4)}),Y.addEventListener("end",()=>{F=!1,B(10)}),Y.addEventListener("change",()=>{B(2)});let x=document.querySelectorAll("[data-camera]");x.forEach((s)=>{s.addEventListener("click",()=>{let W0=s.getAttribute("data-camera");x.forEach((u)=>u.classList.toggle("active",u===s)),M(W0)})});let V=document.querySelectorAll("[data-mood]");V.forEach((s)=>{s.addEventListener("click",()=>{X=s.getAttribute("data-mood")||"studio",V.forEach((W0)=>W0.classList.toggle("active",W0===s)),C()})});let L=document.getElementById("toggle-ceiling");if(L)L.addEventListener("change",(s)=>{U=s.target.checked,C()});let T=document.getElementById("toggle-softboxes");if(T)T.addEventListener("change",(s)=>{N=s.target.checked,C()});let y=document.getElementById("toggle-cross-glow");if(y)y.addEventListener("change",(s)=>{G=s.target.checked,C()});let h=document.getElementById("toggle-autorotate");if(h)h.addEventListener("change",(s)=>{if(Y.autoRotate=s.target.checked,Y.autoRotate)B(2)});let g=document.getElementById("btn-reset");if(g)g.addEventListener("click",()=>{x.forEach((s)=>s.classList.toggle("active",s.getAttribute("data-camera")==="hero")),M("hero")});let c=document.getElementById("btn-toggle-panel"),d=document.getElementById("control-panel");if(c&&d)c.addEventListener("click",()=>{let s=d.classList.toggle("is-collapsed");c.setAttribute("aria-expanded",String(!s))});J.addEventListener("webglcontextlost",(s)=>{if(s.preventDefault(),E!==null)cancelAnimationFrame(E),E=null;gZ("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function r(){let{innerWidth:s,innerHeight:W0}=window;K.aspect=s/W0,K.updateProjectionMatrix(),Q.setSize(s,W0),B(2)}window.addEventListener("resize",r);function p(s){return 1-Math.pow(1-s,3)}let N0=!1;function Y0(s){if(E=null,q){let u=Math.min(1,(s-q.startTime)/q.duration),Q0=p(u);K.position.lerpVectors(q.fromPos,q.toPos,Q0),Y.target.lerpVectors(q.fromTarget,q.toTarget,Q0);let D0=q.fromFov+(q.toFov-q.fromFov)*Q0;if(Math.abs(D0-K.fov)>0.0001)K.fov=D0,K.updateProjectionMatrix();if(u>=1)q=null}if(D.copy(K.position),O.copy(Y.target),Y.update(),H.leftWallGroup){let u=K.position;H.leftWallGroup.visible=u.z<N8.width/2-0.02&&u.x<N8.length/2+0.15&&u.y<N8.height+0.1}if(Q.render(Z,K),!N0){N0=!0;let u=document.getElementById("loading-overlay");if(u)u.classList.add("is-hidden")}let W0=D.distanceToSquared(K.position)>0.0000001||O.distanceToSquared(Y.target)>0.0000001;if(R>0)R-=1;if(q||Y.autoRotate||F||W0||R>0)E=requestAnimationFrame(Y0)}B(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",wK);else wK();

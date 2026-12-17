(()=>{var t0=Object.create;var Jc=Object.defineProperty;var n0=Object.getOwnPropertyDescriptor;var i0=Object.getOwnPropertyNames;var s0=Object.getPrototypeOf,r0=Object.prototype.hasOwnProperty;var a0=i=>{throw TypeError(i)};var o0=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},oo=(i,e)=>{for(var t in e)Jc(i,t,{get:e[t],enumerable:!0})},l0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of i0(e))!r0.call(i,s)&&s!==t&&Jc(i,s,{get:()=>e[s],enumerable:!(n=n0(e,s))||n.enumerable});return i};var tf=(i,e,t)=>(t=i!=null?t0(s0(i)):{},l0(e||!i||!i.__esModule?Jc(t,"default",{value:i,enumerable:!0}):t,i));var Dr=(i,e,t)=>e.has(i)?a0("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);var cd=o0((yT,ld)=>{"use strict";var se={};se.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};se.localCName=se.generateIdentifier();se.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};se.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};se.getDescription=function(i){let e=se.splitSections(i);return e&&e[0]};se.getMediaSections=function(i){let e=se.splitSections(i);return e.shift(),e};se.matchPrefix=function(i,e){return se.splitLines(i).filter(t=>t.indexOf(e)===0)};se.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};se.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};se.parseIceOptions=function(i){return i.substring(14).split(" ")};se.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};se.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};se.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};se.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};se.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[s,...r]=t[n].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};se.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};se.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};se.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};se.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};se.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};se.getMid=function(i){let e=se.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};se.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};se.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:se.matchPrefix(i+e,"a=fingerprint:").map(se.parseFingerprint)}};se.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};se.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};se.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?se.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};se.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};se.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};se.getCryptoParameters=function(i,e){return se.matchPrefix(i+e,"a=crypto:").map(se.parseCryptoLine)};se.getIceParameters=function(i,e){let t=se.matchPrefix(i+e,"a=ice-ufrag:")[0],n=se.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};se.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};se.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=se.splitLines(i)[0].split(" ");e.profile=n[2];for(let r=3;r<n.length;r++){let a=n[r],o=se.matchPrefix(i,"a=rtpmap:"+a+" ")[0];if(o){let l=se.parseRtpMap(o),c=se.matchPrefix(i,"a=fmtp:"+a+" ");switch(l.parameters=c.length?se.parseFmtp(c[0]):{},l.rtcpFeedback=se.matchPrefix(i,"a=rtcp-fb:"+a+" ").map(se.parseRtcpFb),e.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}se.matchPrefix(i,"a=extmap:").forEach(r=>{e.headerExtensions.push(se.parseExtmap(r))});let s=se.matchPrefix(i,"a=rtcp-fb:* ").map(se.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(l=>l.type===a.type&&l.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),e};se.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=se.writeRtpMap(s),t+=se.writeFmtp(s),t+=se.writeRtcpFb(s)});let n=0;return e.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=se.writeExtmap(s)}),t};se.parseRtpEncodingParameters=function(i){let e=[],t=se.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=se.matchPrefix(i,"a=ssrc:").map(h=>se.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),a=r.length>0&&r[0].ssrc,o,l=se.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));l.length>0&&l[0].length>1&&l[0][0]===a&&(o=l[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:a,codecPayloadType:parseInt(h.parameters.apt,10)};a&&o&&(u.rtx={ssrc:o}),e.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&a&&e.push({ssrc:a});let c=se.matchPrefix(i,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(h=>{h.maxBitrate=c})),e};se.parseRtcpParameters=function(i){let e={},t=se.matchPrefix(i,"a=ssrc:").map(r=>se.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=se.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let s=se.matchPrefix(i,"a=rtcp-mux");return e.mux=s.length>0,e};se.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};se.parseMsid=function(i){let e,t=se.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=se.matchPrefix(i,"a=ssrc:").map(s=>se.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};se.parseSctpDescription=function(i){let e=se.parseMLine(i),t=se.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let s=se.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let r=se.matchPrefix(i,"a=sctpmap:");if(r.length>0){let a=r[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:n}}};se.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};se.generateSessionId=function(){return Math.random().toString().substr(2,22)};se.writeSessionBoilerplate=function(i,e,t){let n,s=e!==void 0?e:2;return i?n=i:n=se.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};se.getDirection=function(i,e){let t=se.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?se.getDirection(e):"sendrecv"};se.getKind=function(i){return se.splitLines(i)[0].split(" ")[0].substring(2)};se.isRejected=function(i){return i.split(" ",2)[1]==="0"};se.parseMLine=function(i){let t=se.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};se.parseOLine=function(i){let t=se.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};se.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=se.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof ld=="object"&&(ld.exports=se)});var Ff=0,Nh=1,Of=2;var Ts=1,zf=2,pr=3,gi=0,Kt=1,Gt=2,Es=0,mr=1,Uh=2,Fh=3,Oh=4,kf=5;var ws=100,Bf=101,Gf=102,Vf=103,Hf=104,Wf=200,qf=201,Xf=202,$f=203,zh=204,kh=205,Yf=206,jf=207,Zf=208,Jf=209,Kf=210,Qf=211,ep=212,tp=213,np=214,Fo=0,Oo=1,zo=2,er=3,ko=4,Bo=5,Go=6,Vo=7,Bh=0,ip=1,sp=2,Jn=0,Gh=1,Vh=2,Hh=3,Wh=4,qh=5,Xh=6,$h=7;var Yh=300,As=301,gr=302,vl=303,yl=304,Ii=1e3,fi=1001,Ho=1002,ln=1003,rp=1004;var va=1005;var Cn=1006,bl=1007;var Bi=1008;var Fn=1009,jh=1010,Zh=1011,xr=1012,Sl=1013,ai=1014,Kn=1015,qn=1016,Ml=1017,Tl=1018,Cs=1020,Jh=35902,Kh=35899,Qh=1021,eu=1022,oi=1023,Li=1026,Gi=1027,El=1028,wl=1029,rs=1030,Al=1031;var Cl=1033,ya=33776,ba=33777,Sa=33778,Ma=33779,Rl=35840,Pl=35841,Il=35842,Ll=35843,Dl=36196,Nl=37492,Ul=37496,Fl=37488,Ol=37489,Ta=37490,zl=37491,kl=37808,Bl=37809,Gl=37810,Vl=37811,Hl=37812,Wl=37813,ql=37814,Xl=37815,$l=37816,Yl=37817,jl=37818,Zl=37819,Jl=37820,Kl=37821,Ql=36492,ec=36494,tc=36495,nc=36283,ic=36284,Ea=36285,sc=36286;var Wr=2300,Wo=2301,No=2302,Mh=2303,Th=2400,Eh=2401,wh=2402;var ap=3200;var rc=0,op=1,Vi="",Zt="srgb",vs="srgb-linear",qr="linear",yt="srgb";var Uo=7680;var lp=519,cp=512,hp=513,up=514,tu=515,dp=516,fp=517,nu=518,iu=519,pp=35044;var su="300 es",jn=2e3,tr=2001;function c0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function h0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mp(){let i=Xr("canvas");return i.style.display="block",i}var nf={},nr=null;function ru(...i){let e="THREE."+i.shift();nr?nr("log",e,...i):console.log(e,...i)}function gp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=gp(i);let e="THREE."+i.shift();if(nr)nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=gp(i);let e="THREE."+i.shift();if(nr)nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Gr(...i){let e=i.join(" ");e in nf||(nf[e]=!0,je(...i))}function xp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _p={[Fo]:Fo,[zo]:Go,[ko]:ko,[er]:Bo,[Oo]:Oo,[Go]:zo,[Vo]:Vo,[Bo]:er},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kc=Math.PI/180,qo=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function u0(i,e){return(i%e+e)%e}function Qc(i,e,t){return(1-t)*i+t*e}function vp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function d0(i,e){if(e.constructor===Float32Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function f0(i,e){if(e.constructor===Float32Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var du=class du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var ce=du,Zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),x=Math.sin(b);g=Math.sin(g*b)/x,o=Math.sin(o*b)/x,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fu=class fu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fu.prototype.isVector3=!0;var F=fu,eh=new F,sf=new Zn,pu=class pu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],b=s[1],x=s[4],_=s[7],T=s[2],M=s[5],y=s[8];return r[0]=a*v+o*b+l*T,r[3]=a*m+o*x+l*M,r[6]=a*g+o*_+l*y,r[1]=c*v+h*b+u*T,r[4]=c*m+h*x+u*M,r[7]=c*g+h*_+u*y,r[2]=d*v+f*b+p*T,r[5]=d*m+f*x+p*M,r[8]=d*g+f*_+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(e,t)),this}rotate(e){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-e)),this}translate(e,t){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pu.prototype.isMatrix3=!0;var Ke=pu,th=new Ke,rf=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p0(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:rf,fromXYZ:af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:rf,fromXYZ:af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var mt=p0();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=Xr("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m0=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nh(s[a].image)):r.push(nh(s[a]))}else r=nh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var g0=0,ih=new F,Rn=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=Cn,a=Bi,o=oi,l=Fn,c=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=_r(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Yh;Rn.DEFAULT_ANISOTROPY=1;var mu=class mu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(f+1)/2,T=(g+1)/2,M=(h+d)/4,y=(u+v)/4,S=(p+m)/4;return x>_&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=y/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=S/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mu.prototype.isVector4=!0;var Nt=mu,$o=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends $o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _l=class _l{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _l().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(x0,e,_0)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Yi.crossVectors(n,Bn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Yi.crossVectors(n,Bn)),Yi.normalize(),lo.crossVectors(Bn,Yi),s[0]=Yi.x,s[4]=lo.x,s[8]=Bn.x,s[1]=Yi.y,s[5]=lo.y,s[9]=Bn.y,s[2]=Yi.z,s[6]=lo.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],b=n[3],x=n[7],_=n[11],T=n[15],M=s[0],y=s[4],S=s[8],R=s[12],C=s[1],P=s[5],O=s[9],k=s[13],I=s[2],z=s[6],X=s[10],B=s[14],ie=s[3],$=s[7],Q=s[11],q=s[15];return r[0]=a*M+o*C+l*I+c*ie,r[4]=a*y+o*P+l*z+c*$,r[8]=a*S+o*O+l*X+c*Q,r[12]=a*R+o*k+l*B+c*q,r[1]=h*M+u*C+d*I+f*ie,r[5]=h*y+u*P+d*z+f*$,r[9]=h*S+u*O+d*X+f*Q,r[13]=h*R+u*k+d*B+f*q,r[2]=p*M+v*C+m*I+g*ie,r[6]=p*y+v*P+m*z+g*$,r[10]=p*S+v*O+m*X+g*Q,r[14]=p*R+v*k+m*B+g*q,r[3]=b*M+x*C+_*I+T*ie,r[7]=b*y+x*P+_*z+T*$,r[11]=b*S+x*O+_*X+T*Q,r[15]=b*R+x*k+_*B+T*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],b=l*f-c*d,x=o*f-c*u,_=o*d-l*u,T=a*f-c*h,M=a*d-l*h,y=a*u-o*h;return t*(v*b-m*x+g*_)-n*(p*b-m*T+g*M)+s*(p*x-v*T+g*y)-r*(p*_-v*M+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],b=t*o-n*a,x=t*l-s*a,_=t*c-r*a,T=n*l-s*o,M=n*c-r*o,y=s*c-r*l,S=h*v-u*p,R=h*m-d*p,C=h*g-f*p,P=u*m-d*v,O=u*g-f*v,k=d*g-f*m,I=b*k-x*O+_*P+T*C-M*R+y*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return e[0]=(o*k-l*O+c*P)*z,e[1]=(s*O-n*k-r*P)*z,e[2]=(v*y-m*M+g*T)*z,e[3]=(d*M-u*y-f*T)*z,e[4]=(l*C-a*k-c*R)*z,e[5]=(t*k-s*C+r*R)*z,e[6]=(m*_-p*y-g*x)*z,e[7]=(h*y-d*_+f*x)*z,e[8]=(a*O-o*C+c*S)*z,e[9]=(n*C-t*O-r*S)*z,e[10]=(p*M-v*_+g*b)*z,e[11]=(u*_-h*M-f*b)*z,e[12]=(o*R-a*P-l*S)*z,e[13]=(t*P-n*R+s*S)*z,e[14]=(v*x-p*T-m*b)*z,e[15]=(h*T-u*x+d*b)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,v=a*h,m=a*u,g=o*u,b=l*c,x=l*h,_=l*u,T=n.x,M=n.y,y=n.z;return s[0]=(1-(v+g))*T,s[1]=(f+_)*T,s[2]=(p-x)*T,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(d+g))*M,s[6]=(m+b)*M,s[7]=0,s[8]=(p+x)*y,s[9]=(m-b)*y,s[10]=(1-(d+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=jn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===jn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===tr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===jn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===tr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_l.prototype.isMatrix4=!0;var Tt=_l,Bs=new F,ni=new Tt,x0=new F(0,0,0),_0=new F(1,1,1),Yi=new F,lo=new F,Bn=new F,of=new Tt,lf=new Zn,Di=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(of,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lf.setFromEuler(this),this.setFromQuaternion(lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v0=0,cf=new F,Gs=new Zn,Ei=new Tt,co=new F,Nr=new F,y0=new F,b0=new Zn,hf=new F(1,0,0),uf=new F(0,1,0),df=new F(0,0,1),ff={type:"added"},S0={type:"removed"},Vs={type:"childadded",child:null},sh={type:"childremoved",child:null},Ht=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Di,n=new Zn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Ke}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(hf,e)}rotateY(e){return this.rotateOnAxis(uf,e)}rotateZ(e){return this.rotateOnAxis(df,e)}translateOnAxis(e,t){return cf.copy(e).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hf,e)}translateY(e){return this.translateOnAxis(uf,e)}translateZ(e){return this.translateOnAxis(df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Nr,co,this.up):Ei.lookAt(co,Nr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ff),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S0),sh.child=e,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ff),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,b0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new F(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},M0={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},ho={h:0,s:0,l:0};function rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=u0(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rh(a,r,e+1/3),this.g=rh(a,r,e),this.b=rh(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=yp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return mt.workingToColorSpace(_n.copy(this),e),Math.round(ht(_n.r*255,0,255))*65536+Math.round(ht(_n.g*255,0,255))*256+Math.round(ht(_n.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Zt){mt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(ho);let n=Qc(ji.h,ho.h,t),s=Qc(ji.s,ho.s,t),r=Qc(ji.l,ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Le;Le.NAMES=yp;var rr=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new F,wi=new F,ah=new F,Ai=new F,Hs=new F,Ws=new F,pf=new F,oh=new F,lh=new F,ch=new F,hh=new Nt,uh=new Nt,dh=new Nt,Qi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),wi.subVectors(n,t),ah.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(wi),l=ii.dot(ah),c=wi.dot(wi),h=wi.dot(ah),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return hh.setScalar(0),uh.setScalar(0),dh.setScalar(0),hh.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,n),dh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hh,r.x),a.addScaledVector(uh,r.y),a.addScaledVector(dh,r.z),a}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),wi.subVectors(e,t),ii.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ii.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Ws.subVectors(r,n),oh.subVectors(e,n);let l=Hs.dot(oh),c=Ws.dot(oh);if(l<=0&&c<=0)return t.copy(n);lh.subVectors(e,s);let h=Hs.dot(lh),u=Ws.dot(lh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Hs,a);ch.subVectors(e,r);let f=Hs.dot(ch),p=Ws.dot(ch);if(p>=0&&f<=p)return t.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ws,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return pf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(pf,o);let g=1/(m+v+d);return a=v*g,o=d*g,t.copy(n).addScaledVector(Hs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),fo.subVectors(this.max,Ur),qs.subVectors(e.a,Ur),Xs.subVectors(e.b,Ur),$s.subVectors(e.c,Ur),Zi.subVectors(Xs,qs),Ji.subVectors($s,Xs),ps.subVectors(qs,$s);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-ps.z,ps.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,ps.z,0,-ps.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-ps.y,ps.x,0];return!fh(t,qs,Xs,$s,fo)||(t=[1,0,0,0,1,0,0,0,1],!fh(t,qs,Xs,$s,fo))?!1:(po.crossVectors(Zi,Ji),t=[po.x,po.y,po.z],fh(t,qs,Xs,$s,fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new F,new F,new F,new F,new F,new F,new F,new F],si=new F,uo=new mi,qs=new F,Xs=new F,$s=new F,Zi=new F,Ji=new F,ps=new F,Ur=new F,fo=new F,po=new F,ms=new F;function fh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xt=new F,mo=new ce,T0=0,Jt=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pp,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?au(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):d0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):f0(e,this.array)}};var jr=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zr=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},E0=new mi,Fr=new F,ph=new F,Ni=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):E0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(ph)),this.expandByPoint(Fr.copy(e.center).sub(ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},w0=0,Yn=new Tt,mh=new Ht,Ys=new F,Gn=new mi,Or=new mi,an=new F,Bt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(c0(e)?Zr:jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Gn.min,Or.min),Gn.expandByPoint(an),an.addVectors(Gn.max,Or.max),Gn.expandByPoint(an)):(Gn.expandByPoint(Or.min),Gn.expandByPoint(Or.max))}Gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(e,c),an.add(Ys)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new F,l[R]=new F;let h=new F,u=new F,d=new F,f=new ce,p=new ce,v=new ce,m=new F,g=new F;function b(R,C,P){c[R]=c[C]=c[P]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(O),o[R].add(m),o[C].add(m),o[P].add(m),l[R].add(g),l[C].add(g),l[P].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,C=x.length;R<C;++R){let P=x[R],O=P.start,k=P.count;for(let I=O,z=O+k;I<z;I+=3)b(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new F,T=new F,M=new F,y=new F;function S(R){M.fromBufferAttribute(s,R),y.copy(M);let C=o[R];_.copy(C),_.sub(M.multiplyScalar(M.dot(C))).normalize(),T.crossVectors(y,C);let O=T.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,O)}for(let R=0,C=n.count;R<C;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Jt(d,h,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gh=new F,A0=new F,C0=new Ke,ri=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gh.subVectors(n,t).cross(A0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||C0.getNormalMatrix(e),s=this.coplanarPoint(gh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},R0=0,Ui=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=mr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=kh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ri=new F,xh=new F,go=new F,xo=new F,Jr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xh.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(xh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(go),o=xo.dot(this.direction),l=-xo.dot(go),c=xo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xh).addScaledVector(go,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,b=n.y-a.y,x=n.z-a.z,_=Math.abs(l),T=Math.abs(c),M=Math.abs(h),y,S,R,C,P,O,k,I,z,X,B,ie;if(_>=T&&_>=M?(R=l,O=u,z=p,ie=g,l>=0?(y=c,S=h,C=d,P=f,k=v,I=m,X=b,B=x):(y=h,S=c,C=f,P=d,k=m,I=v,X=x,B=b)):T>=M?(R=c,O=d,z=v,ie=b,c>=0?(y=h,S=l,C=f,P=u,k=m,I=p,X=x,B=g):(y=l,S=h,C=u,P=f,k=p,I=m,X=g,B=x)):(R=h,O=f,z=m,ie=x,h>=0?(y=l,S=c,C=u,P=d,k=p,I=v,X=g,B=b):(y=c,S=l,C=d,P=u,k=v,I=p,X=b,B=g)),R===0)return null;let $=y/R,Q=S/R,q=1/R,re=C-$*O,Ae=P-Q*O,Y=k-$*z,oe=I-Q*z,ye=X-$*ie,Ie=B-Q*ie,xe=ye*oe-Ie*Y,We=re*Ie-Ae*ye,St=Y*Ae-oe*re;if(s){if(xe<0||We<0||St<0)return null}else if((xe<0||We<0||St<0)&&(xe>0||We>0||St>0))return null;let Xe=xe+We+St;if(Xe===0)return null;let nt=q*(xe*O+We*z+St*ie);return(Xe>0?nt<0:nt>0)?null:this.at(nt/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ar=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mf=new Tt,gs=new Jr,_o=new Ni,gf=new F,vo=new F,yo=new F,bo=new F,_h=new F,So=new F,xf=new F,Mo=new F,Rt=class extends Ht{constructor(e=new Bt,t=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(_h.fromBufferAttribute(u,e),a?So.addScaledVector(_h,h):So.addScaledVector(_h.sub(t),h))}t.add(So)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(_o.containsPoint(gs.origin)===!1&&(gs.intersectSphere(_o,gf)===null||gs.origin.distanceToSquared(gf)>(e.far-e.near)**2))&&(mf.copy(r).invert(),gs.copy(e.ray).applyMatrix4(mf),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,T=x;_<T;_+=3){let M=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);s=To(this,g,e,n,c,h,u,M,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let b=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);s=To(this,a,e,n,c,h,u,b,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,T=x;_<T;_+=3){let M=_,y=_+1,S=_+2;s=To(this,g,e,n,c,h,u,M,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let b=m,x=m+1,_=m+2;s=To(this,a,e,n,c,h,u,b,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function P0(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===gi,o),l===null)return null;Mo.copy(o),Mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mo);return c<t.near||c>t.far?null:{distance:c,point:Mo.clone(),object:i}}function To(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,vo),i.getVertexPosition(l,yo),i.getVertexPosition(c,bo);let h=P0(i,e,t,n,vo,yo,bo,xf);if(h){let u=new F;Qi.getBarycoord(xf,vo,yo,bo,u),s&&(h.uv=Qi.getInterpolatedAttribute(s,o,l,c,u,new ce)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,o,l,c,u,new ce)),a&&(h.normal=Qi.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Qi.getNormal(vo,yo,bo,d.normal),h.face=d,h.barycoord=u}return h}var Kr=class extends Rn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ln,h=ln,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var or=class extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new Tt,_f=new Tt,Eo=[],vf=new mi,I0=new Tt,zr=new Rt,kr=new Ni,Fi=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),vf.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),kr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),_f.multiplyMatrices(n,js),zr.matrixWorld=_f,zr.raycast(e,Eo);for(let a=0,o=Eo.length;a<o;a++){let l=Eo[a];l.instanceId=r,l.object=this,t.push(l)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,El,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new Ni,L0=new ce(.5,.5),wo=new F,es=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],b=r[12],x=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-p,T-b).normalize(),s[1].setComponents(c+a,f+h,g+p,T+b).normalize(),s[2].setComponents(c+o,f+u,g+v,T+x).normalize(),s[3].setComponents(c-o,f-u,g-v,T-x).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,g-m,T-_).normalize();else if(s[4].setComponents(c-l,f-d,g-m,T-_).normalize(),t===jn)s[5].setComponents(c+l,f+d,g+m,T+_).normalize();else if(t===tr)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=L0.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wo.x=s.normal.x>0?e.max.x:e.min.x,wo.y=s.normal.y>0?e.max.y:e.min.y,wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yf=new Tt,jo=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(yf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zo=class extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bf=new Tt,Ah=new Jr,Ao=new Ni,Co=new F,Qr=class extends Ht{constructor(e=new Bt,t=new Zo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;bf.copy(s).invert(),Ah.copy(e.ray).applyMatrix4(bf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,v=f;p<v;p++){let m=c.getX(p);Co.fromBufferAttribute(u,m),Sf(Co,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,v=f;p<v;p++)Co.fromBufferAttribute(u,p),Sf(Co,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sf(i,e,t,n,s,r,a){let o=Ah.distanceSqToPoint(i);if(o<t){let l=new F;Ah.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ea=class extends Rn{constructor(e=[],t=As,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oi=class extends Rn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends Rn{constructor(e,t,n=ai,s,r,a,o=ln,l=ln,c,h=Li,u=1){if(h!==Li&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ta=class extends zi{constructor(e,t=ai,n=As,s,r,a=ln,o=ln,l,c=Li){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},na=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ut=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function p(v,m,g,b,x,_,T,M,y,S,R){let C=_/y,P=T/S,O=_/2,k=T/2,I=M/2,z=y+1,X=S+1,B=0,ie=0,$=new F;for(let Q=0;Q<X;Q++){let q=Q*P-k;for(let re=0;re<z;re++){let Ae=re*C-O;$[v]=Ae*b,$[m]=q*x,$[g]=I,c.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[g]=M>0?1:-1,h.push($.x,$.y,$.z),u.push(re/y),u.push(1-Q/S),B+=1}}for(let Q=0;Q<S;Q++)for(let q=0;q<y;q++){let re=d+q+z*Q,Ae=d+q+z*(Q+1),Y=d+(q+1)+z*(Q+1),oe=d+(q+1)+z*Q;l.push(re,Ae,oe),l.push(Ae,Y,oe),ie+=6}o.addGroup(f,ie,R),f+=ie,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var lr=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vn=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],m=n/2,g=0;b(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function b(){let _=new F,T=new F,M=0,y=(t-e)/n;for(let S=0;S<=r;S++){let R=[],C=S/r,P=C*(t-e)+e;for(let O=0;O<=s;O++){let k=O/s,I=k*l+o,z=Math.sin(I),X=Math.cos(I);T.x=P*z,T.y=-C*n+m,T.z=P*X,u.push(T.x,T.y,T.z),_.set(z,y,X).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-C),R.push(p++)}v.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let C=v[R][S],P=v[R+1][S],O=v[R+1][S+1],k=v[R][S+1];(e>0||R!==0)&&(h.push(C,P,k),M+=3),(t>0||R!==r-1)&&(h.push(P,O,k),M+=3)}c.addGroup(g,M,0),g+=M}function x(_){let T=p,M=new ce,y=new F,S=0,R=_===!0?e:t,C=_===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let P=p;for(let O=0;O<=s;O++){let I=O/s*l+o,z=Math.cos(I),X=Math.sin(I);y.x=R*X,y.y=m*C,y.z=R*z,u.push(y.x,y.y,y.z),d.push(0,C,0),M.x=z*.5+.5,M.y=X*.5*C+.5,f.push(M.x,M.y),p++}for(let O=0;O<s;O++){let k=T+O,I=P+O;_===!0?h.push(I,I+1,k):h.push(I+1,I,k),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ki=class i extends vn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jo=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let x=new F,_=new F,T=new F;for(let M=0;M<t.length;M+=3)f(t[M+0],x),f(t[M+1],_),f(t[M+2],T),l(x,_,T,b)}function l(b,x,_,T){let M=T+1,y=[];for(let S=0;S<=M;S++){y[S]=[];let R=b.clone().lerp(_,S/M),C=x.clone().lerp(_,S/M),P=M-S;for(let O=0;O<=P;O++)O===0&&S===M?y[S][O]=R:y[S][O]=R.clone().lerp(C,O/P)}for(let S=0;S<M;S++)for(let R=0;R<2*(M-S)-1;R++){let C=Math.floor(R/2);R%2===0?(d(y[S][C+1]),d(y[S+1][C]),d(y[S][C])):(d(y[S][C+1]),d(y[S+1][C+1]),d(y[S+1][C]))}}function c(b){let x=new F;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(b),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let b=new F;for(let x=0;x<r.length;x+=3){b.x=r[x+0],b.y=r[x+1],b.z=r[x+2];let _=m(b)/2/Math.PI+.5,T=g(b)/Math.PI+.5;a.push(_,1-T)}p(),u()}function u(){for(let b=0;b<a.length;b+=6){let x=a[b+0],_=a[b+2],T=a[b+4],M=Math.max(x,_,T),y=Math.min(x,_,T);M>.9&&y<.1&&(x<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,x){let _=b*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function p(){let b=new F,x=new F,_=new F,T=new F,M=new ce,y=new ce,S=new ce;for(let R=0,C=0;R<r.length;R+=9,C+=6){b.set(r[R+0],r[R+1],r[R+2]),x.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),M.set(a[C+0],a[C+1]),y.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),T.copy(b).add(x).add(_).divideScalar(3);let P=m(T);v(M,C+0,b,P),v(y,C+2,x,P),v(S,C+4,_,P)}}function v(b,x,_,T){T<0&&b.x===1&&(a[x]=b.x-1),_.x===0&&_.z===0&&(a[x]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Tt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ko=class extends cr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Mf=new F,Tf=new F,vh=new ou,yh=new ou,bh=new ou,hr=class extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Tf.subVectors(s[0],s[1]).add(s[0]),c=Tf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),vh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,m),yh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,m),bh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),bh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(vh.calc(l),yh.calc(l),bh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ef(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function D0(i,e){let t=1-i;return t*t*e}function N0(i,e){return 2*(1-i)*i*e}function U0(i,e){return i*i*e}function Vr(i,e,t,n){return D0(i,e)+N0(i,t)+U0(i,n)}function F0(i,e){let t=1-i;return t*t*t*e}function O0(i,e){let t=1-i;return 3*t*t*i*e}function z0(i,e){return 3*(1-i)*i*i*e}function k0(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return F0(i,e)+O0(i,t)+z0(i,n)+k0(i,s)}var ia=class extends Vn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends Vn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y),Hr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends Vn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Vn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends Vn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Vn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y),Vr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ef(o,l.x,c.x,h.x,u.x),Ef(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},tl=Object.freeze({__proto__:null,ArcCurve:Ko,CatmullRomCurve3:hr,CubicBezierCurve:ia,CubicBezierCurve3:Qo,EllipseCurve:cr,LineCurve:sa,LineCurve3:el,QuadraticBezierCurve:ra,QuadraticBezierCurve3:aa,SplineCurve:oa}),nl=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new tl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ys=class extends nl{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sa(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ra(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ia(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new oa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new cr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bs=class extends ys{constructor(e){super(e),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ys().fromJSON(s))}return this}};function B0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=bp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=q0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return la(r,a,t,o,l,c,0),a}function bp(i,e,t,n,s){let r;if(s===ng(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=wf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=wf(a/n|0,i[a],i[a+1],r);return r&&ur(r,r.next)&&(ha(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ur(t,t.next)||kt(t.prev,t,t.next)===0)){if(ha(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function la(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Z0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?V0(i,n,s,r):G0(i)){e.push(l.i,i.i,c.i),ha(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=H0(Ss(i),e),la(i,e,t,n,s,r,2)):a===2&&W0(i,e,t,n,s,r):la(Ss(i),e,t,n,s,r,1);break}}}function G0(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Br(s,o,r,l,a,c,p.x,p.y)&&kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function V0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),g=Ch(f,p,e,t,n),b=Ch(v,m,e,t,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=g&&_&&_.z<=b;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Br(o,h,l,u,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Br(o,h,l,u,c,d,_.x,_.y)&&kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Br(o,h,l,u,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Br(o,h,l,u,c,d,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function H0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ur(n,s)&&Mp(n,t,t.next,s)&&ca(n,s)&&ca(s,n)&&(e.push(n.i,t.i,s.i),ha(t),ha(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function W0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Q0(a,o)){let l=Tp(a,o);a=Ss(a,a.next),l=Ss(l,l.next),la(a,e,t,n,s,r,0),la(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function q0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=bp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(K0(c))}s.sort(X0);for(let r=0;r<s.length;r++)t=$0(s[r],t);return t}function X0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $0(i,e){let t=Y0(i,e);if(!t)return e;let n=Tp(t,i);return Ss(n,n.next),Ss(t,t.next)}function Y0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ur(i,t))return t;do{if(ur(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Sp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ca(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&j0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function j0(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function Z0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ch(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,J0(s)}function J0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ch(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function K0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Br(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Sp(i,e,t,n,s,r,a,o)}function Q0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!eg(i,e)&&(ca(i,e)&&ca(e,i)&&tg(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||ur(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ur(i,e){return i.x===e.x&&i.y===e.y}function Mp(i,e,t,n){let s=Po(kt(i,e,t)),r=Po(kt(i,e,n)),a=Po(kt(t,n,i)),o=Po(kt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ro(i,t,e)||r===0&&Ro(i,n,e)||a===0&&Ro(t,i,n)||o===0&&Ro(t,e,n))}function Ro(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Po(i){return i>0?1:i<0?-1:0}function eg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Mp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ca(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function tg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Tp(i,e){let t=Rh(i.i,i.x,i.y),n=Rh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wf(i,e,t,n){let s=Rh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ng(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ph=class{static triangulate(e,t,n=2){return B0(e,t,n)}},_s=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Af(e),Cf(n,e);let a=e.length;t.forEach(Af);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Cf(n,t[l]);let o=Ph.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Af(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Cf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var dr=class i extends Bt{constructor(e=new bs([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:ig,x,_=!1,T,M,y,S;if(g){x=g.getSpacedPoints(h),_=!0,d=!1;let ne=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,ne),M=new F,y=new F,S=new F}d||(m=0,f=0,p=0,v=0);let R=o.extractPoints(c),C=R.shape,P=R.holes;if(!_s.isClockWise(C)){C=C.reverse();for(let ne=0,pe=P.length;ne<pe;ne++){let ue=P[ne];_s.isClockWise(ue)&&(P[ne]=ue.reverse())}}function k(ne){let ue=10000000000000001e-36,Pe=ne[0];for(let Te=1;Te<=ne.length;Te++){let st=Te%ne.length,Be=ne[st],ut=Be.x-Pe.x,dt=Be.y-Pe.y,_t=ut*ut+dt*dt,U=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Pe.x),Math.abs(Pe.y)),Wt=ue*U*U;if(_t<=Wt){ne.splice(st,1),Te--;continue}Pe=Be}}k(C),P.forEach(k);let I=P.length,z=C;for(let ne=0;ne<I;ne++){let pe=P[ne];C=C.concat(pe)}function X(ne,pe,ue){return pe||Ze("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(pe,ue)}let B=C.length;function ie(ne,pe,ue){let Pe,Te,st,Be=ne.x-pe.x,ut=ne.y-pe.y,dt=ue.x-ne.x,_t=ue.y-ne.y,U=Be*Be+ut*ut,Wt=Be*_t-ut*dt;if(Math.abs(Wt)>Number.EPSILON){let ct=Math.sqrt(U),Et=Math.sqrt(dt*dt+_t*_t),be=pe.x-ut/ct,Vt=pe.y+Be/ct,Ye=ue.x-_t/Et,Je=ue.y+dt/Et,A=((Ye-be)*_t-(Je-Vt)*dt)/(Be*_t-ut*dt);Pe=be+Be*A-ne.x,Te=Vt+ut*A-ne.y;let E=Pe*Pe+Te*Te;if(E<=2)return new ce(Pe,Te);st=Math.sqrt(E/2)}else{let ct=!1;Be>Number.EPSILON?dt>Number.EPSILON&&(ct=!0):Be<-Number.EPSILON?dt<-Number.EPSILON&&(ct=!0):Math.sign(ut)===Math.sign(_t)&&(ct=!0),ct?(Pe=-ut,Te=Be,st=Math.sqrt(U)):(Pe=Be,Te=ut,st=Math.sqrt(U/2))}return new ce(Pe/st,Te/st)}let $=[];for(let ne=0,pe=z.length,ue=pe-1,Pe=ne+1;ne<pe;ne++,ue++,Pe++)ue===pe&&(ue=0),Pe===pe&&(Pe=0),$[ne]=ie(z[ne],z[ue],z[Pe]);let Q=[],q,re=$.concat();for(let ne=0,pe=I;ne<pe;ne++){let ue=P[ne];q=[];for(let Pe=0,Te=ue.length,st=Te-1,Be=Pe+1;Pe<Te;Pe++,st++,Be++)st===Te&&(st=0),Be===Te&&(Be=0),q[Pe]=ie(ue[Pe],ue[st],ue[Be]);Q.push(q),re=re.concat(q)}let Ae;if(m===0)Ae=_s.triangulateShape(z,P);else{let ne=[],pe=[];for(let ue=0;ue<m;ue++){let Pe=ue/m,Te=f*Math.cos(Pe*Math.PI/2),st=p*Math.sin(Pe*Math.PI/2)+v;for(let Be=0,ut=z.length;Be<ut;Be++){let dt=X(z[Be],$[Be],st);We(dt.x,dt.y,-Te),Pe===0&&ne.push(dt)}for(let Be=0,ut=I;Be<ut;Be++){let dt=P[Be];q=Q[Be];let _t=[];for(let U=0,Wt=dt.length;U<Wt;U++){let ct=X(dt[U],q[U],st);We(ct.x,ct.y,-Te),Pe===0&&_t.push(ct)}Pe===0&&pe.push(_t)}}Ae=_s.triangulateShape(ne,pe)}let Y=Ae.length,oe=p+v;for(let ne=0;ne<B;ne++){let pe=d?X(C[ne],re[ne],oe):C[ne];_?(y.copy(T.normals[0]).multiplyScalar(pe.x),M.copy(T.binormals[0]).multiplyScalar(pe.y),S.copy(x[0]).add(y).add(M),We(S.x,S.y,S.z)):We(pe.x,pe.y,0)}for(let ne=1;ne<=h;ne++)for(let pe=0;pe<B;pe++){let ue=d?X(C[pe],re[pe],oe):C[pe];_?(y.copy(T.normals[ne]).multiplyScalar(ue.x),M.copy(T.binormals[ne]).multiplyScalar(ue.y),S.copy(x[ne]).add(y).add(M),We(S.x,S.y,S.z)):We(ue.x,ue.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){let pe=ne/m,ue=f*Math.cos(pe*Math.PI/2),Pe=p*Math.sin(pe*Math.PI/2)+v;for(let Te=0,st=z.length;Te<st;Te++){let Be=X(z[Te],$[Te],Pe);We(Be.x,Be.y,u+ue)}for(let Te=0,st=P.length;Te<st;Te++){let Be=P[Te];q=Q[Te];for(let ut=0,dt=Be.length;ut<dt;ut++){let _t=X(Be[ut],q[ut],Pe);_?We(_t.x,_t.y+x[h-1].y,x[h-1].x+ue):We(_t.x,_t.y,u+ue)}}}ye(),Ie();function ye(){let ne=s.length/3;if(d){let pe=0,ue=B*pe;for(let Pe=0;Pe<Y;Pe++){let Te=Ae[Pe];St(Te[2]+ue,Te[1]+ue,Te[0]+ue)}pe=h+m*2,ue=B*pe;for(let Pe=0;Pe<Y;Pe++){let Te=Ae[Pe];St(Te[0]+ue,Te[1]+ue,Te[2]+ue)}}else{for(let pe=0;pe<Y;pe++){let ue=Ae[pe];St(ue[2],ue[1],ue[0])}for(let pe=0;pe<Y;pe++){let ue=Ae[pe];St(ue[0]+B*h,ue[1]+B*h,ue[2]+B*h)}}n.addGroup(ne,s.length/3-ne,0)}function Ie(){let ne=s.length/3,pe=0;xe(z,pe),pe+=z.length;for(let ue=0,Pe=P.length;ue<Pe;ue++){let Te=P[ue];xe(Te,pe),pe+=Te.length}n.addGroup(ne,s.length/3-ne,1)}function xe(ne,pe){let ue=ne.length;for(;--ue>=0;){let Pe=ue,Te=ue-1;Te<0&&(Te=ne.length-1);for(let st=0,Be=h+m*2;st<Be;st++){let ut=B*st,dt=B*(st+1),_t=pe+Pe+ut,U=pe+Te+ut,Wt=pe+Te+dt,ct=pe+Pe+dt;Xe(_t,U,Wt,ct)}}}function We(ne,pe,ue){l.push(ne),l.push(pe),l.push(ue)}function St(ne,pe,ue){nt(ne),nt(pe),nt(ue);let Pe=s.length/3,Te=b.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);it(Te[0]),it(Te[1]),it(Te[2])}function Xe(ne,pe,ue,Pe){nt(ne),nt(pe),nt(Pe),nt(pe),nt(ue),nt(Pe);let Te=s.length/3,st=b.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);it(st[0]),it(st[1]),it(st[3]),it(st[1]),it(st[2]),it(st[3])}function nt(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function it(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new tl[s.type]().fromJSON(s)),new i(n,e.options)}},ig={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-u),new ce(d,1-p),new ce(v,1-g)]:[new ce(o,1-l),new ce(h,1-u),new ce(f,1-p),new ce(m,1-g)]}};function sg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ua=class i extends Jo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},da=class i extends Bt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,d=new ce,f=new F,p=new F,v=new F,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let b=0;b<=t;b++){let x=n+b*h*s,_=Math.sin(x),T=Math.cos(x);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*T,a.push(u.x,u.y,u.z),d.x=b/t,d.y=M/(e.length-1),o.push(d.x,d.y);let y=l[3*M+0]*_,S=l[3*M+1],R=l[3*M+0]*T;c.push(y,S,R)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let _=x+b*e.length,T=_,M=_+e.length,y=_+e.length+1,S=_+1;r.push(T,M,S),r.push(y,S,M)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Hn=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let b=g*d-a;for(let x=0;x<c;x++){let _=x*u-r;p.push(_,-b,0),v.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let x=b+c*g,_=b+c*(g+1),T=b+1+c*(g+1),M=b+1+c*g;f.push(x,_,M),f.push(_,T,M)}this.setIndex(f),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ts=class i extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new F,p=new ce;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let b=g+m,x=b,_=b+n+1,T=b+n+2,M=b+1;o.push(x,_,M),o.push(_,T,M)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ft=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let b=[],x=g/n,_=a+x*o,T=e*Math.cos(_),M=Math.sqrt(e*e-T*T),y=0;g===0&&a===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let R=S/t,C=s+R*r;u.x=-M*Math.cos(C),u.y=T,u.z=M*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(R+y,1-x),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let x=h[g][b+1],_=h[g][b],T=h[g+1][b],M=h[g+1][b+1];(g!==0||a>0)&&f.push(x,_,M),(g!==n-1||l<Math.PI)&&f.push(_,T,M)}this.setIndex(f),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fa=class i extends Bt{constructor(e=new aa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new ce,h=new F,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function v(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),b(),g()}function m(x){h=e.getPointAt(x/t,h);let _=a.normals[x],T=a.binormals[x];for(let M=0;M<=s;M++){let y=M/s*Math.PI*2,S=Math.sin(y),R=-Math.cos(y);l.x=R*_.x+S*T.x,l.y=R*_.y+S*T.y,l.z=R*_.z+S*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=t;x++)for(let _=1;_<=s;_++){let T=(s+1)*(x-1)+(_-1),M=(s+1)*x+(_-1),y=(s+1)*x+_,S=(s+1)*(x-1)+_;p.push(T,M,S),p.push(M,y,S)}}function b(){for(let x=0;x<=t;x++)for(let _=0;_<=s;_++)c.x=x/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new tl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rf(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Rf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Ep={clone:Rs,merge:yn},ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ag,this.fragmentShader=og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=rg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},il=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var sl=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eh:r=e,o=2*t-n;break;case wh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:a=e,l=2*n-t;break;case wh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,x=(-1-f)*m+(1.5+f)*v+.5*p,_=f*m-f*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+b*a[c+T]+x*a[l+T]+_*a[u+T];return r}},ol=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ll=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cl=class extends ns{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*d+p*2,b=u[g],x=u[g+1],_=e*d+p*2,T=h[_],M=h[_+1],y=cg(n,t,b,T,s);r[p]=wp(y,v,x,M,m)}return r}};function wp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=wp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=lg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zs(t,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zs(e.times,Array),values:Zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Io(e.settings)&&(n.settings={inTangents:Zs(e.settings.inTangents,Array),outTangents:Zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wr:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break;case Mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Io(this.settings)&&(Pf(this.settings.inTangents,e),Pf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Io(this.settings)&&(If(this.settings.inTangents,e),If(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&h0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===No,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function If(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Wo;var is=class extends Wn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Wr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="color";var ul=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="number";var dl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Wn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Wr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};fl.prototype.ValueTypeName="vector";var pl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ap=new pl,ml=class{constructor(e){this.manager=e!==void 0?e:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ga=class extends ma{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sh=new Tt,Lf=new F,Df=new F,gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lo=new F,Do=new Zn,di=new F,xa=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lo,Do,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Lo,Do,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new F,Nf=new ce,Uf=new ce,An=class extends xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,Nf,Uf),t.subVectors(Uf,Nf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ms=class extends xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ih=class extends gl{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Js=-90,Ks=1,fr=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Js,Ks,e,t);s.layers=this.layers,this.add(s);let r=new An(Js,Ks,e,t);r.layers=this.layers,this.add(r);let a=new An(Js,Ks,e,t);a.layers=this.layers,this.add(a);let o=new An(Js,Ks,e,t);o.layers=this.layers,this.add(o);let l=new An(Js,Ks,e,t);l.layers=this.layers,this.add(l);let c=new An(Js,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xl=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cu="\\[\\]\\.:\\/",hg=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",ug="[^"+cu.replace("\\.","")+"]",dg=/((?:WC+[\/:])*)/.source.replace("WC",hu),fg=/(WCOD+)?/.source.replace("WCOD",ug),pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),gg=new RegExp("^"+dg+fg+pg+mg+"$"),xg=["material","materials","bones","map"],Lh=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hg,"")}static parseTrackName(e){let t=gg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Lh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rS=new Float32Array(1);var gu=class gu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};gu.prototype.isMatrix2=!0;var Dh=gu;function uu(i,e,t,n){let s=_g(n);switch(t){case Qh:return i*e;case El:return i*e/s.components*s.byteLength;case wl:return i*e/s.components*s.byteLength;case rs:return i*e*2/s.components*s.byteLength;case Al:return i*e*2/s.components*s.byteLength;case eu:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case Cl:return i*e*4/s.components*s.byteLength;case ya:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Ll:return Math.max(i,16)*Math.max(e,8)/4;case Rl:case Il:return Math.max(i,8)*Math.max(e,8)/2;case Dl:case Nl:case Fl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Ta:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ql:case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ea:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _g(i){switch(i){case Fn:case jh:return{byteLength:1,components:1};case xr:case Zh:case qn:return{byteLength:2,components:1};case Ml:case Tl:return{byteLength:2,components:4};case ai:case Sl:case Kn:return{byteLength:4,components:1};case Jh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function jp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,_x=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Tx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ex=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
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
#endif`,Zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,n_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,h_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,u_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,p_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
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
}`,D_=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,N_=`#define DISTANCE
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
}`,U_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,k_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,W_=`#define MATCAP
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
}`,q_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,$_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Y_=`#define PHONG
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
}`,j_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Z_=`#define STANDARD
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
}`,J_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,K_=`#define TOON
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
}`,Q_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ev=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Ag,alphahash_pars_fragment:Cg,alphamap_fragment:Rg,alphamap_pars_fragment:Pg,alphatest_fragment:Ig,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Fg,begin_vertex:Og,beginnormal_vertex:zg,bsdfs:kg,iridescence_fragment:Bg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:qg,color_fragment:Xg,color_pars_fragment:$g,color_pars_vertex:Yg,color_vertex:jg,common:Zg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:Kg,displacementmap_vertex:Qg,emissivemap_fragment:ex,emissivemap_pars_fragment:tx,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ax,envmap_pars_vertex:ox,envmap_physical_pars_fragment:_x,envmap_vertex:lx,fog_vertex:cx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:dx,gradientmap_pars_fragment:fx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:vx,lights_toon_pars_fragment:yx,lights_phong_fragment:bx,lights_phong_pars_fragment:Sx,lights_physical_fragment:Mx,lights_physical_pars_fragment:Tx,lights_fragment_begin:Ex,lights_fragment_maps:wx,lights_fragment_end:Ax,lightprobes_pars_fragment:Cx,logdepthbuf_fragment:Rx,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Ux,map_particle_pars_fragment:Fx,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:zx,morphinstance_vertex:kx,morphcolor_vertex:Bx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Hx,normal_fragment_begin:Wx,normal_fragment_maps:qx,normal_pars_fragment:Xx,normal_pars_vertex:$x,normal_vertex:Yx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Zx,clearcoat_normal_fragment_maps:Jx,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:Qx,opaque_fragment:e_,packing:t_,premultiplied_alpha_fragment:n_,project_vertex:i_,dithering_fragment:s_,dithering_pars_fragment:r_,roughnessmap_fragment:a_,roughnessmap_pars_fragment:o_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:c_,shadowmap_vertex:h_,shadowmask_pars_fragment:u_,skinbase_vertex:d_,skinning_pars_vertex:f_,skinning_vertex:p_,skinnormal_vertex:m_,specularmap_fragment:g_,specularmap_pars_fragment:x_,tonemapping_fragment:__,tonemapping_pars_fragment:v_,transmission_fragment:y_,transmission_pars_fragment:b_,uv_pars_fragment:S_,uv_pars_vertex:M_,uv_vertex:T_,worldpos_vertex:E_,background_vert:w_,background_frag:A_,backgroundCube_vert:C_,backgroundCube_frag:R_,cube_vert:P_,cube_frag:I_,depth_vert:L_,depth_frag:D_,distance_vert:N_,distance_frag:U_,equirect_vert:F_,equirect_frag:O_,linedashed_vert:z_,linedashed_frag:k_,meshbasic_vert:B_,meshbasic_frag:G_,meshlambert_vert:V_,meshlambert_frag:H_,meshmatcap_vert:W_,meshmatcap_frag:q_,meshnormal_vert:X_,meshnormal_frag:$_,meshphong_vert:Y_,meshphong_frag:j_,meshphysical_vert:Z_,meshphysical_frag:J_,meshtoon_vert:K_,meshtoon_frag:Q_,points_vert:ev,points_frag:tv,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},we={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},_i={basic:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:yn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:yn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Le(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:yn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:yn([we.points,we.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:yn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:yn([we.common,we.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:yn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:yn([we.sprite,we.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:yn([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:yn([we.lights,we.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};_i.physical={uniforms:yn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var ac={r:0,b:0,g:0},av=new Tt,Zp=new Ke;Zp.set(-1,0,0,0,1,0,0,0,1);function ov(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let x=b.isScene===!0?b.background:null;if(x&&x.isTexture){let _=b.backgroundBlurriness>0;x=e.get(x,_)}return x}function p(b){let x=!1,_=f(b);_===null?m(a,o):_&&_.isColor&&(m(_,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,x){let _=f(x);_&&_.isCubeTexture?(c===void 0&&(c=new Rt(new Ut(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Rs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,M,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(x.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zp),c.material.toneMapped=mt.getTransfer(_.colorSpace)!==yt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Rt(new Hn(2,2),new In({name:"BackgroundMaterial",uniforms:Rs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=mt.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,x){b.getRGB(ac,lu(i)),t.buffers.color.setClear(ac.r,ac.g,ac.b,x,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),o=x,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:p,addToRenderList:v,dispose:g}}function lv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,O,k,I,z){let X=!1,B=u(P,I,k,O);r!==B&&(r=B,c(r.object)),X=f(P,I,k,z),X&&p(P,I,k,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(P,O,k,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,O,k,I){let z=I.wireframe===!0,X=n[O.id];X===void 0&&(X={},n[O.id]=X);let B=P.isInstancedMesh===!0?P.id:0,ie=X[B];ie===void 0&&(ie={},X[B]=ie);let $=ie[k.id];$===void 0&&($={},ie[k.id]=$);let Q=$[z];return Q===void 0&&(Q=d(l()),$[z]=Q),Q}function d(P){let O=[],k=[],I=[];for(let z=0;z<t;z++)O[z]=0,k[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:I,object:P,attributes:{},index:null}}function f(P,O,k,I){let z=r.attributes,X=O.attributes,B=0,ie=k.getAttributes();for(let $ in ie)if(ie[$].location>=0){let q=z[$],re=X[$];if(re===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(re=P.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function p(P,O,k,I){let z={},X=O.attributes,B=0,ie=k.getAttributes();for(let $ in ie)if(ie[$].location>=0){let q=X[$];q===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let re={};re.attribute=q,q&&q.data&&(re.data=q.data),z[$]=re,B++}r.attributes=z,r.attributesNum=B,r.index=I}function v(){let P=r.newAttributes;for(let O=0,k=P.length;O<k;O++)P[O]=0}function m(P){g(P,0)}function g(P,O){let k=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;k[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),z[P]!==O&&(i.vertexAttribDivisor(P,O),z[P]=O)}function b(){let P=r.newAttributes,O=r.enabledAttributes;for(let k=0,I=O.length;k<I;k++)O[k]!==P[k]&&(i.disableVertexAttribArray(k),O[k]=0)}function x(P,O,k,I,z,X,B){B===!0?i.vertexAttribIPointer(P,O,k,z,X):i.vertexAttribPointer(P,O,k,I,z,X)}function _(P,O,k,I){v();let z=I.attributes,X=k.getAttributes(),B=O.defaultAttributeValues;for(let ie in X){let $=X[ie];if($.location>=0){let Q=z[ie];if(Q===void 0&&(ie==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),ie==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let q=Q.normalized,re=Q.itemSize,Ae=e.get(Q);if(Ae===void 0)continue;let Y=Ae.buffer,oe=Ae.type,ye=Ae.bytesPerElement,Ie=oe===i.INT||oe===i.UNSIGNED_INT||Q.gpuType===Sl;if(Q.isInterleavedBufferAttribute){let xe=Q.data,We=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,St=Q.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Xe=0;Xe<$.locationSize;Xe++)g($.location+Xe,xe.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Xe=0;Xe<$.locationSize;Xe++)m($.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Xe=0;Xe<$.locationSize;Xe++)x($.location+Xe,re/$.locationSize,oe,q,We*ye,(St+re/$.locationSize*Xe)*ye,Ie)}else{if(Q.isInstancedBufferAttribute){for(let xe=0;xe<$.locationSize;xe++)g($.location+xe,Q.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xe=0;xe<$.locationSize;xe++)m($.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let xe=0;xe<$.locationSize;xe++)x($.location+xe,re/$.locationSize,oe,q,re*ye,re/$.locationSize*xe*ye,Ie)}}else if(B!==void 0){let q=B[ie];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv($.location,q);break;case 3:i.vertexAttrib3fv($.location,q);break;case 4:i.vertexAttrib4fv($.location,q);break;default:i.vertexAttrib1fv($.location,q)}}}}b()}function T(){R();for(let P in n){let O=n[P];for(let k in O){let I=O[k];for(let z in I){let X=I[z];for(let B in X)h(X[B].object),delete X[B];delete I[z]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let k in O){let I=O[k];for(let z in I){let X=I[z];for(let B in X)h(X[B].object),delete X[B];delete I[z]}}delete n[P.id]}function y(P){for(let O in n){let k=n[O];for(let I in k){let z=k[I];if(z[P.id]===void 0)continue;let X=z[P.id];for(let B in X)h(X[B].object),delete X[B];delete z[P.id]}}}function S(P){for(let O in n){let k=n[O],I=P.isInstancedMesh===!0?P.id:0,z=k[I];if(z!==void 0){for(let X in z){let B=z[X];for(let ie in B)h(B[ie].object),delete B[ie];delete z[X]}delete k[I],Object.keys(k).length===0&&delete n[O]}}}function R(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function cv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==oi&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Fn&&y!==Kn&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:_,maxSamples:T,samples:M}}function uv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ri,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,x=b*4,_=g.clippingState||null;l.value=_,_=h(p,d,x,f);for(let T=0;T!==x;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,_=f;x!==v;++x,_+=4)a.copy(u[x]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Ca=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ut(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Es});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===Bi&&(t.minFilter=Cn),new fr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Cp=256,dv=3,fv=20,Jp=256,Kp=16,pv=3,mv=new F,gv=new Le,lc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fr(1,10,null),this._boxMesh=new Rt(new Ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=mv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(gv));let m=new fr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cp,vp(e))}_fromTexture(e,t){e.mapping===As||e.mapping===gr?this._setSize(e.image.length===0?Cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rp(e,!1,!1),n=Math.log2(e)-dv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===As||e.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=_v());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-pv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Jp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Rp(i,e,t){return new Ca(i,{minFilter:Bi,generateMipmaps:e,type:qn,colorSpace:vs,depthBuffer:t})}function Ra(i,e,t){return new In({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Kt,blending:Es,depthTest:!1,depthWrite:!1})}function xv(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _v(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vv(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Pp(){return Ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ip(){return Ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===vl||f===yl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Ca(p.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===vl||f===yl,v=f===As||f===gr;if(p||v){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new lc(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return p&&b&&b.height>0||v&&b&&l(b)?(n===null&&(n=new lc(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===vl?d.mapping=As:f===yl&&(d.mapping=gr),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function bv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gr("WebGLRenderer: "+n+" extension not supported."),s}}}function Sv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=v!==null?v.array.length:m.array.length/3-1,x=m.count>=65535?Zr:jr,_=new x(Math.ceil(b/3)*6,1),T=_.array;if(v!==null){let y=v.array;g=v.version;for(let S=0,R=0;S<b;S+=3){let C=y[S+0],P=y[S+1],O=y[S+2];T[R++]=C,T[R++]=P,T[R++]=P,T[R++]=O,T[R++]=O,T[R++]=C}}else{g=m.version;for(let y=0,S=0;y<b;y+=3){let R=y+0,C=y+1,P=y+2;T[S++]=R,T[S++]=C,T[S++]=C,T[S++]=P,T[S++]=P,T[S++]=R}}_.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,_)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Mv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Tv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ev(i,e,t){let n=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;f===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*T*4*u),y=new $r(M,_,T,u);y.type=Kn,y.needsUpdate=!0;let S=x*4;for(let C=0;C<u;C++){let P=m[C],O=g[C],k=b[C],I=_*T*4*C;for(let z=0;z<P.count;z++){let X=z*S;f===!0&&(s.fromBufferAttribute(P,z),M[I+X+0]=s.x,M[I+X+1]=s.y,M[I+X+2]=s.z,M[I+X+3]=0),p===!0&&(s.fromBufferAttribute(O,z),M[I+X+4]=s.x,M[I+X+5]=s.y,M[I+X+6]=s.z,M[I+X+7]=0),v===!0&&(s.fromBufferAttribute(k,z),M[I+X+8]=s.x,M[I+X+9]=s.y,M[I+X+10]=s.z,M[I+X+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new ce(_,T)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Av={[Gh]:"LINEAR_TONE_MAPPING",[Vh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Wh]:"ACES_FILMIC_TONE_MAPPING",[Xh]:"AGX_TONE_MAPPING",[$h]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function Cv(i,e,t,n,s,r){let a=new Pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Bt;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let u=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Rt(h,u),f=new Ms(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,b=null,x=[],_=!1;this.setSize=function(T,M){a.setSize(T,M),o!==null&&o.setSize(T,M),l!==null&&l.setSize(T,M);for(let y=0;y<x.length;y++){let S=x[y];S.setSize&&S.setSize(T,M)}},this.setEffects=function(T){x=T,_=x.length>0&&x[0].isRenderPass===!0;let M=a.width,y=a.height;x.length>0&&o===null&&(o=new Pn(M,y,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(M,y,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&x.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new zi(M,y),r===!0&&(c.format=Gi,c.type=Cs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<x.length;R++){let C=x[R];C.setSize&&C.setSize(M,y),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,M){if(m||T.toneMapping===Jn&&x.length===0)return!1;if(b=M,M!==null){let y=M.width,S=M.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return _===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Jn,!0},this.hasRenderPass=function(){return _},this.end=function(T,M){T.toneMapping=g,m=!0;let y=a,S=o;for(let R=0;R<x.length;R++){let C=x[R];C.enabled!==!1&&(C.render(T,S,y,M),C.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,u.defines={},mt.getTransfer(p)===yt&&(u.defines.SRGB_TRANSFER="");let R=Av[v];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(b),T.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Qp=new Rn,em=new zi(1,1),tm=new ta(1),nm=new $r,im=new Yo,sm=new ea,Lp=[],Dp=[],Np=new Float32Array(16),Up=new Float32Array(9),Fp=new Float32Array(4);function yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lp[s];if(r===void 0&&(r=new Float32Array(s),Lp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hc(i,e){let t=Dp[e];t===void 0&&(t=new Int32Array(e),Dp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Fp.set(n),i.uniformMatrix2fv(this.addr,!1,Fp),en(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Up.set(n),i.uniformMatrix3fv(this.addr,!1,Up),en(t,n)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Np.set(n),i.uniformMatrix4fv(this.addr,!1,Np),en(t,n)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function uc(i){return i.version===0&&(i.compareFunction=iu,i.needsUpdate=!0),i}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uc(em):r=Qp,t.setTexture2D(e||r,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||im,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uc(tm):r=sm,t.setTextureCube(e||r,s)}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nm,s)}function Yv(i){switch(i){case 5126:return Rv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return zv;case 35669:case 35673:return kv;case 5125:return Bv;case 36294:return Gv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return $v}}function jv(i,e){i.uniform1fv(this.addr,e)}function Zv(i,e){let t=yr(e,this.size,2);i.uniform2fv(this.addr,t)}function Jv(i,e){let t=yr(e,this.size,3);i.uniform3fv(this.addr,t)}function Kv(i,e){let t=yr(e,this.size,4);i.uniform4fv(this.addr,t)}function Qv(i,e){let t=yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ey(i,e){let t=yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ty(i,e){let t=yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ny(i,e){i.uniform1iv(this.addr,e)}function iy(i,e){i.uniform2iv(this.addr,e)}function sy(i,e){i.uniform3iv(this.addr,e)}function ry(i,e){i.uniform4iv(this.addr,e)}function ay(i,e){i.uniform1uiv(this.addr,e)}function oy(i,e){i.uniform2uiv(this.addr,e)}function ly(i,e){i.uniform3uiv(this.addr,e)}function cy(i,e){i.uniform4uiv(this.addr,e)}function hy(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uc(em):a=Qp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function uy(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||im,r[a])}function dy(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uc(tm):a=sm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function fy(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nm,r[a])}function py(i){switch(i){case 5126:return jv;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return Qv;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return ay;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}var vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}},yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=py(t.type)}},bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function Op(i,e){i.seq.push(e),i.map[e.id]=e}function my(i,e,t){let n=i.name,s=n.length;for(xu.lastIndex=0;;){let r=xu.exec(n),a=xu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Op(t,c===void 0?new vu(o,i,e):new yu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new bu(o),Op(t,u)),t=u}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);my(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function zp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gy=37297,xy=0;function _y(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kp=new Ke;function vy(i){mt._getMatrix(kp,mt.workingColorSpace,i);let e=`mat3( ${kp.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_y(i.getShaderSource(e),o)}else return r}function yy(i,e){let t=vy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var by={[Gh]:"Linear",[Vh]:"Reinhard",[Hh]:"Cineon",[Wh]:"ACESFilmic",[Xh]:"AgX",[$h]:"Neutral",[qh]:"Custom"};function Sy(i,e){let t=by[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oc=new F;function My(){mt.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ty(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Ey(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Aa(i){return i!==""}function Gp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(i){return i.replace(Ay,Cy)}function Cy(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Su(t)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(i){return i.replace(Ry,Py)}function Py(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Iy={[Ts]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function Ly(i){return Iy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dy={[gr]:"ENVMAP_MODE_REFRACTION"};function Ny(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uy={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[ip]:"ENVMAP_BLENDING_MIX",[sp]:"ENVMAP_BLENDING_ADD"};function Fy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Uy[i.combine]||"ENVMAP_BLENDING_NONE"}function Oy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ly(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ny(t),u=Fy(t),d=Ty(t),f=Ey(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Aa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Aa).join(`
`),m.length>0&&(m+=`
`)):(v=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),m=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?lt.tonemapping_pars_fragment:"",t.toneMapping!==Jn?Sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,yy("linearToOutputTexel",t.outputColorSpace),My(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),a=Su(a),a=Gp(a,t),a=Vp(a,t),o=Su(o),o=Gp(o,t),o=Vp(o,t),a=Hp(a),o=Hp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+v+a,x=g+m+o,_=zp(s,s.VERTEX_SHADER,b),T=zp(s,s.FRAGMENT_SHADER,x);s.attachShader(p,_),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(_)||"",k=s.getShaderInfoLog(T)||"",I=P.trim(),z=O.trim(),X=k.trim(),B=!0,ie=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,T);else{let $=Bp(s,_,"vertex"),Q=Bp(s,T,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+$+`
`+Q)}else I!==""?je("WebGLProgram: Program Info Log:",I):(z===""||X==="")&&(ie=!1);ie&&(C.diagnostics={runnable:B,programLog:I,vertexShader:{log:z,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(_),s.deleteShader(T),y=new vr(s,p),S=wy(s,p)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,gy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var zy=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tu(e),t.set(e,n)),n}},Tu=class{constructor(e){this.id=zy++,this.code=e,this.usedTimes=0}};function ky(i){return i===rs||i===Ta||i===Ea}function By(i,e,t,n,s,r){let a=new Yr,o=new Mu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,R,C,P,O){let k=C.fog,I=P.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||z,X),ie=d[y.type],$=n.precision;y.precision!==null&&($=n.getMaxPrecision(y.precision),$!==y.precision&&je("WebGLProgram.getParameters:",y.precision,"not supported, using",$,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=Q!==void 0?Q.length:0,re=0;I.morphAttributes.position!==void 0&&(re=1),I.morphAttributes.normal!==void 0&&(re=2),I.morphAttributes.color!==void 0&&(re=3);let Ae,Y,oe,ye;if(ie){let Ee=_i[ie];Ae=Ee.vertexShader,Y=Ee.fragmentShader}else{Ae=y.vertexShader,Y=y.fragmentShader;let Ee=o.getVertexShaderStage(y),Mt=o.getFragmentShaderStage(y);o.update(y,Ee,Mt),oe=Ee.id,ye=Mt.id}let Ie=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),We=P.isInstancedMesh===!0,St=P.isBatchedMesh===!0,Xe=!!y.map,nt=!!y.matcap,it=!!B,ne=it&&B.isPMREMTexture===!0,pe=!!y.aoMap,ue=!!y.lightMap,Pe=!!y.bumpMap&&y.wireframe===!1,Te=!!y.normalMap,st=!!y.displacementMap,Be=!!y.emissiveMap,ut=!!y.metalnessMap,dt=!!y.roughnessMap,_t=y.anisotropy>0,U=y.clearcoat>0,Wt=y.diffuseRoughness>0,ct=y.dispersion>0,Et=y.retroreflectivity>0,be=y.iridescence>0,Vt=y.sheen>0,Ye=y.transmission>0,Je=_t&&!!y.anisotropyMap,A=U&&!!y.clearcoatMap,E=U&&!!y.clearcoatNormalMap,H=U&&!!y.clearcoatRoughnessMap,ae=Wt&&!!y.diffuseRoughnessMap,te=be&&!!y.iridescenceMap,de=be&&!!y.iridescenceThicknessMap,Se=Vt&&!!y.sheenColorMap,J=Vt&&!!y.sheenRoughnessMap,K=!!y.specularMap,me=!!y.specularColorMap,L=!!y.specularIntensityMap,ee=Ye&&!!y.transmissionMap,Z=Ye&&!!y.thicknessMap,ge=!!y.gradientMap,he=!!y.alphaMap,fe=y.alphaTest>0,Ge=!!y.alphaHash,at=!!y.extensions,le=Jn;y.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(le=i.toneMapping);let $e=ne?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,rt={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:Ae,fragmentShader:Y,defines:y.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:$,batching:St,batchingColor:St&&P._colorsTexture!==null,instancing:We,instancingColor:We&&P.instanceColor!==null,instancingMorph:We&&P.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Xe,matcap:nt,envMap:it,envMapMode:it&&B.mapping,envMapPMREM:ne,envMapMaxLod:ne?$e.length-1:null,envMapSize:ne?$e[0].width:null,aoMap:pe,lightMap:ue,bumpMap:Pe,normalMap:Te,displacementMap:st,emissiveMap:Be,normalMapObjectSpace:Te&&y.normalMapType===op,normalMapTangentSpace:Te&&y.normalMapType===rc,packedNormalMap:Te&&y.normalMapType===rc&&ky(y.normalMap.format),metalnessMap:ut,roughnessMap:dt,anisotropy:_t,anisotropyMap:Je,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Wt,diffuseRoughnessMap:ae,dispersion:ct,retroreflection:Et,iridescence:be,iridescenceMap:te,iridescenceThicknessMap:de,sheen:Vt,sheenColorMap:Se,sheenRoughnessMap:J,specularMap:K,specularColorMap:me,specularIntensityMap:L,transmission:Ye,transmissionMap:ee,thicknessMap:Z,gradientMap:ge,opaque:y.transparent===!1&&y.blending===mr&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:fe,alphaHash:Ge,combine:y.combine,mapUv:Xe&&f(y.map.channel),aoMapUv:pe&&f(y.aoMap.channel),lightMapUv:ue&&f(y.lightMap.channel),bumpMapUv:Pe&&f(y.bumpMap.channel),normalMapUv:Te&&f(y.normalMap.channel),displacementMapUv:st&&f(y.displacementMap.channel),emissiveMapUv:Be&&f(y.emissiveMap.channel),metalnessMapUv:ut&&f(y.metalnessMap.channel),roughnessMapUv:dt&&f(y.roughnessMap.channel),anisotropyMapUv:Je&&f(y.anisotropyMap.channel),clearcoatMapUv:A&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:K&&f(y.specularMap.channel),specularColorMapUv:me&&f(y.specularColorMap.channel),specularIntensityMapUv:L&&f(y.specularIntensityMap.channel),transmissionMapUv:ee&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:he&&f(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||_t),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Xe||he),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Xe&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:Be&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Gt,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:at&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&y.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function v(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function b(y){let S=d[y.type],R;if(S){let C=_i[S];R=Ep.clone(C.uniforms)}else R=y.uniforms;return R}function x(y,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new Oy(i,S,y,s),c.push(R),h.set(S,R)),R}function _(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:b,acquireProgram:x,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:M}}function Gy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,m,g){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=v,b.renderOrder=d.renderOrder,b.z=m,b.group=g),e++,b}function l(d,f,p,v,m,g,b){b.reversedDepth===!0&&(m=-m);let x=o(d,f,p,v,m,g);p.transmission>0?n.push(x):p.transparent===!0?s.push(x):t.push(x)}function c(d,f,p,v,m,g){let b=o(d,f,p,v,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||Vy),n.length>1&&n.sort(f||qp),s.length>1&&s.sort(f||qp)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Hy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xp,i.set(n,[a])):s>=r.length?(a=new Xp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Le};break;case"SpotLight":t={position:new F,direction:new F,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function qy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xy=0;function $y(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yy(i){let e=new Wy,t=qy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Tt,a=new Tt;function o(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,b=0,x=0,_=0,T=0,M=0,y=0,S=0,R=0,C=0;c.sort($y);for(let O=0,k=c.length;O<k;O++){let I=c[O],z=I.color,X=I.intensity,B=I.distance,ie=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===rs?ie=I.shadow.map.texture:ie=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*X,u+=z.g*X,d+=z.b*X;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],X);C++}else if(I.isSunLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,q=t.get(I);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=ie;let re=Q.getViewportCount();for(let Ae=0;Ae<re;Ae++)n.sunShadowMatrix[v+Ae]=Q.getMatrix(Ae),n.sunShadowCascade[v+Ae]=Q._cascadeData[Ae];v+=re,p++}n.sun[f]=$,f++}else if(I.isDirectionalLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,q=t.get(I);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=$,m++}else if(I.isSpotLight){let $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(z).multiplyScalar(X),$.distance=B,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[b]=$;let Q=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,Q.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[b]=Q.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.spotShadow[b]=q,n.spotShadowMap[b]=ie,y++}b++}else if(I.isRectAreaLight){let $=e.get(I);$.color.copy(z).multiplyScalar(X),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=$,x++}else if(I.isPointLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let Q=I.shadow,q=t.get(I);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,q.shadowCameraNear=Q.camera.near,q.shadowCameraFar=Q.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=ie,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=$,g++}else if(I.isHemisphereLight){let $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(X),$.groundColor.copy(I.groundColor).multiplyScalar(X),n.hemi[_]=$,_++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==b||P.rectAreaLength!==x||P.hemiLength!==_||P.numSunShadows!==p||P.numDirectionalShadows!==T||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==S||P.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=x,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=b,P.rectAreaLength=x,P.hemiLength=_,P.numSunShadows=p,P.numDirectionalShadows=T,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=S,P.numLightProbes=C,n.version=Xy++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let b=0,x=c.length;b<x;b++){let _=c[b];if(_.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function $p(i){let e=new Yy(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $p(i),e.set(s,[o])):r>=a.length?(o=new $p(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ky=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Qy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Yp=new Tt,wa=new F,_u=new F;function eb(i,e,t){let n=new es,s=new ce,r=new ce,a=new Nt,o=new sl,l=new rl,c={},h=t.maxTextureSize,u={[gi]:Kt,[Kt]:gi,[Gt]:Gt},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Zy,fragmentShader:Jy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Bt;p.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Rt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(M,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===zf&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Es),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=g!==this.type;k&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=M.length;I<z;I++){let X=M[I],B=X.shadow;if(B===void 0){je("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ie=B.getFrameExtents();s.multiply(ie),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,B.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=$,B.map===null||k===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===pr){if(X.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Pn(s.x,s.y,{format:rs,type:qn,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new zi(s.x,s.y,Kn),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Li,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ln,B.map.depthTexture.magFilter=ln}else X.isPointLight?(B.map=new Ca(s.x),B.map.depthTexture=new ta(s.x,ai)):(B.map=new Pn(s.x,s.y),B.map.depthTexture=new zi(s.x,s.y,ai)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Li,this.type===Ts?(B.map.depthTexture.compareFunction=$?nu:tu,B.map.depthTexture.minFilter=Cn,B.map.depthTexture.magFilter=Cn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ln,B.map.depthTexture.magFilter=ln);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,S);let q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let re=0;re<Q;re++){let Ae=B.getCamera(re);if(X.isPointLight){let Y=B.camera,oe=B.matrix,ye=X.distance||Y.far;ye!==Y.far&&(Y.far=ye,Y.updateProjectionMatrix()),wa.setFromMatrixPosition(X.matrixWorld),Y.position.copy(wa),_u.copy(Y.position),_u.add(Ky[re]),Y.up.copy(Qy[re]),Y.lookAt(_u),Y.updateMatrixWorld(),oe.makeTranslation(-wa.x,-wa.y,-wa.z),Yp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Yp,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,re),i.clear();else{re===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(re);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=B.getFrustum(re),_(y,S,Ae,X,q,this.type)}B.isPointLightShadow!==!0&&this.type===pr&&b(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,C,P)};function b(M,y){let S=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Pn(s.x,s.y,{format:rs,type:qn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(y,null,S,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(y,null,S,f,v,null)}function x(M,y,S,R){let C=null,P=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)C=P;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=C.uuid,k=y.uuid,I=c[O];I===void 0&&(I={},c[O]=I);let z=I[k];z===void 0&&(z=C.clone(),I[k]=z,y.addEventListener("dispose",T)),C=z}if(C.visible=y.visible,C.wireframe=y.wireframe,R===pr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=S}return C}function _(M,y,S,R,C,P){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===pr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let I=e.update(M),z=M.material;if(Array.isArray(z)){let X=I.groups;for(let B=0,ie=X.length;B<ie;B++){let $=X[B],Q=z[$.materialIndex];if(Q&&Q.visible){let q=x(M,Q,R,P);M.onBeforeShadow(i,M,y,S,I,q,$),i.renderBufferDirect(S,null,I,q,M,$),M.onAfterShadow(i,M,y,S,I,q,$)}}}else if(z.visible){let X=x(M,z,R,P);M.onBeforeShadow(i,M,y,S,I,X,null),i.renderBufferDirect(S,null,I,X,M,null),M.onAfterShadow(i,M,y,S,I,X,null)}}let k=M.children;for(let I=0,z=k.length;I<z;I++)_(k[I],y,S,R,C,P)}function T(M){M.target.removeEventListener("dispose",T);for(let S in c){let R=c[S],C=M.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function tb(i,e){function t(){let L=!1,ee=new Nt,Z=null,ge=new Nt(0,0,0,0);return{setMask:function(he){Z!==he&&!L&&(i.colorMask(he,he,he,he),Z=he)},setLocked:function(he){L=he},setClear:function(he,fe,Ge,at,le){le===!0&&(he*=at,fe*=at,Ge*=at),ee.set(he,fe,Ge,at),ge.equals(ee)===!1&&(i.clearColor(he,fe,Ge,at),ge.copy(ee))},reset:function(){L=!1,Z=null,ge.set(-1,0,0,0)}}}function n(){let L=!1,ee=!1,Z=null,ge=null,he=null;return{setReversed:function(fe){if(ee!==fe){let Ge=e.get("EXT_clip_control");fe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ee=fe;let at=he;he=null,this.setClear(at)}},getReversed:function(){return ee},setTest:function(fe){fe?xe(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(fe){Z!==fe&&!L&&(i.depthMask(fe),Z=fe)},setFunc:function(fe){if(ee&&(fe=_p[fe]),ge!==fe){switch(fe){case Fo:i.depthFunc(i.NEVER);break;case Oo:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=fe}},setLocked:function(fe){L=fe},setClear:function(fe){he!==fe&&(he=fe,ee&&(fe=1-fe),i.clearDepth(fe))},reset:function(){L=!1,Z=null,ge=null,he=null,ee=!1}}}function s(){let L=!1,ee=null,Z=null,ge=null,he=null,fe=null,Ge=null,at=null,le=null;return{setTest:function($e){L||($e?xe(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function($e){ee!==$e&&!L&&(i.stencilMask($e),ee=$e)},setFunc:function($e,rt,Ee){(Z!==$e||ge!==rt||he!==Ee)&&(i.stencilFunc($e,rt,Ee),Z=$e,ge=rt,he=Ee)},setOp:function($e,rt,Ee){(fe!==$e||Ge!==rt||at!==Ee)&&(i.stencilOp($e,rt,Ee),fe=$e,Ge=rt,at=Ee)},setLocked:function($e){L=$e},setClear:function($e){le!==$e&&(i.clearStencil($e),le=$e)},reset:function(){L=!1,ee=null,Z=null,ge=null,he=null,fe=null,Ge=null,at=null,le=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,b=null,x=null,_=null,T=null,M=null,y=null,S=new Le(0,0,0),R=0,C=!1,P=null,O=null,k=null,I=null,z=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ie=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec($)[1]),B=ie>=1):$.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=ie>=2);let Q=null,q={},re=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),Y=new Nt().fromArray(re),oe=new Nt().fromArray(Ae);function ye(L,ee,Z,ge){let he=new Uint8Array(4),fe=i.createTexture();i.bindTexture(L,fe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<Z;Ge++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(ee+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return fe}let Ie={};Ie[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(er),Pe(!1),Te(Nh),xe(i.CULL_FACE),pe(Es);function xe(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function We(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function St(L,ee){return d[L]!==ee?(i.bindFramebuffer(L,ee),d[L]=ee,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ee),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Xe(L,ee){let Z=p,ge=!1;if(L){Z=f.get(ee),Z===void 0&&(Z=[],f.set(ee,Z));let he=L.textures;if(Z.length!==he.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ge=he.length;fe<Ge;fe++)Z[fe]=i.COLOR_ATTACHMENT0+fe;Z.length=he.length,ge=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ge=!0);ge&&i.drawBuffers(Z)}function nt(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let it={[ws]:i.FUNC_ADD,[Bf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};it[Vf]=i.MIN,it[Hf]=i.MAX;let ne={[Wf]:i.ZERO,[qf]:i.ONE,[Xf]:i.SRC_COLOR,[zh]:i.SRC_ALPHA,[Kf]:i.SRC_ALPHA_SATURATE,[Zf]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[$f]:i.ONE_MINUS_SRC_COLOR,[kh]:i.ONE_MINUS_SRC_ALPHA,[Jf]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[Qf]:i.CONSTANT_COLOR,[ep]:i.ONE_MINUS_CONSTANT_COLOR,[tp]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(L,ee,Z,ge,he,fe,Ge,at,le,$e){if(L===Es){m===!0&&(We(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),L!==kf){if(L!==g||$e!==C){if((b!==ws||T!==ws)&&(i.blendEquation(i.FUNC_ADD),b=ws,T=ws),$e)switch(L){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uh:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",L);break}else switch(L){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fh:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",L);break}x=null,_=null,M=null,y=null,S.set(0,0,0),R=0,g=L,C=$e}return}he=he||ee,fe=fe||Z,Ge=Ge||ge,(ee!==b||he!==T)&&(i.blendEquationSeparate(it[ee],it[he]),b=ee,T=he),(Z!==x||ge!==_||fe!==M||Ge!==y)&&(i.blendFuncSeparate(ne[Z],ne[ge],ne[fe],ne[Ge]),x=Z,_=ge,M=fe,y=Ge),(at.equals(S)===!1||le!==R)&&(i.blendColor(at.r,at.g,at.b,le),S.copy(at),R=le),g=L,C=!1}function ue(L,ee){L.side===Gt?We(i.CULL_FACE):xe(i.CULL_FACE);let Z=L.side===Kt;ee&&(Z=!Z),Pe(Z),L.blending===mr&&L.transparent===!1?pe(Es):pe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ge=L.stencilWrite;o.setTest(ge),ge&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Be(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function Te(L){L!==Ff?(xe(i.CULL_FACE),L!==O&&(L===Nh?i.cullFace(i.BACK):L===Of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),O=L}function st(L){L!==k&&(B&&i.lineWidth(L),k=L)}function Be(L,ee,Z){L?(xe(i.POLYGON_OFFSET_FILL),(I!==ee||z!==Z)&&(I=ee,z=Z,a.getReversed()&&(ee=-ee,Z=-Z),i.polygonOffset(ee,Z))):We(i.POLYGON_OFFSET_FILL)}function ut(L){L?xe(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function dt(L){L===void 0&&(L=i.TEXTURE0+X-1),Q!==L&&(i.activeTexture(L),Q=L)}function _t(L,ee,Z){Z===void 0&&(Q===null?Z=i.TEXTURE0+X-1:Z=Q);let ge=q[Z];ge===void 0&&(ge={type:void 0,texture:void 0},q[Z]=ge),(ge.type!==L||ge.texture!==ee)&&(Q!==Z&&(i.activeTexture(Z),Q=Z),i.bindTexture(L,ee||Ie[L]),ge.type=L,ge.texture=ee)}function U(){let L=q[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Et(){try{i.texSubImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function be(){try{i.texSubImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Je(){try{i.texStorage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function A(){try{i.texStorage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function E(){try{i.texImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function H(){try{i.texImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function ae(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function te(L,ee){u[L]!==ee&&(i.pixelStorei(L,ee),u[L]=ee)}function de(L){Y.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function Se(L){oe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),oe.copy(L))}function J(L,ee){let Z=c.get(ee);Z===void 0&&(Z=new WeakMap,c.set(ee,Z));let ge=Z.get(L);ge===void 0&&(ge=i.getUniformBlockIndex(ee,L.name),i.uniformBlockBinding(ee,ge,ge),Z.set(L,ge))}function K(L,ee,Z){let he=c.get(ee).get(L);l[he]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,Z),l[he]=Z)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,q={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,b=null,x=null,_=null,T=null,M=null,y=null,S=new Le(0,0,0),R=0,C=!1,P=null,O=null,k=null,I=null,z=null,Y.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:We,bindFramebuffer:St,drawBuffers:Xe,useProgram:nt,setBlending:pe,setMaterial:ue,setFlipSided:Pe,setCullFace:Te,setLineWidth:st,setPolygonOffset:Be,setScissorTest:ut,activeTexture:dt,bindTexture:_t,unbindTexture:U,compressedTexImage2D:Wt,compressedTexImage3D:ct,texImage2D:E,texImage3D:H,pixelStorei:te,getParameter:ae,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:Je,texStorage3D:A,texSubImage2D:Et,texSubImage3D:be,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Ye,scissor:de,viewport:Se,reset:me}}function nb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,E){return m?new OffscreenCanvas(A,E):Xr("canvas")}function b(A,E,H){let ae=1,te=Je(A);if((te.width>H||te.height>H)&&(ae=H/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let de=Math.floor(ae*te.width),Se=Math.floor(ae*te.height);d===void 0&&(d=g(de,Se));let J=E?g(de,Se):d;return J.width=de,J.height=Se,J.getContext("2d").drawImage(A,0,0,de,Se),je("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+Se+")."),J}else return"data"in A&&je("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function x(A){return A.generateMipmaps}function _(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,E,H,ae,te,de=!1){if(A!==null){if(i[A]!==void 0)return i[A];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Se;ae&&(Se=e.get("EXT_texture_norm16"),Se||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&Se&&(J=Se.R16_EXT),H===i.SHORT&&Se&&(J=Se.R16_SNORM_EXT)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),E===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&Se&&(J=Se.RG16_EXT),H===i.SHORT&&Se&&(J=Se.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_SHORT&&Se&&(J=Se.RGB16_EXT),H===i.SHORT&&Se&&(J=Se.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),E===i.RGBA){let K=de?qr:mt.getTransfer(te);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=K===yt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Se&&(J=Se.RGBA16_EXT),H===i.SHORT&&Se&&(J=Se.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(A,E){let H;return A?E===null||E===ai||E===Cs?H=i.DEPTH24_STENCIL8:E===Kn?H=i.DEPTH32F_STENCIL8:E===xr&&(H=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ai||E===Cs?H=i.DEPTH_COMPONENT24:E===Kn?H=i.DEPTH_COMPONENT32F:E===xr&&(H=i.DEPTH_COMPONENT16),H}function S(A,E){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==ln&&A.minFilter!==Cn?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function R(A){let E=new WeakRef(A);n.get(A).__ref=E,p.add(E),v.register(A,E,E)}function C(A){let E=n.get(A).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function P(A){k(A.target)}function O(A){I(A.target)}function k(A){A.removeEventListener("dispose",P),C(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function I(A){A.removeEventListener("dispose",O),C(A),ie(A)}function z(){for(let A of p){let E=A.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):k(E))}p.clear(),u.clear()}function X(A){let E=n.get(A);if(E.__webglInit===void 0)return;let H=A.source,ae=f.get(H);if(ae){let te=ae[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&B(A),Object.keys(ae).length===0&&f.delete(H)}n.remove(A)}function B(A){let E=n.get(A);i.deleteTexture(E.__webglTexture);let H=A.source,ae=f.get(H);delete ae[E.__cacheKey],a.memory.textures--}function ie(A){let E=n.get(A);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&k(H),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let de=0;de<E.__webglFramebuffer[te].length;de++)i.deleteFramebuffer(E.__webglFramebuffer[te][de]);else i.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)i.deleteFramebuffer(E.__webglFramebuffer[te]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ae=A.textures;for(let te=0,de=ae.length;te<de;te++){let Se=n.get(ae[te]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(ae[te])}n.remove(A)}let $=0;function Q(){$=0}function q(){return $}function re(A){$=A}function Ae(){let A=$;return A>=s.maxTextures&&je("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,A}function Y(A){let E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.mipmapsAutoUpdate),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function oe(A,E){let H=n.get(A);if(A.isVideoTexture&&Vt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ae=A.image;if(ae===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(H,A,E);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function ye(A,E){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ue(H,A,E);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function Ie(A,E){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ue(H,A,E);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function xe(A,E){let H=n.get(A);if(A.version>0&&H.__version!==A.version){Pe(H,A,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}let We={[Ii]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},St={[ln]:i.NEAREST,[rp]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[bl]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Xe={[cp]:i.NEVER,[iu]:i.ALWAYS,[hp]:i.LESS,[tu]:i.LEQUAL,[up]:i.EQUAL,[nu]:i.GEQUAL,[dp]:i.GREATER,[fp]:i.NOTEQUAL};function nt(A,E){if(E.type===Kn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Cn||E.magFilter===bl||E.magFilter===va||E.magFilter===Bi||E.minFilter===Cn||E.minFilter===bl||E.minFilter===va||E.minFilter===Bi)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,We[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,We[E.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,We[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,St[E.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,St[E.minFilter]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Xe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ln||E.minFilter!==va&&E.minFilter!==Bi||E.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function it(A,E){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",P),R(E));let ae=E.source,te=f.get(ae);te===void 0&&(te={},f.set(ae,te));let de=Y(E);if(de!==A.__cacheKey){te[de]===void 0&&(te[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),te[de].usedTimes++;let Se=te[A.__cacheKey];Se!==void 0&&(te[A.__cacheKey].usedTimes--,Se.usedTimes===0&&B(E)),A.__cacheKey=de,A.__webglTexture=te[de].texture}return H}function ne(A,E,H){return Math.floor(Math.floor(A/H)/E)}function pe(A,E,H,ae){let de=A.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,ae,E.data);else{de.sort((L,ee)=>L.start-ee.start);let Se=0;for(let L=1;L<de.length;L++){let ee=de[Se],Z=de[L],ge=ee.start+ee.count,he=ne(Z.start,E.width,4),fe=ne(ee.start,E.width,4);Z.start<=ge+1&&he===fe&&ne(Z.start+Z.count-1,E.width,4)===he?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++Se,de[Se]=Z)}de.length=Se+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let L=0,ee=de.length;L<ee;L++){let Z=de[L],ge=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),fe=ge%E.width,Ge=Math.floor(ge/E.width),at=he,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,fe,Ge,at,le,H,ae,E.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ue(A,E,H){let ae=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=i.TEXTURE_3D);let te=it(A,E),de=E.source;t.bindTexture(ae,A.__webglTexture,i.TEXTURE0+H);let Se=n.get(de);if(de.version!==Se.__version||te===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let le=mt.getPrimaries(mt.workingColorSpace),$e=E.colorSpace===Vi?null:mt.getPrimaries(E.colorSpace),rt=E.colorSpace===Vi||le===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let K=b(E.image,!1,s.maxTextureSize);K=Ye(E,K);let me=r.convert(E.format,E.colorSpace),L=r.convert(E.type),ee=M(E.internalFormat,me,L,E.normalized,E.colorSpace,E.isVideoTexture);nt(ae,E);let Z,ge=E.mipmaps,he=E.isVideoTexture!==!0,fe=Se.__version===void 0||te===!0,Ge=de.dataReady,at=S(E,K);if(E.isDepthTexture)ee=y(E.format===Gi,E.type),fe&&(he?t.texStorage2D(i.TEXTURE_2D,1,ee,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,ee,K.width,K.height,0,me,L,null));else if(E.isDataTexture)if(ge.length>0){he&&fe&&t.texStorage2D(i.TEXTURE_2D,at,ee,ge[0].width,ge[0].height);for(let le=0,$e=ge.length;le<$e;le++)Z=ge[le],he?Ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,me,L,Z.data):t.texImage2D(i.TEXTURE_2D,le,ee,Z.width,Z.height,0,me,L,Z.data);E.generateMipmaps=!1}else he?(fe&&t.texStorage2D(i.TEXTURE_2D,at,ee,K.width,K.height),Ge&&pe(E,K,me,L)):t.texImage2D(i.TEXTURE_2D,0,ee,K.width,K.height,0,me,L,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,ee,ge[0].width,ge[0].height,K.depth);for(let le=0,$e=ge.length;le<$e;le++)if(Z=ge[le],E.format!==oi)if(me!==null)if(he){if(Ge)if(E.layerUpdates.size>0){let rt=uu(Z.width,Z.height,E.format,E.type);for(let Ee of E.layerUpdates){let Mt=Z.data.subarray(Ee*rt/Z.data.BYTES_PER_ELEMENT,(Ee+1)*rt/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ee,Z.width,Z.height,1,me,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,K.depth,me,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,ee,Z.width,Z.height,K.depth,0,Z.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,K.depth,me,L,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,ee,Z.width,Z.height,K.depth,0,me,L,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&fe&&t.texStorage2D(i.TEXTURE_2D,at,ee,ge[0].width,ge[0].height);for(let le=0,$e=ge.length;le<$e;le++)Z=ge[le],E.format!==oi?me!==null?he?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,me,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,le,ee,Z.width,Z.height,0,Z.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,me,L,Z.data):t.texImage2D(i.TEXTURE_2D,le,ee,Z.width,Z.height,0,me,L,Z.data)}else if(E.isDataArrayTexture)if(he){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,ee,K.width,K.height,K.depth),Ge)if(E.layerUpdates.size>0){let le=uu(K.width,K.height,E.format,E.type);for(let $e of E.layerUpdates){let rt=K.data.subarray($e*le/K.data.BYTES_PER_ELEMENT,($e+1)*le/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,K.width,K.height,1,me,L,rt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,me,L,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,K.width,K.height,K.depth,0,me,L,K.data);else if(E.isData3DTexture)he?(fe&&t.texStorage3D(i.TEXTURE_3D,at,ee,K.width,K.height,K.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,me,L,K.data)):t.texImage3D(i.TEXTURE_3D,0,ee,K.width,K.height,K.depth,0,me,L,K.data);else if(E.isFramebufferTexture){if(fe)if(he)t.texStorage2D(i.TEXTURE_2D,at,ee,K.width,K.height);else{let le=K.width,$e=K.height;for(let rt=0;rt<at;rt++)t.texImage2D(i.TEXTURE_2D,rt,ee,le,$e,0,me,L,null),le>>=1,$e>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),K.parentNode!==le){le.appendChild(K),u.add(E),le.onpaint=$e=>{let rt=$e.changedElements;for(let Ee of u)rt.includes(Ee.image)&&(Ee.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let rt=i.RGBA,Ee=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,rt,Ee,Mt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(he&&fe){let le=Je(ge[0]);t.texStorage2D(i.TEXTURE_2D,at,ee,le.width,le.height)}for(let le=0,$e=ge.length;le<$e;le++)Z=ge[le],he?Ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,me,L,Z):t.texImage2D(i.TEXTURE_2D,le,ee,me,L,Z);E.generateMipmaps=!1}else if(he){if(fe){let le=Je(K);t.texStorage2D(i.TEXTURE_2D,at,ee,le.width,le.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,L,K)}else t.texImage2D(i.TEXTURE_2D,0,ee,me,L,K);x(E)&&E.mipmapsAutoUpdate===!0&&_(ae),Se.__version=de.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Pe(A,E,H){if(E.image.length!==6)return;let ae=it(A,E),te=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let de=n.get(te);if(te.version!==de.__version||ae===!0){t.activeTexture(i.TEXTURE0+H);let Se=mt.getPrimaries(mt.workingColorSpace),J=E.colorSpace===Vi?null:mt.getPrimaries(E.colorSpace),K=E.colorSpace===Vi||Se===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let me=E.isCompressedTexture||E.image[0].isCompressedTexture,L=E.image[0]&&E.image[0].isDataTexture,ee=[];for(let Ee=0;Ee<6;Ee++)!me&&!L?ee[Ee]=b(E.image[Ee],!0,s.maxCubemapSize):ee[Ee]=L?E.image[Ee].image:E.image[Ee],ee[Ee]=Ye(E,ee[Ee]);let Z=ee[0],ge=r.convert(E.format,E.colorSpace),he=r.convert(E.type),fe=M(E.internalFormat,ge,he,E.normalized,E.colorSpace),Ge=E.isVideoTexture!==!0,at=de.__version===void 0||ae===!0,le=te.dataReady,$e=S(E,Z);nt(i.TEXTURE_CUBE_MAP,E);let rt;if(E.isDepthTexture){if(fe=y(E.format===Gi,E.type),at)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,Z.width,Z.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,Z.width,Z.height,0,ge,he,null)}else if(me){Ge&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,fe,Z.width,Z.height);for(let Ee=0;Ee<6;Ee++){rt=ee[Ee].mipmaps;for(let Mt=0;Mt<rt.length;Mt++){let sn=rt[Mt];E.format!==oi?ge!==null?Ge?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,0,0,sn.width,sn.height,ge,sn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,fe,sn.width,sn.height,0,sn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,0,0,sn.width,sn.height,ge,he,sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,fe,sn.width,sn.height,0,ge,he,sn.data)}}}else{if(rt=E.mipmaps,Ge&&at){rt.length>0&&$e++;let Ee=Je(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,fe,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(L){Ge?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ee[Ee].width,ee[Ee].height,ge,he,ee[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,ee[Ee].width,ee[Ee].height,0,ge,he,ee[Ee].data);for(let Mt=0;Mt<rt.length;Mt++){let Xi=rt[Mt].image[Ee].image;Ge?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,0,0,Xi.width,Xi.height,ge,he,Xi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,fe,Xi.width,Xi.height,0,ge,he,Xi.data)}}else{Ge?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ge,he,ee[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,ge,he,ee[Ee]);for(let Mt=0;Mt<rt.length;Mt++){let sn=rt[Mt];Ge?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,0,0,ge,he,sn.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,fe,ge,he,sn.image[Ee])}}}x(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),de.__version=te.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Te(A,E,H,ae,te,de){let Se=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=M(H.internalFormat,Se,J,H.normalized,H.colorSpace),me=n.get(E),L=n.get(H);if(L.__renderTarget=E,!me.__hasExternalTextures){let ee=Math.max(1,E.width>>de),Z=Math.max(1,E.height>>de);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,de,K,ee,Z,E.depth,0,Se,J,null):t.texImage2D(te,de,K,ee,Z,0,Se,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,te,L.__webglTexture,0,Et(E)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,te,L.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(A,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){let ae=E.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,de=y(E.stencilBuffer,te),Se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),de,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),de,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,de,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,A)}else{let ae=E.textures;for(let te=0;te<ae.length;te++){let de=ae[te],Se=r.convert(de.format,de.colorSpace),J=r.convert(de.type),K=M(de.internalFormat,Se,J,de.normalized,de.colorSpace);be(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),K,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(A,E,H){let ae=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(E.depthTexture);te.__renderTarget=E;let de=ae?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||de.width!==E.width||de.height!==E.height)&&(de.width=E.width,de.height=E.height,E.depthTexture.needsUpdate=!0),ae?xe(E.depthTexture,0):oe(E.depthTexture,0);let Se=te.__webglTexture,J=Et(E),K=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,me=E.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Li)be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,K,Se,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,K,Se,0);else if(E.depthTexture.format===Gi)be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,K,Se,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,K,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(A){let E=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let ae=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ae}if(A.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)Be(E.__webglFramebuffer[ae],A,ae);else A.texture.mipmaps.length>0?Be(E.__webglFramebuffer[0],A,0):Be(E.__webglFramebuffer,A,0);else if(H){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=i.createRenderbuffer(),st(E.__webglDepthbuffer[ae],A,!1);else{let te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,de)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),st(E.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(A,E,H){let ae=n.get(A);E!==void 0&&Te(ae.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ut(A)}function _t(A){let E=A.texture,H=n.get(A),ae=n.get(E);A.addEventListener("dispose",O),R(A);let te=A.textures,de=A.isWebGLCubeRenderTarget===!0,Se=te.length>1;if(Se||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=E.version,a.memory.textures++),de){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<E.mipmaps.length;K++)H.__webglFramebuffer[J][K]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Se)for(let J=0,K=te.length;J<K;J++){let me=n.get(te[J]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&be(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let K=te[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let me=r.convert(K.format,K.colorSpace),L=r.convert(K.type),ee=M(K.internalFormat,me,L,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Z=Et(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,ee,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),st(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),nt(i.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Te(H.__webglFramebuffer[J][K],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Te(H.__webglFramebuffer[J],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);x(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let J=0,K=te.length;J<K;J++){let me=te[J],L=n.get(me),ee=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,L.__webglTexture),nt(ee,me),Te(H.__webglFramebuffer,A,me,i.COLOR_ATTACHMENT0+J,ee,0),x(me)&&_(ee)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ae.__webglTexture),nt(J,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Te(H.__webglFramebuffer[K],A,E,i.COLOR_ATTACHMENT0,J,K);else Te(H.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,J,0);x(E)?_(J):E.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ut(A)}function U(A){let E=A.textures;for(let H=0,ae=E.length;H<ae;H++){let te=E[H];if(x(te)&&te.mipmapsAutoUpdate===!0){let de=T(A),Se=n.get(te).__webglTexture;t.bindTexture(de,Se),_(de),t.unbindTexture()}}}let Wt=[];function ct(A){if(A.samples>0){if(be(A)===!1){let E=A.textures,H=A.width,ae=A.height,te=i.COLOR_BUFFER_BIT,de=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(A),J=E.length>1;if(J)for(let me=0;me<E.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let me=0;me<E.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[me]);let L=n.get(E[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,H,ae,0,0,H,ae,te,i.NEAREST),l===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Wt.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<E.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,Se.__webglColorRenderbuffer[me]);let L=n.get(E[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Et(A){return Math.min(s.maxSamples,A.samples)}function be(A){let E=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Vt(A){let E=a.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function Ye(A,E){let H=A.colorSpace,ae=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==vs&&H!==Vi&&(mt.getTransfer(H)===yt?(ae!==oi||te!==Fn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",H)),E}function Je(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ae,this.resetTextureUnits=Q,this.getTextureUnits=q,this.setTextureUnits=re,this.setTexture2D=oe,this.setTexture2DArray=ye,this.setTexture3D=Ie,this.setTextureCube=xe,this.rebindTextures=dt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=be,this.dispose=z}function ib(i,e){function t(n,s=Vi){let r,a=mt.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===Zh)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===Sl)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===eu)return i.RGB;if(n===oi)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===Cl)return i.RGBA_INTEGER;if(n===ya||n===ba||n===Sa||n===Ma)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Pl||n===Il||n===Ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Ta||n===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Nl)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return r.COMPRESSED_R11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Bl||n===Gl||n===Vl||n===Hl||n===Wl||n===ql||n===Xl||n===$l||n===Yl||n===jl||n===Zl||n===Jl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===ec||n===tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===Ea||n===sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rb=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:sb,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Eu,g={},b=t.getContextAttributes(),x=null,_=null,T=[],M=[],y=new ce,S=null,R=null,C=new An;C.viewport=new Nt;let P=new An;P.viewport=new Nt;let O=[C,P],k=new xl,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=T[Y];return oe===void 0&&(oe=new sr,T[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=T[Y];return oe===void 0&&(oe=new sr,T[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=T[Y];return oe===void 0&&(oe=new sr,T[Y]=oe),oe.getHandSpace()};function X(Y){let oe=M.indexOf(Y.inputSource);if(oe===-1)return;let ye=T[oe];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,c||a),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ie);for(let Y=0;Y<T.length;Y++){let oe=M[Y];oe!==null&&(M[Y]=null,T[Y].disconnect(oe))}I=null,z=null,m.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(x),f=null,d=null,u=null,s=null,_=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ie=null,xe=null;b.depth&&(xe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=b.stencil?Gi:Li,Ie=b.stencil?Cs:ai);let We={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Pn(d.textureWidth,d.textureHeight,{format:oi,type:Fn,depthTexture:new zi(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Pn(f.framebufferWidth,f.framebufferHeight,{format:oi,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(Y){for(let oe=0;oe<Y.removed.length;oe++){let ye=Y.removed[oe],Ie=M.indexOf(ye);Ie>=0&&(M[Ie]=null,T[Ie].disconnect(ye))}for(let oe=0;oe<Y.added.length;oe++){let ye=Y.added[oe],Ie=M.indexOf(ye);if(Ie===-1){for(let We=0;We<T.length;We++)if(We>=M.length){M.push(ye),Ie=We;break}else if(M[We]===null){M[We]=ye,Ie=We;break}if(Ie===-1)break}let xe=T[Ie];xe&&xe.connect(ye)}}function $(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let oe=Y.near,ye=Y.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),k.near=P.near=C.near=oe,k.far=P.far=C.far=ye,(I!==k.near||z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,z=k.far),k.layers.mask=Y.layers.mask|6,C.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;let Ie=Y.parent,xe=k.cameras;$(k,Ie);for(let We=0;We<xe.length;We++)$(xe[We],Ie);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,k,Ie)};function Q(Y,oe,ye){ye===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=qo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Y){return g[Y]};let q=null;function re(Y,oe){if(h=oe.getViewerPose(c||a),p=oe,h!==null){let ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ie=!1;ye.length!==k.cameras.length&&(k.cameras.length=0,Ie=!0);for(let Xe=0;Xe<ye.length;Xe++){let nt=ye[Xe],it=null;if(f!==null)it=f.getViewport(nt);else{let pe=u.getViewSubImage(d,nt);it=pe.viewport,Xe===0&&(e.setRenderTargetTextures(_,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(_))}let ne=O[Xe];ne===void 0&&(ne=new An,ne.layers.enable(Xe),ne.viewport=new Nt,O[Xe]=ne),ne.matrix.fromArray(nt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(nt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(it.x,it.y,it.width,it.height),Xe===0&&(k.matrix.copy(ne.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ie===!0&&k.cameras.push(ne)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Xe=u.getDepthInformation(ye[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Xe=0;Xe<ye.length;Xe++){let nt=ye[Xe].camera;if(nt){let it=g[nt];it||(it=new na,g[nt]=it);let ne=u.getCameraImage(nt);it.sourceTexture=ne}}}}for(let ye=0;ye<T.length;ye++){let Ie=M[ye],xe=T[ye];Ie!==null&&xe!==void 0&&xe.update(Ie,oe,c||a)}q&&q(Y,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let Ae=new jp;Ae.setAnimationLoop(re),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},ab=new Tt,rm=new Ke;rm.set(-1,0,0,0,1,0,0,0,1);function ob(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,lu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,x,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,x):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Kt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Kt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),x=b.envMap,_=b.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(ab.makeRotationFromEuler(_)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=x*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Kt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lb(i,e,t,n){let s={},r={};function a(b,x){let _=x.program;n.uniformBlockBinding(b,_,s[b.id])}function o(b,x){let _=s[b.id];_===void 0&&(p(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",m));let T=x.program;n.updateUBOMapping(b,T);let M=e.render.frame;r[b.id]!==M&&(c(b),r[b.id]=M)}function l(b){let x=i.createBuffer(),_=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function c(b){let x=s[b.id],_=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,y=_.length;M<y;M++){let S=_[M];if(Array.isArray(S))for(let R=0,C=S.length;R<C;R++)h(S[R],M,R,T);else h(S,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,x,_,T){if(d(b,x,_,T)===!0){let M=b.__offset,y=b.value;if(Array.isArray(y)){let S=0;for(let R=0;R<y.length;R++){let C=y[R],P=v(C,!0);u(C,b.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function u(b,x,_){typeof b=="number"||typeof b=="boolean"?x[_]=b:b.isMatrix3?(x[_]=b.elements[0],x[_+1]=b.elements[1],x[_+2]=b.elements[2],x[_+3]=0,x[_+4]=b.elements[3],x[_+5]=b.elements[4],x[_+6]=b.elements[5],x[_+7]=0,x[_+8]=b.elements[6],x[_+9]=b.elements[7],x[_+10]=b.elements[8],x[_+11]=0):ArrayBuffer.isView(b)?x.set(b.subarray(0,x.length-_),_):b.toArray(x,_)}function d(b,x,_,T){let M=b.value,y=x+"_"+_;if(Array.isArray(M)){T[y]===void 0&&(T[y]=[]);let S=T[y],R=!1;for(let C=0;C<M.length;C++)f(M[C],S,C)===!0&&(R=!0);return R}return f(M,T,y)}function f(b,x,_){if(x[_]===void 0)return typeof b=="number"||typeof b=="boolean"?x[_]=b:ArrayBuffer.isView(b)?x[_]=b.slice():x[_]=b.clone(),!0;{let T=x[_];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return x[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function p(b){let x=b.uniforms,_=0,T=16;for(let y=0,S=x.length;y<S;y++){let R=Array.isArray(x[y])?x[y]:[x[y]];for(let C=0,P=R.length;C<P;C++){let O=R[C],k=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(x[y])||Array.isArray(O.value),z=_;for(let B=0,ie=k.length;B<ie;B++){let $=k[B],Q=v($,I),q=_%T,re=q%Q.boundary,Ae=q+re;_+=re,Ae!==0&&T-Ae<Q.storage&&(_+=T-Ae),B===0&&(z=_),_+=Q.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((_-z)/Float32Array.BYTES_PER_ELEMENT),O.__offset=z}}let M=_%T;return M>0&&(_+=T-M),b.__size=_,b.__cache={},this}function v(b,x){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):je("WebGLRenderer: Unsupported uniform value type.",b),x===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(b){let x=b.target;x.removeEventListener("dispose",m),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var cb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function hb(){return xi===null&&(xi=new Kr(cb,16,16,rs,qn),xi.name="DFG_LUT",xi.minFilter=Cn,xi.magFilter=Cn,xi.wrapS=fi,xi.wrapT=fi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var cc=class{constructor(e={}){let{canvas:t=mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([Cl,Al,wl]),g=new Set([Fn,ai,xr,Cs,Ml,Tl]),b=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,M=null,y=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,O=null,k=null,I=null,z=null;this._outputColorSpace=Zt;let X=0,B=0,ie=null,$=-1,Q=null,q=new Nt,re=new Nt,Ae=null,Y=new Le(0),oe=0,ye=t.width,Ie=t.height,xe=1,We=null,St=null,Xe=new Nt(0,0,ye,Ie),nt=new Nt(0,0,ye,Ie),it=!1,ne=new es,pe=new jo,ue=!1,Pe=!1,Te=new Tt,st=new F,Be=new Nt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function _t(){return ie===null?xe:1}let U=n;function Wt(w,N){return t.getContext(w,N)}let ct,Et,be,Vt,Ye,Je,A,E,H,ae,te,de,Se,J,K,me,L,ee,Z,ge,he,fe,Ge;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),U===null){let N="webgl2";if(U=Wt(N,w),U===null)throw Wt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(w){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ze("WebGLRenderer: "+w.message),w}function at(){ct=new bv(U),ct.init(),he=new ib(U,ct),Et=new hv(U,ct,e,he),be=new tb(U,ct),Et.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),k=U.createFramebuffer(),I=U.createFramebuffer(),z=U.createFramebuffer(),Vt=new Tv(U),Ye=new Gy,Je=new nb(U,ct,be,Ye,Et,he,Vt),A=new yv(C),E=new wg(U),fe=new lv(U,E),H=new Sv(U,E,Vt,fe),ae=new wv(U,H,E,fe,Vt),ee=new Ev(U,Et,Je),K=new uv(Ye),te=new By(C,A,ct,Et,fe,K),de=new ob(C,Ye),Se=new Hy,J=new jy(ct),L=new ov(C,A,be,ae,p,l),me=new eb(C,ae,Et),Ge=new lb(U,Vt,Et,be),Z=new cv(U,ct,Vt),ge=new Mv(U,ct,Vt),Vt.programs=te.programs,C.capabilities=Et,C.extensions=ct,C.properties=Ye,C.renderLists=Se,C.shadowMap=me,C.state=be,C.info=Vt}v!==Fn&&(R=new Cv(v,t.width,t.height,o,s,r));let le=new wu(C,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=ct.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ct.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(w){w!==void 0&&(xe=w,this.setSize(ye,Ie,!1))},this.getSize=function(w){return w.set(ye,Ie)},this.setSize=function(w,N,j=!0){if(le.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=w,Ie=N,t.width=Math.floor(w*xe),t.height=Math.floor(N*xe),j===!0&&(t.style.width=w+"px",t.style.height=N+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(ye*xe,Ie*xe).floor()},this.setDrawingBufferSize=function(w,N,j){ye=w,Ie=N,xe=j,t.width=Math.floor(w*j),t.height=Math.floor(N*j),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(v===Fn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(q)},this.getViewport=function(w){return w.copy(Xe)},this.setViewport=function(w,N,j,G){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,N,j,G),be.viewport(q.copy(Xe).multiplyScalar(_t()).round())},this.getScissor=function(w){return w.copy(nt)},this.setScissor=function(w,N,j,G){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,N,j,G),be.scissor(re.copy(nt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(w){be.setScissorTest(it=w)},this.setOpaqueSort=function(w){We=w},this.setTransparentSort=function(w){St=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,j=!0){let G=0;if(w){let W=!1;if(ie!==null){let Me=ie.texture.format;W=m.has(Me)}if(W){let Me=ie.texture.type,De=g.has(Me),_e=L.getClearColor(),Ce=L.getClearAlpha(),Oe=_e.r,et=_e.g,ft=_e.b;De?(b[0]=Oe,b[1]=et,b[2]=ft,b[3]=Ce,U.clearBufferuiv(U.COLOR,0,b)):(x[0]=Oe,x[1]=et,x[2]=ft,x[3]=Ce,U.clearBufferiv(U.COLOR,0,x))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),L.dispose(),Se.dispose(),J.dispose(),Je.dispose(),Ye.dispose(),A.dispose(),ae.dispose(),H.dispose(),fe.dispose(),Ge.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",qd),le.removeEventListener("sessionend",Xd),us.stop()};function $e(w){w.preventDefault(),ru("WebGLRenderer: Context Lost."),P=!0}function rt(){ru("WebGLRenderer: Context Restored."),P=!1;let w=Vt.autoReset,N=me.enabled,j=me.autoUpdate,G=me.needsUpdate,W=me.type;at(),Vt.autoReset=w,me.enabled=N,me.autoUpdate=j,me.needsUpdate=G,me.type=W}function Ee(w){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Mt(w){let N=w.target;N.removeEventListener("dispose",Mt),sn(N)}function sn(w){Xi(w),Ye.remove(w)}function Xi(w){let N=Ye.get(w).programs;N!==void 0&&(N.forEach(function(j){te.releaseProgram(j)}),w.isShaderMaterial&&te.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,j,G,W,Me){N===null&&(N=ut);let De=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=Km(w,N,j,G,W);be.setMaterial(G,De);let Ce=j.index,Oe=1;if(G.wireframe===!0){if(Ce=H.getWireframeAttribute(j),Ce===void 0)return;Oe=2}let et=j.drawRange,ft=j.attributes.position,Ne=et.start*Oe,pt=(et.start+et.count)*Oe;Me!==null&&(Ne=Math.max(Ne,Me.start*Oe),pt=Math.min(pt,(Me.start+Me.count)*Oe)),Ce!==null?(Ne=Math.max(Ne,0),pt=Math.min(pt,Ce.count)):ft!=null&&(Ne=Math.max(Ne,0),pt=Math.min(pt,ft.count));let qt=pt-Ne;if(qt<0||qt===1/0)return;fe.setup(W,G,_e,j,Ce);let Ct,wt=Z;if(Ce!==null&&(Ct=E.get(Ce),wt=ge,wt.setIndex(Ct)),W.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*_t()),wt.setMode(U.LINES)):wt.setMode(U.TRIANGLES);else if(W.isLine){let mn=G.linewidth;mn===void 0&&(mn=1),be.setLineWidth(mn*_t()),W.isLineSegments?wt.setMode(U.LINES):W.isLineLoop?wt.setMode(U.LINE_LOOP):wt.setMode(U.LINE_STRIP)}else W.isPoints?wt.setMode(U.POINTS):W.isSprite&&wt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let mn=W._multiDrawStarts,Ue=W._multiDrawCounts,wn=W._multiDrawCount,vt=Ce?E.get(Ce).bytesPerElement:1,ds=Ye.get(G).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)ds.setValue(U,"_gl_DrawID",gn),wt.render(mn[gn]/vt,Ue[gn])}else if(W.isInstancedMesh)wt.renderInstances(Ne,qt,W.count);else if(j.isInstancedBufferGeometry){let mn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ue=Math.min(j.instanceCount,mn);wt.renderInstances(Ne,qt,Ue)}else wt.render(Ne,qt)};function Wd(w,N,j,G){O!==null&&w.isNodeMaterial&&O.setObject(G,w),ue===!0&&K.setState(w,j,!1),w.transparent===!0&&w.side===Gt&&w.forceSinglePass===!1?(w.side=Kt,w.needsUpdate=!0,Lr(w,N,G),w.side=gi,w.needsUpdate=!0,Lr(w,N,G),w.side=Gt):Lr(w,N,G)}this.compile=function(w,N,j=null){j===null&&(j=w),O!==null&&O.renderStart(w,N,j),M=J.get(j),M.init(N),S.push(M),j.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),w!==j&&w.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Pe=this.localClippingEnabled,ue=K.init(this.clippingPlanes,Pe),ue===!0&&K.setGlobalState(this.clippingPlanes,N),O!==null&&me.render(M.state.shadowsArray,j,N);let G=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Me=W.material;if(Me)if(Array.isArray(Me))for(let De=0;De<Me.length;De++){let _e=Me[De];Wd(_e,j,N,W),G.add(_e)}else Wd(Me,j,N,W),G.add(Me)}),M=S.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(w,N,j=null){let G=this.compile(w,N,j);return new Promise(W=>{function Me(){if(G.forEach(function(De){let Ce=Ye.get(De).currentProgram;(Ce===void 0||Ce.isReady())&&G.delete(De)}),G.size===0){W(w);return}setTimeout(Me,10)}ct.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let jc=null;function Zm(w){jc&&jc(w)}function qd(){us.stop()}function Xd(){us.start()}let us=new jp;us.setAnimationLoop(Zm),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(w){jc=w,le.setAnimationLoop(w),w===null?us.stop():us.start()},le.addEventListener("sessionstart",qd),le.addEventListener("sessionend",Xd),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(w,N);let j=le.enabled===!0&&le.isPresenting===!0,G=R!==null&&(ie===null||j)&&R.begin(C,ie);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,N,ie),M=J.get(w,S.length),M.init(N),M.state.textureUnits=Je.getTextureUnits(),S.push(M),Te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?pe.setFromArrayCamera(N):ne.setFromProjectionMatrix(Te,jn,N.reversedDepth),Pe=this.localClippingEnabled,ue=K.init(this.clippingPlanes,Pe),T=Se.get(w,y.length),T.init(),y.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let De=C.xr.getDepthSensingMesh();De!==null&&Zc(De,N,-1/0,C.sortObjects)}Zc(w,N,0,C.sortObjects),T.finish(),O!==null&&O.updateLights(M.state.lightsArray),C.sortObjects===!0&&T.sort(We,St),dt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,dt&&L.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ue===!0&&K.beginShadows();let W=M.state.shadowsArray;if(me.render(W,w,N),ue===!0&&K.endShadows(),(G&&R.hasRenderPass())===!1){let De=T.opaque,_e=T.transmissive;if(M.setupLights(),N.isArrayCamera){let Ce=N.cameras;if(_e.length>0)for(let Oe=0,et=Ce.length;Oe<et;Oe++){let ft=Ce[Oe];Yd(De,_e,w,ft)}dt&&L.render(w);for(let Oe=0,et=Ce.length;Oe<et;Oe++){let ft=Ce[Oe];$d(T,w,ft,ft.viewport)}}else _e.length>0&&Yd(De,_e,w,N),dt&&L.render(w),$d(T,w,N)}ie!==null&&B===0&&(Je.updateMultisampleRenderTarget(ie),Je.updateRenderTargetMipmap(ie)),G&&R.end(C),w.isScene===!0&&w.onAfterRender(C,w,N),fe.resetDefaultState(),$=-1,Q=null,S.pop(),S.length>0?(M=S[S.length-1],Je.setTextureUnits(M.state.textureUnits),ue===!0&&K.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,O!==null&&O.renderEnd()};function Zc(w,N,j,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let De=N.isArrayCamera?pe:ne;if(!w.frustumCulled||w.intersectsFrustum(De)){G&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Te);let _e=ae.update(w),Ce=w.material;Ce.visible&&T.push(w,_e,Ce,j,Be.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let De=N.isArrayCamera?pe:ne;if(!w.frustumCulled||w.intersectsFrustum(De)){let _e=ae.update(w),Ce=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Be.copy(_e.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(Te)),Array.isArray(Ce)){let Oe=_e.groups;for(let et=0,ft=Oe.length;et<ft;et++){let Ne=Oe[et],pt=Ce[Ne.materialIndex];pt&&pt.visible&&T.push(w,_e,pt,j,Be.z,Ne,N)}}else Ce.visible&&T.push(w,_e,Ce,j,Be.z,null,N)}}}let Me=w.children;for(let De=0,_e=Me.length;De<_e;De++)Zc(Me[De],N,j,G)}function $d(w,N,j,G){let{opaque:W,transmissive:Me,transparent:De}=w;M.setupLightsView(j),ue===!0&&K.setGlobalState(C.clippingPlanes,j),G&&be.viewport(q.copy(G)),W.length>0&&ro(W,N,j),Me.length>0&&ro(Me,N,j),De.length>0&&ro(De,N,j),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Yd(w,N,j,G){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let Ne=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new Pn(1,1,{generateMipmaps:!0,type:Ne?qn:Fn,minFilter:Bi,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Me=M.state.transmissionRenderTarget[G.id],De=G.viewport||q;Me.setSize(De.z*C.transmissionResolutionScale,De.w*C.transmissionResolutionScale);let _e=C.getRenderTarget(),Ce=C.getActiveCubeFace(),Oe=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(Y),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),dt&&L.render(j);let et=C.toneMapping;C.toneMapping=Jn;let ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),ue===!0&&K.setGlobalState(C.clippingPlanes,G),ro(w,j,G),Je.updateMultisampleRenderTarget(Me),Je.updateRenderTargetMipmap(Me),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let pt=0,qt=N.length;pt<qt;pt++){let Ct=N[pt],{object:wt,geometry:mn,material:Ue,group:wn}=Ct;if(Ue.side===Gt&&wt.layers.test(G.layers)){let vt=Ue.side;Ue.side=Kt,Ue.needsUpdate=!0,jd(wt,j,G,mn,Ue,wn),Ue.side=vt,Ue.needsUpdate=!0,Ne=!0}}Ne===!0&&(Je.updateMultisampleRenderTarget(Me),Je.updateRenderTargetMipmap(Me))}C.setRenderTarget(_e,Ce,Oe),C.setClearColor(Y,oe),ft!==void 0&&(G.viewport=ft),C.toneMapping=et}function ro(w,N,j){let G=N.isScene===!0?N.overrideMaterial:null;for(let W=0,Me=w.length;W<Me;W++){let De=w[W],{object:_e,geometry:Ce,group:Oe}=De,et=De.material;et.allowOverride===!0&&G!==null&&(et=G),_e.layers.test(j.layers)&&jd(_e,N,j,Ce,et,Oe)}}function jd(w,N,j,G,W,Me){O!==null&&W.isNodeMaterial&&O.setObject(w,W),w.onBeforeRender(C,N,j,G,W,Me),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(C,N,j,G,w,Me),W.transparent===!0&&W.side===Gt&&W.forceSinglePass===!1?(W.side=Kt,W.needsUpdate=!0,C.renderBufferDirect(j,N,G,W,w,Me),W.side=gi,W.needsUpdate=!0,C.renderBufferDirect(j,N,G,W,w,Me),W.side=Gt):C.renderBufferDirect(j,N,G,W,w,Me),w.onAfterRender(C,N,j,G,W,Me)}function Zd(w){let N=0;for(let j of w)j.texture!==null&&N++;return N}function Lr(w,N,j){N.isScene!==!0&&(N=ut);let G=Ye.get(w),W=M.state.lights,Me=M.state.shadowsArray,De=W.state.version,_e=te.getParameters(w,W.state,Me,N,j,M.state.lightProbeGridArray),Ce=te.getProgramCacheKey(_e),Oe=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let et=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=A.get(w.envMap||G.environment,et),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",Mt),Oe=new Map,G.programs=Oe,G.programVariants=new Map);let ft=Oe.get(Ce);if(ft!==void 0){if(G.currentProgram===ft&&G.lightsStateVersion===De)return Kd(w,_e),ft}else _e.uniforms=te.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,j,_e),w.onBeforeCompile(_e,C),ft=te.acquireProgram(_e,Ce),Oe.set(Ce,ft),G.uniforms=_e.uniforms;let Ne=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=K.uniform),Kd(w,_e),G.needsLights=e0(w),G.lightsStateVersion=De,G.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.lightProbe.value=W.state.probe,Ne.sunLights.value=W.state.sun,Ne.sunLightShadows.value=W.state.sunShadow,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.sunShadowMatrix.value=W.state.sunShadowMatrix,Ne.sunShadowCascade.value=W.state.sunShadowCascade,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Zd(M.state.lightProbeGridArray),G.currentProgram=ft,G.uniformsList=null,ft}function Jm(w,N,j,G,W){let Me=Ye.get(w),De=Me.currentProgram.id+","+G+","+W,_e=Me.programVariants.get(De);return _e===void 0?(_e=Lr(w,N,j),Me.programVariants.set(De,_e)):(Me.currentProgram=_e,Me.uniformsList=null,Me.outputColorSpace=G,Me.toneMapping=W),_e}function Jd(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=vr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Kd(w,N){let j=Ye.get(w);j.outputColorSpace=N.outputColorSpace,j.batching=N.batching,j.batchingColor=N.batchingColor,j.instancing=N.instancing,j.instancingColor=N.instancingColor,j.instancingMorph=N.instancingMorph,j.skinning=N.skinning,j.morphTargets=N.morphTargets,j.morphNormals=N.morphNormals,j.morphColors=N.morphColors,j.morphTargetsCount=N.morphTargetsCount,j.numClippingPlanes=N.numClippingPlanes,j.numIntersection=N.numClipIntersection,j.vertexAlphas=N.vertexAlphas,j.vertexTangents=N.vertexTangents,j.toneMapping=N.toneMapping}function Km(w,N,j,G,W){N.isScene!==!0&&(N=ut),Je.resetTextureUnits();let Me=N.fog,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,_e=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:mt.workingColorSpace,Ce=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Oe=A.get(G.envMap||De,Ce),et=G.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ft=!!j.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ne=!!j.morphAttributes.position,pt=!!j.morphAttributes.normal,qt=!!j.morphAttributes.color,Ct=Jn;G.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ct=C.toneMapping);let wt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,mn=wt!==void 0?wt.length:0,Ue=Ye.get(G),wn=M.state.lights;if(ue===!0&&(Pe===!0||w!==Q)){let zt=w===Q&&G.id===$;K.setState(G,w,zt)}let vt=!1,ds=!1;G.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==wn.state.version||W.isBatchedMesh&&Ue.batching===!1||!W.isBatchedMesh&&Ue.batching===!0||W.isBatchedMesh&&Ue.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ue.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ue.instancing===!1||!W.isInstancedMesh&&Ue.instancing===!0||W.isSkinnedMesh&&Ue.skinning===!1||!W.isSkinnedMesh&&Ue.skinning===!0||W.isInstancedMesh&&Ue.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ue.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ue.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ue.instancingMorph===!1&&W.morphTexture!==null||Ue.envMap!==Oe||G.fog===!0&&Ue.fog!==Me||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==K.numPlanes||Ue.numIntersection!==K.numIntersection)||Ue.vertexAlphas!==et||Ue.vertexTangents!==ft||Ue.morphTargets!==Ne||Ue.morphNormals!==pt||Ue.morphColors!==qt||Ue.morphTargetsCount!==mn||Ue.numLightProbeGrids!==Zd(M.state.lightProbeGridArray)?vt=!0:(Ue.outputColorSpace!==_e||Ue.toneMapping!==Ct)&&(ds=!0):(vt=!0,Ue.__version=G.version);let gn=Ue.currentProgram;(vt===!0||ds===!0)&&(gn=ds===!0?Jm(G,N,W,_e,Ct):Lr(G,N,W),O&&G.isNodeMaterial&&O.onUpdateProgram(G,gn,Ue));let ao=!1,$i=!1,fs=!1,xt=gn.getUniforms(),un=Ue.uniforms;if(be.useProgram(gn.program)&&(ao=!0,$i=!0,fs=!0),G.id!==$&&($=G.id,$i=!0),ao||Q!==w){be.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xt.setValue(U,"projectionMatrix",w.projectionMatrix),xt.setValue(U,"viewMatrix",w.matrixWorldInverse);let rn=xt.map.cameraPosition;rn!==void 0&&rn.setValue(U,st.setFromMatrixPosition(w.matrixWorld)),Et.logarithmicDepthBuffer&&xt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,$i=!0,fs=!0)}if(Ue.needsLights&&(wn.state.sunShadowMap.length>0&&xt.setValue(U,"sunShadowMap",wn.state.sunShadowMap,Je),wn.state.directionalShadowMap.length>0&&xt.setValue(U,"directionalShadowMap",wn.state.directionalShadowMap,Je),wn.state.spotShadowMap.length>0&&xt.setValue(U,"spotShadowMap",wn.state.spotShadowMap,Je),wn.state.pointShadowMap.length>0&&xt.setValue(U,"pointShadowMap",wn.state.pointShadowMap,Je)),W.isSkinnedMesh){xt.setOptional(U,W,"bindMatrix"),xt.setOptional(U,W,"bindMatrixInverse");let zt=W.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),xt.setValue(U,"boneTexture",zt.boneTexture,Je))}W.isBatchedMesh&&(xt.setOptional(U,W,"batchingTexture"),xt.setValue(U,"batchingTexture",W._matricesTexture,Je),xt.setOptional(U,W,"batchingIdTexture"),xt.setValue(U,"batchingIdTexture",W._indirectTexture,Je),xt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&xt.setValue(U,"batchingColorTexture",W._colorsTexture,Je));let ti=j.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ee.update(W,j,gn),($i||Ue.receiveShadow!==W.receiveShadow)&&(Ue.receiveShadow=W.receiveShadow,xt.setValue(U,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(un.envMapIntensity.value=N.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=hb()),$i){if(xt.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&Qm(un,fs),Me&&G.fog===!0&&de.refreshFogUniforms(un,Me),de.refreshMaterialUniforms(un,G,xe,Ie,M.state.transmissionRenderTarget[w.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let zt=_,rn=0;for(let Ti of M.state.lightProbeGridArray)Ti.texture!==null&&(zt.textures[rn]=Ti.texture,zt.min[rn]=Ti.boundingBox.min,zt.max[rn]=Ti.boundingBox.max,zt.resolution[rn]=Ti.resolution,rn++);for(let Ti in zt)zt[Ti].length=rn;un.probesSH.value=zt.textures,un.probesMin.value=zt.min,un.probesMax.value=zt.max,un.probesResolution.value=zt.resolution}vr.upload(U,Jd(Ue),un,Je)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(vr.upload(U,Jd(Ue),un,Je),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xt.setValue(U,"center",W.center),xt.setValue(U,"modelViewMatrix",W.modelViewMatrix),xt.setValue(U,"normalMatrix",W.normalMatrix),xt.setValue(U,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let zt=G.uniformsGroups;for(let rn=0,Ti=zt.length;rn<Ti;rn++){let ef=zt[rn];Ge.update(ef,gn),Ge.bind(ef,gn)}}return gn}function Qm(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function e0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(w,N,j){let G=Ye.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ye.get(w.texture).__webglTexture=N,Ye.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:j,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let j=Ye.get(w);j.__webglFramebuffer=N,j.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,j=0){ie=w,X=N,B=j;let G=null,W=!1,Me=!1;if(w){let _e=Ye.get(w);if(_e.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(U.FRAMEBUFFER,_e.__webglFramebuffer),q.copy(w.viewport),re.copy(w.scissor),Ae=w.scissorTest,be.viewport(q),be.scissor(re),be.setScissorTest(Ae),$=-1;return}else if(_e.__webglFramebuffer===void 0)Je.setupRenderTarget(w);else if(_e.__hasExternalTextures)Je.rebindTextures(w,Ye.get(w.texture).__webglTexture,Ye.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let et=w.depthTexture;if(_e.__boundDepthTexture!==et){if(et!==null&&Ye.has(et)&&(w.width!==et.image.width||w.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(w)}}let Ce=w.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Me=!0);let Oe=Ye.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Oe[N])?G=Oe[N][j]:G=Oe[N],W=!0):w.samples>0&&Je.useMultisampledRTT(w)===!1?G=Ye.get(w).__webglMultisampledFramebuffer:Array.isArray(Oe)?G=Oe[j]:G=Oe,q.copy(w.viewport),re.copy(w.scissor),Ae=w.scissorTest}else q.copy(Xe).multiplyScalar(xe).floor(),re.copy(nt).multiplyScalar(xe).floor(),Ae=it;if(j!==0&&(G=k),be.bindFramebuffer(U.FRAMEBUFFER,G)&&be.drawBuffers(w,G),be.viewport(q),be.scissor(re),be.setScissorTest(Ae),W){let _e=Ye.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,j)}else if(Me){let _e=N;for(let Ce=0;Ce<w.textures.length;Ce++){let Oe=Ye.get(w.textures[Ce]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ce,Oe.__webglTexture,j,_e)}}else if(w!==null&&j!==0){let _e=Ye.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,j)}$=-1};function Qd(w){let N=Ye.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Et.textureFormatReadable(w.format),N.__typeReadable=Et.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,j,G,W,Me,De,_e=0){if(!(w&&w.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Ce=Ce[De],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){be.bindFramebuffer(U.FRAMEBUFFER,Ce);try{let Oe=w.textures[_e],et=Oe.format,ft=Oe.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e);let Ne=Qd(Oe);if(Ne.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-G&&j>=0&&j<=w.height-W&&U.readPixels(N,j,G,W,he.convert(et),he.convert(ft),Me)}finally{let Oe=ie!==null?Ye.get(ie).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,N,j,G,W,Me,De,_e=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Ce=Ce[De],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(N>=0&&N<=w.width-G&&j>=0&&j<=w.height-W){be.bindFramebuffer(U.FRAMEBUFFER,Ce);let Oe=w.textures[_e],et=Oe.format,ft=Oe.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e);let Ne=Qd(Oe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.bufferData(U.PIXEL_PACK_BUFFER,Me.byteLength,U.STREAM_READ),U.readPixels(N,j,G,W,he.convert(et),he.convert(ft),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let qt=ie!==null?Ye.get(ie).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,qt);let Ct=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await xp(U,Ct,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(pt),U.deleteSync(Ct),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,j=0){let G=Math.pow(2,-j),W=Math.floor(w.image.width*G),Me=Math.floor(w.image.height*G),De=N!==null?N.x:0,_e=N!==null?N.y:0;Je.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,De,_e,W,Me),be.unbindTexture()},this.copyTextureToTexture=function(w,N,j=null,G=null,W=0,Me=0){let De,_e,Ce,Oe,et,ft,Ne,pt,qt,Ct=w.isCompressedTexture?w.mipmaps[Me]:w.image;if(j!==null)De=j.max.x-j.min.x,_e=j.max.y-j.min.y,Ce=j.isBox3?j.max.z-j.min.z:1,Oe=j.min.x,et=j.min.y,ft=j.isBox3?j.min.z:0;else{let xt=Math.pow(2,-W);De=Math.floor(Ct.width*xt),_e=Math.floor(Ct.height*xt),w.isDataArrayTexture?Ce=Ct.depth:w.isData3DTexture?Ce=Math.floor(Ct.depth*xt):Ce=1,Oe=0,et=0,ft=0}G!==null?(Ne=G.x,pt=G.y,qt=G.z):(Ne=0,pt=0,qt=0);let wt=he.convert(N.format),mn=he.convert(N.type),Ue;N.isData3DTexture?(Je.setTexture3D(N,0),Ue=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Je.setTexture2DArray(N,0),Ue=U.TEXTURE_2D_ARRAY):(Je.setTexture2D(N,0),Ue=U.TEXTURE_2D),be.activeTexture(U.TEXTURE0),be.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),be.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),be.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let wn=be.getParameter(U.UNPACK_ROW_LENGTH),vt=be.getParameter(U.UNPACK_IMAGE_HEIGHT),ds=be.getParameter(U.UNPACK_SKIP_PIXELS),gn=be.getParameter(U.UNPACK_SKIP_ROWS),ao=be.getParameter(U.UNPACK_SKIP_IMAGES);be.pixelStorei(U.UNPACK_ROW_LENGTH,Ct.width),be.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct.height),be.pixelStorei(U.UNPACK_SKIP_PIXELS,Oe),be.pixelStorei(U.UNPACK_SKIP_ROWS,et),be.pixelStorei(U.UNPACK_SKIP_IMAGES,ft);let $i=w.isDataArrayTexture||w.isData3DTexture,fs=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let xt=Ye.get(w),un=Ye.get(N),ti=Ye.get(xt.__renderTarget),zt=Ye.get(un.__renderTarget);be.bindFramebuffer(U.READ_FRAMEBUFFER,ti.__webglFramebuffer),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let rn=0;rn<Ce;rn++)$i&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.get(w).__webglTexture,W,ft+rn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.get(N).__webglTexture,Me,qt+rn)),U.blitFramebuffer(Oe,et,Oe+De,et+_e,Ne,pt,Ne+De,pt+_e,U.DEPTH_BUFFER_BIT,U.NEAREST);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Ye.has(w)){let xt=Ye.get(w),un=Ye.get(N);be.bindFramebuffer(U.READ_FRAMEBUFFER,I),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let ti=0;ti<Ce;ti++)$i?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xt.__webglTexture,W,ft+ti):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xt.__webglTexture,W),fs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,un.__webglTexture,Me,qt+ti):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,un.__webglTexture,Me),W!==0?U.blitFramebuffer(Oe,et,Oe+De,et+_e,Ne,pt,Ne+De,pt+_e,U.COLOR_BUFFER_BIT,U.NEAREST):fs?U.copyTexSubImage3D(Ue,Me,Ne,pt,qt+ti,Oe,et,De,_e):U.copyTexSubImage2D(Ue,Me,Ne,pt,Oe,et,De,_e);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fs?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ue,Me,Ne,pt,qt,De,_e,Ce,wt,mn,Ct.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,Me,Ne,pt,qt,De,_e,Ce,wt,Ct.data):U.texSubImage3D(Ue,Me,Ne,pt,qt,De,_e,Ce,wt,mn,Ct):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Me,Ne,pt,De,_e,wt,mn,Ct.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Me,Ne,pt,Ct.width,Ct.height,wt,Ct.data):U.texSubImage2D(U.TEXTURE_2D,Me,Ne,pt,De,_e,wt,mn,Ct);be.pixelStorei(U.UNPACK_ROW_LENGTH,wn),be.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt),be.pixelStorei(U.UNPACK_SKIP_PIXELS,ds),be.pixelStorei(U.UNPACK_SKIP_ROWS,gn),be.pixelStorei(U.UNPACK_SKIP_IMAGES,ao),Me===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Ue),be.unbindTexture()},this.initRenderTarget=function(w){Ye.get(w).__webglFramebuffer===void 0&&Je.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Je.setTextureCube(w,0):w.isData3DTexture?Je.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Je.setTexture2DArray(w,0):Je.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){X=0,B=0,ie=null,be.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var{sin:Pa,cos:Ia,abs:dn,sign:am,min:li,max:ci,exp:ub,hypot:br,atan2:Qn}=Math,dc={capote:[{n:"Ver\xF3nica",p:1,r:1.18,tira:1},{n:"Chicuelina",p:1.35,r:.94,tira:.92,giro:1},{n:"Gaonera",p:1.5,r:.86,tira:.95,cerca:1},{n:"Media ver\xF3nica",p:1.05,r:1.06,tira:1,rem:1}],muleta:[{n:"Derechazo",n2:"Natural",p:1,r:1.16,tira:1},{n:"Manoletina",p:1.5,r:.86,tira:.95,cerca:1},{n:"Molinete",p:1.35,r:.94,tira:.92,giro:1},{n:"Pase de pecho",p:1.05,r:1.06,tira:1,rem:1,alto:1}]},Cu={id:"tu",foot:2.7,gap:1,arte:1,dist:7,ego:1,feint:0,lunge:.5,react:.4,read:0,hair:1707786},vi=[{id:"bizcochito",name:"Bizcochito",coat:"requeson",kg:462,pelo:"Jabonero",vel:.88,giro:.9,fza:.85,sen:4,mal:0,lado:0,pronto:.55,manso:0,txt:"M\xE1s bueno que el pan. Va detr\xE1s de la tela y no pregunta."},{id:"cohete",name:"Cohete",coat:"jaramago",kg:478,pelo:"Colorado",vel:1.08,giro:1.05,fza:.9,sen:8,mal:.06,lado:0,pronto:.2,manso:0,txt:"Se arranca en cuanto respiras. No te da tiempo a pensar."},{id:"bizco",name:"Zurdito",coat:"astifino",kg:521,pelo:"Negro zaino",vel:1,giro:1,fza:1,sen:10,mal:.05,lado:1,pronto:.45,manso:0,txt:"Por un pit\xF3n es una seda. Por el otro se cuela. Averigua cu\xE1l."},{id:"fugas",name:"Fugas",coat:"nubarron",kg:548,pelo:"C\xE1rdeno",vel:1.02,giro:.95,fza:1.1,sen:14,mal:.12,lado:0,pronto:.9,manso:.55,txt:"Manso. Se va a las tablas y hay que ir a buscarlo. Aqu\xED sopla el viento."},{id:"abogado",name:"Abogado",coat:"astifino",kg:537,pelo:"Negro list\xF3n",vel:1.03,giro:1.08,fza:1.1,sen:26,mal:.1,lado:0,pronto:.5,manso:.1,txt:"Aprende en cada pase. Faena corta o acabas en la enfermer\xEDa."},{id:"catedral",name:"Catedral",coat:"nubarron",kg:623,pelo:"C\xE1rdeno oscuro",vel:1.07,giro:1.02,fza:1.35,sen:22,mal:.2,lado:-1,pronto:.35,manso:0,txt:"Seiscientos kilos, dos pu\xF1ales y buena memoria."}],Ps=[["Grana",10690607],["Pur\xEDsima",3111096],["Botella",2059082],["Nazareno",7157142],["Tabaco",9067052],["Rosa",14242943],["Blanco",15787730],["Catafalco",2499114]],Sr=()=>({mx:0,my:0,cape:1,go:!1,alt:!1,sue:-1,run:!1,sword:!1}),om={yo(){return this.tercio===2&&this.ban&&this.ban.st!=="gone"?this.ban:this.foe},suerte(){return dc[this.foe.capote?"capote":"muleta"][this.foe.sue||0]},hEnter(i,e){let t=this.foe;if(Object.assign(t,{st:"cite",t:0,cited:-9,y:0,spin:0,out:!1,go:!1,inv:1}),i!=null)t.x=i,t.z=e;else{let n=hi[t.bur];t.x=Pa(n+.1)*(Re-2.4),t.z=Ia(n+.1)*(Re-2.4)}t.view=Qn(this.bull.x-t.x,this.bull.z-t.z)},hMove(i,e,t,n){let s=Pa(i.view),r=Ia(i.view),a=s*t.my-r*t.mx,o=r*t.my+s*t.mx,l=br(a,o);l>1&&(a/=l,o/=l),i.x+=a*n*e,i.z+=o*n*e;let c=br(i.x,i.z),h=Re-.85;return c>h&&(i.x*=h/c,i.z*=h/c),i.mv=li(1,l)*n,Qn(a,o)},hLook(i,e,t){let n=Qn(this.bull.x-i.x,this.bull.z-i.z);return i.view=gt(i.view+gt(n-i.view)*(1-ub(-e*(t<2.6?1.5:5.5)))),n},hStep(i,e){let t=this.foe,n=this.bull,s=this.local(t),r=this.suerte();t.t+=i,t.mv=0,t.pose="stand",t.inv=ci(0,(t.inv||0)-i);let a=this.hLook(t,i,s.d);t.cape+=ve(ve(e.cape,-1,1)-t.cape,-6.5*i,6.5*i),t.side=t.cape>0?-1:1,t.rch=dn(t.cape)*r.r,e.sue>=0&&t.st!=="pass"&&(t.sue=e.sue);let o=dn(e.mx)+dn(e.my)>.15,l=(u,d=9)=>{t.h+=ve(gt(u-t.h),-d*i,d*i)},c=this.f.foot+(this.up.pie||0)*.13+(this.hb?.7:0),h=n.st==="charge"&&s.lz>.6&&s.lz<13&&dn(s.lx)<1.3+s.lz*.3;switch(t.st){case"hide":t.pose="hide",l(Qn(-t.x,-t.z)),!t.out&&t.t>.5&&(o||e.go)?this.hEnter():!t.out&&t.t>3&&(this.pub=ci(0,this.pub-2.2*i));break;case"cite":{let u=e.run&&o,d=o?this.hMove(t,i,e,u?5:2.6):0;if(t.pose=u?"run":"cite",l(u?d:a),e.go&&!h&&t.t-t.cited>.45&&(t.cited=t.t,this.llama=this.time,this.emit("cita",{x:t.x,z:t.z,yo:1})),e.sword&&this.tercio===3&&!this.petition&&n.st!=="charge"&&(this.faena>=45||this.tt>60||this.practice)){this.startKill();break}if(e.alt&&s.d>2.2&&n.st!=="charge"){t.st="desplante",t.t=0,t.cerca=ve(1.5-s.d/9,.35,1.2),this.llama=this.time,this.emit("desplante",{yo:1});break}if(u){let p=br(t.x,t.z),v=Qn(t.x,t.z),m=hi.findIndex(g=>dn(gt(g-v))<.1);if(p>Re-2&&m>=0){this.hideAt(m),t.st="hide",t.t=0;break}}if(h&&!u){this.hBegin(s);break}let f=this.hitTest(t);f.hit&&!t.inv&&this.gore(f);break}case"desplante":if(t.pose="desplante",l(a+fn*.82,6),h&&s.lz/ci(4,n.v)<.75&&(o||e.go)){this.hBegin(s),t.desp=!0;break}{let u=this.hitTest(t);if(u.hit&&!t.inv){this.gore(u);break}}t.t>1.8&&(this.faena+=5*t.cerca,this.pub+=6*t.cerca,t.st="cite",t.t=0,t.cited=-9,this.emit("adorno",{q:t.cerca}));break;case"pass":this.hPass(i,e,s,l,a,c,o);break;case"settle":l(a),o&&this.hMove(t,i,e,2.4),t.t>.22&&(t.st="cite",t.t=0,t.cited=-9);break;case"stumble":t.pose="stumble",t.t>.65&&(t.st="cite",t.t=0,t.cited=-9,t.inv=.4);break;case"air":this.airStep(t,i),t.pose="air";break;case"down":t.pose="down",t.valor<=0?t.t>.9&&this.end("enfermeria"):t.t>1.4&&(t.y=0,t.spin=0,this.flee());break;case"flee":{let u=hi[t.bur],d=Pa(u)*(Re+.4),f=Ia(u)*(Re+.4),p=d-t.x,v=f-t.z,m=br(p,v),g=li(m,5.8*i);t.pose="run",t.h=Qn(p,v),t.x+=p/(m||1)*g,t.z+=v/(m||1)*g,t.mv=5.8,m<.3&&(this.hideAt(t.bur),t.st="hide",t.t=0);break}}},hBegin(i){let e=this.foe;Object.assign(e,{st:"pass",t:0,ready:!0,run0:i.d,crossed:!1,changed:!1,shoved:!1,minL:9,go:!1,tem:0,steps:0,desp:!1,remate:!1})},hPass(i,e,t,n,s,r,a){let o=this.foe,l=this.bull,c=this.suerte();o.pose="pass";let h=-Ia(l.h),u=Pa(l.h),d=t.lz/ci(3,l.v),f=e.run&&a;if(a){let v=o.x,m=o.z;this.hMove(o,i,f?e:{mx:e.mx,my:e.my*.4},f?4.7:r),o.steps+=br(o.x-v,o.z-m),f?(o.pose="run",o.steps+=i*2):o.mv*=.6}if(o.crossed)n(s,6);else{if(n(Qn(-Pa(l.h)*.55+h*o.side,-Ia(l.h)*.55+u*o.side),8),e.go&&!o.go&&t.lz>.2){let v=.34+(this.up.tem||0)*.035,m=d-.4;o.go=!0,o.tem=ve(1.12-dn(m)/v,0,1),o.tg=0,this.emit("temple",{q:o.tem,pronto:m>0})}if(l.st!=="charge"&&t.lz>1.4){o.st="cite",o.t=0,o.cited=-9;return}t.lz<0&&(o.crossed=!0,o.minL=dn(t.lx),l.passed=l.passed||this.time)}o.go&&(o.tg=(o.tg||0)+i);let p=this.hitTest(o);if(p.hit&&!o.inv&&(l.st==="charge"||p.act))return this.gore(p);if(!o.shoved&&t.lz>-1.2&&t.lz<=.4&&dn(t.lx)<.46&&l.v>4){o.shoved=!0;let v=am(t.lx)||1;o.x+=h*v*.35,o.z+=u*v*.35,this.faena=ci(0,this.faena-3),l.se=li(100,l.se+3),this.stats.sustos++,this.pub+=2,this.emit("achuchon",{yo:1}),o.st="stumble",o.t=0,l.passed=l.passed||this.time,this.link=0;return}(t.lz<-2.1||o.crossed&&l.st!=="charge"&&t.d>1.6||o.t>3.5)&&this.hFinish(c)},hFinish(i){let e=this.foe,t=this.bull;if(e.st="settle",e.t=0,!e.crossed)return;if(e.minL>2.4){this.emit("falso");return}let n=ve(1.75-e.minL,0,1.15),s=this.time-this.lastPass<7;if(this.link=s?this.link+1:1,this.lastPass=this.time,this.stats.pases++,this.stats.bestLink=ci(this.stats.bestLink,this.link),t.br=li(100,t.br+(this.hb?3.2:2.3)*ve(e.run0/9,.35,1.15)),this.petition&&this.petCh++,!e.go){t.se=li(100,t.se+3),this.faena+=.8,this.link=0,this.emit("pase",{tipo:"Ha pasado solo",q:.2,link:1});return}let r=e.rep||(e.rep=[]),a=e.sue?r.filter(c=>c===e.sue).length:0;r.push(e.sue),r.length>5&&r.shift();let o=(.5+n*.72)*(.4+.68*e.tem)*i.p*(1+li(5,this.link-1)*.11)*(1-li(.45,e.steps*.5))*(1-li(.5,a*.22));i.rem&&(o*=this.link>2?1.1+this.link*.13:.75),this.faena+=(this.hb?5:4.5)*o*(1+(this.up.val||0)*.06)*(e.capote?.55:1)*(this.hb?1.7:1),this.pub+=4.2*o,t.se=li(100,t.se+(this.hb?1.2:1.1*(this.o.bull.id==="abogado"?1.7:1))+(e.tem<.35?2:0)),this.stats.best=ci(this.stats.best||0,o);let l=e.desp?"Arrucina":i.n2&&e.side>0?i.n2:i.n;this.emit("pase",{tipo:l,q:o,link:this.link,tem:e.tem,pasos:e.steps}),i.rem&&(this.link=0)},hBan(i,e){let t=this.ban,n=this.bull,s=this.hitTest(t);t.t+=i,t.mv=0;let r=this.hLook(t,i,s.d);if(dn(e.mx)+dn(e.my)>.15&&this.hMove(t,i,e,e.run?5.9:4.3),t.h+=ve(gt(r-t.h),-9*i,9*i),t.pose=t.mv>1?"banrun":"ban",s.hit&&t.t>.3){this.throwMan(t,s),t.has=!1,this.foe.valor=ci(this.maxV()-1,this.foe.valor-1),n.se=li(100,n.se+3),this.pub+=4,this.stats.banCog++,this.link=0,this.emit("banCog",{x:t.x,z:t.z,yo:1});return}if(e.go)if(s.lz>-.2&&s.lz<2.15&&dn(s.lx)<1.45){let o=ve(1.35-dn(s.lx)*.45-dn(s.lz-1.1)*.25,.3,1.1)*(n.v>5?1:.7);t.st="away",t.t=0,t.has=!1,n.sticks++,n.fz=ci(4,n.fz-6/this.sFza),n.br=li(100,n.br+3),this.pub+=7*o,this.faena+=5*o,this.stats.pares++,this.emit("par",{n:n.sticks,q:o,yo:1})}else this.llama=this.time,this.emit("cita",{x:t.x,z:t.z,yo:1});else t.t>17&&(t.st="away",t.t=0,this.emit("banFalso"))}},La=class{constructor(e,t="normal"){this.s=e,this.b=e.o.bull,this.k={suave:.7,normal:1.3,dura:1.7}[t]||1,this.wait=1.2,this.pl=null,this.ob="foe",this.I={turn:0,fwd:0,hold:!1,tossL:!1,tossR:!1,brake:!1,press:!1}}step(e){let t=this.I,n=this.s,s=n.bull,r=this.b,a=n.foe,o=Math.random;if(Object.assign(t,{turn:0,fwd:0,hold:!1,tossL:!1,tossR:!1,brake:!1,press:!1}),n.kill||n.over)return this.wait=1,t;this.wait-=e;let l=n.tercio===2&&n.ban&&(n.ban.st==="mano"||n.ban.st==="cite"||n.ban.st==="run"||n.ban.st==="away")?n.ban:null,c=a.st!=="hide"&&a.st!=="flee"&&a.st!=="down"&&a.st!=="air",h=l||(c?a:null),u=n.pic&&n.pic.st==="stand"?n.pic:null;if(u&&(!h||this.ob==="pic")&&(h=u),s.st==="push")return t.fwd=s.t<this.emp?1:0,s.t>this.emp+.3&&(t.brake=!0),this.ob="foe",t;if(s.st==="charge")return this.charge(t,n,s,h,u),t;if(this.pl=null,s.mira=!1,!h)return s.st==="scrape"&&(t.hold=!1),t;let d=n.local(h),f=Qn(d.lx,d.lz),p=n.time-(n.llama||-9)<1.3,v=s.al<34;if(s.st==="free"&&this.huye>0){this.huye-=e;let m=Qn(s.x,s.z),g=gt(m-s.h);return t.turn=ve(-g*2,-1,1),t.fwd=br(s.x,s.z)>Re-4?0:1,p&&d.d<6.5&&(this.huye=0),t}if(s.st==="scrape")return t.hold=s.pow<this.pw&&s.t<2.2,t.turn=0,t.hold||(this.emp=2+o()*2.4),t;if(t.turn=ve(f*2.6,-1,1),d.d>11&&dn(f)<.6&&(t.fwd=p||l?1:.55),d.d<2.4&&h!==u&&(t.fwd=-1,dn(d.lx)<.9&&d.lz>0&&d.lz<2.1&&o()<e*2.2*this.k&&(t[d.lx>0?"tossR":"tossL"]=!0)),v)return this.wait=ci(this.wait,.3),t;if(p&&this.wait>r.pronto&&(this.wait=r.pronto*(.5+o()*.7)),this.wait<=0&&dn(f)<.5){if(this.wait=(1.3+o()*2)/Math.sqrt(this.k)+(r.pronto||0)*.8,this.ob=u&&o()<.42?"pic":"foe",r.manso&&o()<r.manso*.5&&!l)return this.huye=2.6,t;this.pw=.62+o()*.38,t.hold=!0}return t}charge(e,t,n,s,r){if(!s||s===r){if(s){let f=t.local(s);e.turn=ve(Qn(f.lx,f.lz)*4,-1,1)}return}let a=t.foe,o=this.b,l=Math.random,c=t.local(s),h=c.lz/ci(4,n.v);if(!this.pl){let f=o.lado&&s===a&&a.side===o.lado?.42:0,p=ve((o.mal+.03+n.se/100*.42)*this.k+f,.02,.78);this.pl={c:l()<p,t:.2+(.14+.05*this.k)*l()+.02*this.k,d:.1+l()*.1,err:l()<.12}}let u=this.pl;if(n.mira=s===a&&u.c&&h<(this.k>1.5?.95:1.1)&&c.lz>0,s!==a){c.lz>0&&(e.turn=ve(Qn(c.lx,c.lz)*3.2,-1,1)*(h>.16?.85:.2)),c.lz>.2&&c.lz<2.4&&dn(c.lx)<1.05&&l()<.12*this.k&&(e[c.lx>0?"tossR":"tossL"]=!0);return}if(c.lz<0)return;if(u.c&&h<u.t){let f=(am(c.lx)||1)*(u.err?-1:1);e.turn=f,h<u.d&&c.lz>.2&&(e[f>0?"tossR":"tossL"]=!0);return}let d=t.local({x:a.cx,z:a.cz});d.lz>.4&&(e.turn=ve(Qn(d.lx,d.lz)*3.4,-1,1)*(h>.2?.9:.5))}};var Re=21,hi=[.7,2.27,3.84,5.41],fn=Math.PI,cm=fn*2,ve=(i,e,t)=>i<e?e:i>t?t:i,hn=(i,e,t)=>i+(e-i)*t,gt=i=>(i=(i+fn)%cm,i<0?i+fn:i-fn),Hi=i=>i*fn/180,fc=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},tn=[{id:"astifino",name:"Astifino",kg:518,pelo:"Negro zaino",vel:1,giro:1,fza:1,sen:16,txt:"Equilibrado. Hace todo bien y nada regalado."},{id:"jaramago",name:"Jaramago",kg:467,pelo:"Colorado",vel:1.13,giro:1.14,fza:.82,sen:12,txt:"Ligero y pronto. Se revuelve en un palmo, pero se agota."},{id:"nubarron",name:"Nubarr\xF3n",kg:604,pelo:"C\xE1rdeno",vel:.94,giro:.88,fza:1.32,sen:12,txt:"Un cami\xF3n. Tumba caballos, aunque le cuesta girar."},{id:"requeson",name:"Reques\xF3n",kg:495,pelo:"Jabonero",vel:.97,giro:1.02,fza:.92,sen:34,txt:"El listo. Aprende pronto que detr\xE1s del trapo hay un se\xF1or."}],$t=[{id:"pardillo",read:.15,name:"Nicasio Pardillo",alias:"Pardillito",plaza:"Port\xE1til de Valdehigos",zafa:.25,react:.39,foot:1.95,gap:1.06,arte:.85,dist:7.5,ego:1,feint:.25,lunge:.58,wind:.15,suit:3120783,hair:2759186,txt:"Debuta con caballos y le tiemblan las medias. Reacciona tarde."},{id:"candiles",read:.35,name:"Paco Candiles",alias:"Candilejo",plaza:"Plaza de Almendral\xF3n",zafa:.4,react:.34,foot:2.3,gap:1.1,arte:1,dist:7,ego:1.7,feint:.4,lunge:.54,wind:.3,suit:14178108,hair:1380366,txt:"Torea para el tendido. En cuanto le aplauden, te da la espalda."},{id:"notario",read:.55,name:"Ferm\xEDn Oropel",alias:"El Notario",plaza:"Plaza de Montearroz",zafa:.6,react:.29,foot:2.65,gap:1.22,arte:.92,dist:8,ego:.6,feint:.5,lunge:.5,wind:.2,suit:7045012,hair:4866104,txt:"Fr\xEDo y correcto. No se f\xEDa nunca y no deja el cuerpo a la vista."},{id:"centella",read:.55,name:"L\xE1zaro Centella",alias:"Centellita",plaza:"Plaza de Puerto Claro",zafa:.7,react:.27,foot:2.75,gap:1.1,arte:1.2,dist:6,ego:1.5,feint:.55,lunge:.47,wind:.75,suit:9060272,hair:1707786,txt:"Se pasa los pitones por la faja. En esta plaza sopla el viento."},{id:"mudo",read:.75,name:"Eusebio Callado",alias:"El Mudo",plaza:"Plaza de Ciudad Vieja",zafa:.85,react:.23,foot:3.1,gap:1.18,arte:1.15,dist:8.5,ego:.8,feint:.65,lunge:.44,wind:.35,suit:2375790,hair:7235168,txt:"Cita de lejos y no dice ni mu. Cambia la tela de mano sin avisar."},{id:"luna",read:.95,name:"Baltasar Luna",alias:"Maestro Luna",plaza:"Monumental del Reino",zafa:1,react:.2,foot:3.25,gap:1.18,arte:1.3,dist:7.5,ego:1.05,feint:.75,lunge:.41,wind:.45,suit:15787730,hair:9209728,txt:"Veinte a\xF1os mandando. Si lo coges a \xE9l, te ponen una calle."}],hm={id:"maletilla",name:"El maletilla",alias:"de pr\xE1cticas",plaza:"Plaza de tientas",zafa:.1,react:.55,foot:1.1,gap:.94,arte:.5,dist:7,ego:1,feint:0,lunge:.8,wind:0,suit:9402972,hair:3810326,txt:""},db={suave:{react:1.3,foot:.82,zafa:.6,dmg:.75,lunge:1.2},normal:{react:1,foot:1,zafa:1,dmg:1,lunge:1},dura:{react:.84,foot:1.12,zafa:1.25,dmg:1.2,lunge:.88}},Ru=i=>i??.5,lm=new Set(["o","f","diff","up","ev","hist","rnd","J","ht","hb","red","practice","sVel","sGiro","sFza","windBase","pull","steer"]),Da=class{constructor(e){this.o=e,this.sd=(e.seed||1)|0,this.ht=!!e.ht,this.hb=e.hb!==!1,this.lag=0,this.llama=-9,this.J=Sr(),this.rnd=()=>{this.sd=this.sd+1831565813|0;let r=this.sd,a=Math.imul(r^r>>>15,1|r);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296};let t=e.bull,n=this.up=Object.assign({fza:0,vel:0,giro:0,sen:0,tem:0,pie:0,val:0,esp:0},e.up),s=this.diff=db[e.diff||"normal"];this.sVel=t.vel*(1+n.vel*.035),this.sGiro=t.giro*(1+n.giro*.05),this.sFza=t.fza*(1+n.fza*.09),this.practice=e.mode==="practice",this.f=Object.assign({},e.foe),this.f.react*=s.react,this.f.foot*=s.foot,this.f.lunge*=s.lunge,this.f.zafa=Math.min(1.15,Ru(this.f.zafa)*s.zafa),this.time=0,this.ev=[],this.over=null,this.slow=1,this.hist=[],this.bull={x:0,z:-Re+2.5,h:0,v:0,st:"free",t:0,pow:0,vmax:0,toss:0,tside:0,tcd:0,al:100,fz:100,br:28,se:ve(t.sen+n.sen*6,0,90),idle:0,run:0,sticks:0,shake:0,passed:0},this.pub=20,this.faena=0,this.avisos=0,this.pass=0,this.link=0,this.lastPass=-9,this.tossN=0,this.banN=0,this.puyas=0,this.stats={pases:0,derrotes:0,cogidas:0,sustos:0,derribo:0,pares:0,banCog:0,metros:0,quites:0,bestLink:0},this.petition=0,this.petCh=0,this.killN=0,this.windDir=this.rnd()*cm,this.wind=0,this.gust=0,this.windBase=e.wind==null?this.f.wind:e.wind,this.foe={x:0,z:4,h:fn,st:"hide",t:0,side:1,valor:3,conf:12,cx:0,cz:0,cy:0,vx:0,vz:0,capote:!0,goal:null,low:1,series:0,y:0,spin:0,out:!1,bur:0,cited:0,mv:0,pose:"stand"},Object.assign(this.foe,{valor:this.maxV(),cape:1,rch:1.1,sue:0,go:!1,tem:0,tg:0,steps:0,view:fn,inv:0}),this.hideAt(0),this.pic=null,this.ban=null,this.tc=0,this.tt=0,this.gap=0,this.kill=null,this.setTercio(this.practice?3:1)}emit(e,t){this.ev.push(Object.assign({t:e},t))}hideAt(e){let t=this.foe,n=hi[e];t.bur=e,t.x=Math.sin(n)*(Re+.55),t.z=Math.cos(n)*(Re+.55)}local(e,t=this.bull){let n=e.x-t.x,s=e.z-t.z,r=Math.sin(t.h),a=Math.cos(t.h);return{lz:n*r+s*a,lx:-n*a+s*r,d:Math.hypot(n,s)}}setTercio(e){this.tercio=e,this.tt=0;let t=this.foe;if(this.emit("tercio",{n:e}),e===1){t.capote=!0,t.out=!1,t.st="hide",t.t=-1.2,t.sue=0,this.ht&&this.hEnter(0,5);let n=1.5;this.pic={x:Math.sin(n-1.4)*(Re-1.9),z:Math.cos(n-1.4)*(Re-1.9),h:n,st:"wait",t:0,push:0,on:!1,n:0,fall:0,a:n}}else e===2?(t.out=!0,t.st!=="hide"&&t.st!=="down"&&t.st!=="air"&&this.flee(),this.pic&&this.pic.st!=="gone"&&(this.pic.st="leave"),this.gap=2.6,this.banLeft=3):(t.capote=!1,t.out=!1,t.st="hide",t.t=-1.5,t.sue=0,t.rep=[],this.ht&&(this.practice?this.hEnter(0,3):this.hEnter()),this.ban=null,this.faena=this.practice?0:this.faena*.4)}flee(){let e=this.foe,t=0,n=1e9;hi.forEach((s,r)=>{let a=Math.hypot(Math.sin(s)*Re-e.x,Math.cos(s)*Re-e.z);a<n&&(n=a,t=r)}),e.bur=t,e.st="flee",e.t=0}step(e,t,n){if(n&&(this.J=n),n=this.J,this.over){this.over.t+=e,this.cloth(e);return}this.time+=e,this.tt+=e;let s=this.bull,r=this.foe,a=.5+.5*Math.sin(this.time*.9+Math.sin(this.time*.37)*2.2)*Math.sin(this.time*.53+1.3);this.wind=this.windBase*(.35+a*.9);let o=this.windBase>.12&&this.windBase*a>.3&&a>.62;o&&!this.gust&&this.emit("racha"),this.gust=o?1:0,this.bullStep(e,t),this.red||this.hist.push(s.x,s.z,s.h,this.time),this.hist.length>4*400&&this.hist.splice(0,400),this.pic&&this.picStep(e,t),(this.ban||this.tercio===2)&&this.banStep(e),this.kill?this.killStep(e,t,n):this.ht?this.hStep(e,n):this.foeStep(e),this.cloth(e),this.meters(e),this.flow(e);let l=1,c=r.st==="pass"?r:this.ban&&this.ban.st==="run"?this.ban:null;if(c){let h=this.local(c),u=h.lz/Math.max(4,s.v+(c===r?0:5));h.lz>.2&&u<.6&&Math.abs(h.lx)<2.6&&(l=this.ht?this.hb?.86:.84-.015*this.up.tem:1-(.22+.42*s.se/100))}this.kill&&this.kill.ph==="go"&&(l=1-.35*s.se/100),this.hitStop>0&&(this.hitStop-=e,l=.22),this.slow=l}past(e){let t=this.hist,n=this.time-e;for(let s=t.length-4;s>=0;s-=4)if(t[s+3]<=n)return{x:t[s],z:t[s+1],h:t[s+2]};return this.bull}target(){let e=this.foe,t=this.bull;if(this.ban&&(this.ban.st==="run"||this.ban.st==="cite"||this.ban.st==="mano"))return this.ban;if(e.st==="hide"||e.st==="flee"||e.st==="down"||e.st==="air")return this.pic&&this.pic.st==="stand"?this.pic:this.ban||null;if(this.pic&&this.pic.st==="stand"){let n=this.local(e),s=this.local(this.pic),r=a=>Math.abs(Math.atan2(a.lx,a.lz));if(r(s)<r(n)-.15)return this.pic}return e}bullStep(e,t){let n=this.bull,s=.72+.28*n.fz/100;n.t+=e,n.tcd=Math.max(0,n.tcd-e),n.toss>0&&(n.toss=Math.max(0,n.toss-e)),(t.tossL||t.tossR)&&n.tcd<=0&&n.st!=="stun"&&!this.kill&&(n.toss=.34,n.tcd=.6,n.tside=t.tossR?1:-1,n.al=Math.max(0,n.al-3),this.stats.derrotes++,this.emit("derrote"));let r=0,a=0,o=7;if(this.kill){n.st="free",n.v*=Math.exp(-6*e),n.al=Math.min(100,n.al+10*e);let p=Math.atan2(this.foe.x-n.x,this.foe.z-n.z);n.h+=ve(gt(p-n.h),-2*e,2*e)}else if(n.st==="free"||n.st==="scrape")if(t.hold&&n.al>8){n.st!=="scrape"&&(n.st="scrape",n.t=0,n.pow=0,this.emit("escarba"));let p=ve(n.al/55,.25,1);n.pow=Math.min(p,n.pow+e/.95),a=0,o=12,n.al=Math.min(100,n.al+7*e);let v=this.target();if(v){let m=n.se/100,g=v===this.foe?hn(v.cx,v.x,m):v.x,b=v===this.foe?hn(v.cz,v.z,m):v.z,x=gt(Math.atan2(g-n.x,b-n.z)-n.h);t.turn||(n.h+=ve(x*6,-Hi(165)*this.sGiro,Hi(165)*this.sGiro)*e)}r=t.turn*Hi(60)}else n.st==="scrape"?n.pow>.22?(n.st="charge",n.t=0,n.run=0,n.passed=0,n.v=Math.max(n.v,4),n.vmax=hn(6.2,11.2,n.pow)*this.sVel*s,n.al=Math.max(0,n.al-14-16*n.pow),n.fz=Math.max(0,n.fz-1.2/this.sFza),n.idle=0,this.emit("embiste",{p:n.pow})):n.st="free":(a=t.fwd>0?3.1*t.fwd:1.3*t.fwd,r=t.turn*Hi(n.v>1.5?135:165)*this.sGiro,n.al=Math.min(100,n.al+(Math.abs(n.v)<.6?21:13)*(.6+.4*n.fz/100)*e),t.brake&&n.tcd<=0&&t.turn&&(n.h-=t.turn*Hi(120)*e));else if(n.st==="charge"){a=n.vmax,o=15,n.run+=n.v*e,this.stats.metros+=n.v*e,r=t.turn*Hi(this.ht?this.hb?50:66:61)*this.sGiro*(1-.022*n.v);let p=this.foe;if(p.st==="pass"||p.st==="cite"||p.st==="zafa"){let v=p.cx-n.x,m=p.cz-n.z,g=Math.hypot(v,m),b=gt(Math.atan2(v,m)-n.h);if(g<9&&g>.8&&Math.abs(b)<1.1){let x=Hi(40)*(1-.85*n.se/100)*(this.gust?.3:1)*(this.ht?(p.go?.6+.65*p.tem:.85)*this.suerte().tira*(1+this.up.tem*.05):1);this.pull=ve(b*3,-x,x),n.h+=this.pull*e}else this.pull=0}else this.pull=0;t.brake&&n.t>.15?(n.st="brake",n.t=0,n.al=Math.max(0,n.al-6),this.emit("freno")):(n.t>2.7||n.passed&&this.time-n.passed>.42||n.t>.5&&n.v<1)&&(n.st="recover",n.t=0)}else n.st==="brake"?(a=0,o=24,r=t.turn*Hi(235)*this.sGiro,n.t>.5&&(n.st="free",n.t=0)):n.st==="recover"?(a=2,o=17,r=t.turn*Hi(110)*this.sGiro,n.v<3.2&&(n.st="free",n.t=0)):n.st==="stun"?(a=0,o=30,n.t>.75&&(n.st="free",n.t=0)):n.st==="push"&&(a=0,o=60);n.h=gt(n.h-r*e),this.steer=t.turn,n.v+=ve(a-n.v,-o*e,o*e),n.x+=Math.sin(n.h)*n.v*e,n.z+=Math.cos(n.h)*n.v*e,n.st==="free"&&Math.abs(n.v)<4&&(n.idle+=e),(n.st==="charge"||n.st==="push")&&(n.idle=0);let c=n.x+Math.sin(n.h)*1.25,h=n.z+Math.cos(n.h)*1.25,u=Math.hypot(c,h),d=(p,v,m)=>{let g=-(Math.sin(n.h)*p+Math.cos(n.h)*v)*n.v;n.x+=p*m,n.z+=v*m,g>6&&n.st!=="stun"?(n.st="stun",n.t=0,n.v=-1.5,n.fz=Math.max(1,n.fz-2.5/this.sFza),this.emit("tablas",{x:c,z:h})):n.v>0&&(n.v*=Math.exp(-5*e))};u>Re-.15&&d(-c/u,-h/u,u-(Re-.15));let f=Math.hypot(n.x,n.z);f>Re-.75&&(n.x*=(Re-.75)/f,n.z*=(Re-.75)/f);for(let p of hi){let v=Math.sin(p)*(Re-.75),m=Math.cos(p)*(Re-.75),g=c-v,b=h-m,x=Math.hypot(g,b)||1;x<1.25&&d(g/x,b/x,1.25-x)}}hitTest(e){let t=this.bull,n=this.local(e);n.act=t.toss>.05&&t.toss<.31;let s=.38+(n.act&&Math.sign(n.lx)===t.tside?this.ht?this.hb?.34:.44:.46:0);return n.hit=n.lz>.4&&n.lz<2.05&&Math.abs(n.lx)<s&&(t.v>4||n.act),n}throwMan(e,t){let n=this.bull;e.st="air",e.t=0,e.y=.4,e.vy=6.4+n.v*.12;let s=n.toss>0?n.tside:Math.sign(t.lx)||1;e.ax=Math.sin(n.h)*(2+n.v*.22)-Math.cos(n.h)*s*1.8,e.az=Math.cos(n.h)*(2+n.v*.22)+Math.sin(n.h)*s*1.8,e.spin=0,e.spinV=7+this.rnd()*4,this.hitStop=.16}airStep(e,t){e.vy-=13*t,e.y+=e.vy*t,e.x+=e.ax*t,e.z+=e.az*t,e.spin+=e.spinV*t;let n=Math.hypot(e.x,e.z);n>Re-.6&&!e.over&&(e.x*=(Re-.6)/n,e.z*=(Re-.6)/n),e.y<=0&&e.vy<0&&(e.y=0,e.st="down",e.t=0,this.emit("suelo",{x:e.x,z:e.z}))}pickGoal(e){let t=this.foe,n=this.bull,s,r;if(this.tercio===1&&this.pic&&this.pic.st==="stand"){let l=this.pic,c=7+this.rnd()*2,h=l.a+(this.rnd()-.5)*.9;s=l.x-Math.sin(h)*c,r=l.z-Math.cos(h)*c}else{let l=Math.atan2(-n.x,-n.z)+(this.rnd()-.5)*(e?1:1.6),c=e?5:this.f.dist;s=n.x+Math.sin(l)*c,r=n.z+Math.cos(l)*c}let a=Math.hypot(s,r),o=Re-5.5;a>o&&(s*=o/a,r*=o/a),t.goal={x:s,z:r}}beginPass(e){let t=this.foe,n=this.local(t),s=t.conf/100;t.desp=t.st==="desplante",t.st="pass",t.t=0,t.ready=e,t.run0=n.d,t.crossed=!1,t.changed=!1,t.shoved=!1,t.minL=9,t.rE=this.f.react*(.92+this.rnd()*.16)+(e?0:.1)+(this.gust?.12:0)+(t.desp?.3:0),t.fE=this.f.foot*(1-.4*s)*(t.desp?.45:1),t.gE=this.f.gap*(1-.2*s),t.remate=t.series>=3&&this.rnd()<.5||t.series>=5;let r=ve((6-n.d)/4,0,1)*(t.desp?0:1),a=Ru(this.f.zafa);if(t.rE*=1-(.35+.25*a)*r,t.fE*=1+(.7+.5*a)*r,t.salta=this.rnd()<.12+.6*a&&!t.desp,t.hop=0,!e){let o=n.lx;t.side=o>0?-1:1}t.willSwap=e&&this.f.id==="mudo"||e&&this.rnd()<.12?this.rnd()<.5:!1}ganaTerreno(e,t,n){let s=this.foe,r=this.bull,a=(s.x-r.x)/(t.d||1),o=(s.z-r.z)/(t.d||1),l=-Math.cos(r.h),c=Math.sin(r.h);(!s.lado||s.t<.05)&&(s.lado=Math.abs(t.lx)>.25?Math.sign(t.lx):-s.side);let h=t.lz>-.5?ve(1.5-Math.abs(t.lx)/3,.25,1.2):.3,u=a*.85+l*s.lado*h,d=o*.85+c*s.lado*h,f=Math.hypot(s.x,s.z)||1,p=s.x/f,v=s.z/f,m=u*p+d*v,g=ve((f-(Re-6))/3.5,0,1);if(m>0&&g>0){u-=p*m*g*1.15,d-=v*m*g*1.15;let x=-v,_=p,T=Math.sign(u*x+d*_)||1;u+=x*T*g*.8,d+=_*T*g*.8}let b=Math.hypot(u,d)||1;s.x+=u/b*n*e,s.z+=d/b*n*e,s.mv=n}foeStep(e){let t=this.foe,n=this.bull,s=this.f;t.t+=e,t.mv=0,t.pose="stand";let r=this.local(t),a=Math.atan2(n.x-t.x,n.z-t.z),o=n.st==="charge",l=(m,g=7)=>{t.h+=ve(gt(m-t.h),-g*e,g*e)},c=(m,g,b)=>{let x=m-t.x,_=g-t.z,T=Math.hypot(x,_);if(T<.12)return!0;let M=Math.min(T,b*e);return t.x+=x/T*M,t.z+=_/T*M,t.mv=b,T<.3},h=o&&r.lz>.6&&r.lz<13&&Math.abs(r.lx)<1.2+r.lz*.32,u=Ru(s.zafa),d=3.3+1.5*u,f=3.5+1.5*u;switch(!o&&n.st!=="push"&&n.st!=="stun"&&r.d<d+(n.st==="scrape"?.9:0)&&(r.lz>-.6||r.d<2)&&(n.st==="scrape"||n.v>.8||n.toss>0||r.d<2.7)&&(t.st==="walk"||t.st==="cite"||t.st==="settle"&&t.t>.12)&&(t.st="zafa",t.t=0,t.lado=0,this.emit("zafa")),t.st){case"zafa":if(t.pose="cite",l(a,10),h){this.beginPass(r.d>3+(1-u));break}this.ganaTerreno(e,r,f*(n.toss>0&&r.d<2.6?1.35:1));{let m=this.hitTest(t);if(m.hit){this.gore(m);break}}(r.d>d+1.3&&t.t>.25||r.lz<-1.2&&r.d>2.4||t.t>3.2)&&(t.st="cite",t.t=.8,t.cited=0,t.side=r.lx>0?-1:1);break;case"hide":if(t.pose="hide",l(Math.atan2(-t.x,-t.z)),!t.out&&t.t>3&&r.d<=4.5&&(this.hideAt((t.bur+2)%4),t.t=.5),!t.out&&t.t>2.2&&this.tt>1.2&&r.d>4.5){t.st="walk",t.t=0,t.y=0;let m=hi[t.bur];t.x=Math.sin(m+.085)*(Re-.6),t.z=Math.cos(m+.085)*(Re-.6),this.pickGoal()}break;case"flee":{let m=hi[t.bur];t.pose="run",t.h=Math.atan2(Math.sin(m)*Re-t.x,Math.cos(m)*Re-t.z),c(Math.sin(m)*(Re+.4),Math.cos(m)*(Re+.4),5.6)&&(this.hideAt(t.bur),t.st="hide",t.t=0);break}case"walk":if(l(r.d<9?a:Math.atan2(t.goal.x-t.x,t.goal.z-t.z)),h){this.beginPass(!1);break}t.t>6&&this.pickGoal(),(c(t.goal.x,t.goal.z,r.d<4?3.4:r.d>11?3.9:2.8)||r.d<s.dist&&r.d>4.5&&t.t>.8&&Math.abs(Math.atan2(r.lx,r.lz))<.5)&&(t.st="cite",t.t=0,t.cited=0,t.side=this.rnd()<.5?1:-1);break;case"cite":if(t.pose="cite",l(a),h){this.beginPass(!0);break}if(t.t-t.cited>2.1&&(t.cited=t.t,this.emit("cita",{x:t.x,z:t.z})),(r.d>s.dist+2||t.t>5)&&r.d>4.2){let m=1.15*e;t.x+=Math.sin(a)*m,t.z+=Math.cos(a)*m,t.mv=1.1}if(r.d<2.6&&(t.x-=Math.sin(a)*2.2*e,t.z-=Math.cos(a)*2.2*e,t.mv=2),r.d<1.9&&r.lz>0&&n.toss>0){let m=this.hitTest(t);m.hit&&this.gore(m)}t.conf>62&&!this.practice&&this.tercio===3&&t.t>1.4&&r.d>4&&this.rnd()<e*.16*s.ego&&(t.st="desplante",t.t=0,this.emit("desplante"));break;case"desplante":if(t.pose="desplante",l(a+fn*.82,5),h){this.beginPass(!0);break}t.t>3&&(t.st="cite",t.t=0,t.cited=0,t.conf=Math.min(100,t.conf+8),this.faena+=4,this.pub+=4);break;case"pass":this.passStep(e,r,l,a);break;case"settle":if(l(a,9),h&&t.t>.12){this.beginPass(t.t>.45);break}t.t>.7&&(t.series>=4||t.rematado?(t.series=0,t.rematado=!1,t.st="walk",t.t=0,this.pickGoal()):r.d>8.5?(t.st="walk",t.t=0,this.pickGoal(!0)):(t.st="cite",t.t=.6,t.cited=-1,this.rnd()<.35&&(t.side=-t.side)));break;case"stumble":t.pose="stumble",t.t>.8&&(t.st="settle",t.t=.2);break;case"air":this.airStep(t,e),t.pose="air";break;case"down":t.pose="down",t.valor<=0?t.t>.9&&this.end("enfermeria"):t.t>1.5&&(t.y=0,t.spin=0,this.flee());break}let v=Math.hypot(t.x,t.z);t.st!=="hide"&&t.st!=="flee"&&v>Re-1&&(t.x*=(Re-1)/v,t.z*=(Re-1)/v)}passStep(e,t,n,s){let r=this.foe,a=this.bull;r.pose="pass";let o=-Math.cos(a.h),l=Math.sin(a.h),c=t.lz/Math.max(3,a.v),h=this.past(r.rE),u=this.past(r.rE+.07),d=gt(h.h-u.h)/.07,f=this.local(r,h).lx,p=f+(this.f.read||0)*.5*d*a.v*ve(c,0,.6)*ve(c+r.rE,0,.9),v=-p*r.side<-f*r.side?p:f;if(r.crossed)n(s,6);else{!r.changed&&r.ready&&c>.5&&(f*r.side>.35||r.willSwap&&c>.8&&c<1.05)&&(r.side=-r.side,r.changed=!0,r.fE*=1.5,this.emit("cambio"));let g=-v*r.side;if(c<1.15&&t.lz>-.3&&g<r.gE){let b=ve((r.gE-g)/.16,0,r.fE)*-r.side;r.x+=o*b*e,r.z+=l*b*e,r.mv=Math.abs(b)*.6}if(r.salta&&!r.hop&&a.toss>0&&t.lz>1.9&&t.lz<6.5&&(Math.sign(t.lx)||1)===a.tside&&(r.hop=.24,this.emit("salta")),r.hop>0)if(r.hop=Math.max(-1,r.hop-e),r.hop>0){let b=(Math.sign(t.lx)||1)*4.6;r.x+=o*b*e,r.z+=l*b*e,r.mv=3}else r.hop=-1;if(n(Math.atan2(-Math.sin(a.h)*.55+o*r.side,-Math.cos(a.h)*.55+l*r.side),8),a.st!=="charge"&&t.lz>1.6){r.st="cite",r.t=0,r.cited=0;return}t.lz<0&&(r.crossed=!0,r.minL=Math.abs(t.lx),a.passed=a.passed||this.time)}let m=this.hitTest(r);if(m.hit&&(a.st==="charge"||m.act))return this.gore(m);if(!r.shoved&&t.lz>-1.2&&t.lz<=.4&&Math.abs(t.lx)<.46&&a.v>4){r.shoved=!0;let g=Math.sign(t.lx)||1;r.x+=o*g*.35,r.z+=l*g*.35,r.conf=Math.max(0,r.conf-22),this.faena=Math.max(0,this.faena-4),a.se=Math.min(100,a.se+4),this.stats.sustos++,this.pub+=2,this.emit("achuchon"),r.st="stumble",r.t=0,a.passed=a.passed||this.time,this.link=0;return}(t.lz<-2.1||r.crossed&&a.st!=="charge"&&t.d>1.6||r.t>3.5)&&this.finishPass()}finishPass(){let e=this.foe,t=this.bull;if(e.st="settle",e.t=0,!e.crossed)return;if(e.minL>2.5){this.emit("falso");return}let n=ve(1.75-e.minL,0,1.1),s=ve(e.run0/9,.35,1.15),r=this.time-this.lastPass<5.5;this.link=r?this.link+1:1,this.lastPass=this.time,this.stats.pases++,this.stats.bestLink=Math.max(this.stats.bestLink,this.link),e.series++;let a=(.55+n*.75)*(1+Math.min(4,this.link-1)*.13)*(e.ready?1:.6),o=e.desp?"Arrucina":e.ready?e.remate?e.capote?"Media ver\xF3nica":"Pase de pecho":e.changed?e.capote?"Chicuelina":"Cambio de mano":e.capote?"Ver\xF3nica":e.side*1>0?"Natural":"Derechazo":"Se lo quita como puede";e.remate&&(e.rematado=!0),this.faena+=6.2*a*this.f.arte*(e.capote?.5:1),e.conf=Math.min(100,e.conf+6.5*this.f.ego*(.6+n*.6)),t.br=Math.min(100,t.br+3.7*s),t.se=Math.min(100,t.se+2.6*(this.o.bull.id==="requeson"?1.5:1)),this.pub+=4.5*a,this.petition&&this.petCh++,this.emit("pase",{tipo:o,q:a,link:this.link})}gore(e){let t=this.foe,n=this.bull;this.throwMan(t,e),(this.tercio===3||t.valor>this.maxV()-1)&&t.valor--,t.conf=8,t.series=0,this.faena=Math.max(0,this.faena-14),this.link=0,n.passed=n.passed||this.time,n.se=Math.min(100,n.se+(this.ht?this.hb?5:4:9)),n.br=Math.min(100,n.br+7),this.pub+=5,this.stats.cogidas++,this.emit("voltereta",{left:t.valor,x:t.x,z:t.z})}picStep(e,t){let n=this.pic,s=this.bull;if(n.t+=e,n.st==="wait"){(this.tt>20||this.stats.pases>=4)&&(n.st="enter",n.t=0,this.emit("picador"));return}if(n.st==="enter"){let a=Math.atan2(n.x,n.z),o=a+ve(gt(n.a-a),-.3*e,.3*e),l=ve(1-Math.abs(gt(n.a-a))*2.5,0,1),c=Re-1.9-1.8*l;n.x=Math.sin(o)*c,n.z=Math.cos(o)*c,n.h=o+fn/2,Math.abs(gt(n.a-o))<.01&&(n.st="stand",n.t=0);return}if(n.st==="leave"){let a=Math.atan2(n.x,n.z),o=n.a+1.5,l=a+ve(gt(o-a),-.16*e,.16*e);n.x=Math.sin(l)*(Re-1.9),n.z=Math.cos(l)*(Re-1.9),n.h=l+fn/2,(n.t>9||Math.abs(gt(o-a))<.05)&&(n.st="gone");return}if(n.st==="fallen"){n.fall=Math.min(1,n.fall+e*2.4),n.t>3&&(n.st="leave",n.t=0);return}if(n.st!=="stand")return;let r=this.local(n);if(s.st!=="push"){let a=Math.atan2(s.x-n.x,s.z-n.z)+fn/2;n.h+=ve(gt(a-n.h),-.35*e,.35*e);let o=s.x+Math.sin(s.h)*1.35,l=s.z+Math.cos(s.h)*1.35,c=o-n.x,h=l-n.z,u=Math.sin(n.h),d=Math.cos(n.h),f=c*u+h*d,p=-c*d+h*u;if(Math.abs(f)<1.25&&Math.abs(p)<.95)if(s.v>5&&s.st==="charge"&&n.t>1)s.st="push",s.t=0,n.push=n.push*.45+.08+.3*ve(s.v/10.5,0,1.1)*(Math.abs(f)>.75?1.35:1),n.t=0,this.emit("peto",{x:o,z:l});else{let v=(Math.sign(p)||1)*(.95-Math.abs(p));s.x+=-d*v,s.z+=u*v,s.v*=.8,s.st==="charge"&&(s.st="recover")}}else{let a=t.fwd>0||t.hold?1:0;if(n.push+=(a?.118*this.sFza*(.6+.4*s.fz/100):-.12)*e,s.fz=Math.max(4,s.fz-5.4*this.diff.dmg/this.sFza*e),s.br=Math.min(100,s.br+(a?6.5:1)*e),this.pub+=3*a*e,n.push>=1){n.st="fallen",n.t=0,n.n++,s.st="recover",s.v=-1,this.stats.derribo=1,s.se=Math.min(100,s.se+8),s.br=Math.min(100,s.br+12),this.pub+=14,this.emit("derribo",{x:n.x,z:n.z});return}(s.t>4.6||(t.fwd<0||t.brake)&&s.t>.3)&&(s.st="free",s.t=0,s.v=-2.6,n.n++,n.t=0,this.puyas++,this.emit("puyazo",{n:n.n,s:s.t}),s.idle===0&&(s.idle=0))}}banStep(e){let t=this.bull,n=this.ban;if(!n||n.st==="gone"){if(this.tercio!==2){this.ban=null;return}if(this.gap-=e,this.gap<=0&&this.banLeft>0){this.banLeft--;let o=t.h+(this.rnd()-.5)*1.1,l=t.x+Math.sin(o)*15,c=t.z+Math.cos(o)*15,h=Math.hypot(l,c),u=Re-2.2;if(h>u&&(l*=u/h,c*=u/h),Math.hypot(l-t.x,c-t.z)<10){let d=Math.hypot(t.x,t.z)||1;l=-t.x/d*13,c=-t.z/d*13}this.ban={x:l,z:c,h:0,view:Math.atan2(t.x-l,t.z-c),st:this.ht?"mano":"cite",t:0,side:this.rnd()<.5?1:-1,y:0,spin:0,v:0,mv:0,has:!0,i:3-this.banLeft,pose:"ban"},this.emit("banCite")}return}if(n.st==="mano")return this.hBan(e,this.J);n.t+=e,n.mv=0;let s=this.hitTest(n),r=Math.atan2(t.x-n.x,t.z-n.z),a=()=>{this.throwMan(n,s),n.has=!1,t.se=Math.min(100,t.se+7),t.br=Math.min(100,t.br+6),this.pub+=6,this.stats.banCog++,this.emit("banCog",{x:n.x,z:n.z})};if(n.st==="cite")n.pose="ban",n.h+=ve(gt(r-n.h),-5*e,5*e),(n.t>1.5||t.st==="charge"&&s.d<11)&&(n.st="run",n.t=0,this.emit("banRun",{side:n.side}));else if(n.st==="run"){n.pose="banrun",n.v=Math.min(6.1,n.v+9*e);let o=this.past(this.f.react*.7),l=Math.sin(o.h),c=Math.cos(o.h),h=.92+ve((s.d-3)*.42,0,3.2),u=o.x+l*.7-c*n.side*h,d=o.z+c*.7+l*n.side*h;if(n.h+=ve(gt(Math.atan2(u-n.x,d-n.z)-n.h),-5*e,5*e),n.x+=Math.sin(n.h)*n.v*e,n.z+=Math.cos(n.h)*n.v*e,n.mv=n.v,s.hit)return a();s.lz>-.1&&s.lz<1.45&&Math.abs(s.lx)<1.25?(n.st="away",n.t=0,n.has=!1,t.sticks++,t.fz=Math.max(4,t.fz-7*this.diff.dmg/this.sFza),t.br=Math.min(100,t.br+3),this.pub+=4,this.stats.pares++,this.emit("par",{n:t.sticks})):(n.t>6||s.lz<-.3&&s.d<4)&&(n.st="away",n.t=0,this.stats.quites++,this.pub+=1,t.se=Math.min(100,t.se+3),this.emit("banFalso"))}else if(n.st==="away"){n.pose="run";let o=Math.hypot(n.x,n.z)||1,l=n.x/o,c=n.z/o,h=(n.x-t.x)/s.d,u=(n.z-t.z)/s.d,d=l*.9+h*.7,f=c*.9+u*.7;if(n.h+=ve(gt(Math.atan2(d,f)-n.h),-6*e,6*e),n.x+=Math.sin(n.h)*6.3*e,n.z+=Math.cos(n.h)*6.3*e,n.mv=6.3,s.hit&&n.t>.35)return a();o>Re-.9&&(n.st="vault",n.t=0,this.emit("salto",{x:n.x,z:n.z}))}else if(n.st==="vault"){n.pose="vault";let o=Math.hypot(n.x,n.z);n.h=Math.atan2(n.x,n.z),n.x+=n.x/o*3.2*e,n.z+=n.z/o*3.2*e,n.y=Math.sin(ve(n.t/.75,0,1)*fn)*1.5,n.t>.75&&(n.st="gone",this.gap=2.2)}else n.st==="air"?(n.pose="air",this.airStep(n,e)):n.st==="down"&&(n.pose="down",n.t>1.2&&(n.y=0,n.spin=0,n.st="away",n.t=0))}startKill(){let e=this.foe;this.kill||(this.kill={ph:"walk",t:0,n:0,wait:0,feints:0,early:0,head:.8,hp:this.rnd()*6,lock:0},e.st="kill",e.y=0,e.spin=0,Math.hypot(e.x,e.z)>Re-2&&(e.x*=.85,e.z*=.85),this.emit("matar"))}killStep(e,t,n){let s=this.kill,r=this.foe,a=this.bull;s.t+=e,r.t+=e,r.mv=0,r.pose="perfil",s.lock=Math.max(0,(s.lock||0)-e);let o=this.hb&&(t.tossL||t.tossR||t.press)&&!s.lock;this.ht&&(r.view=gt(Math.atan2(a.x-r.x,a.z-r.z))),this.hb||(s.hp+=e*(1.75+a.se*.012)*(s.ph==="go"?.55:1),s.head=.5+.5*Math.sin(s.hp+Math.sin(s.hp*.43)*1.3));let l=Math.atan2(r.x-a.x,r.z-a.z),c=l+fn;r.h+=ve(gt(c-r.h),-5*e,5*e);let h=3.7,u=d=>{r.x=a.x+Math.sin(a.h)*d,r.z=a.z+Math.cos(a.h)*d};if(s.ph==="walk"){r.pose="stand",Math.hypot(a.x+Math.sin(a.h)*h,a.z+Math.cos(a.h)*h)>Re-1.2&&(a.h=gt(a.h+1.4*e));let f=a.x+Math.sin(a.h)*h,p=a.z+Math.cos(a.h)*h,v=f-r.x,m=p-r.z,g=Math.hypot(v,m);if(g<.25||s.t>5)u(h),s.ph="wait",s.t=0,s.wait=1.1+this.rnd()*1.5,this.emit("perfila");else{let b=Math.min(g,3.4*e);r.x+=v/g*b,r.z+=m/g*b,r.mv=3}}else if(s.ph==="wait"&&this.ht)u(h),o&&s.t>.3&&(s.lock=.85,this.emit("pronto"),a.toss=.34,a.tside=1),n.alt&&s.t>.3?(s.ph="feint",s.t=0,this.emit("amago")):(n.go&&s.t>.45||s.t>9)&&(s.ph="go",s.t=0,s.dur=this.f.lunge*(this.hb?.84:1)*(.86+.24*a.fz/100),this.emit("entra"));else if(s.ph==="feint"&&this.ht)r.pose="amago",u(h-.35*Math.sin(ve(s.t/.42,0,1)*fn)),o&&(s.lock=.85,this.emit("pronto"),a.toss=.34,a.tside=1),s.t>.42&&(s.ph="wait",s.t=.3);else if(s.ph==="wait")u(h),o&&s.t>.35&&(s.early++,s.lift=.35,this.emit("pronto"),s.wait=s.t+.42,a.toss=.34,a.tside=1),s.t>s.wait&&(!s.early&&s.feints<2&&this.rnd()<this.f.feint?(s.feints++,s.ph="feint",s.t=0,this.emit("amago")):(s.ph="go",s.t=0,s.dur=this.f.lunge*(.82+.3*a.fz/100)*(s.early?.78:1),this.emit("entra")));else if(s.ph==="feint")r.pose="amago",u(h-.35*Math.sin(ve(s.t/.42,0,1)*fn)),o?(s.early++,this.emit("pronto"),a.toss=.34,a.tside=1,s.ph="wait",s.t=0,s.wait=.4):s.t>.42&&(s.ph="wait",s.t=0,s.wait=.5+this.rnd()*1.3);else if(s.ph==="go"){if(r.pose="lunge",u(hn(h,1.25,ve(s.t/s.dur,0,1)**1.5)),o&&s.t>.04)a.toss=.34,a.tside=this.rnd()<.5?1:-1,s.ph="won",s.t=0,this.avisos++,this.killN++,r.conf=Math.max(0,r.conf-40),this.faena=Math.max(0,Math.min(62,this.faena-34)),a.se=Math.min(100,a.se+8),this.pub+=6,this.emit("pinchazo",{n:this.avisos,x:r.x,z:r.z}),this.hitStop=.12;else if(s.t>=s.dur+this.lag){let d=.46+this.up.esp*.035;this.hb?a.fz>42&&!this.hurt?(this.hurt=!0,a.fz-=38,s.ph="won",s.t=0,this.avisos++,this.faena=Math.min(62,this.faena*.6),this.emit("hondo",{n:this.avisos})):(s.ph="lost",s.t=0,this.trofeo={fa:this.faena,q:.85},this.emit("estocada")):s.head<d+.12?(s.q=s.head<d?1-s.head*.6:.5,s.ph="lost",s.t=0,this.trofeo={fa:this.faena,q:s.q},this.emit("estocada",{q:s.q})):(a.toss=.34,a.tside=this.rnd()<.5?1:-1,s.ph="won",s.t=0,this.avisos++,this.killN++,this.faena=Math.max(0,this.faena-12),a.se=Math.min(100,a.se+5),this.emit("pinchazo",{n:this.avisos,x:r.x,z:r.z,yo:1}),this.hitStop=.12)}}else if(s.ph==="won"){r.pose="stumble";let d=Math.sin(a.h),f=Math.cos(a.h);if(s.t<.7&&(r.x+=d*3*e,r.z+=f*3*e),s.t>1.5){if(this.kill=null,r.st="settle",r.t=0,r.series=0,r.inv=1.2,this.killAt=this.time+(this.ht?20:15),this.practice)return;this.avisos>=3?this.end("corral"):this.emit("aviso",{n:this.avisos})}}else s.ph==="lost"&&(r.pose="perfil",a.down=Math.min(1,(a.down||0)+e*.8),s.t>1.3&&this.end("espada"))}cloth(e){let t=this.foe,n=this.bull,s=t.cx,r=t.cz,a,o,l=0,c=12;if(t.st==="cite"||t.st==="pass"||t.st==="zafa"){let u=t.x-n.x,d=t.z-n.z,f=Math.hypot(u,d)||1,p=u/f,v=d/f;t.st==="pass"&&(p=Math.sin(n.h),v=Math.cos(n.h));let m=-v,g=p,b=this.local(t),x=this.ht&&Math.abs(t.cape)<.35?-.75:-.55,_=this.ht?t.rch*.95:1.02;if(t.st==="pass"){let T=t.crossed?-2:b.lz;x=ve(2.3-(t.crossed?b.lz:T),-.55,1.9),t.crossed&&(x=1.9),_=1.14,c=20,this.ht&&(_=t.rch,c=26,t.go||(x=-.5)),x>.6&&(t.remate||this.ht&&this.suerte().alto)&&(l=ve((x-.6)/1.2,0,1)*.9),t.crossed&&(!this.ht||t.go)&&(l=Math.max(l,.35))}else{let T=Math.max(0,Math.sin((t.t-t.cited)*9))*Math.exp(-(t.t-t.cited)*1.6);x-=T*.5,l=T*.12}a=t.x+m*t.side*_+p*x,o=t.z+g*t.side*_+v*x}else{let u=Math.sin(t.h),d=Math.cos(t.h),f=.25,p=.62;if(l=.05,t.st==="kill"){let v=this.kill&&(this.kill.ph==="go"||this.kill.ph==="won");f=v?.9:.5,p=v?-.7:-.3,l=v?-.15:0,c=16}t.pose==="desplante"&&(p=.75,f=-.2),a=t.x+u*f-d*p,o=t.z+d*f+u*p}this.gust&&(a+=Math.sin(this.windDir)*this.wind*.8,o+=Math.cos(this.windDir)*this.wind*.8,l+=this.wind*.25);let h=1-Math.exp(-c*e);t.cx+=(a-t.cx)*h,t.cz+=(o-t.cz)*h,t.cy+=(l-t.cy)*h,t.vx=(t.cx-s)/(e||1),t.vz=(t.cz-r)/(e||1)}maxV(){return this.ht&&this.hb?4:3}need(){let e=this.o.n!=null?this.o.n:$t.indexOf(this.o.foe);return 48+Math.max(0,e)*5}meters(e){let t=this.bull,s=this.foe.st==="cite"||this.tercio===1&&this.pic&&this.pic.st==="stand";t.idle>5.5&&s&&this.hb&&!this.kill&&!this.practice?(t.br=Math.max(0,t.br-2.1*e),this.pub=Math.max(0,this.pub-1.6*e),this.pitos||(this.pitos=!0,this.emit("pitos"))):t.idle<1&&(this.pitos=!1),this.pub=ve(this.pub-.12*e,0,100),this.faena=ve(this.faena,0,100)}flow(e){let t=this.bull,n=this.foe,s=this.pic;if(this.practice){t.fz=Math.max(t.fz,60),n.valor=this.maxV();return}if(this.tercio===1)(s&&(s.n>=2&&s.t>1.2&&t.st!=="push"||s.st==="fallen"&&s.t>2.4||s.st==="leave")||this.tt>95&&t.st!=="push")&&this.setTercio(2);else if(this.tercio===2)this.banLeft<=0&&(!this.ban||this.ban.st==="gone")&&this.setTercio(3);else if(!this.kill){let r=n.st==="zafa"||n.st==="cite"||n.st==="settle"||n.st==="walk"||this.ht&&n.st==="hide";!this.petition&&t.br>=99&&this.pub>=(this.ht?94:70)&&this.faena>=(this.ht?97:this.need())&&(this.petition=.01,this.petCh=0,this.emit("peticion")),this.petition?(this.petition+=e,t.br<82?(this.petition=0,this.emit("petFin")):this.petition>11&&this.petCh>=3&&this.end("indulto")):this.tt>210?this.end("corral"):r&&t.st!=="charge"&&this.time>(this.killAt||0)&&(this.faena>=100&&!this.ht||t.fz<=4&&!this.ht||this.tt>135)&&this.startKill()}}foto(){let e={};for(let t of Object.keys(this))lm.has(t)||(e[t]=this[t]);return JSON.parse(JSON.stringify(e,(t,n)=>typeof n=="number"&&t!=="sd"?Math.round(n*1e4)/1e4:n))}pon(e){for(let t of Object.keys(this))!lm.has(t)&&!(t in e)&&(this[t]=void 0);for(let t in e){let n=e[t],s=this[t];if(n&&s&&typeof n=="object"&&!Array.isArray(n)){for(let r in s)r in n||delete s[r];Object.assign(s,n)}else this[t]=n}}end(e){this.over||(this.over={r:e,t:0},this.kill=null,this.slow=1,this.emit("fin",{r:e}))}};Object.assign(Da.prototype,om);var Pu=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return fb(e).buffer}};function fb(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Du(i){return new Iu(i).unpack()}function Nu(i){let e=new Lu,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Iu=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,s="",r,a;for(;n<e;)r=t[n],r<160?(a=r,n++):(r^192)<32?(a=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(a=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(a=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(a);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Lu=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),a=2**32,o=t<<31|n+1023<<20|r/a&1048575,l=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let a=t[r];if(e.hasOwnProperty(a)){this.pack(a);let o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Pu,this._textEncoder=new TextEncoder}};var dm=!0,fm=!0;function Mr(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function yi(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Na("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,l){if(o!==e)return r.apply(this,arguments);let c=h=>{let u=t(h);u&&(l.handleEvent?l.handleEvent(u):l(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),r.apply(this,[o,c])};let a=s.removeEventListener;s.removeEventListener=function(o,l){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(l))return a.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,c])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function pm(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(dm=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function mm(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(fm=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Na(){if(typeof window=="object"){if(dm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Tr(i,e){fm&&console.warn(i+" is deprecated, please use "+e+" instead.")}function gm(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Mr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Mr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Mr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=Mr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function um(i){return Object.prototype.toString.call(i)==="[object Object]"}function Fu(i){return um(i)?Object.keys(i).reduce(function(e,t){let n=um(i[t]),s=n?Fu(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function Uu(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Uu(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{Uu(i,i.get(s),t)})}))}function Ou(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return i.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&r.push(a)}),r.forEach(a=>{i.forEach(o=>{o.type===n&&o.trackId===a.id&&Uu(i,o,s)})}),s}var gc={};oo(gc,{fixNegotiationNeeded:()=>Hu,shimAddTrackRemoveTrack:()=>Vu,shimAddTrackRemoveTrackWithNative:()=>_m,shimGetSendersWithDtmf:()=>Bu,shimGetUserMedia:()=>pc,shimMediaStream:()=>zu,shimOnTrack:()=>ku,shimPeerConnection:()=>mc,shimSenderReceiverGetStats:()=>Gu});var xm=Na;function pc(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let l={};return Object.keys(o).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let h=typeof o[c]=="object"?o[c]:{ideal:o[c]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){l.optional=l.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",c)]=h.ideal,l.optional.push(d),d={},d[u("max",c)]=h.ideal,l.optional.push(d)):(d[u("",c)]=h.ideal,l.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[u("",c)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[u(d,c)]=h[d])})}),o.advanced&&(l.optional=(l.optional||[]).concat(o.advanced)),l},s=function(o,l){if(e.version>=61)return l(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let c=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};o=JSON.parse(JSON.stringify(o)),c(o.audio,"autoGainControl","googAutoGainControl"),c(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=n(o.audio)}if(o&&typeof o.video=="object"){let c=o.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let h=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let u;if(c.exact==="environment"||c.ideal==="environment"?u=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(p=>p.kind==="videoinput");let f=d.find(p=>u.some(v=>p.label.toLowerCase().includes(v)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(o.video.deviceId=c.exact?{exact:f.deviceId}:{ideal:f.deviceId}),o.video=n(o.video),xm("chrome: "+JSON.stringify(o)),l(o)})}o.video=n(o.video)}return xm("chrome: "+JSON.stringify(o)),l(o)},r=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,l,c){s(o,h=>{t.webkitGetUserMedia(h,l,u=>{c&&c(r(u))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return s(l,c=>o(c).then(h=>{if(c.audio&&!h.getAudioTracks().length||c.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function zu(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function ku(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):a={track:r.track};let o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===r.id):a={track:r};let o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else yi(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Bu(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,l){let c=s.apply(this,arguments);return c||(c=e(this,o),this._senders.push(c)),c};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);let l=this._senders.indexOf(o);l!==-1&&this._senders.splice(l,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(a=>{let o=this._senders.find(l=>l.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Gu(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let a=n.apply(this,[]);return a.forEach(o=>o._pc=this),a});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),i.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>Ou(o,a.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(a=>a._pc=this),r}),yi(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>Ou(a,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,a,o;return this.getSenders().forEach(l=>{l.track===s&&(r?o=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===s&&(a?o=!0:a=l),l.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function _m(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(l)===-1&&this._shimmedLocalStreams[o.id].push(l):this._shimmedLocalStreams[o.id]=[o,l],l};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(c=>{if(this.getSenders().find(u=>u.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>o.indexOf(c)===-1);this._shimmedLocalStreams[a.id]=[a].concat(l)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let l=this._shimmedLocalStreams[o].indexOf(a);l!==-1&&this._shimmedLocalStreams[o].splice(l,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function Vu(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return _m(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(v=>v===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let p=this._streams[u.id];if(p)p.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let v=new i.MediaStream([h]);this._streams[u.id]=v,this._reverseStreams[v.id]=u,this.addStream(v)}return this.getSenders().find(v=>v.track===h)};function r(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let f=c._reverseStreams[d],p=c._streams[f.id];u=u.replace(new RegExp(p.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function a(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let f=c._reverseStreams[d],p=c._streams[f.id];u=u.replace(new RegExp(f.id,"g"),p.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(c){let h=i.RTCPeerConnection.prototype[c],u={[c](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[p=>{let v=r(this,p);d[0].apply(null,[v])},p=>{d[1]&&d[1].apply(null,p)},arguments[2]]):h.apply(this,arguments).then(p=>r(this,p))}};i.RTCPeerConnection.prototype[c]=u[c]});let o=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:r(this,c)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(v=>h.track===v)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function mc(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function Hu(i,e){e.version>102||yi(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var vc={};oo(vc,{shimAddTransceiver:()=>Zu,shimCreateAnswer:()=>Qu,shimCreateOffer:()=>Ku,shimGetDisplayMedia:()=>vm,shimGetParameters:()=>Ju,shimGetStats:()=>qu,shimGetUserMedia:()=>xc,shimOnTrack:()=>Wu,shimPeerConnection:()=>_c,shimRTCDataChannel:()=>ju,shimReceiverGetStats:()=>$u,shimRemoveStream:()=>Yu,shimSenderGetStats:()=>Xu});function xc(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,a){Tr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(a,o,l){o in a&&!(l in a)&&(a[l]=a[o],delete a[o])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},n&&n.prototype.getSettings){let a=n.prototype.getSettings;n.prototype.getSettings=function(){let o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(n&&n.prototype.applyConstraints){let a=n.prototype.applyConstraints;n.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function vm(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Wu(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function _c(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function qu(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(l=>{if(e.version<53&&!a)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((h,u)=>{l.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return l}).then(a,o)}}function Xu(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function $u(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),yi(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Yu(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){Tr("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function ju(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function Zu(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(r){let{sender:o}=a,l=o.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(l).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function Ju(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Ku(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Qu(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var yc={};oo(yc,{shimAudioContext:()=>od,shimCallbacksAPI:()=>nd,shimConstraints:()=>ym,shimCreateOfferLegacy:()=>ad,shimGetUserMedia:()=>id,shimLocalStreamsAPI:()=>ed,shimRTCIceServerUrls:()=>sd,shimRemoteStreamsAPI:()=>td,shimTrackEventTransceiver:()=>rd});function ed(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function td(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,n.dispatchEvent(a)})}),e.apply(n,arguments)}}}function nd(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d},e.createAnswer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d};let o=function(l,c,h){let u=s.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u};e.setLocalDescription=o,o=function(l,c,h){let u=r.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.setRemoteDescription=o,o=function(l,c,h){let u=a.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.addIceCandidate=o}function id(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(ym(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}.bind(e))}function ym(i){return i&&i.video!==void 0?Object.assign({},i,{video:Fu(i.video)}):i}function sd(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let a=0;a<n.iceServers.length;a++){let o=n.iceServers[a];o.urls===void 0&&o.url?(Tr("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(n.iceServers[a])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function rd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ad(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function od(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var hd={};oo(hd,{removeExtmapAllowMixed:()=>Mc,shimAddIceCandidateNullOrEmpty:()=>za,shimConnectionState:()=>Sc,shimMaxMessageSize:()=>Fa,shimParameterlessSetLocalDescription:()=>ka,shimRTCIceCandidate:()=>Ua,shimRTCIceCandidateRelayProtocol:()=>bc,shimSendThrowTypeError:()=>Oa});var Er=tf(cd());function Ua(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new e(n),r=Er.default.parseCandidate(n.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,yi(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function bc(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||yi(i,"icecandidate",e=>{if(e.candidate){let t=Er.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Fa(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(o){if(!o||!o.sdp)return!1;let l=Er.default.splitSections(o.sdp);return l.shift(),l.some(c=>{let h=Er.default.parseMLine(c);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(o){let l=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},s=function(o){let l=65536;return e.browser==="firefox"&&(e.version<57?o===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},r=function(o,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let h=Er.default.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?c=parseInt(h[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},a=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=n(arguments[0]),c=s(l),h=r(arguments[0],l),u;c===0&&h===0?u=Number.POSITIVE_INFINITY:c===0||h===0?u=Math.max(c,h):u=Math.min(c,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return a.apply(this,arguments)}}function Oa(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let a=s.send;s.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(s.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return t(r,this),r},yi(i,"datachannel",s=>(t(s.channel,s.target),s))}function Sc(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Mc(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function za(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function ka(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var pb=tf(cd());function bm({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Na,n=gm(i),s={browserDetails:n,commonShim:hd,extractVersion:Mr,disableLog:pm,disableWarnings:mm,sdp:pb};switch(n.browser){case"chrome":if(!gc||!mc||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=gc,za(i,n),ka(i,n),pc(i,n),zu(i,n),mc(i,n),ku(i,n),Vu(i,n),Bu(i,n),Gu(i,n),Hu(i,n),Ua(i,n),bc(i,n),Sc(i,n),Fa(i,n),Oa(i,n),Mc(i,n);break;case"firefox":if(!vc||!_c||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=vc,za(i,n),ka(i,n),xc(i,n),_c(i,n),qu(i,n),Wu(i,n),Yu(i,n),Xu(i,n),$u(i,n),ju(i,n),Zu(i,n),Ju(i,n),Ku(i,n),Qu(i,n),Ua(i,n),Sc(i,n),Fa(i,n),Oa(i,n);break;case"safari":if(!yc||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=yc,za(i,n),ka(i,n),sd(i,n),ad(i,n),nd(i,n),ed(i,n),td(i,n),rd(i,n),id(i,n),od(i,n),Ua(i,n),bc(i,n),Fa(i,n),Oa(i,n),Mc(i,n);break;default:t("Unsupported browser!");break}return s}var mb=bm({window:typeof window>"u"?void 0:window}),ud=mb;function Ds(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var Ec=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,a=0;for(;a<n;){let o=Math.min(n,a+this.chunkedMTU),l=e.slice(a,o),c={__peerData:this._dataCount,n:r,data:l,total:s};t.push(c),a=o,r++}return this._dataCount++,t}}};function gb(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.byteLength;return t}var dd=ud.default||ud,Ba=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return dd.browserDetails.browser}getVersion(){return dd.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=dd.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},xb=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),Mm=()=>Math.random().toString(36).slice(2),Sm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},fd=class extends Ec{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Sm,this.browser=Ba.getBrowser(),this.browserVersion=Ba.getVersion(),this.pack=Nu,this.unpack=Du,this.supports=(function(){let t={browser:Ba.isBrowserSupported(),webRTC:Ba.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(Sm),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Ba.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=xb,this.randomToken=Mm}},On=new fd,_b="PeerJS: ";var pd=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[_b,...t];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Fe=new pd,Ed={},vb=Object.prototype.hasOwnProperty,Ln="~";function Wa(){}Object.create&&(Wa.prototype=Object.create(null),new Wa().__proto__||(Ln=!1));function yb(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function Tm(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new yb(t,n||i,s),a=Ln?Ln+e:e;return i._events[a]?i._events[a].fn?i._events[a]=[i._events[a],r]:i._events[a].push(r):(i._events[a]=r,i._eventsCount++),i}function Tc(i,e){--i._eventsCount===0?i._events=new Wa:delete i._events[e]}function Sn(){this._events=new Wa,this._eventsCount=0}Sn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)vb.call(t,n)&&e.push(Ln?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Sn.prototype.listeners=function(e){var t=Ln?Ln+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,a=new Array(r);s<r;s++)a[s]=n[s].fn;return a};Sn.prototype.listenerCount=function(e){var t=Ln?Ln+e:e,n=this._events[t];return n?n.fn?1:n.length:0};Sn.prototype.emit=function(e,t,n,s,r,a){var o=Ln?Ln+e:e;if(!this._events[o])return!1;var l=this._events[o],c=arguments.length,h,u;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,n),!0;case 4:return l.fn.call(l.context,t,n,s),!0;case 5:return l.fn.call(l.context,t,n,s,r),!0;case 6:return l.fn.call(l.context,t,n,s,r,a),!0}for(u=1,h=new Array(c-1);u<c;u++)h[u-1]=arguments[u];l.fn.apply(l.context,h)}else{var d=l.length,f;for(u=0;u<d;u++)switch(l[u].once&&this.removeListener(e,l[u].fn,void 0,!0),c){case 1:l[u].fn.call(l[u].context);break;case 2:l[u].fn.call(l[u].context,t);break;case 3:l[u].fn.call(l[u].context,t,n);break;case 4:l[u].fn.call(l[u].context,t,n,s);break;default:if(!h)for(f=1,h=new Array(c-1);f<c;f++)h[f-1]=arguments[f];l[u].fn.apply(l[u].context,h)}}return!0};Sn.prototype.on=function(e,t,n){return Tm(this,e,t,n,!1)};Sn.prototype.once=function(e,t,n){return Tm(this,e,t,n,!0)};Sn.prototype.removeListener=function(e,t,n,s){var r=Ln?Ln+e:e;if(!this._events[r])return this;if(!t)return Tc(this,r),this;var a=this._events[r];if(a.fn)a.fn===t&&(!s||a.once)&&(!n||a.context===n)&&Tc(this,r);else{for(var o=0,l=[],c=a.length;o<c;o++)(a[o].fn!==t||s&&!a[o].once||n&&a[o].context!==n)&&l.push(a[o]);l.length?this._events[r]=l.length===1?l[0]:l:Tc(this,r)}return this};Sn.prototype.removeAllListeners=function(e){var t;return e?(t=Ln?Ln+e:e,this._events[t]&&Tc(this,t)):(this._events=new Wa,this._eventsCount=0),this};Sn.prototype.off=Sn.prototype.removeListener;Sn.prototype.addListener=Sn.prototype.on;Sn.prefixed=Ln;Sn.EventEmitter=Sn;Ed=Sn;var Ns={};Ds(Ns,"ConnectionType",()=>os);Ds(Ns,"PeerErrorType",()=>Yt);Ds(Ns,"BaseConnectionErrorType",()=>md);Ds(Ns,"DataConnectionErrorType",()=>wd);Ds(Ns,"SerializationType",()=>Ic);Ds(Ns,"SocketEventType",()=>as);Ds(Ns,"ServerMessageType",()=>bn);var os=(function(i){return i.Data="data",i.Media="media",i})({}),Yt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),md=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),wd=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Ic=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),as=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),bn=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),Em="1.5.5",gd=class extends Ed.EventEmitter{constructor(e,t,n,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?"wss://":"ws://";this._baseUrl=o+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Em),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Fe.log("Server message received:",r)}catch{Fe.log("Invalid server message",s.data);return}this.emit(as.Message,r)},this._socket.onclose=s=>{this._disconnected||(Fe.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(as.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Fe.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Fe.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:bn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(as.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},wc=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===os.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Fe.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Fe.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Fe.log(`Received ICE candidates for ${t}:`,a.candidate),r.socket.send({type:bn.Candidate,payload:{candidate:a.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Fe.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(md.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Fe.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(md.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Fe.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Fe.log("Listening for data channel"),e.ondatachannel=a=>{Fe.log("Received data channel");let o=a.channel;r.getConnection(t,n)._initializeDataChannel(o)},Fe.log("Listening for remote stream"),e.ontrack=a=>{Fe.log("Received remote stream");let o=a.streams[0],l=r.getConnection(t,n);if(l.type===os.Media){let c=l;this._addStreamToMediaConnection(o,c)}}}cleanup(){Fe.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);Fe.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Fe.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===os.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:bn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Yt.WebRTC,s),Fe.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(Yt.WebRTC,n),Fe.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();Fe.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Fe.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:bn.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Yt.WebRTC,s),Fe.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(Yt.WebRTC,n),Fe.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,s=this.connection.provider;Fe.log("Setting remote description",t);let r=this;try{await n.setRemoteDescription(t),Fe.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(Yt.WebRTC,a),Fe.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){Fe.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Fe.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Yt.WebRTC,t),Fe.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Fe.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Fe.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Fe.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Ac=class extends Ed.EventEmitter{emitError(e,t){Fe.error("Error:",t),this.emit("error",new xd(`${e}`,t))}},xd=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Cc=class extends Ac{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},bd,Va=class Va extends Cc{get type(){return os.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Va.ID_PREFIX+On.randomToken(),this._negotiator=new wc(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Fe.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Fe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Fe.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case bn.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case bn.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Fe.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Fe.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};bd=new WeakMap,Dr(Va,bd,Va.ID_PREFIX="mc_");var Rc=Va,_d=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:a}=this._options,o=new URL(`${t}://${n}:${s}${r}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",Em),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Fe.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==On.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===On.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Fe.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Sd,Md,Ls=class Ls extends Cc{get type(){return os.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||Ls.ID_PREFIX+Mm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new wc(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Fe.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Fe.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Fe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(wd.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case bn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case bn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Fe.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Sd=new WeakMap,Md=new WeakMap,Dr(Ls,Sd,Ls.ID_PREFIX="dc_"),Dr(Ls,Md,Ls.MAX_BUFFERED_AMOUNT=8388608);var Pc=Ls,qa=class extends Pc{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Pc.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Fe.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Ga=class extends qa{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new Ec,this.serialization=Ic.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Du(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let s=gb(n.data);this._handleDataMessage({data:s})}}_send(e,t){let n=Nu(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Fe.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},vd=class extends qa{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Ic.None}},yd=class extends qa{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=On.chunkedMTU){this.emitError(wd.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Ic.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Td,Ha=class Ha extends Ac{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:vd,json:yd,binary:Ga,"binary-utf8":Ga,default:Ga},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:On.CLOUD_HOST,port:On.CLOUD_PORT,path:"/",key:Ha.DEFAULT_KEY,token:On.randomToken(),config:On.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==On.CLOUD_HOST?this._options.secure=On.isSecure():this._options.host==On.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Fe.setLogFunction(this._options.logFunction),Fe.logLevel=this._options.debug||0,this._api=new _d(t),this._socket=this._createServerConnection(),!On.supports.audioVideo&&!On.supports.data){this._delayedAbort(Yt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!On.validateId(n)){this._delayedAbort(Yt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Yt.ServerError,s))}_createServerConnection(){let e=new gd(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(as.Message,t=>{this._handleMessage(t)}),e.on(as.Error,t=>{this._abort(Yt.SocketError,t)}),e.on(as.Disconnected,()=>{this.disconnected||(this.emitError(Yt.Network,"Lost connection to server."),this.disconnect())}),e.on(as.Close,()=>{this.disconnected||this._abort(Yt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,s=e.src;switch(t){case bn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case bn.Error:this._abort(Yt.ServerError,n.msg);break;case bn.IdTaken:this._abort(Yt.UnavailableID,`ID "${this.id}" is taken`);break;case bn.InvalidKey:this._abort(Yt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case bn.Leave:Fe.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case bn.Expire:this.emitError(Yt.PeerUnavailable,`Could not connect to peer ${s}`);break;case bn.Offer:{let r=n.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),Fe.warn(`Offer received for existing Connection ID:${r}`)),n.type===os.Media){let l=new Rc(s,this,{connectionId:r,_payload:n,metadata:n.metadata});a=l,this._addConnection(s,a),this.emit("call",l)}else if(n.type===os.Data){let l=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});a=l,this._addConnection(s,a),this.emit("connection",l)}else{Fe.warn(`Received malformed connection type:${n.type}`);return}let o=this._getMessages(r);for(let l of o)a.handleMessage(l);break}default:{if(!n){Fe.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=n.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(e):r?this._storeMessage(r,e):Fe.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Fe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Yt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Fe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Yt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Fe.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Rc(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Fe.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Fe.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Fe.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;Fe.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Fe.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Fe.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Yt.ServerError,t))}};Td=new WeakMap,Dr(Ha,Td,Ha.DEFAULT_KEY="peerjs");var Xa=Ha;var wm="astifino-juego-v2-",Am="ABCDEFGHJKMNPQRSTUVWXYZ",wr=()=>Date.now(),Ad=2,Dc="https://madagascarmm.github.io/astifino/",Pm=()=>typeof RTCPeerConnection<"u"&&!/claude/i.test(location.hostname),Nc=i=>String(i||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,5),bb=()=>globalThis.ASTIFINO_PEER||{},Cm=()=>Object.assign({debug:0},bb()),Lc=()=>Object.assign({busca:9e4,intento:14e3,dormido:5e3},globalThis.ASTIFINO_T||{}),Rm={"peer-unavailable":"Esa sala no est\xE1 abierta ahora mismo. Comprueba las letras y pide a tu amigo que tenga la p\xE1gina del juego abierta y a la vista, en \xABTu sala\xBB.","browser-incompatible":"Este navegador no permite partidas en l\xEDnea.",portero:"No se llega al servicio que junta a los jugadores. Puede que tu red lo bloquee: prueba con los datos del m\xF3vil.",lento:"He encontrado la sala, pero las dos redes no se dejan conectar entre s\xED. Suele pasar en redes de centros o empresas. Con los datos del m\xF3vil en uno de los dos suele funcionar."},$a=class{constructor(e){this.on=e,this.rtt=.08,this.host=!1,this.reset()}reset(){this.q=[],this.ult=null,this.ack=0,this.seq=0,this.pend=[],this.snap=null,this.evs=[],this.n=0,this.acc=0,this.off={b:[0,0,0],f:[0,0],n:[0,0]}}viva(){return!!(this.c&&this.c.open)}di(e){this.est!==e&&(this.est=e,this.on.estado&&this.on.estado(e))}crea(){this.host=!0,this.int=0,this.mal=0,this.nuevo(),this.arma(),this.late()}nuevo(){this.code=Array.from({length:5},()=>Am[Math.random()*Am.length|0]).join("")}arma(){let e=this.p=new Xa(wm+this.code,Cm()),t=()=>!this.fin&&this.p===e;e.on("open",()=>{t()&&(this.int=0,this.mal=0,clearTimeout(this.tv),this.lista||(this.lista=!0,this.on.sala(this.code)),this.di("ok"))}),e.on("connection",n=>{t()&&this.une(n)}),e.on("error",n=>{if(!(!t()||this.viva()||n.type==="peer-unavailable"||n.type==="webrtc")){if(n.type==="browser-incompatible")return this.falla(n.type);if(n.type==="unavailable-id")return this.lista?this.vuelve(!0,4e3):(this.nuevo(),this.vuelve(!0,100));if(!this.lista&&++this.mal>4)return this.falla("portero");this.vuelve()}}),e.on("disconnected",()=>{t()&&!this.viva()&&this.vuelve()})}vuelve(e,t){this.fin||this.tr||this.viva()||(this.lista&&this.di("corte"),this.tr=setTimeout(()=>{if(this.tr=0,this.fin||this.viva())return;let n=this.p;if(!e&&n&&!n.destroyed&&n.disconnected)try{n.reconnect()}catch{e=!0}else{if(!e&&n&&n.open)return this.di("ok");e=!0}if(e){this.p=null;try{n&&n.destroy()}catch{}this.arma()}clearTimeout(this.tv),this.tv=setTimeout(()=>{let s=this.p;if(this.fin||this.viva()||!s||s.open)return;let r=s.socket&&s.socket._socket;r&&r.readyState===1?(this.int=0,this.di("ok")):this.vuelve(!0,200)},6e3)},t||Math.min(8e3,400*2**this.int++)))}late(){this.lt=wr();let e=()=>{if(this.fin)return;let t=wr(),n=t-this.lt>Lc().dormido+5e3;this.lt=t;let s=this.p&&this.p.socket&&this.p.socket._socket;if(s&&s.readyState===1)try{s.send('{"type":"HEARTBEAT"}')}catch{}(n||this.lista&&!this.tr&&(!s||s.readyState>1))&&this.refresca()};try{this.w=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),5000)"],{type:"text/javascript"}))),this.w.onmessage=e,this.w.onerror=()=>{this.w=null,this.li=setInterval(e,5e3)}}catch{this.li=setInterval(e,5e3)}}refresca(){if(!this.host||this.fin||this.viva()||!this.lista||this.tr)return;let e=this.p;if(e&&!e.destroyed&&!e.disconnected)try{e.disconnect()}catch{}this.int=0,this.vuelve()}oculta(){this.to0=wr()}despierta(){this.to0&&wr()-this.to0>Lc().dormido&&this.refresca(),this.to0=0}entra(e){this.host=!1,this.code=Nc(e),this.t0=wr(),this.lentos=this.mal=this.llenas=0,this.llega(),this.di("busca")}llega(){let e=this.p=new Xa(Cm()),t=()=>!this.fin&&this.p===e&&!this.viva();e.on("open",()=>{t()&&(this.portero=!0,this.llama())}),e.on("error",n=>{if(t()){if(n.type==="browser-incompatible")return this.falla(n.type);if(n.type==="peer-unavailable")return this.vista=!1,this.di("espera"),this.otra(2500);if(!this.portero&&++this.mal>4)return this.falla("portero");this.otra(1500,!0)}}),e.on("disconnected",()=>{t()&&this.otra(1500,!0)}),clearTimeout(this.tp),this.tp=setTimeout(()=>{if(t()&&!e.open){if(!this.portero&&++this.mal>2)return this.falla("portero");this.otra(100,!0)}},1e4)}llama(){let e=this.p;if(!e||e.destroyed||e.disconnected)return this.otra(200,!0);clearTimeout(this.tc);let t=e.connect(wm+this.code,{reliable:!0,serialization:"raw"});if(!t)return this.otra(1e3,!0);this.vista=!0,this.une(t),this.tc=setTimeout(()=>{if(this.fin||this.viva())return;let n=t.peerConnection;n&&n.remoteDescription?(this.lentos++,this.di("lento")):this.di("espera"),this.otra(200)},Lc().intento)}otra(e,t){if(!(this.fin||this.viva()||this.tr)){if(clearTimeout(this.tc),wr()-this.t0>Lc().busca||this.lentos>2)return this.falla(this.lentos?"lento":"peer-unavailable");this.tr=setTimeout(()=>{if(this.tr=0,this.fin||this.viva())return;let n=this.c;this.c=null;try{n&&n.close()}catch{}if(t){let s=this.p;this.p=null;try{s&&s.destroy()}catch{}this.llega()}else this.llama()},e)}}falla(e){this.fin||this.viva()||(this.cierra(),this.on.error(Rm[e]||Rm["peer-unavailable"]))}une(e){this.host||(this.c=e);let t=()=>!this.fin&&this.c===e;e.on("open",()=>{if(!e.llena){if(this.fin)return e.close();if(this.host){if(this.viva()&&this.c!==e&&performance.now()-this.vivo<3500){e.send('{"t":"llena"}'),setTimeout(()=>e.close(),500);return}let s=this.c;if(this.c=e,s&&s!==e)try{s.close()}catch{}}else if(this.c!==e)return e.close();clearTimeout(this.tc),clearTimeout(this.tr),clearTimeout(this.tp),this.tr=0,this.vivo=performance.now(),clearInterval(this.ping),this.ping=setInterval(()=>{this.manda({t:"pi",n:performance.now()}),performance.now()-this.vivo>12e3&&this.perdida()},1e3),this.on.abre()}}),e.on("data",s=>{if(!t())return;let r;try{r=JSON.parse(s)}catch{return}if(this.vivo=performance.now(),r.t==="pi")this.manda({t:"po",n:r.n});else if(r.t==="po")this.rtt=this.rtt*.7+(performance.now()-r.n)/1e3*.3;else if(r.t==="i")this.q.push(r),this.q.length>120&&this.q.splice(0,60);else if(r.t==="s")this.snap=r,this.evs.push(...r.e);else if(r.t==="llena"&&!this.host){if(e.llena=!0,this.c=null,this.vivo=0,this.llenas++>3)return this.c=null,this.on.msg(r);clearInterval(this.ping);try{e.close()}catch{}this.di("busca"),this.otra(2500)}else this.on.msg(r)});let n=()=>{if(t()){if(this.ping&&this.vivo)(!this.host||e===this.c)&&this.perdida();else if(!this.host){let s=e.peerConnection;s&&s.remoteDescription&&this.lentos++,this.otra(800)}}};e.on("close",n),e.on("error",n)}perdida(){if(this.fin)return;if(!this.host){this.cierra(),this.on.cae();return}let e=this.c,t=this.p;this.c=null,this.vivo=0,clearInterval(this.ping),this.ping=0;try{e&&e.close()}catch{}this.est="",this.on.cae(),t&&t.open?this.di("ok"):(this.int=0,this.vuelve())}manda(e){if(this.viva())try{this.c.send(JSON.stringify(e))}catch{}}cierra(){this.fin=!0,clearInterval(this.ping),clearInterval(this.li);for(let t of["tr","tv","tc","tp"])clearTimeout(this[t]);this.w&&(this.w.terminate(),this.w=null);let e=this.p;setTimeout(()=>{try{e&&e.destroy()}catch{}},250)}};function Ya(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Im(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let p=Im(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Im(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Jt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let v=h.getComponent(d,p);o.setComponent(d+u,p,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var{PI:pn,sin:Ja,cos:Nm,abs:Um,max:cs,min:bi,sqrt:Cd,hypot:NT}=Math,Qe=(i=0,e=0,t=0)=>new F(i,e,t),Sb=(i,e,t,n,s)=>.5*(2*e+(t-i)*s+(2*i-5*e+4*t-n)*s*s+(3*e-i-3*t+n)*s*s*s);function Dn(i,{n:e=4,nr:t=16,color:n,pow:s=1,cap:r=!0}={}){let a=[];for(let f=0;f<i.length-1;f++)for(let p=0;p<e;p++){let v=p/e,m=g=>i[cs(0,bi(i.length-1,g))];a.push([0,1,2,3,4].map(g=>Sb(m(f-1)[g],m(f)[g],m(f+1)[g],m(f+2)[g],v)))}a.push(i[i.length-1]);let o=[],l=[],c=[],h=t+1;a.forEach((f,p)=>{for(let v=0;v<=t;v++){let m=v/t*pn*2,g=Nm(m),b=Ja(m),x=_=>Math.sign(_)*Um(_)**s;o.push(x(b)*cs(.002,f[2]),f[1]+(g>0?f[3]:f[4])*x(g),f[0]),l.push(v/t,p/(a.length-1))}});for(let f=0;f<a.length-1;f++)for(let p=0;p<t;p++){let v=f*h+p;c.push(v,v+h,v+1,v+1,v+h,v+h+1)}if(r)for(let f of[0,a.length-1]){let p=o.length/3,v=a[f];o.push(0,v[1]+(v[3]-v[4])/2,v[0]),l.push(.5,.5);for(let m=0;m<t;m++)f?c.push(f*h+m,p,f*h+m+1):c.push(m+1,p,m)}let u=new Bt;u.setAttribute("position",new ot(o,3)),u.setAttribute("uv",new ot(l,2)),u.setIndex(c),u.computeVertexNormals();let d=u.attributes.normal;for(let f=0;f<a.length;f++){let p=f*h,v=p+t,m=Qe(d.getX(p)+d.getX(v),d.getY(p)+d.getY(v),d.getZ(p)+d.getZ(v)).normalize();d.setXYZ(p,m.x,m.y,m.z),d.setXYZ(v,m.x,m.y,m.z)}return n&&Si(u,n),u}function Si(i,e){let t=i.attributes.position,n=new Float32Array(t.count*3),s=new Le;for(let r=0;r<t.count;r++){let a=typeof e=="function"?e(t.getX(r),t.getY(r),t.getZ(r),s)||s:s.set(e);n[r*3]=a.r,n[r*3+1]=a.g,n[r*3+2]=a.b}return i.setAttribute("color",new Jt(n,3)),i}var Mb=i=>i.rotateX(pn/2),Xn=(i,e)=>Mb(Dn(i.map(t=>[t[0],t[2]||0,t[1],t[3]||t[1],t[3]||t[1]]),Object.assign({n:3,nr:10},e)));function Fm(i,e,t=.5,n=2.6){return i.userData.k={value:t},i.userData.glow={value:new Le(0,0,0)},i.onBeforeCompile=s=>{s.uniforms.uRim={value:new Le(e)},s.uniforms.uRimK=i.userData.k,s.uniforms.uGlow=i.userData.glow,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim,uGlow;uniform float uRimK;`).replace("#include <opaque_fragment>",`float rr=pow(1.-saturate(abs(dot(normalize(vViewPosition),normal))),${n.toFixed(2)});outgoingLight+=uRim*uRimK*rr+uGlow*(.25+rr);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"rim"+n,i}var nn=(i,e=[16767392,.25])=>Fm(new cn(Object.assign({roughness:.8},i)),e[0],e[1],e[2]),qe=(i,e,t,n=0,s=0,r=0,a=!0)=>{let o=new Rt(i,e);return o.position.set(n,s,r),o.castShadow=a,o.receiveShadow=a,t&&t.add(o),o},Lt=(i,e=0,t=0,n=0)=>{let s=new on;return s.position.set(e,t,n),i&&i.add(s),s},Om=(i,e,t)=>{let n=Ja(i*127.1+e*311.7+t*74.7)*43758.5;return n-Math.floor(n)},zm=(i,e,t)=>{let n=Math.floor,s=n(i),r=n(e),a=n(t),o=d=>d*d*(3-2*d),l=o(i-s),c=o(e-r),h=o(t-a),u=0;for(let d=0;d<8;d++){let f=d&1,p=d>>1&1,v=d>>2;u+=Om(s+f,r+p,a+v)*(f?l:1-l)*(p?c:1-c)*(v?h:1-h)}return u},Lm={astifino:{c:(i,e)=>i.set(1774867).offsetHSL(0,0,(e-.5)*.02),leg:1182988,rim:[13208166,.17],hair:788488},jaramago:{c:(i,e,t)=>i.set(9061152).lerp(new Le(4004365),cs(0,bi(1,(1-t)*.9+(e-.5)*.5))),leg:3347980,rim:[16760960,.16],hair:4857873},nubarron:{c:(i,e,t)=>i.set(9276562).lerp(new Le(2499626),cs(0,bi(1,(e-.42)*3+(1.05-t)*.7))),leg:1841694,rim:[16765088,.15],hair:1841694},requeson:{c:(i,e,t)=>i.set(13941132).lerp(new Le(10123856),cs(0,bi(1,(1.05-t)*.9+(e-.5)*.5))),leg:8019260,rim:[16773328,.14],hair:11044442}};function Rd(i,e){let t=Lm[i]||Lm.astifino,n=e?1+(e-518)/1150:1,s=(x,_,T,M)=>(t.c(M,zm(x*7+9,_*7,T*5+3),_),M),r=nn({vertexColors:!0,roughness:.5},[t.rim[0],t.rim[1],3.4]),a=nn({vertexColors:!0,roughness:.5},[16769200,.2]),o=new on,l=Lt(o);l.scale.setScalar(n);let c=Dn([[-1.2,1.1,.05,.06,.12],[-1.12,1.06,.2,.2,.26],[-.92,1.02,.31,.33,.36],[-.6,1,.33,.32,.37],[-.2,.97,.38,.33,.43],[.15,.98,.41,.39,.48],[.46,1.04,.41,.52,.52],[.72,1.1,.35,.54,.52],[.95,1.12,.27,.42,.46],[1.15,1.1,.2,.3,.36],[1.3,1.07,.15,.2,.22]],{n:8,nr:40,color:s});{let x=c.attributes.position,_=(M,y)=>Math.exp(-M*M/(y*y));for(let M=0;M<x.count;M++){let y=x.getX(M),S=x.getY(M),R=x.getZ(M),C=Math.sign(y),P=Um(y),O=bi(1,P*6),k=0;k+=.075*_(R-.56-(S-.95)*.35,.2)*_(S-.98,.32)+.035*_(R-.8,.14)*_(S-.82,.2),k-=.035*_(R-.33-(S-.95)*.3,.08)*_(S-1,.35),k+=.085*_(R+.86,.2)*_(S-.98,.28),k-=.06*_(R+.56,.13)*_(S-1.08,.2),k+=.005*Ja(R*38)*_(R-.02,.28)*_(S-.98,.24),k-=.03*_(R-1.02,.1)*_(S-1.05,.3),y+=C*O*k,P<.12&&S>1.2&&(S-=.022*(1-P/.12)*_(R+.35,.5)),S<.75&&(S-=.03*_(R-.55,.25)*(1-bi(1,P*4))),x.setXYZ(M,y,S,R)}c.computeVertexNormals();let T=c.attributes.normal;for(let M=0;M*41+40<x.count-2;M++){let y=M*41,S=y+40,R=Qe(T.getX(y)+T.getX(S),T.getY(y)+T.getY(S),T.getZ(y)+T.getZ(S)).normalize();T.setXYZ(y,R.x,R.y,R.z),T.setXYZ(S,R.x,R.y,R.z)}}qe(c,r,l);let h=Lt(l,0,1.12,1.08),u=Lt(h,0,0,.12);qe(Dn([[-.12,0,.13,.13,.16],[0,.02,.175,.15,.18],[.13,.01,.17,.14,.17],[.28,-.01,.125,.115,.14],[.42,-.02,.105,.09,.115],[.52,-.02,.115,.085,.1],[.58,-.025,.09,.06,.075],[.6,-.03,.04,.03,.04]],{n:5,nr:20,color:(x,_,T,M)=>(s(x,1.1+_,T,M),T>.44&&M.lerp(new Le(2759962),bi(1,(T-.44)*14)),M),pow:.86}),r,u);let f=new ua(.1,2);f.scale(1.15,.55,1.1),Si(f,t.hair),qe(f,r,u,0,.155,.05);let p=new cn({color:1707272,roughness:.04,metalness:.5,emissive:1312772});for(let x of[-1,1]){let _=[Qe(.1,.11,-.02),Qe(.28,.11,-.01),Qe(.45,.15,.05),Qe(.54,.26,.17),Qe(.52,.4,.31),Qe(.45,.52,.4)].map(X=>(X.x*=x,X)),T=new hr(_),M=new fa(T,30,1,10,!1),y=M.attributes.position,S=Qe(),R=Qe(),C=[];for(let X=0;X<=30;X++){let B=X/30,ie=.06*(1-B)**.62+.002;T.getPointAt(B,S);for(let $=0;$<=10;$++){let Q=X*11+$;R.fromBufferAttribute(y,Q).sub(S).normalize().multiplyScalar(ie).add(S),y.setXYZ(Q,R.x,R.y,R.z);let q=new Le(15325622).lerp(new Le(1905938),cs(0,bi(1,(B-.55)*2.6)));B<.08&&q.set(9402968),C.push(q.r,q.g,q.b)}}M.setAttribute("color",new ot(C,3)),M.computeVertexNormals(),qe(M,a,u),qe(new Ft(.031,14,12),p,u,x*.15,.045,.165,!1);let P=new Ft(.036,10,8,0,pn*2,0,pn*.5);Si(P,t.hair),qe(P,r,u,x*.143,.05,.158,!1).rotation.set(.5,0,-x*.7);let k=Dn([[0,0,.02,.02,.02],[.08,0,.055,.02,.02],[.18,0,.045,.014,.014],[.25,0,.008,.006,.006]],{n:3,nr:8,color:t.hair}),I=Lt(u,x*.16,.07,-.02);I.rotation.set(.1,x*1.75,x*-.25),qe(k,r,I),u["ear"+(x>0?"L":"R")]=I;let z=new Ft(.02,8,6);Si(z,328451),qe(z,r,u,x*.055,.015,.572,!1)}let v=[];for(let[x,_,T]of[[.21,.62,1],[-.21,.62,1],[.2,-.84,0],[-.2,-.84,0]]){let M=Lt(l,x,T?.86:.92,_),y=Lt(M,0,T?-.42:-.46,T?.02:-.06);qe(Xn(T?[[-.16,.1,0,.16],[.05,.11,0,.15],[.25,.085,0,.105],[.4,.066,-.01,.072],[.46,.05,0,.054],[.5,.015,0,.016]]:[[-.2,.13,.02,.24],[.02,.135,.02,.23],[.22,.105,.01,.15],[.42,.068,.045,.085],[.5,.05,.06,.06],[.55,.015,.06,.016]],{color:(R,C,P,O)=>(O.set(t.leg),s(0,1.05,0,new Le),O.lerp(t.c(new Le,.5,1.1),cs(0,bi(1,C*3.2+1))),O)}),r,M),qe(Xn(T?[[-.085,.014,0,.016],[-.05,.052,0,.056],[0,.064,0,.069],[.1,.05,0,.054],[.3,.043,0,.047],[.36,.056,0,.06],[.385,.05,-.01,.055]]:[[-.09,.014,.02,.016],[-.05,.05,.015,.06],[0,.061,0,.078],[.1,.05,.005,.058],[.3,.044,0,.048],[.38,.056,0,.06],[.405,.05,-.01,.055]],{color:t.leg}),r,y),qe(Xn([[0,.05,-.01,.055],[.06,.06,-.03,.075]],{color:1708560}),r,y,0,T?-.38:-.4,0),v.push({hip:M,kn:y,f:T})}let m=[],g=Lt(l,0,1.22,-1.16);g.rotation.x=.25;for(let x=0;x<6;x++){m.push(g);let _=.15,T=Xn(x<5?[[0,.03-x*.003],[_,.028-x*.003]]:[[0,.02],[.07,.05],[.2,.035],[.27,.004]],{nr:7,color:x<5?t.leg:t.hair});qe(T,r,g),g=Lt(g,0,-_,0)}let b=[];for(let x=0;x<8;x++){let _=Lt(l,(x%2?1:-1)*(.07+(x>>1)*.035),1.5-(x>>1)*.02,.45-(x>>1)*.13);_.rotation.set(-.9-x%3*.12,0,(x%2?-1:1)*.5);let T=ja(x>>1);_.add(T),_.visible=!1,b.push(_)}return{root:o,body:l,neck:h,head:u,legs:v,tail:m,sticks:b,mat:r,eye:p,k:n,ph:0,tv:0}}var Tb=[[15012477,16765502],[2071480,16774364],[16765502,14173226],[5810250,16774364]];function ja(i=0){let e=Tb[i%4],t=[],n=new vn(.011,.011,.66,6);n.translate(0,.33,0),t.push(Si(n,14268810));for(let a=0;a<8;a++){let o=new ki(.034,.075,8,1,!0);o.translate(0,.16+a*.058,0),t.push(Si(o,e[a%2]))}let s=Ya(t.map(a=>a.toNonIndexed())),r=new Rt(s,ja.m||(ja.m=nn({vertexColors:!0,side:Gt})));return r.castShadow=!0,r}function Eb(i,e="#f1c65a",t=1){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");s.fillStyle="#"+new Le(i).getHexString(),s.fillRect(0,0,256,256);let r=i|1,a=()=>(r=r*16807%2147483647,(r&65535)/65535);s.lineCap="round";for(let l=0;l<34*t;l++){let c=a()*256,h=a()*256,u=8+a()*13,d=a()<.5?1:-1,f=a()*6;for(let[p,v]of[[4.6,"#7d5313"],[2.8,e],[1,"#fff3c4"]]){s.strokeStyle=v,s.lineWidth=p,s.beginPath();for(let m=0;m<1;m+=.05){let g=f+d*m*7,b=u*(1-m*.85);s.lineTo(c+Nm(g)*b,h+Ja(g)*b)}s.stroke()}}for(let l=0;l<260*t;l++)s.fillStyle=a()<.5?"#fff0b8":e,s.beginPath(),s.arc(a()*256,a()*256,1+a()*1.6,0,7),s.fill();let o=new Oi(n);return o.colorSpace=Zt,o.wrapS=o.wrapT=Ii,o.anisotropy=4,o}function Fc({suit:i=3120783,hair:e=1707786,skin:t=14262394,kind:n="torero"}={}){let s=new on,r=Lt(s),a=Eb(i,n==="ban"?"#e8e4da":"#f1c65a"),o=n==="maletilla",l=nn({map:o?null:a,color:o?9402972:16777215,roughness:.48,metalness:.18},[16769704,.3]),c=nn({color:i,roughness:.6}),h=nn({color:t,roughness:.7},[16760976,.25]),u=nn({color:e,roughness:.7}),d=nn({color:16248800}),f=nn({color:o?15260868:15171494}),p=nn({color:1380367,roughness:.7}),v=nn({color:15185224,roughness:.35,metalness:.55},[16773312,.4]),m=[l,c,h,u,d,f,p,v],g=Lt(r,0,.94,0),b=Lt(g);qe(Dn([[-.07,0,.15,.1,.12],[.02,0,.158,.1,.125],[.1,0,.14,.09,.1]],{n:3,color:16777215}).rotateX(-pn/2),c,b),qe(Dn([[.06,0,.138,.092,.1],[.14,0,.143,.095,.1],[.17,0,.14,.09,.1]],{n:3}).rotateX(-pn/2),o?p:f,b),qe(Dn([[.15,0,.146,.1,.11],[.28,0,.17,.11,.125],[.42,0,.188,.105,.12],[.5,0,.165,.08,.085],[.55,0,.07,.06,.06]],{n:4,nr:18}).rotateX(-pn/2),l,b);let x=qe(Dn([[.17,0,.05,.02,.02],[.35,0,.062,.02,.02],[.5,0,.04,.02,.02]],{n:3,nr:8}).rotateX(-pn/2),d,b,0,0,.105,!1);x.rotation.x=-.04,qe(new Ut(.018,.3,.012),p,b,0,.33,.132,!1);let _=Lt(b,0,.55,0);qe(new vn(.05,.06,.1,12),h,_,0,0,.004);let T=Lt(_,0,.03,.012);T.scale.setScalar(1.07),qe(Dn([[0,.01,.035,.045,.03],[.04,.005,.062,.078,.06],[.1,0,.078,.085,.085],[.17,0,.08,.085,.092],[.23,-.005,.06,.066,.075],[.255,-.01,.02,.02,.03]],{n:4,nr:16}).rotateX(-pn/2),h,T);let M=new ki(.013,.045,6);M.rotateX(-.35),qe(M,h,T,0,.105,.092,!1);for(let k of[-1,1]){qe(new Ft(.0105,8,6),p,T,k*.03,.132,.079,!1);let I=qe(new Ut(.032,.007,.01),u,T,k*.031,.154,.081,!1);I.rotation.z=k*.12,T["brow"+(k>0?"L":"R")]=I,qe(new Ft(.018,8,6),h,T,k*.08,.115,0,!1)}let y=qe(new Ut(.034,.006,.008),nn({color:9058864}),T,0,.062,.078,!1),S=new Ft(.1,18,12,0,pn*2,0,pn*.56);S.scale(.93,1,1.04);let R=qe(S,u,T,0,.163,-.012);R.rotation.x=-.3;let C=Lt(T,0,.215,-.005);if(n==="picador")qe(new vn(.2,.2,.016,24),nn({color:14271124}),C,0,.01,0),qe(new Ft(.095,16,8,0,pn*2,0,pn/2),nn({color:14271124}),C,0,.015,0),qe(new Ft(.03,8,6),p,C,.1,.06,0);else if(o){let k=new Ft(.1,14,8,0,pn*2,0,pn*.5);k.scale(1.05,.5,1.15),qe(k,nn({color:5984326}),C,0,0,.015)}else{let k=new vn(.088,.097,.075,18);k.scale(1,1,1.06),qe(k,p,C,0,.02,0);for(let I of[-1,1]){let z=new Ft(.036,10,8);z.scale(1.15,.95,1.1),qe(z,p,C,I*.104,.012,0)}qe(new Ft(.022,8,6),p,T,0,.07,-.1)}let P=[];for(let k of[1,-1]){let I=Qe(k*.19,.47,0),z=Lt(r),X=Lt(r);if(qe(Xn([[-.02,.058],[.06,.062],[.18,.05],[.28,.042]],{nr:10}),l,z),!o){let ie=new Ft(.078,12,8);ie.scale(1.05,.62,1.1),qe(ie,v,z,0,.015,0);for(let $=-2;$<=2;$++)qe(new Ft(.014,6,5),v,z,k*.055,-.04,$*.026,!1)}qe(Xn([[-.01,.043],[.1,.041],[.22,.033]],{nr:9}),l,X),qe(Xn([[.2,.035],[.235,.035]],{nr:9}),d,X);let B=new Ft(.036,10,8);B.scale(.85,1.35,.75),qe(B,h,X,0,-.275,0),P.push({up:z,lo:X,sh:I,s:k})}let O=[];for(let k of[1,-1]){let I=Lt(g,k*.082,-.02,0),z=Lt(I,0,-.43,0);qe(Xn([[-.05,.088,0,.105],[.08,.088,0,.1],[.28,.066,0,.074],[.45,.054,0,.058]],{nr:12}),l,I),qe(Xn([[-.02,.054],[.08,.053],[.1,.05]],{nr:10}),l,z),qe(Xn([[.09,.046,-.004],[.19,.05,-.012],[.33,.034],[.43,.03]],{nr:10}),o?l:f,z);let X=Dn([[-.06,0,.03,.04,.03],[0,0,.036,.045,.03],[.08,-.008,.04,.03,.022],[.16,-.015,.03,.014,.014],[.185,-.018,.01,.008,.01]],{n:3,nr:10});if(qe(X,p,z,0,-.46,0),!o){let B=new Ft(.02,6,5);qe(B,v,z,k*.05,-.1,0,!1)}O.push({hp:I,kn:z,s:k})}return{root:s,lift:r,hips:g,torso:b,neck:_,head:T,hat:C,arms:P,legs:O,mats:m,ph:0,kind:n,mouth:y}}var Ar=Qe(),ls=Qe(),Cr=Qe(),Uc=Qe(),UT=new Zn,Dm=Qe(0,-1,0);function Oc(i,e,t,n){let s=i.arms[e],r=.28,a=.275;i.hips.updateMatrix(),i.torso.updateMatrix(),Ar.copy(s.sh).applyMatrix4(i.torso.matrix).applyMatrix4(i.hips.matrix),ls.copy(t).sub(Ar);let o=ls.length(),l=r+a-.003;o>l&&(ls.multiplyScalar(l/o),o=l),ls.normalize();let c=(r*r-a*a+o*o)/(2*o),h=Cd(cs(0,r*r-c*c));Cr.copy(n||Qe(s.s*.5,-.7,-.6)),Cr.addScaledVector(ls,-Cr.dot(ls)).normalize(),Uc.copy(Ar).addScaledVector(ls,c).addScaledVector(Cr,h),s.up.position.copy(Ar),s.up.quaternion.setFromUnitVectors(Dm,Cr.copy(Uc).sub(Ar).normalize()),s.lo.position.copy(Uc),s.lo.quaternion.setFromUnitVectors(Dm,Cr.copy(Ar).addScaledVector(ls,o).sub(Uc).normalize())}function wb(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");e.fillStyle="#d3a246",e.fillRect(0,0,512,512);for(let n=0;n<16;n++)for(let s=0;s<16;s++){let r=(n+s%2/2)*32+16,a=s*32+16,o=e.createRadialGradient(r-4,a-5,1,r,a,21);o.addColorStop(0,"rgba(255,232,164,.75)"),o.addColorStop(1,"rgba(120,76,18,.28)"),e.fillStyle=o,e.beginPath(),e.moveTo(r,a-24),e.lineTo(r+16,a),e.lineTo(r,a+24),e.lineTo(r-16,a),e.fill()}e.strokeStyle="rgba(92,54,12,.7)",e.lineWidth=2;for(let n=-16;n<32;n++)e.beginPath(),e.moveTo(n*32,0),e.lineTo(n*32+341,512),e.moveTo(n*32,0),e.lineTo(n*32-341,512),e.stroke();e.fillStyle="#7b1f3a",e.fillRect(0,0,512,14),e.fillRect(0,498,512,14);let t=new Oi(i);return t.colorSpace=Zt,t.anisotropy=4,t.wrapS=Ii,t.repeat.set(2,1),t}function km(){let i=new on,e=Lt(i),t=(m,g,b,x)=>x.set(8016440).offsetHSL(0,0,(zm(m*5,g*5,b*5)-.5)*.05),n=nn({vertexColors:!0,roughness:.6});qe(Dn([[-1,1.3,.06,.1,.14],[-.9,1.28,.22,.24,.26],[-.6,1.25,.28,.27,.31],[-.1,1.22,.28,.24,.33],[.4,1.25,.26,.28,.34],[.68,1.3,.2,.28,.3],[.8,1.34,.1,.16,.16]],{n:4,nr:20,color:t}),n,e);let s=Lt(e,0,1.42,.62);s.rotation.x=-.78,qe(Dn([[-.1,0,.13,.22,.22],[.25,.02,.1,.16,.16],[.62,.03,.085,.12,.11],[.74,.02,.06,.07,.07]],{n:4,color:t}),n,s);let r=Lt(s,0,.03,.68);r.rotation.x=1.5,qe(Dn([[-.08,0,.06,.07,.09],[.06,0,.085,.09,.11],[.3,0,.062,.07,.08],[.46,0,.058,.05,.06],[.52,0,.03,.03,.03]],{n:4,color:t}),n,r);let a=new Ut(.2,.085,.02);Si(a,6034992),qe(a,n,r,0,.075,.07).rotation.x=-.4;for(let m of[-1,1]){let g=new ki(.026,.11,7);Si(g,5913126),qe(g,n,r,m*.05,.12,-.05)}let o=Dn([[-.05,.22,.025,.05,.05],[.3,.18,.03,.06,.05],[.66,.15,.02,.04,.04]],{n:3,nr:8,color:1905168});qe(o,n,s);let l=Dn([[-.98,1.02,.34,.34,.52],[-.6,1.02,.42,.36,.56],[0,1.02,.43,.34,.57],[.5,1.02,.42,.38,.56],[.82,1.05,.34,.36,.5]],{n:4,nr:24,pow:.7,cap:!1,color:(m,g,b,x)=>x.set(16777215)}),c=nn({map:wb(),side:Gt,roughness:.92});qe(l,c,e);let h=[];for(let[m,g]of[[.16,.55],[-.16,.55],[.16,-.72],[-.16,-.72]]){let b=Lt(e,m,1,g),x=Lt(b,0,-.48,0);qe(Xn([[-.1,.1,0,.13],[.2,.075,0,.09],[.48,.05]],{color:6964784}),n,b),qe(Xn([[-.02,.05],[.2,.036],[.38,.045],[.42,.06],[.48,.065]],{color:2036753}),n,x),h.push({hip:b,kn:x})}let u=qe(Xn([[0,.03],[.2,.07],[.55,.05],[.8,.01]],{color:1905168}),n,e,0,1.4,-1);u.rotation.x=.25;let d=Fc({suit:7035532,kind:"picador"});d.root.position.set(0,.62,-.1),e.add(d.root);for(let m of d.legs)m.hp.rotation.set(-.9,0,m.s*.62),m.kn.rotation.x=.85;let f=Lt(e,-.3,1.6,.1),p=new vn(.017,.02,2.7,8);p.rotateX(pn/2),p.translate(0,0,.55),qe(p,nn({color:13211482}),f);let v=new Ft(.04,8,6);return qe(v,nn({color:9080726,metalness:.6,roughness:.4}),f,0,0,1.88),{root:i,body:e,legs:h,man:d,lance:f,neck:s,ph:0}}var Za=class{constructor(e,t,n,s,r=13,a=10){Object.assign(this,{w:e,h:t,nx:r,ny:a});let o=r*a;this.p=new Float32Array(o*3),this.q=new Float32Array(o*3);let l=this.g=new Hn(1,1,r-1,a-1);this.dx=e/(r-1),this.dy=t/(a-1);let c=(d,f)=>Fm(new cn({color:d,roughness:.72,side:f,shadowSide:Gt}),16763040,.18);this.m1=c(n,gi),this.m2=c(s,Kt),this.obj=new on;let h=new Rt(l,this.m1),u=new Rt(l,this.m2);h.castShadow=!0,h.frustumCulled=u.frustumCulled=!1,h.receiveShadow=u.receiveShadow=!0,this.obj.add(h,u),this.first=!0}step(e,t,n,s,r){let{p:a,q:o,nx:l,ny:c,dx:h,dy:u}=this,d=l*c;if(this.first){this.first=!1;for(let v=0;v<c;v++)for(let m=0;m<l;m++){let g=(v*l+m)*3,b=m/(l-1);a[g]=o[g]=t.x+(n.x-t.x)*b,a[g+1]=o[g+1]=t.y+(n.y-t.y)*b-v*u,a[g+2]=o[g+2]=t.z+(n.z-t.z)*b}}let f=bi(e,.033),p=2;for(let v=0;v<p;v++){let m=f/p,g=m*m;for(let x=l;x<d;x++){let _=x*3,T=.6+Om(x,1,2)*.8;for(let M=0;M<3;M++){let y=(a[_+M]-o[_+M])*.982;o[_+M]=a[_+M],a[_+M]+=y+(M===1?-11:0)*g+(M===0?s.x:M===2?s.z:s.y)*T*g}}for(let x=0;x<l;x++){let _=x*3,T=x/(l-1);o[_]=a[_]=t.x+(n.x-t.x)*T,o[_+1]=a[_+1]=t.y+(n.y-t.y)*T-Ja(T*pn)*.03,o[_+2]=a[_+2]=t.z+(n.z-t.z)*T}let b=(x,_,T)=>{let M=a[_]-a[x],y=a[_+1]-a[x+1],S=a[_+2]-a[x+2],R=Cd(M*M+y*y+S*S)||1e-6,C=(R-T)/R,P=x<l*3?0:_<l*3?1:.5,O=_<l*3?0:x<l*3?1:.5;a[x]+=M*C*P,a[x+1]+=y*C*P,a[x+2]+=S*C*P,a[_]-=M*C*O,a[_+1]-=y*C*O,a[_+2]-=S*C*O};for(let x=0;x<4;x++){for(let _=0;_<c;_++)for(let T=0;T<l;T++){let M=(_*l+T)*3;T<l-1&&_&&b(M,M+3,h),_<c-1&&b(M,M+l*3,u)}for(let _ of r)for(let T=l;T<d;T++){let M=T*3,y=a[M]-_.x,S=a[M+1]-_.y,R=a[M+2]-_.z,C=Cd(y*y+S*S+R*R);if(C<_.r){let P=_.r/(C||1);a[M]=_.x+y*P,a[M+1]=_.y+S*P,a[M+2]=_.z+R*P}}}for(let x=l;x<d;x++)a[x*3+1]<.025&&(a[x*3+1]=.025,o[x*3]+=(a[x*3]-o[x*3])*.5,o[x*3+2]+=(a[x*3+2]-o[x*3+2])*.5)}this.g.attributes.position.array.set(a),this.g.attributes.position.needsUpdate=!0,this.g.computeVertexNormals()}};var{PI:At,sin:Mn,cos:Nn,abs:Ab,max:BT,min:GT}=Math,Bm={pardillo:{wall:2914936,trim:16248018,cal:15983556,arch:14256714,sky:[4163273,16243107],sun:16768160,lleno:.5,sand:14926227},candiles:{wall:11680300,trim:15980962,cal:16181453,arch:13000506,sky:[3899332,16769200],sun:16769194,lleno:.72,sand:15121800},notario:{wall:4020796,trim:15259824,cal:14273976,arch:9405042,sky:[7312301,14997700],sun:16773332,lleno:.7,sand:13874316},centella:{wall:2056085,trim:16774364,cal:16777215,arch:3114680,sky:[2061508,13954802],sun:16773840,lleno:.84,sand:15454370},mudo:{wall:8070198,trim:15185224,cal:15257510,arch:11031855,sky:[4673679,16759175],sun:16765600,lleno:.9,sand:14464908},luna:{wall:9314864,trim:15185224,cal:15320207,arch:12077102,sky:[3817350,16752492],sun:16763800,lleno:1,sand:14990738},maletilla:{wall:15326400,trim:9071170,cal:16248800,arch:12614216,sky:[4886735,16048828],sun:16770740,lleno:0,sand:14729366}},Ka=Qe(Mn(-1.15),.47,Nn(-1.15)).normalize(),zc=i=>"#"+new Le(i).getHexString();function Cb(i){let t=document.createElement("canvas");t.width=t.height=2048;let n=t.getContext("2d"),s=fc(7),r=2048/2/(Re+2.6);n.fillStyle=zc(i.sand),n.fillRect(0,0,2048,2048);for(let o=0;o<900;o++){let l=s()*2048,c=s()*2048,h=20+s()*120,u=n.createRadialGradient(l,c,0,l,c,h),d=.05*s();u.addColorStop(0,s()<.5?`rgba(120,66,24,${d})`:`rgba(255,236,190,${d*1.2})`),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.fillRect(l-h,c-h,h*2,h*2)}n.translate(2048/2,2048/2),n.lineWidth=1.4;for(let o=1;o<Re+1;o+=.085){n.strokeStyle=s()<.5?`rgba(110,62,24,${.05+s()*.07})`:`rgba(255,238,200,${.04+s()*.06})`,n.beginPath();let l=s()*6;n.arc(s()*3-1.5,s()*3-1.5,o*r,l,l+2+s()*4),n.stroke()}for(let o=0;o<42e3;o++){let l=s()*6.3,c=Math.sqrt(s())*(Re+1)*r;n.fillStyle=s()<.55?`rgba(92,50,20,${s()*.28})`:`rgba(255,243,214,${s()*.35})`,n.fillRect(Nn(l)*c,Mn(l)*c,1+s()*1.6,1+s()*1.6)}for(let o of[Re-4.2,Re-6.4]){n.strokeStyle="rgba(250,244,230,.82)",n.lineWidth=.12*r,n.beginPath(),n.arc(0,0,o*r,0,7),n.stroke(),n.strokeStyle=zc(i.sand);for(let l=0;l<300;l++){let c=s()*6.3,h=s()*.03;n.globalAlpha=s()*.7,n.lineWidth=s()*.16*r,n.beginPath(),n.arc(0,0,o*r+(s()-.5)*4,c,c+h),n.stroke()}n.globalAlpha=1}let a=new Oi(t);return a.colorSpace=Zt,a.anisotropy=8,a}function Pd(i,e,t){let n=document.createElement("canvas");n.width=512,n.height=128;let s=n.getContext("2d"),r=fc(3);for(let o=0;o<16;o++){let l=new Le(i).offsetHSL(0,0,(r()-.5)*.05);s.fillStyle=zc(l),s.fillRect(o*32,0,32,128);for(let c=0;c<14;c++)s.fillStyle=r()<.6?`rgba(0,0,0,${r()*.13})`:`rgba(255,235,200,${r()*.12})`,s.fillRect(o*32+r()*30,0,1+r()*2,128);s.fillStyle="rgba(0,0,0,.5)",s.fillRect(o*32,0,1.6,128);for(let c of[30,98])s.fillStyle="rgba(20,10,6,.6)",s.beginPath(),s.arc(o*32+16,c,2,0,7),s.fill()}s.fillStyle=zc(e),s.fillRect(0,0,512,12);for(let o=0;o<60;o++)s.fillStyle=`rgba(60,30,14,${r()*.25})`,s.fillRect(r()*512,108+r()*20,6+r()*30,3+r()*10);let a=new Oi(n);return a.colorSpace=Zt,a.wrapS=Ii,a.repeat.x=t,a.anisotropy=8,a}var kc=class{constructor(e,t){let n=this.P=Bm[e]||Bm.candiles,s=this.g=new on;this.u={uT:{value:0},uJump:{value:0},uHank:{value:0},uWind:{value:.3},uWD:{value:0}},this.disp=[];let r=(q,re,Ae=3,Y=0,oe=0,ye=0)=>{let Ie=new Rt(re,new cn(Object.assign({roughness:.92},q)));return Ie.castShadow=!!(Ae&1),Ie.receiveShadow=!!(Ae&2),Ie.position.set(Y,oe,ye),s.add(Ie),Ie},a=new lr(Re+2.6,96);a.rotateX(-At/2),r({map:Cb(n),roughness:1},a,2);let o=(q,re,Ae,Y,oe=Gt,ye=120,Ie=q)=>r(Object.assign({side:oe},Y),new vn(Ie,q,re,ye,1,!0),3,0,Ae+re/2,0),l=Pd(n.wall,n.trim,40);o(Re+.16,1.42,0,{map:l}),o(Re+.3,1.42,0,{map:l});let c=new ts(Re+.12,Re+.34,120);c.rotateX(-At/2),r({color:n.trim},c,2,0,1.425,0);let h=new ts(Re-.16,Re+.17,120);h.rotateX(-At/2),r({color:n.trim},h,2,0,.44,0),o(Re-.16,.14,.3,{color:n.trim});for(let q of hi){let re=new Ut(2.1,1.5,.1),Ae=r({map:Pd(n.wall,n.trim,1)},re,3,Mn(q)*(Re-.72),.75,Nn(q)*(Re-.72));Ae.rotation.y=q;let Y=r({color:1707788},new Hn(1,1.35),0,Mn(q)*(Re+.14),.7,Nn(q)*(Re+.14));Y.rotation.y=q+At}{let q=At,re=r({map:Pd(5909018,n.trim,.5)},new Ut(3.2,1.9,.1),3,0,.95,-Re-.1);this.door=re}o(Re+2.4,1.9,0,{color:n.cal},Gt),o(Re+2.38,.5,1.15,{color:n.arch},Gt);let u=13,d=Re+2.4,f=.98,p=.54,v=[new ce(d,1.9)];for(let q=0;q<u;q++)v.push(new ce(d+q*f+.04,1.9+q*p),new ce(d+(q+1)*f,1.9+q*p),new ce(d+(q+1)*f,1.9+(q+1)*p));let m={r:d+u*f,y:1.9+u*p};r({color:new Le(n.cal).multiplyScalar(.72),side:Gt,flatShading:!0},new da(v,120),2);for(let q=0;q<12;q++){let re=q/12*At*2+.26,Ae=u*f,Y=r({color:new Le(n.cal).multiplyScalar(.95)},new Ut(1,.1,Math.hypot(Ae,u*p)),2,Mn(re)*(d+Ae/2),1.95+u*p/2+.12,Nn(re)*(d+Ae/2));if(Y.rotation.order="YXZ",Y.rotation.y=re,Y.rotation.x=-Math.atan2(u*p,Ae),q%2){let oe=r({color:1839116},new Ut(1.5,1.7,1.2),0,Mn(re)*(d+5.2),1.9+4.6*p+.6,Nn(re)*(d+5.2));oe.rotation.y=re;let ye=r({color:n.cal},new Ut(1.9,1.95,1.1),2,Mn(re)*(d+5.35),1.9+4.6*p+.62,Nn(re)*(d+5.35));ye.rotation.y=re}}let g=54,b=m.r+.25,x=2*b*Math.tan(At/g),_=new bs,T=4.1;_.moveTo(-x/2,0),_.lineTo(x/2,0),_.lineTo(x/2,T),_.lineTo(-x/2,T);let M=new ys,y=x/2-.27;M.moveTo(-y,.95),M.lineTo(y,.95),M.lineTo(y,2.3),M.absarc(0,2.3,y,0,At,!1),M.lineTo(-y,.95),_.holes.push(M);let S=new dr(_,{depth:.3,bevelEnabled:!1,curveSegments:10}),R=new bs;R.absarc(0,2.3,y+.17,0,At,!1),R.absarc(0,2.3,y,At,0,!0);let C=new dr(R,{depth:.06,bevelEnabled:!1,curveSegments:10});C.translate(0,0,.3);let P=new Fi(S,new cn({color:n.cal,roughness:.9}),g),O=new Fi(C,new cn({color:n.arch,roughness:.9}),g),k=new Ht;for(let q=0;q<g;q++){let re=q/g*At*2;k.position.set(Mn(re)*(b+.3),m.y,Nn(re)*(b+.3)),k.rotation.y=re+At,k.updateMatrix(),P.setMatrixAt(q,k.matrix),O.setMatrixAt(q,k.matrix)}P.castShadow=!0,P.receiveShadow=O.receiveShadow=!0,s.add(P,O),o(b+3.4,T,m.y,{color:new Le(n.cal).multiplyScalar(.6)}),o(b+1.5,.7,m.y+T,{color:n.arch},Gt,120,b-.5).position.y=m.y+T+.35;let I=new ts(b-.5,b+3.6,120);I.rotateX(-At/2),r({color:n.arch,side:Gt},I,3,0,m.y+T+.02,0);let z=new ts(m.r,b+3.5,100);z.rotateX(-At/2),r({color:new Le(n.cal).multiplyScalar(.5)},z,0,0,m.y,0);{let q=1.5+At,re=Mn(q),Ae=Nn(q),Y=new on;Y.position.set(re*(b-.1),m.y,Ae*(b-.1)),Y.rotation.y=q+At,s.add(Y);let oe=(ye,Ie,xe,We,St,Xe,nt)=>{let it=new Rt(new Ut(ye,Ie,xe),new cn({color:We,roughness:.8}));return it.position.set(St,Xe,nt),it.castShadow=it.receiveShadow=!0,Y.add(it),it};oe(5,1.05,.25,8068922,0,.5,.5),oe(5.1,.1,.4,n.trim,0,1.06,.5);for(let ye=0;ye<9;ye++)oe(.5,.9,.05,ye%2?15012477:16765502,-2.2+ye*.55,.52,.65);oe(5.4,.3,1.6,n.arch,0,4,.3),this.pal=oe(.5,.42,.02,16777215,.6,1.5,.8),this.pal.visible=!1,this.palPos=Y.position}let X=new Hn(1.7,.95,10,4);X.translate(.85,0,0);let B=[],ie=[[15012477,16765502],[16777215,n.wall],[16765502,2071480]];for(let q=0;q<18;q++){let re=q/18*At*2+.1,Ae=Mn(re)*(b+.6),Y=Nn(re)*(b+.6),oe=new vn(.035,.05,3.1,6);oe.translate(Ae,m.y+T+1.9,Y),B.push(oe);let ye=ie[q%3],Ie=X.clone();Si(Ie,(We,St,Xe,nt)=>nt.set(Ab(St)<.17?ye[1]:ye[0]));let xe=new Rt(Ie,this.flagMat||(this.flagMat=this.flag()));xe.position.set(Ae,m.y+T+2.9,Y),xe.frustumCulled=!1,s.add(xe)}r({color:16050900},Ya(B),1),n.lleno&&this.crowd(d,f,p,u,t?.5:1);{let re=Mn(.2)*62,Ae=Nn(.2)*62,Y=r({color:14927770},new Ut(6,26,6),0,re,13,Ae);r({color:11884079},new ki(4.8,7,4),0,re,29.4,Ae).rotation.y=At/4,r({color:4860956},new Ut(2,3.6,6.2),0,re,21.5,Ae),Y.rotation.y=0}let $=new Rt(new Ft(230,32,18),new In({side:Kt,depthWrite:!1,uniforms:{a:{value:new Le(n.sky[0])},b:{value:new Le(n.sky[1])},s:{value:Ka},c:{value:new Le(n.sun)},uT:this.u.uT},vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 a,b,s,c;uniform float uT;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 k=mix(b,a,smoothstep(0.,.62,pow(y,.8)));float q=max(dot(d,s),0.);k+=c*(pow(q,9.)*.35+pow(q,260.)*3.);vec2 p=d.xz/(y+.16)*1.3+uT*.004;float f=n(p)*.5+n(p*2.1+3.)*.28+n(p*4.3+7.)*.15+n(p*9.)*.07;k=mix(k,mix(b,vec3(1.),.65)*1.08,smoothstep(.52,.78,f)*smoothstep(.05,.3,y)*.75);gl_FragColor=vec4(k,1.);}`}));$.frustumCulled=!1,s.add($),this.sun=new _a(n.sun,4.1),this.sun.position.copy(Ka).multiplyScalar(60),this.sun.castShadow=!0;let Q=this.sun.shadow;Q.mapSize.set(t?2048:4096,t?2048:4096),Object.assign(Q.camera,{left:-24,right:24,top:15,bottom:-15,near:5,far:110}),Q.bias=-6e-4,Q.normalBias=.035,s.add(this.sun,this.sun.target),this.hemi=new ga(new Le(n.sky[0]).lerp(new Le(15260927),.3),new Le(n.sand).multiplyScalar(.75),2.05),s.add(this.hemi)}flag(){let e=new cn({vertexColors:!0,side:Gt,roughness:.8});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,this.u),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uWind,uWD;`).replace("#include <begin_vertex>","vec3 transformed=position;float q=position.x/1.7,w=uWind;transformed.z+=sin(position.x*4.-uT*(4.+w*9.)+modelMatrix[3].x)*.16*q*(.4+w);transformed.y-=q*q*(1.-clamp(w*1.5,0.,1.))*.9;float ca=cos(uWD),sa=sin(uWD);transformed.xz=mat2(ca,-sa,sa,ca)*transformed.xz;")},e}crowd(e,t,n,s,r){let a=new vn(.13,.21,.52,7,1);a.translate(0,.26,.02);let o=new Ut(.34,.17,.36);o.translate(0,.1,.2);let l=new Ft(.115,8,6);l.translate(0,.66,.03);let c=new Ft(.124,8,4,0,At*2,0,At*.5);c.rotateX(-.45),c.translate(0,.675,.015);let h=S=>{let R=new Ut(.075,.34,.09);return R.translate(S*.2,.33,.04),R},u=(S,R)=>{let C=S.attributes.position.count,P=new Float32Array(C).fill(R);return S.setAttribute("part",new Jt(P,1)),S.toNonIndexed()},d=Ya([u(a,0),u(o,1),u(l,2),u(c,3),u(h(1),4),u(h(-1),4)]),f=fc(11),p=[];for(let S=0;S<s;S++){let R=e+S*t+.42,C=Math.floor(2*At*R/.64);for(let P=0;P<C;P++){let O=P/C*At*2+S*.01,k=((O-.26)/(At*2)*12+24)%1;k<.022||k>.978||S>2&&S<8&&Math.floor((O-.26)/(At*2)*12+24.5)%12%2&&(k<.05||k>.95)||f()>this.P.lleno*.93*r||p.push([O+(f()-.5)*.006,R+(f()-.5)*.12,1.9+S*n])}}let v=new cn({roughness:.95});v.onBeforeCompile=S=>{Object.assign(S.uniforms,this.u),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute float part;uniform float uT,uJump;varying float vPart;varying float vH;float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}`).replace("#include <begin_vertex>","vec3 transformed=position;float hh=hs(instanceMatrix[3].xz);vPart=part;vH=hh;float jj=max(0.,sin(uT*(7.+hh*5.)+hh*40.))*uJump*step(hh,.25+uJump*.8);transformed.y+=jj*.3;transformed.x+=sin(uT*(.5+hh)+hh*30.)*.018*position.y;if(part>3.5){float up=uJump*step(hh,uJump*.9);transformed.y+=up*.42;transformed.x*=1.+up*.5;}"),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying float vPart;varying float vH;`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 sk=mix(vec3(.72,.42,.27),vec3(.42,.22,.13),fract(vH*7.3));vec3 hc=fract(vH*13.7)<.3?vec3(.8,.66,.4):mix(vec3(.03,.02,.015),vec3(.25,.18,.14),pow(fract(vH*5.1),3.));if(vPart>1.5&&vPart<2.5)diffuseColor.rgb=sk;else if(vPart>2.5&&vPart<3.5)diffuseColor.rgb=hc;else if(vPart>.5&&vPart<1.5)diffuseColor.rgb=mix(vec3(.05,.06,.12),vec3(.3,.24,.17),fract(vH*3.7));else if(vPart>3.5)diffuseColor.rgb*=.8;`)};let m=new Fi(d,v,p.length),g=new Ht,b=new Le,x=[16051424,16051424,15326406,13186860,2973594,14853422,8035980,14252947,3945296,15658734,10008534,12082228,5073722,15012477];p.forEach(([S,R,C],P)=>{g.position.set(Mn(S)*R,C,Nn(S)*R),g.rotation.y=S+At;let O=.92+f()*.2;g.scale.set(O,O,O),g.updateMatrix(),m.setMatrixAt(P,g.matrix),m.setColorAt(P,b.set(x[f()*x.length|0]).offsetHSL((f()-.5)*.04,0,(f()-.5)*.1))}),m.receiveShadow=!0,m.frustumCulled=!1,this.g.add(m);let _=new Hn(.34,.3,3,2),T=new cn({color:16777215,side:Gt,roughness:.9,emissive:5590854});T.onBeforeCompile=S=>{Object.assign(S.uniforms,this.u),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uHank;float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}`).replace("#include <begin_vertex>","float hh=hs(instanceMatrix[3].xz);float on=step(hh,uHank);float w=sin(uT*(8.+hh*4.)+hh*50.);vec3 transformed=position*on;transformed.x+=w*.2*on;transformed.y+=on*abs(w)*.06;transformed.z+=sin(position.x*12.+uT*14.+hh*20.)*.05*on;")};let M=Math.floor(p.length*.62),y=new Fi(_,T,M);for(let S=0;S<M;S++){let[R,C,P]=p[Math.floor(S/.62)];g.position.set(Mn(R)*(C-.12),P+1.05,Nn(R)*(C-.12)),g.rotation.y=R+At,g.scale.setScalar(1),g.updateMatrix(),y.setMatrixAt(S,g.matrix)}y.frustumCulled=!1,y.visible=!1,this.hank=y,this.g.add(y)}update(e,t){let n=this.u;if(n.uT.value+=e,n.uJump.value+=(t.jump-n.uJump.value)*(1-Math.exp(-e*(t.jump>n.uJump.value?9:2))),n.uHank.value+=(t.hank-n.uHank.value)*(1-Math.exp(-e*.9)),this.hank&&(this.hank.visible=n.uHank.value>.02),n.uWind.value+=(t.wind-n.uWind.value)*(1-Math.exp(-e*2)),n.uWD.value=t.wd,this.pal.visible&&(this.pal.rotation.z=Mn(n.uT.value*9)*.4),this.door){let s=t.door?1:0;this.door.position.y+=((s?-1.2:.95)-this.door.position.y)*(1-Math.exp(-e*4))}}dispose(){this.g.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),this.sun.shadow.map&&this.sun.shadow.map.dispose()}},Bc=class{constructor(e=420){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.a=new Float32Array(e*4);let t=new Bt;t.setAttribute("position",new Jt(this.p,3)),t.setAttribute("a",new Jt(this.a,4)),this.m=new In({transparent:!0,depthWrite:!1,uniforms:{h:{value:800},c:{value:new Le(14725745)}},vertexShader:"attribute vec4 a;uniform float h;varying float o;varying float k;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float t=a.x/max(a.y,.01);o=a.w*smoothstep(0.,.12,t)*(1.-t)*step(a.x,a.y);k=a.z;gl_PointSize=min(340.,a.z*(.5+t*1.7)*h/-m.z);}",fragmentShader:"uniform vec3 c;varying float o;varying float k;void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;float s=smoothstep(1.,.05,d);if(o*s<.004)discard;gl_FragColor=vec4(c*(1.05-p.y*.5),o*s);}"}),this.o=new Qr(t,this.m),this.o.frustumCulled=!1}add(e,t,n,s=1,r=1,a=.5,o=.35,l=1){for(let c=0;c<s;c++){let h=this.i=(this.i+1)%this.n,u=Math.random()*6.3,d=Math.random()*r;this.p.set([e+Nn(u)*.15,t+Math.random()*.1,n+Mn(u)*.15],h*3),this.v.set([Nn(u)*d,.35+Math.random()*r*.8,Mn(u)*d],h*3),this.a.set([0,l*(.6+Math.random()*.8),a*(.6+Math.random()*.8),o],h*4)}}step(e,t){for(let n=0;n<this.n;n++){if(this.a[n*4]>this.a[n*4+1])continue;this.a[n*4]+=e;let s=Math.exp(-2.2*e);this.v[n*3]=this.v[n*3]*s+t.x*e*1.6,this.v[n*3+1]=this.v[n*3+1]*s-.12*e,this.v[n*3+2]=this.v[n*3+2]*s+t.z*e*1.6;for(let r=0;r<3;r++)this.p[n*3+r]+=this.v[n*3+r]*e;this.p[n*3+1]<.05&&(this.p[n*3+1]=.05)}this.o.geometry.attributes.position.needsUpdate=this.o.geometry.attributes.a.needsUpdate=!0}},Gc=class{constructor(e=700){let t=new lr(.085,10);t.rotateX(-At/2),t.scale(1,1,1.25),this.o=new Fi(t,new ar({color:5911060,transparent:!0,opacity:.27,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),e),this.n=e,this.i=0,this.o.frustumCulled=!1,this.d=new Ht,this.d.scale.setScalar(0),this.d.updateMatrix();for(let n=0;n<e;n++)this.o.setMatrixAt(n,this.d.matrix)}add(e,t,n,s=1){let r=this.d;r.position.set(e,.012,t),r.rotation.y=n,r.scale.setScalar(s),r.updateMatrix(),this.o.setMatrixAt(this.i,r.matrix),this.i=(this.i+1)%this.n,this.o.instanceMatrix.needsUpdate=!0}clear(){this.d.scale.setScalar(0),this.d.updateMatrix();for(let e=0;e<this.n;e++)this.o.setMatrixAt(e,this.d.matrix);this.o.instanceMatrix.needsUpdate=!0}};var Us=i=>440*2**((i-69)/12),Vc=class{constructor(){this.vol=.7,this.mus=.5,this.on=!1}start(){if(this.on){this.c.resume&&this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(e)try{let t=this.c=new e;this.on=!0,this.out=t.createDynamicsCompressor(),this.out.threshold.value=-16,this.out.ratio.value=5,this.master=t.createGain(),this.master.gain.value=this.vol,this.out.connect(this.master).connect(t.destination),this.music=t.createGain(),this.music.gain.value=0;let n=t.sampleRate*2.2,s=t.createBuffer(2,n,t.sampleRate);for(let h=0;h<2;h++){let u=s.getChannelData(h);for(let d=0;d<n;d++)u[d]=(Math.random()*2-1)*(1-d/n)**3.2}this.rev=t.createConvolver(),this.rev.buffer=s;let r=t.createGain();r.gain.value=.32,this.rev.connect(r).connect(this.out),this.music.connect(this.out),this.music.connect(this.rev);let a=this.nb=t.createBuffer(1,t.sampleRate*4,t.sampleRate),o=a.getChannelData(0),l=0;for(let h=0;h<o.length;h++){let u=Math.random()*2-1;l=.96*l+.04*u,o[h]=u*.35+l*3}let c=(h,u,d)=>{let f=t.createBufferSource();f.buffer=a,f.loop=!0;let p=t.createBiquadFilter();p.type="bandpass",p.frequency.value=h,p.Q.value=u;let v=t.createGain();return v.gain.value=d,f.connect(p).connect(v).connect(this.out),f.start(0,Math.random()*3),v};this.cr=[c(480,.8,0),c(950,1.2,0)],this.wi=c(300,2.5,0)}catch{this.on=!1}}set(e,t){this.vol=e,this.mus=t,this.on&&this.master.gain.setTargetAtTime(e,this.c.currentTime,.05)}amb(e,t,n,s){if(!this.on)return;let r=this.c.currentTime,a=n;this.cr[0].gain.setTargetAtTime(a*(.05+e*.0011),r,.4),this.cr[1].gain.setTargetAtTime(a*(.018+e*8e-4),r,.4),this.wi.gain.setTargetAtTime(t*.22,r,.3),this.music.gain.setTargetAtTime(s?this.mus*.5:0,r,.7),s?this.seq():this.nt=0}env(e,t,n,s,r){e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(r,t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+n+s)}noise(e,t,n,s,r="bandpass",a=0,o){if(!this.on)return;let l=this.c,c=l.currentTime+a,h=l.createBufferSource(),u=l.createBiquadFilter(),d=l.createGain();h.buffer=this.nb,u.type=r,u.frequency.setValueAtTime(e,c),o&&u.frequency.exponentialRampToValueAtTime(o,c+s),u.Q.value=t,this.env(d,c,.006,s,n),h.connect(u).connect(d),d.connect(this.out),h.start(c,Math.random()*3,s+.1)}tone(e,t,n,s,r,a=0,o,l=.01,c){if(!this.on)return;let h=this.c,u=h.currentTime+a,d=h.createOscillator(),f=h.createGain();d.type=e,d.frequency.setValueAtTime(t,u),n!==t&&d.frequency.exponentialRampToValueAtTime(n,u+r),this.env(f,u,l,r,s);let p=d;if(c){let v=h.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(c*1.6,u),v.frequency.exponentialRampToValueAtTime(c*.7,u+r),p=d.connect(v)}p.connect(f),f.connect(o||this.out),o||f.connect(this.rev),d.start(u),d.stop(u+l+r+.05)}chorus(e,t,n,s,r=12,a=0){if(!this.on)return;let o=this.c,l=o.currentTime,c={o:[430,850],e:[520,1850],u:[320,720],i:[300,2200],a:[760,1250]},h=o.createGain();this.env(h,l,.07,n,s),[0,1].forEach(f=>{let p=o.createBiquadFilter();p.type="bandpass",p.Q.value=f?5:3.5,p.frequency.setValueAtTime(c[e][f],l),p.frequency.setValueAtTime(c[e][f],l+n*.25),p.frequency.linearRampToValueAtTime(c[t][f],l+n*.5),h["f"+f]=p,p.connect(h)});for(let f=0;f<r;f++){let p=o.createOscillator(),v=Math.random()<.3,m=(v?250:135)*(.8+Math.random()*.45);p.type="sawtooth";let g=l+Math.random()*.07;p.frequency.setValueAtTime(m*.95,g),p.frequency.linearRampToValueAtTime(m*(1.12+a),g+n*.35),p.frequency.linearRampToValueAtTime(m*(.85+a),g+n),p.connect(h.f0),p.connect(h.f1),p.start(g),p.stop(l+n+.1)}let u=o.createBufferSource(),d=o.createGain();u.buffer=this.nb,d.gain.value=.5,u.connect(d),d.connect(h.f0),d.connect(h.f1),u.start(l,Math.random(),n+.1),h.connect(this.out),h.connect(this.rev)}ole(e=1){this.chorus("o","e",.75+e*.25,.22+.2*e,10+e*6|0)}uy(){this.chorus("u","i",.8,.42,14,.18)}ah(){this.chorus("a","a",1.1,.34,14)}aplauso(e=2,t=.5){for(let n=0;n<e*26;n++)this.noise(900+Math.random()*1500,1.4,t*(.05+Math.random()*.1),.035,"bandpass",Math.random()*e)}pitos(){for(let e=0;e<9;e++){let t=2100+Math.random()*900;this.tone("sine",t,t*1.18,.028,.5,Math.random()*.7,null,.05)}}hoof(e=1){this.noise(150,.8,.5*e,.07,"lowpass"),this.tone("sine",88,46,.3*e,.09)}snort(){this.noise(700,.7,.5,.32,"bandpass",0,260),this.noise(1900,.7,.12,.2)}scrape(){this.noise(1200,.6,.16,.2,"bandpass",0,420)}toss(){this.noise(600,.8,.28,.16,"bandpass",0,1700)}mugido(){this.tone("sawtooth",78,118,.2,.45,0,null,.12,420),this.tone("sawtooth",118,70,.2,1,.4,null,.05,360)}hit(){this.noise(220,.7,.9,.16,"lowpass"),this.tone("sine",120,38,.7,.24),this.noise(2400,.8,.16,.08)}wood(){this.noise(420,1.4,1,.14),this.tone("triangle",170,70,.6,.16),this.noise(1600,1.2,.3,.09,"bandpass",.03)}tela(){this.noise(1700,.7,.12,.24,"bandpass",0,600)}click(){this.tone("triangle",520,780,.08,.06)}ping(){this.tone("triangle",1900,1250,.16,.5),this.tone("sine",2850,2300,.08,.7)}brass(e,t,n,s=.12,r){let a=Us(e);this.tone("sawtooth",a,a*1.001,s,n,t,r,.03,1700),this.tone("square",a*1.004,a*1.004,s*.35,n,t,r,.04,1100)}eh(){this.chorus("e","e",.26,.3,2),setTimeout(()=>this.chorus("o","o",.3,.26,2),200)}clarin(){let e=[[64,0,.2],[69,.22,.2],[72,.44,.2],[76,.66,.6],[74,1.3,.18],[76,1.5,.18],[77,1.7,.34],[76,2.06,1.2]];for(let[t,n,s]of e)this.brass(t,n,s,.13),this.brass(t-5,n+.01,s,.05);for(let t=0;t<8;t++)this.noise(220,1,.22,.1,"lowpass",2.06+t*.07)}fanfare(e){let t=e?[[69,0],[73,.16],[76,.32],[81,.5],[76,.9],[81,1.1]]:[[69,0],[68,.3],[65,.6],[64,1]];t.forEach(([n,s],r)=>{let a=r===t.length-1?1.4:.26;this.brass(n,s,a,.12),this.brass(n-4,s,a,.06)})}seq(){let e=this.c,t=60/116,n=t*2;for((!this.nt||this.nt<e.currentTime-1)&&(this.nt=e.currentTime+.1,this.b=0);this.nt<e.currentTime+.35;)this.bar(this.b++%16,this.nt-e.currentTime,t),this.nt+=n}bar(e,t,n){let s=[45,45,43,43,41,41,40,40,45,50,43,48,41,47,40,40][e],r=[1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0][e],a=this.music,o=s+(r?15:16);this.tone("triangle",Us(s),Us(s),.34,n*.7,t,a,.01,700),this.tone("triangle",Us(s+7-12*(s>45)),Us(s+7-12*(s>45)),.28,n*.7,t+n,a,.01,700);for(let c of[.5,1.5])for(let h of[s+12,o,s+19])this.tone("square",Us(h),Us(h),.035,.1,t+n*c,a,.005,900);let l=[[[0,76,1],[1,76,.5],[1.5,77,.5]],[[0,76,.75],[.75,74,.25],[1,72,1]],[[0,74,1],[1,74,.5],[1.5,76,.5]],[[0,74,.75],[.75,72,.25],[1,71,1]],[[0,72,1],[1,72,.5],[1.5,74,.5]],[[0,72,.5],[.5,71,.5],[1,69,1]],[[0,71,.33],[.33,72,.33],[.66,71,.34],[1,68,1]],[[0,64,1.8]],[[0,69,.5],[.5,72,.5],[1,76,1]],[[0,77,.5],[.5,76,.5],[1,74,1]],[[0,67,.5],[.5,71,.5],[1,74,1]],[[0,76,.5],[.5,74,.5],[1,72,1]],[[0,69,.33],[.33,72,.33],[.66,77,.34],[1,76,1]],[[0,74,.5],[.5,72,.5],[1,71,1]],[[0,76,.25],[.25,77,.25],[.5,76,.5],[1,74,.25],[1.25,76,.25],[1.5,74,.5]],[[0,72,.33],[.33,71,.33],[.66,69,.34],[1,68,.9]]][e];for(let[c,h,u]of l)this.brass(h,t+c*n,u*n*.9,.075,a),e>7&&this.brass(h-(h%12===8?4:3),t+c*n,u*n*.9,.035,a);for(let c of[0,.5,.75,1,1.5])this.nz(t+c*n,c%1?.05:.1)}nz(e,t){let n=this.c,s=n.currentTime+e,r=n.createBufferSource(),a=n.createBiquadFilter(),o=n.createGain();r.buffer=this.nb,a.type="highpass",a.frequency.value=2600,this.env(o,s,.003,.06,t),r.connect(a).connect(o).connect(this.music),r.start(s,Math.random()*3,.1)}};var Fs=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Rb=i=>"#"+i.toString(16).padStart(6,"0"),Ve=(i,e=document)=>e.querySelector(i),Id=(i,e,t)=>Math.max(e,Math.min(t,i)),Pb={astifino:["#241c1a","#0d0908"],jaramago:["#a4552a","#4a2011"],nubarron:["#a3a2a9","#34323a"],requeson:["#e0c79b","#9a7a50"]},Ib=[["fza","Fuerza","Aguantas m\xE1s puyas y m\xE1s tarde"],["vel","Velocidad","Llegas antes al embroque"],["giro","Giro","Te revuelves y corriges mejor"],["sen","Sentido","La tela te enga\xF1a menos"]],Rr=i=>2+i,Gm={calma:0,normal:null,vendaval:.85},Vm={calma:"En calma",normal:"El de la plaza",vendaval:"Vendaval"},Ld={suave:"Suave",normal:"Normal",dura:"Dura"},Lb=[["tem","Temple","M\xE1s margen al dar el pase y m\xE1s tir\xF3n de la tela"],["pie","Pies","Quitas el cuerpo m\xE1s r\xE1pido"],["val","Arte","Cada pase vale m\xE1s"],["esp","Espada","Aciertas aunque no baje del todo la cabeza"]],Db=i=>{let[e,t]=Pb[i];return`<svg viewBox="0 0 120 92" aria-hidden="true"><path d="M44 34C26 37 10 29 7 8c10 11 22 15 40 14zM76 34c18 3 34-5 37-26-10 11-22 15-40 14z" fill="#f1e2bf"/><path d="M7 8c3 5 6 8 10 11-1 4-2 5-4 5C9 20 7 14 7 8zM113 8c-3 5-6 8-10 11 1 4 2 5 4 5 4-4 6-10 6-16z" fill="#1d1512"/><path d="M42 36c-11-3-20 0-24 8 9 4 19 3 26-1zM78 36c11-3 20 0 24 8-9 4-19 3-26-1z" fill="${t}"/><path d="M42 24c8-7 28-7 36 0 6 9 3 22-1 32-2 8-2 14-5 21-4 8-20 8-24 0-3-7-3-13-5-21-4-10-7-23-1-32z" fill="${e}"/><path d="M60 19c9 0 14 2 18 5 6 9 3 22-1 32-2 8-2 14-5 21-2 4-7 6-12 6z" fill="${t}" opacity=".55"/><path d="M48 24c7-7 17-7 24 0-3 8-8 11-12 15-4-4-9-7-12-15z" fill="${t}"/><circle cx="46.500" cy="44" r="2.800" fill="#0a0605"/><circle cx="73.500" cy="44" r="2.800" fill="#0a0605"/><circle cx="47.300" cy="43" r=".9" fill="#fff"/><circle cx="74.300" cy="43" r=".9" fill="#fff"/><path d="M48 70c3-5 21-5 24 0 1 6-2 12-12 12s-13-6-12-12z" fill="#3a2723"/><circle cx="54" cy="73" r="2.200" fill="#0a0605"/><circle cx="66" cy="73" r="2.200" fill="#0a0605"/></svg>`},Nb='<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M3 15c-2-6 4-9 8-6 2-5 16-5 18 0 4-3 10 0 8 6-2 5-7 5-9 2-3 3-13 3-16 0-2 3-7 3-9-2z"/></svg>',Ub=[["Andar y girar","W A S D o flechas"],["Fijarte y coger fuerza","Mant\xE9n Espacio"],["Embestir","Suelta Espacio"],["Corregir la embestida","A y D"],["Derrote a izquierda y derecha","Q y E, o clic izquierdo y derecho"],["Frenar en seco y revolverte","May\xFAs"],["Cambiar de c\xE1mara","C"],["Pantalla completa","F"],["Pausa","Esc o P"]],Fb=[["Andar y girar","Palanca izquierda"],["Fijarte y coger fuerza","Mant\xE9n \xABEmbestir\xBB"],["Embestir","Suelta \xABEmbestir\xBB"],["Corregir la embestida","Palanca a los lados"],["Derrotar","Los dos botones de derrote"],["Frenar en seco y revolverte","\xABFrenar\xBB y palanca"]],Ob=[["Andar","W A S D o flechas"],["Correr","May\xFAs"],["Llevar la tela a un lado","Rat\xF3n, o Q y E"],["Citar, y dar el pase","Espacio o clic izquierdo"],["Elegir suerte","1, 2, 3 y 4 (la 4 remata)"],["Adornarte","V o clic derecho"],["Coger la espada","R"],["Banderillas: citar y clavar","Espacio"],["Espada: amagar y entrar","V y Espacio"],["Refugiarte","Corre hacia un burladero"]],zb=[["Andar","Palanca izquierda"],["Llevar la tela a un lado","Botones de tela"],["Citar, y dar el pase","\xABCitar\xBB"],["Elegir suerte","\xABSuerte\xBB o toca su nombre"],["Adornarte o amagar","\xABAdorno\xBB"],["Coger la espada","\xABEspada\xBB"]],kb=[["Moverse","W A S D","Flechas"],["Embestir / citar y pase","Espacio","Intro o clic"],["Derrotes / tela","Q y E","Coma y punto, o rat\xF3n"],["Frenar / correr","May\xFAs izquierda","May\xFAs derecha"],["Adorno","","Tecla guion o clic derecho"],["Suertes","","7, 8, 9 y 0"],["Espada","","Retroceso"]],Bb=[["Pasea","Mu\xE9vete por el ruedo con W A S D. La c\xE1mara mira siempre al toro.","Mu\xE9vete con la palanca. La c\xE1mara mira siempre al toro.",i=>i.walk>9],["Cita","Ponte a unos siete metros y pulsa Espacio para llamar al toro.","Ponte a unos siete metros y pulsa \xABCitar\xBB.",i=>i.recent.includes("cita")],["Da un pase","Deja la tela a un lado. Cuando venga, pulsa Espacio justo al llenarse la barra de temple.","Deja la tela a un lado. Cuando venga, pulsa \xABCitar\xBB justo al llenarse la barra de temple.",i=>i.recent.includes("pase+")],["Cambia de mano","Pasa la tela al otro lado con Q o E, o con el rat\xF3n, y da otro pase.","Pasa la tela al otro lado con su bot\xF3n y da otro pase.",i=>i.recent.includes("lado")],["Remata","Pulsa 4 para el pase de pecho y dalo. Vale m\xE1s despu\xE9s de varios seguidos.","Toca \xABSuerte\xBB hasta el pase de pecho y dalo.",i=>i.recent.includes("remate")],["Ad\xF3rnate","Con el toro lejos, pulsa V y aguanta de espaldas.","Con el toro lejos, pulsa \xABAdorno\xBB y aguanta de espaldas.",i=>i.recent.includes("adorno")],["Entra a matar","Pulsa R. Espera a que el toro baje la cabeza y la barra se llene. Entonces, Espacio.","Pulsa \xABEspada\xBB. Espera a que baje la cabeza y la barra se llene. Entonces, \xABEntrar\xBB.",i=>i.recent.includes("estocada")]],Gb="Mando: stick para moverte, A para embestir, LB y RB para derrotar, B para frenar, Y para la c\xE1mara.",Vb=[["Pasea","Mu\xE9vete por el ruedo con W A S D.","Mu\xE9vete con la palanca izquierda.",i=>i.walk>14],["Embiste","Mant\xE9n Espacio para fijarte en el maletilla y su\xE9ltalo cuando la barra est\xE9 llena.","Mant\xE9n \xABEmbestir\xBB y suelta cuando la barra est\xE9 llena.",i=>i.recent.includes("embiste")],["Nota el enga\xF1o","La tela tira de ti. Embiste otra vez y deja que te lleve: eso es un pase.","La tela tira de ti. Embiste y deja que te lleve: eso es un pase.",i=>i.recent.includes("pase")],["Busca al hombre","El cuerpo queda al otro lado de la tela. En el \xFAltimo momento gira hacia \xE9l y derrota a ese lado con Q o E.","El cuerpo queda al otro lado de la tela. En el \xFAltimo momento gira hacia \xE9l y pulsa el derrote de ese lado.",i=>i.recent.includes("voltereta")],["Revu\xE9lvete","En plena embestida, frena con May\xFAs y gira con A o D.","En plena embestida, pulsa \xABFrenar\xBB y gira.",i=>i.recent.includes("freno")],["L\xEDbrate de la espada","Espera a que se lance de verdad. Entonces, y no antes, derrota con Q, E o Espacio.","Espera a que se lance de verdad. Entonces, y no antes, pulsa un derrote.",i=>i.recent.includes("pinchazo")]],Hc=class{constructor(e){this.a=e,this.m=Ve("#menu"),this.h=Ve("#hud"),this.seen={},this.bars={};for(let t of["fz","al","br","se","pub","faena","pow"])this.bars[t]=Ve("#b-"+t);this.m.addEventListener("click",t=>{let n=t.target.closest("[data-go]");if(!n||n.disabled)return;e.au.start(),e.au.click();let[s,r]=n.dataset.go.split(":");this[s](r)}),this.m.addEventListener("input",t=>{let n=t.target,s=e.save.set;if(n.id==="nom"){e.save.t.nom=n.value.slice(0,16),e.persist();return}if(n.id==="cod"){n.value=Nc(n.value);return}n.id==="vol"&&(s.vol=+n.value),n.id==="mus"&&(s.mus=+n.value),e.au.set(s.vol,s.mus),e.persist()}),this.m.addEventListener("keydown",t=>{t.key==="Enter"&&t.target.id==="cod"&&this.unirse()}),Ve("#suertes").addEventListener("pointerdown",t=>{let n=t.target.closest("button");n&&(t.preventDefault(),e.tp.sue=+n.dataset.i)}),Ve("#bt-pausa").onclick=()=>e.pause(!0),Ve("#bt-cam").onclick=t=>{t.currentTarget.blur(),e.setCam()},this.touch(),e.touch&&document.body.classList.add("tactil")}touch(){let e=this.a.tp,t=Ve("#stick"),n=Ve("#knob"),s=null,r,a,o=h=>{let d=(h.clientX-r)/52,f=(h.clientY-a)/52,p=Math.hypot(d,f);p>1&&(d/=p,f/=p),n.style.transform=`translate(${d*40}px,${f*40}px)`,e.x=Math.abs(d)<.16?0:d,e.y=Math.abs(f)<.2?0:-f};t.addEventListener("pointerdown",h=>{s=h.pointerId,t.setPointerCapture(s);let u=t.getBoundingClientRect();r=u.left+u.width/2,a=u.top+u.height/2,o(h),h.preventDefault()}),t.addEventListener("pointermove",h=>{h.pointerId===s&&o(h)});let l=h=>{h.pointerId===s&&(s=null,e.x=e.y=0,n.style.transform="")};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l);let c=(h,u,d)=>{let f=Ve(h);f.addEventListener("pointerdown",v=>{f.setPointerCapture(v.pointerId),f.classList.add("on"),u(),v.preventDefault()});let p=()=>{f.classList.remove("on"),d&&d()};f.addEventListener("pointerup",p),f.addEventListener("pointercancel",p)};c("#t-emb",()=>{e.hold=!0,e.P=!0},()=>{e.hold=!1}),c("#t-l",()=>{e.L=!0}),c("#t-r",()=>{e.R=!0}),c("#t-fr",()=>{e.brake=!0,e.alt=!0},()=>{e.brake=!1}),c("#t-su",()=>{e.sue=((this.a.sim.foe.sue||0)+1)%4}),c("#t-es",()=>{e.sw=!0})}show(e,t=""){this.m.className="abierto "+t,this.m.innerHTML=e,this.m.scrollTop=0;let n=Ve("[data-foco]",this.m);n&&!this.a.touch&&n.focus({preventScroll:!0}),document.body.classList.remove("jugando")}play(e){if(this.m.className="",this.m.innerHTML="",document.body.classList.add("jugando"),!e){let t=this.a,n=t.sim,s=n.f,r=t.role==="torero";if(this.call("",""),this.seen={},this.st=0,this.v=this.av=this.sk=this.su=null,this.bars.pow.q=-1,this.lesson=n.practice,this.L=r?Bb:Vb,this.les=0,this.walk=0,this.wait=0,Ve("#lidia").hidden=n.practice,Ve("#rival").hidden=n.practice,Ve("#leccion").hidden=!n.practice,Ve("#suertes").hidden=!n.ht,Ve("#pista").classList.remove("on"),Ve("#mira").classList.remove("on"),Ve("#tem").className="",Ve("#t-nom").textContent=s.alias,Ve("#b-nom").textContent=n.o.bull.name,Ve("#b-nom").hidden=!r&&!t.two,t.touch){let a=r?["Tela izq.","Citar","Tela der.","Adorno"]:["Derrote izq.","Embestir","Derrote der.","Frenar"];["#t-l","#t-emb","#t-r","#t-fr"].forEach((o,l)=>{Ve(o).textContent=a[l]}),Ve("#t-su").hidden=Ve("#t-es").hidden=!r}n.practice?this.lessonShow():this.tercio(1)}}menu(){let e=this.a.save,t=e.rol==="torero",n=t?e.t:e,s=Math.min(5,n.tarde),r=t?n.on:e.bull,a=t?vi[s].name:$t[s].alias;this.show(`<div class="cartel"><h1>Astifino</h1><div class="bando" role="group" aria-label="Elige bando"><button aria-pressed="${!t}" class="${t?"":"sel"}" data-go="rol:toro">Soy el toro</button><button aria-pressed="${t}" class="${t?"sel":""}" data-go="rol:torero">Soy el torero</button></div><nav>
    <button class="g" data-go="temporada" data-foco>Temporada<small>${r?n.tarde>5?"Terminada. Puedes volver a jugarla":"Tarde "+(s+1)+" de 6, contra "+a:t?"Seis tardes, seis toros":"Seis tardes, seis toreros"}</small></button>
    <button data-go="tarde">Una tarde suelta<small>${t?"Elige toro, plaza y viento":"Elige toro, torero y viento"}</small></button><button class="dosj" data-go="amigo">Con un amigo<small>Uno de toro y otro de torero</small></button><button data-go="ensayo">Ensayo<small>${t?"Aprende a torear en siete pasos":"Aprende a embestir en seis pasos"}</small></button><button data-go="ajustes">Ajustes y controles</button></nav></div>`,"portada")}rol(e){this.a.setRol(e)}toroCards(e,t,n=tn){return`<div class="toros${n.length>4?" seis":""}">${n.map((s,r)=>`<button class="toro${r===e?" sel":""}" aria-pressed="${r===e}" data-go="${t}:${r}">${Db(s.coat||s.id)}<b>${s.name}</b><span>${s.pelo}, ${s.kg} kg</span><p>${s.txt}</p><dl>${[["Velocidad",(s.vel-.85)/.32],["Giro",(s.giro-.78)/.4],["Fuerza",(s.fza-.6)/.8],["Sentido",s.sen/38]].map(([a,o])=>`<dt>${a}</dt><dd><i style="width:${Id(o,.1,1)*100}%"></i></dd>`).join("")}</dl></button>`).join("")}</div>`}head(e,t=""){return`<header><button class="atras" data-go="menu" aria-label="Volver al men\xFA">Volver</button><h2>${e}</h2>${t?`<p>${t}</p>`:""}</header>`}temporada(){if(this.a.save.rol==="torero")return this.tempT();let e=this.a.save;if(!e.bull)return this.pick=this.pick||0,this.show(this.head("Elige tu toro","Te acompa\xF1a toda la temporada.")+this.toroCards(this.pick,"elige")+`<footer><button class="g" data-go="empieza" data-foco>Empezar con ${tn[this.pick].name}</button></footer>`,"hoja");let t=tn.find(s=>s.id===e.bull),n=e.tarde>5;this.show(this.head(`Temporada de ${t.name}`,n?"Has pasado por las seis plazas. Te espera la dehesa, pero puedes repetir la tarde que quieras.":"Sal entero de la plaza para pasar a la siguiente. Con las bellotas que ganes mejoras al toro.")+`<div class="dos"><ol class="tardes">${$t.map((s,r)=>`<li class="${r===e.tarde?"hoy":r<e.tarde?"ya":"luego"}"><button data-go="torea:${r}" ${r>e.tarde?"disabled":""} ${r===Math.min(5,e.tarde)?"data-foco":""}><b>${s.plaza}</b><span>${s.name}, \xAB${s.alias}\xBB</span><p>${s.txt}</p><em>${r<e.tarde?{indulto:"Indultado",enfermeria:"Puerta grande",corral:"Vivo a corrales"}[e.best[r]]||"Hecha":r===e.tarde?"Salir al ruedo":"Por llegar"}</em></button></li>`).join("")}</ol>
      <section class="dehesa"><h3>La dehesa</h3><p class="bell"><b>${e.bell}</b> bellotas</p>${Ib.map(([s,r,a])=>{let o=e.up[s],l=o>=5;return`<div class="mej"><span><b>${r}</b>${a}</span><i class="pts">${"<u></u>".repeat(o)}${"<s></s>".repeat(5-o)}</i><button data-go="mejora:${s}" ${l||e.bell<Rr(o)?"disabled":""}>${l?"Al m\xE1ximo":"Mejorar, "+Rr(o)}</button></div>`}).join("")}<button class="lig" data-go="borra">${this.sure?"Pulsa otra vez para empezar de cero":"Empezar otra temporada"}</button></section></div>`,"hoja"),this.sure=!1}trajes(e,t){return`<div class="trajes" role="group" aria-label="Color del traje">${Ps.map(([n,s],r)=>`<button aria-pressed="${r===e}" class="${r===e?"sel":""}" data-go="${t}:${r}"><i style="background:${Rb(s)}"></i>${n}</button>`).join("")}</div>`}quien(e){let t=this.a.save.t;return`<div class="quien"><label for="nom">Nombre en los carteles<input id="nom" type="text" maxlength="16" autocomplete="off" spellcheck="false" placeholder="El Ni\xF1o de\u2026" value="${Fs(t.nom)}"></label><div><p class="lb">Traje de luces</p>${this.trajes(t.suit,e)}</div></div>`}tempT(){let e=this.a.save,t=e.t;if(!t.on)return this.show(this.head("Tu torero","Ponle nombre y v\xEDstelo. Te acompa\xF1a toda la temporada.")+this.quien("st")+'<footer><button class="g" data-go="empiezaT" data-foco>Empezar la temporada</button></footer>',"hoja");let n=t.tarde>5,s=["Sin premio","Vuelta al ruedo","Una oreja","Dos orejas","Dos orejas y rabo","Toro indultado"];this.show(this.head(`Temporada de ${Fs(t.nom||"tu torero")}`,n?"Has toreado en las seis plazas. Puedes repetir la tarde que quieras para subir el premio.":"Termina la faena con la espada para pasar a la siguiente plaza. Con los duros que cobres, entrenas.")+`<div class="dos"><ol class="tardes">${vi.map((r,a)=>`<li class="${a===t.tarde?"hoy":a<t.tarde?"ya":"luego"}"><button data-go="toreaT:${a}" ${a>t.tarde?"disabled":""} ${a===Math.min(5,t.tarde)?"data-foco":""}><b>${r.name}</b><span>${r.pelo}, ${r.kg} kg. ${$t[a].plaza}</span><p>${r.txt}</p><em>${a<t.tarde?s[t.best[a]||0]:a===t.tarde?"Salir al ruedo":"Por llegar"}</em></button></li>`).join("")}</ol>
      <section class="dehesa"><h3>El entrenamiento</h3><p class="bell"><b>${t.dur}</b> duros</p>${Lb.map(([r,a,o])=>{let l=t.up[r],c=l>=5;return`<div class="mej"><span><b>${a}</b>${o}</span><i class="pts">${"<u></u>".repeat(l)}${"<s></s>".repeat(5-l)}</i><button data-go="mejoraT:${r}" ${c||t.dur<Rr(l)?"disabled":""}>${c?"Al m\xE1ximo":"Mejorar, "+Rr(l)}</button></div>`}).join("")}<button class="lig" data-go="borraT">${this.sure?"Pulsa otra vez para empezar de cero":"Empezar otra temporada"}</button></section></div>`,"hoja"),this.sure=!1}st(e){this.a.save.t.suit=+e,this.a.persist(),this.re((this.a.save.t.on,"tempT"))}empiezaT(){let e=this.a.save.t;Object.assign(e,{on:!0,tarde:0,dur:0,best:{},up:{tem:0,pie:0,val:0,esp:0}}),this.a.persist(),this.tempT()}mejoraT(e){let t=this.a.save.t,n=Rr(t.up[e]);t.dur>=n&&t.up[e]<5&&(t.dur-=n,t.up[e]++,this.a.persist()),this.re("tempT")}borraT(){if(!this.sure){this.sure=!0,this.re("tempT"),this.sure=!0;return}this.sure=!1,this.a.save.t.on=!1,this.a.save.t.tarde=0,this.a.persist(),this.tempT()}toreaT(e){let t=this.a.save;this.a.startMatch({mode:"career",role:"torero",n:+e,foe:this.a.torero(),bull:vi[e],up:t.t.up})}tardeT(){let e=this.a.save.tq,t=this.a.save.set.diff,n=this.a.save.quick.wind;this.show(this.head("Una tarde suelta")+this.quien("su")+`<h3>El toro</h3>${this.toroCards(e.bull,"tb",vi)}<h3>La plaza</h3>${this.plazas(e.n,"tn")}<div class="ops">${this.seg("Viento",Vm,n,"qw")}${this.seg("Dificultad",Ld,t,"qd")}</div><footer><button class="g" data-go="saleT" data-foco>Salir al ruedo</button></footer>`,"hoja")}plazas(e,t){return`<div class="toreros">${$t.map((n,s)=>`<button class="sinf ${s===e?"sel":""}" aria-pressed="${s===e}" data-go="${t}:${s}"><b>${n.plaza.replace(/^Plaza de /,"")}</b></button>`).join("")}</div>`}su(e){this.a.save.t.suit=+e,this.a.persist(),this.re("tardeT")}tb(e){this.a.save.tq.bull=+e,this.a.persist(),this.a.previewBull(vi[e]),this.re("tardeT")}tn(e){this.a.save.tq.n=+e,this.a.persist(),this.re("tardeT")}saleT(){let e=this.a.save.tq;this.a.startMatch({mode:"quick",role:"torero",n:e.n,foe:this.a.torero(),bull:vi[e.bull],wind:Gm[this.a.save.quick.wind]})}amigo(e){let t=this.a.save,n=t.dos,s=Pm(),r=this.a.touch;this.a.net&&this.a.sala.cierra(),this.show(this.head("Con un amigo","Uno hace de toro y el otro de torero. Elige c\xF3mo jug\xE1is.")+`<div class="dos par"><section class="caja"><h3>Cada uno en su casa</h3>${s?`<p>Crea una sala y m\xE1ndale el enlace, o escribe el c\xF3digo que te haya pasado.</p>
      ${this.seg("T\xFA haces de",{toro:"Toro",torero:"Torero"},n.rol,"dr")}<button class="gr" data-go="creaSala" ${e?"":"data-foco"}>Crear sala</button><hr><label for="cod">C\xF3digo de la sala<span class="jun"><input id="cod" type="text" inputmode="text" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="5" placeholder="ABCDE" value="${Fs(e||"")}"><button class="gr" data-go="unirse" ${e?"data-foco":""}>Entrar</button></span></label><p class="nota" id="sal-e" role="status">${e?"Te han invitado a esta sala. Pulsa \xABEntrar\xBB.":""}</p>`:`<p>Las partidas por internet funcionan en la web del juego:</p><p><a href="${Dc}" target="_blank" rel="noopener">${Dc.replace("https://","")}</a></p><p>Abridla los dos y entrad otra vez en \xABCon un amigo\xBB.</p>`}</section>
      <section class="caja"><h3>En este ordenador</h3>${r?"<p>Hace falta un teclado o dos mandos. En el m\xF3vil, jugad cada uno con el suyo creando una sala.</p>":`<p>Pantalla partida: el toro a la izquierda y el torero a la derecha.</p><table class="teclas"><tr><th></th><th>Toro</th><th>Torero</th></tr>${kb.map(a=>`<tr><td>${a[0]}</td><td>${a[1]}</td><td>${a[2]}</td></tr>`).join("")}</table><p class="nota">Con un mando, lo usa el torero. Con dos, el segundo es para el toro.</p><button class="gr" data-go="localJ">Jugar aqu\xED los dos</button>`}</section></div>
      ${this.quien("sd2")}<h3>El toro</h3>${this.toroCards(n.bull,"db")}<h3>La plaza</h3>${this.plazas(n.n,"dn")}<div class="fin"></div>`,"hoja")}dr(e){this.a.save.dos.rol=e,this.a.persist(),this.re("amigo")}db(e){this.a.save.dos.bull=+e,this.a.persist(),this.a.previewBull(tn[e]),this.re("amigo")}dn(e){this.a.save.dos.n=+e,this.a.persist(),this.re("amigo")}sd2(e){this.a.save.t.suit=+e,this.a.persist(),this.re("amigo")}localJ(){let e=this.a.save.dos;this.a.startMatch({mode:"local",foe:Object.assign(this.a.torero(),{alias:this.a.save.t.nom||"Torero"}),bull:tn[e.bull],n:e.n})}creaSala(){this.show('<div class="cartel"><h2>Abriendo la sala</h2><p class="sub">Un segundo.</p><nav><button data-go="amigo">Cancelar</button></nav></div>',"portada"),this.a.sala.crea(Object.assign({},this.a.save.dos))}sala(e){let t=location.origin+location.pathname+"#sala-"+e.toLowerCase(),n=this.a.save.dos.rol;this.url=/^https?:/.test(t)?t:Dc+"#sala-"+e.toLowerCase(),this.show(`<div class="cartel"><h2>Tu sala</h2><p class="cod" aria-label="C\xF3digo ${e.split("").join(" ")}">${e}</p><p class="sub">M\xE1ndale el enlace a tu amigo. ${n==="toro"?"T\xFA ser\xE1s el toro.":"T\xFA ser\xE1s el torero."} La corrida empieza sola en cuanto entre.</p><input id="url" readonly value="${Fs(this.url)}" aria-label="Enlace de la sala"><nav><button class="g" data-go="copia" data-foco>Copiar enlace</button><button data-go="amigo">Cerrar la sala</button></nav><p class="nota" id="sal-e" role="status">Esperando a tu amigo. Deja esta p\xE1gina abierta y vuelve en cuanto mandes el enlace.</p></div>`,"portada")}copia(){let e=Ve("[data-go=copia]"),t=()=>{e.textContent="Enlace copiado"},n=()=>{let s=Ve("#url");s.focus(),s.select(),e.textContent="C\xF3pialo a mano"};try{navigator.clipboard.writeText(this.url).then(t,n)}catch{n()}}unirse(){let e=Nc(Ve("#cod").value);if(e.length<5){Ve("#sal-e").textContent="El c\xF3digo tiene cinco letras.";return}this.entrando(e)}entrando(e){this.show(`<div class="cartel"><h2>Entrando</h2><p class="cod">${e}</p><p class="sub" id="sal-e">Buscando la sala de tu amigo.</p><nav><button data-go="amigo">Cancelar</button></nav></div>`,"portada");try{history.replaceState(null,"",location.pathname)}catch{}this.a.sala.entra(e)}salaEst(e){let t=Ve("#sal-e");t&&(t.textContent={ok:this.a.caido?"La sala sigue abierta.":"Sala abierta. Esperando a tu amigo. Deja esta p\xE1gina abierta y vuelve en cuanto mandes el enlace.",corte:"Se ha cortado un momento la conexi\xF3n. Vuelvo a abrir la sala con el mismo c\xF3digo.",busca:"Buscando la sala de tu amigo.",espera:"La sala todav\xEDa no aparece. Sigo probando: p\xEDdele a tu amigo que vuelva a la p\xE1gina del juego.",lento:"He encontrado la sala, pero cuesta conectar. Lo intento otra vez."}[e]||"")}salaLista(){let e=Ve("#sal-e");e&&(e.textContent="Conectados. Abriendo toriles.")}salaError(e){this.show(`<div class="cartel"><h2>No ha podido ser</h2><p class="sub">${Fs(e)}</p><nav><button class="g" data-go="amigo" data-foco>Volver a intentarlo</button><button data-go="sal">Men\xFA</button></nav></div>`,"portada")}espera(){let e=Ve("#esp");e&&(e.textContent="Pidiendo la revancha a tu amigo.")}cae(e,t,n){let s=this.a,r=s.mode!=="end";this.cod0=n,s.mode==="play"&&(s.mode="pause"),this.show(`<div class="cartel"><h2>${e?"Tu amigo se ha ido":t?"Tu amigo se ha ca\xEDdo":"Se ha cortado la conexi\xF3n"}</h2>${t?`<p class="cod">${t}</p>`:""}<p class="sub">${t?r?"Si vuelve con el mismo enlace o c\xF3digo, segu\xEDs donde estabais.":"Si vuelve a entrar con el mismo c\xF3digo, jug\xE1is otra.":n?"Tu amigo puede tener la sala abierta todav\xEDa. Prueba a entrar otra vez.":r?"Puedes terminar la corrida contra la m\xE1quina.":"Pod\xE9is abrir otra sala cuando quer\xE1is."}</p>${t?'<p class="nota" id="sal-e" role="status"></p>':""}<nav>${n?'<button class="g" data-go="reentra" data-foco>Volver a entrar</button>':""}${r?`<button ${n?"":'class="g" data-foco'} data-go="solo">Seguir yo solo</button>`:""}<button ${r||n?"":'class="g" data-foco'} data-go="nuevaSala">Abrir otra sala</button><button data-go="sal">Men\xFA</button></nav></div>`,"portada")}solo(){this.a.solo()}reentra(){let e=this.cod0;this.a.toMenu(),this.entrando(e)}nuevaSala(){this.a.toMenu(),this.amigo()}revancha(){this.a.otra(!1)}cambio(){this.a.otra(!0)}otraLocal(){let e=Object.assign({},this.a.o);delete e.seed,this.a.startMatch(e)}elige(e){this.pick=+e,this.a.previewBull(tn[e]);let t=this.m.scrollTop;this.temporada(),this.m.scrollTop=t}empieza(){let e=this.a.save;e.bull=tn[this.pick].id,e.tarde=0,e.up={fza:0,vel:0,giro:0,sen:0},e.bell=0,e.best={},e.done=!1,this.a.persist(),this.temporada()}mejora(e){let t=this.a.save,n=Rr(t.up[e]);t.bell>=n&&t.up[e]<5&&(t.bell-=n,t.up[e]++,this.a.persist());let s=this.m.scrollTop;this.temporada(),this.m.scrollTop=s}borra(){if(!this.sure){this.sure=!0;let e=this.m.scrollTop;this.temporada(),this.sure=!0,this.m.scrollTop=e;return}this.sure=!1,this.a.save.bull=null,this.a.save.tarde=0,this.a.persist(),this.temporada()}torea(e){let t=this.a.save;this.a.startMatch({mode:"career",n:+e,foe:$t[e],bull:tn.find(n=>n.id===t.bull),up:t.up})}tarde(){if(this.a.save.rol==="torero")return this.tardeT();let e=this.a.save.quick,t=this.a.save.set.diff;this.show(this.head("Una tarde suelta")+`<h3>Tu toro</h3>${this.toroCards(e.bull,"qb")}<h3>El torero</h3><div class="toreros">${$t.map((n,s)=>`<button class="${s===e.foe?"sel":""}" aria-pressed="${s===e.foe}" data-go="qf:${s}"><i style="background:#${n.suit.toString(16).padStart(6,"0")}"></i><b>${n.alias}</b><span>${n.plaza}</span></button>`).join("")}</div><div class="ops">${this.seg("Viento",Vm,e.wind,"qw")}${this.seg("Dificultad",Ld,t,"qd")}</div><footer><button class="g" data-go="sale" data-foco>Salir al ruedo</button></footer>`,"hoja")}seg(e,t,n,s){return`<fieldset><legend>${e}</legend><div class="seg">${Object.entries(t).map(([r,a])=>`<button aria-pressed="${r===n}" class="${r===n?"sel":""}" data-go="${s}:${r}">${a}</button>`).join("")}</div></fieldset>`}re(e){let t=this.m.scrollTop;this[e](),this.m.scrollTop=t}qb(e){this.a.save.quick.bull=+e,this.a.previewBull(tn[e]),this.a.persist(),this.re("tarde")}qf(e){this.a.save.quick.foe=+e,this.a.persist(),this.re("tarde")}qw(e){this.a.save.quick.wind=e,this.a.persist(),this.re("tarde")}qd(e){this.a.save.set.diff=e,this.a.persist(),this.re("tarde")}sale(){let e=this.a.save.quick;this.a.startMatch({mode:"quick",foe:$t[e.foe],bull:tn[e.bull],wind:Gm[e.wind]})}ensayo(){if(this.a.save.rol==="torero")return this.a.startMatch({mode:"practice",role:"torero",foe:Object.assign(this.a.torero(),{id:"maletilla"}),bull:vi[0],wind:0});this.a.startMatch({mode:"practice",foe:hm,bull:tn.find(e=>e.id===this.a.save.bull)||tn[0],wind:0})}ajustes(){let e=this.a.save.set,t=this.a.mode==="pause";this.show((t?'<header><button class="atras" data-go="pause">Volver</button><h2>Ajustes y controles</h2></header>':this.head("Ajustes y controles"))+`<div class="dos"><section><h3>${this.a.role==="torero"||!this.a.sim&&this.a.save.rol==="torero"?"Controles del torero":"Controles del toro"}</h3><dl class="ctrl">${(this.a.role==="torero"||!this.a.sim&&this.a.save.rol==="torero"?this.a.touch?zb:Ob:this.a.touch?Fb:Ub).map(([n,s])=>`<dt>${n}</dt><dd>${s}</dd>`).join("")}</dl><p class="nota">${this.a.role==="torero"||!this.a.sim&&this.a.save.rol==="torero"?"Mando: stick izquierdo para andar, derecho para la tela, A para citar y dar el pase, X para adornarte, Y para la espada, B para correr y la cruceta para las suertes.":Gb}</p>${this.a.role==="torero"||!this.a.sim&&this.a.save.rol==="torero"?`<h3>C\xF3mo se gana</h3><dl class="ctrl">${[["Orejas","Faena alta y una buena estocada"],["Temple","Da el pase cuando la barra se llene"],["Te mira","El toro va a por ti: abre la tela o qu\xEDtate"],["Seguidos","Cada pase ligado vale m\xE1s. Remata con la 4"],["Pierdes","Con tres volteretas o tres avisos"]].map(([n,s])=>`<dt>${n}</dt><dd>${s}</dd>`).join("")}</dl></section>`:`<h3>C\xF3mo salir vivo</h3><dl class="ctrl">${[["Puerta grande","Tres volteretas al torero"],["Indulto","Bravura al m\xE1ximo y la plaza entregada"],["A los corrales","Tres espadas esquivadas, tres avisos"],["Bravura","Sube al embestir de lejos y empujar al caballo. Baja si te quedas parado"],["Sentido","Sube con cada pase. La tela tira menos de ti y ves el embroque m\xE1s lento"]].map(([n,s])=>`<dt>${n}</dt><dd>${s}</dd>`).join("")}</dl></section>`}<section><label>Volumen<input id="vol" type="range" min="0" max="1" step=".05" value="${e.vol}"></label><label>M\xFAsica<input id="mus" type="range" min="0" max="1" step=".05" value="${e.mus}"></label>${this.seg("Dificultad",Ld,e.diff,"sd")}${this.seg("Calidad gr\xE1fica",{alta:"Alta",media:"Media",baja:"Baja"},e.q,"sq")}${this.seg("C\xE1mara",{0:"Detr\xE1s",1:"Sus ojos",2:"Tendido"},String(e.cam),"sc")}${this.seg("Ayudas en pantalla",{si:"S\xED",no:"No"},e.hints?"si":"no","sh")}<button class="pc" data-go="full">Pantalla completa</button></section></div>`,"hoja")}full(){try{let e=document,t=e.fullscreenElement?e.exitFullscreen():e.documentElement.requestFullscreen();t&&t.catch&&t.catch(()=>{})}catch{}}sd(e){this.a.save.set.diff=e,this.a.persist(),this.re("ajustes")}sq(e){this.a.save.set.q=e,this.a.persist(),this.a.size(),this.re("ajustes")}sc(e){this.a.save.set.cam=+e,this.a.persist(),this.re("ajustes")}sh(e){this.a.save.set.hints=e==="si",this.a.persist(),this.re("ajustes")}pause(e){e===!0&&(this.lej=!0);let t=this.a.two==="red";this.show(`<div class="cartel"><h2>Pausa</h2>${t?`<p class="sub">${e===!0?"Tu amigo ha parado la corrida.":"La corrida est\xE1 parada para los dos."}</p>`:""}<nav><button class="g" data-go="sigue" data-foco>Seguir</button>${t?"":'<button data-go="repite">Empezar esta tarde de nuevo</button>'}<button data-go="ajustes">Ajustes y controles</button><button data-go="sal">Salir al men\xFA</button></nav></div>`,"portada")}sigue(){this.a.pause(!1)}repite(){let e=Object.assign({},this.a.o);delete e.seed,this.a.startMatch(e)}sal(){this.a.toMenu()}end(e){if(this.a.two)return this.endDos(e);if(this.a.role==="torero")return this.endT(e);let t=this.a,n=t.sim,s=n.stats,r=t.o,a=n.f,o=r.bull,l=e!=="espada",c=t.save,h={indulto:5,enfermeria:4,corral:3,espada:1}[e]+(s.derribo?1:0)+(s.banCog>1?1:0),u="";if(r.mode==="career"){c.bell+=h;let p={indulto:3,enfermeria:2,corral:1};l&&((!c.best[r.n]||p[e]>p[c.best[r.n]])&&(c.best[r.n]=e),r.n===c.tarde&&c.tarde++,c.tarde>5&&(c.done=!0)),t.persist(),u=l&&r.n===5?"Era la \xFAltima. Te llevan de semental a la dehesa y no vuelves a ver un capote.":""}let d={indulto:[`${o.name}, indultado`,`${a.plaza} se llen\xF3 de pa\xF1uelos blancos hasta que asom\xF3 el naranja. ${o.name} embisti\xF3 hasta el final y vuelve a casa andando.`],enfermeria:[`${o.name} sale por la puerta grande`,`${a.alias} acab\xF3 en la enfermer\xEDa ${s.cogidas>2?"despu\xE9s de "+s.cogidas+" volteretas":"tras la \xFAltima voltereta"}. Est\xE1 bien, dice que se lo debe todo a la faja. Del toro no se puede decir que no avisara.`],corral:["Suenan los tres avisos",`${a.alias} entr\xF3 a matar ${n.killN+(n.hurt?1:0)} veces y no hubo manera. ${o.name} volvi\xF3 a los corrales por su propio pie.`],espada:[`${o.name} se despierta bajo la encina`,`Otra vez el mismo sue\xF1o: ${a.alias}, la plaza y la espada. Queda hierba fresca y la tarde puede repetirse.`]}[e],f=[["Pases que te dio",s.pases],["Pases seguidos, como mucho",s.bestLink],["Volteretas al torero",s.cogidas],["Banderilleros cazados",s.banCog],["Espadas esquivadas",n.killN],["Bravura final",Math.round(n.bull.br)+" de 100"],["Metros embistiendo",Math.round(s.metros)]];this.show(`<article class="cronica"><p class="cab">La Voz del Callej\xF3n<span>${a.plaza}</span></p><h2>${d[0]}</h2><p class="ent">${d[1]}</p>${s.derribo?"<p>En varas tumb\xF3 al picador. El caballo sali\xF3 ileso y bastante tranquilo.</p>":""}${u?`<p>${u}</p>`:""}<table>${f.map(([p,v])=>`<tr><td>${p}</td><td>${v}</td></tr>`).join("")}</table>${r.mode==="career"?`<p class="bell"><b>+${h}</b> bellotas para mejorar al toro</p>`:""}<nav>${r.mode==="career"?`<button class="g" data-go="aTemp" data-foco>${l?"Seguir la temporada":"Volver a la dehesa"}</button>`:'<button class="g" data-go="repite" data-foco>Otra vez</button>'}${r.mode==="career"&&!l?'<button data-go="repite">Repetir la tarde</button>':""}<button data-go="sal">Men\xFA</button></nav></article>`,"diario")}cron(e,t,n,s,r,a){this.show(`<article class="cronica"><p class="cab">La Voz del Callej\xF3n<span>${e}</span></p><h2>${t}</h2><p class="ent">${n}</p>${r}<table>${s.map(([o,l])=>`<tr><td>${o}</td><td>${l}</td></tr>`).join("")}</table><nav>${a}</nav></article>`,"diario")}premio(e,t){if(t==="indulto")return 5;if(t!=="espada")return-1;let n=e.trofeo||{fa:0,q:.5},s=n.fa+n.q*22-e.avisos*9-e.stats.cogidas*6;return s>=108?4:s>=92?3:s>=70?2:s>=48?1:0}endT(e){let t=this.a,n=t.sim,s=n.stats,r=t.o,a=t.save.t,o=Fs(a.nom||"El torero"),l=r.bull.name,c=this.premio(n,e),h=["Silencio en la plaza","Vuelta al ruedo","Una oreja","Dos orejas","Dos orejas y rabo","Indulto"][c],u=$t[r.n!=null?r.n:0].plaza,d=c<0?1:[2,3,4,5,7,7][c];r.mode==="career"&&(a.dur+=d,c>=0&&(a.best[r.n]=Math.max(a.best[r.n]||0,c),r.n===a.tarde&&a.tarde++),t.persist());let f=c<0?{enfermeria:[`${l} pudo con todo`,`${o} se fue a la enfermer\xEDa por su pie y con el traje hecho un cuadro. Los m\xE9dicos le recetan no ponerse delante de ${l} en una temporada.`],corral:[`Tres avisos para ${o}`,`Se acab\xF3 el tiempo y ${l} volvi\xF3 vivo a los corrales. El p\xFAblico lo despidi\xF3 en pie. Al toro, no al torero.`]}[e]:c===5?[`${o} indulta a ${l}`,`Faena de las que se cuentan. ${l} vuelve a la dehesa y ${o} sale a hombros por la puerta grande.`]:[c>2?`${o} sale a hombros`:c>0?`${o}: ${h.toLowerCase()}`:`${o} no acaba de cuajar`,c>2?`La plaza pidi\xF3 el premio con ganas y el presidente no se hizo de rogar: ${h.toLowerCase()}.`:c>0?`Hubo pases buenos y la espada entr\xF3. ${h} y a pensar en la pr\xF3xima.`:`Mat\xF3 a ${l}, pero la faena no lleg\xF3 al tendido. Silencio y a casa.`],p=[["Premio",c<0?"Ninguno":h],["Pases",s.pases],["Pases seguidos, como mucho",s.bestLink],["Pares de banderillas",s.pares+" de 3"],["Volteretas",s.cogidas],["Avisos",n.avisos],["Faena",Math.round((n.trofeo||{fa:n.faena}).fa)+" de 100"]],v=r.mode==="career";this.cron(u,f[0],f[1],p,v&&c>=0&&r.n===5?"<p>Era la \xFAltima plaza. Ya puedes decir que eres figura.</p>":"",(v?`<p class="bell"><b>+${d}</b> duros para entrenar</p>`:"")+`<button class="g" data-go="${v?"aTemp":"repite"}" data-foco>${v?"Seguir la temporada":"Otra vez"}</button>${v&&c<3?'<button data-go="repite">Repetir la tarde</button>':""}<button data-go="sal">Men\xFA</button>`)}endDos(e){let t=this.a,n=t.sim,s=n.stats,r=t.two==="red",a=Fs(n.f.alias),o=n.o.bull.name,l=e==="espada"?"torero":e==="indulto"?"dos":"toro",c=r?l==="dos"?"":l===t.role?"Has ganado. ":"Has perdido. ":"";this.marca=this.marca||{};let h={dos:["Indulto: gan\xE1is los dos",`${o} vuelve a la dehesa y ${a} sale a hombros. Nadie se pone de acuerdo en qui\xE9n lo hizo mejor.`],toro:["Gana el toro",`${c}${e==="corral"?`${a} se qued\xF3 sin tiempo y ${o} volvi\xF3 vivo a los corrales.`:`${o} mand\xF3 a ${a} a la enfermer\xEDa.`}`],torero:["Gana el torero",`${c}${a} cuaj\xF3 la faena y acert\xF3 con la espada.`]}[l];this.cron($t[n.o.n||0].plaza,h[0],h[1],[["Pases",s.pases],["Pases seguidos, como mucho",s.bestLink],["Volteretas",s.cogidas],["Pares de banderillas",s.pares+" de 3"],["Espadas esquivadas",n.killN],["Bravura del toro",Math.round(n.bull.br)+" de 100"],["Faena",Math.round((n.trofeo||{fa:n.faena}).fa)+" de 100"]],r?'<p id="esp" role="status"></p>':"",r?t.net?'<button class="g" data-go="revancha" data-foco>Revancha</button><button data-go="cambio">Cambiar papeles</button><button data-go="sal">Salir de la sala</button>':'<button class="g" data-go="nuevaSala" data-foco>Abrir otra sala</button><button data-go="sal">Men\xFA</button>':'<button class="g" data-go="otraLocal" data-foco>Revancha</button><button data-go="sal">Men\xFA</button>')}aTemp(){this.a.toMenu(),this.temporada()}tercio(e){let t=this.a.sim;Ve("#ter").textContent=["","Tercio de varas","Tercio de banderillas","Faena de muleta"][e],Ve("#faena").hidden=e!==3&&!t.ht;let n=this.a.role==="torero",s=this.a.two==="local";e>1&&this.call(["","","Banderillas","La faena"][e],["","",s?"Tres pares":n?"Tres pares. Los pones t\xFA":"Tres pares. C\xE1zalos antes de que claven",s?"Toro y torero, sin nadie m\xE1s":n?"Solos el toro y t\xFA":"Solo qued\xE1is el torero y t\xFA"][e],2.6),this.a.touch&&n&&(Ve("#t-emb").textContent=e===2?"Clavar":"Citar"),s||this.hint((n?["","Tvaras","Tban","Tfaena"]:["","varas","ban0","faena"])[e])}hint(e){let t=this.a.touch,n=this.a.role==="torero";if(this.a.two==="local"){e==="matar"&&this.say("Torero: entra con Intro, amaga con guion. Toro: derrota cuando se lance.",6);return}n&&(e={viento:"Tviento",matar:"Tmatar",ban:"Tban2",indulto:"Tesp"}[e]||e);let s={Tvaras:t?"Cita y, cuando el toro llegue, pulsa otra vez para dar el pase. La tela, siempre a un lado.":"Cita con Espacio y, cuando el toro llegue, pulsa otra vez para dar el pase. La tela, siempre a un lado.",Tban:t?"Ve hacia el toro, sal por un lado y pulsa \xABClavar\xBB al cruzarte con \xE9l.":"Ve hacia el toro, sal por un lado y pulsa Espacio al cruzarte con \xE9l.",Tfaena:"Liga pases sin dejar que se enfr\xEDe y remata con el de pecho. Si el toro te mira, abre la tela o qu\xEDtate.",Tviento:"Racha de viento: la tela se mueve sola y el toro la sigue peor.",Tmatar:this.a.sim.hb?"Amaga para que levante la cara y entra cuando la baje.":"Entra cuando el toro baje la cabeza y la barra se llene.",Tesp:t?"Cuando tengas la faena alta, pulsa \xABEspada\xBB. Al tercer aviso te quedas sin toro.":"Cuando tengas la faena alta, coge la espada con R. Al tercer aviso te quedas sin toro.",varas:t?"Mant\xE9n \xABEmbestir\xBB para fijarte en el capote y suelta para arrancarte.":"Mant\xE9n Espacio para fijarte en el capote y suelta para arrancarte.",peto:t?"Empuja con la palanca hacia delante. Frena para salirte.":"Mant\xE9n W para empujar y tumbar al picador. May\xFAs para salirte. Ganas bravura, pierdes fuerza.",ban0:t?"Mira por qu\xE9 lado llega y derrota hacia ese lado.":"Mira por qu\xE9 lado llega y derrota hacia ese lado: Q o E.",faena:"El cuerpo est\xE1 al otro lado de la tela. Gira hacia \xE9l al final y derrota.",zafa:"Si te arrimas, el torero gana terreno. F\xEDjate en \xE9l y embiste, y guarda el derrote para el \xFAltimo momento.",indulto:"\xBFPrefieres el indulto? Sigue la tela y embiste de lejos: sube la bravura y se calienta la plaza.",viento:"Racha de viento: la tela vuela y el torero queda al descubierto.",matar:t?"Cuando se lance de verdad, pulsa un derrote. Ojo con los amagos.":"Cuando se lance de verdad, derrota con Q, E o Espacio. Ojo con los amagos."};!s[e]||!this.a.save.set.hints||(e==="viento"||e==="zafa")&&this.seen[e]>0||e==="zafa"&&(n||this.st>0)||(this.seen[e]=(this.seen[e]||0)+1,this.say(s[e],/atar/.test(e)?6:7.5))}temple(e,t){if(this.a.role!=="torero"&&this.a.two!=="local")return;let n=Ve("#tem");n.textContent=e>.78?"Templado":e>.4?t?"Un pelo pronto":"Un pelo tarde":t?"Muy pronto":"Muy tarde",n.className="",n.offsetWidth,n.className="on"+(e>.78?" ok":"")}say(e,t=5){let n=Ve("#pista");n.textContent=e,n.classList.add("on"),this.st=t}toast(e){this.say(e,2.2)}call(e,t,n=1.9){let s=Ve("#grito");if(!e&&!t){s.className="";return}Ve("b",s).textContent=e,Ve("span",s).textContent=t,s.className="",s.offsetWidth,s.className="on"+(e?" gr":""),this.ct=n}set(e,t){let n=this.bars[e],s=Math.round(t*200)/200;n&&n.q!==s&&(n.q=s,n.style.transform=`scaleX(${s})`)}hud(e){let t=this.a.sim,n=t.bull,s=t.foe;this.set("fz",n.fz/100),this.set("al",n.al/100),this.set("br",n.br/100),this.set("se",n.se/100),this.set("pub",t.pub/100),this.set("faena",t.faena/100);let r=this.a.role==="torero",a=t.kill,o=0,l=!1,c="Arrancada";if(r){if(a)l=!t.hb&&(a.ph==="wait"||a.ph==="go"),o=1-(a.head||0),c="Cabeza baja";else if(s.st==="pass"&&!s.crossed){let u=t.local(s),d=u.lz/Math.max(3,n.v);l=!s.go,o=d>.4?Id(1-(d-.4)/.95,0,1):Id(d/.4,0,1),c="Temple"}}else l=n.st==="scrape"||t.pic&&n.st==="push",o=n.st==="push"?t.pic.push:n.st==="scrape"?n.pow:0,n.st==="push"&&(c="Empuje");if(this.set("pow",o),Ve("#pow").classList.toggle("on",!!l),Ve("#pow").classList.toggle("lleno",r&&o>(a?.55:.86)),t.ht){let u=s.sue||0,d=(s.capote?"c":"m")+t.tercio+this.a.two;if(this.su!==u||this.sk!==d){this.su=u,this.sk=d;let p=this.a.two==="local"?"7890":"1234";Ve("#suertes").hidden=t.tercio===2||!r&&this.a.two!=="local",Ve("#suertes").innerHTML=dc[s.capote?"capote":"muleta"].map((v,m)=>`<button type="button" tabindex="-1" data-i="${m}" class="${m===u?"sel":""}"><kbd>${p[m]}</kbd>${v.n}</button>`).join(""),this.a.touch&&r&&(Ve("#t-su").textContent=dc[s.capote?"capote":"muleta"][u].n)}let f=r&&t.tercio===3&&!a&&!t.petition&&(t.faena>=45||t.tt>60||t.practice);if(this.le!==f&&(this.le=f,document.body.classList.toggle("espada",!!f)),Ve("#mira").classList.toggle("on",r&&!!n.mira&&s.st!=="air"),this.a.touch&&r){let p=a?"Entrar":t.tercio===2?"Clavar":s.st==="pass"?"Pase":"Citar";this.tx!==p&&(Ve("#t-emb").textContent=this.tx=p)}}this.pl!==c&&(this.pl=c,Ve("#pow span").textContent=c),this.v!==s.valor&&(this.v=s.valor,Ve("#valor").innerHTML=Array.from({length:t.maxV()},(u,d)=>d+1).map(u=>`<i class="${u<=s.valor?"":"no"}">${Nb}</i>`).join(""),Ve("#valor").setAttribute("aria-label","Valor del torero: "+s.valor+" de "+t.maxV()));let h=t.avisos;this.av!==h&&(this.av=h,Ve("#avisos").innerHTML=h?"Avisos: "+h+" de 3":""),t.tercio===3&&!t.practice&&!this.a.two&&t.tt>(r?30:14)&&!this.seen.indulto&&!t.kill&&this.hint("indulto"),t.over&&this.st>.1&&(this.st=.1),Ve("#hud").classList.toggle("racha",!!t.gust),Ve("#hud").classList.toggle("cansado",n.al<22&&n.st!=="charge"),this.st>0&&(this.st-=e)<=0&&Ve("#pista").classList.remove("on"),this.ct>0&&(this.ct-=e)<=0&&Ve("#grito").classList.add("fuera")}lessonShow(){let e=this.L[this.les];Ve("#leccion").hidden=!e,e&&(Ve("#leccion b").textContent=`${this.les+1} de ${this.L.length}. ${e[0]}`,Ve("#leccion span").textContent=e[this.a.touch?2:1])}lessons(e){let t=this.a,n=t.sim,s=n.bull;if(this.walk+=(t.role==="torero"?n.foe.mv:Math.abs(s.v))*e,this.wait>0){if(this.wait-=e,t.recent.length=0,this.wait<=0){if(this.les++,this.les>=this.L.length){this.lesson=!1,t.mode="end",this.show(`<div class="cartel"><h2>${t.role==="torero"?"Ya sabes torear":"Ya sabes embestir"}</h2><p class="sub">${t.role==="torero"?"Te falta un toro con peor intenci\xF3n.":"Te falta que te den la lidia entera: picador, banderillas, faena y espada."}</p><nav><button class="g" data-go="irTemp" data-foco>A la temporada</button><button data-go="repite">Repetir el ensayo</button><button data-go="sal">Men\xFA</button></nav></div>`,"portada");return}this.lessonShow(),this.les===5&&t.role!=="torero"&&n.startKill()}return}let r=this.L[this.les];r&&r[3]({walk:this.walk,recent:t.recent})?(t.recent.length=0,this.wait=1.5,t.au.aplauso(.8,.3),Ve("#leccion span").textContent="Hecho."):this.les===5&&!n.kill&&t.role!=="torero"&&n.startKill(),t.recent.length>30&&t.recent.splice(0,15)}irTemp(){this.a.toMenu(),this.temporada()}};var{PI:$n,sin:He,cos:Pt,abs:qi,max:jt,min:Mi,exp:zs}=Math,$c=document.getElementById("c"),Bd=matchMedia("(pointer:coarse)").matches,Nd=matchMedia("(prefers-reduced-motion:reduce)").matches,Tn=new cc({canvas:$c,antialias:!1,powerPreference:"high-performance"});Tn.shadowMap.enabled=!0;Tn.shadowMap.type=Ts;Tn.toneMapping=Jn;Tn.outputColorSpace=vs;var ei=new An(58,1,.08,500),Gd=new Pn(4,4,{type:qn,samples:Bd?2:4}),Yc=new Rt(new Hn(2,2),new In({depthTest:!1,uniforms:{t:{value:Gd.texture},vis:{value:0},blur:{value:0},vig:{value:.5},hurt:{value:0},white:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t;uniform float vis,blur,vig,hurt,white;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 d=v-.5;vec3 c=texture2D(t,v).rgb;if(blur>.003){for(int i=1;i<7;i++)c+=texture2D(t,.5+d*(1.-blur*float(i)*.016*dot(d,d)*4.)).rgb;c/=7.;}
vec3 q=vec3(dot(c,vec3(.152286,1.052583,-.204868)),dot(c,vec3(.114503,.786281,.099216)),dot(c,vec3(-.003882,-.048116,1.051998)));c=mix(c,max(q,0.),vis);
c=aces(c*.82);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.1-.12*vis);c=mix(c,c*vec3(1.01,1.,.98)+vec3(.01,.004,.02)*(1.-l),.8*(1.-vis));
float e=dot(d,d);c*=1.-vig*smoothstep(.12,.62,e);c=mix(c,vec3(.35,.02,.12),hurt*smoothstep(.1,.5,e)*.6);c=mix(c,vec3(1.,.96,.88),white);
gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`}));Yc.frustumCulled=!1;var Wm=new rr;Wm.add(Yc);var Hb=new Ms(-1,1,1,-1,0,1),Un=new rr,ze=new Vc,En=new Bc,Vd=new Gc;Un.add(En.o,Vd.o);var qm="astifino.v1",tt={bull:null,tarde:0,up:{fza:0,vel:0,giro:0,sen:0},bell:0,best:{},done:!1,set:{vol:.7,mus:.5,cam:0,diff:"normal",hints:!0,q:Bd?"media":"alta"},quick:{bull:0,foe:0,wind:"normal"},rol:"toro",t:{tarde:0,up:{tem:0,pie:0,val:0,esp:0},dur:0,best:{},nom:"",suit:0,on:!1},tq:{bull:0,n:1},dos:{rol:"toro",bull:0,n:1}};try{let i=JSON.parse(localStorage.getItem(qm)||"null");i&&(tt=Object.assign(tt,i,{set:Object.assign(tt.set,i.set),up:Object.assign(tt.up,i.up),quick:Object.assign(tt.quick,i.quick),t:Object.assign(tt.t,i.t,{up:Object.assign(tt.t.up,(i.t||{}).up)}),tq:Object.assign(tt.tq,i.tq),dos:Object.assign(tt.dos,i.dos)}))}catch{}var D={ui:null,mode:"menu",sim:null,o:null,save:tt,touch:Bd,BULLS:tn,FOES:$t,au:ze,persist(){try{localStorage.setItem(qm,JSON.stringify(tt))}catch{}},halt:!1},V={},Ot={},Pr={},bt={x:0,y:0,hold:!1,brake:!1,L:!1,R:!1,P:!1,alt:!1,sw:!1,sue:-1};D.tp=bt;D.K=Ot;D.Ed=Pr;D.cape=1;var no=i=>({role:i,cp:Qe(),cl:Qe(),yaw:null,fov:58,up:0,snap:!0,vis:0,blur:0}),hs=[no("toro")];D.role="toro";D.two=null;D.net=null;function Ir(){let i=innerWidth,e=innerHeight,t=tt.set.q,n=Mi(devicePixelRatio||1,t==="alta"?1.75:t==="media"?1.15:.75);Tn.setPixelRatio(1);let s=jt(2,i*n|0),r=jt(2,e*n|0);V.W=s,V.H=r;let a=hs.length>1;Tn.setSize(s,r,!1),Gd.setSize(a?s>>1:s,r),D.asp=(a?i/2:i)/e,ei.aspect=D.asp,ei.updateProjectionMatrix(),En.m.uniforms.h.value=r}addEventListener("resize",Ir);D.size=Ir;function Xm(i,e,t=i.id){V.plaza&&V.id!==t+tt.set.q&&(Un.remove(V.plaza.g),V.plaza.dispose(),V.plaza=null),V.plaza||(V.plaza=new kc(t,tt.set.q!=="alta"),V.id=t+tt.set.q,Un.add(V.plaza.g),En.m.uniforms.c.value.set(V.plaza.P.sand).multiplyScalar(1.25));for(let n of["bull","foe","ban","pic"])V[n]&&(Un.remove(V[n].root),V[n]=null);for(let n of["cap","mul"])V[n]&&Un.remove(V[n].obj);if(Vd.clear(),V.bull=Rd(e.coat||e.id,e.kg),Un.add(V.bull.root),V.foe=Fc({suit:i.suit,hair:i.hair,kind:i.id==="maletilla"?"maletilla":"torero"}),Un.add(V.foe.root),V.ban=Fc({suit:[2574968,8006991,3499583][Math.abs($t.indexOf(i))%3]||2574968,kind:"ban"}),V.ban.st=[0,1].map(n=>{let s=ja(n);return V.ban.root.add(s),s}),Un.add(V.ban.root),V.ban.root.visible=!1,V.pic=km(),Un.add(V.pic.root),V.pic.root.visible=!1,V.cap=new Za(1.8,1.02,15012477,16763176,16,10),V.mul=new Za(1.28,.98,13178923,14243119,12,10),Un.add(V.cap.obj,V.mul.obj),!V.sword){let n=new vn(.009,.004,.86,6);n.translate(0,-.43,0),V.sword=new on;let s=new Rt(n,new cn({color:15265266,metalness:.9,roughness:.22}));s.castShadow=!0,V.sword.add(s);let r=new Rt(new Ut(.1,.025,.03),new cn({color:11739178}));V.sword.add(r),Un.add(V.sword)}V.sword.visible=!1,V.fly=null,V.hatFly=null,V.yaw=null,V.shake=0,V.fa=0,V.jump=0,V.lookAt=null,V.white=0,V.drop=null}D.torero=()=>{let i=tt.t;return Object.assign({},Cu,{alias:i.nom||"T\xFA",name:i.nom||"T\xFA",suit:Ps[i.suit%Ps.length][1]})};D.startMatch=i=>{let e=i.mode==="red",t=i.mode==="local",n=!!(e||t||i.role==="torero"),s=!!(e||t||i.role!=="torero");D.o=i,D.two=e?"red":t?"local":null,D.role=t?"toro":i.role||"toro",hs=t?[no("toro"),no("torero")]:[no(D.role)],Ir();let r=i.n!=null&&$t[i.n]?$t[i.n]:null;Xm(i.foe,i.bull,n&&i.mode!=="practice"&&r?r.id:i.foe.id),D.sim=new Da({bull:i.bull,foe:n&&r&&i.wind==null?Object.assign({},i.foe,{wind:r.wind}):i.foe,up:i.up,diff:D.two?"normal":tt.set.diff,mode:i.mode,seed:i.seed||Math.random()*1e9|0,wind:i.wind,ht:n,hb:s,n:i.n}),D.ai=s?null:new La(D.sim,tt.set.diff),D.sim.red=e,e&&D.net.reset(),D.cape=1,i.mode==="practice"&&Object.assign(D.sim.bull,{h:0,z:-9}),D.mode="play",D.recent=[];for(let a in Ot)Ot[a]=!1;for(let a in Pr)delete Pr[a];document.body.classList.remove("rol-toro","rol-torero","rol-dos"),document.body.classList.add("rol-"+(t?"dos":D.role)),ke.play(),ze.start(),i.mode!=="practice"&&(ze.clarin(),setTimeout(()=>D.mode==="play"&&ze.mugido(),1700)),so=0};D.toMenu=()=>{D.net&&(D.net.manda({t:"adios"}),D.net.cierra(),D.net=null),D.sim=null,D.two=null,D.mode="menu",hs=[no("toro")],Ir();let i=tt.rol==="torero",e=i?vi[Mi(5,tt.t.tarde)]:tn.find(t=>t.id===tt.bull)||tn[0];Xm(i?D.torero():$t[Mi(5,tt.tarde)]||$t[1],e,$t[Mi(5,i?tt.t.tarde:tt.tarde)].id),V.mf=null,V.foe.root.visible=i,V.cap.obj.visible=V.mul.obj.visible=!1,V.menuT=0,ke.menu()};D.setRol=i=>{tt.rol!==i&&(tt.rol=i,D.persist(),D.toMenu())};D.previewBull=i=>{D.mode==="menu"&&(Un.remove(V.bull.root),V.bull=Rd(i.coat||i.id,i.kg),Un.add(V.bull.root),ze.start(),ze.snort())};D.pause=(i,e)=>{if(!(!i&&D.caido)){if(i&&D.mode==="play")D.mode="pause",ke.pause(e);else if(!i&&D.mode==="pause")D.mode="play",ke.play(!0),so=0;else return;D.net&&!e&&D.net.manda({t:"p",v:i})}};D.setCam=()=>{tt.set.cam=(tt.set.cam+1)%3,D.persist();for(let i of hs)i.yaw=null;ke.toast([D.role==="torero"?"C\xE1mara: detr\xE1s del torero":"C\xE1mara: detr\xE1s del toro",D.role==="torero"?"C\xE1mara: ojos del torero":"C\xE1mara: ojos de toro","C\xE1mara: desde el tendido"][tt.set.cam])};var ke=D.ui=new Hc(D),Wb=new Set(["KeyA","KeyD","KeyW","KeyS","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","ShiftLeft","ShiftRight","KeyQ","KeyE","KeyV","KeyR","Enter","Comma","Period","Slash","Backspace","Digit1","Digit2","Digit3","Digit4","Digit7","Digit8","Digit9","Digit0"]);addEventListener("keydown",i=>{if(i.target.matches&&i.target.matches("input,select"))return;let e=i.code;D.mode==="play"&&(Wb.has(e)?(!i.repeat&&!Ot[e]&&(Pr[e]=!0),Ot[e]=!0,i.preventDefault()):e==="KeyC"&&!i.repeat?D.setCam():e==="KeyM"&&!i.repeat&&(tt.set.vol=tt.set.vol?0:.7,ze.set(tt.set.vol,tt.set.mus),ke.toast(tt.set.vol?"Sonido encendido":"Sonido apagado"),D.persist())),e==="KeyF"&&!i.repeat&&D.mode!=="menu"&&ke.full(),(e==="Escape"||e==="KeyP")&&!i.repeat&&(D.mode==="play"?D.pause(!0):D.mode==="pause"&&D.pause(!1))});addEventListener("keyup",i=>{Ot[i.code]=!1});addEventListener("blur",()=>{for(let i in Ot)Ot[i]=!1;D.mode==="play"&&!D.halt&&!D.net&&D.pause(!0)});document.addEventListener("visibilitychange",()=>{D.net&&(document.hidden?D.net.oculta():D.net.despierta()),document.hidden||Ud(),document.hidden&&D.mode==="play"&&!D.halt&&D.pause(!0)});var qb=i=>{if(i.pointerType==="mouse"&&D.mode==="play"&&(D.role==="torero"||D.two==="local")){let e=D.two==="local"?innerWidth/2:0,t=innerWidth-e;D.cape=ve(((i.clientX-e)/t-.5)*3,-1,1)}};$c.addEventListener("contextmenu",i=>i.preventDefault());addEventListener("pointermove",qb);$c.addEventListener("pointerdown",i=>{if($c.focus(),i.pointerType==="mouse"&&D.mode==="play"){let e=D.role==="torero"||D.two==="local";i.button===0&&(e?bt.P=!0:bt.L=!0),i.button===2&&(e?bt.alt=!0:bt.R=!0)}});addEventListener("online",()=>D.net&&D.net.refresca());addEventListener("pageshow",i=>{i.persisted&&D.net&&D.net.refresca()});addEventListener("beforeunload",i=>{D.net&&D.mode!=="end"&&(i.preventDefault(),i.returnValue="")});var Dd=null;async function Ud(){try{D.net&&navigator.wakeLock&&!document.hidden&&(!Dd||Dd.released)&&(Dd=await navigator.wakeLock.request("screen"))}catch{}}var Xb=[{},{}];function $b(){return navigator.getGamepads?[...navigator.getGamepads()].filter(i=>i&&i.connected).slice(0,2):[]}function Hd(i,e){let t=$b()[i],n=Xb[i];if(!t)return null;let s=o=>!!(t.buttons[o]&&t.buttons[o].pressed),r={};for(let o=0;o<16;o++){let l=s(o);r[o]=l&&!n[o],n[o]=l}let a=o=>qi(o)<.18?0:o;return r[9]&&(D.mode==="play"?D.pause(!0):D.pause(!1)),D.mode!=="play"?null:((r[8]||r[3]&&!e)&&D.setCam(),{x:a(t.axes[0]),y:-a(t.axes[1]),rx:a(t.axes[2]||0),b:s,E:r})}var Qa=(i,e)=>e.some(t=>i[t]),Wi=i=>{let e=!1;for(let t of i)Pr[t]&&(e=!0,delete Pr[t]);return e};function Fd(){let i=D.two==="local",e=Hd(i?1:0,!1),t={turn:0,fwd:0,hold:!1,tossL:!1,tossR:!1,brake:!1,press:!1},n=(...s)=>i?s.filter(r=>!r.startsWith("Arrow")&&r!=="ShiftRight"):s;return t.turn=(Qa(Ot,n("KeyD","ArrowRight"))?1:0)-(Qa(Ot,n("KeyA","ArrowLeft"))?1:0),t.fwd=(Qa(Ot,n("KeyW","ArrowUp"))?1:0)-(Qa(Ot,n("KeyS","ArrowDown"))?1:0),t.hold=!!Ot.Space,t.brake=Qa(Ot,n("ShiftLeft","ShiftRight")),t.tossL=Wi(["KeyQ"]),t.tossR=Wi(["KeyE"]),t.press=Wi(["Space"]),i||(t.turn+=bt.x,t.fwd+=bt.y,t.hold=t.hold||bt.hold,t.brake=t.brake||bt.brake,t.tossL=t.tossL||bt.L,t.tossR=t.tossR||bt.R,t.press=t.press||bt.P,bt.L=bt.R=bt.P=!1),e&&(t.turn+=e.x+(e.b(15)?1:0)-(e.b(14)?1:0),t.fwd+=e.y+(e.b(12)?1:0)-(e.b(13)?1:0),t.hold=t.hold||e.b(0)||e.b(7),t.brake=t.brake||e.b(1)||e.b(6),t.tossL=t.tossL||e.E[4],t.tossR=t.tossR||e.E[5],t.press=t.press||e.E[0]),t.turn=ve(t.turn,-1,1),t.fwd=ve(t.fwd,-1,1),t}function Od(){let i=D.two==="local",e=Hd(0,!0),t=Sr(),n=i?0:1;return t.mx=(Ot.ArrowRight||n&&Ot.KeyD?1:0)-(Ot.ArrowLeft||n&&Ot.KeyA?1:0),t.my=(Ot.ArrowUp||n&&Ot.KeyW?1:0)-(Ot.ArrowDown||n&&Ot.KeyS?1:0),t.run=!!(Ot.ShiftRight||n&&Ot.ShiftLeft),t.go=Wi(i?["Enter"]:["Space","Enter"]),t.alt=Wi(i?["Slash"]:["KeyV","Slash"]),t.sword=Wi(i?["Backspace"]:["KeyR","Backspace"]),Wi(i?["Comma"]:["KeyQ","Comma"])&&(D.cape=-1),Wi(i?["Period"]:["KeyE","Period"])&&(D.cape=1),(i?["Digit7","Digit8","Digit9","Digit0"]:["Digit1","Digit2","Digit3","Digit4"]).forEach((s,r)=>{Wi([s])&&(t.sue=r)}),t.mx+=bt.x,t.my+=bt.y,t.go=t.go||bt.P,t.alt=t.alt||bt.alt,t.sword=t.sword||bt.sw,bt.L&&(D.cape=-1),bt.R&&(D.cape=1),bt.sue>=0&&(t.sue=bt.sue),bt.P=bt.alt=bt.sw=bt.L=bt.R=!1,bt.sue=-1,e&&(t.mx+=e.x,t.my+=e.y,qi(e.rx)>.35&&(D.cape=ve(e.rx*1.3,-1,1)),e.E[4]&&(D.cape=-1),e.E[5]&&(D.cape=1),t.go=t.go||e.E[0],t.run=t.run||e.b(1),t.alt=t.alt||e.E[2],t.sword=t.sword||e.E[3],[12,15,14,13].forEach((s,r)=>{e.E[s]&&(t.sue=r)})),t.mx=ve(t.mx,-1,1),t.my=ve(t.my,-1,1),t.cape=D.cape,t}var eo=Qe(),tE=Qe(),io=Qe(),nE=Qe(),Yb=Qe(),jb=Qe(),Zb=Qe(0,1,0),kn=(i,e,t,n)=>i+(e-i)*(1-zs(-t*n));function $m(i,e,t){let n=V.bull,s=e.v,r=ve((qi(s)-3.6)/2.5,0,1);n.root.position.set(e.x,0,e.z),n.root.rotation.y=e.h;let a=n.ph;n.ph+=s*i*hn(2.9,1.42,r);let o=n.ph,l=hn(ve(qi(s)*.16,0,.46),.78,r);n.tv+=i;let c=[hn(0,0,r),hn(.5,.13,r),hn(.75,.52,r),hn(.25,.63,r)],h=$n*2,u=t==="scrape"?1:0,d=t==="push"?1:0;n.legs.forEach((x,_)=>{let T=o+c[_]*h,M=He(T),y=Pt(T),S=-M*l,R=jt(0,y)*l*(x.f?1.5:-1.25)*(s<0?.5:1);R=(x.f,R);let C=x.f?S:S*.95+.06*r,P=x.f?jt(0,y)*l*1.5:jt(0,y)*l*1.2;if(x.f?C-=P*.3:C-=P*.42,u&&x.f&&_===Math.floor(n.tv/1.7)%2){let z=n.tv*1.18%1;C=z<.35?-z*2.2:-.77+(z-.35)*2,P=z<.4?z*3:jt(0,1.2-(z-.4)*4),z>.55&&z<.9&&Math.random()<.5&&En.add(e.x+He(e.h)*.5,.05,e.z+Pt(e.h)*.5,1,1.4,.5,.4,.8),z<n.pq&&ze.scrape(),n.pq=z}d&&(C=(x.f?.3:.5)+He(n.tv*9+_*2)*.18,P=x.f?.1:.35);let O=1-zs(-22*i);x.hip.rotation.x+=(C-x.hip.rotation.x)*O,x.kn.rotation.x+=(P-x.kn.rotation.x)*O;let k=T/h,I=(a+c[_]*h)/h;if(i&&Math.floor(k+.25)!==Math.floor(I+.25)&&qi(s)>.4){let z=x.hip.position.x,X=x.hip.position.z,B=e.x+He(e.h)*X+Pt(e.h)*z,ie=e.z+Pt(e.h)*X-He(e.h)*z;Vd.add(B,ie,e.h,r?1.1:.9),r>.5&&(En.add(B,.05,ie,3,1.5,.65,.34,1),V.shake=jt(V.shake,.035)),(_%2===0||r>.5)&&ze.hoof(r?.55:.14)}});let f=e.down||0;n.body.position.y=r*qi(He(o+.6))*.07+He(n.tv*2.1)*.006-f*.42-(d?.05:0),n.body.rotation.x=r*He(o+.3)*.055+f*.16+(d?.05:0),n.body.rotation.z=kn(n.body.rotation.z,r*ve((V.turn||0)*.09,-.1,.1),8,i);let p=.12+He(o*.5)*.03,v=.62,m=0,g=ve(-(V.turn||0)*.22,-.25,.25);if(t==="scrape"&&(p=.5+He(n.tv*3)*.05,v=.68),r>.3&&(p=.34+He(o)*.05,v=.72),d&&(p=.42+He(n.tv*11)*.05,v=.7),e.toss>0){let x=1-e.toss/.34,_=e.tside,T=x<.25?x/.25:1-(x-.25)/.75;p=x<.22?.62:hn(-.55,.2,(x-.22)/.78),v=x<.22?.85:.3,m=_*.55*T,g=-_*.62*T}if(f&&(p=.5,v=.4),t==="kill"){let x=e.hh==null?.5:e.hh;p=hn(.66,-.16,x),v=hn(.74,.36,x),e.toss>0&&(p=-.5,v=.3)}t==="idle"&&(p=-.02+He(n.tv*.8)*.05,v=.42,g=He(n.tv*.5)*.28);let b=e.toss>0?34:9;n.neck.rotation.x=kn(n.neck.rotation.x,p,b,i),n.neck.rotation.y=kn(n.neck.rotation.y,g,b,i),n.neck.rotation.z=kn(n.neck.rotation.z,m,b,i),n.head.rotation.x=kn(n.head.rotation.x,v,b,i),n.head.earL.rotation.x=He(n.tv*5)*jt(0,He(n.tv*.9))*.5,n.head.earR.rotation.x=He(n.tv*5.7)*jt(0,He(n.tv*1.13))*.5,n.tail.forEach((x,_)=>{x.rotation.z=He(n.tv*hn(1.7,5,r)-_*.5)*(.1+r*.07),_?x.rotation.x=r*-.2:x.rotation.x=hn(.16,-.9,r)}),n.sticks.forEach((x,_)=>{x.visible=_<(e.sticks||0)*2,x.rotation.x=-.85-_%3*.12+He(n.tv*7+_)*(.04+r*.12)})}function Hm(i,e){for(let t of i.mats)t.userData.glow.value.setRGB(1.05*e,.72*e,.22*e)}function zd(i,e,t,n={}){let s=e.pose||"stand",r=s==="air",a=s==="down",o=i.t=(i.t||0)+t;i.root.position.set(e.x,e.y||0,e.z),i.root.rotation.set(0,e.h+(n.giro||0),0);let l=i.lift;l.rotation.set(0,0,0),l.position.set(0,0,0);let c=0,h=0,u=0,d=.94,f=0,p=0,v=0,m=e.mv||0;i.ph+=m*t*2.35;let g=ve((m-2.8)/2.5,0,1),b=ve(m*.2,0,.95),x=i.legs.map((M,y)=>{let S=He(i.ph+y*$n),R=Pt(i.ph+y*$n);return[-S*b,jt(0,R)*b*1.5+g*.25,0]});(s==="cite"||s==="pass")&&(c=-.13,m<.4&&(x[0]=[-.05,.02,.05],x[1]=[.07,.03,-.04]),d=.945,f=0),(s==="perfil"||s==="amago")&&(c=-.08,m<.4&&(x[0]=[-.16,.06,0],x[1]=[.14,.05,0]),s==="amago"&&(d=.88,c=.12),v=.12),s==="lunge"&&(c=.42,x[0]=[-.85,.35,0],x[1]=[.6,.25,0],d=.82),s==="desplante"&&(d=.53,x[0]=[-1.5,1.5,0],x[1]=[.05,1.62,0],c=-.22,p=.5,v=-.2),s==="stumble"&&(c=.35,u=He(o*14)*.2),s==="hide"&&(d=.8,x[0]=[-.55,.9,.05],x[1]=[-.45,.85,-.05],c=.2),s==="ban"&&(c=-.16,x[0]=[0,0,0],x[1]=[0,0,0],d=.965+jt(0,He(o*7))*.03),g>.4&&s!=="lunge"&&(c=.2),s==="vault"&&(x[0]=[-1.3,1.1,.3],x[1]=[-.9,1.3,-.3],c=.5),r&&(l.rotation.x=-e.spin,io.set(0,.95,0).applyEuler(l.rotation),l.position.set(0,.95-io.y,-io.z),x[0]=[He(o*19)*.9,.6,.4],x[1]=[Pt(o*17)*.9,.5,-.4]),a&&(l.rotation.x=-$n/2+.03,l.position.set(0,.16,.9),x[0]=[-.3,.5,.25],x[1]=[.05,.1,-.2],v=-.2);let _=1-zs(-(r?40:14)*t)||1;i.hips.position.y+=(d-i.hips.position.y)*_,i.hips.rotation.y+=(f-i.hips.rotation.y)*_,i.torso.rotation.x+=(c-i.torso.rotation.x)*_,i.torso.rotation.y=kn(i.torso.rotation.y,r||a?0:n.hands&&n.hands.tw||0,10,t),i.torso.rotation.z+=(u-i.torso.rotation.z)*_,i.legs.forEach((M,y)=>{M.hp.rotation.x+=(x[y][0]-M.hp.rotation.x)*_,M.kn.rotation.x+=(x[y][1]-M.kn.rotation.x)*_,M.hp.rotation.z+=(x[y][2]-M.hp.rotation.z)*_}),i.neck.rotation.y=kn(i.neck.rotation.y,ve(p+(n.look||0),-1.1,1.1),9,t),i.neck.rotation.x=kn(i.neck.rotation.x,v+(n.lookX||0),9,t),i.root.updateMatrixWorld(!0);let T=He(i.ph)*b*.55;[0,1].forEach(M=>{let y=M?-1:1,S=Yb.set(y*.27,.98-g*-.14,.04+(M?1:-1)*T+g*.12);(r||a)&&S.set(y*.55,1.45+He(o*15+M*2)*.25*(r?1:0),.1),s==="desplante"&&S.set(y*.62,M?1:.75,.05),s==="stumble"&&S.set(y*.5,1.25+He(o*13+M)*.1,.25),n.hands&&n.hands[M]&&(S=i.root.worldToLocal(jb.copy(n.hands[M]))),Oc(i,M,S,s==="ban"||s==="banrun"?Qe(y*.8,0,-.4):null)}),i.hat.visible=!e.hatOff}var to=Qe(),Wc=Qe();function Ym(i,e,t){let n=e.capote?V.cap:V.mul,s=e.capote?V.mul:V.cap;s.obj.visible=!1;let r=e.st==="hide";if(n.obj.visible=!r,r)return n.first=!0,V.drop=null,[null,null];let a=n.w*.92,o=e.cx-e.x,l=e.cz-e.z,c=Math.hypot(o,l)||1;if(o/=c,l/=c,e.st==="air"||e.st==="down"){V.drop||(V.drop={x:e.cx,z:e.cz,y:1,dx:o,dz:l}),V.drop.y=jt(.05,V.drop.y-i*1.6);let x=V.drop;to.set(x.x-x.dx*a/2,x.y,x.z-x.dz*a/2),Wc.set(x.x+x.dx*a/2,x.y*.8+.02,x.z+x.dz*a/2)}else{V.drop=null;let x=(e.capote?1.13:1.07)+e.cy,_=ve(c-a/2,.22,e.capote?.26:.58);(e.st==="flee"||e.st==="walk"||e.st==="kill")&&(_=.26,x=e.st==="kill"?.98+e.cy:1.02),e.pose==="desplante"&&(x=.72),to.set(e.x+o*_,x,e.z+l*_),Wc.set(e.x+o*(_+a),x-.03,e.z+l*(_+a))}if(!V.drop&&!(e.st==="pass"&&e.crossed)){let x=-l*(t.bull.x-e.cx)+o*(t.bull.z-e.cz)>0;if(n.fr!==x){if(n.fr!==void 0){let _=n.m1.color.getHex();n.m1.color.copy(n.m2.color),n.m2.color.setHex(_)}else if(!x){let _=n.m1.color.getHex();n.m1.color.copy(n.m2.color),n.m2.color.setHex(_)}n.fr=x}}let h=t.bull,u=He(h.h),d=Pt(h.h),f=t.wind*(t.gust?15:3.2),p=He(t.time*5)*.5+.5,v=He(t.time*8.5)*1.5;if(n.step(i,to,Wc,{x:He(t.windDir)*f*(.5+p)+u*v,y:f*.3,z:Pt(t.windDir)*f*(.5+p)+d*v},[{x:h.x+u*1.35,y:.95,z:h.z+d*1.35,r:.36},{x:h.x+u*.65,y:1,z:h.z+d*.65,r:.58},{x:h.x-u*.1,y:.95,z:h.z-d*.1,r:.52},{x:h.x-u*.85,y:.98,z:h.z-d*.85,r:.46},{x:e.x,y:.5,z:e.z,r:.2},{x:e.x,y:1.1,z:e.z,r:.22}]),V.drop)return[null,null];let g=Pt(e.h)*o-He(e.h)*l>0?0:1,b=[null,null];return b[g]=to.clone().lerp(Wc,e.capote?.3:.03),b.tw=ve(gt(Math.atan2(o,l)-e.h),-1.2,1.2)*(e.capote?.6:.3),e.capote&&(b[1-g]=to.clone()),b}function Jb(i){let e=D.sim,t=e.bull,n=e.foe;V.turn=e.steer||0;let s=e.kill;t.hh=s?e.hb?s.lock>0?1:.3:s.head:0,$m(i,t,s?"kill":t.st),V.bull.eye.emissive.setRGB(...t.mira&&(V.mq=!V.mq)?[1.6,.25,.05]:[.08,.03,.015]);let r=Ym(i,n,e),a=gt(Math.atan2(t.x-n.x,t.z-n.z)-n.h),o=null,l=e.kill;if(l&&l.ph!=="won"){let p=He(n.h),v=Pt(n.h),m=l.ph==="go"||l.ph==="lost"?ve(l.ph==="lost"?1:l.t/l.dur,0,1):0,g=l.ph==="feint"?He(ve(l.t/.42,0,1)*$n)*.2:0;r[1]=Qe(n.x-v*.2+p*(.2+m*.4+g),1.5+(l.ph==="walk"?-.5:0)+m*.1,n.z+p*.2+v*(.2+m*.4+g)),o=r[1]}else!n.capote&&(n.st==="cite"||n.st==="pass"||n.st==="settle")&&!r[1]&&(r[1]=Qe(n.x-Pt(n.h)*.27-He(n.h)*.06,1.02,n.z+He(n.h)*.27-Pt(n.h)*.06));n.hatOff=e.tercio===3||e.stats.cogidas>0,zd(V.foe,n,i,{hands:r,giro:e.ht&&n.go&&(n.st==="pass"||n.st==="settle")&&e.suerte().giro?ve(n.tg/.75,0,1)*$n*2*n.side:0,look:n.pose==="desplante"?0:ve(a,-1.2,1.2),lookX:n.st==="pass"?.25:0}),V.foe.root.visible=!0,V.foe.mouth.scale.y=n.st==="cite"&&n.t-n.cited<.4?3.5:1;let c=D.role==="toro"&&!D.two&&(t.st==="scrape"||t.st==="charge")?1:0;if(V.foc=kn(V.foc||0,c,6,i),Hm(V.foe,V.foc*ve((t.se-18)/82,0,1)*.5),V.ban&&Hm(V.ban,V.foc*ve((t.se-18)/82,0,1)*.4),V.fly){let p=V.fly;p.vy-=12*i,p.p.addScaledVector(p.v,i),p.p.y+=p.vy*i,p.r+=14*i,p.p.y<.55&&p.vy<0?(p.p.y=.55,V.sword.rotation.set(.22,0,.12),p.done||(p.done=!0,En.add(p.p.x,.05,p.p.z,8,1,.4,.4),ze.ping()),p.v.set(0,0,0),p.vy=0):p.done||V.sword.rotation.set(p.r,0,p.r*.4),V.sword.position.copy(p.p),V.sword.visible=!0}else if(o){V.sword.visible=!0,V.sword.position.copy(o);let p=l.ph==="go"||l.ph==="lost";io.set(He(n.h),-.28-(p?.3:0),Pt(n.h)).normalize(),V.sword.quaternion.setFromUnitVectors(Qe(0,-1,0),io),l.ph==="walk"&&V.sword.quaternion.setFromUnitVectors(Qe(0,-1,0),Qe(0,-1,.1).normalize())}else V.sword.visible=!1;let h=e.ban,u=V.ban;if(h&&h.st!=="gone"){u.root.visible=!0;let p=He(h.h),v=Pt(h.h),m=h.pose==="ban"?.12:0,g=h.pose==="banrun"?.3:.1,b=h.has?[1,-1].map(x=>Qe(h.x+v*x*.24+p*g,1.78+m,h.z-p*x*.24+v*g)):null;zd(u,h,i,{hands:b,look:h.has?ve(gt(Math.atan2(t.x-h.x,t.z-h.z)-h.h),-1,1):0}),u.st.forEach((x,_)=>{x.visible=h.has;let T=_?-1:1;x.position.set(T*.24,1.75+m,g+.02),x.rotation.set(h.pose==="banrun"?1.75:.25,0,0)})}else u.root.visible=!1;let d=e.pic,f=V.pic;if(d&&d.st!=="gone"&&d.st!=="wait"){f.root.visible=!0;let p=f.root.position.x,v=f.root.position.z;f.root.position.set(d.x,0,d.z),f.root.rotation.y=d.h;let m=d.st==="leave"||d.st==="enter"?1:0;f.ph+=i*(m?5.2:0),f.legs.forEach((_,T)=>{let M=f.ph+[0,$n,$n*1.5,$n*.5][T];_.hip.rotation.x=He(M)*.34*m,_.kn.rotation.x=jt(0,Pt(M))*.55*m});let g=t.st==="push"?1:0;f.sh=kn(f.sh||0,g,8,i),f.body.rotation.z=f.sh*(.06+d.push*.2)*1+He(e.time*13)*.015*f.sh,f.body.position.x=f.sh*(.1+d.push*.25),f.neck.rotation.y=He(e.time*.9)*.16,f.lance.rotation.set(hn(.1,.42,f.sh),hn(-.75,-1.42,f.sh),0);let b=d.st==="fallen"?d.fall:d.st==="leave"&&d.n&&e.stats.derribo?1:0,x=f.man;x.root.position.set(b*1.15,.62-b*.55+He(b*$n)*.5,-.1-b*.3),x.root.rotation.set(0,0,-b*1.45),x.root.visible=!(d.st==="leave"&&b),f.lance.visible=!b,x.root.updateMatrixWorld(),Oc(x,1,Qe(-.28,1.12,.35)),Oc(x,0,b?Qe(.6,1.6,.2):Qe(.14,1,.4))}else f.root.visible=!1}var Dt=Qe(),ui=Qe();function Kb(i,e){let t=D.sim,n=t.bull,s=e.role==="torero",r=s?t.yo():t.foe,a=t.kill,o=D.two==="local"&&tt.set.cam===2?0:tt.set.cam,l=D.asp,c=58,h=9,u=He(n.h),d=Pt(n.h),f=l<.8?1.4:0;if(t.over){let g=t.over.t,b=s&&t.over.r!=="corral"?t.foe:n,x=t.over.r==="enfermeria"?n:b,_=x.h+.5+g*.14,T=4.4+g*.25,M=y=>Dt.set(x.x+He(y)*T,1.1+g*.12,x.z+Pt(y)*T);M(_),Math.hypot(Dt.x,Dt.z)>Re-1.4&&M(Math.atan2(-x.x,-x.z)+.5+g*.1),ui.set(x.x,1.15,x.z),h=2.2,c=46}else if(a&&!(o===1&&!s)){let g=t.foe;if(s){let b=Math.hypot(g.x-n.x,g.z-n.z)<3?3.7:0,x=b?n.x+u*3.7:g.x,_=b?n.z+d*3.7:g.z;Dt.set(x+u*2.1+d*1.25,1.95,_+d*2.1-u*1.25),ui.set(n.x+u*1.2,1,n.z+d*1.2)}else Dt.set(n.x-u*1.9-d*2.15,2.05,n.z-d*1.9+u*2.15),ui.set(n.x+u*2.6,1.1,n.z+d*2.6);h=4,c=48+(f?14:0)}else if(o===2){let g=t.target()||r,b=s?r:g,x=(n.x*1.2+b.x)/2.2,_=(n.z*1.2+b.z)/2.2,T=ve(Math.hypot(n.x-b.x,n.z-b.z),4,20),M=Math.atan2(Ka.x,Ka.z)+.35;Dt.set(He(M)*(Re+4.5),5.2,Pt(M)*(Re+4.5)),ui.set(x,.9,_),h=5,c=ve(2*Math.atan((T*.62+2.2)/l*1.05/Dt.distanceTo(ui))*180/$n*jt(1,l*.55),18,52)}else if(s){let g=r.view||0;e.yaw==null&&(e.yaw=g,e.snap=!0);let b=r.st==="hide"||r.st==="flee"||r.st==="air"||r.st==="down";e.yaw=gt(e.yaw+gt(g-e.yaw)*(1-zs(-i*(b?2.5:9))));let x=He(e.yaw),_=Pt(e.yaw);if(o===1){Dt.set(r.x+x*.05,1.66,r.z+_*.05);let T=jt(3,Math.hypot(n.x-r.x,n.z-r.z));ui.set(r.x+x*T,.85,r.z+_*T),h=40,c=74}else{let T=4.1+f,M=.55;Dt.set(r.x-x*T-_*M,2.55+f*.5,r.z-_*T+x*M),ui.set(r.x+x*3.4,.85,r.z+_*3.4),h=10,c=57+(f?14:0);let y=Math.hypot(Dt.x,Dt.z),S=Re+1.9;y>S&&(Dt.x*=S/y,Dt.z*=S/y,Dt.y+=Mi(1.4,(y-S)*.35))}}else if(o===1){let g=V.bull.head;g.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(g.matrixWorld),Dt.set(eo.x-u*.3,eo.y+.46*V.bull.k,eo.z-d*.3),ui.set(Dt.x+u*10,Dt.y-1.5,Dt.z+d*10),h=60,c=84}else{e.yaw==null&&(e.yaw=n.h,e.snap=!0),e.yaw=gt(e.yaw+gt(n.h-e.yaw)*(1-zs(-i*(n.st==="charge"?7:5.2))));let g=He(e.yaw),b=Pt(e.yaw),x=4.9+qi(n.v)*.06,_=.75;Dt.set(n.x-g*(x+f)-b*_,2.95+f*.5,n.z-b*(x+f)+g*_),ui.set(n.x+g*5.2-b*_*.2,.72,n.z+b*5.2+g*_*.2),h=14,c=56+(Nd?0:qi(n.v)*1.1)+(f?14:0);let T=Math.hypot(Dt.x,Dt.z),M=Re+1.9;T>M&&(Dt.x*=M/T,Dt.z*=M/T,Dt.y+=Mi(1.2,(T-M)*.3))}let p=t.foe.st==="air"?t.foe:t.ban&&t.ban.st==="air"?t.ban:null;if(e.up=kn(e.up,p&&!a?1:0,9,i),e.up>.01&&o!==1&&!t.over){let g=p||t.foe;ui.lerp(eo.set(g.x,.8+g.y*.9,g.z),e.up*(s?.9:.55))}let v=e.snap?1:1-zs(-h*i);e.cp.lerp(Dt,v),e.cl.lerp(ui,v),e.fov=e.snap?c:kn(e.fov,c,6,i),e.snap=!1;let m=o===1&&!s;e.vis=kn(e.vis,m&&!t.over?1:0,7,i),e.blur=Nd?0:kn(e.blur,!s&&n.st==="charge"?ve((n.v-5)/6,0,1)*.55:0,5,i),e.yo=o===1&&s&&!a&&!t.over}function Qb(i){let e=Nd?0:V.shake||0;ei.up.copy(Zb),ei.position.copy(i.cp),ei.position.x+=(Math.random()-.5)*e*.5,ei.position.y+=(Math.random()-.5)*e*.5,ei.lookAt(i.cl),ei.aspect=D.asp,ei.fov=i.fov,ei.updateProjectionMatrix();let t=Yc.material.uniforms;t.vis.value=i.vis,t.blur.value=i.blur}function eS(i){V.menuT+=i;let e=V.menuT,t=hs[0],n=D.asp,s=tt.rol==="torero",r=n>1.05,a=r?4.1:5.6;if($m(i,{x:s?-.35:0,z:s?-3.2:0,h:s?.25:0,v:0,toss:0,sticks:0},"idle"),s){V.mf||(V.mf={x:0,z:.2,h:.95,y:0,st:"cite",pose:"cite",mv:0,t:0,cited:9,capote:!0,cx:0,cz:0,cy:0});let h=V.mf;h.cx=h.x+.98,h.cz=h.z-.42,h.cy=He(e*1.3)*.03;let u=Ym(i,h,{bull:{x:-9,z:9,h:0},wind:.12,gust:0,windDir:1,time:e});zd(V.foe,h,i,{hands:u,look:-.25+He(e*.5)*.2}),V.foe.root.visible=!0}let o=2.35+He(e*.07)*.2-$n/2,l=r?s?-.75:-.95:0,c=s?.1:.6;t.cp.set(He(o)*a,1.05+He(e*.1)*.12,Pt(o)*a+c),t.cl.set(Pt(o)*l,r?s?1.02:1.12:s?.25:.35,c-He(o)*l),t.fov=r?42:46,t.vis=t.blur=0}var zn=(i,e,t)=>D.two==="local"?t??e:D.role==="toro"?i:e;function kd(){let i=D.sim,e=i.bull,t=i.ht;for(let n of i.ev)switch(D.recent.push(n.t),n.t){case"tercio":V.fly=null,i.practice||(n.n>1&&ze.clarin(),ke.tercio(n.n));break;case"escarba":ze.snort();break;case"embiste":ze.snort(),En.add(e.x-He(e.h),.1,e.z-Pt(e.h),10,2,.8,.4);break;case"derrote":ze.toss();break;case"freno":En.add(e.x+He(e.h),.05,e.z+Pt(e.h),22,2.6,.9,.45,1.2),ze.scrape();break;case"cita":n.yo&&ze.eh();break;case"temple":ke.temple(n.q,n.pronto),n.q>.7&&ze.tela();break;case"pase":if(V.jump=ve(.35+n.q*.45,0,1)*(n.q<.3?.3:1),ze.tela(),!i.practice&&n.q>.3&&(ze.ole(ve(n.q,.4,1.3)),n.link>2&&ze.aplauso(1.2,.4)),t&&n.tem>.3){D.recent.push("pase+");let s=i.foe.side;D.lado&&D.lado!==s&&D.recent.push("lado"),D.lado=s,i.suerte().rem&&D.recent.push("remate")}ke.call(n.q>.75&&!i.practice?"\xA1Ol\xE9!":"",n.tipo+(n.link>1?", "+n.link+" seguidos":"")+(n.pasos>.55&&n.q>.3&&D.role==="torero"?". Has quitado el cuerpo":""));break;case"adorno":V.jump=.8,ze.ole(.8),ze.aplauso(1.4,.5),ke.call("","La plaza se levanta con el desplante");break;case"zafa":ke.hint("zafa");break;case"salta":ze.tela(),ke.call("","Ha visto venir el derrote");break;case"falso":ke.call("",zn("Pasas de largo","Pasa de largo"));break;case"cambio":ze.tela();break;case"racha":ke.hint("viento");break;case"achuchon":V.jump=.7,V.shake=.4,ze.hit(),ze.uy(),ke.call("\xA1Uy!",zn("Lo has rozado con el costillar","Te ha rozado con el costillar","Se han rozado"));break;case"voltereta":V.jump=1,V.shake=.9,ze.hit(),ze.uy(),En.add(n.x,.2,n.z,24,2.6,.9,.4);{let s=n.left===1?"una m\xE1s":n.left+" m\xE1s";ke.call("\xA1Voltereta!",i.practice?zn("As\xED se hace","Arriba, que en el ensayo no pasa nada"):n.left>0?zn("Le queda valor para ","Te queda valor para ","Al torero le queda valor para ")+s:"A la enfermer\xEDa")}i.practice||ze.ah();break;case"suelo":V.shake=jt(V.shake,.3),ze.hoof(1.4),En.add(n.x,.05,n.z,26,2,1,.5,1.3);break;case"peto":V.shake=.6,V.jump=.6,ze.hit(),En.add(n.x,.2,n.z,18,2,.9,.45),D.role==="toro"&&ke.hint("peto");break;case"puyazo":ke.call("",n.n>1?"Segundo puyazo":"Puyazo"),ze.aplauso(1,.3);break;case"derribo":V.jump=1,V.shake=1.1,ze.wood(),ze.uy(),ze.aplauso(2.5,.7),En.add(n.x,.2,n.z,40,3,1.2,.5,1.5),ke.call("\xA1Derribo!","El picador, a la arena. El caballo, tan pancho");break;case"banCite":ke.hint("ban");break;case"par":V.jump=.6,V.shake=.35,ze.ole(n.q?ve(n.q,.5,1.1):.7),ke.call(n.q>.95?"\xA1Ol\xE9!":"",n.q&&n.q>.95?"Par asom\xE1ndose al balc\xF3n":"Par de banderillas");break;case"banFalso":ze.pitos(),ke.call("","Pasada en falso");break;case"banCog":V.jump=1,V.shake=.8,ze.hit(),ze.uy(),En.add(n.x,.2,n.z,20,2.4,.9,.4),ke.call("\xA1Por los aires!",zn("Banderillero cazado","Te ha cazado con los palos en la mano","Banderillero cazado"));break;case"salto":ze.wood();break;case"tablas":V.shake=D.role==="toro"?.8:.3,ze.wood(),En.add(n.x,.5,n.z,12,2,.6,.4),D.role==="toro"&&ke.call("","Contra las tablas");break;case"desplante":V.jump=.5,n.yo?ze.eh():(ze.ole(.5),ke.call("","Se ha puesto chulo: te da la espalda"));break;case"pitos":ze.pitos(),ke.call("",zn("El p\xFAblico te pita por manso","El p\xFAblico le pita por manso"));break;case"picador":ke.call("","Sale el picador");break;case"matar":ze.clarin(),ke.hint("matar"),ke.call("",zn("Coge la espada","La hora de la verdad","Coge la espada"));break;case"amago":ze.tela();break;case"pronto":ke.call("",zn("Demasiado pronto","Ha levantado la cara antes de tiempo","El toro se adelanta"));break;case"entra":ze.tela();break;case"pinchazo":{V.jump=.9,V.shake=.5,ze.ping(),ze.uy(),V.fly={p:Qe(n.x,1.7,n.z),v:Qe(He(e.h+1)*2.2,0,Pt(e.h+1)*2.2),vy:5.2,r:0},ke.call("\xA1Pinchazo!",D.role==="torero"&&!i.hb?"Ten\xEDa la cabeza alta. Espera a que la baje":"La espada, por los aires");break}case"hondo":V.shake=.7,V.hurt=1,ze.hit(),ze.ah(),ke.call("",zn("Media estocada. Sigues en pie","Media estocada. Sigue en pie"));break;case"estocada":V.hurt=D.role==="toro"?.6:0,ze.ah(),D.role==="torero"&&(V.jump=1,ke.call(n.q<.6?"":"\xA1Estocada!",n.q<.6?"Media, pero suficiente":""));break;case"aviso":V.fly=null,ze.clarin(),ke.call(n.n===1?"Primer aviso":"Segundo aviso",zn(n.n===1?"Al tercero, vuelves vivo a los corrales":"Uno m\xE1s y te salvas",n.n===1?"Al tercero se llevan el toro vivo":"Uno m\xE1s y te quedas sin toro"));break;case"peticion":ke.call("\xA1Piden el indulto!",zn("Sigue embistiendo sin aflojar","Sigue toreando: tres pases m\xE1s","Tres pases m\xE1s sin aflojar")),ze.aplauso(5,.6);break;case"petFin":ke.call("","Se guardan los pa\xF1uelos");break;case"fin":{n.r==="indulto"&&(V.plaza.pal.visible=!0,V.plaza.pal.material.color.set(16742938));let s=D.two?!0:D.role==="toro"?n.r!=="espada":n.r==="espada"||n.r==="indulto";V.jump=s?1:.2,ze.fanfare(s),s&&(ze.aplauso(5,.7),ze.ole(1.2));let r={indulto:["\xA1Indultado!","Pa\xF1uelo naranja en el palco"],enfermeria:[zn("\xA1Puerta grande!","A la enfermer\xEDa","\xA1Gana el toro!"),zn("El torero se va a la enfermer\xEDa","Hoy ha podido el toro")],corral:["Tercer aviso",zn("De vuelta a los corrales, y vivo","Se llevan el toro vivo")]}[n.r];r&&n.r!=="espada"&&ke.call(r[0],r[1],4);break}}i.ev.length=0}var Os=1/60,so=0;function Xc(i,e,t,n){i.step(e,t,n)}function tS(){let i=D.net,e=D.sim,t=D.role;if(i.acc=Mi(i.acc,.12),i.host){for(;i.acc>=Os;){i.acc-=Os;let o=t==="toro"?Fd():Od(),l=i.q.shift();for(;l&&i.q.length>5;){let d=i.q.shift();for(let f of["tossL","tossR","press","go","alt","sword"])l.i[f]&&(d.i[f]=!0);l.i.sue>=0&&!(d.i.sue>=0)&&(d.i.sue=l.i.sue),l=d}l&&(i.ult=l.i,i.ack=l.s);let c=l?l.i:i.ult?Object.assign({},i.ult,{tossL:!1,tossR:!1,press:!1,go:!1,alt:!1,sword:!1,sue:-1}):t==="toro"?Sr():{turn:0,fwd:0};e.lag=t==="torero"?Mi(.3,i.rtt+.03):0;let h=t==="toro"?o:c,u=t==="toro"?c:o;Xc(e,Os*e.slow,h,u),e.ev.length&&(i.evs.push(...e.ev),kd()),++i.n%2===0&&(i.manda({t:"s",q:e.foto(),e:i.evs,a:i.ack,i:o}),i.evs=[])}return}let n=i.off,s=e.bull,r=e.foe,a=o=>{for(let l of["tossL","tossR","press","go","alt","sword"])o[l]=!1;return o.sue=-1,o};if(i.snap){let o=i.snap,l=[s.x,s.z,s.h,r.x,r.z,e.ban?e.ban.x:0,e.ban?e.ban.z:0];i.snap=null,e.pon(o.q),i.otro=a(Object.assign({},o.i)),i.pend=i.pend.filter(h=>h.s>o.a).slice(-40);for(let h of i.pend){let u=t==="toro"?h.i:i.otro,d=t==="toro"?i.otro:h.i;Xc(e,Os*e.slow,u,d)}let c=(h,u,d)=>{h[u]+=d,qi(h[u])>2.5&&(h[u]=0)};c(n.b,0,l[0]-e.bull.x),c(n.b,1,l[1]-e.bull.z),n.b[2]=ve(n.b[2]+gt(l[2]-e.bull.h),-.8,.8),c(n.f,0,l[3]-e.foe.x),c(n.f,1,l[4]-e.foe.z),e.ban&&(c(n.n,0,l[5]-e.ban.x),c(n.n,1,l[6]-e.ban.z))}for(;i.acc>=Os;){i.acc-=Os;let o=t==="toro"?Fd():Od(),l={s:++i.seq,i:o};i.manda({t:"i",s:l.s,i:o}),i.pend.push(l);let c=i.otro||(t==="toro"?Sr():{turn:0,fwd:0});Xc(e,Os*e.slow,t==="toro"?o:c,t==="toro"?c:o)}e.ev=i.evs,i.evs=[],e.ev.length&&kd(),e.ev=[]}function nS(i){let e=D.net.off,t=zs(-11*i),n=D.sim,s=[[n.bull,e.b],[n.foe,e.f]];n.ban&&s.push([n.ban,e.n]);for(let[r,a]of s){for(let o=0;o<a.length;o++)a[o]*=t;r.x+=a[0],r.z+=a[1],a.length>2&&(r.h+=a[2])}return()=>{for(let[r,a]of s)r.x-=a[0],r.z-=a[1],a.length>2&&(r.h-=a[2])}}D.tick=i=>{if(D.mode==="play"){let n=D.sim,s=i*n.slow,r=null;if(D.net&&D.two==="red")D.net.acc+=i,tS(),r=D.net.host?null:nS(i);else{let a=D.ai?D.ai.step(i):Fd(),o=n.ht?Od():void 0,l=s>.018?2:1;for(let c=0;c<l;c++)Xc(n,s/l,a,o),a.tossL=a.tossR=a.press=!1,o&&(o.go=o.alt=o.sword=!1,o.sue=-1);kd()}if(D.mode!=="play"){r&&r();return}ke.lesson&&ke.lessons(i),Jb(s);for(let a of hs)Kb(i,a);if(r&&r(),En.step(s,{x:He(n.windDir)*n.wind,z:Pt(n.windDir)*n.wind}),ke.hud(i),n.over){let a=n.over.r==="espada";V.white=a?ve((n.over.t-.2)/1.8,0,1):ve((n.over.t-4.4)/1,0,.75),n.over.t>(a?2.4:5.4)&&(D.mode="end",ke.end(n.over.r))}}else D.mode==="menu"&&(eS(i),En.step(i,{x:.2,z:.1}));let e=D.sim;V.jump=jt(0,(V.jump||0)-i*.55),V.shake=jt(0,(V.shake||0)-i*1.6),V.hurt=jt(0,(V.hurt||0)-i*.8),V.plaza.update(i,{jump:V.jump,hank:e&&(e.petition||e.over&&e.over.r==="indulto"||e.over&&e.ht&&e.over.r==="espada"&&e.trofeo&&e.trofeo.fa>60)?1:0,wind:e?e.wind:.35,wd:e?e.windDir-$n/2:.4,door:e&&(e.time<3&&e.tercio===1||e.over&&e.over.r==="corral")});let t=Yc.material.uniforms;t.hurt.value=jt(V.hurt,e&&e.bull.st==="push"&&D.role==="toro"&&!D.two?.4:0),t.white.value=D.mode==="menu"?0:V.white||0,ze.amb(e?e.pub:12,e?e.wind:.2,V.plaza.P.lleno,D.mode==="menu"||e&&!e.over&&e.tercio===3&&!e.practice&&e.link>=2||e&&e.petition>0)};D.draw=()=>{let i=hs.length,e=i>1?V.W>>1:V.W;hs.forEach((t,n)=>{Qb(t),V.foe&&(V.foe.neck.visible=!t.yo),Tn.setScissorTest(!1),Tn.setRenderTarget(Gd),Tn.render(Un,ei),Tn.setRenderTarget(null),Tn.setViewport(n*e,0,e,V.H),Tn.setScissor(n*e,0,e,V.H),Tn.setScissorTest(i>1),Tn.render(Wm,Hb)}),Tn.setScissorTest(!1),V.foe&&(V.foe.neck.visible=!0)};var iS=(i,e)=>Object.assign({},Cu,{alias:i,name:i,suit:Ps[e%Ps.length][1]});D.sala={crea(i){D.sala.cierra();let e=D.net=new $a(D.sala.on);D.sala.op=i,e.crea(),Ud()},entra(i){D.sala.cierra(),(D.net=new $a(D.sala.on)).entra(i),Ud()},cierra(){D.net&&(D.net.manda({t:"adios"}),D.net.cierra(),D.net=null)},on:{sala:i=>ke.sala(i),estado:i=>ke.salaEst(i),error:i=>{D.net=null,ke.salaError(i)},abre:()=>{let i=tt.t;D.net.manda({t:"hola",v:Ad,nom:i.nom||"",suit:i.suit}),ke.salaLista()},cae:()=>{let i=D.net;if(i&&i.host&&!i.fin)return D.mode==="menu"?ke.sala(i.code):(D.caido=!0,ke.cae(!1,i.code));if(D.net=null,D.mode==="menu")return ke.salaError("Se ha cortado la conexi\xF3n con tu amigo.");ke.cae(!1,null,i&&i.code)},msg:i=>{let e=D.net;if(i.t==="hola"){if(i.v!==Ad){e.manda({t:"vieja"}),ke.salaError("Ten\xE9is versiones distintas del juego. Recargad la p\xE1gina los dos."),e.cierra(),D.net=null;return}if(e.el={nom:String(i.nom||"").slice(0,16),suit:i.suit|0},e.host){let t=()=>{if(D.net===e){if(document.hidden){document.title="Tu amigo ya est\xE1. Astifino",document.addEventListener("visibilitychange",t,{once:!0});return}if(document.title="Astifino",D.caido&&D.mode==="pause"&&D.sim&&!D.sim.over)return D.sala.retoma();D.sala.empieza()}};setTimeout(t,900)}}else i.t==="vieja"?(e.cierra(),D.net=null,ke.salaError("Ten\xE9is versiones distintas del juego. Recargad la p\xE1gina los dos.")):i.t==="llena"?(e.cierra(),D.net=null,ke.salaError("Esa sala ya est\xE1 completa.")):i.t==="ya"?D.sala.arranca(i.c):i.t==="p"?D.pause(!!i.v,!0):i.t==="otra"?e.host&&D.mode==="end"&&D.sala.empieza(!!i.x):i.t==="adios"&&(e.cierra(),D.net=null,D.mode==="menu"?ke.salaError("Tu amigo ha salido de la sala."):ke.cae(!0))}},retoma(){let i=D.net;D.caido=!1,i.reset(),i.manda({t:"ya",c:D.sala.ult}),D.pause(!1,!0),ke.toast("Tu amigo ha vuelto. Segu\xEDs donde estabais.")},empieza(i){let e=D.net,t=D.sala.op;if(!e||!e.host)return;i&&(t.rol=t.rol==="toro"?"torero":"toro");let n=tt.t,s=t.rol==="torero",r={rol:s?"toro":"torero",bull:t.bull,n:t.n,nom:(s?n.nom:e.el.nom)||"El torero",suit:s?n.suit:e.el.suit,seed:Math.random()*1e9|0};D.sala.ult=r,D.caido=!1,e.manda({t:"ya",c:r}),D.sala.arranca(Object.assign({},r,{rol:t.rol}))},arranca(i){D.startMatch({mode:"red",role:i.rol==="torero"?"torero":"toro",bull:tn[i.bull]||tn[0],foe:iS(String(i.nom).slice(0,16),i.suit|0),n:ve(i.n|0,0,5),seed:i.seed})}};D.otra=i=>{let e=D.net;e&&(e.host?D.sala.empieza(i):(e.manda({t:"otra",x:!!i}),ke.espera()))};D.solo=()=>{let i=D.sim;i&&(D.caido=!1,D.sala.cierra(),D.two=null,i.red=!1,i.lag=0,D.role==="torero"?(i.hb=!1,D.ai=new La(i,"normal")):i.ht&&(i.ht=!1,i.foe.valor=Mi(3,i.foe.valor),i.f=Object.assign({},$t[2],{alias:i.f.alias}),i.foe.st!=="hide"&&i.foe.st!=="down"&&i.foe.st!=="air"&&i.tercio!==2&&(i.foe.st="walk",i.foe.t=0,i.pickGoal()),i.ban&&i.ban.st==="mano"&&(i.ban.st="cite",i.ban.t=0)),i.kill=null,i.foe.st==="kill"&&(i.foe.st="settle",i.foe.t=0),D.mode="pause",D.pause(!1))};var qc=0;function jm(i){if(requestAnimationFrame(jm),D.halt)return;let e=so?(i-so)/1e3:.016;so=i,D.mode==="pause"&&Hd(0,D.role==="torero"),D.mode!=="pause"&&D.tick(Mi(D.net?.1:.05,e)),D.draw(),D.mode==="play"&&e>.034?++qc>150&&tt.set.q!=="baja"&&(qc=0,tt.set.q=tt.set.q==="alta"?"media":"baja",Ir(),ke.toast("Bajo la calidad gr\xE1fica para que vaya fluido")):qc>0&&(qc-=.5)}D.S=V;D.cam=ei;D.rd=Tn;D.scene=Un;window.astifino=D;ze.vol=tt.set.vol;ze.mus=tt.set.mus;Ir();setTimeout(()=>{D.toMenu(),document.body.classList.add("listo");let i=/^#sala-([a-z]{5})$/i.exec(location.hash);i&&ke.amigo(i[1].toUpperCase()),requestAnimationFrame(jm)},30);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

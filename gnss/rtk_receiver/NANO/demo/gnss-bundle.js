/* jquery-3.7.1.min.js */
/*! jQuery v3.7.1 | (c) OpenJS Foundation and other contributors | jquery.org/license */
!function(e,t){"use strict";"object"==typeof module&&"object"==typeof module.exports?module.exports=e.document?t(e,!0):function(e){if(!e.document)throw new Error("jQuery requires a window with a document");return t(e)}:t(e)}("undefined"!=typeof window?window:this,function(ie,e){"use strict";var oe=[],r=Object.getPrototypeOf,ae=oe.slice,g=oe.flat?function(e){return oe.flat.call(e)}:function(e){return oe.concat.apply([],e)},s=oe.push,se=oe.indexOf,n={},i=n.toString,ue=n.hasOwnProperty,o=ue.toString,a=o.call(Object),le={},v=function(e){return"function"==typeof e&&"number"!=typeof e.nodeType&&"function"!=typeof e.item},y=function(e){return null!=e&&e===e.window},C=ie.document,u={type:!0,src:!0,nonce:!0,noModule:!0};function m(e,t,n){var r,i,o=(n=n||C).createElement("script");if(o.text=e,t)for(r in u)(i=t[r]||t.getAttribute&&t.getAttribute(r))&&o.setAttribute(r,i);n.head.appendChild(o).parentNode.removeChild(o)}function x(e){return null==e?e+"":"object"==typeof e||"function"==typeof e?n[i.call(e)]||"object":typeof e}var t="3.7.1",l=/HTML$/i,ce=function(e,t){return new ce.fn.init(e,t)};function c(e){var t=!!e&&"length"in e&&e.length,n=x(e);return!v(e)&&!y(e)&&("array"===n||0===t||"number"==typeof t&&0<t&&t-1 in e)}function fe(e,t){return e.nodeName&&e.nodeName.toLowerCase()===t.toLowerCase()}ce.fn=ce.prototype={jquery:t,constructor:ce,length:0,toArray:function(){return ae.call(this)},get:function(e){return null==e?ae.call(this):e<0?this[e+this.length]:this[e]},pushStack:function(e){var t=ce.merge(this.constructor(),e);return t.prevObject=this,t},each:function(e){return ce.each(this,e)},map:function(n){return this.pushStack(ce.map(this,function(e,t){return n.call(e,t,e)}))},slice:function(){return this.pushStack(ae.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},even:function(){return this.pushStack(ce.grep(this,function(e,t){return(t+1)%2}))},odd:function(){return this.pushStack(ce.grep(this,function(e,t){return t%2}))},eq:function(e){var t=this.length,n=+e+(e<0?t:0);return this.pushStack(0<=n&&n<t?[this[n]]:[])},end:function(){return this.prevObject||this.constructor()},push:s,sort:oe.sort,splice:oe.splice},ce.extend=ce.fn.extend=function(){var e,t,n,r,i,o,a=arguments[0]||{},s=1,u=arguments.length,l=!1;for("boolean"==typeof a&&(l=a,a=arguments[s]||{},s++),"object"==typeof a||v(a)||(a={}),s===u&&(a=this,s--);s<u;s++)if(null!=(e=arguments[s]))for(t in e)r=e[t],"__proto__"!==t&&a!==r&&(l&&r&&(ce.isPlainObject(r)||(i=Array.isArray(r)))?(n=a[t],o=i&&!Array.isArray(n)?[]:i||ce.isPlainObject(n)?n:{},i=!1,a[t]=ce.extend(l,o,r)):void 0!==r&&(a[t]=r));return a},ce.extend({expando:"jQuery"+(t+Math.random()).replace(/\D/g,""),isReady:!0,error:function(e){throw new Error(e)},noop:function(){},isPlainObject:function(e){var t,n;return!(!e||"[object Object]"!==i.call(e))&&(!(t=r(e))||"function"==typeof(n=ue.call(t,"constructor")&&t.constructor)&&o.call(n)===a)},isEmptyObject:function(e){var t;for(t in e)return!1;return!0},globalEval:function(e,t,n){m(e,{nonce:t&&t.nonce},n)},each:function(e,t){var n,r=0;if(c(e)){for(n=e.length;r<n;r++)if(!1===t.call(e[r],r,e[r]))break}else for(r in e)if(!1===t.call(e[r],r,e[r]))break;return e},text:function(e){var t,n="",r=0,i=e.nodeType;if(!i)while(t=e[r++])n+=ce.text(t);return 1===i||11===i?e.textContent:9===i?e.documentElement.textContent:3===i||4===i?e.nodeValue:n},makeArray:function(e,t){var n=t||[];return null!=e&&(c(Object(e))?ce.merge(n,"string"==typeof e?[e]:e):s.call(n,e)),n},inArray:function(e,t,n){return null==t?-1:se.call(t,e,n)},isXMLDoc:function(e){var t=e&&e.namespaceURI,n=e&&(e.ownerDocument||e).documentElement;return!l.test(t||n&&n.nodeName||"HTML")},merge:function(e,t){for(var n=+t.length,r=0,i=e.length;r<n;r++)e[i++]=t[r];return e.length=i,e},grep:function(e,t,n){for(var r=[],i=0,o=e.length,a=!n;i<o;i++)!t(e[i],i)!==a&&r.push(e[i]);return r},map:function(e,t,n){var r,i,o=0,a=[];if(c(e))for(r=e.length;o<r;o++)null!=(i=t(e[o],o,n))&&a.push(i);else for(o in e)null!=(i=t(e[o],o,n))&&a.push(i);return g(a)},guid:1,support:le}),"function"==typeof Symbol&&(ce.fn[Symbol.iterator]=oe[Symbol.iterator]),ce.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(e,t){n["[object "+t+"]"]=t.toLowerCase()});var pe=oe.pop,de=oe.sort,he=oe.splice,ge="[\\x20\\t\\r\\n\\f]",ve=new RegExp("^"+ge+"+|((?:^|[^\\\\])(?:\\\\.)*)"+ge+"+$","g");ce.contains=function(e,t){var n=t&&t.parentNode;return e===n||!(!n||1!==n.nodeType||!(e.contains?e.contains(n):e.compareDocumentPosition&&16&e.compareDocumentPosition(n)))};var f=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;function p(e,t){return t?"\0"===e?"\ufffd":e.slice(0,-1)+"\\"+e.charCodeAt(e.length-1).toString(16)+" ":"\\"+e}ce.escapeSelector=function(e){return(e+"").replace(f,p)};var ye=C,me=s;!function(){var e,b,w,o,a,T,r,C,d,i,k=me,S=ce.expando,E=0,n=0,s=W(),c=W(),u=W(),h=W(),l=function(e,t){return e===t&&(a=!0),0},f="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",t="(?:\\\\[\\da-fA-F]{1,6}"+ge+"?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",p="\\["+ge+"*("+t+")(?:"+ge+"*([*^$|!~]?=)"+ge+"*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|("+t+"))|)"+ge+"*\\]",g=":("+t+")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|"+p+")*)|.*)\\)|)",v=new RegExp(ge+"+","g"),y=new RegExp("^"+ge+"*,"+ge+"*"),m=new RegExp("^"+ge+"*([>+~]|"+ge+")"+ge+"*"),x=new RegExp(ge+"|>"),j=new RegExp(g),A=new RegExp("^"+t+"$"),D={ID:new RegExp("^#("+t+")"),CLASS:new RegExp("^\\.("+t+")"),TAG:new RegExp("^("+t+"|[*])"),ATTR:new RegExp("^"+p),PSEUDO:new RegExp("^"+g),CHILD:new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+ge+"*(even|odd|(([+-]|)(\\d*)n|)"+ge+"*(?:([+-]|)"+ge+"*(\\d+)|))"+ge+"*\\)|)","i"),bool:new RegExp("^(?:"+f+")$","i"),needsContext:new RegExp("^"+ge+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+ge+"*((?:-\\d)?\\d*)"+ge+"*\\)|)(?=[^-]|$)","i")},N=/^(?:input|select|textarea|button)$/i,q=/^h\d$/i,L=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,H=/[+~]/,O=new RegExp("\\\\[\\da-fA-F]{1,6}"+ge+"?|\\\\([^\\r\\n\\f])","g"),P=function(e,t){var n="0x"+e.slice(1)-65536;return t||(n<0?String.fromCharCode(n+65536):String.fromCharCode(n>>10|55296,1023&n|56320))},M=function(){V()},R=J(function(e){return!0===e.disabled&&fe(e,"fieldset")},{dir:"parentNode",next:"legend"});try{k.apply(oe=ae.call(ye.childNodes),ye.childNodes),oe[ye.childNodes.length].nodeType}catch(e){k={apply:function(e,t){me.apply(e,ae.call(t))},call:function(e){me.apply(e,ae.call(arguments,1))}}}function I(t,e,n,r){var i,o,a,s,u,l,c,f=e&&e.ownerDocument,p=e?e.nodeType:9;if(n=n||[],"string"!=typeof t||!t||1!==p&&9!==p&&11!==p)return n;if(!r&&(V(e),e=e||T,C)){if(11!==p&&(u=L.exec(t)))if(i=u[1]){if(9===p){if(!(a=e.getElementById(i)))return n;if(a.id===i)return k.call(n,a),n}else if(f&&(a=f.getElementById(i))&&I.contains(e,a)&&a.id===i)return k.call(n,a),n}else{if(u[2])return k.apply(n,e.getElementsByTagName(t)),n;if((i=u[3])&&e.getElementsByClassName)return k.apply(n,e.getElementsByClassName(i)),n}if(!(h[t+" "]||d&&d.test(t))){if(c=t,f=e,1===p&&(x.test(t)||m.test(t))){(f=H.test(t)&&U(e.parentNode)||e)==e&&le.scope||((s=e.getAttribute("id"))?s=ce.escapeSelector(s):e.setAttribute("id",s=S)),o=(l=Y(t)).length;while(o--)l[o]=(s?"#"+s:":scope")+" "+Q(l[o]);c=l.join(",")}try{return k.apply(n,f.querySelectorAll(c)),n}catch(e){h(t,!0)}finally{s===S&&e.removeAttribute("id")}}}return re(t.replace(ve,"$1"),e,n,r)}function W(){var r=[];return function e(t,n){return r.push(t+" ")>b.cacheLength&&delete e[r.shift()],e[t+" "]=n}}function F(e){return e[S]=!0,e}function $(e){var t=T.createElement("fieldset");try{return!!e(t)}catch(e){return!1}finally{t.parentNode&&t.parentNode.removeChild(t),t=null}}function B(t){return function(e){return fe(e,"input")&&e.type===t}}function _(t){return function(e){return(fe(e,"input")||fe(e,"button"))&&e.type===t}}function z(t){return function(e){return"form"in e?e.parentNode&&!1===e.disabled?"label"in e?"label"in e.parentNode?e.parentNode.disabled===t:e.disabled===t:e.isDisabled===t||e.isDisabled!==!t&&R(e)===t:e.disabled===t:"label"in e&&e.disabled===t}}function X(a){return F(function(o){return o=+o,F(function(e,t){var n,r=a([],e.length,o),i=r.length;while(i--)e[n=r[i]]&&(e[n]=!(t[n]=e[n]))})})}function U(e){return e&&"undefined"!=typeof e.getElementsByTagName&&e}function V(e){var t,n=e?e.ownerDocument||e:ye;return n!=T&&9===n.nodeType&&n.documentElement&&(r=(T=n).documentElement,C=!ce.isXMLDoc(T),i=r.matches||r.webkitMatchesSelector||r.msMatchesSelector,r.msMatchesSelector&&ye!=T&&(t=T.defaultView)&&t.top!==t&&t.addEventListener("unload",M),le.getById=$(function(e){return r.appendChild(e).id=ce.expando,!T.getElementsByName||!T.getElementsByName(ce.expando).length}),le.disconnectedMatch=$(function(e){return i.call(e,"*")}),le.scope=$(function(){return T.querySelectorAll(":scope")}),le.cssHas=$(function(){try{return T.querySelector(":has(*,:jqfake)"),!1}catch(e){return!0}}),le.getById?(b.filter.ID=function(e){var t=e.replace(O,P);return function(e){return e.getAttribute("id")===t}},b.find.ID=function(e,t){if("undefined"!=typeof t.getElementById&&C){var n=t.getElementById(e);return n?[n]:[]}}):(b.filter.ID=function(e){var n=e.replace(O,P);return function(e){var t="undefined"!=typeof e.getAttributeNode&&e.getAttributeNode("id");return t&&t.value===n}},b.find.ID=function(e,t){if("undefined"!=typeof t.getElementById&&C){var n,r,i,o=t.getElementById(e);if(o){if((n=o.getAttributeNode("id"))&&n.value===e)return[o];i=t.getElementsByName(e),r=0;while(o=i[r++])if((n=o.getAttributeNode("id"))&&n.value===e)return[o]}return[]}}),b.find.TAG=function(e,t){return"undefined"!=typeof t.getElementsByTagName?t.getElementsByTagName(e):t.querySelectorAll(e)},b.find.CLASS=function(e,t){if("undefined"!=typeof t.getElementsByClassName&&C)return t.getElementsByClassName(e)},d=[],$(function(e){var t;r.appendChild(e).innerHTML="<a id='"+S+"' href='' disabled='disabled'></a><select id='"+S+"-\r\\' disabled='disabled'><option selected=''></option></select>",e.querySelectorAll("[selected]").length||d.push("\\["+ge+"*(?:value|"+f+")"),e.querySelectorAll("[id~="+S+"-]").length||d.push("~="),e.querySelectorAll("a#"+S+"+*").length||d.push(".#.+[+~]"),e.querySelectorAll(":checked").length||d.push(":checked"),(t=T.createElement("input")).setAttribute("type","hidden"),e.appendChild(t).setAttribute("name","D"),r.appendChild(e).disabled=!0,2!==e.querySelectorAll(":disabled").length&&d.push(":enabled",":disabled"),(t=T.createElement("input")).setAttribute("name",""),e.appendChild(t),e.querySelectorAll("[name='']").length||d.push("\\["+ge+"*name"+ge+"*="+ge+"*(?:''|\"\")")}),le.cssHas||d.push(":has"),d=d.length&&new RegExp(d.join("|")),l=function(e,t){if(e===t)return a=!0,0;var n=!e.compareDocumentPosition-!t.compareDocumentPosition;return n||(1&(n=(e.ownerDocument||e)==(t.ownerDocument||t)?e.compareDocumentPosition(t):1)||!le.sortDetached&&t.compareDocumentPosition(e)===n?e===T||e.ownerDocument==ye&&I.contains(ye,e)?-1:t===T||t.ownerDocument==ye&&I.contains(ye,t)?1:o?se.call(o,e)-se.call(o,t):0:4&n?-1:1)}),T}for(e in I.matches=function(e,t){return I(e,null,null,t)},I.matchesSelector=function(e,t){if(V(e),C&&!h[t+" "]&&(!d||!d.test(t)))try{var n=i.call(e,t);if(n||le.disconnectedMatch||e.document&&11!==e.document.nodeType)return n}catch(e){h(t,!0)}return 0<I(t,T,null,[e]).length},I.contains=function(e,t){return(e.ownerDocument||e)!=T&&V(e),ce.contains(e,t)},I.attr=function(e,t){(e.ownerDocument||e)!=T&&V(e);var n=b.attrHandle[t.toLowerCase()],r=n&&ue.call(b.attrHandle,t.toLowerCase())?n(e,t,!C):void 0;return void 0!==r?r:e.getAttribute(t)},I.error=function(e){throw new Error("Syntax error, unrecognized expression: "+e)},ce.uniqueSort=function(e){var t,n=[],r=0,i=0;if(a=!le.sortStable,o=!le.sortStable&&ae.call(e,0),de.call(e,l),a){while(t=e[i++])t===e[i]&&(r=n.push(i));while(r--)he.call(e,n[r],1)}return o=null,e},ce.fn.uniqueSort=function(){return this.pushStack(ce.uniqueSort(ae.apply(this)))},(b=ce.expr={cacheLength:50,createPseudo:F,match:D,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(e){return e[1]=e[1].replace(O,P),e[3]=(e[3]||e[4]||e[5]||"").replace(O,P),"~="===e[2]&&(e[3]=" "+e[3]+" "),e.slice(0,4)},CHILD:function(e){return e[1]=e[1].toLowerCase(),"nth"===e[1].slice(0,3)?(e[3]||I.error(e[0]),e[4]=+(e[4]?e[5]+(e[6]||1):2*("even"===e[3]||"odd"===e[3])),e[5]=+(e[7]+e[8]||"odd"===e[3])):e[3]&&I.error(e[0]),e},PSEUDO:function(e){var t,n=!e[6]&&e[2];return D.CHILD.test(e[0])?null:(e[3]?e[2]=e[4]||e[5]||"":n&&j.test(n)&&(t=Y(n,!0))&&(t=n.indexOf(")",n.length-t)-n.length)&&(e[0]=e[0].slice(0,t),e[2]=n.slice(0,t)),e.slice(0,3))}},filter:{TAG:function(e){var t=e.replace(O,P).toLowerCase();return"*"===e?function(){return!0}:function(e){return fe(e,t)}},CLASS:function(e){var t=s[e+" "];return t||(t=new RegExp("(^|"+ge+")"+e+"("+ge+"|$)"))&&s(e,function(e){return t.test("string"==typeof e.className&&e.className||"undefined"!=typeof e.getAttribute&&e.getAttribute("class")||"")})},ATTR:function(n,r,i){return function(e){var t=I.attr(e,n);return null==t?"!="===r:!r||(t+="","="===r?t===i:"!="===r?t!==i:"^="===r?i&&0===t.indexOf(i):"*="===r?i&&-1<t.indexOf(i):"$="===r?i&&t.slice(-i.length)===i:"~="===r?-1<(" "+t.replace(v," ")+" ").indexOf(i):"|="===r&&(t===i||t.slice(0,i.length+1)===i+"-"))}},CHILD:function(d,e,t,h,g){var v="nth"!==d.slice(0,3),y="last"!==d.slice(-4),m="of-type"===e;return 1===h&&0===g?function(e){return!!e.parentNode}:function(e,t,n){var r,i,o,a,s,u=v!==y?"nextSibling":"previousSibling",l=e.parentNode,c=m&&e.nodeName.toLowerCase(),f=!n&&!m,p=!1;if(l){if(v){while(u){o=e;while(o=o[u])if(m?fe(o,c):1===o.nodeType)return!1;s=u="only"===d&&!s&&"nextSibling"}return!0}if(s=[y?l.firstChild:l.lastChild],y&&f){p=(a=(r=(i=l[S]||(l[S]={}))[d]||[])[0]===E&&r[1])&&r[2],o=a&&l.childNodes[a];while(o=++a&&o&&o[u]||(p=a=0)||s.pop())if(1===o.nodeType&&++p&&o===e){i[d]=[E,a,p];break}}else if(f&&(p=a=(r=(i=e[S]||(e[S]={}))[d]||[])[0]===E&&r[1]),!1===p)while(o=++a&&o&&o[u]||(p=a=0)||s.pop())if((m?fe(o,c):1===o.nodeType)&&++p&&(f&&((i=o[S]||(o[S]={}))[d]=[E,p]),o===e))break;return(p-=g)===h||p%h==0&&0<=p/h}}},PSEUDO:function(e,o){var t,a=b.pseudos[e]||b.setFilters[e.toLowerCase()]||I.error("unsupported pseudo: "+e);return a[S]?a(o):1<a.length?(t=[e,e,"",o],b.setFilters.hasOwnProperty(e.toLowerCase())?F(function(e,t){var n,r=a(e,o),i=r.length;while(i--)e[n=se.call(e,r[i])]=!(t[n]=r[i])}):function(e){return a(e,0,t)}):a}},pseudos:{not:F(function(e){var r=[],i=[],s=ne(e.replace(ve,"$1"));return s[S]?F(function(e,t,n,r){var i,o=s(e,null,r,[]),a=e.length;while(a--)(i=o[a])&&(e[a]=!(t[a]=i))}):function(e,t,n){return r[0]=e,s(r,null,n,i),r[0]=null,!i.pop()}}),has:F(function(t){return function(e){return 0<I(t,e).length}}),contains:F(function(t){return t=t.replace(O,P),function(e){return-1<(e.textContent||ce.text(e)).indexOf(t)}}),lang:F(function(n){return A.test(n||"")||I.error("unsupported lang: "+n),n=n.replace(O,P).toLowerCase(),function(e){var t;do{if(t=C?e.lang:e.getAttribute("xml:lang")||e.getAttribute("lang"))return(t=t.toLowerCase())===n||0===t.indexOf(n+"-")}while((e=e.parentNode)&&1===e.nodeType);return!1}}),target:function(e){var t=ie.location&&ie.location.hash;return t&&t.slice(1)===e.id},root:function(e){return e===r},focus:function(e){return e===function(){try{return T.activeElement}catch(e){}}()&&T.hasFocus()&&!!(e.type||e.href||~e.tabIndex)},enabled:z(!1),disabled:z(!0),checked:function(e){return fe(e,"input")&&!!e.checked||fe(e,"option")&&!!e.selected},selected:function(e){return e.parentNode&&e.parentNode.selectedIndex,!0===e.selected},empty:function(e){for(e=e.firstChild;e;e=e.nextSibling)if(e.nodeType<6)return!1;return!0},parent:function(e){return!b.pseudos.empty(e)},header:function(e){return q.test(e.nodeName)},input:function(e){return N.test(e.nodeName)},button:function(e){return fe(e,"input")&&"button"===e.type||fe(e,"button")},text:function(e){var t;return fe(e,"input")&&"text"===e.type&&(null==(t=e.getAttribute("type"))||"text"===t.toLowerCase())},first:X(function(){return[0]}),last:X(function(e,t){return[t-1]}),eq:X(function(e,t,n){return[n<0?n+t:n]}),even:X(function(e,t){for(var n=0;n<t;n+=2)e.push(n);return e}),odd:X(function(e,t){for(var n=1;n<t;n+=2)e.push(n);return e}),lt:X(function(e,t,n){var r;for(r=n<0?n+t:t<n?t:n;0<=--r;)e.push(r);return e}),gt:X(function(e,t,n){for(var r=n<0?n+t:n;++r<t;)e.push(r);return e})}}).pseudos.nth=b.pseudos.eq,{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})b.pseudos[e]=B(e);for(e in{submit:!0,reset:!0})b.pseudos[e]=_(e);function G(){}function Y(e,t){var n,r,i,o,a,s,u,l=c[e+" "];if(l)return t?0:l.slice(0);a=e,s=[],u=b.preFilter;while(a){for(o in n&&!(r=y.exec(a))||(r&&(a=a.slice(r[0].length)||a),s.push(i=[])),n=!1,(r=m.exec(a))&&(n=r.shift(),i.push({value:n,type:r[0].replace(ve," ")}),a=a.slice(n.length)),b.filter)!(r=D[o].exec(a))||u[o]&&!(r=u[o](r))||(n=r.shift(),i.push({value:n,type:o,matches:r}),a=a.slice(n.length));if(!n)break}return t?a.length:a?I.error(e):c(e,s).slice(0)}function Q(e){for(var t=0,n=e.length,r="";t<n;t++)r+=e[t].value;return r}function J(a,e,t){var s=e.dir,u=e.next,l=u||s,c=t&&"parentNode"===l,f=n++;return e.first?function(e,t,n){while(e=e[s])if(1===e.nodeType||c)return a(e,t,n);return!1}:function(e,t,n){var r,i,o=[E,f];if(n){while(e=e[s])if((1===e.nodeType||c)&&a(e,t,n))return!0}else while(e=e[s])if(1===e.nodeType||c)if(i=e[S]||(e[S]={}),u&&fe(e,u))e=e[s]||e;else{if((r=i[l])&&r[0]===E&&r[1]===f)return o[2]=r[2];if((i[l]=o)[2]=a(e,t,n))return!0}return!1}}function K(i){return 1<i.length?function(e,t,n){var r=i.length;while(r--)if(!i[r](e,t,n))return!1;return!0}:i[0]}function Z(e,t,n,r,i){for(var o,a=[],s=0,u=e.length,l=null!=t;s<u;s++)(o=e[s])&&(n&&!n(o,r,i)||(a.push(o),l&&t.push(s)));return a}function ee(d,h,g,v,y,e){return v&&!v[S]&&(v=ee(v)),y&&!y[S]&&(y=ee(y,e)),F(function(e,t,n,r){var i,o,a,s,u=[],l=[],c=t.length,f=e||function(e,t,n){for(var r=0,i=t.length;r<i;r++)I(e,t[r],n);return n}(h||"*",n.nodeType?[n]:n,[]),p=!d||!e&&h?f:Z(f,u,d,n,r);if(g?g(p,s=y||(e?d:c||v)?[]:t,n,r):s=p,v){i=Z(s,l),v(i,[],n,r),o=i.length;while(o--)(a=i[o])&&(s[l[o]]=!(p[l[o]]=a))}if(e){if(y||d){if(y){i=[],o=s.length;while(o--)(a=s[o])&&i.push(p[o]=a);y(null,s=[],i,r)}o=s.length;while(o--)(a=s[o])&&-1<(i=y?se.call(e,a):u[o])&&(e[i]=!(t[i]=a))}}else s=Z(s===t?s.splice(c,s.length):s),y?y(null,t,s,r):k.apply(t,s)})}function te(e){for(var i,t,n,r=e.length,o=b.relative[e[0].type],a=o||b.relative[" "],s=o?1:0,u=J(function(e){return e===i},a,!0),l=J(function(e){return-1<se.call(i,e)},a,!0),c=[function(e,t,n){var r=!o&&(n||t!=w)||((i=t).nodeType?u(e,t,n):l(e,t,n));return i=null,r}];s<r;s++)if(t=b.relative[e[s].type])c=[J(K(c),t)];else{if((t=b.filter[e[s].type].apply(null,e[s].matches))[S]){for(n=++s;n<r;n++)if(b.relative[e[n].type])break;return ee(1<s&&K(c),1<s&&Q(e.slice(0,s-1).concat({value:" "===e[s-2].type?"*":""})).replace(ve,"$1"),t,s<n&&te(e.slice(s,n)),n<r&&te(e=e.slice(n)),n<r&&Q(e))}c.push(t)}return K(c)}function ne(e,t){var n,v,y,m,x,r,i=[],o=[],a=u[e+" "];if(!a){t||(t=Y(e)),n=t.length;while(n--)(a=te(t[n]))[S]?i.push(a):o.push(a);(a=u(e,(v=o,m=0<(y=i).length,x=0<v.length,r=function(e,t,n,r,i){var o,a,s,u=0,l="0",c=e&&[],f=[],p=w,d=e||x&&b.find.TAG("*",i),h=E+=null==p?1:Math.random()||.1,g=d.length;for(i&&(w=t==T||t||i);l!==g&&null!=(o=d[l]);l++){if(x&&o){a=0,t||o.ownerDocument==T||(V(o),n=!C);while(s=v[a++])if(s(o,t||T,n)){k.call(r,o);break}i&&(E=h)}m&&((o=!s&&o)&&u--,e&&c.push(o))}if(u+=l,m&&l!==u){a=0;while(s=y[a++])s(c,f,t,n);if(e){if(0<u)while(l--)c[l]||f[l]||(f[l]=pe.call(r));f=Z(f)}k.apply(r,f),i&&!e&&0<f.length&&1<u+y.length&&ce.uniqueSort(r)}return i&&(E=h,w=p),c},m?F(r):r))).selector=e}return a}function re(e,t,n,r){var i,o,a,s,u,l="function"==typeof e&&e,c=!r&&Y(e=l.selector||e);if(n=n||[],1===c.length){if(2<(o=c[0]=c[0].slice(0)).length&&"ID"===(a=o[0]).type&&9===t.nodeType&&C&&b.relative[o[1].type]){if(!(t=(b.find.ID(a.matches[0].replace(O,P),t)||[])[0]))return n;l&&(t=t.parentNode),e=e.slice(o.shift().value.length)}i=D.needsContext.test(e)?0:o.length;while(i--){if(a=o[i],b.relative[s=a.type])break;if((u=b.find[s])&&(r=u(a.matches[0].replace(O,P),H.test(o[0].type)&&U(t.parentNode)||t))){if(o.splice(i,1),!(e=r.length&&Q(o)))return k.apply(n,r),n;break}}}return(l||ne(e,c))(r,t,!C,n,!t||H.test(e)&&U(t.parentNode)||t),n}G.prototype=b.filters=b.pseudos,b.setFilters=new G,le.sortStable=S.split("").sort(l).join("")===S,V(),le.sortDetached=$(function(e){return 1&e.compareDocumentPosition(T.createElement("fieldset"))}),ce.find=I,ce.expr[":"]=ce.expr.pseudos,ce.unique=ce.uniqueSort,I.compile=ne,I.select=re,I.setDocument=V,I.tokenize=Y,I.escape=ce.escapeSelector,I.getText=ce.text,I.isXML=ce.isXMLDoc,I.selectors=ce.expr,I.support=ce.support,I.uniqueSort=ce.uniqueSort}();var d=function(e,t,n){var r=[],i=void 0!==n;while((e=e[t])&&9!==e.nodeType)if(1===e.nodeType){if(i&&ce(e).is(n))break;r.push(e)}return r},h=function(e,t){for(var n=[];e;e=e.nextSibling)1===e.nodeType&&e!==t&&n.push(e);return n},b=ce.expr.match.needsContext,w=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;function T(e,n,r){return v(n)?ce.grep(e,function(e,t){return!!n.call(e,t,e)!==r}):n.nodeType?ce.grep(e,function(e){return e===n!==r}):"string"!=typeof n?ce.grep(e,function(e){return-1<se.call(n,e)!==r}):ce.filter(n,e,r)}ce.filter=function(e,t,n){var r=t[0];return n&&(e=":not("+e+")"),1===t.length&&1===r.nodeType?ce.find.matchesSelector(r,e)?[r]:[]:ce.find.matches(e,ce.grep(t,function(e){return 1===e.nodeType}))},ce.fn.extend({find:function(e){var t,n,r=this.length,i=this;if("string"!=typeof e)return this.pushStack(ce(e).filter(function(){for(t=0;t<r;t++)if(ce.contains(i[t],this))return!0}));for(n=this.pushStack([]),t=0;t<r;t++)ce.find(e,i[t],n);return 1<r?ce.uniqueSort(n):n},filter:function(e){return this.pushStack(T(this,e||[],!1))},not:function(e){return this.pushStack(T(this,e||[],!0))},is:function(e){return!!T(this,"string"==typeof e&&b.test(e)?ce(e):e||[],!1).length}});var k,S=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;(ce.fn.init=function(e,t,n){var r,i;if(!e)return this;if(n=n||k,"string"==typeof e){if(!(r="<"===e[0]&&">"===e[e.length-1]&&3<=e.length?[null,e,null]:S.exec(e))||!r[1]&&t)return!t||t.jquery?(t||n).find(e):this.constructor(t).find(e);if(r[1]){if(t=t instanceof ce?t[0]:t,ce.merge(this,ce.parseHTML(r[1],t&&t.nodeType?t.ownerDocument||t:C,!0)),w.test(r[1])&&ce.isPlainObject(t))for(r in t)v(this[r])?this[r](t[r]):this.attr(r,t[r]);return this}return(i=C.getElementById(r[2]))&&(this[0]=i,this.length=1),this}return e.nodeType?(this[0]=e,this.length=1,this):v(e)?void 0!==n.ready?n.ready(e):e(ce):ce.makeArray(e,this)}).prototype=ce.fn,k=ce(C);var E=/^(?:parents|prev(?:Until|All))/,j={children:!0,contents:!0,next:!0,prev:!0};function A(e,t){while((e=e[t])&&1!==e.nodeType);return e}ce.fn.extend({has:function(e){var t=ce(e,this),n=t.length;return this.filter(function(){for(var e=0;e<n;e++)if(ce.contains(this,t[e]))return!0})},closest:function(e,t){var n,r=0,i=this.length,o=[],a="string"!=typeof e&&ce(e);if(!b.test(e))for(;r<i;r++)for(n=this[r];n&&n!==t;n=n.parentNode)if(n.nodeType<11&&(a?-1<a.index(n):1===n.nodeType&&ce.find.matchesSelector(n,e))){o.push(n);break}return this.pushStack(1<o.length?ce.uniqueSort(o):o)},index:function(e){return e?"string"==typeof e?se.call(ce(e),this[0]):se.call(this,e.jquery?e[0]:e):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(e,t){return this.pushStack(ce.uniqueSort(ce.merge(this.get(),ce(e,t))))},addBack:function(e){return this.add(null==e?this.prevObject:this.prevObject.filter(e))}}),ce.each({parent:function(e){var t=e.parentNode;return t&&11!==t.nodeType?t:null},parents:function(e){return d(e,"parentNode")},parentsUntil:function(e,t,n){return d(e,"parentNode",n)},next:function(e){return A(e,"nextSibling")},prev:function(e){return A(e,"previousSibling")},nextAll:function(e){return d(e,"nextSibling")},prevAll:function(e){return d(e,"previousSibling")},nextUntil:function(e,t,n){return d(e,"nextSibling",n)},prevUntil:function(e,t,n){return d(e,"previousSibling",n)},siblings:function(e){return h((e.parentNode||{}).firstChild,e)},children:function(e){return h(e.firstChild)},contents:function(e){return null!=e.contentDocument&&r(e.contentDocument)?e.contentDocument:(fe(e,"template")&&(e=e.content||e),ce.merge([],e.childNodes))}},function(r,i){ce.fn[r]=function(e,t){var n=ce.map(this,i,e);return"Until"!==r.slice(-5)&&(t=e),t&&"string"==typeof t&&(n=ce.filter(t,n)),1<this.length&&(j[r]||ce.uniqueSort(n),E.test(r)&&n.reverse()),this.pushStack(n)}});var D=/[^\x20\t\r\n\f]+/g;function N(e){return e}function q(e){throw e}function L(e,t,n,r){var i;try{e&&v(i=e.promise)?i.call(e).done(t).fail(n):e&&v(i=e.then)?i.call(e,t,n):t.apply(void 0,[e].slice(r))}catch(e){n.apply(void 0,[e])}}ce.Callbacks=function(r){var e,n;r="string"==typeof r?(e=r,n={},ce.each(e.match(D)||[],function(e,t){n[t]=!0}),n):ce.extend({},r);var i,t,o,a,s=[],u=[],l=-1,c=function(){for(a=a||r.once,o=i=!0;u.length;l=-1){t=u.shift();while(++l<s.length)!1===s[l].apply(t[0],t[1])&&r.stopOnFalse&&(l=s.length,t=!1)}r.memory||(t=!1),i=!1,a&&(s=t?[]:"")},f={add:function(){return s&&(t&&!i&&(l=s.length-1,u.push(t)),function n(e){ce.each(e,function(e,t){v(t)?r.unique&&f.has(t)||s.push(t):t&&t.length&&"string"!==x(t)&&n(t)})}(arguments),t&&!i&&c()),this},remove:function(){return ce.each(arguments,function(e,t){var n;while(-1<(n=ce.inArray(t,s,n)))s.splice(n,1),n<=l&&l--}),this},has:function(e){return e?-1<ce.inArray(e,s):0<s.length},empty:function(){return s&&(s=[]),this},disable:function(){return a=u=[],s=t="",this},disabled:function(){return!s},lock:function(){return a=u=[],t||i||(s=t=""),this},locked:function(){return!!a},fireWith:function(e,t){return a||(t=[e,(t=t||[]).slice?t.slice():t],u.push(t),i||c()),this},fire:function(){return f.fireWith(this,arguments),this},fired:function(){return!!o}};return f},ce.extend({Deferred:function(e){var o=[["notify","progress",ce.Callbacks("memory"),ce.Callbacks("memory"),2],["resolve","done",ce.Callbacks("once memory"),ce.Callbacks("once memory"),0,"resolved"],["reject","fail",ce.Callbacks("once memory"),ce.Callbacks("once memory"),1,"rejected"]],i="pending",a={state:function(){return i},always:function(){return s.done(arguments).fail(arguments),this},"catch":function(e){return a.then(null,e)},pipe:function(){var i=arguments;return ce.Deferred(function(r){ce.each(o,function(e,t){var n=v(i[t[4]])&&i[t[4]];s[t[1]](function(){var e=n&&n.apply(this,arguments);e&&v(e.promise)?e.promise().progress(r.notify).done(r.resolve).fail(r.reject):r[t[0]+"With"](this,n?[e]:arguments)})}),i=null}).promise()},then:function(t,n,r){var u=0;function l(i,o,a,s){return function(){var n=this,r=arguments,e=function(){var e,t;if(!(i<u)){if((e=a.apply(n,r))===o.promise())throw new TypeError("Thenable self-resolution");t=e&&("object"==typeof e||"function"==typeof e)&&e.then,v(t)?s?t.call(e,l(u,o,N,s),l(u,o,q,s)):(u++,t.call(e,l(u,o,N,s),l(u,o,q,s),l(u,o,N,o.notifyWith))):(a!==N&&(n=void 0,r=[e]),(s||o.resolveWith)(n,r))}},t=s?e:function(){try{e()}catch(e){ce.Deferred.exceptionHook&&ce.Deferred.exceptionHook(e,t.error),u<=i+1&&(a!==q&&(n=void 0,r=[e]),o.rejectWith(n,r))}};i?t():(ce.Deferred.getErrorHook?t.error=ce.Deferred.getErrorHook():ce.Deferred.getStackHook&&(t.error=ce.Deferred.getStackHook()),ie.setTimeout(t))}}return ce.Deferred(function(e){o[0][3].add(l(0,e,v(r)?r:N,e.notifyWith)),o[1][3].add(l(0,e,v(t)?t:N)),o[2][3].add(l(0,e,v(n)?n:q))}).promise()},promise:function(e){return null!=e?ce.extend(e,a):a}},s={};return ce.each(o,function(e,t){var n=t[2],r=t[5];a[t[1]]=n.add,r&&n.add(function(){i=r},o[3-e][2].disable,o[3-e][3].disable,o[0][2].lock,o[0][3].lock),n.add(t[3].fire),s[t[0]]=function(){return s[t[0]+"With"](this===s?void 0:this,arguments),this},s[t[0]+"With"]=n.fireWith}),a.promise(s),e&&e.call(s,s),s},when:function(e){var n=arguments.length,t=n,r=Array(t),i=ae.call(arguments),o=ce.Deferred(),a=function(t){return function(e){r[t]=this,i[t]=1<arguments.length?ae.call(arguments):e,--n||o.resolveWith(r,i)}};if(n<=1&&(L(e,o.done(a(t)).resolve,o.reject,!n),"pending"===o.state()||v(i[t]&&i[t].then)))return o.then();while(t--)L(i[t],a(t),o.reject);return o.promise()}});var H=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;ce.Deferred.exceptionHook=function(e,t){ie.console&&ie.console.warn&&e&&H.test(e.name)&&ie.console.warn("jQuery.Deferred exception: "+e.message,e.stack,t)},ce.readyException=function(e){ie.setTimeout(function(){throw e})};var O=ce.Deferred();function P(){C.removeEventListener("DOMContentLoaded",P),ie.removeEventListener("load",P),ce.ready()}ce.fn.ready=function(e){return O.then(e)["catch"](function(e){ce.readyException(e)}),this},ce.extend({isReady:!1,readyWait:1,ready:function(e){(!0===e?--ce.readyWait:ce.isReady)||(ce.isReady=!0)!==e&&0<--ce.readyWait||O.resolveWith(C,[ce])}}),ce.ready.then=O.then,"complete"===C.readyState||"loading"!==C.readyState&&!C.documentElement.doScroll?ie.setTimeout(ce.ready):(C.addEventListener("DOMContentLoaded",P),ie.addEventListener("load",P));var M=function(e,t,n,r,i,o,a){var s=0,u=e.length,l=null==n;if("object"===x(n))for(s in i=!0,n)M(e,t,s,n[s],!0,o,a);else if(void 0!==r&&(i=!0,v(r)||(a=!0),l&&(a?(t.call(e,r),t=null):(l=t,t=function(e,t,n){return l.call(ce(e),n)})),t))for(;s<u;s++)t(e[s],n,a?r:r.call(e[s],s,t(e[s],n)));return i?e:l?t.call(e):u?t(e[0],n):o},R=/^-ms-/,I=/-([a-z])/g;function W(e,t){return t.toUpperCase()}function F(e){return e.replace(R,"ms-").replace(I,W)}var $=function(e){return 1===e.nodeType||9===e.nodeType||!+e.nodeType};function B(){this.expando=ce.expando+B.uid++}B.uid=1,B.prototype={cache:function(e){var t=e[this.expando];return t||(t={},$(e)&&(e.nodeType?e[this.expando]=t:Object.defineProperty(e,this.expando,{value:t,configurable:!0}))),t},set:function(e,t,n){var r,i=this.cache(e);if("string"==typeof t)i[F(t)]=n;else for(r in t)i[F(r)]=t[r];return i},get:function(e,t){return void 0===t?this.cache(e):e[this.expando]&&e[this.expando][F(t)]},access:function(e,t,n){return void 0===t||t&&"string"==typeof t&&void 0===n?this.get(e,t):(this.set(e,t,n),void 0!==n?n:t)},remove:function(e,t){var n,r=e[this.expando];if(void 0!==r){if(void 0!==t){n=(t=Array.isArray(t)?t.map(F):(t=F(t))in r?[t]:t.match(D)||[]).length;while(n--)delete r[t[n]]}(void 0===t||ce.isEmptyObject(r))&&(e.nodeType?e[this.expando]=void 0:delete e[this.expando])}},hasData:function(e){var t=e[this.expando];return void 0!==t&&!ce.isEmptyObject(t)}};var _=new B,z=new B,X=/^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,U=/[A-Z]/g;function V(e,t,n){var r,i;if(void 0===n&&1===e.nodeType)if(r="data-"+t.replace(U,"-$&").toLowerCase(),"string"==typeof(n=e.getAttribute(r))){try{n="true"===(i=n)||"false"!==i&&("null"===i?null:i===+i+""?+i:X.test(i)?JSON.parse(i):i)}catch(e){}z.set(e,t,n)}else n=void 0;return n}ce.extend({hasData:function(e){return z.hasData(e)||_.hasData(e)},data:function(e,t,n){return z.access(e,t,n)},removeData:function(e,t){z.remove(e,t)},_data:function(e,t,n){return _.access(e,t,n)},_removeData:function(e,t){_.remove(e,t)}}),ce.fn.extend({data:function(n,e){var t,r,i,o=this[0],a=o&&o.attributes;if(void 0===n){if(this.length&&(i=z.get(o),1===o.nodeType&&!_.get(o,"hasDataAttrs"))){t=a.length;while(t--)a[t]&&0===(r=a[t].name).indexOf("data-")&&(r=F(r.slice(5)),V(o,r,i[r]));_.set(o,"hasDataAttrs",!0)}return i}return"object"==typeof n?this.each(function(){z.set(this,n)}):M(this,function(e){var t;if(o&&void 0===e)return void 0!==(t=z.get(o,n))?t:void 0!==(t=V(o,n))?t:void 0;this.each(function(){z.set(this,n,e)})},null,e,1<arguments.length,null,!0)},removeData:function(e){return this.each(function(){z.remove(this,e)})}}),ce.extend({queue:function(e,t,n){var r;if(e)return t=(t||"fx")+"queue",r=_.get(e,t),n&&(!r||Array.isArray(n)?r=_.access(e,t,ce.makeArray(n)):r.push(n)),r||[]},dequeue:function(e,t){t=t||"fx";var n=ce.queue(e,t),r=n.length,i=n.shift(),o=ce._queueHooks(e,t);"inprogress"===i&&(i=n.shift(),r--),i&&("fx"===t&&n.unshift("inprogress"),delete o.stop,i.call(e,function(){ce.dequeue(e,t)},o)),!r&&o&&o.empty.fire()},_queueHooks:function(e,t){var n=t+"queueHooks";return _.get(e,n)||_.access(e,n,{empty:ce.Callbacks("once memory").add(function(){_.remove(e,[t+"queue",n])})})}}),ce.fn.extend({queue:function(t,n){var e=2;return"string"!=typeof t&&(n=t,t="fx",e--),arguments.length<e?ce.queue(this[0],t):void 0===n?this:this.each(function(){var e=ce.queue(this,t,n);ce._queueHooks(this,t),"fx"===t&&"inprogress"!==e[0]&&ce.dequeue(this,t)})},dequeue:function(e){return this.each(function(){ce.dequeue(this,e)})},clearQueue:function(e){return this.queue(e||"fx",[])},promise:function(e,t){var n,r=1,i=ce.Deferred(),o=this,a=this.length,s=function(){--r||i.resolveWith(o,[o])};"string"!=typeof e&&(t=e,e=void 0),e=e||"fx";while(a--)(n=_.get(o[a],e+"queueHooks"))&&n.empty&&(r++,n.empty.add(s));return s(),i.promise(t)}});var G=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Y=new RegExp("^(?:([+-])=|)("+G+")([a-z%]*)$","i"),Q=["Top","Right","Bottom","Left"],J=C.documentElement,K=function(e){return ce.contains(e.ownerDocument,e)},Z={composed:!0};J.getRootNode&&(K=function(e){return ce.contains(e.ownerDocument,e)||e.getRootNode(Z)===e.ownerDocument});var ee=function(e,t){return"none"===(e=t||e).style.display||""===e.style.display&&K(e)&&"none"===ce.css(e,"display")};function te(e,t,n,r){var i,o,a=20,s=r?function(){return r.cur()}:function(){return ce.css(e,t,"")},u=s(),l=n&&n[3]||(ce.cssNumber[t]?"":"px"),c=e.nodeType&&(ce.cssNumber[t]||"px"!==l&&+u)&&Y.exec(ce.css(e,t));if(c&&c[3]!==l){u/=2,l=l||c[3],c=+u||1;while(a--)ce.style(e,t,c+l),(1-o)*(1-(o=s()/u||.5))<=0&&(a=0),c/=o;c*=2,ce.style(e,t,c+l),n=n||[]}return n&&(c=+c||+u||0,i=n[1]?c+(n[1]+1)*n[2]:+n[2],r&&(r.unit=l,r.start=c,r.end=i)),i}var ne={};function re(e,t){for(var n,r,i,o,a,s,u,l=[],c=0,f=e.length;c<f;c++)(r=e[c]).style&&(n=r.style.display,t?("none"===n&&(l[c]=_.get(r,"display")||null,l[c]||(r.style.display="")),""===r.style.display&&ee(r)&&(l[c]=(u=a=o=void 0,a=(i=r).ownerDocument,s=i.nodeName,(u=ne[s])||(o=a.body.appendChild(a.createElement(s)),u=ce.css(o,"display"),o.parentNode.removeChild(o),"none"===u&&(u="block"),ne[s]=u)))):"none"!==n&&(l[c]="none",_.set(r,"display",n)));for(c=0;c<f;c++)null!=l[c]&&(e[c].style.display=l[c]);return e}ce.fn.extend({show:function(){return re(this,!0)},hide:function(){return re(this)},toggle:function(e){return"boolean"==typeof e?e?this.show():this.hide():this.each(function(){ee(this)?ce(this).show():ce(this).hide()})}});var xe,be,we=/^(?:checkbox|radio)$/i,Te=/<([a-z][^\/\0>\x20\t\r\n\f]*)/i,Ce=/^$|^module$|\/(?:java|ecma)script/i;xe=C.createDocumentFragment().appendChild(C.createElement("div")),(be=C.createElement("input")).setAttribute("type","radio"),be.setAttribute("checked","checked"),be.setAttribute("name","t"),xe.appendChild(be),le.checkClone=xe.cloneNode(!0).cloneNode(!0).lastChild.checked,xe.innerHTML="<textarea>x</textarea>",le.noCloneChecked=!!xe.cloneNode(!0).lastChild.defaultValue,xe.innerHTML="<option></option>",le.option=!!xe.lastChild;var ke={thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]};function Se(e,t){var n;return n="undefined"!=typeof e.getElementsByTagName?e.getElementsByTagName(t||"*"):"undefined"!=typeof e.querySelectorAll?e.querySelectorAll(t||"*"):[],void 0===t||t&&fe(e,t)?ce.merge([e],n):n}function Ee(e,t){for(var n=0,r=e.length;n<r;n++)_.set(e[n],"globalEval",!t||_.get(t[n],"globalEval"))}ke.tbody=ke.tfoot=ke.colgroup=ke.caption=ke.thead,ke.th=ke.td,le.option||(ke.optgroup=ke.option=[1,"<select multiple='multiple'>","</select>"]);var je=/<|&#?\w+;/;function Ae(e,t,n,r,i){for(var o,a,s,u,l,c,f=t.createDocumentFragment(),p=[],d=0,h=e.length;d<h;d++)if((o=e[d])||0===o)if("object"===x(o))ce.merge(p,o.nodeType?[o]:o);else if(je.test(o)){a=a||f.appendChild(t.createElement("div")),s=(Te.exec(o)||["",""])[1].toLowerCase(),u=ke[s]||ke._default,a.innerHTML=u[1]+ce.htmlPrefilter(o)+u[2],c=u[0];while(c--)a=a.lastChild;ce.merge(p,a.childNodes),(a=f.firstChild).textContent=""}else p.push(t.createTextNode(o));f.textContent="",d=0;while(o=p[d++])if(r&&-1<ce.inArray(o,r))i&&i.push(o);else if(l=K(o),a=Se(f.appendChild(o),"script"),l&&Ee(a),n){c=0;while(o=a[c++])Ce.test(o.type||"")&&n.push(o)}return f}var De=/^([^.]*)(?:\.(.+)|)/;function Ne(){return!0}function qe(){return!1}function Le(e,t,n,r,i,o){var a,s;if("object"==typeof t){for(s in"string"!=typeof n&&(r=r||n,n=void 0),t)Le(e,s,n,r,t[s],o);return e}if(null==r&&null==i?(i=n,r=n=void 0):null==i&&("string"==typeof n?(i=r,r=void 0):(i=r,r=n,n=void 0)),!1===i)i=qe;else if(!i)return e;return 1===o&&(a=i,(i=function(e){return ce().off(e),a.apply(this,arguments)}).guid=a.guid||(a.guid=ce.guid++)),e.each(function(){ce.event.add(this,t,i,r,n)})}function He(e,r,t){t?(_.set(e,r,!1),ce.event.add(e,r,{namespace:!1,handler:function(e){var t,n=_.get(this,r);if(1&e.isTrigger&&this[r]){if(n)(ce.event.special[r]||{}).delegateType&&e.stopPropagation();else if(n=ae.call(arguments),_.set(this,r,n),this[r](),t=_.get(this,r),_.set(this,r,!1),n!==t)return e.stopImmediatePropagation(),e.preventDefault(),t}else n&&(_.set(this,r,ce.event.trigger(n[0],n.slice(1),this)),e.stopPropagation(),e.isImmediatePropagationStopped=Ne)}})):void 0===_.get(e,r)&&ce.event.add(e,r,Ne)}ce.event={global:{},add:function(t,e,n,r,i){var o,a,s,u,l,c,f,p,d,h,g,v=_.get(t);if($(t)){n.handler&&(n=(o=n).handler,i=o.selector),i&&ce.find.matchesSelector(J,i),n.guid||(n.guid=ce.guid++),(u=v.events)||(u=v.events=Object.create(null)),(a=v.handle)||(a=v.handle=function(e){return"undefined"!=typeof ce&&ce.event.triggered!==e.type?ce.event.dispatch.apply(t,arguments):void 0}),l=(e=(e||"").match(D)||[""]).length;while(l--)d=g=(s=De.exec(e[l])||[])[1],h=(s[2]||"").split(".").sort(),d&&(f=ce.event.special[d]||{},d=(i?f.delegateType:f.bindType)||d,f=ce.event.special[d]||{},c=ce.extend({type:d,origType:g,data:r,handler:n,guid:n.guid,selector:i,needsContext:i&&ce.expr.match.needsContext.test(i),namespace:h.join(".")},o),(p=u[d])||((p=u[d]=[]).delegateCount=0,f.setup&&!1!==f.setup.call(t,r,h,a)||t.addEventListener&&t.addEventListener(d,a)),f.add&&(f.add.call(t,c),c.handler.guid||(c.handler.guid=n.guid)),i?p.splice(p.delegateCount++,0,c):p.push(c),ce.event.global[d]=!0)}},remove:function(e,t,n,r,i){var o,a,s,u,l,c,f,p,d,h,g,v=_.hasData(e)&&_.get(e);if(v&&(u=v.events)){l=(t=(t||"").match(D)||[""]).length;while(l--)if(d=g=(s=De.exec(t[l])||[])[1],h=(s[2]||"").split(".").sort(),d){f=ce.event.special[d]||{},p=u[d=(r?f.delegateType:f.bindType)||d]||[],s=s[2]&&new RegExp("(^|\\.)"+h.join("\\.(?:.*\\.|)")+"(\\.|$)"),a=o=p.length;while(o--)c=p[o],!i&&g!==c.origType||n&&n.guid!==c.guid||s&&!s.test(c.namespace)||r&&r!==c.selector&&("**"!==r||!c.selector)||(p.splice(o,1),c.selector&&p.delegateCount--,f.remove&&f.remove.call(e,c));a&&!p.length&&(f.teardown&&!1!==f.teardown.call(e,h,v.handle)||ce.removeEvent(e,d,v.handle),delete u[d])}else for(d in u)ce.event.remove(e,d+t[l],n,r,!0);ce.isEmptyObject(u)&&_.remove(e,"handle events")}},dispatch:function(e){var t,n,r,i,o,a,s=new Array(arguments.length),u=ce.event.fix(e),l=(_.get(this,"events")||Object.create(null))[u.type]||[],c=ce.event.special[u.type]||{};for(s[0]=u,t=1;t<arguments.length;t++)s[t]=arguments[t];if(u.delegateTarget=this,!c.preDispatch||!1!==c.preDispatch.call(this,u)){a=ce.event.handlers.call(this,u,l),t=0;while((i=a[t++])&&!u.isPropagationStopped()){u.currentTarget=i.elem,n=0;while((o=i.handlers[n++])&&!u.isImmediatePropagationStopped())u.rnamespace&&!1!==o.namespace&&!u.rnamespace.test(o.namespace)||(u.handleObj=o,u.data=o.data,void 0!==(r=((ce.event.special[o.origType]||{}).handle||o.handler).apply(i.elem,s))&&!1===(u.result=r)&&(u.preventDefault(),u.stopPropagation()))}return c.postDispatch&&c.postDispatch.call(this,u),u.result}},handlers:function(e,t){var n,r,i,o,a,s=[],u=t.delegateCount,l=e.target;if(u&&l.nodeType&&!("click"===e.type&&1<=e.button))for(;l!==this;l=l.parentNode||this)if(1===l.nodeType&&("click"!==e.type||!0!==l.disabled)){for(o=[],a={},n=0;n<u;n++)void 0===a[i=(r=t[n]).selector+" "]&&(a[i]=r.needsContext?-1<ce(i,this).index(l):ce.find(i,this,null,[l]).length),a[i]&&o.push(r);o.length&&s.push({elem:l,handlers:o})}return l=this,u<t.length&&s.push({elem:l,handlers:t.slice(u)}),s},addProp:function(t,e){Object.defineProperty(ce.Event.prototype,t,{enumerable:!0,configurable:!0,get:v(e)?function(){if(this.originalEvent)return e(this.originalEvent)}:function(){if(this.originalEvent)return this.originalEvent[t]},set:function(e){Object.defineProperty(this,t,{enumerable:!0,configurable:!0,writable:!0,value:e})}})},fix:function(e){return e[ce.expando]?e:new ce.Event(e)},special:{load:{noBubble:!0},click:{setup:function(e){var t=this||e;return we.test(t.type)&&t.click&&fe(t,"input")&&He(t,"click",!0),!1},trigger:function(e){var t=this||e;return we.test(t.type)&&t.click&&fe(t,"input")&&He(t,"click"),!0},_default:function(e){var t=e.target;return we.test(t.type)&&t.click&&fe(t,"input")&&_.get(t,"click")||fe(t,"a")}},beforeunload:{postDispatch:function(e){void 0!==e.result&&e.originalEvent&&(e.originalEvent.returnValue=e.result)}}}},ce.removeEvent=function(e,t,n){e.removeEventListener&&e.removeEventListener(t,n)},ce.Event=function(e,t){if(!(this instanceof ce.Event))return new ce.Event(e,t);e&&e.type?(this.originalEvent=e,this.type=e.type,this.isDefaultPrevented=e.defaultPrevented||void 0===e.defaultPrevented&&!1===e.returnValue?Ne:qe,this.target=e.target&&3===e.target.nodeType?e.target.parentNode:e.target,this.currentTarget=e.currentTarget,this.relatedTarget=e.relatedTarget):this.type=e,t&&ce.extend(this,t),this.timeStamp=e&&e.timeStamp||Date.now(),this[ce.expando]=!0},ce.Event.prototype={constructor:ce.Event,isDefaultPrevented:qe,isPropagationStopped:qe,isImmediatePropagationStopped:qe,isSimulated:!1,preventDefault:function(){var e=this.originalEvent;this.isDefaultPrevented=Ne,e&&!this.isSimulated&&e.preventDefault()},stopPropagation:function(){var e=this.originalEvent;this.isPropagationStopped=Ne,e&&!this.isSimulated&&e.stopPropagation()},stopImmediatePropagation:function(){var e=this.originalEvent;this.isImmediatePropagationStopped=Ne,e&&!this.isSimulated&&e.stopImmediatePropagation(),this.stopPropagation()}},ce.each({altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,code:!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:!0},ce.event.addProp),ce.each({focus:"focusin",blur:"focusout"},function(r,i){function o(e){if(C.documentMode){var t=_.get(this,"handle"),n=ce.event.fix(e);n.type="focusin"===e.type?"focus":"blur",n.isSimulated=!0,t(e),n.target===n.currentTarget&&t(n)}else ce.event.simulate(i,e.target,ce.event.fix(e))}ce.event.special[r]={setup:function(){var e;if(He(this,r,!0),!C.documentMode)return!1;(e=_.get(this,i))||this.addEventListener(i,o),_.set(this,i,(e||0)+1)},trigger:function(){return He(this,r),!0},teardown:function(){var e;if(!C.documentMode)return!1;(e=_.get(this,i)-1)?_.set(this,i,e):(this.removeEventListener(i,o),_.remove(this,i))},_default:function(e){return _.get(e.target,r)},delegateType:i},ce.event.special[i]={setup:function(){var e=this.ownerDocument||this.document||this,t=C.documentMode?this:e,n=_.get(t,i);n||(C.documentMode?this.addEventListener(i,o):e.addEventListener(r,o,!0)),_.set(t,i,(n||0)+1)},teardown:function(){var e=this.ownerDocument||this.document||this,t=C.documentMode?this:e,n=_.get(t,i)-1;n?_.set(t,i,n):(C.documentMode?this.removeEventListener(i,o):e.removeEventListener(r,o,!0),_.remove(t,i))}}}),ce.each({mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"},function(e,i){ce.event.special[e]={delegateType:i,bindType:i,handle:function(e){var t,n=e.relatedTarget,r=e.handleObj;return n&&(n===this||ce.contains(this,n))||(e.type=r.origType,t=r.handler.apply(this,arguments),e.type=i),t}}}),ce.fn.extend({on:function(e,t,n,r){return Le(this,e,t,n,r)},one:function(e,t,n,r){return Le(this,e,t,n,r,1)},off:function(e,t,n){var r,i;if(e&&e.preventDefault&&e.handleObj)return r=e.handleObj,ce(e.delegateTarget).off(r.namespace?r.origType+"."+r.namespace:r.origType,r.selector,r.handler),this;if("object"==typeof e){for(i in e)this.off(i,t,e[i]);return this}return!1!==t&&"function"!=typeof t||(n=t,t=void 0),!1===n&&(n=qe),this.each(function(){ce.event.remove(this,e,n,t)})}});var Oe=/<script|<style|<link/i,Pe=/checked\s*(?:[^=]|=\s*.checked.)/i,Me=/^\s*<!\[CDATA\[|\]\]>\s*$/g;function Re(e,t){return fe(e,"table")&&fe(11!==t.nodeType?t:t.firstChild,"tr")&&ce(e).children("tbody")[0]||e}function Ie(e){return e.type=(null!==e.getAttribute("type"))+"/"+e.type,e}function We(e){return"true/"===(e.type||"").slice(0,5)?e.type=e.type.slice(5):e.removeAttribute("type"),e}function Fe(e,t){var n,r,i,o,a,s;if(1===t.nodeType){if(_.hasData(e)&&(s=_.get(e).events))for(i in _.remove(t,"handle events"),s)for(n=0,r=s[i].length;n<r;n++)ce.event.add(t,i,s[i][n]);z.hasData(e)&&(o=z.access(e),a=ce.extend({},o),z.set(t,a))}}function $e(n,r,i,o){r=g(r);var e,t,a,s,u,l,c=0,f=n.length,p=f-1,d=r[0],h=v(d);if(h||1<f&&"string"==typeof d&&!le.checkClone&&Pe.test(d))return n.each(function(e){var t=n.eq(e);h&&(r[0]=d.call(this,e,t.html())),$e(t,r,i,o)});if(f&&(t=(e=Ae(r,n[0].ownerDocument,!1,n,o)).firstChild,1===e.childNodes.length&&(e=t),t||o)){for(s=(a=ce.map(Se(e,"script"),Ie)).length;c<f;c++)u=e,c!==p&&(u=ce.clone(u,!0,!0),s&&ce.merge(a,Se(u,"script"))),i.call(n[c],u,c);if(s)for(l=a[a.length-1].ownerDocument,ce.map(a,We),c=0;c<s;c++)u=a[c],Ce.test(u.type||"")&&!_.access(u,"globalEval")&&ce.contains(l,u)&&(u.src&&"module"!==(u.type||"").toLowerCase()?ce._evalUrl&&!u.noModule&&ce._evalUrl(u.src,{nonce:u.nonce||u.getAttribute("nonce")},l):m(u.textContent.replace(Me,""),u,l))}return n}function Be(e,t,n){for(var r,i=t?ce.filter(t,e):e,o=0;null!=(r=i[o]);o++)n||1!==r.nodeType||ce.cleanData(Se(r)),r.parentNode&&(n&&K(r)&&Ee(Se(r,"script")),r.parentNode.removeChild(r));return e}ce.extend({htmlPrefilter:function(e){return e},clone:function(e,t,n){var r,i,o,a,s,u,l,c=e.cloneNode(!0),f=K(e);if(!(le.noCloneChecked||1!==e.nodeType&&11!==e.nodeType||ce.isXMLDoc(e)))for(a=Se(c),r=0,i=(o=Se(e)).length;r<i;r++)s=o[r],u=a[r],void 0,"input"===(l=u.nodeName.toLowerCase())&&we.test(s.type)?u.checked=s.checked:"input"!==l&&"textarea"!==l||(u.defaultValue=s.defaultValue);if(t)if(n)for(o=o||Se(e),a=a||Se(c),r=0,i=o.length;r<i;r++)Fe(o[r],a[r]);else Fe(e,c);return 0<(a=Se(c,"script")).length&&Ee(a,!f&&Se(e,"script")),c},cleanData:function(e){for(var t,n,r,i=ce.event.special,o=0;void 0!==(n=e[o]);o++)if($(n)){if(t=n[_.expando]){if(t.events)for(r in t.events)i[r]?ce.event.remove(n,r):ce.removeEvent(n,r,t.handle);n[_.expando]=void 0}n[z.expando]&&(n[z.expando]=void 0)}}}),ce.fn.extend({detach:function(e){return Be(this,e,!0)},remove:function(e){return Be(this,e)},text:function(e){return M(this,function(e){return void 0===e?ce.text(this):this.empty().each(function(){1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=e)})},null,e,arguments.length)},append:function(){return $e(this,arguments,function(e){1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||Re(this,e).appendChild(e)})},prepend:function(){return $e(this,arguments,function(e){if(1===this.nodeType||11===this.nodeType||9===this.nodeType){var t=Re(this,e);t.insertBefore(e,t.firstChild)}})},before:function(){return $e(this,arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this)})},after:function(){return $e(this,arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this.nextSibling)})},empty:function(){for(var e,t=0;null!=(e=this[t]);t++)1===e.nodeType&&(ce.cleanData(Se(e,!1)),e.textContent="");return this},clone:function(e,t){return e=null!=e&&e,t=null==t?e:t,this.map(function(){return ce.clone(this,e,t)})},html:function(e){return M(this,function(e){var t=this[0]||{},n=0,r=this.length;if(void 0===e&&1===t.nodeType)return t.innerHTML;if("string"==typeof e&&!Oe.test(e)&&!ke[(Te.exec(e)||["",""])[1].toLowerCase()]){e=ce.htmlPrefilter(e);try{for(;n<r;n++)1===(t=this[n]||{}).nodeType&&(ce.cleanData(Se(t,!1)),t.innerHTML=e);t=0}catch(e){}}t&&this.empty().append(e)},null,e,arguments.length)},replaceWith:function(){var n=[];return $e(this,arguments,function(e){var t=this.parentNode;ce.inArray(this,n)<0&&(ce.cleanData(Se(this)),t&&t.replaceChild(e,this))},n)}}),ce.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(e,a){ce.fn[e]=function(e){for(var t,n=[],r=ce(e),i=r.length-1,o=0;o<=i;o++)t=o===i?this:this.clone(!0),ce(r[o])[a](t),s.apply(n,t.get());return this.pushStack(n)}});var _e=new RegExp("^("+G+")(?!px)[a-z%]+$","i"),ze=/^--/,Xe=function(e){var t=e.ownerDocument.defaultView;return t&&t.opener||(t=ie),t.getComputedStyle(e)},Ue=function(e,t,n){var r,i,o={};for(i in t)o[i]=e.style[i],e.style[i]=t[i];for(i in r=n.call(e),t)e.style[i]=o[i];return r},Ve=new RegExp(Q.join("|"),"i");function Ge(e,t,n){var r,i,o,a,s=ze.test(t),u=e.style;return(n=n||Xe(e))&&(a=n.getPropertyValue(t)||n[t],s&&a&&(a=a.replace(ve,"$1")||void 0),""!==a||K(e)||(a=ce.style(e,t)),!le.pixelBoxStyles()&&_e.test(a)&&Ve.test(t)&&(r=u.width,i=u.minWidth,o=u.maxWidth,u.minWidth=u.maxWidth=u.width=a,a=n.width,u.width=r,u.minWidth=i,u.maxWidth=o)),void 0!==a?a+"":a}function Ye(e,t){return{get:function(){if(!e())return(this.get=t).apply(this,arguments);delete this.get}}}!function(){function e(){if(l){u.style.cssText="position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",l.style.cssText="position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",J.appendChild(u).appendChild(l);var e=ie.getComputedStyle(l);n="1%"!==e.top,s=12===t(e.marginLeft),l.style.right="60%",o=36===t(e.right),r=36===t(e.width),l.style.position="absolute",i=12===t(l.offsetWidth/3),J.removeChild(u),l=null}}function t(e){return Math.round(parseFloat(e))}var n,r,i,o,a,s,u=C.createElement("div"),l=C.createElement("div");l.style&&(l.style.backgroundClip="content-box",l.cloneNode(!0).style.backgroundClip="",le.clearCloneStyle="content-box"===l.style.backgroundClip,ce.extend(le,{boxSizingReliable:function(){return e(),r},pixelBoxStyles:function(){return e(),o},pixelPosition:function(){return e(),n},reliableMarginLeft:function(){return e(),s},scrollboxSize:function(){return e(),i},reliableTrDimensions:function(){var e,t,n,r;return null==a&&(e=C.createElement("table"),t=C.createElement("tr"),n=C.createElement("div"),e.style.cssText="position:absolute;left:-11111px;border-collapse:separate",t.style.cssText="box-sizing:content-box;border:1px solid",t.style.height="1px",n.style.height="9px",n.style.display="block",J.appendChild(e).appendChild(t).appendChild(n),r=ie.getComputedStyle(t),a=parseInt(r.height,10)+parseInt(r.borderTopWidth,10)+parseInt(r.borderBottomWidth,10)===t.offsetHeight,J.removeChild(e)),a}}))}();var Qe=["Webkit","Moz","ms"],Je=C.createElement("div").style,Ke={};function Ze(e){var t=ce.cssProps[e]||Ke[e];return t||(e in Je?e:Ke[e]=function(e){var t=e[0].toUpperCase()+e.slice(1),n=Qe.length;while(n--)if((e=Qe[n]+t)in Je)return e}(e)||e)}var et=/^(none|table(?!-c[ea]).+)/,tt={position:"absolute",visibility:"hidden",display:"block"},nt={letterSpacing:"0",fontWeight:"400"};function rt(e,t,n){var r=Y.exec(t);return r?Math.max(0,r[2]-(n||0))+(r[3]||"px"):t}function it(e,t,n,r,i,o){var a="width"===t?1:0,s=0,u=0,l=0;if(n===(r?"border":"content"))return 0;for(;a<4;a+=2)"margin"===n&&(l+=ce.css(e,n+Q[a],!0,i)),r?("content"===n&&(u-=ce.css(e,"padding"+Q[a],!0,i)),"margin"!==n&&(u-=ce.css(e,"border"+Q[a]+"Width",!0,i))):(u+=ce.css(e,"padding"+Q[a],!0,i),"padding"!==n?u+=ce.css(e,"border"+Q[a]+"Width",!0,i):s+=ce.css(e,"border"+Q[a]+"Width",!0,i));return!r&&0<=o&&(u+=Math.max(0,Math.ceil(e["offset"+t[0].toUpperCase()+t.slice(1)]-o-u-s-.5))||0),u+l}function ot(e,t,n){var r=Xe(e),i=(!le.boxSizingReliable()||n)&&"border-box"===ce.css(e,"boxSizing",!1,r),o=i,a=Ge(e,t,r),s="offset"+t[0].toUpperCase()+t.slice(1);if(_e.test(a)){if(!n)return a;a="auto"}return(!le.boxSizingReliable()&&i||!le.reliableTrDimensions()&&fe(e,"tr")||"auto"===a||!parseFloat(a)&&"inline"===ce.css(e,"display",!1,r))&&e.getClientRects().length&&(i="border-box"===ce.css(e,"boxSizing",!1,r),(o=s in e)&&(a=e[s])),(a=parseFloat(a)||0)+it(e,t,n||(i?"border":"content"),o,r,a)+"px"}function at(e,t,n,r,i){return new at.prototype.init(e,t,n,r,i)}ce.extend({cssHooks:{opacity:{get:function(e,t){if(t){var n=Ge(e,"opacity");return""===n?"1":n}}}},cssNumber:{animationIterationCount:!0,aspectRatio:!0,borderImageSlice:!0,columnCount:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,gridArea:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnStart:!0,gridRow:!0,gridRowEnd:!0,gridRowStart:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,scale:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeMiterlimit:!0,strokeOpacity:!0},cssProps:{},style:function(e,t,n,r){if(e&&3!==e.nodeType&&8!==e.nodeType&&e.style){var i,o,a,s=F(t),u=ze.test(t),l=e.style;if(u||(t=Ze(s)),a=ce.cssHooks[t]||ce.cssHooks[s],void 0===n)return a&&"get"in a&&void 0!==(i=a.get(e,!1,r))?i:l[t];"string"===(o=typeof n)&&(i=Y.exec(n))&&i[1]&&(n=te(e,t,i),o="number"),null!=n&&n==n&&("number"!==o||u||(n+=i&&i[3]||(ce.cssNumber[s]?"":"px")),le.clearCloneStyle||""!==n||0!==t.indexOf("background")||(l[t]="inherit"),a&&"set"in a&&void 0===(n=a.set(e,n,r))||(u?l.setProperty(t,n):l[t]=n))}},css:function(e,t,n,r){var i,o,a,s=F(t);return ze.test(t)||(t=Ze(s)),(a=ce.cssHooks[t]||ce.cssHooks[s])&&"get"in a&&(i=a.get(e,!0,n)),void 0===i&&(i=Ge(e,t,r)),"normal"===i&&t in nt&&(i=nt[t]),""===n||n?(o=parseFloat(i),!0===n||isFinite(o)?o||0:i):i}}),ce.each(["height","width"],function(e,u){ce.cssHooks[u]={get:function(e,t,n){if(t)return!et.test(ce.css(e,"display"))||e.getClientRects().length&&e.getBoundingClientRect().width?ot(e,u,n):Ue(e,tt,function(){return ot(e,u,n)})},set:function(e,t,n){var r,i=Xe(e),o=!le.scrollboxSize()&&"absolute"===i.position,a=(o||n)&&"border-box"===ce.css(e,"boxSizing",!1,i),s=n?it(e,u,n,a,i):0;return a&&o&&(s-=Math.ceil(e["offset"+u[0].toUpperCase()+u.slice(1)]-parseFloat(i[u])-it(e,u,"border",!1,i)-.5)),s&&(r=Y.exec(t))&&"px"!==(r[3]||"px")&&(e.style[u]=t,t=ce.css(e,u)),rt(0,t,s)}}}),ce.cssHooks.marginLeft=Ye(le.reliableMarginLeft,function(e,t){if(t)return(parseFloat(Ge(e,"marginLeft"))||e.getBoundingClientRect().left-Ue(e,{marginLeft:0},function(){return e.getBoundingClientRect().left}))+"px"}),ce.each({margin:"",padding:"",border:"Width"},function(i,o){ce.cssHooks[i+o]={expand:function(e){for(var t=0,n={},r="string"==typeof e?e.split(" "):[e];t<4;t++)n[i+Q[t]+o]=r[t]||r[t-2]||r[0];return n}},"margin"!==i&&(ce.cssHooks[i+o].set=rt)}),ce.fn.extend({css:function(e,t){return M(this,function(e,t,n){var r,i,o={},a=0;if(Array.isArray(t)){for(r=Xe(e),i=t.length;a<i;a++)o[t[a]]=ce.css(e,t[a],!1,r);return o}return void 0!==n?ce.style(e,t,n):ce.css(e,t)},e,t,1<arguments.length)}}),((ce.Tween=at).prototype={constructor:at,init:function(e,t,n,r,i,o){this.elem=e,this.prop=n,this.easing=i||ce.easing._default,this.options=t,this.start=this.now=this.cur(),this.end=r,this.unit=o||(ce.cssNumber[n]?"":"px")},cur:function(){var e=at.propHooks[this.prop];return e&&e.get?e.get(this):at.propHooks._default.get(this)},run:function(e){var t,n=at.propHooks[this.prop];return this.options.duration?this.pos=t=ce.easing[this.easing](e,this.options.duration*e,0,1,this.options.duration):this.pos=t=e,this.now=(this.end-this.start)*t+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),n&&n.set?n.set(this):at.propHooks._default.set(this),this}}).init.prototype=at.prototype,(at.propHooks={_default:{get:function(e){var t;return 1!==e.elem.nodeType||null!=e.elem[e.prop]&&null==e.elem.style[e.prop]?e.elem[e.prop]:(t=ce.css(e.elem,e.prop,""))&&"auto"!==t?t:0},set:function(e){ce.fx.step[e.prop]?ce.fx.step[e.prop](e):1!==e.elem.nodeType||!ce.cssHooks[e.prop]&&null==e.elem.style[Ze(e.prop)]?e.elem[e.prop]=e.now:ce.style(e.elem,e.prop,e.now+e.unit)}}}).scrollTop=at.propHooks.scrollLeft={set:function(e){e.elem.nodeType&&e.elem.parentNode&&(e.elem[e.prop]=e.now)}},ce.easing={linear:function(e){return e},swing:function(e){return.5-Math.cos(e*Math.PI)/2},_default:"swing"},ce.fx=at.prototype.init,ce.fx.step={};var st,ut,lt,ct,ft=/^(?:toggle|show|hide)$/,pt=/queueHooks$/;function dt(){ut&&(!1===C.hidden&&ie.requestAnimationFrame?ie.requestAnimationFrame(dt):ie.setTimeout(dt,ce.fx.interval),ce.fx.tick())}function ht(){return ie.setTimeout(function(){st=void 0}),st=Date.now()}function gt(e,t){var n,r=0,i={height:e};for(t=t?1:0;r<4;r+=2-t)i["margin"+(n=Q[r])]=i["padding"+n]=e;return t&&(i.opacity=i.width=e),i}function vt(e,t,n){for(var r,i=(yt.tweeners[t]||[]).concat(yt.tweeners["*"]),o=0,a=i.length;o<a;o++)if(r=i[o].call(n,t,e))return r}function yt(o,e,t){var n,a,r=0,i=yt.prefilters.length,s=ce.Deferred().always(function(){delete u.elem}),u=function(){if(a)return!1;for(var e=st||ht(),t=Math.max(0,l.startTime+l.duration-e),n=1-(t/l.duration||0),r=0,i=l.tweens.length;r<i;r++)l.tweens[r].run(n);return s.notifyWith(o,[l,n,t]),n<1&&i?t:(i||s.notifyWith(o,[l,1,0]),s.resolveWith(o,[l]),!1)},l=s.promise({elem:o,props:ce.extend({},e),opts:ce.extend(!0,{specialEasing:{},easing:ce.easing._default},t),originalProperties:e,originalOptions:t,startTime:st||ht(),duration:t.duration,tweens:[],createTween:function(e,t){var n=ce.Tween(o,l.opts,e,t,l.opts.specialEasing[e]||l.opts.easing);return l.tweens.push(n),n},stop:function(e){var t=0,n=e?l.tweens.length:0;if(a)return this;for(a=!0;t<n;t++)l.tweens[t].run(1);return e?(s.notifyWith(o,[l,1,0]),s.resolveWith(o,[l,e])):s.rejectWith(o,[l,e]),this}}),c=l.props;for(!function(e,t){var n,r,i,o,a;for(n in e)if(i=t[r=F(n)],o=e[n],Array.isArray(o)&&(i=o[1],o=e[n]=o[0]),n!==r&&(e[r]=o,delete e[n]),(a=ce.cssHooks[r])&&"expand"in a)for(n in o=a.expand(o),delete e[r],o)n in e||(e[n]=o[n],t[n]=i);else t[r]=i}(c,l.opts.specialEasing);r<i;r++)if(n=yt.prefilters[r].call(l,o,c,l.opts))return v(n.stop)&&(ce._queueHooks(l.elem,l.opts.queue).stop=n.stop.bind(n)),n;return ce.map(c,vt,l),v(l.opts.start)&&l.opts.start.call(o,l),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always),ce.fx.timer(ce.extend(u,{elem:o,anim:l,queue:l.opts.queue})),l}ce.Animation=ce.extend(yt,{tweeners:{"*":[function(e,t){var n=this.createTween(e,t);return te(n.elem,e,Y.exec(t),n),n}]},tweener:function(e,t){v(e)?(t=e,e=["*"]):e=e.match(D);for(var n,r=0,i=e.length;r<i;r++)n=e[r],yt.tweeners[n]=yt.tweeners[n]||[],yt.tweeners[n].unshift(t)},prefilters:[function(e,t,n){var r,i,o,a,s,u,l,c,f="width"in t||"height"in t,p=this,d={},h=e.style,g=e.nodeType&&ee(e),v=_.get(e,"fxshow");for(r in n.queue||(null==(a=ce._queueHooks(e,"fx")).unqueued&&(a.unqueued=0,s=a.empty.fire,a.empty.fire=function(){a.unqueued||s()}),a.unqueued++,p.always(function(){p.always(function(){a.unqueued--,ce.queue(e,"fx").length||a.empty.fire()})})),t)if(i=t[r],ft.test(i)){if(delete t[r],o=o||"toggle"===i,i===(g?"hide":"show")){if("show"!==i||!v||void 0===v[r])continue;g=!0}d[r]=v&&v[r]||ce.style(e,r)}if((u=!ce.isEmptyObject(t))||!ce.isEmptyObject(d))for(r in f&&1===e.nodeType&&(n.overflow=[h.overflow,h.overflowX,h.overflowY],null==(l=v&&v.display)&&(l=_.get(e,"display")),"none"===(c=ce.css(e,"display"))&&(l?c=l:(re([e],!0),l=e.style.display||l,c=ce.css(e,"display"),re([e]))),("inline"===c||"inline-block"===c&&null!=l)&&"none"===ce.css(e,"float")&&(u||(p.done(function(){h.display=l}),null==l&&(c=h.display,l="none"===c?"":c)),h.display="inline-block")),n.overflow&&(h.overflow="hidden",p.always(function(){h.overflow=n.overflow[0],h.overflowX=n.overflow[1],h.overflowY=n.overflow[2]})),u=!1,d)u||(v?"hidden"in v&&(g=v.hidden):v=_.access(e,"fxshow",{display:l}),o&&(v.hidden=!g),g&&re([e],!0),p.done(function(){for(r in g||re([e]),_.remove(e,"fxshow"),d)ce.style(e,r,d[r])})),u=vt(g?v[r]:0,r,p),r in v||(v[r]=u.start,g&&(u.end=u.start,u.start=0))}],prefilter:function(e,t){t?yt.prefilters.unshift(e):yt.prefilters.push(e)}}),ce.speed=function(e,t,n){var r=e&&"object"==typeof e?ce.extend({},e):{complete:n||!n&&t||v(e)&&e,duration:e,easing:n&&t||t&&!v(t)&&t};return ce.fx.off?r.duration=0:"number"!=typeof r.duration&&(r.duration in ce.fx.speeds?r.duration=ce.fx.speeds[r.duration]:r.duration=ce.fx.speeds._default),null!=r.queue&&!0!==r.queue||(r.queue="fx"),r.old=r.complete,r.complete=function(){v(r.old)&&r.old.call(this),r.queue&&ce.dequeue(this,r.queue)},r},ce.fn.extend({fadeTo:function(e,t,n,r){return this.filter(ee).css("opacity",0).show().end().animate({opacity:t},e,n,r)},animate:function(t,e,n,r){var i=ce.isEmptyObject(t),o=ce.speed(e,n,r),a=function(){var e=yt(this,ce.extend({},t),o);(i||_.get(this,"finish"))&&e.stop(!0)};return a.finish=a,i||!1===o.queue?this.each(a):this.queue(o.queue,a)},stop:function(i,e,o){var a=function(e){var t=e.stop;delete e.stop,t(o)};return"string"!=typeof i&&(o=e,e=i,i=void 0),e&&this.queue(i||"fx",[]),this.each(function(){var e=!0,t=null!=i&&i+"queueHooks",n=ce.timers,r=_.get(this);if(t)r[t]&&r[t].stop&&a(r[t]);else for(t in r)r[t]&&r[t].stop&&pt.test(t)&&a(r[t]);for(t=n.length;t--;)n[t].elem!==this||null!=i&&n[t].queue!==i||(n[t].anim.stop(o),e=!1,n.splice(t,1));!e&&o||ce.dequeue(this,i)})},finish:function(a){return!1!==a&&(a=a||"fx"),this.each(function(){var e,t=_.get(this),n=t[a+"queue"],r=t[a+"queueHooks"],i=ce.timers,o=n?n.length:0;for(t.finish=!0,ce.queue(this,a,[]),r&&r.stop&&r.stop.call(this,!0),e=i.length;e--;)i[e].elem===this&&i[e].queue===a&&(i[e].anim.stop(!0),i.splice(e,1));for(e=0;e<o;e++)n[e]&&n[e].finish&&n[e].finish.call(this);delete t.finish})}}),ce.each(["toggle","show","hide"],function(e,r){var i=ce.fn[r];ce.fn[r]=function(e,t,n){return null==e||"boolean"==typeof e?i.apply(this,arguments):this.animate(gt(r,!0),e,t,n)}}),ce.each({slideDown:gt("show"),slideUp:gt("hide"),slideToggle:gt("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(e,r){ce.fn[e]=function(e,t,n){return this.animate(r,e,t,n)}}),ce.timers=[],ce.fx.tick=function(){var e,t=0,n=ce.timers;for(st=Date.now();t<n.length;t++)(e=n[t])()||n[t]!==e||n.splice(t--,1);n.length||ce.fx.stop(),st=void 0},ce.fx.timer=function(e){ce.timers.push(e),ce.fx.start()},ce.fx.interval=13,ce.fx.start=function(){ut||(ut=!0,dt())},ce.fx.stop=function(){ut=null},ce.fx.speeds={slow:600,fast:200,_default:400},ce.fn.delay=function(r,e){return r=ce.fx&&ce.fx.speeds[r]||r,e=e||"fx",this.queue(e,function(e,t){var n=ie.setTimeout(e,r);t.stop=function(){ie.clearTimeout(n)}})},lt=C.createElement("input"),ct=C.createElement("select").appendChild(C.createElement("option")),lt.type="checkbox",le.checkOn=""!==lt.value,le.optSelected=ct.selected,(lt=C.createElement("input")).value="t",lt.type="radio",le.radioValue="t"===lt.value;var mt,xt=ce.expr.attrHandle;ce.fn.extend({attr:function(e,t){return M(this,ce.attr,e,t,1<arguments.length)},removeAttr:function(e){return this.each(function(){ce.removeAttr(this,e)})}}),ce.extend({attr:function(e,t,n){var r,i,o=e.nodeType;if(3!==o&&8!==o&&2!==o)return"undefined"==typeof e.getAttribute?ce.prop(e,t,n):(1===o&&ce.isXMLDoc(e)||(i=ce.attrHooks[t.toLowerCase()]||(ce.expr.match.bool.test(t)?mt:void 0)),void 0!==n?null===n?void ce.removeAttr(e,t):i&&"set"in i&&void 0!==(r=i.set(e,n,t))?r:(e.setAttribute(t,n+""),n):i&&"get"in i&&null!==(r=i.get(e,t))?r:null==(r=ce.find.attr(e,t))?void 0:r)},attrHooks:{type:{set:function(e,t){if(!le.radioValue&&"radio"===t&&fe(e,"input")){var n=e.value;return e.setAttribute("type",t),n&&(e.value=n),t}}}},removeAttr:function(e,t){var n,r=0,i=t&&t.match(D);if(i&&1===e.nodeType)while(n=i[r++])e.removeAttribute(n)}}),mt={set:function(e,t,n){return!1===t?ce.removeAttr(e,n):e.setAttribute(n,n),n}},ce.each(ce.expr.match.bool.source.match(/\w+/g),function(e,t){var a=xt[t]||ce.find.attr;xt[t]=function(e,t,n){var r,i,o=t.toLowerCase();return n||(i=xt[o],xt[o]=r,r=null!=a(e,t,n)?o:null,xt[o]=i),r}});var bt=/^(?:input|select|textarea|button)$/i,wt=/^(?:a|area)$/i;function Tt(e){return(e.match(D)||[]).join(" ")}function Ct(e){return e.getAttribute&&e.getAttribute("class")||""}function kt(e){return Array.isArray(e)?e:"string"==typeof e&&e.match(D)||[]}ce.fn.extend({prop:function(e,t){return M(this,ce.prop,e,t,1<arguments.length)},removeProp:function(e){return this.each(function(){delete this[ce.propFix[e]||e]})}}),ce.extend({prop:function(e,t,n){var r,i,o=e.nodeType;if(3!==o&&8!==o&&2!==o)return 1===o&&ce.isXMLDoc(e)||(t=ce.propFix[t]||t,i=ce.propHooks[t]),void 0!==n?i&&"set"in i&&void 0!==(r=i.set(e,n,t))?r:e[t]=n:i&&"get"in i&&null!==(r=i.get(e,t))?r:e[t]},propHooks:{tabIndex:{get:function(e){var t=ce.find.attr(e,"tabindex");return t?parseInt(t,10):bt.test(e.nodeName)||wt.test(e.nodeName)&&e.href?0:-1}}},propFix:{"for":"htmlFor","class":"className"}}),le.optSelected||(ce.propHooks.selected={get:function(e){var t=e.parentNode;return t&&t.parentNode&&t.parentNode.selectedIndex,null},set:function(e){var t=e.parentNode;t&&(t.selectedIndex,t.parentNode&&t.parentNode.selectedIndex)}}),ce.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){ce.propFix[this.toLowerCase()]=this}),ce.fn.extend({addClass:function(t){var e,n,r,i,o,a;return v(t)?this.each(function(e){ce(this).addClass(t.call(this,e,Ct(this)))}):(e=kt(t)).length?this.each(function(){if(r=Ct(this),n=1===this.nodeType&&" "+Tt(r)+" "){for(o=0;o<e.length;o++)i=e[o],n.indexOf(" "+i+" ")<0&&(n+=i+" ");a=Tt(n),r!==a&&this.setAttribute("class",a)}}):this},removeClass:function(t){var e,n,r,i,o,a;return v(t)?this.each(function(e){ce(this).removeClass(t.call(this,e,Ct(this)))}):arguments.length?(e=kt(t)).length?this.each(function(){if(r=Ct(this),n=1===this.nodeType&&" "+Tt(r)+" "){for(o=0;o<e.length;o++){i=e[o];while(-1<n.indexOf(" "+i+" "))n=n.replace(" "+i+" "," ")}a=Tt(n),r!==a&&this.setAttribute("class",a)}}):this:this.attr("class","")},toggleClass:function(t,n){var e,r,i,o,a=typeof t,s="string"===a||Array.isArray(t);return v(t)?this.each(function(e){ce(this).toggleClass(t.call(this,e,Ct(this),n),n)}):"boolean"==typeof n&&s?n?this.addClass(t):this.removeClass(t):(e=kt(t),this.each(function(){if(s)for(o=ce(this),i=0;i<e.length;i++)r=e[i],o.hasClass(r)?o.removeClass(r):o.addClass(r);else void 0!==t&&"boolean"!==a||((r=Ct(this))&&_.set(this,"__className__",r),this.setAttribute&&this.setAttribute("class",r||!1===t?"":_.get(this,"__className__")||""))}))},hasClass:function(e){var t,n,r=0;t=" "+e+" ";while(n=this[r++])if(1===n.nodeType&&-1<(" "+Tt(Ct(n))+" ").indexOf(t))return!0;return!1}});var St=/\r/g;ce.fn.extend({val:function(n){var r,e,i,t=this[0];return arguments.length?(i=v(n),this.each(function(e){var t;1===this.nodeType&&(null==(t=i?n.call(this,e,ce(this).val()):n)?t="":"number"==typeof t?t+="":Array.isArray(t)&&(t=ce.map(t,function(e){return null==e?"":e+""})),(r=ce.valHooks[this.type]||ce.valHooks[this.nodeName.toLowerCase()])&&"set"in r&&void 0!==r.set(this,t,"value")||(this.value=t))})):t?(r=ce.valHooks[t.type]||ce.valHooks[t.nodeName.toLowerCase()])&&"get"in r&&void 0!==(e=r.get(t,"value"))?e:"string"==typeof(e=t.value)?e.replace(St,""):null==e?"":e:void 0}}),ce.extend({valHooks:{option:{get:function(e){var t=ce.find.attr(e,"value");return null!=t?t:Tt(ce.text(e))}},select:{get:function(e){var t,n,r,i=e.options,o=e.selectedIndex,a="select-one"===e.type,s=a?null:[],u=a?o+1:i.length;for(r=o<0?u:a?o:0;r<u;r++)if(((n=i[r]).selected||r===o)&&!n.disabled&&(!n.parentNode.disabled||!fe(n.parentNode,"optgroup"))){if(t=ce(n).val(),a)return t;s.push(t)}return s},set:function(e,t){var n,r,i=e.options,o=ce.makeArray(t),a=i.length;while(a--)((r=i[a]).selected=-1<ce.inArray(ce.valHooks.option.get(r),o))&&(n=!0);return n||(e.selectedIndex=-1),o}}}}),ce.each(["radio","checkbox"],function(){ce.valHooks[this]={set:function(e,t){if(Array.isArray(t))return e.checked=-1<ce.inArray(ce(e).val(),t)}},le.checkOn||(ce.valHooks[this].get=function(e){return null===e.getAttribute("value")?"on":e.value})});var Et=ie.location,jt={guid:Date.now()},At=/\?/;ce.parseXML=function(e){var t,n;if(!e||"string"!=typeof e)return null;try{t=(new ie.DOMParser).parseFromString(e,"text/xml")}catch(e){}return n=t&&t.getElementsByTagName("parsererror")[0],t&&!n||ce.error("Invalid XML: "+(n?ce.map(n.childNodes,function(e){return e.textContent}).join("\n"):e)),t};var Dt=/^(?:focusinfocus|focusoutblur)$/,Nt=function(e){e.stopPropagation()};ce.extend(ce.event,{trigger:function(e,t,n,r){var i,o,a,s,u,l,c,f,p=[n||C],d=ue.call(e,"type")?e.type:e,h=ue.call(e,"namespace")?e.namespace.split("."):[];if(o=f=a=n=n||C,3!==n.nodeType&&8!==n.nodeType&&!Dt.test(d+ce.event.triggered)&&(-1<d.indexOf(".")&&(d=(h=d.split(".")).shift(),h.sort()),u=d.indexOf(":")<0&&"on"+d,(e=e[ce.expando]?e:new ce.Event(d,"object"==typeof e&&e)).isTrigger=r?2:3,e.namespace=h.join("."),e.rnamespace=e.namespace?new RegExp("(^|\\.)"+h.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,e.result=void 0,e.target||(e.target=n),t=null==t?[e]:ce.makeArray(t,[e]),c=ce.event.special[d]||{},r||!c.trigger||!1!==c.trigger.apply(n,t))){if(!r&&!c.noBubble&&!y(n)){for(s=c.delegateType||d,Dt.test(s+d)||(o=o.parentNode);o;o=o.parentNode)p.push(o),a=o;a===(n.ownerDocument||C)&&p.push(a.defaultView||a.parentWindow||ie)}i=0;while((o=p[i++])&&!e.isPropagationStopped())f=o,e.type=1<i?s:c.bindType||d,(l=(_.get(o,"events")||Object.create(null))[e.type]&&_.get(o,"handle"))&&l.apply(o,t),(l=u&&o[u])&&l.apply&&$(o)&&(e.result=l.apply(o,t),!1===e.result&&e.preventDefault());return e.type=d,r||e.isDefaultPrevented()||c._default&&!1!==c._default.apply(p.pop(),t)||!$(n)||u&&v(n[d])&&!y(n)&&((a=n[u])&&(n[u]=null),ce.event.triggered=d,e.isPropagationStopped()&&f.addEventListener(d,Nt),n[d](),e.isPropagationStopped()&&f.removeEventListener(d,Nt),ce.event.triggered=void 0,a&&(n[u]=a)),e.result}},simulate:function(e,t,n){var r=ce.extend(new ce.Event,n,{type:e,isSimulated:!0});ce.event.trigger(r,null,t)}}),ce.fn.extend({trigger:function(e,t){return this.each(function(){ce.event.trigger(e,t,this)})},triggerHandler:function(e,t){var n=this[0];if(n)return ce.event.trigger(e,t,n,!0)}});var qt=/\[\]$/,Lt=/\r?\n/g,Ht=/^(?:submit|button|image|reset|file)$/i,Ot=/^(?:input|select|textarea|keygen)/i;function Pt(n,e,r,i){var t;if(Array.isArray(e))ce.each(e,function(e,t){r||qt.test(n)?i(n,t):Pt(n+"["+("object"==typeof t&&null!=t?e:"")+"]",t,r,i)});else if(r||"object"!==x(e))i(n,e);else for(t in e)Pt(n+"["+t+"]",e[t],r,i)}ce.param=function(e,t){var n,r=[],i=function(e,t){var n=v(t)?t():t;r[r.length]=encodeURIComponent(e)+"="+encodeURIComponent(null==n?"":n)};if(null==e)return"";if(Array.isArray(e)||e.jquery&&!ce.isPlainObject(e))ce.each(e,function(){i(this.name,this.value)});else for(n in e)Pt(n,e[n],t,i);return r.join("&")},ce.fn.extend({serialize:function(){return ce.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var e=ce.prop(this,"elements");return e?ce.makeArray(e):this}).filter(function(){var e=this.type;return this.name&&!ce(this).is(":disabled")&&Ot.test(this.nodeName)&&!Ht.test(e)&&(this.checked||!we.test(e))}).map(function(e,t){var n=ce(this).val();return null==n?null:Array.isArray(n)?ce.map(n,function(e){return{name:t.name,value:e.replace(Lt,"\r\n")}}):{name:t.name,value:n.replace(Lt,"\r\n")}}).get()}});var Mt=/%20/g,Rt=/#.*$/,It=/([?&])_=[^&]*/,Wt=/^(.*?):[ \t]*([^\r\n]*)$/gm,Ft=/^(?:GET|HEAD)$/,$t=/^\/\//,Bt={},_t={},zt="*/".concat("*"),Xt=C.createElement("a");function Ut(o){return function(e,t){"string"!=typeof e&&(t=e,e="*");var n,r=0,i=e.toLowerCase().match(D)||[];if(v(t))while(n=i[r++])"+"===n[0]?(n=n.slice(1)||"*",(o[n]=o[n]||[]).unshift(t)):(o[n]=o[n]||[]).push(t)}}function Vt(t,i,o,a){var s={},u=t===_t;function l(e){var r;return s[e]=!0,ce.each(t[e]||[],function(e,t){var n=t(i,o,a);return"string"!=typeof n||u||s[n]?u?!(r=n):void 0:(i.dataTypes.unshift(n),l(n),!1)}),r}return l(i.dataTypes[0])||!s["*"]&&l("*")}function Gt(e,t){var n,r,i=ce.ajaxSettings.flatOptions||{};for(n in t)void 0!==t[n]&&((i[n]?e:r||(r={}))[n]=t[n]);return r&&ce.extend(!0,e,r),e}Xt.href=Et.href,ce.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:Et.href,type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Et.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":zt,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":JSON.parse,"text xml":ce.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(e,t){return t?Gt(Gt(e,ce.ajaxSettings),t):Gt(ce.ajaxSettings,e)},ajaxPrefilter:Ut(Bt),ajaxTransport:Ut(_t),ajax:function(e,t){"object"==typeof e&&(t=e,e=void 0),t=t||{};var c,f,p,n,d,r,h,g,i,o,v=ce.ajaxSetup({},t),y=v.context||v,m=v.context&&(y.nodeType||y.jquery)?ce(y):ce.event,x=ce.Deferred(),b=ce.Callbacks("once memory"),w=v.statusCode||{},a={},s={},u="canceled",T={readyState:0,getResponseHeader:function(e){var t;if(h){if(!n){n={};while(t=Wt.exec(p))n[t[1].toLowerCase()+" "]=(n[t[1].toLowerCase()+" "]||[]).concat(t[2])}t=n[e.toLowerCase()+" "]}return null==t?null:t.join(", ")},getAllResponseHeaders:function(){return h?p:null},setRequestHeader:function(e,t){return null==h&&(e=s[e.toLowerCase()]=s[e.toLowerCase()]||e,a[e]=t),this},overrideMimeType:function(e){return null==h&&(v.mimeType=e),this},statusCode:function(e){var t;if(e)if(h)T.always(e[T.status]);else for(t in e)w[t]=[w[t],e[t]];return this},abort:function(e){var t=e||u;return c&&c.abort(t),l(0,t),this}};if(x.promise(T),v.url=((e||v.url||Et.href)+"").replace($t,Et.protocol+"//"),v.type=t.method||t.type||v.method||v.type,v.dataTypes=(v.dataType||"*").toLowerCase().match(D)||[""],null==v.crossDomain){r=C.createElement("a");try{r.href=v.url,r.href=r.href,v.crossDomain=Xt.protocol+"//"+Xt.host!=r.protocol+"//"+r.host}catch(e){v.crossDomain=!0}}if(v.data&&v.processData&&"string"!=typeof v.data&&(v.data=ce.param(v.data,v.traditional)),Vt(Bt,v,t,T),h)return T;for(i in(g=ce.event&&v.global)&&0==ce.active++&&ce.event.trigger("ajaxStart"),v.type=v.type.toUpperCase(),v.hasContent=!Ft.test(v.type),f=v.url.replace(Rt,""),v.hasContent?v.data&&v.processData&&0===(v.contentType||"").indexOf("application/x-www-form-urlencoded")&&(v.data=v.data.replace(Mt,"+")):(o=v.url.slice(f.length),v.data&&(v.processData||"string"==typeof v.data)&&(f+=(At.test(f)?"&":"?")+v.data,delete v.data),!1===v.cache&&(f=f.replace(It,"$1"),o=(At.test(f)?"&":"?")+"_="+jt.guid+++o),v.url=f+o),v.ifModified&&(ce.lastModified[f]&&T.setRequestHeader("If-Modified-Since",ce.lastModified[f]),ce.etag[f]&&T.setRequestHeader("If-None-Match",ce.etag[f])),(v.data&&v.hasContent&&!1!==v.contentType||t.contentType)&&T.setRequestHeader("Content-Type",v.contentType),T.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+("*"!==v.dataTypes[0]?", "+zt+"; q=0.01":""):v.accepts["*"]),v.headers)T.setRequestHeader(i,v.headers[i]);if(v.beforeSend&&(!1===v.beforeSend.call(y,T,v)||h))return T.abort();if(u="abort",b.add(v.complete),T.done(v.success),T.fail(v.error),c=Vt(_t,v,t,T)){if(T.readyState=1,g&&m.trigger("ajaxSend",[T,v]),h)return T;v.async&&0<v.timeout&&(d=ie.setTimeout(function(){T.abort("timeout")},v.timeout));try{h=!1,c.send(a,l)}catch(e){if(h)throw e;l(-1,e)}}else l(-1,"No Transport");function l(e,t,n,r){var i,o,a,s,u,l=t;h||(h=!0,d&&ie.clearTimeout(d),c=void 0,p=r||"",T.readyState=0<e?4:0,i=200<=e&&e<300||304===e,n&&(s=function(e,t,n){var r,i,o,a,s=e.contents,u=e.dataTypes;while("*"===u[0])u.shift(),void 0===r&&(r=e.mimeType||t.getResponseHeader("Content-Type"));if(r)for(i in s)if(s[i]&&s[i].test(r)){u.unshift(i);break}if(u[0]in n)o=u[0];else{for(i in n){if(!u[0]||e.converters[i+" "+u[0]]){o=i;break}a||(a=i)}o=o||a}if(o)return o!==u[0]&&u.unshift(o),n[o]}(v,T,n)),!i&&-1<ce.inArray("script",v.dataTypes)&&ce.inArray("json",v.dataTypes)<0&&(v.converters["text script"]=function(){}),s=function(e,t,n,r){var i,o,a,s,u,l={},c=e.dataTypes.slice();if(c[1])for(a in e.converters)l[a.toLowerCase()]=e.converters[a];o=c.shift();while(o)if(e.responseFields[o]&&(n[e.responseFields[o]]=t),!u&&r&&e.dataFilter&&(t=e.dataFilter(t,e.dataType)),u=o,o=c.shift())if("*"===o)o=u;else if("*"!==u&&u!==o){if(!(a=l[u+" "+o]||l["* "+o]))for(i in l)if((s=i.split(" "))[1]===o&&(a=l[u+" "+s[0]]||l["* "+s[0]])){!0===a?a=l[i]:!0!==l[i]&&(o=s[0],c.unshift(s[1]));break}if(!0!==a)if(a&&e["throws"])t=a(t);else try{t=a(t)}catch(e){return{state:"parsererror",error:a?e:"No conversion from "+u+" to "+o}}}return{state:"success",data:t}}(v,s,T,i),i?(v.ifModified&&((u=T.getResponseHeader("Last-Modified"))&&(ce.lastModified[f]=u),(u=T.getResponseHeader("etag"))&&(ce.etag[f]=u)),204===e||"HEAD"===v.type?l="nocontent":304===e?l="notmodified":(l=s.state,o=s.data,i=!(a=s.error))):(a=l,!e&&l||(l="error",e<0&&(e=0))),T.status=e,T.statusText=(t||l)+"",i?x.resolveWith(y,[o,l,T]):x.rejectWith(y,[T,l,a]),T.statusCode(w),w=void 0,g&&m.trigger(i?"ajaxSuccess":"ajaxError",[T,v,i?o:a]),b.fireWith(y,[T,l]),g&&(m.trigger("ajaxComplete",[T,v]),--ce.active||ce.event.trigger("ajaxStop")))}return T},getJSON:function(e,t,n){return ce.get(e,t,n,"json")},getScript:function(e,t){return ce.get(e,void 0,t,"script")}}),ce.each(["get","post"],function(e,i){ce[i]=function(e,t,n,r){return v(t)&&(r=r||n,n=t,t=void 0),ce.ajax(ce.extend({url:e,type:i,dataType:r,data:t,success:n},ce.isPlainObject(e)&&e))}}),ce.ajaxPrefilter(function(e){var t;for(t in e.headers)"content-type"===t.toLowerCase()&&(e.contentType=e.headers[t]||"")}),ce._evalUrl=function(e,t,n){return ce.ajax({url:e,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,converters:{"text script":function(){}},dataFilter:function(e){ce.globalEval(e,t,n)}})},ce.fn.extend({wrapAll:function(e){var t;return this[0]&&(v(e)&&(e=e.call(this[0])),t=ce(e,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&t.insertBefore(this[0]),t.map(function(){var e=this;while(e.firstElementChild)e=e.firstElementChild;return e}).append(this)),this},wrapInner:function(n){return v(n)?this.each(function(e){ce(this).wrapInner(n.call(this,e))}):this.each(function(){var e=ce(this),t=e.contents();t.length?t.wrapAll(n):e.append(n)})},wrap:function(t){var n=v(t);return this.each(function(e){ce(this).wrapAll(n?t.call(this,e):t)})},unwrap:function(e){return this.parent(e).not("body").each(function(){ce(this).replaceWith(this.childNodes)}),this}}),ce.expr.pseudos.hidden=function(e){return!ce.expr.pseudos.visible(e)},ce.expr.pseudos.visible=function(e){return!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length)},ce.ajaxSettings.xhr=function(){try{return new ie.XMLHttpRequest}catch(e){}};var Yt={0:200,1223:204},Qt=ce.ajaxSettings.xhr();le.cors=!!Qt&&"withCredentials"in Qt,le.ajax=Qt=!!Qt,ce.ajaxTransport(function(i){var o,a;if(le.cors||Qt&&!i.crossDomain)return{send:function(e,t){var n,r=i.xhr();if(r.open(i.type,i.url,i.async,i.username,i.password),i.xhrFields)for(n in i.xhrFields)r[n]=i.xhrFields[n];for(n in i.mimeType&&r.overrideMimeType&&r.overrideMimeType(i.mimeType),i.crossDomain||e["X-Requested-With"]||(e["X-Requested-With"]="XMLHttpRequest"),e)r.setRequestHeader(n,e[n]);o=function(e){return function(){o&&(o=a=r.onload=r.onerror=r.onabort=r.ontimeout=r.onreadystatechange=null,"abort"===e?r.abort():"error"===e?"number"!=typeof r.status?t(0,"error"):t(r.status,r.statusText):t(Yt[r.status]||r.status,r.statusText,"text"!==(r.responseType||"text")||"string"!=typeof r.responseText?{binary:r.response}:{text:r.responseText},r.getAllResponseHeaders()))}},r.onload=o(),a=r.onerror=r.ontimeout=o("error"),void 0!==r.onabort?r.onabort=a:r.onreadystatechange=function(){4===r.readyState&&ie.setTimeout(function(){o&&a()})},o=o("abort");try{r.send(i.hasContent&&i.data||null)}catch(e){if(o)throw e}},abort:function(){o&&o()}}}),ce.ajaxPrefilter(function(e){e.crossDomain&&(e.contents.script=!1)}),ce.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/\b(?:java|ecma)script\b/},converters:{"text script":function(e){return ce.globalEval(e),e}}}),ce.ajaxPrefilter("script",function(e){void 0===e.cache&&(e.cache=!1),e.crossDomain&&(e.type="GET")}),ce.ajaxTransport("script",function(n){var r,i;if(n.crossDomain||n.scriptAttrs)return{send:function(e,t){r=ce("<script>").attr(n.scriptAttrs||{}).prop({charset:n.scriptCharset,src:n.url}).on("load error",i=function(e){r.remove(),i=null,e&&t("error"===e.type?404:200,e.type)}),C.head.appendChild(r[0])},abort:function(){i&&i()}}});var Jt,Kt=[],Zt=/(=)\?(?=&|$)|\?\?/;ce.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var e=Kt.pop()||ce.expando+"_"+jt.guid++;return this[e]=!0,e}}),ce.ajaxPrefilter("json jsonp",function(e,t,n){var r,i,o,a=!1!==e.jsonp&&(Zt.test(e.url)?"url":"string"==typeof e.data&&0===(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&Zt.test(e.data)&&"data");if(a||"jsonp"===e.dataTypes[0])return r=e.jsonpCallback=v(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,a?e[a]=e[a].replace(Zt,"$1"+r):!1!==e.jsonp&&(e.url+=(At.test(e.url)?"&":"?")+e.jsonp+"="+r),e.converters["script json"]=function(){return o||ce.error(r+" was not called"),o[0]},e.dataTypes[0]="json",i=ie[r],ie[r]=function(){o=arguments},n.always(function(){void 0===i?ce(ie).removeProp(r):ie[r]=i,e[r]&&(e.jsonpCallback=t.jsonpCallback,Kt.push(r)),o&&v(i)&&i(o[0]),o=i=void 0}),"script"}),le.createHTMLDocument=((Jt=C.implementation.createHTMLDocument("").body).innerHTML="<form></form><form></form>",2===Jt.childNodes.length),ce.parseHTML=function(e,t,n){return"string"!=typeof e?[]:("boolean"==typeof t&&(n=t,t=!1),t||(le.createHTMLDocument?((r=(t=C.implementation.createHTMLDocument("")).createElement("base")).href=C.location.href,t.head.appendChild(r)):t=C),o=!n&&[],(i=w.exec(e))?[t.createElement(i[1])]:(i=Ae([e],t,o),o&&o.length&&ce(o).remove(),ce.merge([],i.childNodes)));var r,i,o},ce.fn.load=function(e,t,n){var r,i,o,a=this,s=e.indexOf(" ");return-1<s&&(r=Tt(e.slice(s)),e=e.slice(0,s)),v(t)?(n=t,t=void 0):t&&"object"==typeof t&&(i="POST"),0<a.length&&ce.ajax({url:e,type:i||"GET",dataType:"html",data:t}).done(function(e){o=arguments,a.html(r?ce("<div>").append(ce.parseHTML(e)).find(r):e)}).always(n&&function(e,t){a.each(function(){n.apply(this,o||[e.responseText,t,e])})}),this},ce.expr.pseudos.animated=function(t){return ce.grep(ce.timers,function(e){return t===e.elem}).length},ce.offset={setOffset:function(e,t,n){var r,i,o,a,s,u,l=ce.css(e,"position"),c=ce(e),f={};"static"===l&&(e.style.position="relative"),s=c.offset(),o=ce.css(e,"top"),u=ce.css(e,"left"),("absolute"===l||"fixed"===l)&&-1<(o+u).indexOf("auto")?(a=(r=c.position()).top,i=r.left):(a=parseFloat(o)||0,i=parseFloat(u)||0),v(t)&&(t=t.call(e,n,ce.extend({},s))),null!=t.top&&(f.top=t.top-s.top+a),null!=t.left&&(f.left=t.left-s.left+i),"using"in t?t.using.call(e,f):c.css(f)}},ce.fn.extend({offset:function(t){if(arguments.length)return void 0===t?this:this.each(function(e){ce.offset.setOffset(this,t,e)});var e,n,r=this[0];return r?r.getClientRects().length?(e=r.getBoundingClientRect(),n=r.ownerDocument.defaultView,{top:e.top+n.pageYOffset,left:e.left+n.pageXOffset}):{top:0,left:0}:void 0},position:function(){if(this[0]){var e,t,n,r=this[0],i={top:0,left:0};if("fixed"===ce.css(r,"position"))t=r.getBoundingClientRect();else{t=this.offset(),n=r.ownerDocument,e=r.offsetParent||n.documentElement;while(e&&(e===n.body||e===n.documentElement)&&"static"===ce.css(e,"position"))e=e.parentNode;e&&e!==r&&1===e.nodeType&&((i=ce(e).offset()).top+=ce.css(e,"borderTopWidth",!0),i.left+=ce.css(e,"borderLeftWidth",!0))}return{top:t.top-i.top-ce.css(r,"marginTop",!0),left:t.left-i.left-ce.css(r,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){var e=this.offsetParent;while(e&&"static"===ce.css(e,"position"))e=e.offsetParent;return e||J})}}),ce.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(t,i){var o="pageYOffset"===i;ce.fn[t]=function(e){return M(this,function(e,t,n){var r;if(y(e)?r=e:9===e.nodeType&&(r=e.defaultView),void 0===n)return r?r[i]:e[t];r?r.scrollTo(o?r.pageXOffset:n,o?n:r.pageYOffset):e[t]=n},t,e,arguments.length)}}),ce.each(["top","left"],function(e,n){ce.cssHooks[n]=Ye(le.pixelPosition,function(e,t){if(t)return t=Ge(e,n),_e.test(t)?ce(e).position()[n]+"px":t})}),ce.each({Height:"height",Width:"width"},function(a,s){ce.each({padding:"inner"+a,content:s,"":"outer"+a},function(r,o){ce.fn[o]=function(e,t){var n=arguments.length&&(r||"boolean"!=typeof e),i=r||(!0===e||!0===t?"margin":"border");return M(this,function(e,t,n){var r;return y(e)?0===o.indexOf("outer")?e["inner"+a]:e.document.documentElement["client"+a]:9===e.nodeType?(r=e.documentElement,Math.max(e.body["scroll"+a],r["scroll"+a],e.body["offset"+a],r["offset"+a],r["client"+a])):void 0===n?ce.css(e,t,i):ce.style(e,t,n,i)},s,n?e:void 0,n)}})}),ce.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(e,t){ce.fn[t]=function(e){return this.on(t,e)}}),ce.fn.extend({bind:function(e,t,n){return this.on(e,null,t,n)},unbind:function(e,t){return this.off(e,null,t)},delegate:function(e,t,n,r){return this.on(t,e,n,r)},undelegate:function(e,t,n){return 1===arguments.length?this.off(e,"**"):this.off(t,e||"**",n)},hover:function(e,t){return this.on("mouseenter",e).on("mouseleave",t||e)}}),ce.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),function(e,n){ce.fn[n]=function(e,t){return 0<arguments.length?this.on(n,null,e,t):this.trigger(n)}});var en=/^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;ce.proxy=function(e,t){var n,r,i;if("string"==typeof t&&(n=e[t],t=e,e=n),v(e))return r=ae.call(arguments,2),(i=function(){return e.apply(t||this,r.concat(ae.call(arguments)))}).guid=e.guid=e.guid||ce.guid++,i},ce.holdReady=function(e){e?ce.readyWait++:ce.ready(!0)},ce.isArray=Array.isArray,ce.parseJSON=JSON.parse,ce.nodeName=fe,ce.isFunction=v,ce.isWindow=y,ce.camelCase=F,ce.type=x,ce.now=Date.now,ce.isNumeric=function(e){var t=ce.type(e);return("number"===t||"string"===t)&&!isNaN(e-parseFloat(e))},ce.trim=function(e){return null==e?"":(e+"").replace(en,"$1")},"function"==typeof define&&define.amd&&define("jquery",[],function(){return ce});var tn=ie.jQuery,nn=ie.$;return ce.noConflict=function(e){return ie.$===ce&&(ie.$=nn),e&&ie.jQuery===ce&&(ie.jQuery=tn),ce},"undefined"==typeof e&&(ie.jQuery=ie.$=ce),ce});
;

/* ui-core.js */
(function () {
    'use strict';

    const pageRoutes = {
        'page-home': 'receiver.html',
        'page-gnss': 'gnss.html',
        'page-settings': 'settings.html',
        'page-system': 'system.html'
    };

    function pageUrl(pageId, sectionId) {
        const route = pageRoutes[pageId] || 'receiver.html';
        return sectionId ? route + '#' + encodeURIComponent(sectionId) : route;
    }

    const ntripClientSection = 'ntrip-client-section';
    const shortcutInputEvents = ['click', 'pointerdown', 'touchstart', 'wheel', 'keydown'];
    const ntripShortcutInstruction = 'Select NTRIP Client under Source to open its settings.';
    let ntripShortcutPending = false;
    let ntripShortcutTimer;
    let ntripShortcutHint;
    let ntripShortcutTimedOut = false;

    function hashSectionId() {
        try {
            return decodeURIComponent(window.location.hash.slice(1));
        } catch (_) {
            return '';
        }
    }

    function highlightSection(section) {
        if (!section) return;
        section.scrollIntoView({ block: 'start' });
        section.classList.add('section-highlight');
        setTimeout(() => section.classList.remove('section-highlight'), 2000);
    }

    function cancelNtripShortcut() {
        ntripShortcutPending = false;
        clearTimeout(ntripShortcutTimer);
        for (const event of shortcutInputEvents) {
            document.removeEventListener(event, cancelNtripShortcut, true);
        }
    }

    function dismissNtripShortcutHint() {
        document.getElementById('rtcm-source')?.removeEventListener('change', dismissHintForSelectedClient);
        ntripShortcutHint?.remove();
        ntripShortcutHint = null;
        ntripShortcutTimedOut = false;
    }

    function dismissHintForSelectedClient(event) {
        if (event.currentTarget.value === '2') dismissNtripShortcutHint();
    }

    function showNtripShortcut(clientSelected, message = '', timedOut = false) {
        if (!ntripShortcutPending) return;
        cancelNtripShortcut();
        if (hashSectionId() !== ntripClientSection) return;
        const client = document.getElementById(ntripClientSection);
        const target = clientSelected && client?.getClientRects().length
            ? client : document.getElementById('rtcm-source-section');
        if (!target) return;
        if (target !== client) {
            const hint = document.createElement('p');
            hint.id = 'ntrip-shortcut-hint';
            hint.setAttribute('role', 'status');
            hint.textContent = message + ntripShortcutInstruction;
            target.querySelector('.section-content')?.prepend(hint);
            ntripShortcutHint = hint;
            ntripShortcutTimedOut = timedOut;
            document.getElementById('rtcm-source')?.addEventListener('change', dismissHintForSelectedClient);
        }
        const header = document.querySelector('.sticky-header-container');
        if (header) {
            target.style.scrollMarginTop = Math.ceil(header.getBoundingClientRect().height) + 8 + 'px';
        }
        highlightSection(target);
    }

    function finishNtripShortcut(clientSelected, configFailed) {
        const error = 'Configuration could not be loaded. ';
        if (ntripShortcutTimedOut) {
            if (configFailed) {
                ntripShortcutHint.textContent = error + ntripShortcutInstruction;
                ntripShortcutTimedOut = false;
            } else {
                dismissNtripShortcutHint();
            }
            return;
        }
        if (!ntripShortcutPending) return;
        clearTimeout(ntripShortcutTimer);
        requestAnimationFrame(() => showNtripShortcut(clientSelected, configFailed ? error : ''));
    }

    function initNavigation() {
        const currentPage = document.body.dataset.page || 'home';
        document.querySelectorAll('[data-page-link]').forEach((link) => {
            link.classList.toggle('active', link.dataset.pageLink === currentPage);
        });

        document.querySelectorAll('.config-summary-link').forEach((card) => {
            const target = pageUrl(card.dataset.navPage, card.dataset.navSection);
            const navigate = () => { window.location.href = target; };
            card.addEventListener('click', navigate);
            card.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    navigate();
                }
            });
        });

        const rtcmLink = document.getElementById('rtcm-source-status-link');
        if (rtcmLink) rtcmLink.addEventListener('click', () => { window.location.href = 'gnss.html#rtcm-source-section'; });
        const tcpLink = document.getElementById('tcp-server-status-link');
        if (tcpLink) tcpLink.addEventListener('click', () => { window.location.href = 'settings.html#tcp-server-section'; });

        const sectionId = hashSectionId();
        if (currentPage === 'gnss' && sectionId === ntripClientSection) {
            ntripShortcutPending = true;
            ntripShortcutTimer = setTimeout(() => {
                showNtripShortcut(false, 'Configuration is still loading. ', true);
            }, 8000);
            for (const event of shortcutInputEvents) {
                document.addEventListener(event, cancelNtripShortcut, { capture: true, passive: true });
            }
        } else if (sectionId) {
            requestAnimationFrame(() => highlightSection(document.getElementById(sectionId)));
        }
    }

    function initPasswordToggles() {
        document.querySelectorAll('.password-wrapper').forEach((wrapper) => {
            const input = wrapper.querySelector('input');
            const toggle = wrapper.querySelector('.password-toggle');
            if (!input || !toggle || toggle.dataset.bound === 'true') return;
            toggle.dataset.bound = 'true';
            const reveal = (event) => { event.preventDefault(); input.type = 'text'; };
            const conceal = () => { input.type = 'password'; };
            toggle.addEventListener('mousedown', reveal);
            toggle.addEventListener('touchstart', reveal, { passive: false });
            ['mouseup', 'mouseleave', 'touchend', 'touchcancel'].forEach((name) => toggle.addEventListener(name, conceal));
            toggle.addEventListener('click', (event) => { event.preventDefault(); input.focus(); });
        });
    }

    function initHelpModal() {
        const modal = document.getElementById('global-help-modal');
        const title = document.getElementById('global-help-modal-title');
        const body = document.getElementById('global-help-modal-body');
        const content = modal ? modal.querySelector('.help-modal-content') : null;
        if (!modal || !title || !body || !content) return;

        const getFocusableElements = () => {
            const selectors = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]';
            return Array.from(modal.querySelectorAll(selectors))
                .filter((el) => el.tabIndex !== -1 && !el.hasAttribute('disabled') && el.offsetParent !== null);
        };
        const handleFocusTrap = (event) => {
            if (event.key !== 'Tab' || !modal.classList.contains('active')) return;
            const focusable = getFocusableElements();
            if (focusable.length === 0) {
                event.preventDefault();
                content.focus();
                return;
            }
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey) {
                if (document.activeElement === first) { event.preventDefault(); last.focus(); }
            } else if (document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        const fetchWithTimeout = (url, timeout) => {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), timeout);
            return fetch(url, { cache: 'no-store', signal: controller.signal }).finally(() => clearTimeout(timer));
        };

        let previousFocus = null;
        const close = () => {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            if (previousFocus) previousFocus.focus();
            previousFocus = null;
        };
        const open = async (button) => {
            previousFocus = document.activeElement;
            const text = button.dataset.helpText || '';
            const remote = button.dataset.helpRemote;
            const src = button.dataset.helpSrc;
            title.textContent = button.dataset.helpTitle || 'Information';
            body.textContent = text;
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            (modal.querySelector('.help-modal-close') || content).focus();
            if (!remote && !src) return;

            const attempts = [];
            if (remote) attempts.push({ url: remote, timeout: 2500 });
            if (src) attempts.push({ url: src, timeout: 2000 });
            body.innerHTML = '<p>Loading...</p>';
            for (const attempt of attempts) {
                try {
                    const response = await fetchWithTimeout(attempt.url, attempt.timeout);
                    if (!response.ok) throw new Error('HTTP ' + response.status);
                    body.innerHTML = await response.text();
                    return;
                } catch (_) { /* try the next source */ }
            }
            body.textContent = text || 'Help content is temporarily unavailable.';
        };
        document.querySelectorAll('.help-icon').forEach((button) => button.addEventListener('click', () => open(button)));
        modal.querySelectorAll('[data-help-close]').forEach((element) => element.addEventListener('click', close));
        modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && modal.classList.contains('active')) close();
            handleFocusTrap(event);
        });
    }

    window.UiCore = {
        pageUrl,
        finishNtripShortcut,
        requestJson: async function (url, options) {
            const response = await fetch(url, options);
            const contentType = response.headers.get('content-type') || '';
            if (!response.ok) {
                let message = 'HTTP ' + response.status;
                if (contentType.includes('json')) {
                    try { message = (await response.json()).error || message; } catch (_) { /* body wasn't the expected shape */ }
                }
                throw new Error(message);
            }
            return contentType.includes('json') ? response.json() : response.text();
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        initNavigation();
        initPasswordToggles();
        initHelpModal();
    }, { once: true });
})();
;

/* app.js */
var isInitialWifiCheck = true;
window.isNanoV35dUi = false;
window.rtcm3OutputSupported = false;
function getRtcmSourceDisplayName(source) {
    const sourceNames = ['Bluetooth', window.isNanoV35dUi ? 'Internal L6' : 'External Port', 'NTRIP Client', 'TCP Client'];
    return sourceNames[source] || 'Unknown';
}

function getNtripServerSourceDisplayName(source) {
    const sourceNames = ['GNSS Receiver', window.isNanoV35dUi ? 'L6' : 'External UART'];
    return sourceNames[source] || 'Unknown';
}

function applyBoardSpecificLabels() {
    $('#rtcm-source option[value="1"]').text(getRtcmSourceDisplayName(1));
    $('#ntrip-server-source option[value="1"]').text(getNtripServerSourceDisplayName(1));
}

function setBoardVariantUiFromConfig(config) {
    const hardware = config && config.hardware;
    // Status messages may be partial. Missing fields must not erase a known
    // board identity or capability received from config/full status.
    if (hardware && typeof hardware.is_nano_v35d === 'boolean') {
        window.isNanoV35dUi = hardware.is_nano_v35d;
    }
    if (hardware && typeof hardware.rtcm3_output_supported === 'boolean') {
        window.rtcm3OutputSupported = hardware.rtcm3_output_supported;
    }
    applyBoardSpecificLabels();
    updateRtcm3OutputHint();
}

function updateRtcm3OutputHint() {
    // This immutable capability comes with config/status, so each live update
    // needs neither an intermediate hide nor another asynchronous request.
    $('#rtcm3-output-hint').toggle(window.isNanoV35dUi && window.rtcm3OutputSupported);
}

// WiFi status update
function updateWiFiStatus(data) {
    var wifiConnectStatus = $('#wifi-connect-status');
    
    if (data.network && data.network.wifi && data.network.wifi.connected) {
        let statusText = `Connected to ${data.network.wifi.ssid}`;
        if (data.network.wifi.rssi) {
            statusText += ` (${data.network.wifi.rssi} dBm)`;
        }
        if (data.network.wifi.ip) {
            statusText += ` - IP: ${data.network.wifi.ip}`;
        }
        wifiConnectStatus.text(statusText).css('color', '#2ecc71');
        
        // Update initial WiFi config with current connection status
        if (window.initialWiFiConfig) {
            window.initialWiFiConfig.connected = true;
            window.initialWiFiConfig.rssi = data.network.wifi.rssi;
            window.initialWiFiConfig.ip = data.network.wifi.ip;
            // Only update SSID if we're actually connected to avoid overwriting user input
            if (data.network.wifi.ssid && window.initialWiFiConfig.ssid === data.network.wifi.ssid) {
                // Current SSID matches our initial config, everything is consistent
            }
        }
    } else {
        wifiConnectStatus.text('Not Connected').css('color', '#666');
        
        // Update initial WiFi config with disconnected status
        if (window.initialWiFiConfig) {
            window.initialWiFiConfig.connected = false;
            window.initialWiFiConfig.rssi = null;
            window.initialWiFiConfig.ip = null;
        }
    }
}

// WiFi network scanning
var wifiNetworksScanButton = $('.wifi-networks-scan');
var wifiNetworksDropdownButton = $('.wifi-networks-dropdown');
var wifiNetworksList = $('.wifi-networks-list');

wifiNetworksScanButton.on('click', function() {
    var spinner = $(this).find('.spinner-border').removeClass('d-none');
    wifiNetworksDropdownButton.prop('disabled', true);
    wifiNetworksList.empty();
    
    $.getJSON('/api/v1/wifi/scan')
        .done(function(networks) {
            networks.sort((a, b) => b.rssi - a.rssi);
            networks.forEach(function(network) {
                $('<a class="dropdown-item" href="#">')
                    .text(network.ssid + ' (' + network.rssi + ' dBm)')
                    .on('click', function(e) {
                        e.preventDefault();
                        $('input[name="ssid"]').val(network.ssid);
                    })
                    .appendTo(wifiNetworksList);
            });
            wifiNetworksDropdownButton.prop('disabled', false);
            wifiNetworksDropdownButton.dropdown('toggle');
        })
        .fail(function() {
            alert('扫描失败');
        })
        .always(function() {
            spinner.addClass('d-none');
        });
});

// WiFi configuration submission
$('#form').on('submit', function(e) {
    e.preventDefault();
    
    var ssid = $('input[name="ssid"]').val();
    var password = $('input[name="password"]').val();
    
    if (!ssid) {
        alert('请输入SSID');
        return;
    }
    
    var data = {
        ssid: ssid,
        password: password
    };
    
    $.ajax({
        url: 'wifi/config',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(data),
        success: function(response) {
            if (response.status === 'success') {
                alert('WiFi配置已更新，设备将尝试连接到新网络');
                // 定期检查连接状态
                checkConnectionStatus();
            } else {
                alert('配置失败: ' + response.message);
            }
        },
        error: function() {
            alert('配置请求失败');
        }
    });
});

function checkConnectionStatus() {
    var checkCount = 0;
    var maxChecks = 20; // 10秒
    
    var statusCheck = setInterval(function() {
        $.getJSON('status')
            .done(function(data) {
                if (data.wifi.connected) {
                    clearInterval(statusCheck);
                    updateWiFiStatus(data);
                    alert('成功连接到新网络！\nIP地址: ' + data.wifi.ip);
                } else if (++checkCount >= maxChecks) {
                    clearInterval(statusCheck);
                    alert('无法连接到新网络');
                }
            })
            .fail(function() {
                clearInterval(statusCheck);
            });
    }, 500);
}

// 更新WiFi显示
function updateWiFiDisplay() {
    // WiFi始终在STA模式下显示
    const staSettings = document.getElementById('sta-settings');
    if (staSettings) {
        staSettings.style.display = 'block';
    }
}

// gnss.survey_default from /api/v1/config: saved Survey-In values, or the module
// default while they are still factory values (refs #33, #37); legacy page
// values when absent.
function surveyDefaultsFromConfig(config) {
    const d = config && config.gnss && config.gnss.survey_default;
    const dur = d ? parseInt(d.min_duration) : NaN;
    const acc = d ? parseInt(d.acc_limit) : NaN;
    return {
        min_duration: Number.isFinite(dur) && dur > 0 ? dur : 30,
        acc_limit: Number.isFinite(acc) && acc > 0 ? acc : 10000
    };
}

// 更新位置模式显示
function needsFixedBaseSection() {
    return $('#gnss-mode').val() === '1';
}

function updatePosDisplay() {
    if (!needsFixedBaseSection()) {
        $('#survey-in-inputs').hide();
        $('#lla-inputs').hide();
        $('#survey-in-advanced-link').hide();
        return;
    }

    var posMode = parseInt($('#pos-mode').val());
    $('#survey-in-inputs').hide();
    $('#lla-inputs').toggle(posMode === 0);
    $('#survey-in-advanced-link').toggle(posMode === 2);
}

const messageGroupLocks = window.messageGroupLocks || {
    nmea: false,
    rtcm: false
};
window.messageGroupLocks = messageGroupLocks;

function refreshMessageGroupState(group) {
    const enableSelector = group === 'nmea' ? '#nmea-enabled' : '#rtcm-enabled';
    const messagesSelector = group === 'nmea' ? '#nmea-messages' : '#rtcm-messages';
    const locked = messageGroupLocks[group];
    const isEnabled = $(enableSelector).is(':checked');
    const shouldDisableMessages = locked || !isEnabled;

    $(`${messagesSelector} .message-toggle`).prop('disabled', shouldDisableMessages);
    $(`${messagesSelector} .message-item`).toggleClass('disabled', shouldDisableMessages);
}
window.refreshMessageGroupState = refreshMessageGroupState;

function setMessageGroupLocked(group, locked) {
    const configSelector = group === 'nmea' ? '#nmea-config' : '#rtcm-config';
    const enableSelector = group === 'nmea' ? '#nmea-enabled' : '#rtcm-enabled';

    messageGroupLocks[group] = locked;
    $(configSelector).toggleClass('message-group-disabled', locked);
    $(enableSelector).prop('disabled', locked);
    refreshMessageGroupState(group);
}
window.setMessageGroupLocked = setMessageGroupLocked;

function updateGnssModeTip() {
    const mode = $('#gnss-mode').val();
    const tip = $('#gnss-mode-tip');
    if (!tip.length) return;

    const tips = {
        '0': 'Rover mode outputs standard NMEA messages for navigation use. RTCM output stays disabled unless you switch to another mode.',
        '5': 'PPK mode outputs the Rover NMEA profile plus RTCM3 MSM7 messages 1077, 1087, 1097, 1117, and 1127. RTCM 1005 and ephemeris messages stay disabled.',
        '1': 'Base mode uses the fixed-position settings below and outputs the default RTCM correction set. Ephemeris RTCM messages stay disabled in the default Base profile.',
        '2': 'Unconfigured mode does not apply automatic GNSS message settings. Use serial, Bluetooth, or advanced commands if you need manual receiver control.',
        '3': 'Custom mode lets you choose exactly which NMEA and RTCM messages to output. If 1005 output is enabled, Survey-In mode will be enabled automatically to configure the base station position.',
        '4': 'Raw mode outputs MSM and ephemeris RTCM data for downstream processing. RTCM 1005 stays disabled in Raw mode because no fixed base position is applied.'
    };

    tip.text(tips[mode] || tips['2']);
    updateBle5hzWarning();
}

function updateBle5hzWarning() {
    var rate = parseInt($('#gnss-output-rate').val());
    $('#ble-5hz-warning').toggle(rate >= 5);
}

// 更新GNSS模式显示
function updateGNSSModeDisplay() {
    var mode = $('#gnss-mode').val();
    var outputRateSelect = $('#gnss-output-rate');
    var applyButton = $('#apply-gnss');
    var configSection = $('#gnss-config-section');
    var messageConfigSection = $('#message-config');

    if (mode === '2') {  // Unconfigured
        configSection.show();  // 显示配置选项
        messageConfigSection.hide();  // 隐藏消息配置
        applyButton.prop('disabled', false);  // 启用应用按钮
        
        // 禁用所有配置控件
        outputRateSelect.prop('disabled', true);
        
        // 设置为默认的未配置状态
        setMessageConfig('unconfig');
        setMessageGroupLocked('nmea', true);
        setMessageGroupLocked('rtcm', true);
        
        // 添加视觉提示
        $('#gnss-apply-status').text('Device is in unconfigured mode - all settings are disabled').css('color', '#f39c12');
    } else {
        configSection.show();  // 显示配置选项
        messageConfigSection.hide();
        applyButton.prop('disabled', false);  // 启用应用按钮
        
        // 默认启用 output rate，各模式可根据需要禁用
        outputRateSelect.prop('disabled', false);
        
        if (mode === '0') {  // Rover
            $('#fixed-position').hide();
            // output rate 已在 else 分支开头启用
            setMessageConfig('rover');
            setMessageGroupLocked('nmea', true);
            setMessageGroupLocked('rtcm', true);
        } else if (mode === '1') {  // Base
            $('#fixed-position').show();
            // Set programmatic change flag to avoid triggering change detection
            window.programmaticGnssChange = true;
            // Only set to 1Hz if not already set, to avoid triggering unnecessary changes
            if (outputRateSelect.val() !== '1') {
                outputRateSelect.val('1');
            }
            outputRateSelect.prop('disabled', true);
            
            // Note: Status display will show 1Hz automatically for Base mode
            
            updatePosDisplay();
            setMessageConfig('base');
            setMessageGroupLocked('nmea', true);
            setMessageGroupLocked('rtcm', true);
            // Clear the flag after all DOM operations are complete
            setTimeout(() => {
                window.programmaticGnssChange = false;
            }, 50);
        } else if (mode === '3') {  // Custom
            messageConfigSection.show();  // 显示消息配置

            $('#fixed-position').hide();
            // output rate 已在 else 分支开头启用

            // Custom模式下解锁消息配置，允许用户自定义
            setMessageGroupLocked('nmea', false);
            setMessageGroupLocked('rtcm', false);
            // 1005 在 custom 模式下可选
            $('#rtcm-1005-period').prop('disabled', false);

            // 从服务器获取当前检测到的消息配置
            loadMessageConfigForCustom();
        } else if (mode === '4') {  // Raw
            messageConfigSection.show();
            $('#fixed-position').hide();
            outputRateSelect.val('1').prop('disabled', true);
            setMessageConfig('raw');
            setMessageGroupLocked('nmea', true);
            setMessageGroupLocked('rtcm', true);
            // Raw 模式不允许发送 1005（无固定坐标支持）
            $('#rtcm-1005-period').prop('checked', false).prop('disabled', true);
        } else if (mode === '5') {  // PPK
            $('#fixed-position').hide();
            setMessageConfig('ppk');
            setMessageGroupLocked('nmea', true);
            setMessageGroupLocked('rtcm', true);
        }

        // 注意：配置变化检查现在由 handleGnssModeChange() 函数统一处理
        // 这里不再直接调用 checkGnssConfigChanges()，避免与 handleGnssModeChange() 的逻辑冲突
    }

    // v3.5d: GNSS mode 固定为 Rover，output rate 固定为 1Hz，不可修改
    // 放在末尾兜底，避免上面各分支（含 case '0' Rover）重新启用 output rate
    if (window.isNanoV35dUi) {
        $('#gnss-mode').prop('disabled', true);
        if (outputRateSelect.val() !== '1') {
            outputRateSelect.val('1');
        }
        outputRateSelect.prop('disabled', true);
    }

    updateFixedPositionVisibility();
    updateGnssModeTip();
}

// 根据模式设置消息配置
function setMessageConfig(mode) {
    // 默认配置
    const configs = {
        rover: {
            nmea: { enabled: true, gga: 1, gsa: 1, rmc: 1, gst: 1, gsv: 1, zda: 0, txt: 0 },
            rtcm: { enabled: false, 1077: 0, 1087: 0, 1097: 0, 1117: 0, 1127: 0, 1005: 0, 1019: 0, 1020: 0, 1042: 0, 1044: 0, 1046: 0 }
        },
        ppk: {
            nmea: { enabled: true, gga: 1, gsa: 1, rmc: 1, gst: 1, gsv: 1, zda: 0, txt: 0 },
            rtcm: { enabled: true, 1077: 1, 1087: 1, 1097: 1, 1117: 1, 1127: 1, 1005: 0, 1019: 0, 1020: 0, 1042: 0, 1044: 0, 1046: 0 }
        },
        raw: {
            nmea: { enabled: true, gga: 0, gsa: 0, rmc: 1, gst: 0, gsv: 0, zda: 0, txt: 0 },
            rtcm: { enabled: true, 1077: 1, 1087: 0, 1097: 1, 1117: 1, 1127: 1, 1005: 0, 1019: 1, 1020: 0, 1042: 1, 1044: 1, 1046: 1 }
        },
        custom: {
            nmea: { enabled: false, gga: 0, gsa: 0, rmc: 0, gst: 0, gsv: 0, zda: 0, txt: 0 },
            rtcm: { enabled: false, 1077: 0, 1087: 0, 1097: 0, 1117: 0, 1127: 0, 1005: 0, 1019: 0, 1020: 0, 1042: 0, 1044: 0, 1046: 0 }
        },
        unconfig: {
            nmea: { enabled: true, gga: 1, gsa: 1, rmc: 1, gst: 1, gsv: 1, zda: 1, txt: 1 },
            rtcm: { enabled: false, 1077: 0, 1087: 0, 1097: 0, 1117: 0, 1127: 0, 1005: 0, 1019: 0, 1020: 0, 1042: 0, 1044: 0, 1046: 0 }
        },
        base: {
            nmea: { enabled: false, gga: 1, gsa: 1, rmc: 1, gst: 1, gsv: 1, zda: 1, txt: 1 },
            rtcm: { enabled: true, 1077: 1, 1087: 0, 1097: 1, 1117: 1, 1127: 1, 1005: 1, 1019: 0, 1020: 0, 1042: 0, 1044: 0, 1046: 0 }
        }
    };
    
    const config = configs[mode];
    if (!config) return;
    
    // 设置 NMEA 配置
    $('#nmea-enabled').prop('checked', config.nmea.enabled);
    $('#nmea-gga-period').prop('checked', !!config.nmea.gga);
    $('#nmea-gsa-period').prop('checked', !!config.nmea.gsa);
    $('#nmea-rmc-period').prop('checked', !!config.nmea.rmc);
    $('#nmea-gst-period').prop('checked', !!config.nmea.gst);
    $('#nmea-gsv-period').prop('checked', !!config.nmea.gsv);
    $('#nmea-zda-period').prop('checked', !!config.nmea.zda);
    $('#nmea-txt-period').prop('checked', !!config.nmea.txt);
    
    // 设置 RTCM 配置
    $('#rtcm-enabled').prop('checked', config.rtcm.enabled);
    $('#rtcm-1077-period').prop('checked', !!config.rtcm[1077]);
    $('#rtcm-1087-period').prop('checked', !!config.rtcm[1087]);
    $('#rtcm-1097-period').prop('checked', !!config.rtcm[1097]);
    $('#rtcm-1117-period').prop('checked', !!config.rtcm[1117]);
    $('#rtcm-1127-period').prop('checked', !!config.rtcm[1127]);
    $('#rtcm-1005-period').prop('checked', !!config.rtcm[1005]);
    $('#rtcm-1019-period').prop('checked', !!config.rtcm[1019]);
    $('#rtcm-1020-period').prop('checked', !!config.rtcm[1020]);
    $('#rtcm-1042-period').prop('checked', !!config.rtcm[1042]);
    $('#rtcm-1044-period').prop('checked', !!config.rtcm[1044]);
    $('#rtcm-1046-period').prop('checked', !!config.rtcm[1046]);
    
    // 控制消息子选项的显示/隐藏
    $('#nmea-messages').toggle(config.nmea.enabled);
    $('#rtcm-messages').toggle(config.rtcm.enabled);
    
    // 控制 toggle-icon 的显示/隐藏
    $('#nmea-config .toggle-icon').toggle(config.nmea.enabled);
    $('#rtcm-config .toggle-icon').toggle(config.rtcm.enabled);
    
    refreshMessageGroupState('nmea');
    refreshMessageGroupState('rtcm');
    updateFixedPositionVisibility();
}

function updateFixedPositionVisibility() {
    const shouldShow = needsFixedBaseSection();
    $('#fixed-position').toggle(shouldShow);
    if (!shouldShow) {
        $('#survey-in-inputs').hide();
        $('#lla-inputs').hide();
        return;
    }
    updatePosDisplay();
}
window.updateFixedPositionVisibility = updateFixedPositionVisibility;

// Custom mode: 从服务器获取当前检测到的消息配置
async function loadMessageConfigForCustom() {
    try {
        const response = await fetch('/api/v1/config');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const apiResponse = await response.json();
        const config = apiResponse.data;
        
        if (config.gnss && config.gnss.config && config.gnss.config.msg) {
            loadMessageConfig(config.gnss.config.msg);
        }
    } catch (error) {
        console.error('Failed to load message config for Custom mode:', error);
    }
}

// 获取当前消息配置
function getMessageConfig() {
    const nmeaEnabled = $('#nmea-enabled').is(':checked');
    const rtcmEnabled = $('#rtcm-enabled').is(':checked');

    return {
        nmea: {
            enabled: nmeaEnabled,
            gga: nmeaEnabled && $('#nmea-gga-period').is(':checked') ? 1 : 0,
            gsa: nmeaEnabled && $('#nmea-gsa-period').is(':checked') ? 1 : 0,
            rmc: nmeaEnabled && $('#nmea-rmc-period').is(':checked') ? 1 : 0,
            gst: nmeaEnabled && $('#nmea-gst-period').is(':checked') ? 1 : 0,
            gsv: nmeaEnabled && $('#nmea-gsv-period').is(':checked') ? 1 : 0,
            zda: nmeaEnabled && $('#nmea-zda-period').is(':checked') ? 1 : 0,
            txt: nmeaEnabled && $('#nmea-txt-period').is(':checked') ? 1 : 0
        },
        rtcm: {
            enabled: rtcmEnabled,
            1077: rtcmEnabled && $('#rtcm-1077-period').is(':checked') ? 1 : 0,
            1087: rtcmEnabled && $('#rtcm-1087-period').is(':checked') ? 1 : 0,
            1097: rtcmEnabled && $('#rtcm-1097-period').is(':checked') ? 1 : 0,
            1117: rtcmEnabled && $('#rtcm-1117-period').is(':checked') ? 1 : 0,
            1127: rtcmEnabled && $('#rtcm-1127-period').is(':checked') ? 1 : 0,
            1005: rtcmEnabled && $('#rtcm-1005-period').is(':checked') ? 1 : 0,
            1019: rtcmEnabled && $('#rtcm-1019-period').is(':checked') ? 1 : 0,
            1020: rtcmEnabled && $('#rtcm-1020-period').is(':checked') ? 1 : 0,
            1042: rtcmEnabled && $('#rtcm-1042-period').is(':checked') ? 1 : 0,
            1044: rtcmEnabled && $('#rtcm-1044-period').is(':checked') ? 1 : 0,
            1046: rtcmEnabled && $('#rtcm-1046-period').is(':checked') ? 1 : 0
        }
    };
}

// 监听GNSS mode变化
$('#gnss-mode').on('change', function() {
    handleGnssModeChange();
});

$('#gnss-output-rate').on('change', function() {
    updateBle5hzWarning();
});

// 获取GNSS模式名称的正确映射
function getGnssModeNameByValue(value) {
    const modeMap = {
        0: 'Rover',
        1: 'Base',
        2: 'Unconfigured',
        3: 'Custom',
        4: 'RawData',
        5: 'PPK'
    };
    return modeMap[value] || 'Unknown';
}

function normalizeGnssMode(value) {
    const intVal = parseInt(value);
    return (intVal >= 0 && intVal <= 5) ? intVal : 2;
}

// 获取位置模式名称的正确映射
function getPositionModeNameByValue(value) {
    const positionModeMap = {
        0: 'Fixed Lat/Lon/H',
        1: 'Fixed ECEF (legacy)',
        2: 'Auto'
    };
    return positionModeMap[value] || 'Unknown';
}

// 收集当前GNSS设置的JSON数据
function getCurrentGnssSettingsJson() {
    const gnssModeVal = $('#gnss-mode').val();
    const gnssMode = gnssModeVal !== null && gnssModeVal !== undefined ? parseInt(gnssModeVal) : 2;
    const positionModeVal = $('#pos-mode').val();
    const positionMode = positionModeVal !== null && positionModeVal !== undefined ? parseInt(positionModeVal) : 2;
    
    const gnssSettings = {
        mode: gnssMode,
        mode_name: getGnssModeNameByValue(gnssMode),
        output_rate: parseInt($('#gnss-output-rate').val()) || 1,
        
        // 消息配置
        messages: {
            nmea: {
                enabled: $('#nmea-enabled').is(':checked'),
                gga: $('#nmea-gga-period').is(':checked') ? 1 : 0,
                gsa: $('#nmea-gsa-period').is(':checked') ? 1 : 0,
                rmc: $('#nmea-rmc-period').is(':checked') ? 1 : 0,
                gst: $('#nmea-gst-period').is(':checked') ? 1 : 0,
                gsv: $('#nmea-gsv-period').is(':checked') ? 1 : 0,
                zda: $('#nmea-zda-period').is(':checked') ? 1 : 0,
                txt: $('#nmea-txt-period').is(':checked') ? 1 : 0
            },
            rtcm: {
                enabled: $('#rtcm-enabled').is(':checked'),
                1077: $('#rtcm-1077-period').is(':checked') ? 1 : 0,
                1087: $('#rtcm-1087-period').is(':checked') ? 1 : 0,
                1097: $('#rtcm-1097-period').is(':checked') ? 1 : 0,
                1117: $('#rtcm-1117-period').is(':checked') ? 1 : 0,
                1127: $('#rtcm-1127-period').is(':checked') ? 1 : 0,
                1005: $('#rtcm-1005-period').is(':checked') ? 1 : 0,
                1019: $('#rtcm-1019-period').is(':checked') ? 1 : 0,
                1020: $('#rtcm-1020-period').is(':checked') ? 1 : 0,
                1042: $('#rtcm-1042-period').is(':checked') ? 1 : 0,
                1044: $('#rtcm-1044-period').is(':checked') ? 1 : 0,
                1046: $('#rtcm-1046-period').is(':checked') ? 1 : 0
            }
        },
        
        // 固定基站位置配置（如果是Base模式）
        fixed_base: {
            position_mode: positionMode,
            position_mode_name: getPositionModeNameByValue(positionMode),
            survey: {
                min_duration: parseInt($('#min-duration').val()) || 30,
                acc_limit: parseInt($('#acc-limit').val()) || 10000
            },
            llax: {
                lat: $('#latitude').val() || '0',
                lon: $('#longitude').val() || '0',
                alt: $('#altitude').val() || '0'
            }
        },
        
        // UI状态
        ui_state: {
            message_config_visible: $('#message-config').is(':visible'),
            fixed_position_visible: $('#fixed-position').is(':visible'),
            nmea_content_visible: $('#nmea-content').is(':visible'),
            rtcm_content_visible: $('#rtcm-content').is(':visible'),
            survey_inputs_visible: $('#survey-in-inputs').is(':visible'),
            lla_inputs_visible: $('#lla-inputs').is(':visible')
        }
    };
    
    return gnssSettings;
}

// 将函数暴露到window对象，以便其他脚本可以调用
window.getCurrentGnssSettingsJson = getCurrentGnssSettingsJson;

// 处理GNSS模式变化的专用函数
function handleGnssModeChange() {
    // 先更新显示
    updateGNSSModeDisplay();
    
    // 等待DOM更新和programmaticGnssChange标志清除完成后，再检查配置变化
    // 使用递归检查确保programmaticGnssChange已被清除
    function waitAndCheck() {
        if (window.programmaticGnssChange) {
            // 如果还在程序化变更中，继续等待
            setTimeout(waitAndCheck, 5);
        } else {
            // programmaticGnssChange已清除，输出切换后的配置
            const currentSettings = getCurrentGnssSettingsJson();
            console.log(`=== GNSS Mode Changed - Mode: ${currentSettings.mode} (${currentSettings.mode_name}) ===`);
            
            // 可以安全检查配置变化
            if (typeof window.checkGnssConfigChanges === 'function') {
                window.checkGnssConfigChanges();
            } else {
                console.error('checkGnssConfigChanges function not found in window scope');
            }
        }
    }
    
    // 开始等待和检查
    setTimeout(waitAndCheck, 10);
}

// 监听Position mode变化
$('#pos-mode').on('change', function() {
    updatePosDisplay();
    // 延迟检查配置变化，确保DOM更新完成
    setTimeout(() => {
        if (!window.programmaticGnssChange && window.checkGnssConfigChanges) {
            window.checkGnssConfigChanges();
        }
    }, 10);
});

// 加载配置
async function loadConfig() {
    let ntripClientSelected = false;
    let configFailed = false;
    try {
        // Set programmatic change flag at the very beginning to prevent any change events during loading
        window.programmaticGnssChange = true;
        
        const response = await fetch('/api/v1/config');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const apiResponse = await response.json();
        const config = apiResponse.data; // 从V1 API的data字段获取配置
        
        console.log('Loaded config:', config);
        setBoardVariantUiFromConfig(config);

        // 更新 RTCM source
        if (config.rtcm && config.rtcm.source !== undefined) {
            $('#rtcm-source').val(config.rtcm.source);
            // Update NTRIP client and TCP client section visibility based on RTCM source
            const isNtripClient = config.rtcm.source === 2;
            const isTcpClient = config.rtcm.source === 3;
            $('#ntrip-client-section').toggle(isNtripClient);
            $('#tcp-client-section').toggle(isTcpClient);
            ntripClientSelected = isNtripClient;
            
            // Hide Apply button and set initial status
            $('#apply-rtcm-source').hide();
            const sourceName = getRtcmSourceDisplayName(config.rtcm.source);
            $('#rtcm-apply-status').text(`Current source: ${sourceName}`).css('color', '#2ecc71');
            
            // Save initial RTCM Source configuration state
            window.initialRtcmSourceConfig = {
                source: parseInt(config.rtcm.source)
            };
        }

        // 更新 NTRIP server 配置
        if (config.ntrip && config.ntrip.server) {
            const ntrips = config.ntrip.server;
            // The live/active values are the top-level fields (what Apply
            // actually persists and what's currently running); `custom` is a
            // separate remembered-form-values profile that can be stale or
            // empty (e.g. config set outside the web UI), so prefer the
            // top-level fields and only fall back to `custom` for anything
            // top-level doesn't carry.
            const customServer = ntrips.custom || {};
            // 设置启用状态 - 直接使用 enabled 字段
            const isEnabled = ntrips.enabled === true;
            $('#ntrip-server-enabled').prop('checked', isEnabled);
            // Keep the card body visible for status and pending disable messages.
            $('#ntrip-server-config').toggle(isEnabled);
            $('#ntrip-server-server').val(ntrips.server || customServer.server || '');
            $('#ntrip-server-port').val(ntrips.port || customServer.port || 2101);
            $('#ntrip-server-auth').val(ntrips.auth || customServer.auth || '');
            $('#ntrip-server-mountpoint').val(ntrips.mountpoint || customServer.mountpoint || '');

            // 更新 NTRIP server source
            if (ntrips.source !== undefined) {
                $('#ntrip-server-source').val(ntrips.source);
            } else if (customServer.source !== undefined) {
                $('#ntrip-server-source').val(customServer.source);
            }
            $('#ntrip-server-service-type').val('custom');

            // Initialize NTRIP server Apply button status and save initial state
            $('#apply-ntrip-server').hide();
            const serverPort = ntrips.port || 2101;
            if (isEnabled) {
                $('#ntrip-server-apply-status').text(`NTRIP server is enabled and running on port ${serverPort}`).css('color', '#2ecc71');
            } else {
                $('#ntrip-server-apply-status').text('NTRIP server is disabled').css('color', '#666');
            }

            window.initialNtripServerConfig = {
                enabled: Boolean(isEnabled),
                source: parseInt(ntrips.source !== undefined ? ntrips.source : (customServer.source !== undefined ? customServer.source : 0), 10) || 0,
                server: ntrips.server || customServer.server || '',
                port: parseInt(ntrips.port || customServer.port || 2101, 10) || 2101,
                mountpoint: ntrips.mountpoint || customServer.mountpoint || '',
                auth: ntrips.auth || customServer.auth || '',
                use_datagnss: false,
                datagnss_email: '',
                datagnss_token: ''
            };
            window.ntripServerPendingDisable = false;
            if (typeof window.setNtripServerConfigLocked === 'function') {
                window.setNtripServerConfigLocked(false);
            }
        }

        // 更新 NTRIP client 配置
        if (config.ntrip && config.ntrip.client) {
            const ntripc = config.ntrip.client;
            // See the NTRIP server block above: prefer the top-level (live)
            // fields over the separate `custom` remembered-form profile.
            const customClient = ntripc.custom || {};
            const isEnabled = ntripc.enabled === true;
            $('#ntrip-client-enabled').prop('checked', isEnabled);
            $('#ntrip-client-config').toggle(isEnabled);
            $('#ntrip-client-server').val(ntripc.server || customClient.server || '');
            $('#ntrip-client-version').val(ntripc.ver || 1);
            $('#ntrip-client-port').val(ntripc.port || customClient.port || 2101);
            $('#ntrip-client-mountpoint').val(ntripc.mountpoint || customClient.mountpoint || '');
            $('#ntrip-client-username').val(ntripc.user || customClient.user || '');
            $('#ntrip-client-password').val(ntripc.password || customClient.password || '');
            const clientSendGga = (typeof ntripc.send_gga === 'boolean') ? ntripc.send_gga :
                ((typeof customClient.send_gga === 'boolean') ? customClient.send_gga : true);
            $('#ntrip-client-send-gga').prop('checked', clientSendGga);
            $('#ntrip-client-service-type').val('custom');

            // Initialize NTRIP client status
            $('#apply-ntrip-client').hide();
            if (isEnabled) {
                $('#ntrip-client-apply-status').text('NTRIP client is enabled and configured').css('color', '#2ecc71');
            } else {
                $('#ntrip-client-apply-status').text('NTRIP client is disabled').css('color', '#666');
            }

            window.initialNtripClientConfig = {
                enabled: Boolean(isEnabled),
                version: parseInt(ntripc.ver !== undefined ? ntripc.ver : 1, 10) || 1,
                server: ntripc.server || customClient.server || '',
                port: parseInt(ntripc.port || customClient.port || 2101, 10) || 2101,
                mountpoint: ntripc.mountpoint || customClient.mountpoint || '',
                user: ntripc.user || customClient.user || '',
                password: ntripc.password || customClient.password || '',
                send_gga: clientSendGga,
                use_datagnss: false,
                datagnss_email: '',
                datagnss_token: ''
            };
            window.ntripClientPendingDisable = false;
            if (typeof window.setNtripClientConfigLocked === 'function') {
                window.setNtripClientConfigLocked(false);
            }
        } else {
            window.initialNtripClientConfig = {
                enabled: false,
                version: 1,
                server: '',
                port: 2101,
                mountpoint: '',
                user: '',
                password: '',
                send_gga: true,
                use_datagnss: false,
                datagnss_email: '',
                datagnss_token: ''
            };
        }

        setTimeout(() => {
            if (typeof window.checkNtripClientConfigChanges === 'function') {
                window.checkNtripClientConfigChanges();
            }
        }, 0);

        // Load TCP client config from separate API
        $.ajax({
            url: '/api/v1/tcp_client/config',
            method: 'GET',
            dataType: 'json',
            success: function(tcpConfig) {
                const tcpEnabled = tcpConfig.enabled === true;
                $('#tcp-client-enabled').prop('checked', tcpEnabled);
                const hostPort = tcpConfig.host && tcpConfig.port ? (tcpConfig.host + ':' + tcpConfig.port) : '';
                $('#tcp-client-host').val(hostPort);
                $('#apply-tcp-client').hide();
                if (tcpEnabled) {
                    $('#tcp-client-apply-status').text('TCP client is enabled and configured').css('color', '#2ecc71');
                } else {
                    $('#tcp-client-apply-status').text('TCP client is disabled').css('color', '#666');
                }
                window.initialTcpClientConfig = {
                    enabled: tcpEnabled,
                    hostPort: hostPort
                };
                setTimeout(() => {
                    if (typeof window.checkTcpClientConfigChanges === 'function') {
                        window.checkTcpClientConfigChanges();
                    }
                }, 0);
            },
            error: function() {
                console.log('TCP client config not available');
                window.initialTcpClientConfig = { enabled: false, hostPort: '' };
            }
        });

        // 更新WiFi设置
        if (config.wifi) {
            if (config.wifi.sta) {
                const ssidSelect = $('#sta-ssid');
                const ssidInput = $('#sta-ssid-input');
                
                if (config.wifi.sta.ssid) {
                    const ssidExists = ssidSelect.find(`option[value="${config.wifi.sta.ssid}"]`).length > 0;
                    if (!ssidExists && config.wifi.sta.ssid !== '') {
                        ssidSelect.append($('<option>', {
                            value: config.wifi.sta.ssid,
                            text: config.wifi.sta.ssid
                        }));
                    }
                    ssidSelect.val(config.wifi.sta.ssid || '');
                }
                
                $('#sta-password').val('');

                // Save initial WiFi configuration state
                window.initialWiFiConfig = {
                    ssid: config.wifi.sta.ssid || '',
                    password: '',
                    connected: false, // Will be updated by WebSocket
                    rssi: null,
                    ip: null
                };
            }
        }

        // 首先设置所有输入区域为隐藏状态
        $('#fixed-position').hide();
        $('#survey-in-inputs').hide();
        $('#lla-inputs').hide();
        
        // 更新GNSS设置
        if (config.gnss) {
            // 设置GNSS模式，如果未定义则设为未配置状态(2)
            const rawMode = config.gnss.mode !== undefined ? config.gnss.mode : 2;
            const normalizedMode = normalizeGnssMode(rawMode);
            $('#gnss-mode').val(normalizedMode);
            
            // 显示所有配置选项和消息配置
            $('#gnss-config-section').show();
            $('#message-config').show();
            $('#apply-gnss').prop('disabled', false);
            
            // 根据模式设置输出率和显示配置 - 适配新的API结构
            const outputRateSelect = $('#gnss-output-rate');
            
            // 使用新的统一config结构
            const gnssConfig = config.gnss.config;

            // Survey-In 默认值随 GNSS 模组固件变化（1207*: 60 s / 3000 mm），
            // 没有已保存的 Survey-In 参数时用它填入输入框（refs #33）。
            const surveyDefault = surveyDefaultsFromConfig(config);
            if (!(config.gnss.fixed_base && config.gnss.fixed_base.survey)) {
                $('#min-duration').val(surveyDefault.min_duration);
                $('#acc-limit').val(surveyDefault.acc_limit);
            }
            
            switch(normalizedMode) {
                case 0: // Rover
                    outputRateSelect.prop('disabled', false);
                    $('#fixed-position').hide();
                    break;
                case 1: // Base
                    outputRateSelect.val('1');
                    outputRateSelect.prop('disabled', true);
                    $('#fixed-position').show();
                    // 加载固定基站配置（新结构下直接在gnss根级别，且只在Base模式时存在）
                    if (config.gnss.fixed_base) {
                        const fixedBase = config.gnss.fixed_base;
                        const rawPosMode = fixedBase.mode !== undefined ? fixedBase.mode : 2;
                        const normalizedPosMode = (rawPosMode === 0 || rawPosMode === 2) ? rawPosMode : 0;
                        $('#pos-mode').val(normalizedPosMode);

                            if (fixedBase.survey) {
                                $('#min-duration').val(fixedBase.survey.min_duration || 30);
                                $('#acc-limit').val(fixedBase.survey.acc_limit || 10000);
                            }

                            if (normalizedPosMode === 0) {
                                $('#lla-inputs').show();
                                if (fixedBase.llax) {
                                    $('#latitude').val(fixedBase.llax.lat || '0');
                                    $('#longitude').val(fixedBase.llax.lon || '0');
                                    $('#altitude').val(fixedBase.llax.alt || '0');
                                }
                            }
                        updatePosDisplay();
                    }
                    break;
                case 2: // Unconfigured
                default:
                    outputRateSelect.prop('disabled', false);
                    $('#fixed-position').hide();
                    break;
                case 3: // Custom
                    outputRateSelect.prop('disabled', false);
                    $('#fixed-position').hide();
                    // Custom模式下，消息配置会根据当前检测到的消息自动勾选
                    break;
                case 5: // PPK
                    outputRateSelect.prop('disabled', false);
                    $('#fixed-position').hide();
                    break;
            }
            
            // 设置输出率（从统一的config结构获取）
            if (gnssConfig && gnssConfig.output_rate) {
                outputRateSelect.val(gnssConfig.output_rate);
            } else {
                outputRateSelect.val(1); // 默认值
            }
            
            // 加载消息配置（从统一的config结构获取）
            if (gnssConfig && gnssConfig.msg) {
                loadMessageConfig(gnssConfig.msg);
            } else {
                // 使用默认配置
                const modeConfigMap = { 0: 'rover', 1: 'base', 2: 'unconfig', 3: 'custom', 4: 'raw', 5: 'ppk' };
                setMessageConfig(modeConfigMap[normalizedMode] || 'unconfig');
            }

            // v3.5d: GNSS mode 固定为 Rover（config.gnss.mode 后端已强制为 0，这里仅确保下拉框同步显示）
            if (window.isNanoV35dUi) {
                $('#gnss-mode').val('0');
            }
        }

        // 更新 External Port 设置
        if (config.external_port && config.external_port.baud) {
            $('#external-baud').val(config.external_port.baud);
        } else {
            $('#external-baud').val(57600);  // 默认值
        }

        // 更新 TCP Server 设置
        if (config.tcp_server && config.tcp_server.enabled !== undefined) {
            $('#tcp-server-enabled').prop('checked', config.tcp_server.enabled);
            
            // Initialize TCP server status and save initial state
            $('#apply-tcp-server').hide();
            if (config.tcp_server.enabled) {
                $('#tcp-server-apply-status').text('TCP server is enabled and running').css('color', '#2ecc71');
            } else {
                $('#tcp-server-apply-status').text('TCP server is disabled').css('color', '#666');
            }
            
            // Save initial TCP Server configuration state
            window.initialTcpServerConfig = {
                enabled: Boolean(config.tcp_server.enabled)
            };
        }

        // Initialize External Port Apply button status and save initial state
        $('#apply-external-port').hide();
        const currentBaud = (config.external_port && config.external_port.baud) || 57600;
        const currentSwapRxTx = (config.external_port && config.external_port.swap_rx_tx) || false;
        const currentGnssOutput = (config.external_port && config.external_port.gnss_output) || false;
        const currentOutputToTelemetry = (config.external_port && config.external_port.output_to_telemetry) || false;
        const swapRxTx = currentSwapRxTx ? ' (RX/TX swapped)' : '';
        const forwardText = currentGnssOutput ? ' (GNSS forwarding enabled)' : '';
        $('#external-port-apply-status').text(`External port: ${currentBaud} bps${swapRxTx}${forwardText}`).css('color', '#2ecc71');
        
        // Save initial External Port configuration state
        window.initialExternalPortConfig = {
            baud: parseInt(currentBaud),
            swap_rx_tx: Boolean(currentSwapRxTx),
            gnss_output: Boolean(currentGnssOutput),
            output_to_telemetry: Boolean(currentOutputToTelemetry)
        };

        // Initialize GNSS Apply button status and save initial state
        $('#apply-gnss').hide();
         const gnssMode = config.gnss ? normalizeGnssMode(config.gnss.mode) : 2;
        const gnssRate = (config.gnss && (config.gnss.output_rate || (config.gnss.config && config.gnss.config.output_rate))) || 1;
         const modeName = getGnssModeNameByValue(gnssMode);
        $('#gnss-apply-status').text(`GNSS: ${modeName} mode, ${gnssRate} Hz output`).css('color', '#2ecc71');
        
        // Save initial GNSS configuration state for comparison
        window.initialGnssConfig = {
            mode: parseInt(gnssMode),
            output_rate: parseInt(gnssRate),
            pos_mode: config.gnss && config.gnss.fixed_base ? parseInt(config.gnss.fixed_base.mode) : 2,
            min_duration: config.gnss && config.gnss.fixed_base && config.gnss.fixed_base.survey ? 
                         parseInt(config.gnss.fixed_base.survey.min_duration) : 30,
            acc_limit: config.gnss && config.gnss.fixed_base && config.gnss.fixed_base.survey ? 
                      parseInt(config.gnss.fixed_base.survey.acc_limit) : 10000,
            latitude: config.gnss && config.gnss.fixed_base && config.gnss.fixed_base.llax ? 
                     String(config.gnss.fixed_base.llax.lat) : '0',
            longitude: config.gnss && config.gnss.fixed_base && config.gnss.fixed_base.llax ? 
                      String(config.gnss.fixed_base.llax.lon) : '0',
            altitude: config.gnss && config.gnss.fixed_base && config.gnss.fixed_base.llax ? 
                     String(config.gnss.fixed_base.llax.alt) : '0'
        };
        
        // Save initial message configuration after a short delay to ensure DOM is updated
        setTimeout(() => {
            if (window.initialGnssConfig && window.getCurrentMessageConfig) {
                window.initialGnssConfig.messages = window.getCurrentMessageConfig();
            }
        }, 50);
        
        // Clear the flag after all initialization is complete
        setTimeout(() => {
            window.programmaticGnssChange = false;
        }, 200);

        // 更新 RX/TX 交换设置
        if (config.external_port && config.external_port.swap_rx_tx !== undefined) {
            $('#swap-external-port-rx-tx').prop('checked', config.external_port.swap_rx_tx);
        }

        // 更新 GNSS data forwarding 设置
        if (config.external_port && config.external_port.gnss_output !== undefined) {
            $('#gnss-data-serial2-output-enabled').prop('checked', config.external_port.gnss_output);
        }

        // 更新 Output to telemetry radio 设置
        if (config.external_port && config.external_port.output_to_telemetry !== undefined) {
            $('#output-to-telemetry-radio').prop('checked', config.external_port.output_to_telemetry);
        }

        // v3.5d: fixed 115200 baud, RX/TX swap not allowed
        if (config.hardware && config.hardware.is_nano_v35d) {
            $('#external-baud').val('115200').prop('disabled', true);
            $('#swap-external-port-rx-tx').prop('checked', false).prop('disabled', true);
            const forwardText35d = currentGnssOutput ? ' (GNSS forwarding enabled)' : '';
            $('#external-port-apply-status').text(`External port: 115200 bps${forwardText35d}`).css('color', '#2ecc71');
            window.initialExternalPortConfig.baud = 115200;
            window.initialExternalPortConfig.swap_rx_tx = false;
        } else {
            $('#external-baud').prop('disabled', false);
            $('#swap-external-port-rx-tx').prop('disabled', false);
        }

        // 更新显示状态
        updateWiFiDisplay();
        
        // 初始化消息组折叠/展开功能
        initMessageToggle();
        
        // Cache config for reuse (avoids duplicate fetch in loadConfigForOverallStatus)
        window.cachedConfig = config;
        window.cachedConfigTime = Date.now();

        // System information belongs to the System page in the split UI.
        if (document.body.dataset.page === 'system' || !document.body.dataset.page) {
            await loadDeviceInfo();
        }

        // 初始化WiFi配置检查
        setTimeout(() => {
            if (window.checkWiFiConfigChanges) {
                window.checkWiFiConfigChanges();
            }
        }, 100);

        showStatus('Configuration loaded successfully', true, 'settings');
    } catch (error) {
        configFailed = true;
        console.error('Error loading config:', error);
        showStatus('Failed to load configuration: ' + error.message, false, document.body.dataset.page === 'gnss' ? 'gnss' : 'settings');
    } finally {
        window.UiCore?.finishNtripShortcut?.(!configFailed && ntripClientSelected, configFailed);
    }
}

// Message group toggle functionality
function initMessageToggle() {
    // Set default collapsed state
    $('.message-content').hide().addClass('collapsed');
    $('.toggle-icon').text('+');
    
    // Add click handler for message group headers
    $('.message-group-header').off('click').on('click', function(e) {
        // Don't toggle if clicking on checkbox or label
        if ($(e.target).is('input[type="checkbox"]') || $(e.target).is('label') || $(e.target).closest('.custom-control').length > 0) {
            return;
        }
        
        const toggleType = $(this).data('toggle');
        const contentElement = $(`#${toggleType}-content`);
        const iconElement = $(this).find('.toggle-icon');
        
        if (contentElement.hasClass('collapsed')) {
            // Expand
            contentElement.removeClass('collapsed').addClass('expanded').slideDown(300);
            iconElement.text('−');
        } else {
            // Collapse
            contentElement.removeClass('expanded').addClass('collapsed').slideUp(300);
            iconElement.text('+');
        }
    });
    
    // Prevent checkbox clicks from bubbling up to header
    $('.message-group-header .custom-control').off('click').on('click', function(e) {
        e.stopPropagation();
    });
}

// Function to load and display static device information
// Returns a Promise so callers can await it (avoids concurrent HTTP requests)
function loadDeviceInfo() {
    return fetch('/api/v1/system/info')
        .then(function(response) { return response.json(); })
        .then(function(data) {
            if (data && data.device) {
                const modelEl = $('#device-model-static').empty();
                modelEl.append(document.createTextNode(data.device.model || '-'));
                if (data.device.partno) {
                    modelEl.append(
                        $('<span class="model-partno"></span>').text(' (P/N: ' + data.device.partno + ')')
                    );
                }
                $('#device-id-static').text((data.device.id || '-').toUpperCase());
                const currentFw = data.device.firmware || '-';
                $('#fw-ver-static').text(currentFw);
                $('#gnss-version').text(data.device.gnss_version || '-');
            } else {
                console.error('Device info not found in API response');
            }
        })
        .catch(function(error) {
            console.error('Failed to load device info:', error);
            $('#device-model-static').text('Error');
            $('#device-id-static').text('Error');
            $('#fw-ver-static').text('Error');
            $('#gnss-version').text('Error');
        });
}

// 获取并显示firmware version
function loadFirmwareVersion() {
    $.ajax({
        url: '/api/v1/config',
        method: 'GET',
        timeout: 5000,
        success: function(response) {
            if (response && response.data && response.data.device && response.data.device.firmware) {
                $('#footer-fw-version').text(response.data.device.firmware);
            } else {
                $('#footer-fw-version').text('Unknown');
            }
        },
        error: function() {
            // 尝试备用API
            $.ajax({
                url: '/system',
                method: 'GET',
                timeout: 5000,
                success: function(data) {
                    if (data && data.device && data.device.firmware) {
                        $('#footer-fw-version').text(data.device.firmware);
                    } else {
                        $('#footer-fw-version').text('Unknown');
                    }
                },
                error: function() {
                    $('#footer-fw-version').text('Unknown');
                }
            });
        }
    });
}
;

/* websocket.js */
// servicesFresh is false for a realtime frame without services: data.services
// is then the merged copy of an older stats frame.
function updateSystemInfo(data, servicesFresh = true) {
    try {
        // NTRIP Client status
        if (data.services && data.services.ntrip_client) {
            if (data.services.ntrip_client.enabled) {
                $('#ntrip-client-status').text(data.services.ntrip_client.connected ? 'Connected' : 'Connecting');
                $('#ntrip-client-bytes').text(formatBytes(data.services.ntrip_client.total_bytes || 0));
                $('#ntrip-client-rate').text(((data.services.ntrip_client.rate_bps || 0) / 1024).toFixed(2) + ' KB/s');
            } else {
                $('#ntrip-client-status').text('Disabled');
                $('#ntrip-client-bytes').text('-');
                $('#ntrip-client-rate').text('-');
            }
        }
        
        // NTRIP Server status
        if (data.services && data.services.ntrip_server) {
            if (data.services.ntrip_server.enabled) {
                $('#ntrip-server-status').text('Running on port ' + (data.services.ntrip_server.port || '-'));
                $('#ntrip-server-clients').text(data.services.ntrip_server.connected ? 'Upstream connected' : 'Upstream disconnected');
            } else {
                $('#ntrip-server-status').text('Disabled');
                $('#ntrip-server-clients').text('-');
            }
        }
        
        // TCP Server status
        if (data.services && data.services.tcp_server) {
            if (data.services.tcp_server.enabled) {
                $('#tcp-server-status').text('Running on port ' + (data.services.tcp_server.port || '-'));
                $('#tcp-server-clients').text(data.services.tcp_server.clients || 0);
            } else {
                $('#tcp-server-status').text('Disabled');
                $('#tcp-server-clients').text('-');
            }
        }

        // GNSS Status now handled by WebSocket - removed HTTP polling version

        // Update overall status
        updateOverallStatus(data, servicesFresh);
    } catch (error) {
        console.error('Error updating system info:', error);
    }
}

// Helper function for GNSS fix status color
function getFixStatusColor(status) {
    switch(status) {
        case 0: return '#e74c3c'; // red - NO_FIX
        case 1: return '#f1c40f'; // yellow - SINGLE
        case 2: return '#3498db'; // blue - DGPS
        case 3: return '#9b59b6'; // purple - PPS
        case 4: return '#2ecc71'; // green - RTK_FIX
        case 5: return '#1abc9c'; // turquoise - RTK_FLOAT
        case 6: return '#e67e22'; // orange - ESTIMATED
        default: return '#95a5a6'; // grey - UNKNOWN
    }
}

// Schema 2 transports the numeric fix code at realtime rate. Derive the label
// locally so RTK state changes are not delayed until the next stats frame.
function getFixStatusText(status) {
    switch(status) {
        case 0: return 'No Fix';
        case 1: return 'Single';
        case 2: return 'DGPS';
        case 4: return 'RTK Fixed';
        case 5: return 'RTK Float';
        case 6: return 'Estimated';
        default: return 'Unknown';
    }
}

function formatGnssUtcTime(utc) {
    if (typeof utc !== 'string' || utc.length < 6) return '-';
    var formatted = utc.slice(0, 2) + ':' + utc.slice(2, 4) + ':' + utc.slice(4, 6);
    var dot = utc.indexOf('.');
    if (dot >= 0 && dot + 1 < utc.length && /\d/.test(utc.charAt(dot + 1))) {
        formatted += '.' + utc.charAt(dot + 1);
    }
    return formatted;
}

function formatRate(bps) {
    if (!bps || bps <= 0) {
        return '0 B/s';
    }
    if (bps < 10000) {
        return `${bps.toFixed(0)} B/s`;
    }
    const k = 1024;
    const units = ['KB/s', 'MB/s', 'GB/s'];
    let value = bps / k;
    let unitIndex = 0;
    while (value >= k && unitIndex < units.length - 1) {
        value /= k;
        unitIndex += 1;
    }
    const precision = value >= 100 ? 0 : value >= 10 ? 1 : 2;
    return `${value.toFixed(precision)} ${units[unitIndex]}`;
}

// Format uptime to human readable format
function formatUptime(seconds) {
    const days = Math.floor(seconds / 86400);
    seconds %= 86400;
    const hours = Math.floor(seconds / 3600);
    seconds %= 3600;
    const minutes = Math.floor(seconds / 60);
    seconds %= 60;
    
    let result = '';
    if (days > 0) result += days + 'd ';
    if (hours > 0) result += hours + 'h ';
    if (minutes > 0) result += minutes + 'm ';
    result += seconds + 's';
    return result;
}

function getGnssModeLabel(mode) {
    return ({
        0: 'Rover',
        1: 'Base',
        2: 'Unconfigured',
        3: 'Custom',
        4: 'RawData',
        5: 'PPK'
    })[Number(mode)] || 'Unknown';
}

// Update overall status indicators
function updateOverallStatus(data, servicesFresh = true) {
    try {
        // GNSS Mode
        const text = $('#gnss-mode-status-text');
        const packetRow = $('#gnss-mode-packets-row');
        const packetValue = $('#gnss-mode-packets-value');
        const statusTitle = $('#gnss-status-title');
        const statsElement = $('#gnss-mode-stats');

        if (data && data.gnss && data.gnss.mode !== undefined) {
            let modeLabel = 'Unknown';
            if (data.gnss.mode === 0) { // Rover
                modeLabel = 'Rover';
                statusTitle.text('GNSS Status');
            } else if (data.gnss.mode === 1) { // Base
                modeLabel = 'Base';
                statusTitle.text('GNSS Status (Fixed Pos Mode)');
            } else if (data.gnss.mode === 2) {
                modeLabel = 'Unconfigured';
                statusTitle.text('GNSS Status');
            } else if (data.gnss.mode === 3 || data.gnss.mode === 4 || data.gnss.mode === 5) {
                modeLabel = getGnssModeLabel(data.gnss.mode);
                statusTitle.text('GNSS Status');
            } else {
                modeLabel = 'Unknown';
                statusTitle.text('GNSS Status');
            }

            const totalBytes = data.gnss.total_bytes || 0;
            const rateBps = data.gnss.rate_bps || 0;
            let valueText = `${modeLabel} Tx: ${formatBytes(totalBytes)} Rate: ${formatRate(rateBps)}`;

            text.text(valueText);
            if (statsElement.length) {
                statsElement.hide();
            }

            if (packetRow.length && packetValue.length) {
                let packetText = '-';
                if (data.gnss.packet_counts) {
                    const counts = data.gnss.packet_counts;
                    const fields = [
                        { key: 'gga', label: 'GGA' },
                        { key: 'gsa', label: 'GSA' },
                        { key: 'gsv', label: 'GSV' },
                        { key: 'rmc', label: 'RMC' },
                        { key: 'zda', label: 'ZDA' },
                        { key: 'vtg', label: 'VTG' },
                        { key: 'gst', label: 'GST' },
                        { key: 'rtcm1005', label: '1005' },
                        { key: 'rtcm1077', label: '1077' },
                        { key: 'rtcm1087', label: '1087' },
                        { key: 'rtcm1097', label: '1097' },
                        { key: 'rtcm1117', label: '1117' },
                        { key: 'rtcm1127', label: '1127' },
                        { key: 'als_l6frame', label: 'L6_DATA' },
                        { key: 'als_nav_pvt', label: 'PVT' },
                        { key: 'als_nav_posllh', label: 'POSLLH' }
                       
                    ];
                    const parts = fields.reduce((acc, field) => {
                        const val = counts[field.key];
                        if (typeof val === 'number' && val > 0) {
                            acc.push(`${field.label}(${val % 100000})`);
                        }
                        return acc;
                    }, []);
                    if (parts.length) {
                        packetText = parts.join('  ');
                    } else {
                        packetText = '-';
                    }
                } else {
                    packetText = '-';
                }
                packetValue.html(`<div>${packetText}</div>`);
            }

            const incomingValue = $('#incoming-packets-value');
            const incomingEmpty = $('#incoming-packets-empty');
            if (incomingValue.length) {
                const statsEnabled = data.incoming_stats_enabled !== false;
                const incomingLines = [];

                if (data.gnss && data.gnss.incoming_bytes) {
                    const incoming = data.gnss.incoming_bytes;
                    const incomingParts = [];
                    if (incoming.bt) incomingParts.push(`Bluetooth ${formatBytes(incoming.bt)}`);
                    if (incoming.serial2) incomingParts.push(`${window.isNanoV35dUi ? 'Internal L6' : 'External Port'} ${formatBytes(incoming.serial2)}`);
                    if (incoming.ntrip) incomingParts.push(`NTRIP Client ${formatBytes(incoming.ntrip)}`);
                    if (incoming.tcp_client) incomingParts.push(`TCP Client ${formatBytes(incoming.tcp_client)}`);
                    if (incomingParts.length) incomingLines.push(incomingParts.join('  '));
                }

                if (statsEnabled) {
                    const counts = data.gnss.incoming_packet_counts || {};
                    const valOrDash = (key) => {
                        const raw = counts[key];
                        return typeof raw === 'number' && raw > 0 ? raw % 100000 : null;
                    };

                    const referenceVal = valOrDash('rtcm1005');
                    incomingLines.push(referenceVal !== null ? `1005(${referenceVal})` : '-');

                    const otherFields = [
                        { key: 'rtcm1077', label: '1077' },
                        { key: 'rtcm1087', label: '1087' },
                        { key: 'rtcm1097', label: '1097' },
                        { key: 'rtcm1117', label: '1117' },
                        { key: 'rtcm1127', label: '1127' },
                        { key: 'als_nav_pvt', label: 'PVT' },
                        { key: 'als_nav_posllh', label: 'POSLLH' },
                        { key: 'als_other', label: 'ALS' }
                    ];
                    const otherParts = otherFields.reduce((acc, field) => {
                        const val = valOrDash(field.key);
                        if (val !== null) {
                            acc.push(`${field.label}(${val})`);
                        }
                        return acc;
                    }, []);

                    // L6 (0x0210) is broken down per-satellite PRN (e.g. QZSS 194/196)
                    // instead of a single aggregate count.
                    const l6ByPrn = counts.als_l6frame_by_prn || {};
                    Object.keys(l6ByPrn)
                        .map(Number)
                        .sort((a, b) => a - b)
                        .forEach((prn) => {
                            const val = l6ByPrn[prn];
                            if (typeof val === 'number' && val > 0) {
                                otherParts.push(`${prn}(${val % 100000})`);
                            }
                        });

                    incomingLines.push(otherParts.length ? otherParts.join('  ') : '-');
                }

                if (!incomingLines.length) {
                    incomingLines.push('-');
                }

                const hasIncomingData = incomingLines.some((line) => line !== '-');
                if (hasIncomingData) {
                    incomingValue.show().html(incomingLines.map((line) => `<div>${line}</div>`).join(''));
                    if (incomingEmpty.length) {
                        incomingEmpty.hide();
                    }
                } else {
                    incomingValue.hide();
                    if (incomingEmpty.length) {
                        incomingEmpty.show();
                    }
                }
            }
        }
        if (!(data && data.gnss && data.gnss.mode !== undefined)) {
            packetValue.html('<div>-</div>');
        }

        // NTRIP Client
        if (servicesFresh && data && data.services && data.services.ntrip_client) {
            $('#ntrip-client-status-text').text(data.services.ntrip_client.enabled ? 'Enabled' : 'Disabled');

            setNtripClientConfigLocked(
                Boolean(data.services.ntrip_client.connected) &&
                $('#ntrip-client-enabled').is(':checked')
            );

            if (window.ntripClientPendingDisable && data.services.ntrip_client.enabled) {
                setNtripClientConfigLocked(false);
                $('#apply-ntrip-client').prop('disabled', false).show();
                if (!window.ntripClientApplyError) {
                    $('#ntrip-client-apply-status').text('NTRIP client will be disabled after you click Apply').css('color', '#f39c12');
                }
            } else if (!data.services.ntrip_client.enabled) {
                window.ntripClientPendingDisable = false;
                if (window.initialNtripClientConfig) {
                    window.initialNtripClientConfig.enabled = false;
                }
                if (!window.ntripClientApplyError && !$('#apply-ntrip-client').is(':visible')) {
                    $('#ntrip-client-apply-status').text('NTRIP client is disabled').css('color', '#666');
                }
            }
            
            // Update NTRIP Client statistics - show as Rx (received RTCM data)
            const statsElement = $('#ntrip-client-stats');
            if (data.services.ntrip_client.enabled && data.services.ntrip_client.connected) {
                const totalBytes = data.services.ntrip_client.total_bytes || 0;
                const formattedBytes = formatBytes(totalBytes);
                
                if (totalBytes > 0) {
                    statsElement.text(`Rx: ${formattedBytes}`);
                    statsElement.show();
                } else {
                    statsElement.hide();
                }
            } else {
                statsElement.hide();
            }
        }

        // NTRIP Server
        if (servicesFresh && data && data.services && data.services.ntrip_server) {
            $('#ntrip-server-status-text').text(data.services.ntrip_server.enabled ? 'Enabled' : 'Disabled');
            setNtripServerConfigLocked(
                Boolean(data.services.ntrip_server.connected) &&
                $('#ntrip-server-enabled').is(':checked')
            );

            if (window.ntripServerPendingDisable && data.services.ntrip_server.enabled) {
                setNtripServerConfigLocked(false);
                $('#apply-ntrip-server').prop('disabled', false).show();
                $('#ntrip-server-apply-status').text('NTRIP server will be disabled after you click Apply').css('color', '#f39c12');
            } else if (!data.services.ntrip_server.enabled) {
                window.ntripServerPendingDisable = false;
                if (window.initialNtripServerConfig) {
                    window.initialNtripServerConfig.enabled = false;
                }
                if (!$('#apply-ntrip-server').is(':visible')) {
                    $('#ntrip-server-apply-status').text('NTRIP server is disabled').css('color', '#666');
                }
            }
            
            const statsElement = $('#ntrip-server-stats');
            if (data.services.ntrip_server.enabled) {
                const totalBytes = data.services.ntrip_server.total_bytes || 0;
                const formattedBytes = formatBytes(totalBytes);
                const clientCount = data.services.ntrip_server.clients || 0;
                
                if (clientCount > 0 && totalBytes > 0) {
                    statsElement.text(`Tx: ${formattedBytes} (upstream connected)`);
                    statsElement.show();
                } else if (clientCount > 0) {
                    statsElement.text(`Upstream connected`);
                    statsElement.show();
                } else if (totalBytes > 0) {
                    statsElement.text(`Tx: ${formattedBytes}`);
                    statsElement.show();
                } else {
                    statsElement.hide();
                }
            } else {
                statsElement.hide();
            }
        }

        // TCP Client — sync form when backend auto-disables (e.g. RTCM source switched away from TCP)
        if (servicesFresh && data && data.services && data.services.tcp_client) {
            const tcpEnabled = data.services.tcp_client.enabled === true;
            if (window.initialTcpClientConfig && window.initialTcpClientConfig.enabled !== tcpEnabled) {
                // Backend changed enabled state (auto-disabled when RTCM source switched).
                // Reset form and baseline so Apply button reflects reality.
                window.initialTcpClientConfig.enabled = tcpEnabled;
                $('#tcp-client-enabled').prop('checked', tcpEnabled);
                if (typeof window.checkTcpClientConfigChanges === 'function') {
                    window.checkTcpClientConfigChanges();
                }
                if (!$('#apply-tcp-client').is(':visible')) {
                    $('#tcp-client-apply-status')
                        .text(tcpEnabled ? 'TCP client is enabled and configured' : 'TCP client is disabled')
                        .css('color', tcpEnabled ? '#2ecc71' : '#666');
                }
            }
        }

        // TCP Server
        if (data && data.services && data.services.tcp_server) {
            $('#tcp-server-status-text').text(data.services.tcp_server.enabled ? 'Enabled' : 'Disabled');
            
            // Update TCP Server statistics - show as Tx (transmitted to clients)
            const statsElement = $('#tcp-server-stats');
            if (data.services.tcp_server.enabled) {
                const totalBytes = data.services.tcp_server.total_bytes || 0;
                const formattedBytes = formatBytes(totalBytes);
                const clientCount = data.services.tcp_server.clients || 0;
                
                // Show statistics if server is enabled
                if (clientCount > 0 && totalBytes > 0) {
                    // Show data stats when clients are connected and data is being sent
                    statsElement.text(`Tx: ${formattedBytes} (${clientCount} client${clientCount > 1 ? 's' : ''})`);
                } else if (clientCount > 0) {
                    // Show client count when connected but no data yet
                    statsElement.text(`${clientCount} client${clientCount > 1 ? 's' : ''} connected`);
                } else {
                    // Hide when no clients connected to keep UI clean
                    statsElement.hide();
                    return;
                }
                statsElement.show();
            } else {
                statsElement.hide();
            }
        }

        // RTCM Source - check multiple possible data sources
        const rtcmSource = (data && data.rtcm_source !== undefined) ? data.rtcm_source : 
                          (data && data.rtcm && data.rtcm.source !== undefined) ? data.rtcm.source : null;
        
        if (rtcmSource !== null) {
            const rtcmSourceName = window.getRtcmSourceDisplayName ? window.getRtcmSourceDisplayName(rtcmSource) : 'Unknown';
            $('#rtcm-source-status-text').text(rtcmSourceName);
        } else {
            $('#rtcm-source-status-text').text('Unknown');
        }

        // External Port - check multiple data sources
        const externalPortData = (data && data.hardware && data.hardware.external_port) || 
                                 (data && data.external_port) ||
                                 (data && data.external_baud ? {
                                     baud: data.external_baud,
                                     swap_rx_tx: data.swap_external_port_rx_tx
                                 } : null);
        
        if (externalPortData && externalPortData.baud) {
            const swapText = externalPortData.swap_rx_tx ? ' (RX/TX swapped)' : '';
            $('#external-port-status-text').text(`${externalPortData.baud} bps${swapText}`);
        } else {
            // 设置默认显示，避免显示"-"
            $('#external-port-status-text').text('Configuration Loading...');
        }
    } catch (error) {
        console.error('Error updating overall status:', error);
    }
    
    if (data && data.gnss) {
        updateConfigSummary(data);
    }
}

// Track previous RTCM packet counts to detect changes
let lastRtcmCounts = {};
let lastRtcmActivityMs = 0;

const RTCM_ACTIVITY_TIMEOUT_MS = 3000; // 3 seconds timeout window for activity
const incomingByteActivityState = {
    bt: { value: 0, timestamp: 0 },
    serial2: { value: 0, timestamp: 0 },
    ntrip: { value: 0, timestamp: 0 },
    tcp_client: { value: 0, timestamp: 0 }
};

function evaluateIncomingByteActivity(sourceKey, currentValue, isEnabled, currentTime) {
    const state = incomingByteActivityState[sourceKey];
    if (!state) {
        return false;
    }

    if (!isEnabled) {
        state.value = currentValue;
        state.timestamp = 0;
        return false;
    }

    if (currentValue > state.value) {
        state.value = currentValue;
        state.timestamp = currentTime;
        return true;
    }

    if (state.timestamp && (currentTime - state.timestamp) < RTCM_ACTIVITY_TIMEOUT_MS) {
        return true;
    }

    return false;
}

function setSummaryCardState(cardId, state) {
    const $card = $(`#${cardId}`);
    $card.removeClass('state-active state-warning state-inactive');
    if (state === 'active') {
        $card.addClass('state-active');
    } else if (state === 'warning') {
        $card.addClass('state-warning');
    } else {
        $card.addClass('state-inactive');
    }
}

function updateConfigSummary(data) {
    try {
        if (window.setBoardVariantUiFromConfig) {
            window.setBoardVariantUiFromConfig(data || {});
        }
        const rtcmSource = data?.rtcm_source ?? -1;
        const sourceName = window.getRtcmSourceDisplayName ? window.getRtcmSourceDisplayName(rtcmSource) : 'Unknown';
        const sourceStateText = correctionActivity(data, rtcmSource);
        $('#summary-rtcm-source-value').text(sourceName);
        $('#summary-rtcm-source-meta').text(sourceStateText);
        setSummaryCardState('summary-rtcm-source-card', sourceStateText === 'Active' ? 'active' : sourceStateText === 'Waiting' ? 'warning' : 'inactive');

        const ntripClientEnabled = data?.services?.ntrip_client?.enabled || false;
        const ntripClientConnected = data?.services?.ntrip_client?.connected || false;
        const ntripClientRate = data?.services?.ntrip_client?.rate_bps || 0;
        const ntripClientValue = ntripClientEnabled ? (ntripClientConnected ? 'Enabled · Connected' : 'Enabled · Disconnected') : 'Disabled';
        const ntripClientMeta = ntripClientEnabled ? `Rate: ${formatRate(ntripClientRate)}` : '-';
        $('#summary-ntrip-client-value').text(ntripClientValue);
        $('#summary-ntrip-client-meta').text(ntripClientMeta);
        setSummaryCardState('summary-ntrip-client-card', ntripClientEnabled ? (ntripClientConnected ? 'active' : 'warning') : 'inactive');

        const tcpClientEnabled = data?.services?.tcp_client?.enabled || false;
        const tcpClientConnected = data?.services?.tcp_client?.connected || false;
        const tcpClientRate = data?.services?.tcp_client?.rate_bps || 0;
        const tcpClientValue = tcpClientEnabled ? (tcpClientConnected ? 'Enabled · Connected' : 'Enabled · Disconnected') : 'Disabled';
        const tcpClientMeta = tcpClientEnabled ? `Rate: ${formatRate(tcpClientRate)}` : '-';
        $('#summary-tcp-client-value').text(tcpClientValue);
        $('#summary-tcp-client-meta').text(tcpClientMeta);
        setSummaryCardState('summary-tcp-client-card', tcpClientEnabled ? (tcpClientConnected ? 'active' : 'warning') : 'inactive');

        const ntripServerEnabled = data?.services?.ntrip_server?.enabled || false;
        const ntripServerClients = data?.services?.ntrip_server?.clients || 0;
        const ntripServerConnected = data?.services?.ntrip_server?.connected || false;
        const ntripServerValue = ntripServerEnabled ? `Enabled · Upstream: ${ntripServerConnected ? 'Connected' : 'Disconnected'}` : 'Disabled';
        const ntripServerMeta = ntripServerEnabled ? (ntripServerConnected ? 'Streaming' : 'Standby') : '-';
        $('#summary-ntrip-server-value').text(ntripServerValue);
        $('#summary-ntrip-server-meta').text(ntripServerMeta);
        setSummaryCardState('summary-ntrip-server-card', ntripServerEnabled ? (ntripServerConnected ? 'active' : 'warning') : 'inactive');

        const tcpEnabled = data?.services?.tcp_server?.enabled || false;
        const tcpClients = data?.services?.tcp_server?.clients || 0;
        const tcpValue = tcpEnabled ? `Enabled · Clients: ${tcpClients}` : 'Disabled';
        const tcpMeta = tcpEnabled ? (tcpClients > 0 ? 'Sending Data' : 'No Client') : '-';
        $('#summary-tcp-server-value').text(tcpValue);
        $('#summary-tcp-server-meta').text(tcpMeta);
        setSummaryCardState('summary-tcp-server-card', tcpEnabled ? (tcpClients > 0 ? 'active' : 'warning') : 'inactive');

        const extPort = data?.hardware?.external_port || {};
        const extBaud = extPort.baud || data?.external_baud || 0;
        const extSwap = !!extPort.swap_rx_tx;
        const extGnssOut = !!extPort.gnss_output;
        const extValue = extBaud > 0 ? `${extBaud} bps · ${extSwap ? 'RX/TX Swapped' : 'RX/TX Normal'}` : 'Configuration Loading...';
        const extMeta = `GNSS -> External Connector: ${extGnssOut ? 'On' : 'Off'}`;
        $('#summary-external-port-value').text(extValue);
        $('#summary-external-port-meta').text(extMeta);
        setSummaryCardState('summary-external-port-card', extGnssOut ? 'active' : 'warning');

        const btConnected = data?.hardware?.bluetooth?.connected || false;
        const btMode = data?.hardware?.bluetooth?.command_mode ? 'Command Mode' : 'Data Mode';
        $('#summary-bluetooth-value').text(btConnected ? 'Connected' : 'Disconnected');
        $('#summary-bluetooth-meta').text(btConnected ? btMode : '-');
        setSummaryCardState('summary-bluetooth-card', btConnected ? 'active' : 'inactive');
    } catch (error) {
        console.error('Error updating configuration summary:', error);
    }
}

function correctionActivity(data, source) {
    const now = Date.now();
    const incoming = data.gnss?.incoming_bytes || {};
    const counts = data.gnss?.incoming_packet_counts || {};
    const rtcmTypes = ['rtcm1005', 'rtcm1077', 'rtcm1087', 'rtcm1097', 'rtcm1117', 'rtcm1127'];
    if (rtcmTypes.some(type => (counts[type] || 0) > (lastRtcmCounts[type] || 0))) {
        lastRtcmActivityMs = now;
    }
    lastRtcmCounts = { ...counts };

    const bluetooth = data.hardware?.bluetooth;
    const ntrip = data.services?.ntrip_client;
    const tcp = data.services?.tcp_client;
    const active = [
        evaluateIncomingByteActivity('bt', incoming.bt || 0, source === 0 && bluetooth?.connected && !bluetooth?.command_mode, now),
        evaluateIncomingByteActivity('serial2', incoming.serial2 || 0, source === 1, now),
        evaluateIncomingByteActivity('ntrip', incoming.ntrip || 0, source === 2 && ntrip?.enabled && ntrip?.connected, now),
        evaluateIncomingByteActivity('tcp_client', incoming.tcp_client || 0, source === 3 && tcp?.enabled && tcp?.connected, now),
    ];
    if (!(source >= 0 && source <= 3)) return 'Inactive';
    return active[source] || now - lastRtcmActivityMs < RTCM_ACTIVITY_TIMEOUT_MS ? 'Active' : 'Waiting';
}

// Update RTCM source status in Overall Status section
function updateRtcmSourceStatus(rtcmSource) {
    try {
        const rtcmSourceName = window.getRtcmSourceDisplayName ? window.getRtcmSourceDisplayName(rtcmSource) : 'Unknown';
        $('#rtcm-source-status-text').text(rtcmSourceName);
    } catch (error) {
        console.error('Error updating RTK correction source status:', error);
    }
}

// 启动定期更新 (现在通过WebSocket实时更新，无需定时器)
function startUpdates() {
    // Prime the page with one HTTP status snapshot so the UI doesn't stay blank
    // when the first WebSocket frame is delayed or the socket is temporarily down.
    $.ajax({
        url: baseUrl + '/api/v1/system/status',
        method: 'GET',
        timeout: 5000,
        success: function(data) {
            updateGnssWebSocketData(data);
            updateSystemInfo(data);
        },
        error: function(xhr, status, error) {
            console.error('Initial status fetch failed:', error);
        }
    });
}

// 停止定期更新
function stopUpdates() {
    if (window.updateTimer) {
        clearInterval(window.updateTimer);
        window.updateTimer = null;
    }
}

// Page navigation
function showPage(pageId) {
    $('.page').removeClass('active');
    $('#' + pageId).addClass('active');

    $('nav ul li a').removeClass('active');
    if (pageId === 'page-home') {
        $('#nav-home').addClass('active');
    } else if (pageId === 'page-gnss') {
        $('#nav-gnss').addClass('active');
        // Output current GNSS settings when navigating to GNSS page
        setTimeout(() => {
            if (typeof window.getCurrentGnssSettingsJson === 'function') {
                const currentSettings = window.getCurrentGnssSettingsJson();
                // console.log(`=== GNSS Page Navigation - Mode: ${currentSettings.mode} (${currentSettings.mode_name}) ===`);
                
                // Update initial config state to current UI state when navigating to GNSS page
                // This ensures that the Apply button logic works correctly for subsequent changes
                if (window.initialGnssConfig && window.getCurrentMessageConfig) {
                    const gnssModeVal = $('#gnss-mode').val();
                    const gnssMode = gnssModeVal !== null && gnssModeVal !== undefined ? parseInt(gnssModeVal) : 2;
                    const positionModeVal = $('#pos-mode').val();
                    const positionMode = positionModeVal !== null && positionModeVal !== undefined ? parseInt(positionModeVal) : 2;
                    
                    window.initialGnssConfig = {
                        mode: gnssMode,
                        output_rate: parseInt($('#gnss-output-rate').val()) || 1,
                        pos_mode: positionMode,
                        min_duration: parseInt($('#min-duration').val()) || 30,
                        acc_limit: parseInt($('#acc-limit').val()) || 10000,
                        latitude: String($('#latitude').val() || '0'),
                        longitude: String($('#longitude').val() || '0'),
                        altitude: String($('#altitude').val() || '0'),
                        messages: window.getCurrentMessageConfig()
                    };
                    
                    // Hide Apply button since we just reset the baseline
                    $('#apply-gnss').hide();
                    const modeName = getGnssModeLabel(gnssMode);
                    const outputRate = parseInt($('#gnss-output-rate').val()) || 1;
                    $('#gnss-apply-status').text(`GNSS: ${modeName} mode, ${outputRate} Hz output`).css('color', '#2ecc71');
                }
            } else {
                console.error('getCurrentGnssSettingsJson function not found in window scope');
            }
        }, 100); // Small delay to ensure DOM is ready
    } else if (pageId === 'page-settings') {
        $('#nav-settings').addClass('active');
    } else if (pageId === 'page-system') {
        $('#nav-system').addClass('active');
    }
}

function navigateToSection(pageId, sectionId) {
    showPage(pageId);
    setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (!section) {
            return;
        }
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        section.classList.add('section-highlight');
        setTimeout(() => section.classList.remove('section-highlight'), 2000);
    }, 80);
}

// 页面加载完成后初始化
$(document).ready(function() {
    const isUpdatePage = document.body.classList.contains('update-page');
    if (isUpdatePage) {
        return;
    }
    const currentPage = document.body.dataset.page || '';
    console.log('Document ready, loading configuration...');
    
    if (!window.initialNtripClientConfig) {
        window.initialNtripClientConfig = {
            enabled: false,
            version: 1,
            server: '',
            port: 2101,
            mountpoint: '',
            user: '',
            password: '',
            send_gga: true
        };
    }

    // The generated MPA shell uses ordinary links. Keep the legacy tab router
    // only for older single-page images.
    if (!currentPage) {
    // Setup navigation
    $('#nav-home').on('click', function(e) { e.preventDefault(); showPage('page-home'); });
    $('#nav-gnss').on('click', function(e) { e.preventDefault(); showPage('page-gnss'); });
    $('#nav-settings').on('click', function(e) { e.preventDefault(); showPage('page-settings'); });
    $('#nav-system').on('click', function(e) { e.preventDefault(); showPage('page-system'); });

    const rtcmLink = document.getElementById('rtcm-source-status-link');
    if (rtcmLink) {
        // RTK correction source lives on GNSS page
        rtcmLink.addEventListener('click', () => navigateToSection('page-gnss', 'rtcm-source-section'));
    }
    const tcpLink = document.getElementById('tcp-server-status-link');
    if (tcpLink) {
        tcpLink.addEventListener('click', () => navigateToSection('page-settings', 'tcp-server-section'));
    }
    document.querySelectorAll('.config-summary-link').forEach((card) => {
        const pageId = card.getAttribute('data-nav-page');
        const sectionId = card.getAttribute('data-nav-section');
        if (!pageId || !sectionId) {
            return;
        }
        const navigate = () => navigateToSection(pageId, sectionId);
        card.addEventListener('click', navigate);
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                navigate();
            }
        });
    });
    }

    // System info and overall status now updated via WebSocket - no need for polling

    // NTRIP Server enable/disable 功能
    $('#ntrip-server-enabled').on('change', function() {
        const isChecked = this.checked;
        $('#ntrip-server-config').toggle(isChecked);
        if (!isChecked) {
            window.ntripServerPendingDisable = true;
            setNtripServerConfigLocked(false);
            $('#apply-ntrip-server').prop('disabled', false).show();
            $('#ntrip-server-apply-status').text('NTRIP server will be disabled after you click Apply').css('color', '#f39c12');
            return;
        }
        window.ntripServerPendingDisable = false;
        checkNtripServerConfigChanges();
    });

    // NTRIP Client enable/disable 功能
    $('#ntrip-client-enabled').on('change', function() {
        const isChecked = this.checked;
        window.ntripClientApplyError = false;
        // Lets a late device read-back keep this choice.
        window.ntripClientEnableEdits = (window.ntripClientEnableEdits || 0) + 1;
        $('#ntrip-client-config').toggle(isChecked);
        if (!isChecked) {
            window.ntripClientPendingDisable = true;
            setNtripClientConfigLocked(false);
            $('#apply-ntrip-client').prop('disabled', false).show();
            $('#ntrip-client-apply-status').text('NTRIP client will be disabled after you click Apply').css('color', '#f39c12');
            return;
        }
        window.ntripClientPendingDisable = false;
        checkNtripClientConfigChanges();
    });

    // TCP Server enable/disable 功能
    $('#tcp-server-enabled').on('change', function() {
        checkTcpServerConfigChanges();
    });

    // Hide TCP Server Apply button and update status
    function hideTcpServerApplyButton(message, isSuccess) {
        $('#apply-tcp-server').hide();
        const color = isSuccess ? '#2ecc71' : '#e74c3c';
        $('#tcp-server-apply-status').text(message).css('color', color);
        
        // If successful, update initial config to current config
        if (isSuccess && window.initialTcpServerConfig) {
            window.initialTcpServerConfig = {
                enabled: $('#tcp-server-enabled').is(':checked')
            };
        }
    }

    // External Port configuration change handler
    $('#external-baud, #swap-external-port-rx-tx, #gnss-data-serial2-output-enabled, #output-to-telemetry-radio').on('change', function() {
        checkExternalPortConfigChanges();
    });

    // Hide External Port Apply button and update status
    function hideExternalPortApplyButton(message, isSuccess) {
        $('#apply-external-port').hide();
        const color = isSuccess ? '#2ecc71' : '#e74c3c';
        $('#external-port-apply-status').text(message).css('color', color);
        
        // If successful, update initial config to current config
        if (isSuccess && window.initialExternalPortConfig) {
            window.initialExternalPortConfig = {
                baud: parseInt($('#external-baud').val()) || 57600,
                swap_rx_tx: $('#swap-external-port-rx-tx').is(':checked'),
                gnss_output: $('#gnss-data-serial2-output-enabled').is(':checked'),
                output_to_telemetry: $('#output-to-telemetry-radio').is(':checked')
            };
        }
    }

    // Apply TCP Server button handler
    $('#apply-tcp-server').on('click', function() {
        const button = $(this);
        const spinner = button.find('.spinner');
        const buttonText = button.find('.button-text');
        const isEnabled = $('#tcp-server-enabled').is(':checked');
        
        // Show loading state
        button.prop('disabled', true);
        spinner.show();
        buttonText.text('Applying...');
        $('#tcp-server-apply-status').text('Applying TCP server configuration...').css('color', '#666');
        
        // Send TCP server configuration request
        $.ajax({
            url: '/api/v1/tcp_server/apply',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ enabled: isEnabled }),
            timeout: 10000,
            success: function(response) {
                console.log('TCP server configuration applied successfully:', response);
                const message = response.message || (isEnabled ? 'TCP server started successfully' : 'TCP server stopped successfully');
                hideTcpServerApplyButton(message, true);
            },
            error: function(xhr, status, error) {
                console.error('Failed to apply TCP server configuration:', error);
                let errorMsg = 'Failed to apply TCP server configuration';
                if (xhr.responseText) {
                    try {
                        const errorData = JSON.parse(xhr.responseText);
                        errorMsg = errorData.error || errorMsg;
                    } catch (e) {
                        errorMsg = xhr.responseText;
                    }
                }
                $('#tcp-server-apply-status').text(errorMsg).css('color', '#e74c3c');
            },
            complete: function() {
                // Reset button state
                button.prop('disabled', false);
                spinner.hide();
                buttonText.text('Apply');
            }
        });
    });

    // Apply External Port button handler
    $('#apply-external-port').on('click', function() {
        const button = $(this);
        const spinner = button.find('.spinner');
        const buttonText = button.find('.button-text');
        
        // Get External Port configuration
        const externalPortConfig = {
            baud_rate: parseInt($('#external-baud').val()) || 57600,
            swap_rx_tx: $('#swap-external-port-rx-tx').is(':checked'),
            output_to_telemetry: $('#output-to-telemetry-radio').is(':checked')
        };
        
        // Show loading state
        button.prop('disabled', true);
        spinner.show();
        buttonText.text('Applying...');
        $('#external-port-apply-status').text('Applying external port configuration...').css('color', '#666');
        
        // Send external port configuration request
        $.ajax({
            url: '/api/v1/external_port/apply',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(externalPortConfig),
            timeout: 10000,
            success: function(response) {
                console.log('External port configuration applied successfully:', response);
                const message = response.message || `External port configured: ${externalPortConfig.baud_rate} bps`;
                hideExternalPortApplyButton(message, true);
                
                // 立即更新Overall Status中的External Port显示
                const swapText = externalPortConfig.swap_rx_tx ? ' (RX/TX swapped)' : '';
                $('#external-port-status-text').text(`${externalPortConfig.baud_rate} bps${swapText}`);
            },
            error: function(xhr, status, error) {
                console.error('Failed to apply external port configuration:', error);
                let errorMsg = 'Failed to apply external port configuration';
                if (xhr.responseText) {
                    try {
                        const errorData = JSON.parse(xhr.responseText);
                        errorMsg = errorData.error || errorMsg;
                    } catch (e) {
                        errorMsg = xhr.responseText;
                    }
                }
                $('#external-port-apply-status').text(errorMsg).css('color', '#e74c3c');
            },
            complete: function() {
                // Reset button state
                button.prop('disabled', false);
                spinner.hide();
                buttonText.text('Apply');
            }
        });
    });

    // NTRIP Server configuration change handlers
    $('#ntrip-server-source, #ntrip-server-server, #ntrip-server-port, #ntrip-server-mountpoint, #ntrip-server-auth').on('change input', function() {
        checkNtripServerConfigChanges();
    });


    // NTRIP Client configuration change handlers
    $('#ntrip-client-server, #ntrip-client-port, #ntrip-client-mountpoint, #ntrip-client-username, #ntrip-client-password, #ntrip-client-send-gga, #ntrip-client-version').on('change input', function() {
        window.ntripClientApplyError = false;
        checkNtripClientConfigChanges();
    });

    // Password-wrapper reveal toggles and the help modal are handled once for
    // every page by ui-core.js's initHelpModal()/initPasswordToggles() (gnss.html
    // loads ui-core.js too); this used to be a second, page-specific copy that
    // double-bound every listener on this page.

    // GNSS configuration change handlers (excluding gnss-mode and pos-mode which have special handlers)
    $('#gnss-output-rate, #min-duration, #acc-limit, #latitude, #longitude, #altitude').on('change input', function() {
        if (!window.programmaticGnssChange && window.checkGnssConfigChanges) {
            window.checkGnssConfigChanges();
        }
    });

    // Message configuration change handlers
    $('#nmea-enabled, #nmea-gga-period, #nmea-gsa-period, #nmea-rmc-period, #nmea-gst-period, #nmea-gsv-period, #nmea-zda-period, #nmea-txt-period, #rtcm-enabled, #rtcm-1077-period, #rtcm-1087-period, #rtcm-1097-period, #rtcm-1117-period, #rtcm-1127-period, #rtcm-1005-period, #rtcm-1019-period, #rtcm-1020-period, #rtcm-1042-period, #rtcm-1044-period, #rtcm-1046-period').on('change', function() {
        if (!window.programmaticGnssChange && window.checkGnssConfigChanges) {
            window.checkGnssConfigChanges();
        }
    });

    // WiFi configuration change handlers
    $('#sta-ssid, #sta-ssid-input, #sta-password').on('change input', function() {
        checkWiFiConfigChanges();
    });

    // NMEA enable/disable功能
    $('#nmea-enabled').on('change', function() {
        const isChecked = this.checked;
        const isDisabled = this.disabled;
        
        if (!isDisabled) {
            $('#nmea-messages').toggle(isChecked);
        }
        // 控制 toggle-icon 的显示/隐藏
        $('#nmea-config .toggle-icon').toggle(isChecked);
        if (typeof refreshMessageGroupState === 'function') {
            refreshMessageGroupState('nmea');
        }
    });

    // RTCM enable/disable功能
    $('#rtcm-enabled').on('change', function() {
        const isChecked = this.checked;
        const isDisabled = this.disabled;
        
        if (!isDisabled) {
            $('#rtcm-messages').toggle(isChecked);
        }
        // 控制 toggle-icon 的显示/隐藏
        $('#rtcm-config .toggle-icon').toggle(isChecked);
        if (typeof refreshMessageGroupState === 'function') {
            refreshMessageGroupState('rtcm');
        }
        if (window.updateFixedPositionVisibility) {
            window.updateFixedPositionVisibility();
        }
    });

    $('#rtcm-1005-period').on('change', function() {
        if (window.updateFixedPositionVisibility) {
            window.updateFixedPositionVisibility();
        }
    });

    // Get current message configuration from form
    function getCurrentMessageConfig() {
        return {
            nmea: {
                enabled: $('#nmea-enabled').is(':checked'),
                gga: $('#nmea-gga-period').is(':checked') ? 1 : 0,
                gsa: $('#nmea-gsa-period').is(':checked') ? 1 : 0,
                rmc: $('#nmea-rmc-period').is(':checked') ? 1 : 0,
                gst: $('#nmea-gst-period').is(':checked') ? 1 : 0,
                gsv: $('#nmea-gsv-period').is(':checked') ? 1 : 0,
                zda: $('#nmea-zda-period').is(':checked') ? 1 : 0,
                txt: $('#nmea-txt-period').is(':checked') ? 1 : 0
            },
            rtcm: {
                enabled: $('#rtcm-enabled').is(':checked'),
                '1077': $('#rtcm-1077-period').is(':checked') ? 1 : 0,
                '1087': $('#rtcm-1087-period').is(':checked') ? 1 : 0,
                '1097': $('#rtcm-1097-period').is(':checked') ? 1 : 0,
                '1117': $('#rtcm-1117-period').is(':checked') ? 1 : 0,
                '1127': $('#rtcm-1127-period').is(':checked') ? 1 : 0,
                '1005': $('#rtcm-1005-period').is(':checked') ? 1 : 0,
                '1019': $('#rtcm-1019-period').is(':checked') ? 1 : 0,
                '1020': $('#rtcm-1020-period').is(':checked') ? 1 : 0,
                '1042': $('#rtcm-1042-period').is(':checked') ? 1 : 0,
                '1044': $('#rtcm-1044-period').is(':checked') ? 1 : 0,
                '1046': $('#rtcm-1046-period').is(':checked') ? 1 : 0
            }
        };
    }

    // Compare message configurations
    function compareMessageConfig(current, initial) {
        if (!initial) return true; // If no initial config, consider it changed
        
        // Compare NMEA configuration
        if (current.nmea.enabled !== initial.nmea.enabled) return true;
        if (current.nmea.enabled) { // Only check periods if NMEA is enabled
            const nmeaFields = ['gga', 'gsa', 'rmc', 'gst', 'gsv', 'zda', 'txt'];
            for (const field of nmeaFields) {
                if (current.nmea[field] !== initial.nmea[field]) return true;
            }
        }
        
        // Compare RTCM configuration
        if (current.rtcm.enabled !== initial.rtcm.enabled) return true;
        if (current.rtcm.enabled) { // Only check periods if RTCM is enabled
            const rtcmFields = ['1077', '1087', '1097', '1117', '1127', '1005', '1019', '1020', '1042', '1044', '1046'];
            for (const field of rtcmFields) {
                const currentValue = current.rtcm[field] || 0;
                const initialValue = initial.rtcm[field] || 0;
                if (currentValue !== initialValue) return true;
            }
        }
        
        return false;
    }

    // Check GNSS configuration changes and show/hide Apply button accordingly
    function checkGnssConfigChanges() {
        if (!window.initialGnssConfig || window.programmaticGnssChange) {
            return; // Initial config not loaded yet or programmatic change in progress
        }
        
        // Get current configuration from form
        const currentConfig = {
            mode: $('#gnss-mode').val() !== null && $('#gnss-mode').val() !== undefined ? parseInt($('#gnss-mode').val()) : 2,
            output_rate: parseInt($('#gnss-output-rate').val()) || 1,
            pos_mode: $('#pos-mode').val() !== null && $('#pos-mode').val() !== undefined ? parseInt($('#pos-mode').val()) : 2,
            min_duration: parseInt($('#min-duration').val()) || 30,
            acc_limit: parseInt($('#acc-limit').val()) || 10000,
            latitude: String($('#latitude').val() || '0'),
            longitude: String($('#longitude').val() || '0'),
            altitude: String($('#altitude').val() || '0')
        };
        
        // Get current message configuration
        const currentMessageConfig = window.getCurrentMessageConfig();
        
        // Compare basic configuration
        const hasBasicChanges = (
            currentConfig.mode !== window.initialGnssConfig.mode ||
            currentConfig.output_rate !== window.initialGnssConfig.output_rate ||
            currentConfig.pos_mode !== window.initialGnssConfig.pos_mode ||
            currentConfig.min_duration !== window.initialGnssConfig.min_duration ||
            currentConfig.acc_limit !== window.initialGnssConfig.acc_limit ||
            currentConfig.latitude !== window.initialGnssConfig.latitude ||
            currentConfig.longitude !== window.initialGnssConfig.longitude ||
            currentConfig.altitude !== window.initialGnssConfig.altitude
        );
        
        // Compare message configuration
        const hasMessageChanges = window.compareMessageConfig(currentMessageConfig, window.initialGnssConfig.messages);
        
        const hasChanges = hasBasicChanges || hasMessageChanges;
        
        if (hasChanges) {
            $('#apply-gnss').show();
            $('#gnss-apply-status').text('Configuration changed - Click Apply to activate').css('color', '#f39c12');
        } else {
            $('#apply-gnss').hide();
            const gnssMode = window.initialGnssConfig.mode;
            // Use current form value for output rate to handle Base mode correctly
            const currentRate = parseInt($('#gnss-mode').val()) === 1 ? 1 : (parseInt($('#gnss-output-rate').val()) || 1);
            const modeName = getGnssModeLabel(gnssMode);
            $('#gnss-apply-status').text(`GNSS: ${modeName} mode, ${currentRate} Hz output`).css('color', '#2ecc71');
        }
    }

    // Expose functions to global scope for access from other scopes
    window.checkGnssConfigChanges = checkGnssConfigChanges;
    window.getCurrentMessageConfig = getCurrentMessageConfig;
    window.compareMessageConfig = compareMessageConfig;
    window.checkWiFiConfigChanges = checkWiFiConfigChanges;

    // Hide GNSS Apply button and update status
    function hideGnssApplyButton(message, isSuccess) {
        $('#apply-gnss').hide();
        const color = isSuccess ? '#2ecc71' : '#e74c3c';
        $('#gnss-apply-status').text(message || 'GNSS configuration applied successfully').css('color', color);
        
        // If successful, update initial config to current config
        if (isSuccess && window.initialGnssConfig) {
            window.initialGnssConfig = {
                mode: $('#gnss-mode').val() !== null && $('#gnss-mode').val() !== undefined ? parseInt($('#gnss-mode').val()) : 2,
                output_rate: parseInt($('#gnss-output-rate').val()) || 1,
                pos_mode: $('#pos-mode').val() !== null && $('#pos-mode').val() !== undefined ? parseInt($('#pos-mode').val()) : 2,
                min_duration: parseInt($('#min-duration').val()) || 30,
                acc_limit: parseInt($('#acc-limit').val()) || 10000,
                latitude: String($('#latitude').val() || '0'),
                longitude: String($('#longitude').val() || '0'),
                altitude: String($('#altitude').val() || '0'),
                messages: window.getCurrentMessageConfig()
            };
        }
    }

    // Check External Port configuration changes and show/hide Apply button accordingly
    function checkExternalPortConfigChanges() {
        if (!window.initialExternalPortConfig) {
            return; // Initial config not loaded yet
        }
        
        const currentConfig = {
            baud: parseInt($('#external-baud').val()) || 57600,
            swap_rx_tx: $('#swap-external-port-rx-tx').is(':checked'),
            gnss_output: $('#gnss-data-serial2-output-enabled').is(':checked'),
            output_to_telemetry: $('#output-to-telemetry-radio').is(':checked')
        };

        const hasChanges = (
            currentConfig.baud !== window.initialExternalPortConfig.baud ||
            currentConfig.swap_rx_tx !== window.initialExternalPortConfig.swap_rx_tx ||
            currentConfig.gnss_output !== window.initialExternalPortConfig.gnss_output ||
            currentConfig.output_to_telemetry !== window.initialExternalPortConfig.output_to_telemetry
        );
        
        if (hasChanges) {
            $('#apply-external-port').show();
            $('#external-port-apply-status').text('Configuration changed - Click Apply to update').css('color', '#f39c12');
        } else {
            $('#apply-external-port').hide();
            const swapText = window.initialExternalPortConfig.swap_rx_tx ? ' (RX/TX swapped)' : '';
            const forwardText = window.initialExternalPortConfig.gnss_output ? ' (GNSS forwarding enabled)' : '';
            $('#external-port-apply-status').text(`External port: ${window.initialExternalPortConfig.baud} bps${swapText}${forwardText}`).css('color', '#2ecc71');
        }
    }

    function getCurrentNtripServerConfig() {
        return {
            enabled: $('#ntrip-server-enabled').is(':checked'),
            source: parseInt($('#ntrip-server-source').val(), 10) || 0,
            server: $('#ntrip-server-server').val().trim(),
            port: parseInt($('#ntrip-server-port').val(), 10) || 2101,
            mountpoint: $('#ntrip-server-mountpoint').val().trim(),
            auth: $('#ntrip-server-auth').val().trim(),
            use_datagnss: false
        };
    }

    function updateNtripServerCasterUi() {
        $('#ntrip-server-service-row').hide();
        $('#ntrip-server-service-type').val('custom');
        $('#ntrip-server-manual-config').show();
    }

    function setNtripServerConfigLocked(locked) {
        const wasLocked = window.ntripServerConfigLocked;
        window.ntripServerConfigLocked = Boolean(locked);

        [
            '#ntrip-server-source',
            '#ntrip-server-server',
            '#ntrip-server-port',
            '#ntrip-server-mountpoint',
            '#ntrip-server-auth',
            '#apply-ntrip-server'
        ].forEach(function(selector) {
            $(selector).prop('disabled', locked);
        });
        if (locked) {
            $('#apply-ntrip-server').hide();
            $('#ntrip-server-apply-status').text('Connected. Clear Enable to make Apply available for stopping.').css('color', '#666');
        } else if (wasLocked) {
            checkNtripServerConfigChanges();
        }
    }
    window.setNtripServerConfigLocked = setNtripServerConfigLocked;

    // Show NTRIP Server Apply button when configuration changes
    function showNtripServerApplyButton() {
        $('#apply-ntrip-server').show();
        $('#ntrip-server-apply-status').text('Configuration changed - Click Apply to start streaming').css('color', '#f39c12');
    }

    // Hide NTRIP Server Apply button and update status
    function hideNtripServerApplyButton(message, isSuccess, updatedConfig) {
        $('#apply-ntrip-server').hide();
        let color = isSuccess ? '#2ecc71' : '#e74c3c';
        if (isSuccess && updatedConfig) {
            window.ntripServerPendingDisable = false;
            color = updatedConfig.enabled ? '#2ecc71' : '#666';
            window.initialNtripServerConfig = {
                enabled: updatedConfig.enabled,
                source: parseInt(updatedConfig.source, 10) || 0,
                server: updatedConfig.server,
                port: parseInt(updatedConfig.port, 10) || 2101,
                mountpoint: updatedConfig.mountpoint,
                auth: updatedConfig.auth,
                use_datagnss: Boolean(updatedConfig.use_datagnss)
            };
        }
        $('#ntrip-server-apply-status').text(message).css('color', color);
    }

    // Check NTRIP Server configuration changes and show/hide Apply button accordingly
    function checkNtripServerConfigChanges() {
        if (!window.initialNtripServerConfig) {
            return; // Initial config not loaded yet
        }

        if (window.ntripServerPendingDisable) {
            $('#apply-ntrip-server').prop('disabled', false).show();
            $('#ntrip-server-apply-status').text('NTRIP server will be disabled after you click Apply').css('color', '#f39c12');
            return;
        }

        if (window.ntripServerConfigLocked) {
            $('#apply-ntrip-server').hide();
            return;
        }

        const currentConfig = getCurrentNtripServerConfig();
        const initial = window.initialNtripServerConfig;
        const hasChanges = (
            currentConfig.enabled !== initial.enabled ||
            currentConfig.source !== initial.source ||
            currentConfig.server !== initial.server ||
            currentConfig.port !== initial.port ||
            currentConfig.mountpoint !== initial.mountpoint ||
            currentConfig.auth !== initial.auth ||
            currentConfig.use_datagnss !== initial.use_datagnss
        );

        if (hasChanges) {
            showNtripServerApplyButton();
        } else {
            $('#apply-ntrip-server').hide();
            const statusColor = initial.enabled ? '#2ecc71' : '#666';
            const message = initial.enabled ?
                `NTRIP server is enabled and running on port ${initial.port}` :
                'NTRIP server is disabled';
            $('#ntrip-server-apply-status').text(message).css('color', statusColor);
        }
    }

    // Expose NTRIP server config checker if needed elsewhere
    window.checkNtripServerConfigChanges = checkNtripServerConfigChanges;

    // Check RTCM Source configuration changes and show/hide Apply button accordingly
    function checkRtcmSourceConfigChanges() {
        if (!window.initialRtcmSourceConfig) {
            return; // Initial config not loaded yet
        }
        
        const currentSource = $('#rtcm-source').val() !== null && $('#rtcm-source').val() !== undefined ? parseInt($('#rtcm-source').val()) : 0;
        const hasChanges = currentSource !== window.initialRtcmSourceConfig.source;
        
        if (hasChanges) {
            $('#apply-rtcm-source').show();
            $('#rtcm-apply-status').text('Source changed - Click Apply to activate').css('color', '#f39c12');
        } else {
            $('#apply-rtcm-source').hide();
            const sourceName = getRtcmSourceDisplayName(window.initialRtcmSourceConfig.source);
            $('#rtcm-apply-status').text(`Current source: ${sourceName}`).css('color', '#2ecc71');
        }
    }

    // Check TCP Server configuration changes and show/hide Apply button accordingly
    function checkTcpServerConfigChanges() {
        if (!window.initialTcpServerConfig) {
            return; // Initial config not loaded yet
        }
        
        const currentEnabled = $('#tcp-server-enabled').is(':checked');
        const hasChanges = currentEnabled !== window.initialTcpServerConfig.enabled;
        
        if (hasChanges) {
            $('#apply-tcp-server').show();
            $('#tcp-server-apply-status').text('Configuration changed - Click Apply to update').css('color', '#f39c12');
        } else {
            $('#apply-tcp-server').hide();
            if (window.initialTcpServerConfig.enabled) {
                $('#tcp-server-apply-status').text('TCP server is enabled and running').css('color', '#2ecc71');
            } else {
                $('#tcp-server-apply-status').text('TCP server is disabled').css('color', '#666');
            }
        }
    }

    // Check WiFi configuration changes and show/hide Apply button accordingly
    function checkWiFiConfigChanges() {
        if (!window.initialWiFiConfig) {
            return; // Initial config not loaded yet
        }
        
        // Get current SSID from either select or input
        let currentSsid = '';
        if (ssidInput.is(':visible')) {
            currentSsid = ssidInput.val().trim();
        } else {
            currentSsid = ssidSelect.val();
            if (currentSsid === 'custom') {
                currentSsid = '';
            }
        }
        
        const currentPassword = $('#sta-password').val();
        const hasChanges = (
            currentSsid !== window.initialWiFiConfig.ssid ||
            currentPassword !== window.initialWiFiConfig.password
        );
        
        if (hasChanges && currentSsid && currentPassword) {
            $('#apply-wifi').show();
            $('#wifi-connect-status').text('Configuration changed - Click Apply to connect').css('color', '#f39c12');
        } else if (!currentSsid || !currentPassword) {
            $('#apply-wifi').hide();
            $('#wifi-connect-status').text('Enter WiFi network name and password').css('color', '#666');
        } else {
            $('#apply-wifi').hide();
            if (window.initialWiFiConfig.connected) {
                let statusText = `Connected to ${window.initialWiFiConfig.ssid}`;
                if (window.initialWiFiConfig.ip) {
                    statusText += ` - IP: ${window.initialWiFiConfig.ip}`;
                }
                $('#wifi-connect-status').text(statusText).css('color', '#2ecc71');
            } else {
                $('#wifi-connect-status').text('Not Connected').css('color', '#666');
            }
        }
    }

    // Saved NTRIP client state at the moment of an Apply that may switch the
    // RTCM source. Status frames can change the baseline while it is running.
    function snapshotNtripClientEnabled() {
        const baseline = window.initialNtripClientConfig;
        return {
            baseline: baseline,
            enabled: Boolean(baseline && baseline.enabled),
            edits: window.ntripClientEnableEdits
        };
    }

    // The device changed the client's Enable switch: show it without touching
    // the other form fields, which may hold unsaved edits.
    function showDeviceNtripClientEnabled(before, enabled) {
        const baseline = window.initialNtripClientConfig;
        // A replaced baseline means a newer client Apply or config load.
        if (!baseline || baseline !== before.baseline || before.enabled === enabled) {
            return;
        }
        before.enabled = enabled;
        baseline.enabled = enabled;
        if (before.edits === window.ntripClientEnableEdits) {
            window.ntripClientPendingDisable = false;
            $('#ntrip-client-enabled').prop('checked', enabled);
            $('#ntrip-client-config').toggle(enabled);
        } else {
            // Clicked since the Apply: keep that choice as an unsaved edit.
            window.ntripClientPendingDisable = enabled &&
                !$('#ntrip-client-enabled').is(':checked');
        }
        setNtripClientConfigLocked(false);
        checkNtripClientConfigChanges();
    }

    // Switching the RTCM source makes the firmware disable the NTRIP client, so
    // read the saved source and client state back from the device.
    // sourceStatusHoldsError: the source Apply failed and its message sits in
    // the source card, so only the baseline and button are updated there.
    function syncRtcmSourceStateFromDevice(before, sourceStatusHoldsError) {
        $.ajax({
            url: '/api/v1/config',
            method: 'GET',
            dataType: 'json',
            timeout: 10000,
            success: function(response) {
                const config = (response && response.data) || {};
                const client = config.ntrip && config.ntrip.client;
                if (client && typeof client.enabled === 'boolean') {
                    showDeviceNtripClientEnabled(before, client.enabled);
                }
                const source = config.rtcm ? parseInt(config.rtcm.source, 10) : NaN;
                const saved = window.initialRtcmSourceConfig;
                if (saved && !isNaN(source) && saved.source !== source) {
                    window.initialRtcmSourceConfig = { source: source };
                    updateRtcmSourceStatus(source);
                    if (!sourceStatusHoldsError) {
                        checkRtcmSourceConfigChanges();
                    } else if (parseInt($('#rtcm-source').val(), 10) === source) {
                        $('#apply-rtcm-source').hide();
                    }
                }
            },
            error: function() {
                // A failed Apply's recovery hint matters more than this one.
                if (sourceStatusHoldsError) return;
                $('#rtcm-apply-status')
                    .text('Could not read the saved settings. Reload the page.')
                    .css('color', '#e74c3c');
            }
        });
    }

    // RTCM source change handler
    $('#rtcm-source').on('change', function() {
        const val = $(this).val();
        const isNtripClient = val === '2';
        const isTcpClient = val === '3';
        $('#ntrip-client-section').toggle(isNtripClient);
        $('#tcp-client-section').toggle(isTcpClient);

        // Check for configuration changes
        checkRtcmSourceConfigChanges();
    });
    
    // Apply RTCM source button handler
    $('#apply-rtcm-source').on('click', function() {
        const button = $(this);
        const spinner = button.find('.spinner');
        const buttonText = button.find('.button-text');
        const rtcmSource = parseInt($('#rtcm-source').val());
        const ntripBefore = snapshotNtripClientEnabled();
        let failed = false;
        
        // Show loading state
        button.prop('disabled', true);
        spinner.show();
        buttonText.text('Applying...');
        $('#rtcm-apply-status').text('Applying RTCM source change...').css('color', '#666');
        
        // Send RTCM source change request
        $.ajax({
            url: '/api/v1/rtcm/apply_source',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ rtcm_source: rtcmSource }),
            timeout: 10000,
            success: function(response) {
                console.log('RTCM source applied successfully:', response);
                $('#rtcm-apply-status').text('RTCM source applied successfully').css('color', '#2ecc71');
                $('#apply-rtcm-source').hide();

                // Update section visibility
                const isNtripClient = rtcmSource === 2;
                const isTcpClient = rtcmSource === 3;
                $('#ntrip-client-section').toggle(isNtripClient);
                $('#tcp-client-section').toggle(isTcpClient);

                // Update Overall Status RTCM source display
                updateRtcmSourceStatus(rtcmSource);
                
                // Update initial config to current config
                if (window.initialRtcmSourceConfig) {
                    window.initialRtcmSourceConfig = {
                        source: parseInt(rtcmSource)
                    };
                }
                if (response && response.ntrip_client_auto_disabled) {
                    showDeviceNtripClientEnabled(ntripBefore, false);
                }
            },
            error: function(xhr, status, error) {
                console.error('Failed to apply RTCM source:', error);
                failed = true;
                let errorMsg = 'Failed to apply RTCM source';
                if (xhr.responseText) {
                    try {
                        const errorData = JSON.parse(xhr.responseText);
                        errorMsg = errorData.error || errorMsg;
                    } catch (e) {
                        errorMsg = xhr.responseText;
                    }
                }
                $('#rtcm-apply-status').text(errorMsg).css('color', '#e74c3c');
            },
            complete: function() {
                // Reset button state
                button.prop('disabled', false);
                spinner.hide();
                buttonText.text('Apply');
                syncRtcmSourceStateFromDevice(ntripBefore, failed);
            }
        });
    });

    // Show NTRIP Client Apply button when configuration changes
    function showNtripClientApplyButton() {
        $('#apply-ntrip-client').show();
        if (!window.ntripClientApplyError) {
            $('#ntrip-client-apply-status').text('Configuration changed - Click Apply to connect').css('color', '#f39c12');
        }
    }

    function updateNtripClientCasterUi() {
        $('#ntrip-client-service-row').hide();
        $('#ntrip-client-service-type').val('custom');
        $('#ntrip-client-manual-config').show();
    }

    function setNtripClientConfigLocked(locked) {
        const wasLocked = window.ntripClientConfigLocked;
        window.ntripClientConfigLocked = Boolean(locked);

        [
            '#ntrip-client-server',
            '#ntrip-client-port',
            '#ntrip-client-mountpoint',
            '#ntrip-client-username',
            '#ntrip-client-password',
            '#ntrip-client-password-toggle',
            '#ntrip-client-send-gga',
            '#ntrip-client-version',
            '#apply-ntrip-client'
        ].forEach(function(selector) {
            $(selector).prop('disabled', locked);
        });
        if (locked) {
            $('#apply-ntrip-client').hide();
            if (!window.ntripClientApplyError) {
                $('#ntrip-client-apply-status').text('Connected. Clear Enable to make Apply available for stopping.').css('color', '#666');
            }
        } else if (wasLocked) {
            checkNtripClientConfigChanges();
        }
    }
    window.setNtripClientConfigLocked = setNtripClientConfigLocked;

    function getCurrentNtripClientConfig() {
        return {
            enabled: $('#ntrip-client-enabled').is(':checked'),
            version: parseInt($('#ntrip-client-version').val(), 10) || 1,
            server: $('#ntrip-client-server').val().trim(),
            port: parseInt($('#ntrip-client-port').val(), 10) || 2101,
            mountpoint: $('#ntrip-client-mountpoint').val().trim(),
            user: $('#ntrip-client-username').val().trim(),
            password: $('#ntrip-client-password').val().trim(),
            send_gga: $('#ntrip-client-send-gga').is(':checked'),
            use_datagnss: false
        };
    }

    function normalizeNtripClientConfig(config) {
        return {
            enabled: Boolean(config.enabled),
            version: parseInt(config.version, 10) || 1,
            server: config.server || '',
            port: parseInt(config.port, 10) || 2101,
            mountpoint: config.mountpoint || '',
            user: config.user || '',
            password: config.password || '',
            send_gga: Boolean(config.send_gga),
            use_datagnss: Boolean(config.use_datagnss)
        };
    }

    function hideNtripClientApplyButton(message, isSuccess, updatedConfig) {
        $('#apply-ntrip-client').hide();
        let color = isSuccess ? '#2ecc71' : '#e74c3c';
        let finalMessage = message;
        if (isSuccess && updatedConfig) {
            window.ntripClientPendingDisable = false;
            // A disable request only updates Enable in the firmware.
            const saved = updatedConfig.enabled
                ? normalizeNtripClientConfig(updatedConfig)
                : { ...window.initialNtripClientConfig, enabled: false };
            window.initialNtripClientConfig = saved;
            color = saved.enabled ? '#2ecc71' : '#666';
            if (!finalMessage) {
                finalMessage = saved.enabled ? 'NTRIP client is enabled and configured' : 'NTRIP client is disabled';
            }
        }
        finalMessage = finalMessage || message || '';
        $('#ntrip-client-apply-status').text(finalMessage).css('color', color);
    }

    function checkNtripClientConfigChanges() {
        if (!window.initialNtripClientConfig) {
            $('#apply-ntrip-client').hide();
            return;
        }
        if (window.ntripClientPendingDisable) {
            $('#apply-ntrip-client').prop('disabled', false).show();
            if (!window.ntripClientApplyError) {
                $('#ntrip-client-apply-status').text('NTRIP client will be disabled after you click Apply').css('color', '#f39c12');
            }
            return;
        }
        if (window.ntripClientConfigLocked) {
            $('#apply-ntrip-client').hide();
            return;
        }
        const current = getCurrentNtripClientConfig();
        const initial = window.initialNtripClientConfig;
        const hasChanges = (
            current.enabled !== initial.enabled ||
            current.version !== initial.version ||
            current.server !== initial.server ||
            current.port !== initial.port ||
            current.mountpoint !== initial.mountpoint ||
            current.user !== initial.user ||
            current.password !== initial.password ||
            current.send_gga !== initial.send_gga ||
            current.use_datagnss !== initial.use_datagnss
        );

        if (hasChanges) {
            showNtripClientApplyButton();
        } else {
            $('#apply-ntrip-client').hide();
            if (!window.ntripClientApplyError) {
                const statusColor = initial.enabled ? '#2ecc71' : '#666';
                const statusMessage = initial.enabled ? 'NTRIP client is enabled and configured' : 'NTRIP client is disabled';
                $('#ntrip-client-apply-status').text(statusMessage).css('color', statusColor);
            }
        }
    }

    window.checkNtripClientConfigChanges = checkNtripClientConfigChanges;

    // TCP Client change detection
    function checkTcpClientConfigChanges() {
        if (!window.initialTcpClientConfig) {
            $('#apply-tcp-client').hide();
            return;
        }
        const currentEnabled = $('#tcp-client-enabled').is(':checked');
        const currentHostPort = $('#tcp-client-host').val() || '';
        const initial = window.initialTcpClientConfig;
        const hasChanges = (currentEnabled !== initial.enabled || currentHostPort !== initial.hostPort);

        if (hasChanges) {
            $('#apply-tcp-client').show();
            $('#tcp-client-apply-status').text('Configuration changed - Click Apply to connect').css('color', '#f39c12');
        } else {
            $('#apply-tcp-client').hide();
            const statusColor = initial.enabled ? '#2ecc71' : '#666';
            const statusMessage = initial.enabled ? 'TCP client is enabled and configured' : 'TCP client is disabled';
            $('#tcp-client-apply-status').text(statusMessage).css('color', statusColor);
        }
    }

    window.checkTcpClientConfigChanges = checkTcpClientConfigChanges;

    $('#tcp-client-enabled').on('change', function() { checkTcpClientConfigChanges(); });
    $('#tcp-client-host').on('input', function() { checkTcpClientConfigChanges(); });

    // Apply TCP Client button handler
    $('#apply-tcp-client').on('click', function() {
        const button = $(this);
        const spinner = button.find('.spinner');
        const buttonText = button.find('.button-text');

        const enabled = $('#tcp-client-enabled').is(':checked');
        const hostPortVal = ($('#tcp-client-host').val() || '').trim();
        let host = '';
        let port = 0;

        if (hostPortVal) {
            const lastColon = hostPortVal.lastIndexOf(':');
            if (lastColon > 0) {
                host = hostPortVal.substring(0, lastColon);
                port = parseInt(hostPortVal.substring(lastColon + 1), 10) || 0;
            }
        }

        if (enabled && (!host || !port)) {
            $('#tcp-client-apply-status').text('Please enter a valid host:port').css('color', '#e74c3c');
            return;
        }

        button.prop('disabled', true);
        spinner.show();
        buttonText.text('Applying...');
        $('#tcp-client-apply-status').text('Applying TCP client configuration...').css('color', '#666');

        $.ajax({
            url: '/api/v1/tcp_client/apply',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ enabled: enabled, host: host, port: port }),
            timeout: 10000,
            success: function(response) {
                const newHostPort = host && port ? (host + ':' + port) : '';
                window.initialTcpClientConfig = { enabled: enabled, hostPort: newHostPort };
                $('#apply-tcp-client').hide();
                if (enabled) {
                    $('#tcp-client-apply-status').text('TCP client is enabled and configured').css('color', '#2ecc71');
                } else {
                    $('#tcp-client-apply-status').text('TCP client is disabled').css('color', '#666');
                }
            },
            error: function(xhr) {
                let errorMsg = 'Failed to apply TCP client config';
                if (xhr.responseText) {
                    try { errorMsg = JSON.parse(xhr.responseText).error || errorMsg; } catch (e) {}
                }
                $('#tcp-client-apply-status').text(errorMsg).css('color', '#e74c3c');
            },
            complete: function() {
                button.prop('disabled', false);
                spinner.hide();
                buttonText.text('Apply');
            }
        });
    });

    // Apply NTRIP Server button handler
    $('#apply-ntrip-server').on('click', function() {
        const button = $(this);
        const spinner = button.find('.spinner');
        const buttonText = button.find('.button-text');

        const ntripServerConfig = getCurrentNtripServerConfig();
        const useDatagnss = ntripServerConfig.use_datagnss;

        if (ntripServerConfig.enabled) {
            if (!useDatagnss && (!ntripServerConfig.server || !ntripServerConfig.mountpoint)) {
                $('#ntrip-server-apply-status').text('Please fill in required fields: Server and Mountpoint').css('color', '#e74c3c');
                return;
            }
        }

        // Show loading state
        button.prop('disabled', true);
        spinner.show();
        buttonText.text('Applying...');
        $('#ntrip-server-apply-status').text('Applying NTRIP server configuration...').css('color', '#666');

        $.ajax({
            url: '/api/v1/ntrip/server/apply',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({
                enabled: ntripServerConfig.enabled,
                use_datagnss: useDatagnss,
                source: ntripServerConfig.source,
                server: ntripServerConfig.server,
                port: ntripServerConfig.port,
                mountpoint: ntripServerConfig.mountpoint,
                auth: ntripServerConfig.auth
            }),
            timeout: 15000,
            success: function(response) {
                console.log('NTRIP server configuration applied successfully:', response);
                const message = ntripServerConfig.enabled ?
                    `NTRIP server started on port ${ntripServerConfig.port}` :
                    'NTRIP server disabled successfully';
                hideNtripServerApplyButton(message, true, {
                    ...ntripServerConfig,
                    use_datagnss: useDatagnss
                });
            },
            error: function(xhr, status, error) {
                console.error('Failed to apply NTRIP server configuration:', error);
                let errorMsg = 'Failed to apply NTRIP server configuration';
                if (xhr.responseText) {
                    try {
                        const errorData = JSON.parse(xhr.responseText);
                        errorMsg = errorData.error || errorMsg;
                    } catch (e) {
                        errorMsg = xhr.responseText;
                    }
                }
                $('#ntrip-server-apply-status').text(errorMsg).css('color', '#e74c3c');
            },
            complete: function() {
                button.prop('disabled', false);
                spinner.hide();
                buttonText.text('Apply');
            }
        });
    });

    // Apply NTRIP Client button handler
    $('#apply-ntrip-client').on('click', function() {
        window.ntripClientApplyError = false;
        const button = $(this);
        const spinner = button.find('.spinner');
        const buttonText = button.find('.button-text');
        
        // Get NTRIP Client configuration
        const ntripClientConfig = {
            enabled: $('#ntrip-client-enabled').is(':checked'),
            version: parseInt($('#ntrip-client-version').val()) || 1,
            server: $('#ntrip-client-server').val().trim(),
            port: parseInt($('#ntrip-client-port').val()) || 2101,
            mountpoint: $('#ntrip-client-mountpoint').val().trim(),
            user: $('#ntrip-client-username').val().trim(),
            password: $('#ntrip-client-password').val().trim(),
            send_gga: $('#ntrip-client-send-gga').is(':checked'),
            use_datagnss: getCurrentNtripClientConfig().use_datagnss
        };
        // Validate required fields if enabled
        if (ntripClientConfig.enabled) {
            if (!ntripClientConfig.use_datagnss && (!ntripClientConfig.server || !ntripClientConfig.mountpoint)) {
                $('#ntrip-client-apply-status').text('Please fill in required fields: Server and Mountpoint').css('color', '#e74c3c');
                return;
            }
        }
        
        // Show loading state
        button.prop('disabled', true);
        spinner.show();
        buttonText.text('Applying...');
        $('#ntrip-client-apply-status').text('Applying NTRIP client configuration...').css('color', '#666');
        
        // Send NTRIP client configuration request
        $.ajax({
            url: '/api/v1/ntrip/client/apply',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({
                ...ntripClientConfig
            }),
            timeout: 15000,
            success: function(response) {
                console.log('NTRIP client configuration applied successfully:', response);
                if (ntripClientConfig.enabled) {
                    hideNtripClientApplyButton('NTRIP client connected successfully', true, {
                        ...ntripClientConfig
                    });
                } else {
                    hideNtripClientApplyButton('NTRIP client disabled successfully', true, { enabled: false });
                }
            },
            error: function(xhr, status, error) {
                console.error('Failed to apply NTRIP client configuration:', error);
                let errorMsg = 'Failed to apply NTRIP client configuration';
                if (xhr.responseText) {
                    try {
                        const errorData = JSON.parse(xhr.responseText);
                        errorMsg = errorData.error || errorMsg;
                    } catch (e) {
                        errorMsg = xhr.responseText;
                    }
                }
                window.ntripClientApplyError = true;
                $('#ntrip-client-apply-status').text(errorMsg).css('color', '#e74c3c');
                checkNtripClientConfigChanges();
            },
            complete: function() {
                // Reset button state
                button.prop('disabled', false);
                spinner.hide();
                buttonText.text('Apply');
            }
        });
    });

    $('#ntrip-client-service-type').on('change', function() {
        window.ntripClientApplyError = false;
        updateNtripClientCasterUi();
        checkNtripClientConfigChanges();
    });

    $('#ntrip-server-service-type').on('change', function() {
        updateNtripServerCasterUi();
        checkNtripServerConfigChanges();
    });

    // Configuration pages load current values once. Home/System use
    // their own page-level data sources.
    if (currentPage === 'gnss' || currentPage === 'settings' || !currentPage) {
    loadConfig().then(() => {
        console.log('Configuration loaded, updating display states...');
        updateNtripServerCasterUi();
        updateNtripClientCasterUi();
        // 配置加载完成后再更新显示状态
        updateGNSSModeDisplay();
        updatePosDisplay();
        
        // 添加 NTRIP source 变化监听
        $('#ntrip-server-source').on('change', function() {
            const newValue = $(this).val();
            console.log('NTRIP source changed to:', newValue);
        });
    }).catch(error => {
        console.error('Error loading configuration:', error);
        showStatus('Failed to load configuration: ' + error.message, false, 'settings');
    });
    }
    
    // System info now updated via WebSocket - no manual trigger needed
    
    // 启动定期更新
    if (!currentPage) {
        startUpdates();
    }

    // 固件上传相关功能
    const firmwareFileInput = $('#firmware-file');
    const firmwareFileName = $('#firmware-file-name');
    const selectFirmwareBtn = $('#select-firmware');
    const uploadFirmwareBtn = $('#upload-firmware');
    const progressBar = $('.progress');
    const progressBarInner = $('#firmware-progress-bar');

    // 点击Browse按钮时触发文件选择
    selectFirmwareBtn.on('click', function() {
        firmwareFileInput.click();
    });

    // 当选择文件时更新显示
    firmwareFileInput.on('change', function() {
        const file = this.files[0];
        if (file) {
            firmwareFileName.val(file.name);
            uploadFirmwareBtn.prop('disabled', false);
        } else {
            firmwareFileName.val('');
            uploadFirmwareBtn.prop('disabled', true);
        }
    });

    // 处理固件上传
    uploadFirmwareBtn.on('click', async function() {
        const file = firmwareFileInput[0].files[0];
        if (!file) return;

        if (!confirm('Are you sure you want to update? The device will restart after the update.')) {
            return;
        }

        const button = $(this);
        const spinner = button.find('.spinner');
        const buttonText = button.find('.button-text');

        try {
            // Stop background updates
            stopUpdates();

            // 禁用按钮，显示上传文字
            button.prop('disabled', true);
            spinner.hide();
            buttonText.text('Uploading...');
            progressBar.show();

            // 使用 XMLHttpRequest 来处理上传进度
            const xhr = new XMLHttpRequest();
            const formData = new FormData();
            formData.append('firmware', file);

            // 处理上传进度
            xhr.upload.onprogress = function(e) {
                if (e.lengthComputable) {
                    const percentComplete = Math.round((e.loaded * 100) / e.total);
                    progressBarInner.css('width', percentComplete + '%');
                    progressBarInner.text(percentComplete + '%');
                }
            };

            // 统一使用 /update 端点
            const uploadUrl = '/update';
            console.log('Upload URL:', uploadUrl);

            // 创建 Promise 来处理上传
            await new Promise((resolve, reject) => {
                xhr.onreadystatechange = function() {
                    if (xhr.readyState === 4) {
                        if (xhr.status === 200) {
                            resolve(xhr.response);
                        } else {
                            reject(new Error(`HTTP error! status: ${xhr.status}`));
                        }
                    }
                };
                
                xhr.onerror = () => reject(new Error('Upload failed'));
                xhr.open('POST', uploadUrl, true);
                xhr.send(formData);
            });

            showFirmwareStatus('Firmware uploaded successfully. Device is updating and will restart...', true);
            
            // 智能等待设备重启并自动刷新页面
            let checkCount = 0;
            const maxChecks = 60; // 最多检查60次
            const initialDelay = 2000; // 2秒后开始检查
            const checkInterval = 1000; // 每秒检查一次
            
            const checkDeviceRestart = () => {
                checkCount++;
                
                // 尝试连接设备
                fetch('/system', { 
                    method: 'GET',
                    timeout: 2000 // 2秒超时
                })
                .then(response => {
                    if (response.ok) {
                        // 设备已重启并响应，刷新页面
                        showFirmwareStatus('Device restarted successfully! Refreshing page...', true);
                        setTimeout(() => {
                            window.location.reload();
                        }, 1000);
                    } else {
                        // 设备响应但状态异常，继续等待
                        if (checkCount < maxChecks) {
                            setTimeout(checkDeviceRestart, checkInterval);
                        } else {
                            // 超时，强制刷新
                            showFirmwareStatus('Device restart timeout. Refreshing page...', true);
                            setTimeout(() => {
                                window.location.reload();
                            }, 2000);
                        }
                    }
                })
                .catch(error => {
                    // 设备未响应，继续等待
                    if (checkCount < maxChecks) {
                        setTimeout(checkDeviceRestart, checkInterval);
                    } else {
                        // 超时，强制刷新
                        showFirmwareStatus('Device restart timeout. Refreshing page...', true);
                        setTimeout(() => {
                            window.location.reload();
                        }, 2000);
                    }
                });
            };
            
            // 开始检查设备重启
            setTimeout(checkDeviceRestart, initialDelay);

        } catch (error) {
            console.error('Error uploading firmware:', error);
            showFirmwareStatus('Failed to upload firmware: ' + error.message, false);
            
            // 恢复页面更新
            startUpdates();
        } finally {
            // 重置按钮状态
            button.prop('disabled', false);
            spinner.hide();
            buttonText.text('Upload & Update');
            // 重置进度条
            setTimeout(() => {
                progressBar.hide();
                progressBarInner.css('width', '0%');
                progressBarInner.text('0%');
            }, 3000);
        }
    });

    // GNSS配置应用
    $('#apply-gnss').on('click', function() {
        const button = $(this);
        const spinner = button.find('.spinner');
        const buttonText = button.find('.button-text');
        const mode = parseInt($('#gnss-mode').val());
        const messageConfig = getMessageConfig();
        const includeCustomMessages = (mode === 3);
        
        // 获取基本配置
        const gnssConfig = {
            mode: mode,
            output_rate: parseInt($('#gnss-output-rate').val()),
            rtcm_source: parseInt($('#rtcm-source').val()),
            fixed_base: null
        };

        if (includeCustomMessages) {
            gnssConfig.msg = messageConfig;
        }

        const rtcmIncludes1005 = Boolean(
            includeCustomMessages &&
            messageConfig &&
            messageConfig.rtcm &&
            messageConfig.rtcm.enabled &&
            (messageConfig.rtcm[1005] || messageConfig.rtcm['1005'])
        );
        const requiresFixedBase = (mode === 1);

        if (requiresFixedBase) {
            const posMode = parseInt($('#pos-mode').val());
            gnssConfig.fixed_base = {
                mode: posMode,
                cfg_survey: {
                    min_duration: parseInt($('#min-duration').val()) || 30,
                    acc_limit: parseInt($('#acc-limit').val()) || 10000
                },
                llax: {
                    lat: parseFloat($('#latitude').val()) || 0,
                    lon: parseFloat($('#longitude').val()) || 0,
                    alt: parseFloat($('#altitude').val()) || 0
                }
            };
        }
        
        const ntripBefore = snapshotNtripClientEnabled();

        // 显示加载状态
        button.prop('disabled', true);
        spinner.show();
        buttonText.text('Applying...');
        $('#gnss-apply-status').text('Applying GNSS configuration...').css('color', '#666');
        
        // 发送请求
        $.ajax({
            url: '/api/v1/gnss/apply',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(gnssConfig),
            success: function(response) {
                showStatus('GNSS configuration applied successfully', true, 'gnss');
                const message = response.message || 'GNSS configuration applied successfully';
                hideGnssApplyButton(message, true);
                // The request carried the selected source, which is now saved.
                if (window.initialRtcmSourceConfig && !isNaN(gnssConfig.rtcm_source)) {
                    window.initialRtcmSourceConfig = { source: gnssConfig.rtcm_source };
                    updateRtcmSourceStatus(gnssConfig.rtcm_source);
                    checkRtcmSourceConfigChanges();
                }
            },
            error: function(xhr) {
                let errorMsg = 'Unknown error';
                if (xhr.responseText) {
                    try {
                        const errorData = JSON.parse(xhr.responseText);
                        errorMsg = errorData.error || errorMsg;
                    } catch (e) {
                        errorMsg = xhr.responseText;
                    }
                }
                showStatus('Failed to apply GNSS configuration: ' + errorMsg, false, 'gnss');
                hideGnssApplyButton('Failed to apply configuration: ' + errorMsg, false);
            },
            complete: function() {
                // 恢复按钮状态
                button.prop('disabled', false);
                spinner.hide();
                buttonText.text('Apply');
                syncRtcmSourceStateFromDevice(ntripBefore);
            }
        });
    });

    const ssidSelect = $('#sta-ssid');
    const ssidInput = $('#sta-ssid-input');
    const scanButton = $('#scan-wifi');
    const spinner = scanButton.find('.spinner');

    // SSID选择/输入切换
    ssidSelect.on('change', function() {
        const value = $(this).val();
        if (value === 'custom') {
            ssidSelect.hide();
            ssidInput.show().focus();
        }
    });

    ssidInput.on('blur', function() {
        const value = $(this).val();
        if (!value) {
            ssidInput.hide();
            ssidSelect.show();
            ssidSelect.val('');
        }
    });

    // WiFi扫描
    function getSignalStrength(rssi) {
        if (rssi >= -50) return 'strong';
        if (rssi >= -65) return 'medium';
        return 'weak';
    }

    function getSignalIcon(strength) {
        switch (strength) {
            case 'strong': return '▂▄▆█';
            case 'medium': return '▂▄▆░';
            case 'weak': return '▂▄░░';
            default: return '▂░░░';
        }
    }

    scanButton.on('click', async function() {
        const button = $(this);
        const buttonText = button.find('.button-text');
        
        // 显示加载动画
        button.prop('disabled', true);
        spinner.show();
        buttonText.text('Scanning...');
        
        try {
            // Server starts an async scan and returns 202 while in progress.
            // Poll until results arrive (200) or timeout.
            let networks = null;
            for (let attempt = 0; attempt < 12; attempt++) {
                const response = await fetch('/api/v1/wifi/scan');
                if (response.status === 202) {
                    await new Promise(r => setTimeout(r, 600));
                    continue;
                }
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                networks = await response.json();
                break;
            }
            if (!networks) throw new Error('Scan timed out');
            
            // 清除现有选项，保留默认选项
            ssidSelect.find('option:gt(0)').remove();
            
            // 按信号强度排序并过滤弱信号
            networks
                .filter(network => network.rssi >= -65)
                .sort((a, b) => b.rssi - a.rssi)
                .forEach(network => {
                    const strength = getSignalStrength(network.rssi);
                    const icon = getSignalIcon(strength);
                    $('<option>', {
                        value: network.ssid,
                        text: `${network.ssid} ${icon} (${network.rssi} dBm)`,
                        class: `signal-${strength}`
                    }).appendTo(ssidSelect);
                });
            
            // 添加手动输入选项
            $('<option>', {
                value: 'custom',
                text: 'Enter network manually...'
            }).appendTo(ssidSelect);
            
            showStatus('WiFi scan completed', true, 'settings');
        } catch (error) {
            console.error('Scan failed:', error);
            showStatus('WiFi scan failed: ' + error.message, false, 'settings');
        } finally {
            // 恢复按钮状态
            button.prop('disabled', false);
            spinner.hide();
            buttonText.text('Scan');
        }
    });

    // WiFi Apply button handler
    $('#apply-wifi').on('click', function() {
        const button = $(this);
        const spinner = button.find('.spinner');
        const buttonText = button.find('.button-text');
        
        // Get SSID from either select or input
        let ssid = '';
        if (ssidInput.is(':visible')) {
            ssid = ssidInput.val().trim();
        } else {
            ssid = ssidSelect.val();
            if (ssid === 'custom' || ssid === '') {
                $('#wifi-connect-status').text('Please select a WiFi network').css('color', '#e74c3c');
                return;
            }
        }
        
        const password = $('#sta-password').val();
        
        // Validate required fields
        if (!ssid) {
            $('#wifi-connect-status').text('Please enter WiFi network name').css('color', '#e74c3c');
            return;
        }
        
        if (!password) {
            $('#wifi-connect-status').text('Please enter WiFi password').css('color', '#e74c3c');
            return;
        }
        
        // Show loading state
        button.prop('disabled', true);
        spinner.show();
        buttonText.text('Connecting...');
        $('#wifi-connect-status').text('Connecting to WiFi network...').css('color', '#666');
        
        // Send WiFi configuration request
        // The server responds immediately with {status:"connecting"} and connects
        // in the background. We poll /api/v1/system/status until wifi.connected.
        const targetSsid = ssid;
        let pollTimer = null;

        function resetApplyButton() {
            button.prop('disabled', false);
            spinner.hide();
            buttonText.text('Apply');
        }

        function startConnectPoll() {
            let pollCount = 0;
            const maxPolls = 45; // 45 x 1 s, slightly above firmware manual timeout
            pollTimer = setInterval(function() {
                $.getJSON('/api/v1/system/status').done(function(data) {
                    const wf = (data.network && data.network.wifi) || {};
                    // Require IP assigned and SSID match to avoid false positives:
                    // connected flag is set at STA_CONNECTED (before GOT_IP), and
                    // a reconnect to the old profile would otherwise misreport success.
                    if (wf.connected && wf.ssid === targetSsid && wf.ip && wf.ip !== '0.0.0.0') {
                        clearInterval(pollTimer);
                        pollTimer = null;
                        let msg = `Connected to ${wf.ssid} — IP: ${wf.ip}`;
                        $('#wifi-connect-status').text(msg).css('color', '#2ecc71');
                        showStatus('WiFi connected successfully', true, 'settings');
                        if (window.initialWiFiConfig) {
                            window.initialWiFiConfig.ssid = targetSsid;
                            window.initialWiFiConfig.password = password;
                            window.initialWiFiConfig.connected = true;
                            window.initialWiFiConfig.ip = wf.ip;
                        }
                        $('#apply-wifi').hide();
                        resetApplyButton();
                        // Refresh profiles grid (server already upserted on its side)
                        wifiProfileHelper.load();
                    } else if (++pollCount >= maxPolls) {
                        clearInterval(pollTimer);
                        pollTimer = null;
                        $('#wifi-connect-status').text('Could not connect — check credentials').css('color', '#e74c3c');
                        showStatus('WiFi connection timed out', false, 'settings');
                        resetApplyButton();
                    }
                }).fail(function() {
                    clearInterval(pollTimer);
                    pollTimer = null;
                    resetApplyButton();
                });
            }, 1000);
        }

        $.ajax({
            url: '/api/v1/wifi/connect',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ ssid: ssid, password: password }),
            timeout: 5000,
            success: function(response) {
                console.log('WiFi connect accepted:', response);
                if (response.status === 'connecting') {
                    startConnectPoll();
                }
                // button stays disabled until poll resolves
            },
            error: function(xhr) {
                let errorMsg = 'Failed to send WiFi request';
                if (xhr.responseText) {
                    try { errorMsg = JSON.parse(xhr.responseText).error || xhr.responseText; }
                    catch (e) { errorMsg = xhr.responseText; }
                }
                $('#wifi-connect-status').text(errorMsg).css('color', '#e74c3c');
                showStatus('WiFi connection failed: ' + errorMsg, false, 'settings');
                resetApplyButton();
            }
        });
    });

    const wifiProfileHelper = {
        _api: '/api/v1/wifi/profiles',
        _count: 4,
        _statusEl: function() { return $('#wifi-profiles-status'); },

        // Fetch profiles from device and render into the grid
        load: function() {
            return $.getJSON(this._api).done(function(data) {
                const profiles = data.profiles || [];
                for (let i = 0; i < wifiProfileHelper._count; i++) {
                    const p = profiles[i] || {};
                    $('#wifi-profile-ssid-' + i).val(p.ssid || '');
                    $('#wifi-profile-pass-' + i).val(p.password || '');
                }
            }).fail(function() {
                console.warn('Failed to load WiFi profiles');
            });
        },

        // Read current grid values and POST to device
        save: function(onSuccess, onError) {
            const profiles = [];
            for (let i = 0; i < this._count; i++) {
                profiles.push({
                    ssid: $('#wifi-profile-ssid-' + i).val().trim(),
                    password: $('#wifi-profile-pass-' + i).val()
                });
            }
            return $.ajax({
                url: this._api,
                method: 'POST',
                contentType: 'application/json',
                data: JSON.stringify({ profiles: profiles }),
                timeout: 8000
            }).done(onSuccess).fail(onError);
        },

        // After a successful WiFi connect: overwrite matching SSID or fill first empty slot
        upsert: function(ssid, password) {
            const self = this;
            $.getJSON(this._api).done(function(data) {
                const profiles = (data.profiles || []).map(function(p) {
                    return { ssid: p.ssid || '', password: p.password || '' };
                });
                const existing = profiles.findIndex(function(p) { return p.ssid === ssid; });
                if (existing >= 0) {
                    profiles[existing].password = password;
                } else {
                    const empty = profiles.findIndex(function(p) { return !p.ssid; });
                    if (empty >= 0) {
                        profiles[empty] = { ssid: ssid, password: password };
                    } else {
                        self._statusEl()
                            .text('All 4 profile slots are full — please delete one to save this network.')
                            .css('color', '#e74c3c');
                        return;
                    }
                }
                $.ajax({
                    url: self._api,
                    method: 'POST',
                    contentType: 'application/json',
                    data: JSON.stringify({ profiles: profiles })
                }).done(function() { self.load(); });
            });
        }
    };

    $('#apply-wifi-profiles').on('click', function() {
        const button = $(this);
        const spinner = button.find('.spinner');
        const buttonText = button.find('.button-text');
        const statusEl = $('#wifi-profiles-status');

        button.prop('disabled', true);
        spinner.show();
        buttonText.text('Saving...');
        statusEl.text('').css('color', '#666');

        wifiProfileHelper.save(
            function() { statusEl.text('Saved').css('color', '#2ecc71'); },
            function() { statusEl.text('Save failed').css('color', '#e74c3c'); }
        ).always(function() {
            button.prop('disabled', false);
            spinner.hide();
            buttonText.text('Save Profiles');
        });
    });

    if (currentPage === 'settings' || !currentPage) {
        wifiProfileHelper.load();
    }
});

async function resetConfig() {
    if (!confirm('Are you sure you want to reset all configuration to defaults? The device will restart.')) {
        return;
    }
    
    try {
        const response = await fetch('/api/v1/system/reset_config', {
            method: 'POST'
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to reset config: ${errorText}`);
        }

        showStatus('Configuration reset successful. Device will restart...', true, 'system');
        
        // 等待一段时间后刷新页面
        setTimeout(() => {
            window.location.reload();
        }, 5000);
        
    } catch (error) {
        console.error('Error resetting config:', error);
        showStatus('Failed to reset configuration: ' + error.message, false, 'system');
    }
}

async function resetConfigAll() {
    if (!confirm('WARNING: This will reset ALL configuration including WiFi settings!\n\nYou will need to reconnect to the device\'s AP mode (NANO-XXXX) to reconfigure.\n\nAre you sure you want to continue?')) {
        return;
    }
    
    // Second confirmation for safety
    if (!confirm('Final confirmation: Reset everything including WiFi?')) {
        return;
    }
    
    try {
        const response = await fetch('/api/v1/system/reset_config_all', {
            method: 'POST'
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to reset config: ${errorText}`);
        }

        showStatus('Full configuration reset successful. Device will restart in AP mode...', true, 'system');
        
        // Show reboot overlay
        showRebootOverlay('Full reset complete. Device restarting in AP mode...<br><br>Connect to NANO-XXXX WiFi network to reconfigure.', false);
        
    } catch (error) {
        console.error('Error resetting config:', error);
        showStatus('Failed to reset configuration: ' + error.message, false, 'system');
    }
}

// 显示固件升级状态
function showFirmwareStatus(message, success) {
    const firmwareStatus = document.getElementById('firmware-status');
    firmwareStatus.textContent = message;
    firmwareStatus.className = 'firmware-status ' + (success ? 'success' : 'error');
}

const STATUS_TARGET_MAP = {
    home: 'home-status',
    gnss: 'gnss-status',
    settings: 'settings-status',
    system: 'system-status'
};

function showStatus(message, success, target = 'home') {
    const targetId = STATUS_TARGET_MAP[target] || STATUS_TARGET_MAP.home;
    const statusEl = document.getElementById(targetId);
    if (!statusEl) {
        return;
    }
    statusEl.textContent = message;
    statusEl.className = 'status ' + (success ? 'success' : 'error');
    statusEl.style.display = message ? 'block' : 'none';
}

// Reboot overlay functions
function showRebootOverlay(message, showSpinner = true) {
    // Inject keyframes if not already present
    if (!document.getElementById('reboot-overlay-styles')) {
        const style = document.createElement('style');
        style.id = 'reboot-overlay-styles';
        style.textContent = `
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }

    let overlay = document.getElementById('reboot-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'reboot-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 9999;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            color: white;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        `;
        document.body.appendChild(overlay);
    }

    const spinnerHtml = showSpinner
        ? '<div style="width: 50px; height: 50px; border: 5px solid rgba(255,255,255,0.3); border-top-color: #006bff; border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 20px;"></div>'
        : '';
    overlay.innerHTML = `
        ${spinnerHtml}
        <div style="font-size: 18px; margin-bottom: 10px; text-align: center; padding: 0 20px;">${message}</div>
        <div id="reboot-countdown" style="font-size: 24px; font-weight: bold; color: #006bff;"></div>
    `;
    overlay.style.display = 'flex';
}

function hideRebootOverlay() {
    const overlay = document.getElementById('reboot-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

function updateRebootCountdown(seconds) {
    const countdownEl = document.getElementById('reboot-countdown');
    if (countdownEl) {
        countdownEl.textContent = seconds > 0 ? `Retrying in ${seconds}s...` : 'Connecting...';
    }
}

function monitorDeviceRestart() {
    let checkCount = 0;
    const maxChecks = 60;
    const checkInterval = 1000;
    const initialDelay = 3000;

    showRebootOverlay('Device is rebooting...<br>Please wait', true);

    let countdown = Math.ceil(initialDelay / 1000);
    updateRebootCountdown(countdown);
    const countdownInterval = setInterval(() => {
        countdown--;
        updateRebootCountdown(countdown);
        if (countdown <= 0) {
            clearInterval(countdownInterval);
        }
    }, 1000);

    const checkDeviceRestart = () => {
        checkCount++;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);

        fetch('/api/v1/system/info', {
            method: 'GET',
            signal: controller.signal
        })
            .then((response) => {
                clearTimeout(timeoutId);
                if (response.ok) {
                    clearInterval(countdownInterval);
                    showRebootOverlay('Device restarted successfully!<br>Refreshing page...', false);
                    setTimeout(() => {
                        window.location.reload();
                    }, 1500);
                } else if (checkCount < maxChecks) {
                    updateRebootCountdown(0);
                    setTimeout(checkDeviceRestart, checkInterval);
                } else {
                    clearInterval(countdownInterval);
                    showRebootOverlay('Device restart timeout.<br>Please refresh manually.', false);
                    setTimeout(hideRebootOverlay, 5000);
                }
            })
            .catch(() => {
                clearTimeout(timeoutId);
                if (checkCount < maxChecks) {
                    updateRebootCountdown(0);
                    setTimeout(checkDeviceRestart, checkInterval);
                } else {
                    clearInterval(countdownInterval);
                    showRebootOverlay('Device restart timeout.<br>Please refresh manually.', false);
                    setTimeout(hideRebootOverlay, 5000);
                }
            });
    };

    setTimeout(checkDeviceRestart, initialDelay);
}

// 系统重启
async function rebootSystem() {
    if (confirm('Are you sure you want to reboot the system?')) {
        try {
            await fetch('/api/v1/system/reboot', { method: 'POST' });
        } catch (_) {
            // Device drops connection on reboot — "Failed to fetch" is expected, not an error
        }
        monitorDeviceRestart();
    }
}

// 获取当前页面的主机地址
const baseUrl = window.location.origin;

// 测试统一状态API的函数
function testUnifiedApi() {
    const resultDiv = $('#api-test-result');
    resultDiv.show();
    resultDiv.html('正在测试统一API...');
    
    const startTime = Date.now();
    
    $.ajax({
        url: baseUrl + '/api/v1/system/status',
        method: 'GET',
        timeout: 5000,
        success: function(data) {
            const duration = Date.now() - startTime;
            let result = `<strong>✅ 统一API测试成功！</strong><br>`;
            result += `⏱️ 响应时间: ${duration}ms<br><br>`;
            
            // 显示关键数据验证
            result += `<strong>数据验证:</strong><br>`;
            result += `🔧 设备ID: ${data.device?.id || 'N/A'}<br>`;
            result += `💾 内存使用: ${data.system?.memory?.usage_percent || 'N/A'}%<br>`;
            result += `📡 WiFi连接: ${data.network?.wifi?.connected ? '✅' : '❌'}<br>`;
            const fixStatus = data.gnss?.position?.fix_status;
            result += `🛰️ GNSS状态: ${typeof fixStatus === 'number' ? getFixStatusText(fixStatus) : 'N/A'}<br>`;
            result += `📊 卫星数: ${data.gnss?.quality?.satellites || 'N/A'}<br>`;
            result += `🔗 NTRIP客户端: ${data.services?.ntrip_client?.enabled ? '✅' : '❌'}<br>`;
            result += `📱 蓝牙连接: ${data.hardware?.bluetooth?.connected ? '✅' : '❌'}<br><br>`;
            
            // 显示完整JSON (折叠)
            result += `<details><summary><strong>完整JSON数据 (点击展开)</strong></summary>`;
            result += `<pre style="font-size: 10px; white-space: pre-wrap; word-wrap: break-word;">${JSON.stringify(data, null, 2)}</pre>`;
            result += `</details>`;
            
            resultDiv.html(result);
        },
        error: function(xhr, status, error) {
            const duration = Date.now() - startTime;
            let result = `<strong>❌ 统一API测试失败！</strong><br>`;
            result += `⏱️ 耗时: ${duration}ms<br>`;
            result += `🚫 错误: ${error}<br>`;
            result += `📄 状态: ${xhr.status} ${xhr.statusText}<br>`;
            if (xhr.responseText) {
                result += `📝 响应: ${xhr.responseText}<br>`;
            }
            resultDiv.html(result);
        }
    });
}

// 加载消息配置 - 优化版本，处理条件性数据传输
function loadMessageConfig(msgConfig) {
    if (msgConfig.nmea) {
        const nmeaEnabled = msgConfig.nmea.enabled || false;
        $('#nmea-enabled').prop('checked', nmeaEnabled);
        $('#nmea-messages').toggle(nmeaEnabled);
        // 控制 toggle-icon 的显示/隐藏
        $('#nmea-config .toggle-icon').toggle(nmeaEnabled);
        
        // 如果NMEA启用且有具体配置，则使用；否则使用默认值1
        if (nmeaEnabled && msgConfig.nmea.gga !== undefined) {
            // 后端传输了具体配置
            $('#nmea-gga-period').prop('checked', !!msgConfig.nmea.gga);
            $('#nmea-gsa-period').prop('checked', !!msgConfig.nmea.gsa);
            $('#nmea-rmc-period').prop('checked', !!msgConfig.nmea.rmc);
            $('#nmea-gst-period').prop('checked', !!msgConfig.nmea.gst);
            $('#nmea-gsv-period').prop('checked', !!msgConfig.nmea.gsv);
            $('#nmea-zda-period').prop('checked', !!msgConfig.nmea.zda);
            $('#nmea-txt-period').prop('checked', !!msgConfig.nmea.txt);
        } else if (nmeaEnabled) {
            // NMEA启用但后端没传具体配置，使用默认值
            $('#nmea-gga-period').prop('checked', true);
            $('#nmea-gsa-period').prop('checked', true);
            $('#nmea-rmc-period').prop('checked', true);
            $('#nmea-gst-period').prop('checked', true);
            $('#nmea-gsv-period').prop('checked', true);
            $('#nmea-zda-period').prop('checked', true);
            $('#nmea-txt-period').prop('checked', true);
        } else {
            // NMEA禁用，设为0
            $('#nmea-gga-period').prop('checked', false);
            $('#nmea-gsa-period').prop('checked', false);
            $('#nmea-rmc-period').prop('checked', false);
            $('#nmea-gst-period').prop('checked', false);
            $('#nmea-gsv-period').prop('checked', false);
            $('#nmea-zda-period').prop('checked', false);
            $('#nmea-txt-period').prop('checked', false);
        }
    }
    
    if (msgConfig.rtcm) {
        const rtcmEnabled = msgConfig.rtcm.enabled || false;
        $('#rtcm-enabled').prop('checked', rtcmEnabled);
        $('#rtcm-messages').toggle(rtcmEnabled);
        // 控制 toggle-icon 的显示/隐藏
        $('#rtcm-config .toggle-icon').toggle(rtcmEnabled);
        
        // 如果RTCM启用且有具体配置，则使用；否则保持关闭，避免误把默认模式显示成自定义全开
        if (rtcmEnabled && msgConfig.rtcm['1077'] !== undefined) {
            // 后端传输了具体配置
            $('#rtcm-1077-period').prop('checked', !!msgConfig.rtcm['1077']);
            $('#rtcm-1087-period').prop('checked', !!msgConfig.rtcm['1087']);
            $('#rtcm-1097-period').prop('checked', !!msgConfig.rtcm['1097']);
            $('#rtcm-1117-period').prop('checked', !!msgConfig.rtcm['1117']);
            $('#rtcm-1127-period').prop('checked', !!msgConfig.rtcm['1127']);
            $('#rtcm-1005-period').prop('checked', !!msgConfig.rtcm['1005']);
            $('#rtcm-1019-period').prop('checked', !!msgConfig.rtcm['1019']);
            $('#rtcm-1020-period').prop('checked', !!msgConfig.rtcm['1020']);
            $('#rtcm-1042-period').prop('checked', !!msgConfig.rtcm['1042']);
            $('#rtcm-1044-period').prop('checked', !!msgConfig.rtcm['1044']);
            $('#rtcm-1046-period').prop('checked', !!msgConfig.rtcm['1046']);
        } else if (rtcmEnabled) {
            // RTCM启用但后端没传具体配置，保守设为0，避免错误显示/提交 ephemeris
            $('#rtcm-1077-period').prop('checked', false);
            $('#rtcm-1087-period').prop('checked', false);
            $('#rtcm-1097-period').prop('checked', false);
            $('#rtcm-1117-period').prop('checked', false);
            $('#rtcm-1127-period').prop('checked', false);
            $('#rtcm-1005-period').prop('checked', false);
            $('#rtcm-1019-period').prop('checked', false);
            $('#rtcm-1020-period').prop('checked', false);
            $('#rtcm-1042-period').prop('checked', false);
            $('#rtcm-1044-period').prop('checked', false);
            $('#rtcm-1046-period').prop('checked', false);
        } else {
            // RTCM禁用，设为0
            $('#rtcm-1077-period').prop('checked', false);
            $('#rtcm-1087-period').prop('checked', false);
            $('#rtcm-1097-period').prop('checked', false);
            $('#rtcm-1117-period').prop('checked', false);
            $('#rtcm-1127-period').prop('checked', false);
            $('#rtcm-1005-period').prop('checked', false);
            $('#rtcm-1019-period').prop('checked', false);
            $('#rtcm-1020-period').prop('checked', false);
            $('#rtcm-1042-period').prop('checked', false);
            $('#rtcm-1044-period').prop('checked', false);
            $('#rtcm-1046-period').prop('checked', false);
        }
    }

    if (typeof refreshMessageGroupState === 'function') {
        refreshMessageGroupState('nmea');
        refreshMessageGroupState('rtcm');
    }
}

// WebSocket functionality for real-time monitoring
var websocket = null;
var reconnectTimer = null;
var reconnectDelayMs = 3000;
var reconnectDelayMaxMs = 30000;
var wsConnectInProgress = false;
var wsLastMessageAt = 0;
var wsWatchdogTimer = null;
var wsPausedForHiddenPage = false;

function clearReconnectTimer() {
    if (reconnectTimer) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
    }
}

function stopWebSocketWatchdog() {
    if (wsWatchdogTimer) {
        clearInterval(wsWatchdogTimer);
        wsWatchdogTimer = null;
    }
}

function shouldKeepWebSocketActive() {
    return !document.hidden;
}

function closeWebSocketForIdlePage() {
    wsPausedForHiddenPage = true;
    clearReconnectTimer();
    stopWebSocketWatchdog();
    wsConnectInProgress = false;
    try {
        if (websocket && (websocket.readyState === WebSocket.OPEN || websocket.readyState === WebSocket.CONNECTING)) {
            websocket.close();
        }
    } catch (e) {
        console.error('Failed to close WebSocket for hidden page:', e);
    }
}

function scheduleReconnect() {
    if (!shouldKeepWebSocketActive()) {
        return;
    }
    if (reconnectTimer) {
        return;
    }
    reconnectTimer = setTimeout(function() {
        reconnectTimer = null;
        connectWebSocket();
    }, reconnectDelayMs);
    reconnectDelayMs = Math.min(reconnectDelayMs * 2, reconnectDelayMaxMs);
}

function startWebSocketWatchdog() {
    stopWebSocketWatchdog();
    wsWatchdogTimer = setInterval(function() {
        if (!websocket || websocket.readyState !== WebSocket.OPEN) {
            return;
        }
        if (!shouldKeepWebSocketActive()) {
            closeWebSocketForIdlePage();
            return;
        }
        // If no data arrives for too long, close socket and reconnect.
        if (wsLastMessageAt > 0 && (Date.now() - wsLastMessageAt) > 20000) {
            console.warn('WebSocket stalled, reconnecting...');
            try {
                websocket.close();
            } catch (e) {
                console.error('Failed to close stalled WebSocket:', e);
            }
        }
    }, 5000);
}

// Format bytes to human readable format. Uses extra decimal precision at
// larger units so slow-trickling counters (e.g. low-rate NTRIP/serial
// streams) still visibly tick up instead of appearing stuck for minutes.
function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    var k = 1024;
    var sizes = ['B', 'KB', 'MB', 'GB'];
    var i = Math.floor(Math.log(bytes) / Math.log(k));
    var precision = [0, 1, 3, 3][i] ?? 1;
    return parseFloat((bytes / Math.pow(k, i)).toFixed(precision)) + ' ' + sizes[i];
}

function mergeWebSocketStatus(target, patch) {
    if (!patch || typeof patch !== 'object' || Array.isArray(patch)) {
        return patch;
    }
    var result = (target && typeof target === 'object' && !Array.isArray(target)) ? target : {};
    Object.keys(patch).forEach(function(key) {
        // Status frames are a network trust boundary. Never let a crafted key
        // redirect the recursive merge into Object.prototype.
        if (key === '__proto__' || key === 'prototype' || key === 'constructor') {
            return;
        }
        var value = patch[key];
        if (value && typeof value === 'object' && !Array.isArray(value)) {
            var current = Object.prototype.hasOwnProperty.call(result, key) ? result[key] : undefined;
            result[key] = mergeWebSocketStatus(current, value);
        } else {
            result[key] = value;
        }
    });
    return result;
}

// Update WebSocket status indicators
function updateWebSocketStatus(connected, status) {
    var color = connected ? '#2ecc71' : (status === 'error' ? '#f39c12' : '#e74c3c');
    
    // Update status indicators on all pages
    var indicators = ['#ws-status-home', '#ws-status-base', '#ws-status-system'];
    
    indicators.forEach(function(selector) {
        var $indicator = $(selector);
        if ($indicator.length) {
            $indicator.css('background-color', color);
            var tooltip = connected ? 'WebSocket connected' : 'WebSocket disconnected';
            $indicator.attr('title', tooltip);
            $indicator.attr('aria-label', tooltip);
            
            // Add/remove animation classes
            if (connected) {
                $indicator.removeClass('disconnected').addClass('connected');
            } else {
                $indicator.removeClass('connected').addClass('disconnected');
            }
        }
    });
}

// Update GNSS WebSocket data (consistent with existing GNSS status update logic)
function updateGnssWebSocketData(data) {
    if (data.gnss) {
        var gnss = data.gnss;
        const BASE_MODE = 1;
        const ROVER_MODE = 0;
        const PPK_MODE = 5;
        const isBaseMode = gnss.mode === BASE_MODE;
        const isRoverMode = gnss.mode === ROVER_MODE || gnss.mode === PPK_MODE;
        
        // Toggle GNSS status sections based on mode
        // Rover mode: show gnss-status-websocket-section, hide gnss-status-base-section
        // Non-Rover mode: hide gnss-status-websocket-section, show gnss-status-base-section
        if (isRoverMode) {
            $('#gnss-status-websocket-section').show();
            $('#gnss-status-base-section').hide();
        } else {
            $('#gnss-status-websocket-section').hide();
            $('#gnss-status-base-section').show();
            // Update current mode display
            const modeName = getGnssModeLabel(gnss.mode);
            $('#gnss-current-mode').text(modeName);
        }
        
        const setQualityPlaceholders = () => {
            $('#gnss-sats-val-ws').text('-');
            $('#gnss-hdop-val-ws').text('-');
            $('#gnss-pdop-val-ws').text('-');
            $('#gnss-age-val-ws').text('-');
            $('#gnss-lat-acc-val-ws').text('-');
            $('#gnss-lon-acc-val-ws').text('-');
            $('#gnss-alt-acc-val-ws').text('-');
        };
        const hasGstSentence = !!(gnss.packet_counts && typeof gnss.packet_counts.gst === 'number' && gnss.packet_counts.gst > 0);
        const formatGstAcc = (value) => {
            // Require valid fix and GST sentence; backend marks no-fix as -1
            if (!hasGstSentence || typeof value !== 'number' || !Number.isFinite(value)) return '-';
            if (!(fixCode > 0)) return '-';
            return (value >= 0 && value <= 10) ? `${value.toFixed(3)}` : '-';
        };
        
        // Update position data
        if (gnss.position) {
            var fixCode = typeof gnss.position.fix_status === 'number' ? gnss.position.fix_status : 0;
            var fixText = getFixStatusText(fixCode);
            if (isBaseMode) {
                fixText = '-';
                fixCode = 0;
            }
            $('#gnss-status-val-ws').text(fixText)
                .css('color', getFixStatusColor(fixCode));
            $('#gnss-lat-val-ws').text(gnss.position.lat !== undefined && gnss.position.lat !== 0 ? 
                gnss.position.lat.toFixed(8) : '-');
            $('#gnss-lon-val-ws').text(gnss.position.lon !== undefined && gnss.position.lon !== 0 ? 
                gnss.position.lon.toFixed(8) : '-');
            $('#gnss-height-val-ws').text(gnss.position.height !== undefined && gnss.position.height !== 0 ? 
                gnss.position.height.toFixed(3) : '-');
        }
        
        // Update quality data
        if (gnss.quality) {
            if (isBaseMode) {
                setQualityPlaceholders();
            } else {
                $('#gnss-sats-val-ws').text(gnss.quality.satellites || '-');
                // HDOP/PDOP: hide when no fix (fixCode==0) or sentinel value (>=20)
                const showDop = fixCode > 0;
                const hdop = gnss.quality.hdop;
                const pdop = gnss.quality.pdop;
                $('#gnss-hdop-val-ws').text(showDop && hdop > 0 && hdop < 20 ? hdop.toFixed(2) : '-');
                $('#gnss-pdop-val-ws').text(showDop && pdop > 0 && pdop < 20 ? pdop.toFixed(2) : '-');
                $('#gnss-age-val-ws').text(gnss.quality.age > 0 ? gnss.quality.age.toFixed(1) : '-');
                $('#gnss-lat-acc-val-ws').text(formatGstAcc(gnss.quality.lat_accuracy));
                $('#gnss-lon-acc-val-ws').text(formatGstAcc(gnss.quality.lon_accuracy));
                $('#gnss-alt-acc-val-ws').text(formatGstAcc(gnss.quality.alt_accuracy));
            }
        } else if (isBaseMode) {
            setQualityPlaceholders();
        }
        
        // Update time data
        if (gnss.time) {
            $('#gnss-time-val-ws').text(isBaseMode ? '-' : formatGnssUtcTime(gnss.time.utc));
        } else if (isBaseMode) {
            $('#gnss-time-val-ws').text('-');
        }

    }

    if (window.updateFixedPositionVisibility) {
        window.updateFixedPositionVisibility();
    }
}

function connectWebSocket() {
    if (!shouldKeepWebSocketActive()) {
        wsPausedForHiddenPage = true;
        return;
    }
    if (wsConnectInProgress) {
        return;
    }
    if (websocket && (websocket.readyState === WebSocket.OPEN || websocket.readyState === WebSocket.CONNECTING)) {
        return;
    }
    wsPausedForHiddenPage = false;
    wsConnectInProgress = true;

    // Build WebSocket URL that respects current page protocol (http -> ws, https -> wss)
    var isSecure = window.location.protocol === 'https:';
    var wsProtocol = isSecure ? 'wss://' : 'ws://';
    var hostname = window.location.hostname || window.location.host;
    if (hostname && hostname.indexOf(':') !== -1 && hostname[0] !== '[') {
        hostname = hostname.split(':')[0];
    }
    var wsUrl = wsProtocol + hostname + ':81/';
    
    try {
        websocket = new WebSocket(wsUrl);
        // A socket closed for a hidden page can report back after its
        // replacement exists; it must not drop or duplicate the live one.
        const socket = websocket;
        
        websocket.onopen = function(event) {
            if (socket !== websocket) return;
            console.log('WebSocket connected');
            websocket.send(JSON.stringify({type: 'subscribe', schema: 2, profile: 'status'}));
            wsConnectInProgress = false;
            wsLastMessageAt = Date.now();
            reconnectDelayMs = 3000;
            updateWebSocketStatus(true);
            clearReconnectTimer();
            startWebSocketWatchdog();
            
            // Only the legacy single-page Home needs this compatibility path.
            if (!document.body.dataset.page) {
                loadConfigForOverallStatus();
            }
        };
        
        websocket.onmessage = function(event) {
            try {
                wsLastMessageAt = Date.now();
                var incoming = JSON.parse(event.data);
                if (incoming.type === 'gnss_fw_progress') {
                    return;
                }
                if (incoming.type === 'sat_view') {
                    if (typeof window.renderSatSnr === 'function') {
                        window.renderSatSnr(incoming);
                    }
                    return;
                }
                const isStatsLevelFrame = incoming.type !== 'status_realtime';
                var data = incoming.type === 'status_realtime'
                    ? mergeWebSocketStatus(window.lastWebSocketData || {}, incoming)
                    : incoming;

                // Partial v2 frames are merged so the existing page update
                // functions continue to consume one complete status object.
                window.lastWebSocketData = data;
                
                // Update real-time monitor (System page)
                if (data.device && data.device.uptime !== undefined) {
                    $('#realtime-uptime').text(formatUptime(data.device.uptime));
                }
                
                if (isStatsLevelFrame && data.extended && data.extended.memory) {
                    var memory = data.extended.memory;
                    var used = memory.total - memory.free;
                    var usedKB = (used / 1024).toFixed(1);
                    var totalKB = (memory.total / 1024).toFixed(1);
                    var percentage = memory.usage_percent || ((used / memory.total) * 100).toFixed(1);
                    
                    $('#realtime-heap-usage').text(usedKB + '/' + totalKB + ' KB (' + percentage + '%)');
                    $('#heap-progress-bar').css('width', percentage + '%');
                }
                
                // Update GNSS WebSocket data (Home page)
                updateGnssWebSocketData(data);
                
                // Update system info and overall status via WebSocket
                updateSystemInfo(data, isStatsLevelFrame || Boolean(incoming.services));
            } catch (e) {
                console.error('Error parsing WebSocket message:', e);
            }
        };
        
        websocket.onclose = function(event) {
            if (socket !== websocket) return;
            console.log('WebSocket disconnected');
            wsConnectInProgress = false;
            websocket = null;
            updateWebSocketStatus(false);
            if (!wsPausedForHiddenPage) {
                scheduleReconnect();
            }
        };
        
        websocket.onerror = function(error) {
            if (socket !== websocket) return;
            console.error('WebSocket error:', error);
            wsConnectInProgress = false;
            updateWebSocketStatus(false, 'error');
            try {
                if (websocket && websocket.readyState === WebSocket.OPEN) {
                    websocket.close();
                }
            } catch (e) {
                console.error('Failed to close errored WebSocket:', e);
            }
            if (!wsPausedForHiddenPage) {
                scheduleReconnect();
            }
        };
        
    } catch (e) {
        console.error('Failed to create WebSocket:', e);
        wsConnectInProgress = false;
        updateWebSocketStatus(false, 'failed');
        if (!wsPausedForHiddenPage) {
            scheduleReconnect();
        }
    }
}

// Load configuration data for overall status display
async function loadConfigForOverallStatus() {
    // Reuse config cached by loadConfig() if available and fresh (within 30s)
    // This avoids a redundant HTTP request concurrent with the initial page load
    if (window.cachedConfig && window.cachedConfigTime && (Date.now() - window.cachedConfigTime < 30000)) {
        applyConfigDefaultsToOverallStatus(window.cachedConfig);
        return;
    }
    try {
        const response = await fetch('/api/v1/config');
        if (response.ok) {
            const apiResponse = await response.json();
            const config = apiResponse.data;
            window.cachedConfig = config;
            window.cachedConfigTime = Date.now();
            applyConfigDefaultsToOverallStatus(config);
        }
    } catch (error) {
        console.error('Failed to load initial config for overall status:', error);
    }
}

function applyConfigDefaultsToOverallStatus(config) {
    if (!config || typeof config !== 'object') {
        return;
    }

    if (config.rtcm_source !== undefined) {
        updateRtcmSourceStatus(config.rtcm_source);
    }

    const externalPortData = (config.hardware && config.hardware.external_port) ||
                             config.external_port ||
                             (config.external_baud ? {
                                 baud: config.external_baud,
                                 swap_rx_tx: config.swap_external_port_rx_tx
                             } : null);

    if (externalPortData && externalPortData.baud) {
        const swapText = externalPortData.swap_rx_tx ? ' (RX/TX swapped)' : '';
        $('#external-port-status-text').text(`${externalPortData.baud} bps${swapText}`);
    }

    // v3.5d: disable baud selector and swap checkbox
    if (config.hardware && config.hardware.is_nano_v35d) {
        $('#external-baud').val('115200').prop('disabled', true);
        $('#swap-external-port-rx-tx').prop('checked', false).prop('disabled', true);
    }
}

// Initialize WebSocket when page loads
$(document).ready(function() {
    if (document.body.classList.contains('update-page')) {
        return;
    }
    const currentPage = document.body.dataset.page || '';
    // Initialize WebSocket if we have real-time monitoring elements or system info sections
    if (currentPage === 'gnss' || currentPage === 'system' ||
        (!currentPage && ($('#page-system').length > 0 ||
        $('#gnss-status-websocket-section').length > 0 || 
        $('#system-info').length > 0 || 
        $('#overall-status-section').length > 0))) {
        connectWebSocket();
    }
    
    document.addEventListener('visibilitychange', function() {
        if (shouldKeepWebSocketActive()) {
            wsPausedForHiddenPage = false;
            connectWebSocket();
            return;
        }
        closeWebSocketForIdlePage();
    });

    window.addEventListener('pagehide', function() {
        closeWebSocketForIdlePage();
    });
});
;

(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.hU(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.c(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.dV(b)
return new t(c,this)}:function(){if(t===null)t=A.dV(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.dV(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
dZ(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ds(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.dX==null){A.hK()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.j(A.en("Return interceptor for "+A.p(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.dc
if(p==null)p=$.dc=A.dr(o)
q=r[p]}if(q!=null)return q
q=A.hP(a)
if(q!=null)return q
if(typeof a=="function")return B.C
t=Object.getPrototypeOf(a)
if(t==null)return B.r
if(t===Object.prototype)return B.r
if(typeof r=="function"){p=$.dc
if(p==null)p=$.dc=A.dr(o)
Object.defineProperty(r,p,{value:B.i,enumerable:false,writable:true,configurable:true})
return B.i}return B.i},
ed(a,b){if(a<0||a>4294967295)throw A.j(A.d6(a,0,4294967295,"length",null))
return J.fx(new Array(a),b)},
ee(a,b){if(a<0)throw A.j(A.ax("Length must be a non-negative integer: "+a))
return A.c(new Array(a),b.i("l<0>"))},
fx(a,b){var t=A.c(a,b.i("l<0>"))
t.$flags=1
return t},
a3(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aC.prototype
return J.b6.prototype}if(typeof a=="string")return J.aE.prototype
if(a==null)return J.b5.prototype
if(typeof a=="boolean")return J.c5.prototype
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.L.prototype
if(typeof a=="symbol")return J.aG.prototype
if(typeof a=="bigint")return J.aF.prototype
return a}if(a instanceof A.o)return a
return J.ds(a)},
U(a){if(typeof a=="string")return J.aE.prototype
if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.L.prototype
if(typeof a=="symbol")return J.aG.prototype
if(typeof a=="bigint")return J.aF.prototype
return a}if(a instanceof A.o)return a
return J.ds(a)},
N(a){if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.L.prototype
if(typeof a=="symbol")return J.aG.prototype
if(typeof a=="bigint")return J.aF.prototype
return a}if(a instanceof A.o)return a
return J.ds(a)},
eP(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aC.prototype
return J.b6.prototype}if(a==null)return a
if(!(a instanceof A.o))return J.ap.prototype
return a},
hG(a){if(typeof a=="number")return J.aD.prototype
if(a==null)return a
if(!(a instanceof A.o))return J.ap.prototype
return a},
dW(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.L.prototype
if(typeof a=="symbol")return J.aG.prototype
if(typeof a=="bigint")return J.aF.prototype
return a}if(a instanceof A.o)return a
return J.ds(a)},
bR(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.a3(a).O(a,b)},
f8(a,b){if(typeof b==="number")if(Array.isArray(a)||A.hN(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.N(a).h(a,b)},
f9(a,b,c){return J.N(a).p(a,b,c)},
fa(a,b,c){return J.dW(a).aA(a,b,c)},
fb(a,b,c){return J.dW(a).aB(a,b,c)},
fc(a,b,c){return J.dW(a).aC(a,b,c)},
aY(a,b){return J.N(a).a_(a,b)},
dD(a,b){return J.N(a).A(a,b)},
a4(a){return J.a3(a).gt(a)},
O(a){return J.N(a).gq(a)},
P(a){return J.U(a).gk(a)},
fd(a){return J.a3(a).gB(a)},
fe(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.eP(a).ga0(a)},
ff(a,b){return J.a3(a).aH(a,b)},
fg(a,b,c,d,e){return J.N(a).G(a,b,c,d,e)},
dE(a,b){return J.N(a).L(a,b)},
fh(a){return J.hG(a).C(a)},
aZ(a){return J.a3(a).j(a)},
c3:function c3(){},
c5:function c5(){},
b5:function b5(){},
b7:function b7(){},
a7:function a7(){},
ca:function ca(){},
ap:function ap(){},
L:function L(){},
aF:function aF(){},
aG:function aG(){},
l:function l(a){this.$ti=a},
c4:function c4(){},
cX:function cX(a){this.$ti=a},
ah:function ah(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aD:function aD(){},
aC:function aC(){},
b6:function b6(){},
aE:function aE(){}},A={dJ:function dJ(){},
fO(a){var t,s=a.a
if(!B.d.aM(s,"_"))return s
t=B.d.S(s,"@")
if(t===-1)return s
return B.d.ai(s,0,t)},
cq(a,b,c){if(u.X.b(a))return new A.bz(a,b.i("@<0>").D(c).i("bz<1,2>"))
return new A.ai(a,b.i("@<0>").D(c).i("ai<1,2>"))},
fy(a){return new A.b8("Field '"+a+"' has not been initialized.")},
ad(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
dN(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
dY(a){var t,s
for(t=$.H.length,s=0;s<t;++s)if(a===$.H[s])return!0
return!1},
d8(a,b,c,d){A.ab(b,"start")
return new A.bu(a,b,c,d.i("bu<0>"))},
fB(a,b,c,d){if(u.X.b(a))return new A.b2(a,b,c.i("@<0>").D(d).i("b2<1,2>"))
return new A.ao(a,b,c.i("@<0>").D(d).i("ao<1,2>"))},
fM(a,b,c){var t="count"
if(u.X.b(a)){A.cp(b,t,u.S)
A.ab(b,t)
return new A.az(a,b,c.i("az<0>"))}A.cp(b,t,u.S)
A.ab(b,t)
return new A.a0(a,b,c.i("a0<0>"))},
fv(){return new A.aK("No element")},
eb(){return new A.aK("Too few elements")},
ae:function ae(){},
b_:function b_(a,b){this.a=a
this.$ti=b},
ai:function ai(a,b){this.a=a
this.$ti=b},
bz:function bz(a,b){this.a=a
this.$ti=b},
by:function by(){},
W:function W(a,b){this.a=a
this.$ti=b},
b8:function b8(a){this.a=a},
d7:function d7(){},
k:function k(){},
y:function y(){},
bu:function bu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
a_:function a_(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ao:function ao(a,b,c){this.a=a
this.b=b
this.$ti=c},
b2:function b2(a,b,c){this.a=a
this.b=b
this.$ti=c},
bc:function bc(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
bd:function bd(a,b,c){this.a=a
this.b=b
this.$ti=c},
a0:function a0(a,b,c){this.a=a
this.b=b
this.$ti=c},
az:function az(a,b,c){this.a=a
this.b=b
this.$ti=c},
br:function br(a,b,c){this.a=a
this.b=b
this.$ti=c},
J:function J(){},
bp:function bp(a,b){this.a=a
this.$ti=b},
ac:function ac(a){this.a=a},
bN:function bN(){},
eV(a){var t=A.eU(a)
if(t!=null)return t
return"minified:"+a},
hN(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.D.b(a)},
p(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.aZ(a)
return t},
cb(a){var t,s=$.ei
if(s==null)s=$.ei=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
cc(a){var t,s,r,q
if(a instanceof A.o)return A.G(A.V(a),null)
t=J.a3(a)
if(t===B.B||t===B.D||u.cr.b(a)){s=B.j(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.G(A.V(a),null)},
ej(a){var t,s,r
if(a==null||typeof a=="number"||A.dT(a))return J.aZ(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.a6)return a.j(0)
if(a instanceof A.ar)return a.au(!0)
t=$.f7()
for(s=0;s<1;++s){r=t[s].bq(a)
if(r!=null)return r}return"Instance of '"+A.cc(a)+"'"},
aa(a,b,c){var t,s,r={}
r.a=0
t=[]
s=[]
r.a=b.length
B.a.E(t,b)
r.b=""
if(c!=null&&c.a!==0)c.J(0,new A.d5(r,s,t))
return J.ff(a,new A.c6(B.a3,0,t,s,0))},
fK(a,b,c){var t,s,r
if(Array.isArray(b))t=c==null||c.a===0
else t=!1
if(t){s=b.length
if(s===0){if(!!a.$0)return a.$0()}else if(s===1){if(!!a.$1)return a.$1(b[0])}else if(s===2){if(!!a.$2)return a.$2(b[0],b[1])}else if(s===3){if(!!a.$3)return a.$3(b[0],b[1],b[2])}else if(s===4){if(!!a.$4)return a.$4(b[0],b[1],b[2],b[3])}else if(s===5)if(!!a.$5)return a.$5(b[0],b[1],b[2],b[3],b[4])
r=a[""+"$"+s]
if(r!=null)return r.apply(a,b)}return A.fJ(a,b,c)},
fJ(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(Array.isArray(b))t=b
else t=A.bb(b,u.z)
s=t.length
r=a.$R
if(s<r)return A.aa(a,t,c)
q=a.$D
p=q==null
o=!p?q():null
n=J.a3(a)
m=n.$C
if(typeof m=="string")m=n[m]
if(p){if(c!=null&&c.a!==0)return A.aa(a,t,c)
if(s===r)return m.apply(a,t)
return A.aa(a,t,c)}if(Array.isArray(o)){if(c!=null&&c.a!==0)return A.aa(a,t,c)
l=r+o.length
if(s>l)return A.aa(a,t,null)
if(s<l){k=o.slice(s-r)
if(t===b)t=A.bb(t,u.z)
B.a.E(t,k)}return m.apply(a,t)}else{if(s>r)return A.aa(a,t,c)
if(t===b)t=A.bb(t,u.z)
j=Object.keys(o)
if(c==null)for(p=j.length,i=0;i<j.length;j.length===p||(0,A.C)(j),++i){h=o[A.x(j[i])]
if(B.l===h)return A.aa(a,t,c)
B.a.m(t,h)}else{for(p=j.length,g=0,i=0;i<j.length;j.length===p||(0,A.C)(j),++i){f=A.x(j[i])
if(c.v(f)){++g
B.a.m(t,c.h(0,f))}else{h=o[f]
if(B.l===h)return A.aa(a,t,c)
B.a.m(t,h)}}if(g!==c.a)return A.aa(a,t,c)}return m.apply(a,t)}},
co(a){throw A.j(A.eN(a))},
a(a,b){if(a==null)J.P(a)
throw A.j(A.dp(a,b))},
dp(a,b){var t,s="index"
if(!A.eI(b))return new A.a5(!0,b,s,null)
t=J.P(a)
if(b<0||b>=t)return A.dI(b,t,a,s)
return new A.bo(null,null,!0,b,s,"Value not in range")},
eN(a){return new A.a5(!0,a,null,null)},
dn(a){return a},
j(a){return A.z(a,new Error())},
z(a,b){var t
if(a==null)a=new A.bv()
b.dartException=a
t=A.hV
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
hV(){return J.aZ(this.dartException)},
aW(a,b){throw A.z(a,b==null?new Error():b)},
d(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.aW(A.hc(a,b,c),t)},
hc(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.bx("'"+t+"': Cannot "+p+" "+m+l+o)},
C(a){throw A.j(A.aj(a))},
a1(a){var t,s,r,q,p,o
a=A.hT(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.c([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.d9(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
da(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
em(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
dK(a,b){var t=b==null,s=t?null:b.method
return new A.c7(a,s,t?null:b.receiver)},
hW(a){if(a==null)return new A.d4(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.av(a,a.dartException)
return A.hC(a)},
av(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
hC(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.c.b6(s,16)&8191)===10)switch(r){case 438:return A.av(a,A.dK(A.p(t)+" (Error "+r+")",null))
case 445:case 5007:A.p(t)
return A.av(a,new A.bn())}}if(a instanceof TypeError){q=$.eY()
p=$.eZ()
o=$.f_()
n=$.f0()
m=$.f3()
l=$.f4()
k=$.f2()
$.f1()
j=$.f6()
i=$.f5()
h=q.I(t)
if(h!=null)return A.av(a,A.dK(A.x(t),h))
else{h=p.I(t)
if(h!=null){h.method="call"
return A.av(a,A.dK(A.x(t),h))}else if(o.I(t)!=null||n.I(t)!=null||m.I(t)!=null||l.I(t)!=null||k.I(t)!=null||n.I(t)!=null||j.I(t)!=null||i.I(t)!=null){A.x(t)
return A.av(a,new A.bn())}}return A.av(a,new A.ch(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.bs()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.av(a,new A.a5(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.bs()
return a},
eR(a){if(a==null)return J.a4(a)
if(typeof a=="object")return A.cb(a)
return J.a4(a)},
hF(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.p(0,a[t],a[s])}return b},
fo(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.ce().constructor.prototype):Object.create(new A.ay(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.e5(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.fk(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.e5(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
fk(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.j("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.fi)}throw A.j("Error in functionType of tearoff")},
fl(a,b,c,d){var t=A.e3
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
e5(a,b,c,d){if(c)return A.fn(a,b,d)
return A.fl(b.length,d,a,b)},
fm(a,b,c,d){var t=A.e3,s=A.fj
switch(b?-1:a){case 0:throw A.j(new A.cd("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
fn(a,b,c){var t,s
if($.e1==null)$.e1=A.e0("interceptor")
if($.e2==null)$.e2=A.e0("receiver")
t=b.length
s=A.fm(t,c,a,b)
return s},
dV(a){return A.fo(a)},
fi(a,b){return A.bL(v.typeUniverse,A.V(a.a),b)},
e3(a){return a.a},
fj(a){return a.b},
e0(a){var t,s,r,q=new A.ay("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.j(A.ax("Field name "+a+" not found."))},
dr(a){return v.getIsolateTag(a)},
ig(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
hP(a){var t,s,r,q,p,o=A.x($.eQ.$1(a)),n=$.dq[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.dw[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.eE($.eM.$2(a,o))
if(r!=null){n=$.dq[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.dw[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.dA(t)
$.dq[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.dw[o]=t
return t}if(q==="-"){p=A.dA(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.eS(a,t)
if(q==="*")throw A.j(A.en(o))
if(v.leafTags[o]===true){p=A.dA(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.eS(a,t)},
eS(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.dZ(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
dA(a){return J.dZ(a,!1,null,!!a.$iX)},
hR(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.dA(t)
else return J.dZ(t,c,null,null)},
hK(){if(!0===$.dX)return
$.dX=!0
A.hL()},
hL(){var t,s,r,q,p,o,n,m
$.dq=Object.create(null)
$.dw=Object.create(null)
A.hJ()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.eT.$1(p)
if(o!=null){n=A.hR(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
hJ(){var t,s,r,q,p,o,n=B.t()
n=A.aU(B.u,A.aU(B.v,A.aU(B.k,A.aU(B.k,A.aU(B.w,A.aU(B.x,A.aU(B.y(B.j),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.eQ=new A.dt(q)
$.eM=new A.du(p)
$.eT=new A.dv(o)},
aU(a,b){return a(b)||b},
hD(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
hT(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
aP:function aP(a,b){this.a=a
this.b=b},
b1:function b1(a,b){this.a=a
this.$ti=b},
b0:function b0(){},
ak:function ak(a,b,c){this.a=a
this.b=b
this.$ti=c},
bA:function bA(a,b){this.a=a
this.$ti=b},
bB:function bB(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c6:function c6(a,b,c,d,e){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e},
d5:function d5(a,b,c){this.a=a
this.b=b
this.c=c},
bq:function bq(){},
d9:function d9(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bn:function bn(){},
c7:function c7(a,b,c){this.a=a
this.b=b
this.c=c},
ch:function ch(a){this.a=a},
d4:function d4(a){this.a=a},
a6:function a6(){},
bU:function bU(){},
bV:function bV(){},
cf:function cf(){},
ce:function ce(){},
ay:function ay(a,b){this.a=a
this.b=b},
cd:function cd(a){this.a=a},
de:function de(){},
Y:function Y(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
d_:function d_(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
an:function an(a,b){this.a=a
this.$ti=b},
ba:function ba(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
am:function am(a,b){this.a=a
this.$ti=b},
b9:function b9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dt:function dt(a){this.a=a},
du:function du(a){this.a=a},
dv:function dv(a){this.a=a},
ar:function ar(){},
aO:function aO(){},
aS(a,b,c){},
T(a){var t,s,r
if(u.e.b(a))return a
t=J.U(a)
s=A.dL(t.gk(a),null,!1,u.z)
for(r=0;r<t.gk(a);++r)B.a.p(s,r,t.h(a,r))
return s},
fC(a,b,c){var t
A.aS(a,b,c)
t=new DataView(a,b)
return t},
fD(a,b,c){A.aS(a,b,c)
if(c==null)c=B.c.F(a.byteLength-b,4)
return new Float32Array(a,b,c)},
fE(a){return new Float64Array(a)},
fF(a,b,c){A.aS(a,b,c)
if(c==null)c=B.c.F(a.byteLength-b,4)
return new Int32Array(a,b,c)},
fG(a,b,c){A.aS(a,b,c)
if(c==null)c=B.c.F(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
fH(a){return new Uint8Array(A.T(a))},
bP(a,b,c){if(a>>>0!==a||a>=c)throw A.j(A.dp(b,a))},
a9:function a9(){},
a8:function a8(){},
bj:function bj(){},
dh:function dh(a){this.a=a},
c8:function c8(){},
aI:function aI(){},
bh:function bh(){},
bi:function bi(){},
be:function be(){},
bf:function bf(){},
bg:function bg(){},
bk:function bk(){},
bl:function bl(){},
bC:function bC(){},
bD:function bD(){},
bE:function bE(){},
bF:function bF(){},
dM(a,b){var t=b.c
return t==null?b.c=A.bJ(a,"e9",[b.x]):t},
ek(a){var t=a.w
if(t===6||t===7)return A.ek(a.x)
return t===11||t===12},
fL(a){return a.as},
ag(a){return A.dg(v.typeUniverse,a,!1)},
as(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.as(a0,t,a2,a3)
if(s===t)return a1
return A.ew(a0,s,!0)
case 7:t=a1.x
s=A.as(a0,t,a2,a3)
if(s===t)return a1
return A.ev(a0,s,!0)
case 8:r=a1.y
q=A.aT(a0,r,a2,a3)
if(q===r)return a1
return A.bJ(a0,a1.x,q)
case 9:p=a1.x
o=A.as(a0,p,a2,a3)
n=a1.y
m=A.aT(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.dP(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.aT(a0,k,a2,a3)
if(j===k)return a1
return A.ex(a0,l,j)
case 11:i=a1.x
h=A.as(a0,i,a2,a3)
g=a1.y
f=A.hz(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.eu(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.aT(a0,e,a2,a3)
p=a1.x
o=A.as(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.dQ(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.j(A.bT("Attempted to substitute unexpected RTI kind "+a))}},
aT(a,b,c,d){var t,s,r,q,p=b.length,o=A.di(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.as(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
hA(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.di(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.as(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
hz(a,b,c,d){var t,s=b.a,r=A.aT(a,s,c,d),q=b.b,p=A.aT(a,q,c,d),o=b.c,n=A.hA(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.cl()
t.a=r
t.b=p
t.c=n
return t},
c(a,b){a[v.arrayRti]=b
return a},
eO(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.hI(t)
return a.$S()}return null},
hM(a,b){var t
if(A.ek(b))if(a instanceof A.a6){t=A.eO(a)
if(t!=null)return t}return A.V(a)},
V(a){if(a instanceof A.o)return A.m(a)
if(Array.isArray(a))return A.S(a)
return A.dS(J.a3(a))},
S(a){var t=a[v.arrayRti],s=u.r
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
m(a){var t=a.$ti
return t!=null?t:A.dS(a)},
dS(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.hj(a,t)},
hj(a,b){var t=a instanceof A.a6?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.h3(v.typeUniverse,t.name)
b.$ccache=s
return s},
hI(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.dg(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
hH(a){return A.at(A.m(a))},
dU(a){var t
if(a instanceof A.ar)return A.hE(a.$r,a.al())
t=a instanceof A.a6?A.eO(a):null
if(t!=null)return t
if(u.R.b(a))return J.fd(a).a
if(Array.isArray(a))return A.S(a)
return A.V(a)},
at(a){var t=a.r
return t==null?a.r=new A.df(a):t},
hE(a,b){var t,s,r=b,q=r.length
if(q===0)return u.F
if(0>=q)return A.a(r,0)
t=A.bL(v.typeUniverse,A.dU(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.a(r,s)
t=A.ez(v.typeUniverse,t,A.dU(r[s]))}return A.bL(v.typeUniverse,t,a)},
aw(a){return A.at(A.dg(v.typeUniverse,a,!1))},
hi(a){var t=this
t.b=A.hy(t)
return t.b(a)},
hy(a){var t,s,r,q,p
if(a===u.K)return A.hp
if(A.au(a))return A.ht
t=a.w
if(t===6)return A.hg
if(t===1)return A.eK
if(t===7)return A.hk
s=A.hx(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.au)){a.f="$i"+r
if(r==="h")return A.hn
if(a===u.m)return A.hm
return A.hs}}else if(t===10){q=A.hD(a.x,a.y)
p=q==null?A.eK:q
return p==null?A.eD(p):p}return A.he},
hx(a){if(a.w===8){if(a===u.S)return A.eI
if(a===u.i||a===u.q)return A.ho
if(a===u.N)return A.hr
if(a===u.y)return A.dT}return null},
hh(a){var t=this,s=A.hd
if(A.au(t))s=A.h9
else if(t===u.K)s=A.eD
else if(A.aV(t)){s=A.hf
if(t===u.a3)s=A.h6
else if(t===u.aD)s=A.eE
else if(t===u.u)s=A.h5
else if(t===u.ae)s=A.bO
else if(t===u.dd)s=A.dR
else if(t===u.aQ)s=A.h8}else if(t===u.S)s=A.a2
else if(t===u.N)s=A.x
else if(t===u.y)s=A.eC
else if(t===u.q)s=A.dk
else if(t===u.i)s=A.dj
else if(t===u.m)s=A.h7
t.a=s
return t.a(a)},
he(a){var t=this
if(a==null)return A.aV(t)
return A.hO(v.typeUniverse,A.hM(a,t),t)},
hg(a){if(a==null)return!0
return this.x.b(a)},
hs(a){var t,s=this
if(a==null)return A.aV(s)
t=s.f
if(a instanceof A.o)return!!a[t]
return!!J.a3(a)[t]},
hn(a){var t,s=this
if(a==null)return A.aV(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.o)return!!a[t]
return!!J.a3(a)[t]},
hm(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
eJ(a){if(typeof a=="object"){if(a instanceof A.o)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
hd(a){var t=this
if(a==null){if(A.aV(t))return a}else if(t.b(a))return a
throw A.z(A.eF(a,t),new Error())},
hf(a){var t=this
if(a==null||t.b(a))return a
throw A.z(A.eF(a,t),new Error())},
eF(a,b){return new A.bH("TypeError: "+A.ep(a,A.G(b,null)))},
ep(a,b){return A.aA(a)+": type '"+A.G(A.dU(a),null)+"' is not a subtype of type '"+b+"'"},
I(a,b){return new A.bH("TypeError: "+A.ep(a,b))},
hk(a){var t=this
return t.x.b(a)||A.dM(v.typeUniverse,t).b(a)},
hp(a){return a!=null},
eD(a){if(a!=null)return a
throw A.z(A.I(a,"Object"),new Error())},
ht(a){return!0},
h9(a){return a},
eK(a){return!1},
dT(a){return!0===a||!1===a},
eC(a){if(!0===a)return!0
if(!1===a)return!1
throw A.z(A.I(a,"bool"),new Error())},
h5(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.z(A.I(a,"bool?"),new Error())},
dj(a){if(typeof a=="number")return a
throw A.z(A.I(a,"double"),new Error())},
dR(a){if(typeof a=="number")return a
if(a==null)return a
throw A.z(A.I(a,"double?"),new Error())},
eI(a){return typeof a=="number"&&Math.floor(a)===a},
a2(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.z(A.I(a,"int"),new Error())},
h6(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.z(A.I(a,"int?"),new Error())},
ho(a){return typeof a=="number"},
dk(a){if(typeof a=="number")return a
throw A.z(A.I(a,"num"),new Error())},
bO(a){if(typeof a=="number")return a
if(a==null)return a
throw A.z(A.I(a,"num?"),new Error())},
hr(a){return typeof a=="string"},
x(a){if(typeof a=="string")return a
throw A.z(A.I(a,"String"),new Error())},
eE(a){if(typeof a=="string")return a
if(a==null)return a
throw A.z(A.I(a,"String?"),new Error())},
h7(a){if(A.eJ(a))return a
throw A.z(A.I(a,"JSObject"),new Error())},
h8(a){if(a==null)return a
if(A.eJ(a))return a
throw A.z(A.I(a,"JSObject?"),new Error())},
eL(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.G(a[r],b)
return t},
hw(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.eL(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.G(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
eG(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.c([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.m(a3,"T"+(s+r))
for(q=u.O,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.a(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.G(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.G(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.G(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.G(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.G(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
G(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.G(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.G(a.x,b)+">"
if(m===8){q=A.hB(a.x)
p=a.y
return p.length>0?q+("<"+A.eL(p,b)+">"):q}if(m===10)return A.hw(a,b)
if(m===11)return A.eG(a,b,null)
if(m===12)return A.eG(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
hB(a){var t=A.eU(a)
if(t!=null)return t
return"minified:"+a},
h4(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
h3(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.dg(a,b,!1)
else if(typeof n=="number"){t=n
s=A.bK(a,5,"#")
r=A.di(t)
for(q=0;q<t;++q)r[q]=s
p=A.bJ(a,b,r)
o[b]=p
return p}else return n},
h2(a,b){return A.eA(a.tR,b)},
h1(a,b){return A.eA(a.eT,b)},
dg(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.ey(a,null,b,!1)
s.set(b,t)
return t},
bL(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.ey(a,b,c,!0)
r.set(c,s)
return s},
ez(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.dP(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
ey(a,b,c,d){return A.fV(A.fP(a,b,c,d))},
af(a,b){b.a=A.hh
b.b=A.hi
return b},
bK(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.M(null,null)
t.w=b
t.as=c
s=A.af(a,t)
a.eC.set(c,s)
return s},
ew(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.h_(a,b,s,c)
a.eC.set(s,t)
return t},
h_(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.au(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.aV(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.M(null,null)
r.w=6
r.x=b
r.as=c
return A.af(a,r)},
ev(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.fY(a,b,s,c)
a.eC.set(s,t)
return t},
fY(a,b,c,d){var t,s
if(d){t=b.w
if(A.au(b)||b===u.K)return b
else if(t===1)return A.bJ(a,"e9",[b])
else if(b===u.P||b===u.T)return u.bc}s=new A.M(null,null)
s.w=7
s.x=b
s.as=c
return A.af(a,s)},
h0(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.M(null,null)
t.w=13
t.x=b
t.as=r
s=A.af(a,t)
a.eC.set(r,s)
return s},
bI(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
fX(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
bJ(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.bI(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.M(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.af(a,s)
a.eC.set(q,r)
return r},
dP(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.bI(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.M(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.af(a,p)
a.eC.set(r,o)
return o},
ex(a,b,c){var t,s,r="+"+(b+"("+A.bI(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.M(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.af(a,t)
a.eC.set(r,s)
return s},
eu(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.bI(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.bI(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.fX(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.M(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.af(a,q)
a.eC.set(s,p)
return p},
dQ(a,b,c,d){var t,s=b.as+("<"+A.bI(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.fZ(a,b,c,s,d)
a.eC.set(s,t)
return t},
fZ(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.di(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.as(a,b,s,0)
n=A.aT(a,c,s,0)
return A.dQ(a,o,n,c!==n)}}m=new A.M(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.af(a,m)},
fP(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
fV(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.fR(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.er(a,s,m,l,!1)
else if(r===46)s=A.er(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.aq(a.u,a.e,l.pop()))
break
case 94:l.push(A.h0(a.u,l.pop()))
break
case 35:l.push(A.bK(a.u,5,"#"))
break
case 64:l.push(A.bK(a.u,2,"@"))
break
case 126:l.push(A.bK(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.fT(a,l)
break
case 38:A.fS(a,l)
break
case 63:q=a.u
l.push(A.ew(q,A.aq(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.ev(q,A.aq(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.fQ(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.es(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.fW(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.aq(a.u,a.e,n)},
fR(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
er(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.h4(t,p.x)[q]
if(o==null)A.aW('No "'+q+'" in "'+A.fL(p)+'"')
d.push(A.bL(t,p,o))}else d.push(q)
return n},
fT(a,b){var t,s=a.u,r=A.eq(a,b),q=b.pop()
if(typeof q=="string")b.push(A.bJ(s,q,r))
else{t=A.aq(s,a.e,q)
switch(t.w){case 11:b.push(A.dQ(s,t,r,a.n))
break
default:b.push(A.dP(s,t,r))
break}}},
fQ(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.eq(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.aq(q,a.e,p)
r=new A.cl()
r.a=t
r.b=o
r.c=n
b.push(A.eu(q,s,r))
return
case-4:b.push(A.ex(q,b.pop(),t))
return
default:throw A.j(A.bT("Unexpected state under `()`: "+A.p(p)))}},
fS(a,b){var t=b.pop()
if(0===t){b.push(A.bK(a.u,1,"0&"))
return}if(1===t){b.push(A.bK(a.u,4,"1&"))
return}throw A.j(A.bT("Unexpected extended operation "+A.p(t)))},
eq(a,b){var t=b.splice(a.p)
A.es(a.u,a.e,t)
a.p=b.pop()
return t},
aq(a,b,c){if(typeof c=="string")return A.bJ(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.fU(a,b,c)}else return c},
es(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.aq(a,b,c[t])},
fW(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.aq(a,b,c[t])},
fU(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.j(A.bT("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.j(A.bT("Bad index "+c+" for "+b.j(0)))},
hO(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.w(a,b,null,c,null)
s.set(c,t)}return t},
w(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.au(d))return!0
t=b.w
if(t===4)return!0
if(A.au(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.w(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.w(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.w(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.w(a,b.x,c,d,e))return!1
return A.w(a,A.dM(a,b),c,d,e)}if(t===6)return A.w(a,q,c,d,e)&&A.w(a,b.x,c,d,e)
if(r===7){if(A.w(a,b,c,d.x,e))return!0
return A.w(a,b,c,A.dM(a,d),e)}if(r===6)return A.w(a,b,c,q,e)||A.w(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.cY)return!0
if(r===12){if(b===u.g)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.w(a,k,c,j,e)||!A.w(a,j,e,k,c))return!1}return A.eH(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.eH(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.hl(a,b,c,d,e)}if(p&&r===10)return A.hq(a,b,c,d,e)
return!1},
eH(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.w(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.w(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.w(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.w(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.w(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
hl(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.bL(a,b,s[p])
return A.eB(a,q,null,c,d.y,e)}return A.eB(a,b.y,null,c,d.y,e)},
eB(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.w(a,b[t],d,e[t],f))return!1
return!0},
hq(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.w(a,s[t],c,r[t],e))return!1
return!0},
aV(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.au(a))if(t!==6)s=t===7&&A.aV(a.x)
return s},
au(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.O},
eA(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
di(a){return a>0?new Array(a):v.typeUniverse.sEA},
M:function M(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
cl:function cl(){this.c=this.b=this.a=null},
df:function df(a){this.a=a},
ck:function ck(){},
bH:function bH(a){this.a=a},
et(a,b,c){return 0},
bG:function bG(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aQ:function aQ(a,b){this.a=a
this.$ti=b},
fz(a,b,c){return b.i("@<0>").D(c).i("ef<1,2>").a(A.hF(a,new A.Y(b.i("@<0>").D(c).i("Y<1,2>"))))},
Z(a,b){return new A.Y(a.i("@<0>").D(b).i("Y<1,2>"))},
d1(a){var t,s
if(A.dY(a))return"{...}"
t=new A.bt("")
try{s={}
B.a.m($.H,a)
t.a+="{"
s.a=!0
a.J(0,new A.d2(s,t))
t.a+="}"}finally{if(0>=$.H.length)return A.a($.H,-1)
$.H.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
n:function n(){},
t:function t(){},
d0:function d0(a){this.a=a},
d2:function d2(a,b){this.a=a
this.b=b},
bM:function bM(){},
aH:function aH(){},
bw:function bw(){},
aR:function aR(){},
hv(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.hW(s)
r=String(t)
throw A.j(new A.cW(r))}r=A.dl(q)
return r},
dl(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.cm(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.dl(a[t])
return a},
cm:function cm(a,b){this.a=a
this.b=b
this.c=null},
cn:function cn(a){this.a=a},
bW:function bW(){},
bY:function bY(){},
cY:function cY(){},
cZ:function cZ(a){this.a=a},
dL(a,b,c,d){var t,s=c?J.ee(a,d):J.ed(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
fA(a,b,c){var t,s,r=A.c([],c.i("l<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.C)(a),++s)B.a.m(r,c.a(a[s]))
r.$flags=1
return r},
bb(a,b){var t,s
if(Array.isArray(a))return A.c(a.slice(0),b.i("l<0>"))
t=A.c([],b.i("l<0>"))
for(s=J.O(a);s.l();)B.a.m(t,s.gn())
return t},
el(a,b,c){var t=J.O(b)
if(!t.l())return a
if(c.length===0){do a+=A.p(t.gn())
while(t.l())}else{a+=A.p(t.gn())
while(t.l())a=a+c+A.p(t.gn())}return a},
eg(a,b){return new A.c9(a,b.gbk(),b.gbm(),b.gbl())},
aA(a){if(typeof a=="number"||A.dT(a)||a==null)return J.aZ(a)
if(typeof a=="string")return JSON.stringify(a)
return A.ej(a)},
bT(a){return new A.bS(a)},
ax(a){return new A.a5(!1,null,null,a)},
cp(a,b,c){return a},
d6(a,b,c,d,e){return new A.bo(b,c,!0,a,d,"Invalid value")},
aJ(a,b,c){if(0>a||a>c)throw A.j(A.d6(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.j(A.d6(b,a,c,"end",null))
return b}return c},
ab(a,b){if(a<0)throw A.j(A.d6(a,0,null,b,null))
return a},
dI(a,b,c,d){return new A.c2(b,!0,a,d,"Index out of range")},
ci(a){return new A.bx(a)},
en(a){return new A.cg(a)},
fN(a){return new A.aK(a)},
aj(a){return new A.bX(a)},
fw(a,b,c){var t,s
if(A.dY(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.c([],u.s)
B.a.m($.H,a)
try{A.hu(a,t)}finally{if(0>=$.H.length)return A.a($.H,-1)
$.H.pop()}s=A.el(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
ec(a,b,c){var t,s
if(A.dY(a))return b+"..."+c
t=new A.bt(b)
B.a.m($.H,a)
try{s=t
s.a=A.el(s.a,a,", ")}finally{if(0>=$.H.length)return A.a($.H,-1)
$.H.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
hu(a,b){var t,s,r,q,p,o,n,m=a.gq(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.l())return
t=A.p(m.gn())
B.a.m(b,t)
l+=t.length+2;++k}if(!m.l()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gn();++k
if(!m.l()){if(k<=4){B.a.m(b,A.p(q))
return}s=A.p(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gn();++k
for(;m.l();q=p,p=o){o=m.gn();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.a.m(b,"...")
return}}r=A.p(q)
s=A.p(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.m(b,n)
B.a.m(b,r)
B.a.m(b,s)},
fI(a,b,c,d){var t
if(B.f===c){t=B.c.gt(a)
b=J.a4(b)
return A.dN(A.ad(A.ad($.dC(),t),b))}if(B.f===d){t=B.c.gt(a)
b=J.a4(b)
c=J.a4(c)
return A.dN(A.ad(A.ad(A.ad($.dC(),t),b),c))}t=B.c.gt(a)
b=J.a4(b)
c=J.a4(c)
d=J.a4(d)
d=A.dN(A.ad(A.ad(A.ad(A.ad($.dC(),t),b),c),d))
return d},
d3:function d3(a,b){this.a=a
this.b=b},
r:function r(){},
bS:function bS(a){this.a=a},
bv:function bv(){},
a5:function a5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bo:function bo(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
c2:function c2(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
c9:function c9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bx:function bx(a){this.a=a},
cg:function cg(a){this.a=a},
aK:function aK(a){this.a=a},
bX:function bX(a){this.a=a},
bs:function bs(){},
cW:function cW(a){this.a=a},
f:function f(){},
D:function D(a,b,c){this.a=a
this.b=b
this.$ti=c},
bm:function bm(){},
o:function o(){},
bt:function bt(a){this.a=a},
dm(a){var t,s,r,q,p,o,n,m=u.S,l=A.Z(m,m)
m=u.t
t=A.c([],m)
for(s=J.U(a),r=0;r<s.gk(a);r+=3)for(q=0;q<3;){p=s.h(a,r+q);++q
o=s.h(a,r+q%3)
n=l.bn(0,o*65536+p)
if(n!=null)B.a.p(t,n+3,B.c.F(r,3))
else{l.p(0,p*65536+o,t.length)
B.a.E(t,A.c([p,o,B.c.F(r,3),-1],m))}}return new Int32Array(A.T(t))},
fp(a){var t,s,r,q,p,o,n,m,l,k,j=u.j,i=u.N,h=J.aY(j.a(a.h(0,"muscles")),i),g=A.Z(i,u.E)
for(t=u.d,s=t.a(a.h(0,"cones")).gM(),s=s.gq(s),r=u.w;s.l();){q=s.gn()
p=A.x(q.a)
o=A.c([],r)
for(q=J.O(j.a(q.b));q.l();)o.push(A.bZ(j.a(q.gn())))
g.p(0,p,o)}s=u.M
r=A.Z(i,s)
for(q=t.a(a.h(0,"k")).gM(),q=q.gq(q);q.l();){p=q.gn()
r.p(0,A.x(p.a),A.bZ(j.a(p.b)))}s=A.Z(i,s)
for(q=t.a(a.h(0,"torso")).gM(),q=q.gq(q),p=u.z;q.l();){o=q.gn()
n=A.x(o.a)
o=j.a(o.b)
m=J.N(o)
l=A.bb(j.a(m.h(o,0)),p)
B.a.E(l,j.a(m.h(o,1)))
s.p(0,n,A.bZ(l))}q=A.bZ(j.a(a.h(0,"trap")))
p=A.c([],u.k)
for(j=J.O(j.a(a.h(0,"lod"))),o=u.cs;j.l();){n=A.Z(i,o)
for(m=t.a(j.gn()).gM(),m=m.gq(m);m.l();){l=m.gn()
k=A.x(l.a)
l=t.a(l.b)
n.p(0,k,l.v("p")?A.fr(l):A.fq(A.a2(l.h(0,"rows")),A.a2(l.h(0,"cols"))))}p.push(n)}return new A.cs(h,g,r,s,q,p)},
bZ(a){var t,s=A.c([],u.n)
for(t=J.O(a);t.l();)s.push(A.dk(t.gn()))
return new Float64Array(A.T(s))},
fr(a){var t,s=new A.ct(a),r=u.j,q=u.S,p=J.aY(r.a(a.h(0,"t")),q),o=s.$1("p"),n=s.$1("n"),m=new Uint8Array(A.T(J.aY(r.a(a.h(0,"m")),q))),l=new Uint16Array(A.T(p)),k=A.c([],u.v)
for(t=J.O(r.a(a.h(0,"g")));t.l();)k.push(J.aY(r.a(t.gn()),q))
return new A.aN(o,n,m,l,k,A.dm(p))},
fq(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.n,i=A.c([],j),h=A.c([],j),g=u.t,f=A.c([],g)
for(t=a-1,s=0;s<a;++s)for(r=s*b,q=s===t,p=s/t,o=0;o<b;++o){n=o/b*2*3.141592653589793
B.a.E(i,A.c([p,Math.cos(n),Math.sin(n)],j))
B.a.E(h,A.c([0,Math.cos(n),Math.sin(n)],j))
if(q)continue
m=r+o
l=r+B.c.T(o+1,b)
k=l+b
B.a.E(f,A.c([m,l,k,m,k,m+b],g))}j=new Float32Array(A.T(i))
g=new Float32Array(A.T(h))
t=a*b
return new A.aN(j,g,new Uint8Array(t),new Uint16Array(A.T(f)),A.dL(t,B.N,!1,u.L),A.dm(f))},
u(a,b,c){var t=B.b.u((c-a)/(b-a),0,1)
return t*t*(3-2*t)},
b4(a,b){var t,s,r,q,p,o=a.length
if(!(b<o))return A.a(a,b)
t=a[b]
s=b+1
if(!(s<o))return A.a(a,s)
r=a[s]
q=b+2
if(!(q<o))return A.a(a,q)
o=a[q]
p=Math.sqrt(t*t+r*r+o*o)
if(p<1e-9)return
o=a[b]
a.$flags&2&&A.d(a)
a[b]=o/p
a[s]=a[s]/p
a[q]=a[q]/p},
c0(a,b,c){var t,s,r,q,p,o,n,m,l,k,j=a.length
if(!(b<j))return A.a(a,b)
t=a[b]
if(!(c<j))return A.a(a,c)
s=a[c]
r=b+1
if(!(r<j))return A.a(a,r)
q=a[r]
p=c+1
if(!(p<j))return A.a(a,p)
o=a[p]
n=b+2
if(!(n<j))return A.a(a,n)
m=a[n]
l=c+2
if(!(l<j))return A.a(a,l)
k=t*s+q*o+m*a[l]
a.$flags&2&&A.d(a)
a[b]=t-s*k
a[r]=a[r]-a[p]*k
a[n]=a[n]-a[l]*k
A.b4(a,b)},
dG(a,b,c,d){var t,s,r,q,p,o,n,m=c+1
if(!(m<400))return A.a(b,m)
t=b[m]
s=d+2
if(!(s<400))return A.a(b,s)
r=b[s]
q=c+2
if(!(q<400))return A.a(b,q)
p=b[q]
o=d+1
if(!(o<400))return A.a(b,o)
n=b[o]
a.$flags&2&&A.d(a)
a[0]=t*r-p*n
q=b[q]
if(!(d<400))return A.a(b,d)
n=b[d]
if(!(c<400))return A.a(b,c)
a[1]=q*n-b[c]*b[s]
a[2]=b[c]*b[o]-b[m]*b[d]},
dH(a){var t,s,r,q,p,o
A.b4(a,3)
A.c0(a,6,3)
t=a[4]
s=a[8]
r=a[5]
q=a[7]
a.$flags&2&&A.d(a)
a[9]=t*s-r*q
p=a[6]
o=a[3]
a[10]=r*p-o*s
a[11]=o*q-t*p},
dF(b0,b1,b2,b3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=b3.length
if(4>=a9)return A.a(b3,4)
t=b3[4]-b3[0]
if(5>=a9)return A.a(b3,5)
s=b3[5]-b3[1]
if(6>=a9)return A.a(b3,6)
r=b3[6]-b3[2]
q=b3[3]
if(7>=a9)return A.a(b3,7)
p=b3[7]
o=Math.sqrt(Math.max(t*t+s*s+r*r,0.0001))
n=b0-b3[0]
m=b1-b3[1]
l=b2-b3[2]
k=t/o
j=s/o
i=r/o
h=n*k+m*j+l*i
g=n-k*h
f=m-j*h
e=l-i*h
d=Math.sqrt(g*g+f*f+e*e)
c=B.b.u((q-p)/o,-0.999,0.999)
b=Math.sqrt(1-c*c)
a=h-d*c/b
if(a<0){a0=Math.max(Math.sqrt(n*n+m*m+l*l),0.000001)
a1=a0-q
a2=n/a0
a3=m/a0
a4=l/a0}else if(a>o){a5=b0-b3[4]
a6=b1-b3[5]
a7=b2-b3[6]
a0=Math.max(Math.sqrt(a5*a5+a6*a6+a7*a7),0.000001)
a1=a0-p
a2=a5/a0
a3=a6/a0
a4=a7/a0}else{a8=d>0.000001?b/d:0
a2=g*a8+k*c
a3=f*a8+j*c
a4=e*a8+i*c
a1=d*b+h*c-q}a9=$.aX()
a9.$flags&2&&A.d(a9)
a9[0]=a1
a9[1]=a2
a9[2]=a3
a9[3]=a4},
b3(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=d.length
if(0>=k)return A.a(d,0)
t=d[0]
if(3>=k)return A.a(d,3)
s=(a-t)/d[3]
t=d[1]
if(4>=k)return A.a(d,4)
r=(b-t)/d[4]
t=d[2]
if(5>=k)return A.a(d,5)
q=(c-t)/d[5]
p=Math.max(Math.sqrt(s*s+r*r+q*q),0.000001)
o=s/d[3]
n=r/d[4]
m=q/d[5]
l=Math.max(Math.sqrt(o*o+n*n+m*m),1e-9)
t=$.aX()
t.$flags&2&&A.d(t)
t[0]=p*(p-1)/l
t[1]=o/l
t[2]=n/l
t[3]=m/l},
fs(a,b){var t=a*1000+b,s=$.e6.h(0,t)
if(s==null){s=new A.cE(a,b).$0()
$.e6.p(0,t,s)
t=s}else t=s
return t},
e7(a){var t,s,r,q,p,o,n,m,l,k,j=a.length
if(1>=j)return A.a(a,1)
t=a[1]
s=Math.abs(t)<0.9?B.m:B.F
r=s.length
if(1>=r)return A.a(s,1)
q=s[1]
if(2>=j)return A.a(a,2)
j=a[2]
if(2>=r)return A.a(s,2)
r=s[2]
p=q*j-r*t
o=a[0]
n=s[0]
m=r*o-n*j
l=n*t-q*o
k=Math.sqrt(p*p+m*m+l*l)
return A.c([p/k,m/k,l/k],u.n)},
fu(a,b,c,d){var t,s,r,q,p
for(t=b*3,s=a.length,r=0;r<3;++r){q=t+r
if(!(q>=0&&q<s))return A.a(a,q)
p=a[q]
if(p!==c&&p!==d)return p}return c},
eo(a,b,c,d,e,f,g){var t,s,r,q,p,o=b.length
if(1>=o)return A.a(b,1)
t=b[1]
if(2>=c.length)return A.a(c,2)
s=c[2]
if(2>=o)return A.a(b,2)
o=b[2]
r=c[1]
q=c[0]
p=b[0]
return new A.cj(a,b,c,A.c([t*s-o*r,o*q-p*s,p*r-t*q],u.n),d,e,f,g)},
aN:function aN(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cs:function cs(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ct:function ct(a){this.a=a},
c_:function c_(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.Q=k},
cv:function cv(a,b,c){this.a=a
this.b=b
this.c=c},
cw:function cw(a,b){this.a=a
this.b=b},
cu:function cu(a,b,c){this.a=a
this.b=b
this.c=c},
cV:function cV(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
db:function db(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=0},
R:function R(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
Q:function Q(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
cx:function cx(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=$
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as=l
_.at=m
_.ax=n
_.cx=_.CW=_.ch=_.ay=0
_.cy=o},
cN:function cN(a,b){this.a=a
this.b=b},
cQ:function cQ(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
cR:function cR(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
cM:function cM(){},
cK:function cK(a,b){this.a=a
this.b=b},
cL:function cL(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
cO:function cO(a,b){this.a=a
this.b=b},
cP:function cP(a){this.a=a},
cE:function cE(a,b){this.a=a
this.b=b},
cy:function cy(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cz:function cz(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cB:function cB(a,b){this.a=a
this.b=b},
cA:function cA(a,b){this.a=a
this.b=b},
cC:function cC(){},
cD:function cD(a,b){this.a=a
this.b=b},
cF:function cF(a,b){this.a=a
this.b=b},
cJ:function cJ(a,b){this.a=a
this.b=b},
cI:function cI(a,b){this.a=a
this.b=b},
cG:function cG(a,b){this.a=a
this.b=b},
cH:function cH(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
cj:function cj(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
cr:function cr(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=f
_.x=g
_.y=h},
cS:function cS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cT:function cT(a){this.a=a},
cU:function cU(a,b,c){this.a=a
this.b=b
this.c=c},
hQ(){var t,s=new A.dy()
if(typeof s=="function")A.aW(A.ax("Attempting to rewrap a JS function."))
t=function(a,b){return function(c,d,e){return a(b,c,d,e,arguments.length)}}(A.ha,s)
t[$.dB()]=s
v.G.hadeedFigure=t},
dy:function dy(){},
dz:function dz(){},
dx:function dx(a){this.a=a},
eU(a){return v.mangledGlobalNames[a]},
hU(a){throw A.z(new A.b8("Field '"+a+"' has been assigned during initialization."),new Error())},
e_(){throw A.z(A.fy(""),new Error())},
ha(a,b,c,d,e){u.Z.a(a)
A.a2(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
hb(a,b){u.Z.a(a)
u.j.a(b)
return A.fK(a,b,null)},
hS(a,b){return Math.pow(a,b)}},B={}
var w=[A,J,B]
var $={}
A.dJ.prototype={}
J.c3.prototype={
O(a,b){return a===b},
gt(a){return A.cb(a)},
j(a){return"Instance of '"+A.cc(a)+"'"},
aH(a,b){throw A.j(A.eg(a,u.A.a(b)))},
gB(a){return A.at(A.dS(this))}}
J.c5.prototype={
j(a){return String(a)},
gt(a){return a?519018:218159},
gB(a){return A.at(u.y)},
$iq:1,
$ibQ:1}
J.b5.prototype={
O(a,b){return null==b},
j(a){return"null"},
gt(a){return 0},
$iq:1}
J.b7.prototype={$iv:1}
J.a7.prototype={
gt(a){return 0},
j(a){return String(a)}}
J.ca.prototype={}
J.ap.prototype={}
J.L.prototype={
j(a){var t=a[$.eW()]
if(t==null)t=a[$.dB()]
if(t==null)return this.aN(a)
return"JavaScript function for "+J.aZ(t)},
$ial:1}
J.aF.prototype={
gt(a){return 0},
j(a){return String(a)}}
J.aG.prototype={
gt(a){return 0},
j(a){return String(a)}}
J.l.prototype={
a_(a,b){return new A.W(a,A.S(a).i("@<1>").D(b).i("W<1,2>"))},
m(a,b){A.S(a).c.a(b)
a.$flags&1&&A.d(a,29)
a.push(b)},
E(a,b){var t
A.S(a).i("f<1>").a(b)
a.$flags&1&&A.d(a,"addAll",2)
if(Array.isArray(b)){this.aO(a,b)
return}for(t=J.O(b);t.l();)a.push(t.gn())},
aO(a,b){var t,s
u.r.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.j(A.aj(a))
for(s=0;s<t;++s)a.push(b[s])},
bc(a){a.$flags&1&&A.d(a,"clear","clear")
a.length=0},
L(a,b){return A.d8(a,b,null,A.S(a).c)},
A(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gbg(a){if(a.length>0)return a[0]
throw A.j(A.fv())},
G(a,b,c,d,e){var t,s,r,q
A.S(a).i("f<1>").a(d)
a.$flags&2&&A.d(a,5)
A.aJ(b,c,a.length)
t=c-b
if(t===0)return
A.ab(e,"skipCount")
s=A.m(d)
s=A.cq(J.dE(d.a,e),s.c,s.y[1])
s=A.bb(s,A.m(s).i("f.E"))
s.$flags=1
r=s
if(t>r.length)throw A.j(A.eb())
if(0<b)for(q=t-1;q>=0;--q){if(!(q>=0&&q<r.length))return A.a(r,q)
a[b+q]=r[q]}else for(q=0;q<t;++q){if(!(q>=0&&q<r.length))return A.a(r,q)
a[b+q]=r[q]}},
j(a){return A.ec(a,"[","]")},
gq(a){return new J.ah(a,a.length,A.S(a).i("ah<1>"))},
gt(a){return A.cb(a)},
gk(a){return a.length},
h(a,b){if(!(b>=0&&b<a.length))throw A.j(A.dp(a,b))
return a[b]},
p(a,b,c){A.S(a).c.a(c)
a.$flags&2&&A.d(a)
if(!(b>=0&&b<a.length))throw A.j(A.dp(a,b))
a[b]=c},
$iF:1,
$ik:1,
$if:1,
$ih:1}
J.c4.prototype={
bq(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.cc(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.cX.prototype={}
J.ah.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.C(r)
throw A.j(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iB:1}
J.aD.prototype={
ad(a,b){var t
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gah(b)
if(this.gah(a)===t)return 0
if(this.gah(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gah(a){return a===0?1/a<0:a<0},
ga0(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
C(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.j(A.ci(""+a+".toInt()"))},
ac(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.j(A.ci(""+a+".ceil()"))},
bh(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.j(A.ci(""+a+".floor()"))},
aI(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.j(A.ci(""+a+".round()"))},
u(a,b,c){if(this.ad(b,c)>0)throw A.j(A.eN(b))
if(this.ad(a,b)<0)return b
if(this.ad(a,c)>0)return c
return a},
j(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gt(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
T(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
a1(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.ar(a,b)},
F(a,b){return(a|0)===a?a/b|0:this.ar(a,b)},
ar(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.j(A.ci("Result of truncating division is "+A.p(t)+": "+A.p(a)+" ~/ "+b))},
b6(a,b){var t
if(a>0)t=this.b5(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
b5(a,b){return b>31?0:a>>>b},
gB(a){return A.at(u.q)},
$ib:1,
$iE:1}
J.aC.prototype={
ga0(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
gB(a){return A.at(u.S)},
$iq:1,
$ie:1}
J.b6.prototype={
gB(a){return A.at(u.i)},
$iq:1}
J.aE.prototype={
aM(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
ai(a,b,c){return a.substring(b,A.aJ(b,c,a.length))},
S(a,b){var t=a.indexOf(b,0)
return t},
j(a){return a},
gt(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gB(a){return A.at(u.N)},
gk(a){return a.length},
$iF:1,
$iq:1,
$ieh:1,
$ii:1}
A.ae.prototype={
gq(a){return new A.b_(J.O(this.gR()),A.m(this).i("b_<1,2>"))},
gk(a){return J.P(this.gR())},
L(a,b){var t=A.m(this)
return A.cq(J.dE(this.gR(),b),t.c,t.y[1])},
A(a,b){return A.m(this).y[1].a(J.dD(this.gR(),b))},
j(a){return J.aZ(this.gR())}}
A.b_.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iB:1}
A.ai.prototype={
gR(){return this.a}}
A.bz.prototype={$ik:1}
A.by.prototype={
h(a,b){return this.$ti.y[1].a(J.f8(this.a,b))},
p(a,b,c){var t=this.$ti
J.f9(this.a,b,t.c.a(t.y[1].a(c)))},
G(a,b,c,d,e){var t=this.$ti
J.fg(this.a,b,c,A.cq(t.i("f<2>").a(d),t.y[1],t.c),e)},
X(a,b,c,d){return this.G(0,b,c,d,0)},
$ik:1,
$ih:1}
A.W.prototype={
a_(a,b){return new A.W(this.a,this.$ti.i("@<1>").D(b).i("W<1,2>"))},
gR(){return this.a}}
A.b8.prototype={
j(a){return"LateInitializationError: "+this.a}}
A.d7.prototype={}
A.k.prototype={}
A.y.prototype={
gq(a){var t=this
return new A.a_(t,t.gk(t),A.m(t).i("a_<y.E>"))},
aG(a,b,c){var t=A.m(this)
return new A.bd(this,t.D(c).i("1(y.E)").a(b),t.i("@<y.E>").D(c).i("bd<1,2>"))},
L(a,b){return A.d8(this,b,null,A.m(this).i("y.E"))}}
A.bu.prototype={
gaU(){var t=J.P(this.a)
return t},
gb8(){var t=J.P(this.a),s=this.b
if(s>t)return t
return s},
gk(a){var t=J.P(this.a),s=this.b
if(s>=t)return 0
return t-s},
A(a,b){var t=this,s=t.gb8()+b
if(b<0||s>=t.gaU())throw A.j(A.dI(b,t.gk(0),t,"index"))
return J.dD(t.a,s)},
L(a,b){var t=this
A.ab(b,"count")
return A.d8(t.a,t.b+b,t.c,t.$ti.c)},
aJ(a,b){var t,s,r=this,q=r.b,p=r.a,o=J.U(p),n=o.gk(p),m=n-q
if(m<=0){p=r.$ti.c
return b?J.ee(0,p):J.ed(0,p)}t=A.dL(m,o.A(p,q),b,r.$ti.c)
for(s=1;s<m;++s){B.a.p(t,s,o.A(p,q+s))
if(o.gk(p)<n)throw A.j(A.aj(r))}return t}}
A.a_.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t,s=this,r=s.a,q=J.U(r),p=q.gk(r)
if(s.b!==p)throw A.j(A.aj(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.A(r,t);++s.c
return!0},
$iB:1}
A.ao.prototype={
gq(a){var t=this.a
return new A.bc(t.gq(t),this.b,A.m(this).i("bc<1,2>"))},
gk(a){var t=this.a
return t.gk(t)},
A(a,b){var t=this.a
return this.b.$1(t.A(t,b))}}
A.b2.prototype={$ik:1}
A.bc.prototype={
l(){var t=this,s=t.b
if(s.l()){t.a=t.c.$1(s.gn())
return!0}t.a=null
return!1},
gn(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iB:1}
A.bd.prototype={
gk(a){return J.P(this.a)},
A(a,b){return this.b.$1(J.dD(this.a,b))}}
A.a0.prototype={
L(a,b){A.cp(b,"count",u.S)
A.ab(b,"count")
return new A.a0(this.a,this.b+b,A.m(this).i("a0<1>"))},
gq(a){var t=this.a
return new A.br(t.gq(t),this.b,A.m(this).i("br<1>"))}}
A.az.prototype={
gk(a){var t=this.a,s=t.gk(t)-this.b
if(s>=0)return s
return 0},
L(a,b){A.cp(b,"count",u.S)
A.ab(b,"count")
return new A.az(this.a,this.b+b,this.$ti)},
$ik:1}
A.br.prototype={
l(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.l()
this.b=0
return t.l()},
gn(){return this.a.gn()},
$iB:1}
A.J.prototype={}
A.bp.prototype={
gk(a){return J.P(this.a)},
A(a,b){var t=this.a,s=J.U(t)
return s.A(t,s.gk(t)-1-b)}}
A.ac.prototype={
gt(a){var t=this._hashCode
if(t!=null)return t
t=664597*B.d.gt(this.a)&536870911
this._hashCode=t
return t},
j(a){return'Symbol("'+A.fO(this)+'")'},
O(a,b){if(b==null)return!1
return b instanceof A.ac&&this.a===b.a},
$iaL:1}
A.bN.prototype={}
A.aP.prototype={$r:"+(1,2)",$s:1}
A.b1.prototype={}
A.b0.prototype={
j(a){return A.d1(this)},
gM(){return new A.aQ(this.bf(),A.m(this).i("aQ<D<1,2>>"))},
bf(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gM(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gK(),p=p.gq(p),o=A.m(t),n=o.y[1],o=o.i("D<1,2>")
case 2:if(!p.l()){s=3
break}m=p.gn()
l=t.h(0,m)
s=4
return a.b=new A.D(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$iA:1}
A.ak.prototype={
gk(a){return this.b.length},
gan(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
v(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.v(b))return null
return this.b[this.a[b]]},
J(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gan()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gK(){return new A.bA(this.gan(),this.$ti.i("bA<1>"))}}
A.bA.prototype={
gk(a){return this.a.length},
gq(a){var t=this.a
return new A.bB(t,t.length,this.$ti.i("bB<1>"))}}
A.bB.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iB:1}
A.c6.prototype={
gbk(){var t=this.a
if(t instanceof A.ac)return t
return this.a=new A.ac(A.x(t))},
gbm(){var t,s,r,q,p,o=this
if(o.c===1)return B.n
t=o.d
s=J.U(t)
r=s.gk(t)-J.P(o.e)-o.f
if(r===0)return B.n
q=[]
for(p=0;p<r;++p)q.push(s.h(t,p))
q.$flags=3
return q},
gbl(){var t,s,r,q,p,o,n,m,l=this
if(l.c!==0)return B.p
t=l.e
s=J.U(t)
r=s.gk(t)
q=l.d
p=J.U(q)
o=p.gk(q)-r-l.f
if(r===0)return B.p
n=new A.Y(u.W)
for(m=0;m<r;++m)n.p(0,new A.ac(A.x(s.h(t,m))),p.h(q,o+m))
return new A.b1(n,u._)},
$iea:1}
A.d5.prototype={
$2(a,b){var t
A.x(a)
t=this.a
t.b=t.b+"$"+a
B.a.m(this.b,a)
B.a.m(this.c,b);++t.a},
$S:3}
A.bq.prototype={}
A.d9.prototype={
I(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.bn.prototype={
j(a){return"Null check operator used on a null value"}}
A.c7.prototype={
j(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.ch.prototype={
j(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.d4.prototype={
j(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.a6.prototype={
j(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.eV(s==null?"unknown":s)+"'"},
$ial:1,
gbr(){return this},
$C:"$1",
$R:1,
$D:null}
A.bU.prototype={$C:"$0",$R:0}
A.bV.prototype={$C:"$2",$R:2}
A.cf.prototype={}
A.ce.prototype={
j(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.eV(t)+"'"}}
A.ay.prototype={
O(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.ay))return!1
return this.$_target===b.$_target&&this.a===b.a},
gt(a){return(A.eR(this.a)^A.cb(this.$_target))>>>0},
j(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cc(this.a)+"'")}}
A.cd.prototype={
j(a){return"RuntimeError: "+this.a}}
A.de.prototype={}
A.Y.prototype={
gk(a){return this.a},
gK(){return new A.an(this,A.m(this).i("an<1>"))},
gM(){return new A.am(this,A.m(this).i("am<1,2>"))},
v(a){var t=this.b
if(t==null)return!1
return t[a]!=null},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.bi(b)},
bi(a){var t,s,r=this.d
if(r==null)return null
t=this.aX(r,a)
s=this.af(t,a)
if(s<0)return null
return t[s].b},
p(a,b,c){var t,s,r,q,p,o,n=this,m=A.m(n)
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.ak(t==null?n.b=n.a6():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.ak(s==null?n.c=n.a6():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.a6()
q=n.ae(b)
p=r[q]
if(p==null)r[q]=[n.a7(b,c)]
else{o=n.af(p,b)
if(o>=0)p[o].b=c
else p.push(n.a7(b,c))}}},
bn(a,b){if((b&0x3fffffff)===b)return this.b3(this.c,b)
else return this.bj(b)},
bj(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.ae(a)
s=o[t]
r=p.af(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.az(q)
if(s.length===0)delete o[t]
return q.b},
J(a,b){var t,s,r=this
A.m(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.j(A.aj(r))
t=t.c}},
ak(a,b,c){var t,s=A.m(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.a7(b,c)
else t.b=c},
b3(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.az(t)
delete a[b]
return t.b},
ap(){this.r=this.r+1&1073741823},
a7(a,b){var t=this,s=A.m(t),r=new A.d_(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.ap()
return r},
az(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.ap()},
ae(a){return J.a4(a)&1073741823},
aX(a,b){return a[this.ae(b)]},
af(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.bR(a[s].a,b))return s
return-1},
j(a){return A.d1(this)},
a6(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ief:1}
A.d_.prototype={}
A.an.prototype={
gk(a){return this.a.a},
gq(a){var t=this.a
return new A.ba(t,t.r,t.e,this.$ti.i("ba<1>"))},
aD(a,b){return this.a.v(b)}}
A.ba.prototype={
gn(){return this.d},
l(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.j(A.aj(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iB:1}
A.am.prototype={
gk(a){return this.a.a},
gq(a){var t=this.a
return new A.b9(t,t.r,t.e,this.$ti.i("b9<1,2>"))}}
A.b9.prototype={
gn(){var t=this.d
t.toString
return t},
l(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.j(A.aj(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.D(t.a,t.b,s.$ti.i("D<1,2>"))
s.c=t.c
return!0}},
$iB:1}
A.dt.prototype={
$1(a){return this.a(a)},
$S:4}
A.du.prototype={
$2(a,b){return this.a(a,b)},
$S:5}
A.dv.prototype={
$1(a){return this.a(A.x(a))},
$S:6}
A.ar.prototype={
j(a){return this.au(!1)},
au(a){var t,s,r,q,p,o=this.aV(),n=this.al(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.a(n,r)
p=n[r]
m=a?m+A.ej(p):m+A.p(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
aV(){var t,s=this.$s
while($.dd.length<=s)B.a.m($.dd,null)
t=$.dd[s]
if(t==null){t=this.aS()
B.a.p($.dd,s,t)}return t},
aS(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.c(new Array(m),u.f)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.p(l,r,s[t])}}l=A.fA(l,!1,u.K)
l.$flags=3
return l}}
A.aO.prototype={
al(){return[this.a,this.b]},
O(a,b){if(b==null)return!1
return b instanceof A.aO&&this.$s===b.$s&&J.bR(this.a,b.a)&&J.bR(this.b,b.b)},
gt(a){return A.fI(this.$s,this.a,this.b,B.f)}}
A.a9.prototype={
gB(a){return B.a4},
aC(a,b,c){A.aS(a,b,c)
if(c==null)c=B.c.F(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
aB(a,b,c){A.aS(a,b,c)
if(c==null)c=B.c.F(a.byteLength-b,4)
return new Int32Array(a,b,c)},
aA(a,b,c){A.aS(a,b,c)
if(c==null)c=B.c.F(a.byteLength-b,4)
return new Float32Array(a,b,c)},
$iq:1,
$ia9:1}
A.a8.prototype={$ia8:1}
A.bj.prototype={
gab(a){if(((a.$flags|0)&2)!==0)return new A.dh(a.buffer)
else return a.buffer}}
A.dh.prototype={
aC(a,b,c){var t=A.fG(this.a,b,c)
t.$flags=3
return t},
aB(a,b,c){var t=A.fF(this.a,b,c)
t.$flags=3
return t},
aA(a,b,c){var t=A.fD(this.a,b,c)
t.$flags=3
return t}}
A.c8.prototype={
gB(a){return B.a5},
$iq:1,
$ie4:1}
A.aI.prototype={
gk(a){return a.length},
$iF:1,
$iX:1}
A.bh.prototype={
h(a,b){A.bP(b,a,a.length)
return a[b]},
p(a,b,c){A.dj(c)
a.$flags&2&&A.d(a)
A.bP(b,a,a.length)
a[b]=c},
G(a,b,c,d,e){u.l.a(d)
a.$flags&2&&A.d(a,5)
this.aj(a,b,c,d,e)},
X(a,b,c,d){return this.G(a,b,c,d,0)},
$ik:1,
$if:1,
$ih:1}
A.bi.prototype={
p(a,b,c){A.a2(c)
a.$flags&2&&A.d(a)
A.bP(b,a,a.length)
a[b]=c},
G(a,b,c,d,e){u.Y.a(d)
a.$flags&2&&A.d(a,5)
this.aj(a,b,c,d,e)},
X(a,b,c,d){return this.G(a,b,c,d,0)},
$ik:1,
$if:1,
$ih:1}
A.be.prototype={
gB(a){return B.a6},
$iq:1,
$ic1:1}
A.bf.prototype={
gB(a){return B.a7},
$iq:1,
$iK:1}
A.bg.prototype={
gB(a){return B.a8},
h(a,b){A.bP(b,a,a.length)
return a[b]},
$iq:1,
$iaB:1}
A.bk.prototype={
gB(a){return B.aa},
h(a,b){A.bP(b,a,a.length)
return a[b]},
$iq:1,
$iaM:1}
A.bl.prototype={
gB(a){return B.ab},
gk(a){return a.length},
h(a,b){A.bP(b,a,a.length)
return a[b]},
$iq:1,
$idO:1}
A.bC.prototype={}
A.bD.prototype={}
A.bE.prototype={}
A.bF.prototype={}
A.M.prototype={
i(a){return A.bL(v.typeUniverse,this,a)},
D(a){return A.ez(v.typeUniverse,this,a)}}
A.cl.prototype={}
A.df.prototype={
j(a){return A.G(this.a,null)}}
A.ck.prototype={
j(a){return this.a}}
A.bH.prototype={}
A.bG.prototype={
gn(){var t=this.b
return t==null?this.$ti.c.a(t):t},
b4(a,b){var t,s,r
a=A.a2(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
l(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.l()){p.b=t.gn()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.b4(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.et
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.et
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.j(A.fN("sync*"))}return!1},
bs(a){var t,s,r=this
if(a instanceof A.aQ){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.m(s,r.a)
r.a=t
return 2}else{r.d=J.O(a)
return 2}},
$iB:1}
A.aQ.prototype={
gq(a){return new A.bG(this.a(),this.$ti.i("bG<1>"))}}
A.n.prototype={
gq(a){return new A.a_(a,this.gk(a),A.V(a).i("a_<n.E>"))},
A(a,b){return this.h(a,b)},
L(a,b){return A.d8(a,b,null,A.V(a).i("n.E"))},
a_(a,b){return new A.W(a,A.V(a).i("@<n.E>").D(b).i("W<1,2>"))},
aF(a,b,c,d){var t,s,r=A.V(a)
r.i("n.E?").a(d)
t=d==null?r.i("n.E").a(d):d
A.aJ(b,c,this.gk(a))
for(s=b;s<c;++s)this.p(a,s,t)},
G(a,b,c,d,e){var t,s,r,q,p
A.V(a).i("f<n.E>").a(d)
A.aJ(b,c,this.gk(a))
t=c-b
if(t===0)return
A.ab(e,"skipCount")
if(u.j.b(d)){s=e
r=d}else{r=J.dE(d,e).aJ(0,!1)
s=0}if(s+t>r.length)throw A.j(A.eb())
if(s<b)for(q=t-1;q>=0;--q){p=s+q
if(!(p<r.length))return A.a(r,p)
this.p(a,b+q,r[p])}else for(q=0;q<t;++q){p=s+q
if(!(p<r.length))return A.a(r,p)
this.p(a,b+q,r[p])}},
X(a,b,c,d){return this.G(a,b,c,d,0)},
S(a,b){var t
for(t=0;t<this.gk(a);++t)if(J.bR(this.h(a,t),b))return t
return-1},
aK(a,b,c){this.X(a,b,b+12,A.V(a).i("f<n.E>").a(c))},
j(a){return A.ec(a,"[","]")}}
A.t.prototype={
J(a,b){var t,s,r,q=A.m(this)
q.i("~(t.K,t.V)").a(b)
for(t=this.gK(),t=t.gq(t),q=q.i("t.V");t.l();){s=t.gn()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gM(){return this.gK().aG(0,new A.d0(this),A.m(this).i("D<t.K,t.V>"))},
v(a){return this.gK().aD(0,a)},
gk(a){var t=this.gK()
return t.gk(t)},
j(a){return A.d1(this)},
$iA:1}
A.d0.prototype={
$1(a){var t=this.a,s=A.m(t)
s.i("t.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("t.V").a(t)
return new A.D(a,t,s.i("D<t.K,t.V>"))},
$S(){return A.m(this.a).i("D<t.K,t.V>(t.K)")}}
A.d2.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.p(a)
s.a=(s.a+=t)+": "
t=A.p(b)
s.a+=t},
$S:7}
A.bM.prototype={}
A.aH.prototype={
h(a,b){return this.a.h(0,b)},
v(a){return this.a.v(a)},
J(a,b){this.a.J(0,this.$ti.i("~(1,2)").a(b))},
gk(a){return this.a.a},
j(a){return A.d1(this.a)},
gM(){var t=this.a
return new A.am(t,t.$ti.i("am<1,2>"))},
$iA:1}
A.bw.prototype={}
A.aR.prototype={}
A.cm.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.b2(b):t}},
gk(a){return this.b==null?this.c.a:this.Y().length},
gK(){if(this.b==null){var t=this.c
return new A.an(t,A.m(t).i("an<1>"))}return new A.cn(this)},
v(a){if(this.b==null)return this.c.v(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
J(a,b){var t,s,r,q,p=this
u.cQ.a(b)
if(p.b==null)return p.c.J(0,b)
t=p.Y()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.dl(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.j(A.aj(p))}},
Y(){var t=u.aL.a(this.c)
if(t==null)t=this.c=A.c(Object.keys(this.a),u.s)
return t},
b2(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.dl(this.a[a])
return this.b[a]=t}}
A.cn.prototype={
gk(a){return this.a.gk(0)},
A(a,b){var t=this.a
if(t.b==null)t=t.gK().A(0,b)
else{t=t.Y()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gq(a){var t=this.a
if(t.b==null){t=t.gK()
t=t.gq(t)}else{t=t.Y()
t=new J.ah(t,t.length,A.S(t).i("ah<1>"))}return t},
aD(a,b){return this.a.v(b)}}
A.bW.prototype={}
A.bY.prototype={}
A.cY.prototype={
bd(a,b){var t=A.hv(a,this.gbe().a)
return t},
gbe(){return B.E}}
A.cZ.prototype={}
A.d3.prototype={
$2(a,b){var t,s,r
u.Q.a(a)
t=this.b
s=this.a
r=(t.a+=s.a)+a.a
t.a=r
t.a=r+": "
r=A.aA(b)
t.a+=r
s.a=", "},
$S:8}
A.r.prototype={}
A.bS.prototype={
j(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.aA(t)
return"Assertion failed"}}
A.bv.prototype={}
A.a5.prototype={
ga4(){return"Invalid argument"+(!this.a?"(s)":"")},
ga3(){return""},
j(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.p(q),o=t.ga4()+r+p
if(!t.a)return o
return o+t.ga3()+": "+A.aA(t.gag())},
gag(){return this.b}}
A.bo.prototype={
gag(){return A.bO(this.b)},
ga4(){return"RangeError"},
ga3(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.p(r):""
else if(r==null)t=": Not greater than or equal to "+A.p(s)
else if(r>s)t=": Not in inclusive range "+A.p(s)+".."+A.p(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.p(s)
return t}}
A.c2.prototype={
gag(){return A.a2(this.b)},
ga4(){return"RangeError"},
ga3(){if(A.a2(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gk(a){return this.f}}
A.c9.prototype={
j(a){var t,s,r,q,p,o,n,m,l=this,k={},j=new A.bt("")
k.a=""
t=l.c
for(s=t.length,r=0,q="",p="";r<s;++r,p=", "){o=t[r]
j.a=q+p
q=A.aA(o)
q=j.a+=q
k.a=", "}l.d.J(0,new A.d3(k,j))
n=A.aA(l.a)
m=j.j(0)
return"NoSuchMethodError: method not found: '"+l.b.a+"'\nReceiver: "+n+"\nArguments: ["+m+"]"}}
A.bx.prototype={
j(a){return"Unsupported operation: "+this.a}}
A.cg.prototype={
j(a){return"UnimplementedError: "+this.a}}
A.aK.prototype={
j(a){return"Bad state: "+this.a}}
A.bX.prototype={
j(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.aA(t)+"."}}
A.bs.prototype={
j(a){return"Stack Overflow"},
$ir:1}
A.cW.prototype={
j(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.f.prototype={
a_(a,b){return A.cq(this,A.m(this).i("f.E"),b)},
aG(a,b,c){var t=A.m(this)
return A.fB(this,t.D(c).i("1(f.E)").a(b),t.i("f.E"),c)},
aJ(a,b){var t=A.bb(this,A.m(this).i("f.E"))
t.$flags=1
return t},
gk(a){var t,s=this.gq(this)
for(t=0;s.l();)++t
return t},
L(a,b){return A.fM(this,b,A.m(this).i("f.E"))},
A(a,b){var t,s
A.ab(b,"index")
t=this.gq(this)
for(s=b;t.l();){if(s===0)return t.gn();--s}throw A.j(A.dI(b,b-s,this,"index"))},
j(a){return A.fw(this,"(",")")}}
A.D.prototype={
j(a){return"MapEntry("+A.p(this.a)+": "+A.p(this.b)+")"}}
A.bm.prototype={
gt(a){return A.o.prototype.gt.call(this,0)},
j(a){return"null"}}
A.o.prototype={$io:1,
O(a,b){return this===b},
gt(a){return A.cb(this)},
j(a){return"Instance of '"+A.cc(this)+"'"},
aH(a,b){throw A.j(A.eg(this,u.A.a(b)))},
gB(a){return A.hH(this)},
toString(){return this.j(this)}}
A.bt.prototype={
gk(a){return this.a.length},
j(a){var t=this.a
return t.charCodeAt(0)==0?t:t}}
A.aN.prototype={}
A.cs.prototype={}
A.ct.prototype={
$1(a){var t,s=A.c([],u.n)
for(t=J.O(u.j.a(this.a.h(0,a)));t.l();)s.push(A.dk(t.gn())/100)
return new Float32Array(A.T(s))},
$S:9}
A.c_.prototype={
bb(a,b){var t,s,r,q,p,o,n,m,l,k=B.b.u(a,0,1)*10,j=Math.min(B.b.bh(k),9),i=k-j
for(t=this.b,s=t.length,r=b.$flags|0,q=this.c,p=q.length,o=0;o<s;++o){n=o*11
if(t[o]===1){if(!(n<p))return A.a(q,n)
m=q[n]}else{m=n+j
if(!(m>=0&&m<p))return A.a(q,m)
l=q[m];++m
if(!(m<p))return A.a(q,m)
l+=(q[m]-l)*i
m=l}r&2&&A.d(b)
if(!(o<400))return A.a(b,o)
b[o]=m}}}
A.cv.prototype={
h(a,b){var t,s
if(this.a.v(b)){t=this.c
s=t.h(0,b)
if(s==null){s=this.ba(b)
t.p(0,b,s)
t=s}else t=s}else t=null
return t},
ba(a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a={},a0=u.a.a(this.a.h(0,a5)),a1=A.a2(a0.h(0,"c")),a2=new Uint8Array(a1),a3=a1*11,a4=new Float32Array(a3)
a.a=A.a2(a0.h(0,"o"))*2
t=new A.cw(a,this)
for(s=0;s<a1;++s){B.a0.p(a2,s,t.$0())
r=s-105
if(s>=51)q=r>=0&&B.c.T(r,9)<3
else q=!0
p=q?0.01:0.0001
o=t.$0()
n=s*11
if(!(n<a3))return A.a(a4,n)
a4[n]=o*p
m=1
for(;;){if(!(m<11&&a2[s]===0))break
l=t.$0()
if(typeof l!=="number")return A.co(l)
o+=l
l=n+m
if(!(l<a3))return A.a(a4,l)
a4[l]=o*p;++m}}a3=u.j
n=u.q
k=J.aY(a3.a(a0.h(0,"w")),n)
l=A.c([],u.U)
for(j=J.O(a3.a(a0.h(0,"s")));j.l();)l.push(J.aY(a3.a(j.gn()),n))
a3=A.bZ(a3.a(a0.h(0,"b")))
n=A.dk(a0.h(0,"y"))
j=A.bO(a0.h(0,"p"))
if(j==null)j=10
i=A.bO(a0.h(0,"z"))
if(i==null)i=1
h=A.bO(a0.h(0,"r"))
if(h==null)h=26
g=A.bO(a0.h(0,"i"))
if(g==null)g=1
f=J.bR(a0.h(0,"l"),1)
e=A.Z(u.S,u.i)
for(d=k.a,c=J.U(d),b=k.$ti.y[1],m=0;m<c.gk(d);m+=2)e.p(0,J.fh(b.a(c.h(d,m))),b.a(c.h(d,m+1)))
return new A.c_(a2,a4,l,a3,n,j,i,h,g,f,e)}}
A.cw.prototype={
$0(){var t=this.a,s=this.b.b.getInt16(t.a,!0)
t.a+=2
return s},
$S:10}
A.cu.prototype={}
A.cV.prototype={}
A.db.prototype={}
A.R.prototype={}
A.Q.prototype={}
A.cx.prototype={
bo(a,b,c,d,e,f,g,h,i){var t,s,r,q,p,o,n=this
u.bS.a(h)
t=n.b.h(0,a)
if(t==null)return null
t.bb(b,n.d)
s=n.c
s.ax=0
r=A.c([],u.h)
q=A.c([],u.J)
n.b1(d,h==null?t.Q:h,r,q)
p=s.ax
n.b7(t,d,r,q)
s=i==null?t.f:i
o=t.r
return n.aZ(t,s,o,c,e,d,g,1.06,f,r,q,p)},
aa(a){var t,s=this.e
s===$&&A.e_()
t=this.a.a
t=s.h(0,t.S(t,a))
return t==null?0:t},
b1(a5,a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
u.B.a(a6)
u.H.a(a7)
u.p.a(a8)
a4.e=a6
t=a4.d
s=a4.a.f
if(!(a5<s.length))return A.a(s,a5)
r=s[a5]
A.b4(t,51)
A.b4(t,57)
A.b4(t,63)
A.c0(t,54,51)
A.c0(t,60,57)
A.c0(t,66,63)
s=a4.f
A.dG(s,t,54,51)
q=a4.r
A.dG(q,t,60,57)
A.dG(a4.w,t,66,63)
for(p=a4.x,o=a4.y,n=a4.z,m=a4.Q,l=a4.as,k=a4.at,j=0;j<2;++j){i=j*3
h=15+i
g=j*9
f=69+g
a4.V(p[j],9+i,h,f)
e=21+i
a4.V(o[j],h,e,f+3)
a4.aP(n[j],e,f+6,o[j])
f=33+i
g=87+g
a4.V(m[j],27+i,f,g)
e=39+i
a4.V(l[j],f,e,g+3)
a4.V(k[j],e,45+i,g+6)}i=r.h(0,"torso")
i.toString
a4.b9(i,a7)
i=r.h(0,"head")
i.toString
a4.aY(i,a7)
i=r.h(0,"neck")
i.toString
a4.b0(i,a7)
for(j=0;j<2;++j){i=n[j]
h=i[3]
g=o[j]
f=g[3]
e=i[4]
d=g[4]
i=i[5]
g=g[5]
c=r.h(0,"upper")
c.toString
b=3+j
a4.P(c,p[j],b,a7)
c=r.h(0,"fore")
c.toString
a=5+j
a4.P(c,o[j],a,a7)
c=r.h(0,h*f+e*d+i*g>0.999?"fist":"palm")
c.toString
a4.P(c,n[j],7+j,a7)
c=r.h(0,"thigh"+j)
c.toString
a0=9+j
a4.P(c,m[j],a0,a7)
c=r.h(0,"shin")
c.toString
a1=11+j
a4.P(c,l[j],a1,a7)
c=r.h(0,"shoe")
c.toString
a2=13+j
a4.P(c,k[j],a2,a7)
c=j*3
a3=15+c
a4.U(a8,9+c,a3,2.7,b)
a4.U(a8,a3,21+c,1.8,a)
a=33+c
a4.U(a8,27+c,a,3.9,a0)
a0=39+c
a4.U(a8,a,a0,2.2,a1)
a4.U(a8,a0,45+c,1.6,a2)}p=new A.cN(t,a8)
p.$6(0,51,s,1,2.2,4.6)
p.$6(3,57,q,12,1.6,4.4)
p.$6(3,57,q,22,3.6,4.9)
q=t[6]
p=t[7]
s=t[8]
B.a.m(a8,new A.Q(q,p-0.1,s,q,p,s,4.1,1))},
V(a,b,c,d){var t,s,r,q,p,o=this.d
for(t=a.$flags|0,s=0;s<3;++s){r=b+s
if(!(r<400))return A.a(o,r)
q=o[r]
t&2&&A.d(a)
if(!(s<12))return A.a(a,s)
a[s]=q
q=3+s
p=c+s
if(!(p<400))return A.a(o,p)
p=o[p]
r=o[r]
if(!(q<12))return A.a(a,q)
a[q]=p-r
r=6+s
p=d+s
if(!(p<400))return A.a(o,p)
p=o[p]
if(!(r<12))return A.a(a,r)
a[r]=p}A.dH(a)},
aP(a,b,c,d){var t,s,r,q,p=this.d
for(t=a.$flags|0,s=0;s<3;++s){r=b+s
if(!(r<400))return A.a(p,r)
r=p[r]
t&2&&A.d(a)
if(!(s<12))return A.a(a,s)
a[s]=r
r=3+s
q=c+s
if(!(q<400))return A.a(p,q)
q=p[q]
if(!(r<12))return A.a(a,r)
a[r]=q
q=6+s
r=d[q]
if(!(q<12))return A.a(a,q)
a[q]=r}A.dH(a)},
U(a,b,c,d,e){var t,s,r,q,p,o,n
u.p.a(a)
t=this.d
if(!(b<400))return A.a(t,b)
s=t[b]
r=b+1
if(!(r<400))return A.a(t,r)
r=t[r]
q=b+2
if(!(q<400))return A.a(t,q)
q=t[q]
if(!(c<400))return A.a(t,c)
p=t[c]
o=c+1
if(!(o<400))return A.a(t,o)
o=t[o]
n=c+2
if(!(n<400))return A.a(t,n)
return B.a.m(a,new A.Q(s,r,q,p,o,t[n],d,e))},
am(a){var t,s,r,q,p
u.L.a(a)
for(t=J.U(a),s=0,r=0;r<t.gk(a);r+=2){q=this.e
q===$&&A.e_()
q=q.h(0,t.h(a,r))
if(q==null)q=0
p=q*t.h(a,r+1)/100
if(p>s)s=p}return s},
b9(c1,c2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this
u.H.a(c2)
t=c0.c
s=c0.d
r=t.ax
for(q=c1.c,p=q.length,o=c0.Q,n=c1.a,m=n.length,l=c1.b,k=l.length,j=t.a,i=t.b,h=t.c,g=t.r,f=c1.e,e=g.$flags|0,d=t.w,c=d.$flags|0,b=t.x,a=b.$flags|0,a0=t.y,a1=a0.$flags|0,a2=c0.x,a3=0;a3<p;++a3){a4=a3*3
if(!(a4<m))return A.a(n,a4)
a5=n[a4]
a6=a4+1
if(!(a6<m))return A.a(n,a6)
a7=n[a6]
a8=a4+2
if(!(a8<m))return A.a(n,a8)
a9=n[a8]
b0=A.u(6,17,a7)
b1=1-b0
b2=t.ax++
if(!(a4<k))return A.a(l,a4)
b3=l[a4]
if(!(a6<k))return A.a(l,a6)
b4=l[a6]
if(!(a8<k))return A.a(l,a8)
b5=new A.cQ(c0,b1,s,a5,a7,a9,b0)
b6=new A.cR(c0,b1,b3,s,b4,l[a8],b0)
B.e.p(j,b2,b5.$1(0))
B.e.p(i,b2,b5.$1(1))
B.e.p(h,b2,b5.$1(2))
c0.W(b2,b6.$1(0),b6.$1(1),b6.$1(2))
if(!(a3<f.length))return A.a(f,a3)
a8=c0.am(f[a3])
e&2&&A.d(g)
if(!(b2<16e3))return A.a(g,b2)
g[b2]=a8
a8=q[a3]
c&2&&A.d(d)
d[b2]=a8
a&2&&A.d(b)
b[b2]=0
a1&2&&A.d(a0)
a0[b2]=0
if(a7>12){for(b7=0;b7<2;++b7){b8=a2[b7]
b9=c0.Z(b2,b8)
if(b9<13)c0.H(b2,b8,"upper",2+-1.88*A.u(4,9.5,b9))}if(a7>26)c0.ao(b2,2.4)}else for(b7=0;b7<2;++b7){b8=o[b7]
b9=c0.Z(b2,b8)
if(b9<16)c0.H(b2,b8,"thigh",2.4+-2.25*A.u(6,13,b9))}}B.a.m(c2,new A.R(r,0,c1.d,c1.f))},
aY(b6,b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this
u.H.a(b7)
t=b5.c
s=b5.d
r=t.ax
for(q=b6.c.length,p=b6.a,o=p.length,n=b6.b,m=n.length,l=t.a,k=b5.w,j=l.$flags|0,i=t.b,h=i.$flags|0,g=t.c,f=g.$flags|0,e=t.r,d=e.$flags|0,c=t.w,b=c.$flags|0,a=t.x,a0=a.$flags|0,a1=t.y,a2=a1.$flags|0,a3=0;a3<q;++a3){a4=a3*3
if(!(a4<o))return A.a(p,a4)
a5=p[a4]
a6=a4+1
if(!(a6<o))return A.a(p,a6)
a7=p[a6]
a8=a4+2
if(!(a8<o))return A.a(p,a8)
a9=p[a8]
b0=t.ax++
if(!(a4<m))return A.a(n,a4)
b1=n[a4]
if(!(a6<m))return A.a(n,a6)
b2=n[a6]
if(!(a8<m))return A.a(n,a8)
b3=n[a8]
a8=s[6]
a6=k[0]
a4=s[63]
b4=s[66]
j&2&&A.d(l)
if(!(b0<16e3))return A.a(l,b0)
l[b0]=a8+a6*a5+a4*a7+b4*a9
b4=s[7]
a4=k[1]
a6=s[64]
a8=s[67]
h&2&&A.d(i)
i[b0]=b4+a4*a5+a6*a7+a8*a9
a8=s[8]
a6=k[2]
a4=s[65]
b4=s[68]
f&2&&A.d(g)
g[b0]=a8+a6*a5+a4*a7+b4*a9
b5.W(b0,k[0]*b1+s[63]*b2+s[66]*b3,k[1]*b1+s[64]*b2+s[67]*b3,k[2]*b1+s[65]*b2+s[68]*b3)
d&2&&A.d(e)
e[b0]=0
b&2&&A.d(c)
c[b0]=0
a0&2&&A.d(a)
a[b0]=0
a2&2&&A.d(a1)
a1[b0]=1
if(a7<1)b5.ao(b0,0.8)}B.a.m(b7,new A.R(r,0,b6.d,b6.f))},
b0(c1,c2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this
u.H.a(c2)
t=c0.c
s=t.ax
r=c0.ax
q=r[4]-r[0]
p=r[5]-r[1]
o=r[6]-r[2]
n=Math.sqrt(q*q+p*p+o*o)
m=new Float64Array(12)
m[0]=r[0]
m[1]=r[1]
m[2]=r[2]
m[3]=q
m[4]=p
m[5]=o
l=c0.d
m[6]=l[60]
m[7]=l[61]
m[8]=l[62]
A.dH(m)
k=c0.aa("neck")
for(l=c1.c.length,j=c1.a,i=j.length,h=t.a,g=h.$flags|0,f=t.b,e=f.$flags|0,d=t.c,c=d.$flags|0,b=c1.b,a=b.length,a0=t.r,a1=a0.$flags|0,a2=t.w,a3=a2.$flags|0,a4=t.x,a5=a4.$flags|0,a6=t.y,a7=a6.$flags|0,a8=0;a8<l;++a8){a9=a8*3
if(!(a9<i))return A.a(j,a9)
b0=j[a9]
b1=r[3]
b2=b1+(r[7]-b1)*b0
b1=a9+1
if(!(b1<i))return A.a(j,b1)
b3=j[b1]*b2
a9+=2
if(!(a9<i))return A.a(j,a9)
b4=j[a9]*b2
b5=t.ax++
b6=m[0]
b7=m[3]
b8=m[6]
b9=m[9]
g&2&&A.d(h)
if(!(b5<16e3))return A.a(h,b5)
h[b5]=b6+b7*b0*n+b8*b3+b9*b4
b9=m[1]
b8=m[4]
b7=m[7]
b6=m[10]
e&2&&A.d(f)
f[b5]=b9+b8*b0*n+b7*b3+b6*b4
b6=m[2]
b7=m[5]
b8=m[8]
b9=m[11]
c&2&&A.d(d)
d[b5]=b6+b7*b0*n+b8*b3+b9*b4
b9=m[6]
if(!(b1<a))return A.a(b,b1)
b1=b[b1]
b8=m[9]
if(!(a9<a))return A.a(b,a9)
a9=b[a9]
c0.W(b5,b9*b1+b8*a9,m[7]*b1+m[10]*a9,m[8]*b1+m[11]*a9)
a1&2&&A.d(a0)
a0[b5]=k
a3&2&&A.d(a2)
a2[b5]=0
a5&2&&A.d(a4)
a4[b5]=0
a7&2&&A.d(a6)
a6[b5]=2
c0.a5(b5,2.4)}B.a.m(c2,new A.R(s,0,c1.d,c1.f))},
P(d5,d6,d7,d8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this
u.H.a(d8)
t=d4.c
s=t.ax
r=(d7+1)%2
for(q=d5.c,p=q.length,o=13!==d7,n=11!==d7,m=9!==d7,l=7!==d7,k=5!==d7,j=3!==d7,i=d5.a,h=i.length,g=d5.b,f=g.length,e=t.a,d=e.$flags|0,c=t.b,b=c.$flags|0,a=t.c,a0=a.$flags|0,a1=t.r,a2=d5.e,a3=a1.$flags|0,a4=t.w,a5=a4.$flags|0,a6=t.x,a7=a6.$flags|0,a8=t.y,a9=a8.$flags|0,b0=4===d7,b1=6===d7,b2=8===d7,b3=10===d7,b4=12===d7,b5=14===d7,b6=d4.as,b7=d4.Q,b8=d4.at,b9=d4.y,c0=d4.x,c1=d4.z,c2=0;c2<p;++c2){c3=c2*3
if(!(c3<h))return A.a(i,c3)
c4=i[c3]
c5=c3+1
if(!(c5<h))return A.a(i,c5)
c6=i[c5]
c7=c3+2
if(!(c7<h))return A.a(i,c7)
c8=i[c7]
c9=t.ax++
if(!(c3<f))return A.a(g,c3)
d0=g[c3]
if(!(c5<f))return A.a(g,c5)
d1=g[c5]
if(!(c7<f))return A.a(g,c7)
d2=g[c7]
c7=d6[0]
c5=d6[3]
c3=d6[6]
d3=d6[9]
d&2&&A.d(e)
if(!(c9<16e3))return A.a(e,c9)
e[c9]=c7+c5*c4+c3*c6+d3*c8
d3=d6[1]
c3=d6[4]
c5=d6[7]
c7=d6[10]
b&2&&A.d(c)
c[c9]=d3+c3*c4+c5*c6+c7*c8
c7=d6[2]
c5=d6[5]
c3=d6[8]
d3=d6[11]
a0&2&&A.d(a)
a[c9]=c7+c5*c4+c3*c6+d3*c8
d4.W(c9,d6[3]*d0+d6[6]*d1+d6[9]*d2,d6[4]*d0+d6[7]*d1+d6[10]*d2,d6[5]*d0+d6[8]*d1+d6[11]*d2)
if(!(c2<a2.length))return A.a(a2,c2)
d3=d4.am(a2[c2])
a3&2&&A.d(a1)
a1[c9]=d3
d3=q[c2]
a5&2&&A.d(a4)
a4[c9]=d3
a7&2&&A.d(a6)
a6[c9]=0
a9&2&&A.d(a8)
a8[c9]=d7
if(!j||b0){if(c4<10)d4.a5(c9,2+-1.88*A.u(4,9.5,d4.Z(c9,d6)))
if(c4>11)d4.H(c9,b9[r],"fore",0.8)
continue}if(!k||b1){if(c4<5)d4.H(c9,c0[r],"upper",0.8)
if(c4>9.5)d4.H(c9,c1[r],"fist",0.8)
continue}if(!l||b2){d4.H(c9,b9[r],"fore",0.8)
continue}if(!m||b3){if(c4<14)d4.a5(c9,2.4+-2.25*A.u(6,13,d4.Z(c9,d6)))
if(c4>18)d4.H(c9,b6[r],"shin",0.9)
continue}if(!n||b4){if(c4<6)d4.H(c9,b7[r],"thigh",0.9)
if(c4>17)d4.H(c9,b8[r],"shoe",0.3)
continue}if(!o||b5)d4.H(c9,b6[r],"shin",0.3)}B.a.m(d8,new A.R(s,0,d5.d,d5.f))},
W(a,b,c,d){var t=Math.sqrt(b*b+c*c+d*d),s=this.c,r=s.d
r.$flags&2&&A.d(r)
if(!(a<16e3))return A.a(r,a)
r[a]=b/t
r=s.e
r.$flags&2&&A.d(r)
r[a]=c/t
s=s.f
s.$flags&2&&A.d(s)
s[a]=d/t},
Z(a,b){var t,s,r,q=this.c,p=q.a
if(!(a<16e3))return A.a(p,a)
t=p[a]-b[0]
s=q.b[a]-b[1]
r=q.c[a]-b[2]
return Math.sqrt(t*t+s*s+r*r)},
a9(){var t=this,s=$.aX()
t.ay=s[0]
t.ch=s[1]
t.CW=s[2]
t.cx=s[3]},
N(a){var t=this,s=$.aX(),r=s[0],q=t.ay,p=Math.max(a-Math.abs(q-r),0)/a,o=p*0.5
o=q<r?o:1-o
t.ay=Math.min(q,r)-p*p*a*0.25
q=t.ch
t.ch=q+(s[1]-q)*o
q=t.CW
t.CW=q+(s[2]-q)*o
q=t.cx
t.cx=q+(s[3]-q)*o},
H(a,a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c,b=c.a
if(!(a<16e3))return A.a(b,a)
t=b[a]-a0[0]
s=c.b[a]-a0[1]
r=c.c[a]-a0[2]
q=t*a0[3]+s*a0[4]+r*a0[5]
p=t*a0[6]+s*a0[7]+r*a0[8]
o=t*a0[9]+s*a0[10]+r*a0[11]
b=d.a
n=b.b.h(0,a1)
n.toString
m=b.c.h(0,a1)
m.toString
l=$.ft.h(0,a1)
for(k=m.length,j=l!=null,b=b.a,i=0,h=0;h<n.length;++h){A.dF(q,p,o,n[h])
if(j){if(!(h<l.length))return A.a(l,h)
g=l[h]!=null}else g=!1
if(g){if(!(h<l.length))return A.a(l,h)
g=l[h]
g.toString
f=d.e
f===$&&A.e_()
e=f.h(0,b.S(b,g))
if(e==null)e=0
if(e>0)i=Math.max(i,e*(1-A.u(0.2,1.15,$.aX()[0])))}if(h===0)d.a9()
else{g=h-1
if(!(g>=0&&g<k))return A.a(m,g)
d.N(m[g])}}if(a1==="thigh")d.ay=d.ay-0.3*(1-A.u(0.545,0.565,q/23.5))
b=a0[3]
n=d.ch
m=a0[6]
k=d.CW
j=a0[9]
g=d.cx
d.a2(a,a2,b*n+m*k+j*g,a0[4]*n+a0[7]*k+a0[10]*g,a0[5]*n+a0[8]*k+a0[11]*g,i)},
ao(a,b){var t,s,r,q,p,o,n,m=this,l=m.d,k=m.ax
for(t=k.$flags|0,s=0;s<3;++s){r=l[3+s]
q=l[57+s]
t&2&&A.d(k)
if(!(s<8))return A.a(k,s)
k[s]=r+q*28.5
q=4+s
r=l[6+s]
p=l[63+s]
o=l[66+s]
if(!(q<8))return A.a(k,q)
k[q]=r-p*2.6-o*0.5}t&2&&A.d(k)
if(3>=8)return A.a(k,3)
k[3]=3.4
if(7>=8)return A.a(k,7)
k[7]=2.95
t=m.c
r=t.a
if(!(a<16e3))return A.a(r,a)
A.dF(r[a],t.b[a],t.c[a],k)
m.a9()
n=m.aa("neck")
t=m.ch
r=m.CW
q=m.cx
m.a2(a,b,t,r,q,n>0?n*(1-A.u(0.3,1.4,m.ay)):0)},
a5(a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b={},a=c.c,a0=c.d,a1=c.a,a2=a1.d,a3=a.a
if(!(a4<16e3))return A.a(a3,a4)
a3=a3[a4]
t=a3-a0[0]
s=a.b[a4]
r=s-a0[1]
q=a.c[a4]
p=q-a0[2]
o=a3-a0[3]
n=s-a0[4]
m=q-a0[5]
q=new A.cM()
l=q.$5(t,r,p,a0,51)
k=q.$5(o,n,m,a0,57)
j=A.u(6,17,(l+k)*0.5)
i=1-j
s=q.$5(t,r,p,c.f,0)
if(typeof s!=="number")return A.co(s)
a3=q.$5(o,n,m,c.r,0)
if(typeof a3!=="number")return A.co(a3)
h=i*s+j*a3
g=Math.abs(h)
f=i*l+j*k
a3=q.$5(t,r,p,a0,54)
if(typeof a3!=="number")return A.co(a3)
q=q.$5(o,n,m,a0,60)
if(typeof q!=="number")return A.co(q)
e=i*a3+j*q
b.a=0
q=new A.cK(b,c)
a3=a2.h(0,"rib")
a3.toString
A.b3(g,f,e,a3)
c.a9()
a3=a2.h(0,"belly")
a3.toString
A.b3(g,f,e,a3)
c.N(3.5)
a3=a2.h(0,"pelvis")
a3.toString
A.b3(g,f,e,a3)
c.N(2.6)
a3=a2.h(0,"lat")
a3.toString
A.b3(g,f,e,a3)
a3=$.aX()
q.$2("lats",(1-A.u(0.2,1.1,a3[0]))*(1-A.u(-0.4,1.4,e)))
c.N(1.6)
s=a2.h(0,"pec")
s.toString
A.b3(g,f,e,s)
q.$2("chest",(1-A.u(0.3,1.2,a3[0]))*A.u(1,2.4,e))
c.N(1.6)
s=a2.h(0,"glute")
s.toString
A.b3(g,f,e,s)
q.$2("glutes",(1-A.u(0.4,1.4,a3[0]))*(1-A.u(-1.6,-0.4,e)))
c.N(1.3)
A.dF(g,f,e,a1.e)
q.$2("traps",(1-A.u(0.3,1.2,a3[0]))*(1-A.u(-0.2,1.6,e)))
c.N(2.4)
d=c.ch
if(h<0)d=-d
a1=new A.cL(c,i,d,a0,c.CW,c.cx,j)
if(f>4.4&&c.ay<0.7&&a.y[a4]>8){a3=a.w
a3.$flags&2&&A.d(a3)
a3[a4]=0}c.a2(a4,a5,a1.$1(0),a1.$1(1),a1.$1(2),b.a)},
a2(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l,k,j,i=this.c,h=this.ay,g=i.r
if(!(a<16e3))return A.a(g,a)
if(f>g[a]){g.$flags&2&&A.d(g)
g[a]=f}if(h>=b)return
t=Math.max(b-Math.abs(h),0)/b
s=t*0.5
if(h<0)s=1-s
r=t*t*b*0.25-Math.min(h,0)
g=i.d
q=g[a]
p=q+(c-q)*s
q=i.e
o=q[a]
n=o+(d-o)*s
o=i.f
m=o[a]
l=m+(e-m)*s
if(h<-0.35){m=i.x
m.$flags&2&&A.d(m)
m[a]=1}k=Math.sqrt(p*p+n*n+l*l)
if(k<0.000001)return
g.$flags&2&&A.d(g)
g[a]=p/k
q.$flags&2&&A.d(q)
q[a]=n/k
o.$flags&2&&A.d(o)
o[a]=l/k
if(h>-1.5){m=i.a
j=m[a]
g=g[a]
m.$flags&2&&A.d(m)
m[a]=j+g*r
g=i.b
j=g[a]
q=q[a]
g.$flags&2&&A.d(g)
g[a]=j+q*r
q=i.c
j=q[a]
o=o[a]
q.$flags&2&&A.d(q)
q[a]=j+o*r}},
b7(a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this
u.H.a(a4)
u.p.a(a5)
B.a.bc(a1.cy)
t=new Float64Array(12)
s=new A.cO(t,a1.d)
r=new A.cP(t)
A:for(q=a2.d,p=q.length,o=u.n,n=0;n<q.length;q.length===p||(0,A.C)(q),++n){m=q[n]
l=B.b.C(m.h(0,0))
k=B.b.C(m.h(0,1))
switch(l){case 0:s.$1(B.b.C(m.h(0,2)))
a1.aT(r.$3(m.h(0,3),m.h(0,4),m.h(0,5)),r.$4(m.h(0,6),m.h(0,7),m.h(0,8),0),m.h(0,9),m.h(0,10),m.h(0,11),k,a3,a4,a5)
break
case 1:s.$1(B.b.C(m.h(0,2)))
a1.a8(r.$3(m.h(0,3),m.h(0,4),m.h(0,5)),r.$3(m.h(0,6),m.h(0,7),m.h(0,8)),m.h(0,9),m.h(0,10),k,a3,a4,a5)
break
case 3:s.$1(B.b.C(m.h(0,2)))
j=r.$3(m.h(0,3),m.h(0,4),m.h(0,5))
s.$1(B.b.C(m.h(0,7)))
i=r.$3(m.h(0,8),m.h(0,9),m.h(0,10))
h=J.N(i)
g=J.N(j)
f=Math.sqrt(Math.pow(h.h(i,0)-g.h(j,0),2)+Math.pow(h.h(i,1)-g.h(j,1),2)+Math.pow(h.h(i,2)-g.h(j,2),2))
if(f<0.01)continue A
e=m.h(0,6)/f
d=m.h(0,11)/f
c=A.c([],o)
for(b=0;b<3;++b)c.push(g.h(j,b)-(h.h(i,b)-g.h(j,b))*e)
a=A.c([],o)
for(b=0;b<3;++b)a.push(h.h(i,b)+(h.h(i,b)-g.h(j,b))*d)
a1.a8(c,a,m.h(0,12),m.h(0,12),k,a3,a4,a5)
break
case 5:s.$1(B.b.C(m.h(0,2)))
a0=r.$3(0,0,m.h(0,3))
h=J.N(a0)
a1.a8(A.c([h.h(a0,0),0,h.h(a0,2)],o),A.c([h.h(a0,0),h.h(a0,1)+1,h.h(a0,2)],o),m.h(0,4),m.h(0,4),k,a3,a4,a5)
break
case 2:s.$1(B.b.C(m.h(0,2)))
a1.aR(r.$3(m.h(0,3),m.h(0,4),m.h(0,5)),r.$4(m.h(0,6),m.h(0,7),m.h(0,8),0),r.$4(m.h(0,9),m.h(0,10),m.h(0,11),0),m.h(0,12),m.h(0,13),m.h(0,14),m.h(0,15),k,a3,a4)
break
case 4:s.$1(B.b.C(m.h(0,2)))
a1.aQ(r.$3(m.h(0,3),m.h(0,4),m.h(0,5)),m.h(0,6),m.h(0,7),k,a3,a4,a5)
break}}},
aq(a,b,c,d,e,f,g){var t=this.c,s=t.ax++,r=t.a
r.$flags&2&&A.d(r)
if(!(s<16e3))return A.a(r,s)
r[s]=a
r=t.b
r.$flags&2&&A.d(r)
r[s]=b
r=t.c
r.$flags&2&&A.d(r)
r[s]=c
this.W(s,d,e,f)
r=t.r
r.$flags&2&&A.d(r)
r[s]=0
r=t.w
r.$flags&2&&A.d(r)
r[s]=g
r=t.x
r.$flags&2&&A.d(r)
r[s]=0
r=t.y
r.$flags&2&&A.d(r)
r[s]=20
return s},
aw(b4,b5,b6,b7,b8,b9,c0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=u.o
b3.a(b4)
b3.a(b5)
u.I.a(b6)
u.H.a(b9)
t=A.e7(b5)
b3=b5.length
if(1>=b3)return A.a(b5,1)
s=b5[1]
r=t[2]
if(2>=b3)return A.a(b5,2)
b3=b5[2]
q=t[1]
p=t[0]
o=b5[0]
n=[s*r-b3*q,b3*p-o*r,o*q-s*p]
m=this.c.ax
for(b3=b6.length,s=n.length,l=0;r=b6.length,l<r;b6.length===b3||(0,A.C)(b6),++l){k=b6[l]
for(r=J.N(k),j=0;j<b7;++j){i=j/b7*2*3.141592653589793
h=Math.cos(i)
g=Math.sin(i)
q=t[0]
if(0>=s)return A.a(n,0)
f=q*h+n[0]*g
q=t[1]
if(1>=s)return A.a(n,1)
e=q*h+n[1]*g
q=t[2]
if(2>=s)return A.a(n,2)
d=q*h+n[2]*g
if(0>=b4.length)return A.a(b4,0)
q=b4[0]
if(0>=b5.length)return A.a(b5,0)
p=b5[0]
o=r.h(k,0)
c=r.h(k,1)
if(1>=b4.length)return A.a(b4,1)
b=b4[1]
if(1>=b5.length)return A.a(b5,1)
a=b5[1]
a0=r.h(k,0)
a1=r.h(k,1)
if(2>=b4.length)return A.a(b4,2)
a2=b4[2]
if(2>=b5.length)return A.a(b5,2)
a3=b5[2]
a4=r.h(k,0)
a5=r.h(k,1)
if(0>=b5.length)return A.a(b5,0)
a6=b5[0]
a7=r.h(k,2)
a8=r.h(k,3)
if(1>=b5.length)return A.a(b5,1)
a9=b5[1]
b0=r.h(k,2)
b1=r.h(k,3)
if(2>=b5.length)return A.a(b5,2)
this.aq(q+p*o+f*c,b+a*a0+e*a1,a2+a3*a4+d*a5,a6*a7+f*a8,a9*b0+e*b1,b5[2]*r.h(k,2)+d*r.h(k,3),b8)}}b2=A.fs(r,b7)
B.a.m(b9,new A.R(m,c0,b2.a,b2.b))},
av(a,b,c,d,e,f){return this.aw(a,b,c,d,e,f,0)},
aT(a,b,c,d,e,f,g,h,a0){var t,s,r,q,p,o,n,m,l,k,j,i=u.o
i.a(a)
i.a(b)
u.H.a(h)
u.p.a(a0)
if(d>4)t=g===0?32:16
else if(d>1.2){i=g===0?16:9
t=i}else{i=g===0?9:6
t=i}e=Math.min(e,Math.min(c,d)*0.8)
i=2*c
s=Math.max(1,B.b.ac(i/6))
if(d>6)r=A.c([0.02,0.35,0.7],u.n)
else{q=u.n
r=d>1.5?A.c([0.02,0.5],q):A.c([0.02],q)}q=A.c([],u.b)
for(p=r.length,o=-c,n=d-e,m=u.n,l=0;l<r.length;r.length===p||(0,A.C)(r),++l)q.push(A.c([o,n*r[l],-1,0],m))
q.push(A.c([o,n,-1,0],m))
q.push(A.c([o,n,-1,0.05],m))
p=e*0.3
k=d-p
q.push(A.c([o+p,k,-0.7,0.7],m))
o+=e
q.push(A.c([o,d,0,1],m))
for(i-=2*e,j=1;j<s;++j)q.push(A.c([o+i*j/s,d,0,1],m))
q.push(A.c([c-e,d,0,1],m))
q.push(A.c([c-p,k,0.7,0.7],m))
q.push(A.c([c,n,1,0.05],m))
q.push(A.c([c,n,1,0],m))
for(i=A.S(r).i("bp<1>"),p=new A.bp(r,i),p=new A.a_(p,p.gk(0),i.i("a_<y.E>")),i=i.i("y.E");p.l();){o=p.d
q.push(A.c([c,n*(o==null?i.a(o):o),1,0],m))}this.aw(a,b,q,t,f,h,c<0.6?1.5:0)
if(d>2.2)B.a.m(this.cy,A.eo(a,b,A.e7(b),c,d,d,!0))
else if(d>0.8){i=a.length
if(0>=i)return A.a(a,0)
q=a[0]
p=b.length
if(0>=p)return A.a(b,0)
o=b[0]*c
if(1>=i)return A.a(a,1)
n=a[1]
if(1>=p)return A.a(b,1)
m=b[1]*c
if(2>=i)return A.a(a,2)
i=a[2]
if(2>=p)return A.a(b,2)
p=b[2]*c
B.a.m(a0,new A.Q(q-o,n-m,i-p,q+o,n+m,i+p,d,20))}},
a8(a,b,c,d,e,f,g,h){var t,s,r,q,p,o,n,m,l,k,j=u.o
j.a(a)
j.a(b)
u.H.a(g)
u.p.a(h)
j=b.length
if(0>=j)return A.a(b,0)
t=b[0]
s=a.length
if(0>=s)return A.a(a,0)
r=a[0]
if(1>=j)return A.a(b,1)
q=b[1]
if(1>=s)return A.a(a,1)
p=a[1]
if(2>=j)return A.a(b,2)
j=b[2]
if(2>=s)return A.a(a,2)
o=[t-r,q-p,j-a[2]]
j=o.length
if(0>=j)return A.a(o,0)
p=o[0]
if(1>=j)return A.a(o,1)
q=o[1]
if(2>=j)return A.a(o,2)
j=o[2]
n=Math.sqrt(p*p+q*q+j*j)
if(n<0.001)return
t=u.n
m=A.c([p/n,q/n,j/n],t)
l=Math.max(1,B.b.ac(n/5))
j=-c
j=A.c([A.c([j,0.02,-1,0],t),A.c([j*0.7,c*0.7,-0.7,0.7],t)],u.b)
for(s=d-c,k=0;k<=l;++k)j.push(A.c([n*k/l,c+s*k/l,0,1],t))
s=d*0.7
j.push(A.c([n+s,s,0.7,0.7],t))
j.push(A.c([n+d,0.02,1,0],t))
if(c>1.4)t=f===0?14:8
else t=f===0?8:5
this.av(a,m,j,t,e,g)
if(c>0.7){j=a.length
if(0>=j)return A.a(a,0)
t=a[0]
if(1>=j)return A.a(a,1)
s=a[1]
if(2>=j)return A.a(a,2)
j=a[2]
r=b.length
if(0>=r)return A.a(b,0)
q=b[0]
if(1>=r)return A.a(b,1)
p=b[1]
if(2>=r)return A.a(b,2)
B.a.m(h,new A.Q(t,s,j,q,p,b[2],c,20))}},
aQ(a,b,c,d,e,f,g){var t,s,r,q,p
u.o.a(a)
u.H.a(f)
u.p.a(g)
t=e===0
if(t)s=b>8?18:12
else s=8
r=A.c([],u.b)
for(q=0;q<=s;++q)r.push(new A.cy(q,s,c,b).$0())
if(t)t=b>8?28:18
else t=12
this.av(a,B.m,r,t,d,f)
t=a.length
if(0>=t)return A.a(a,0)
r=a[0]
if(1>=t)return A.a(a,1)
p=a[1]
if(2>=t)return A.a(a,2)
t=a[2]
B.a.m(g,new A.Q(r,p-0.05,t,r,p,t,Math.min(b,c),20))},
aR(a,b,c,d,e,f,g,h,i,j){var t,s,r,q,p,o,n,m={}
m.a=g
t=u.o
t.a(a)
t.a(b)
t.a(c)
u.H.a(j)
t=b.length
if(1>=t)return A.a(b,1)
s=b[1]
if(2>=c.length)return A.a(c,2)
r=c[2]
if(2>=t)return A.a(b,2)
t=b[2]
q=c[1]
p=c[0]
o=b[0]
n=A.c([s*r-t*q,t*p-o*r,o*q-s*p],u.n)
m.a=Math.min(g,Math.min(d,Math.min(e,f))*0.9)
m=new A.cz(m,this,i===0?5:9,a,h,j)
t=new A.cC()
m.$6(b,c,n,d,e,f)
m.$6(t.$1(b),n,c,d,f,e)
m.$6(c,n,b,e,f,d)
m.$6(t.$1(c),b,n,e,d,f)
m.$6(n,b,c,f,d,e)
m.$6(t.$1(n),c,b,f,e,d)
B.a.m(this.cy,A.eo(a,b,c,d,e,f,!1))},
aW(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h={},g=this.c,f=Math.max(c,1),e=Math.max(1/c,1)
h.a=1e9
h.b=-1e9
h.c=1e9
h.d=-1e9
t=new A.cD(h,g)
s=-f
r=-e
t.$6(0,a,s,r,f,e)
q=h.b
p=h.a
o=h.d
n=h.c
m=Math.max(q-p,o-n)*0.22
t.$6(a,b,Math.max(p-m,s),Math.max(n-m,r),Math.min(q+m,f),Math.min(o+m,e))
o=h.b
q=h.a
r=h.d
n=h.c
l=Math.min(Math.min(f*1.86/(o-q),e*1.86/(r-n)),1.6)
if(l<=1)return
k=(q+o)/2
j=(n+r)/2
for(s=g.ax,r=g.z,q=r.$flags|0,p=g.Q,o=p.$flags|0,i=0;i<s;++i){if(!(i<16e3))return A.a(r,i)
n=r[i]
q&2&&A.d(r)
r[i]=(n-k)*l
n=p[i]
o&2&&A.d(p)
p[i]=(n-j)*l}},
aZ(o2,o3,o4,o5,o6,o7,o8,o9,p0,p1,p2,p3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0="The number of bytes to view must be a multiple of 4",o1={}
u.H.a(p1)
u.p.a(p2)
t=this.c
s=o3*3.141592653589793/180
r=o4*3.141592653589793/180
q=Math.sin(s)*Math.cos(r)
p=Math.sin(r)
o=Math.cos(s)*Math.cos(r)
n=-q
m=-p
l=-o
k=Math.sqrt(l*l+n*n)
j=-l/k
i=n/k
h=-i
g=h*m
f=i*n-j*l
e=j*m
d=o2.e
c=d.length
if(0>=c)return A.a(d,0)
b=d[0]
if(3>=c)return A.a(d,3)
a=d[3]
a0=(b+a)/2
a1=d[1]
if(4>=c)return A.a(d,4)
a2=d[4]
a3=(a1+a2)/2
a4=d[2]
if(5>=c)return A.a(d,5)
c=d[5]
a5=(a4+c)/2
for(a6=0,a7=0,a8=0;a8<8;++a8){a9=((a8&1)===0?b:a)-a0
b0=(a8&2)===0?a1:a2
b1=((a8&4)===0?a4:c)-a5
a6=Math.max(a6,Math.abs(a9*j+b1*i))
a7=Math.max(a7,Math.abs(a9*g+(b0-a3)*f+b1*e))}c=Math.max(o5,1)
b=Math.max(1/o5,1)
b2=330/(Math.max(Math.max(a6*0.9/c,a7*0.96/b),o2.x)*o9/o2.w)
b3=a0+q*330
b4=a3+p*330
b5=a5+o*330
b6=o1.a=0.42+j*0.1-n*0.42
b7=o1.b=0.86-m*0.42
b8=o1.c=0.3+i*0.1-l*0.42
b9=Math.sqrt(b6*b6+b7*b7+b8*b8)
o1.a/=b9
o1.b/=b9
o1.c/=b9
c0=-j*0.8+n*0.35
c1=0.35+m*0.35
c2=h*0.8+l*0.35
c3=Math.sqrt(c0*c0+c1*c1+c2*c2)
c0/=c3
c1/=c3
c2/=c3
c4=o7===0?40:22
c5=t.ax
c6=Math.max(d[3]-d[0],d[5]-d[2])*0.5+34
for(h=t.a,a=h.$flags|0,a1=t.b,a2=a1.$flags|0,a4=t.c,b0=a4.$flags|0,c7=0;c7<=c4;++c7)for(c8=a0+(c7/c4*2-1)*c6,c9=0;c9<=c4;++c9){d0=t.ax++
a&2&&A.d(h)
if(!(d0<16e3))return A.a(h,d0)
h[d0]=c8
a2&2&&A.d(a1)
a1[d0]=0
b0&2&&A.d(a4)
a4[d0]=a5+(c9/c4*2-1)*c6}d1=this.cy
d2=new A.cF(o1,d1)
d3=new A.cJ(o1,p2)
d4=new A.cI(p2,d1)
for(a=t.ax,a2=t.z,b0=a2.$flags|0,c8=t.Q,d0=c8.$flags|0,d5=t.as,d6=d5.$flags|0,d7=0;d7<a;++d7){if(!(d7<16e3))return A.a(h,d7)
d8=h[d7]-b3
d9=a1[d7]-b4
e0=a4[d7]-b5
e1=d8*n+d9*m+e0*l
b0&2&&A.d(a2)
a2[d7]=(d8*j+e0*i)/e1*b2
d0&2&&A.d(c8)
c8[d7]=-(d8*g+d9*f+e0*e)/e1*b2
d6&2&&A.d(d5)
d5[d7]=e1}if(p0)this.aW(p3,c5,o5)
for(e2=1e9,e3=0,d7=0;d7<c5;++d7){if(!(d7<16e3))return A.a(d5,d7)
b1=d5[d7]
if(b1<e2)e2=b1
if(b1>e3)e3=b1}e4=2047/Math.max(e3-e2,0.001)
a=u.t
e5=A.c([],a)
e6=A.c([],a)
e7=new Uint8Array(c5)
e8=new Int32Array(2048)
B.h.aF(e8,0,2048,-1)
e9=A.c([],a)
for(b0=p1.length,d0=t.x,f0=0;f0<p1.length;p1.length===b0||(0,A.C)(p1),++f0){f1=p1[f0]
f2=f1.c
f3=f1.a
d6=f2.length
f4=d6/3|0
f5=new Uint8Array(f4)
f6=new Int32Array(f4)
for(f7=f1.b,c7=0;c7<f4;++c7){f8=c7*3
if(!(f8<d6))return A.a(f2,f8)
f9=f2[f8]+f3
g0=f8+1
if(!(g0<d6))return A.a(f2,g0)
g1=f2[g0]+f3
f8+=2
if(!(f8<d6))return A.a(f2,f8)
g2=f2[f8]+f3
if(!(f9<16e3))return A.a(d0,f9)
f8=d0[f9]
if(!(g1<16e3))return A.a(d0,g1)
g0=d0[g1]
if(!(g2<16e3))return A.a(d0,g2)
if(f8+g0+d0[g2]===3){f5[c7]=2
continue}f8=a2[g1]
g0=a2[f9]
g3=c8[g2]
g4=c8[f9]
if((f8-g0)*(g3-g4)-(a2[g2]-g0)*(c8[g1]-g4)>=0)continue
f5[c7]=1
g5=B.c.u(B.b.C(((d5[f9]+d5[g1]+d5[g2])/3-e2-f7)*e4),0,2047)
f6[c7]=g5
if(!(g5>=0&&g5<2048))return A.a(e8,g5)
B.a.m(e6,e8[g5])
e8[g5]=e5.length/3|0
B.a.E(e5,A.c([f9,g1,g2],a))
if(!(g2<c5))return A.a(e7,g2)
e7[g2]=1
if(!(g1<c5))return A.a(e7,g1)
e7[g1]=1
if(!(f9<c5))return A.a(e7,f9)
e7[f9]=1}g6=f1.d
for(d6=g6.length,c7=0;c7<d6;c7+=4){f7=c7+2
if(!(f7<d6))return A.a(g6,f7)
g7=g6[f7]
f7=c7+3
if(!(f7<d6))return A.a(g6,f7)
g2=g6[f7]
if(!(g7>=0&&g7<f4))return A.a(f5,g7)
g8=f5[g7]
if(g2<0)g9=0
else{if(!(g2<f4))return A.a(f5,g2)
g9=f5[g2]}f7=g8===1
if(f7===(g9===1)||g8===2||g9===2)continue
h0=f7?g7:g2
if(!(h0>=0&&h0<f4))return A.a(f6,h0)
f7=f6[h0]
f8=g6[c7]
g0=c7+1
if(!(g0<d6))return A.a(g6,g0)
g0=g6[g0]
B.a.E(e9,A.c([f7,f8+f3,g0+f3,A.fu(f2,h0,f8,g0)+f3],a))}}h1=c4+1
b0=c4/2|0
h2=new A.cG(c5+b0*h1+b0,h1)
h3=h2.$2(a2,c)
h4=h2.$2(c8,b)
h5=o8.b
h6=o8.c
for(b0=t.at,d0=b0.$flags|0,d5=o8.a,d6=t.w,f7=t.d,f8=t.e,g0=t.f,g3=t.y,g4=t.r,h7=o8.e,h8=o8.d,h9=o8.f,i0=1-h9,i1=c6*0.55,i2=c6*0.98,i3=h3-0.24,i4=h4-0.24,d7=0;i5=t.ax,d7<i5;++d7){i6={}
if(d7<c5&&e7[d7]===0)continue
if(!(d7<16e3))return A.a(h,d7)
a9=h[d7]
i7=a1[d7]
b1=a4[d7]
d8=a9-b3
d9=i7-b4
e0=b1-b5
if(d7>=c5){i8=a9-a0
i9=b1-a5
j0=(1-A.u(i1,i2,Math.sqrt(i8*i8+i9*i9)))*((1-A.u(i3,h3,Math.abs(a2[d7])/c))*(1-A.u(i4,h4,Math.abs(c8[d7])/b)))
if(j0<=0){d0&2&&A.d(b0)
b0[d7]=0
continue}i5=d3.$5(a9,0.05,b1,99,6)
j1=d2.$4(a9,0.05,b1,1.2)
j2=Math.min(A.dn(i5),A.dn(j1))
j1=B.c.u(B.b.aI((1-(i0+h9*j2*j2*(3-2*j2))*(0.45+0.55*d4.$7(a9,0.05,b1,0,1,0,99)))*j0*255),0,255)
d0&2&&A.d(b0)
b0[d7]=j1<<24>>>0
continue}j3=f7[d7]
j4=f8[d7]
j5=g0[d7]
j6=Math.sqrt(d8*d8+d9*d9+e0*e0)
j7=d8/j6
j8=d9/j6
j9=e0/j6
k0=j3*o1.a+j4*o1.b+j5*o1.c
k1=Math.max(k0,0)
k2=Math.max(k0*0.6+0.4,0)
k3=Math.pow(1-Math.max(-(j3*j7+j4*j8+j5*j9),0),3)
k4=g3[d7]
k5=d7<p3
k6=d4.$7(a9,i7,b1,j3,j4,j5,k4)
if(k1>0){i5=d3.$5(a9+j3*0.3,i7+j4*0.3,b1+j5*0.3,k4,10)
j1=d2.$4(a9+j3*0.4,i7+j4*0.4,b1+j5*0.4,0.8)
j2=Math.min(A.dn(i5),A.dn(j1))
j2=j2*j2*(3-2*j2)}else j2=1
i6.a=0
k7=22
if(k5){k8=d6[d7]
i5=k8===1
if(i5)k9=h8
else k9=k8===2?h7:h5
if(i5)l0=0.05
else l0=k8===2?0.2:0.13
if(k8>1)l1=0
else{j1=g4[d7]
l1=j1*(i5?0.82:1)}i6.a=l1
h0=l1*0.94
i5=k9[0]
g2=i5+(h6[0]-i5)*h0
i5=k9[1]
l2=i5+(h6[1]-i5)*h0
i5=k9[2]
a8=i5+(h6[2]-i5)*h0}else{l0=0.2
switch(d6[d7]){case 4:g2=0.4
l2=0.39
a8=0.38
l0=0.9
k7=60
break
case 5:g2=0.042
l2=0.04
a8=0.039
l0=0.38
k7=30
break
case 6:g2=0.072
l2=0.066
a8=0.063
k7=14
break
case 7:i5=[h6[0]*0.25+0.15,h6[1]*0.25+0.135,h6[2]*0.25+0.1275,0.3,22]
g2=i5[0]
l2=i5[1]
a8=i5[2]
l0=i5[3]
k7=i5[4]
break
case 8:g2=0.55
l2=0.42
a8=0.3
break
default:g2=0.33
l2=0.25
a8=0.17
l0=0.1}}l3=o1.a-j7
l4=o1.b-j8
l5=o1.c-j9
i5=Math.pow(Math.max((j3*l3+j4*l4+j5*l5)/Math.sqrt(l3*l3+l4*l4+l5*l5),0),k7)
l6=2*(j7*j3+j8*j4+j9*j5)
l7=j7-j3*l6
l8=j8-j4*l6
l9=j9-j5*l6
j1=A.u(0.55,0.95,(l7*0.35+l8*0.8+l9*0.55)/1.032)
m0=A.u(0.75,0.96,(-l7*0.8+l8*0.25-l9*0.5)/0.976)
m1=k2*0.3
m2=Math.max(-j4,0)
m3=k5?0.14*(1-j2)*k2:0
m4=d5?0.3:0.08
m4=new A.cH(i6,(m1*0.24+k1*0.76)*(0.2+0.8*j2)+m1*0,j4*0.5+0.5,k6,m2*0.3*k6,m3,i5*l0*j2,(j1+0.6*m0)*l0*(0.1+0.6*k3)*k6,k3*m4*k6*Math.max(j3*c0+j4*c1+j5*c2+0.45,0))
m0=h6[0]
m5=m4.$8(g2,1.5,0.26,0.5,0.5,0.5,m0*0.65+0.35,m0)
m0=h6[1]
m6=m4.$8(l2,1.425,0.235,0.52,0.17,0.33,m0*0.65+0.252,m0)
m0=h6[2]
m7=m4.$8(a8,1.335,0.225,0.57,0.08,0.25,m0*0.65+0.1925,m0)
m0=$.eX()
m4=B.b.C(B.b.u(m5,0,1)*4096)
j1=m0.length
if(!(m4>=0&&m4<j1))return A.a(m0,m4)
m4=m0[m4]
i5=B.b.C(B.b.u(m6,0,1)*4096)
if(!(i5>=0&&i5<j1))return A.a(m0,i5)
i5=m0[i5]
m2=B.b.C(B.b.u(m7,0,1)*4096)
if(!(m2>=0&&m2<j1))return A.a(m0,m2)
m2=m0[m2]
d0&2&&A.d(b0)
b0[d7]=(m4<<16|i5<<8|m2|4278190080)>>>0}m8=i5+(e9.length/2|0)
h=m8*2
m9=new Float32Array(h)
n0=new Int32Array(m8)
for(d7=0;d7<i5;++d7){c=d7*2
if(!(d7<16e3))return A.a(a2,d7)
b=a2[d7]
if(!(c<h))return A.a(m9,c)
m9[c]=b;++c
b=c8[d7]
if(!(c<h))return A.a(m9,c)
m9[c]=b
b=b0[d7]
if(!(d7<m8))return A.a(n0,d7)
n0[d7]=b}n1=A.c([],a)
n2=A.c([],a)
n3=new Int32Array(2048)
B.h.aF(n3,0,2048,-1)
n4=t.ax
for(c=o6*1.3,c7=0;b=e9.length,c7<b;c7+=4){a1=c7+1
if(!(a1<b))return A.a(e9,a1)
f9=e9[a1]
a1=c7+2
if(!(a1<b))return A.a(e9,a1)
g1=e9[a1]
a1=c7+3
if(!(a1<b))return A.a(e9,a1)
g2=e9[a1]
if(!(g1>=0&&g1<16e3))return A.a(c8,g1)
a1=c8[g1]
if(!(f9>=0&&f9<16e3))return A.a(c8,f9)
j3=-(a1-c8[f9])
j4=a2[g1]-a2[f9]
g7=Math.sqrt(j3*j3+j4*j4)
if(g7<1e-9)continue
if(!(g2>=0&&g2<16e3))return A.a(a2,g2)
b=a2[g2]
a1=a2[f9]
if(j3*(b-a1)+j4*(c8[g2]-c8[f9])>0){j3=-j3
j4=-j4}b=c/g7
j3*=b
j4*=b
b=n4*2
if(!(b<h))return A.a(m9,b)
m9[b]=a1+j3
a1=b+1
a4=c8[f9]
if(!(a1<h))return A.a(m9,a1)
m9[a1]=a4+j4
a4=b0[f9]
if(!(n4<m8))return A.a(n0,n4)
n0[n4]=a4&16777215
a4=b+2
a1=a2[g1]
if(!(a4<h))return A.a(m9,a4)
m9[a4]=a1+j3
b+=3
a1=c8[g1]
if(!(b<h))return A.a(m9,b)
m9[b]=a1+j4
a1=n4+1
b=b0[g1]
if(!(a1<m8))return A.a(n0,a1)
n0[a1]=b&16777215
if(!(c7<e9.length))return A.a(e9,c7)
g5=e9[c7]
if(!(g5>=0&&g5<2048))return A.a(n3,g5)
B.a.m(n2,n3[g5])
n3[g5]=n1.length/6|0
B.a.E(n1,A.c([f9,g1,a1,f9,a1,n4],a))
n4+=2}h=e5.length
c=n1.length
b=c4*c4*6+h+c
n5=new Uint16Array(b)
for(n6=0,c7=0;c7<c4;++c7)for(a=c5+c7*h1,c9=0;c9<c4;++c9){h8=a+c9
if(!(h8<16e3))return A.a(b0,h8)
a1=b0[h8]
a2=h8+1
if(!(a2<16e3))return A.a(b0,a2)
a4=b0[a2]
c8=h8+c4
d0=c8+1
if(!(d0<16e3))return A.a(b0,d0)
d5=b0[d0]
c8+=2
if(!(c8<16e3))return A.a(b0,c8)
if((a1|a4|d5|b0[c8])>>>0===0)continue
n7=n6+1
if(!(n6>=0&&n6<b))return A.a(n5,n6)
n5[n6]=h8
n6=n7+1
if(!(n7>=0&&n7<b))return A.a(n5,n7)
n5[n7]=a2
n7=n6+1
if(!(n6>=0&&n6<b))return A.a(n5,n6)
n5[n6]=c8
n6=n7+1
if(!(n7>=0&&n7<b))return A.a(n5,n7)
n5[n7]=h8
n7=n6+1
if(!(n6>=0&&n6<b))return A.a(n5,n6)
n5[n6]=c8
n6=n7+1
if(!(n7>=0&&n7<b))return A.a(n5,n7)
n5[n7]=d0}for(a=n2.length,a1=e6.length,g5=2047;g5>=0;--g5){f2=e8[g5]
while(f2>=0){n7=n6+1
a2=f2*3
if(!(a2>=0&&a2<h))return A.a(e5,a2)
a4=e5[a2]
if(!(n6>=0&&n6<b))return A.a(n5,n6)
n5[n6]=a4
n6=n7+1
a4=a2+1
if(!(a4<h))return A.a(e5,a4)
a4=e5[a4]
if(!(n7>=0&&n7<b))return A.a(n5,n7)
n5[n7]=a4
n7=n6+1
a2+=2
if(!(a2<h))return A.a(e5,a2)
a2=e5[a2]
if(!(n6>=0&&n6<b))return A.a(n5,n6)
n5[n6]=a2
if(!(f2<a1))return A.a(e6,f2)
f2=e6[f2]
n6=n7}f2=n3[g5]
while(f2>=0){for(a2=f2*6,c7=0;c7<6;++c7,n6=n7){n7=n6+1
a4=a2+c7
if(!(a4>=0&&a4<c))return A.a(n1,a4)
a4=n1[a4]
if(!(n6>=0&&n6<b))return A.a(n5,n6)
n5[n6]=a4}if(!(f2<a))return A.a(n2,f2)
f2=n2[f2]}}n8=m9.BYTES_PER_ELEMENT
n9=A.aJ(0,n4*2,B.c.a1(m9.byteLength,n8))*n8
if(B.c.T(n9,4)!==0)A.aW(A.ax(o0))
h=J.fa(B.Z.gab(m9),m9.byteOffset+0*n8,B.c.F(n9,4))
n8=n0.BYTES_PER_ELEMENT
n9=A.aJ(0,n4,B.c.a1(n0.byteLength,n8))*n8
if(B.c.T(n9,4)!==0)A.aW(A.ax(o0))
c=J.fb(B.h.gab(n0),n0.byteOffset+0*n8,B.c.F(n9,4))
n8=n5.BYTES_PER_ELEMENT
n9=A.aJ(0,n6,B.c.a1(n5.byteLength,n8))*n8
if(B.c.T(n9,2)!==0)A.aW(A.ax("The number of bytes to view must be a multiple of 2"))
return new A.cu(h,c,J.fc(B.a_.gab(n5),n5.byteOffset+0*n8,B.c.F(n9,2)))}}
A.cN.prototype={
$6(a,b,c,d,e,f){var t,s,r,q,p,o=this.a
if(!(a<400))return A.a(o,a)
t=o[a]
if(!(b<400))return A.a(o,b)
s=t+o[b]*d
t=a+1
if(!(t<400))return A.a(o,t)
t=o[t]
r=b+1
if(!(r<400))return A.a(o,r)
q=t+o[r]*d
r=a+2
if(!(r<400))return A.a(o,r)
r=o[r]
t=b+2
if(!(t<400))return A.a(o,t)
p=r+o[t]*d
t=c[0]*e
o=c[1]*e
r=c[2]*e
B.a.m(this.b,new A.Q(s-t,q-o,p-r,s+t,q+o,p+r,f,0))},
$S:11}
A.cQ.prototype={
$1(a){var t,s,r,q,p,o,n=this,m=n.c
if(!(a<400))return A.a(m,a)
t=m[a]
s=n.a
r=s.f
if(!(a<3))return A.a(r,a)
q=n.d
p=n.e
o=n.f
return n.b*(t+r[a]*q+m[51+a]*p+m[54+a]*o)+n.r*(m[3+a]+s.r[a]*q+m[57+a]*p+m[60+a]*o)},
$S:0}
A.cR.prototype={
$1(a){var t,s,r,q,p=this,o=p.a,n=o.f
if(!(a<3))return A.a(n,a)
t=p.c
s=p.d
r=p.e
q=p.f
return p.b*(n[a]*t+s[51+a]*r+s[54+a]*q)+p.r*(o.r[a]*t+s[57+a]*r+s[60+a]*q)},
$S:0}
A.cM.prototype={
$5(a,b,c,d,e){var t,s,r,q=d.length
if(!(e<q))return A.a(d,e)
t=d[e]
s=e+1
if(!(s<q))return A.a(d,s)
s=d[s]
r=e+2
if(!(r<q))return A.a(d,r)
return a*t+b*s+c*d[r]},
$S:12}
A.cK.prototype={
$2(a,b){var t=this.b.aa(a)
if(t>0&&t*b>this.a.a)this.a.a=t*b},
$S:1}
A.cL.prototype={
$1(a){var t,s,r,q,p=this,o=p.a,n=o.f
if(!(a<3))return A.a(n,a)
t=p.c
s=p.d
r=p.e
q=p.f
return p.b*(n[a]*t+s[51+a]*r+s[54+a]*q)+p.r*(o.r[a]*t+s[57+a]*r+s[60+a]*q)},
$S:0}
A.cO.prototype={
$1(a){var t,s,r,q,p,o,n,m,l
if(a===0){B.e.aK(this.a,0,B.S)
return}t=105+(a-1)*9
for(s=this.a,r=this.b,q=s.$flags|0,p=t+3,o=t+6,n=0;n<3;++n){m=t+n
if(!(m>=0&&m<400))return A.a(r,m)
m=r[m]
q&2&&A.d(s)
s[n]=m
m=p+n
if(!(m>=0&&m<400))return A.a(r,m)
s[6+n]=r[m]
m=o+n
if(!(m>=0&&m<400))return A.a(r,m)
s[9+n]=r[m]}A.b4(s,9)
A.c0(s,6,9)
r=s[7]
p=s[11]
o=s[8]
m=s[10]
q&2&&A.d(s)
s[3]=r*p-o*m
q=s[9]
l=s[6]
s[4]=o*q-l*p
s[5]=l*m-r*q},
$S:13}
A.cP.prototype={
$4(a,b,c,d){var t,s,r=A.c([],u.n)
for(t=this.a,s=0;s<3;++s)r.push(t[s]*d+t[3+s]*a+t[6+s]*b+t[9+s]*c)
return r},
$3(a,b,c){return this.$4(a,b,c,1)},
$S:14}
A.cE.prototype={
$0(){var t,s,r,q,p,o,n,m,l=u.t,k=A.c([],l)
for(t=this.a-1,s=this.b,r=0;r<t;++r)for(q=r*s,p=0;p<s;){o=q+p;++p
n=q+p%s
m=n+s
B.a.E(k,A.c([o,n,m,o,m,o+s],l))}return new A.aP(new Uint16Array(A.T(k)),A.dm(k))},
$S:2}
A.cy.prototype={
$0(){var t=this,s=(-89+178*t.a/t.b)*3.141592653589793/180,r=t.c,q=t.d
return A.c([Math.sin(s)*r,Math.cos(s)*q,Math.sin(s)*q,Math.cos(s)*r],u.n)},
$S:15}
A.cz.prototype={
$6(b5,b6,b7,b8,b9,c0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=u.o
b4.a(b5)
b4.a(b6)
b4.a(b7)
b4=b3.a
t=new A.cB(b4,b3.c)
s=t.$1(b9)
r=t.$1(c0)
q=b3.b
p=q.c.ax
for(o=s.length,n=b3.d,m=b3.e,l=0;l<s.length;s.length===o||(0,A.C)(s),++l){k=s[l]
for(j=r.length,i=Math.abs(k),h=J.eP(k),g=0;g<r.length;r.length===j||(0,A.C)(r),++g){f=r[g]
e=Math.max(i-(b9-b4.a),0)
d=h.ga0(k)
c=b4.a
b=e*d/c
c=Math.max(Math.abs(f)-(c0-c),0)
d=J.fe(f)
e=b4.a
a=c*d/e
a0=b8-(Math.max(Math.abs(b),Math.abs(a))>0.5?e*0.3:0)
e=n.length
if(0>=e)return A.a(n,0)
d=n[0]
c=b5.length
if(0>=c)return A.a(b5,0)
a1=b5[0]
a2=b6.length
if(0>=a2)return A.a(b6,0)
a3=b6[0]
a4=b7.length
if(0>=a4)return A.a(b7,0)
a5=b7[0]
if(1>=e)return A.a(n,1)
a6=n[1]
if(1>=c)return A.a(b5,1)
a7=b5[1]
if(1>=a2)return A.a(b6,1)
a8=b6[1]
if(1>=a4)return A.a(b7,1)
a9=b7[1]
if(2>=e)return A.a(n,2)
e=n[2]
if(2>=c)return A.a(b5,2)
c=b5[2]
if(2>=a2)return A.a(b6,2)
a2=b6[2]
if(2>=a4)return A.a(b7,2)
a4=b7[2]
q.aq(d+a1*a0+a3*k+a5*f,a6+a7*a0+a8*k+a9*f,e+c*a0+a2*k+a4*f,a1+(a3*b+a5*a)*1.4,a7+(a8*b+a9*a)*1.4,c+(a2*b+a4*a)*1.4,m)}}b0=J.P(s)
b1=J.P(r)
b4=b0*1000+b1
b2=$.e8.h(0,b4)
if(b2==null){b2=new A.cA(b0,b1).$0()
$.e8.p(0,b4,b2)}B.a.m(b3.f,new A.R(p,0,b2.a,b2.b))},
$S:16}
A.cB.prototype={
$1(a){var t,s,r=2*a,q=this.a,p=Math.max(1,B.b.ac((r-2*q.a)/this.b)),o=-a,n=A.c([o+q.a*0.3],u.n)
for(t=0;t<=p;++t){s=q.a
n.push(o+s+(r-2*s)*t/p)}n.push(a-q.a*0.3)
return n},
$S:17}
A.cA.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k=u.t,j=A.c([],k)
for(t=this.a-1,s=this.b,r=s-1,q=0;q<t;++q)for(p=q*s,o=0;o<r;++o){n=p+o
m=n+s
l=m+1
B.a.E(j,A.c([n,m,l,n,l,n+1],k))}return new A.aP(new Uint16Array(A.T(j)),A.dm(j))},
$S:2}
A.cC.prototype={
$1(a){var t,s,r
u.o.a(a)
t=a.length
if(0>=t)return A.a(a,0)
s=a[0]
if(1>=t)return A.a(a,1)
r=a[1]
if(2>=t)return A.a(a,2)
return A.c([-s,-r,-a[2]],u.n)},
$S:18}
A.cD.prototype={
$6(a,b,c,d,e,f){var t,s,r,q,p,o
for(t=this.b,s=t.z,t=t.Q,r=this.a,q=a;q<b;++q){if(!(q<16e3))return A.a(s,q)
p=B.b.u(s[q],c,e)
o=B.b.u(t[q],d,f)
r.a=Math.min(r.a,p)
r.b=Math.max(r.b,p)
r.c=Math.min(r.c,o)
r.d=Math.max(r.d,o)}},
$S:19}
A.cF.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m=this.b
if(m.length===0)return 1
for(t=this.a,s=d,r=1,q=0;q<9;++q){for(p=m.length,o=1e9,n=0;n<m.length;m.length===p||(0,A.C)(m),++n)o=Math.min(o,m[n].aE(a+t.a*s,b+t.b*s,c+t.c*s))
r=Math.min(r,9*o/s)
if(r<=0||s>90)break
s+=B.b.u(o,0.8,12)}return B.b.u(r,0,1)},
$S:20}
A.cJ.prototype={
$5(b1,b2,b3,b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
for(t=this.b,s=t.length,r=this.a,q=b4!==20,p=1,o=0;o<t.length;t.length===s||(0,A.C)(t),++o){n=t[o]
if(n.w===b4&&q)continue
m=n.a
l=n.d-m
k=n.b
j=n.e-k
i=n.c
h=n.f-i
g=b1-m
f=b2-k
e=b3-i
d=Math.max(l*l+j*j+h*h,0.000001)
i=r.a
k=r.b
m=r.c
c=i*l+k*j+m*h
b=g*l+f*j+e*h
a=g*i+f*k+e*m
a0=d-c*c
a1=a0>0.000001?(b*c-a*d)/a0:0
a2=B.b.u((b+(a1<0?0:a1)*c)/d,0,1)
m=l*a2
k=r.a
i=j*a2
a3=r.b
a4=h*a2
a5=r.c
a1=Math.max(m*k+i*a3+a4*a5-a,0)
if(a1<0.5)continue
a6=g+k*a1-m
a7=f+a3*a1-i
a8=e+a5*a1-a4
m=Math.sqrt(a6*a6+a7*a7+a8*a8)
a9=A.u(1,6,a1)
b0=1-(1-B.b.u(b5*(m-n.r)/a1,-0.4,1))*a9
if(b0<p)p=b0}return B.b.u(p,0,1)},
$S:21}
A.cI.prototype={
$7(a,b,a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
for(t=this.a,s=t.length,r=0,q=0;q<t.length;t.length===s||(0,A.C)(t),++q){p=t[q]
o=p.a
n=p.d-o
m=p.b
l=p.e-m
k=p.c
j=p.f-k
i=B.b.u(((a-o)*n+(b-m)*l+(a0-k)*j)/Math.max(n*n+l*l+j*j,0.000001),0,1)
h=o+n*i-a
g=m+l*i-b
f=k+j*i-a0
e=h*h+g*g+f*f
if(e>400)continue
d=(a1*h+a2*g+a3*f)/Math.sqrt(e)
if(d<=0||p.w===a4)continue
o=p.r
r+=d*Math.min(o*o/e,1)}for(t=this.b,s=t.length,o=a+a1*2.5,m=b+a2*2.5,k=a0+a3*2.5,q=0;q<t.length;t.length===s||(0,A.C)(t),++q){c=t[q].aE(o,m,k)
if(c<2.5)r+=(2.5-Math.max(c,0))*0.22}return 1-Math.min((a2<0.3&&b<14?r+(0.3-a2)*0.5*(1-b/14):r)*0.72,0.8)},
$S:22}
A.cG.prototype={
$2(a,b){var t,s=this.a,r=s+1
if(!(r<16e3))return A.a(a,r)
r=a[r]
if(!(s<16e3))return A.a(a,s)
t=a[s]
s+=this.b
if(!(s<16e3))return A.a(a,s)
return 1-1.4*Math.max(Math.abs(r-t),Math.abs(a[s]-t))/b},
$S:23}
A.cH.prototype={
$8(a,b,c,d,e,f,g,h){var t=this,s=t.d,r=(a*(b*t.b+(c+(d-c)*t.c)*0.66*s+f*t.e+e*t.f)+t.r*b+t.w+g*t.x+h*t.a.a*0.1)*(0.6+0.4*s)
return r*(2.51*r+0.03)/(r*(2.43*r+0.59)+0.14)},
$S:24}
A.cj.prototype={
aE(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.length
if(0>=d)return A.a(e,0)
t=a-e[0]
if(1>=d)return A.a(e,1)
s=b-e[1]
if(2>=d)return A.a(e,2)
r=c-e[2]
e=f.b
d=e.length
if(0>=d)return A.a(e,0)
q=e[0]
if(1>=d)return A.a(e,1)
p=e[1]
if(2>=d)return A.a(e,2)
o=Math.abs(t*q+s*p+r*e[2])-f.e
if(f.w){e=f.c
d=e.length
if(0>=d)return A.a(e,0)
q=e[0]
if(1>=d)return A.a(e,1)
p=e[1]
if(2>=d)return A.a(e,2)
n=t*q+s*p+r*e[2]
e=f.d
m=t*e[0]+s*e[1]+r*e[2]
l=Math.sqrt(n*n+m*m)-f.f
return Math.min(Math.max(o,l),0)+Math.sqrt(Math.pow(Math.max(o,0),2)+Math.pow(Math.max(l,0),2))}e=f.c
d=e.length
if(0>=d)return A.a(e,0)
q=e[0]
if(1>=d)return A.a(e,1)
p=e[1]
if(2>=d)return A.a(e,2)
k=Math.abs(t*q+s*p+r*e[2])-f.f
e=f.d
j=Math.abs(t*e[0]+s*e[1]+r*e[2])-f.r
i=Math.max(o,0)
h=Math.max(k,0)
g=Math.max(j,0)
return Math.min(Math.max(o,Math.max(k,j)),0)+Math.sqrt(i*i+h*h+g*g)}}
A.cr.prototype={}
A.cS.prototype={}
A.cT.prototype={
bp(a){var t,s,r=this.a.b.a
if(r.v(a))return a
t=B.d.S(a,"@")
s=t<0?a:B.d.ai(a,0,t)
return r.v(s)?s:null},
aL(a){var t,s,r,q,p,o=this.bp(a.a)
if(o==null)return null
t=this.a
s=t.b.h(0,o)
s.toString
r=a.b
if(r==null)r=s.y
q=a.c
p=t.bo(o,r,a.d,0,a.e,a.w,B.A,this.b_(s.Q,a.x,a.y),q)
if(p==null)t=null
else{t=q==null?s.f:q
s=new A.cS(p,r,t,s.z)
t=s}return t},
b_(a,b,c){var t,s,r,q
u.B.a(a)
u.c.a(c)
if(!B.q.v(b))return null
t=A.Z(u.S,u.i)
s=new A.cU(this.a.a.a,a,t)
s.$2(b,1)
for(r=c.length,q=0;q<c.length;c.length===r||(0,A.C)(c),++q)s.$2(c[q],0.45)
return t}}
A.cU.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k=A.c([],u.t),j=B.q.h(0,a)
if(j==null)j=B.o
t=j.length
s=this.a
r=0
for(;r<t;++r)k.push(s.S(s,j[r]))
j=k.length
if(j===0)return
for(t=this.b,q=0,r=0;s=k.length,r<s;k.length===j||(0,A.C)(k),++r){p=t.h(0,k[r])
if(p==null)p=0
if(p>q)q=p}for(j=this.c,o=q===0,r=0;r<k.length;k.length===s||(0,A.C)(k),++r){n=k[r]
if(o)p=n===B.a.gbg(k)?1:0
else{m=t.h(0,n)
p=(m==null?0:m)/q}m=p*b
l=j.h(0,n)
if(m>(l==null?0:l))j.p(0,n,m)}},
$S:1}
A.dy.prototype={
$3(a9,b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8
A.x(a9)
A.x(b0)
u.af.a(b1)
t=new A.dz()
s=t.$1(a9)
t=t.$1(b0)
r=A.fC(b1,0,null)
s=A.fp(s)
q=new Float64Array(16e3)
p=new Float64Array(16e3)
o=new Float64Array(16e3)
n=new Float64Array(16e3)
m=new Float64Array(16e3)
l=new Float64Array(16e3)
k=new Float64Array(16e3)
j=new Uint8Array(16e3)
i=new Uint8Array(16e3)
h=new Uint8Array(16e3)
g=new Float64Array(16e3)
f=new Float64Array(16e3)
e=new Float64Array(16e3)
d=new Int32Array(16e3)
c=new Float64Array(400)
b=new Float64Array(3)
a=new Float64Array(3)
a0=new Float64Array(3)
a1=new Float64Array(12)
a2=u.w
a1=A.c([a1,new Float64Array(12)],a2)
a3=new Float64Array(12)
a3=A.c([a3,new Float64Array(12)],a2)
a4=new Float64Array(12)
a4=A.c([a4,new Float64Array(12)],a2)
a5=new Float64Array(12)
a5=A.c([a5,new Float64Array(12)],a2)
a6=new Float64Array(12)
a6=A.c([a6,new Float64Array(12)],a2)
a7=new Float64Array(12)
a2=A.c([a7,new Float64Array(12)],a2)
t=new A.dx(new A.cT(new A.cx(s,new A.cv(t,r,A.Z(u.N,u.G)),new A.db(q,p,o,n,m,l,k,j,i,h,g,f,e,d),c,b,a,a0,a1,a3,a4,a5,a6,a2,new Float64Array(8),A.c([],u.x))))
if(typeof t=="function")A.aW(A.ax("Attempting to rewrap a JS function."))
a8=function(b2,b3,b4){return function(){return b2(b3,Array.prototype.slice.call(arguments,0,Math.min(arguments.length,b4)))}}(A.hb,t,8)
a8[$.dB()]=t
return a8},
$C:"$3",
$R:3,
$S:25}
A.dz.prototype={
$1(a){return u.a.a(B.z.bd(a,null))},
$S:26}
A.dx.prototype={
$8(a,b,c,d,e,f,g,h){var t,s,r,q
A.x(a)
A.dR(b)
A.dR(c)
A.dj(d)
A.dj(e)
A.x(f)
A.x(g)
A.eC(h)
t=b==null?null:b
s=c==null?null:c
r=g.length===0?B.o:A.c(g.split(","),u.s)
q=this.a.aL(new A.cr(a,t,s,d,e,h,f,r))
if(q==null)return null
t=q.a
return{positions:t.a,colors:t.b,indices:t.c,t:q.b,yaw:q.c,loops:q.d}},
$7(a,b,c,d,e,f,g){return this.$8(a,b,c,d,e,f,g,!1)},
$C:"$8",
$R:7,
$D(){return[!1]},
$S:27};(function aliases(){var t=J.a7.prototype
t.aN=t.j
t=A.n.prototype
t.aj=t.G})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.o,null)
r(A.o,[A.dJ,J.c3,A.bq,J.ah,A.f,A.b_,A.r,A.d7,A.a_,A.bc,A.br,A.J,A.ac,A.ar,A.aH,A.b0,A.bB,A.c6,A.a6,A.d9,A.d4,A.de,A.t,A.d_,A.ba,A.b9,A.dh,A.M,A.cl,A.df,A.bG,A.n,A.bM,A.bW,A.bY,A.bs,A.cW,A.D,A.bm,A.bt,A.aN,A.cs,A.c_,A.cv,A.cu,A.cV,A.db,A.R,A.Q,A.cx,A.cj,A.cr,A.cS,A.cT])
r(J.c3,[J.c5,J.b5,J.b7,J.aF,J.aG,J.aD,J.aE])
r(J.b7,[J.a7,J.l,A.a9,A.bj])
r(J.a7,[J.ca,J.ap,J.L])
s(J.c4,A.bq)
s(J.cX,J.l)
r(J.aD,[J.aC,J.b6])
r(A.f,[A.ae,A.k,A.ao,A.a0,A.bA,A.aQ])
r(A.ae,[A.ai,A.bN])
s(A.bz,A.ai)
s(A.by,A.bN)
s(A.W,A.by)
r(A.r,[A.b8,A.bv,A.c7,A.ch,A.cd,A.ck,A.bS,A.a5,A.c9,A.bx,A.cg,A.aK,A.bX])
r(A.k,[A.y,A.an,A.am])
r(A.y,[A.bu,A.bd,A.bp,A.cn])
s(A.b2,A.ao)
s(A.az,A.a0)
s(A.aO,A.ar)
s(A.aP,A.aO)
s(A.aR,A.aH)
s(A.bw,A.aR)
s(A.b1,A.bw)
s(A.ak,A.b0)
r(A.a6,[A.bV,A.bU,A.cf,A.dt,A.dv,A.d0,A.ct,A.cN,A.cQ,A.cR,A.cM,A.cL,A.cO,A.cP,A.cz,A.cB,A.cC,A.cD,A.cF,A.cJ,A.cI,A.cH,A.dy,A.dz,A.dx])
r(A.bV,[A.d5,A.du,A.d2,A.d3,A.cK,A.cG,A.cU])
s(A.bn,A.bv)
r(A.cf,[A.ce,A.ay])
r(A.t,[A.Y,A.cm])
s(A.a8,A.a9)
r(A.bj,[A.c8,A.aI])
r(A.aI,[A.bC,A.bE])
s(A.bD,A.bC)
s(A.bh,A.bD)
s(A.bF,A.bE)
s(A.bi,A.bF)
r(A.bh,[A.be,A.bf])
r(A.bi,[A.bg,A.bk,A.bl])
s(A.bH,A.ck)
s(A.cY,A.bW)
s(A.cZ,A.bY)
r(A.a5,[A.bo,A.c2])
r(A.bU,[A.cw,A.cE,A.cy,A.cA])
t(A.bN,A.n)
t(A.bC,A.n)
t(A.bD,A.J)
t(A.bE,A.n)
t(A.bF,A.J)
t(A.aR,A.bM)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{e:"int",b:"double",E:"num",i:"String",bQ:"bool",bm:"Null",h:"List",o:"Object",A:"Map",v:"JSObject"},mangledNames:{},types:["b(e)","~(i,b)","+(aM,aB)()","~(i,@)","@(@)","@(@,i)","@(i)","~(o?,o?)","~(aL,@)","c1(i)","e()","~(e,e,K,b,b,b)","b(b,b,b,K,e)","~(e)","h<b>(E,E,E[b])","h<b>()","~(h<b>,h<b>,h<b>,b,b,b)","h<b>(b)","h<b>(h<b>)","~(e,e,b,b,b,b)","b(b,b,b,b)","b(b,b,b,e,b)","b(b,b,b,b,b,b,e)","b(K,b)","b(b,b,b,b,b,b,b,b)","L(i,i,a8)","A<i,@>(i)","v?(i,b?,b?,b,b,i,i[bQ])"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.aP&&a.b(c.a)&&b.b(c.b)}}
A.h2(v.typeUniverse,JSON.parse('{"L":"a7","ca":"a7","ap":"a7","i1":"a9","c5":{"bQ":[],"q":[]},"b5":{"q":[]},"b7":{"v":[]},"a7":{"v":[]},"l":{"h":["1"],"k":["1"],"v":[],"f":["1"],"F":["1"]},"c4":{"bq":[]},"cX":{"l":["1"],"h":["1"],"k":["1"],"v":[],"f":["1"],"F":["1"]},"ah":{"B":["1"]},"aD":{"b":[],"E":[]},"aC":{"b":[],"e":[],"E":[],"q":[]},"b6":{"b":[],"E":[],"q":[]},"aE":{"i":[],"eh":[],"F":["@"],"q":[]},"ae":{"f":["2"]},"b_":{"B":["2"]},"ai":{"ae":["1","2"],"f":["2"],"f.E":"2"},"bz":{"ai":["1","2"],"ae":["1","2"],"k":["2"],"f":["2"],"f.E":"2"},"by":{"n":["2"],"h":["2"],"ae":["1","2"],"k":["2"],"f":["2"]},"W":{"by":["1","2"],"n":["2"],"h":["2"],"ae":["1","2"],"k":["2"],"f":["2"],"n.E":"2","f.E":"2"},"b8":{"r":[]},"k":{"f":["1"]},"y":{"k":["1"],"f":["1"]},"bu":{"y":["1"],"k":["1"],"f":["1"],"y.E":"1","f.E":"1"},"a_":{"B":["1"]},"ao":{"f":["2"],"f.E":"2"},"b2":{"ao":["1","2"],"k":["2"],"f":["2"],"f.E":"2"},"bc":{"B":["2"]},"bd":{"y":["2"],"k":["2"],"f":["2"],"y.E":"2","f.E":"2"},"a0":{"f":["1"],"f.E":"1"},"az":{"a0":["1"],"k":["1"],"f":["1"],"f.E":"1"},"br":{"B":["1"]},"bp":{"y":["1"],"k":["1"],"f":["1"],"y.E":"1","f.E":"1"},"ac":{"aL":[]},"aP":{"aO":[],"ar":[]},"b1":{"bw":["1","2"],"aR":["1","2"],"aH":["1","2"],"bM":["1","2"],"A":["1","2"]},"b0":{"A":["1","2"]},"ak":{"b0":["1","2"],"A":["1","2"]},"bA":{"f":["1"],"f.E":"1"},"bB":{"B":["1"]},"c6":{"ea":[]},"bn":{"r":[]},"c7":{"r":[]},"ch":{"r":[]},"a6":{"al":[]},"bU":{"al":[]},"bV":{"al":[]},"cf":{"al":[]},"ce":{"al":[]},"ay":{"al":[]},"cd":{"r":[]},"Y":{"t":["1","2"],"ef":["1","2"],"A":["1","2"],"t.K":"1","t.V":"2"},"an":{"k":["1"],"f":["1"],"f.E":"1"},"ba":{"B":["1"]},"am":{"k":["D<1,2>"],"f":["D<1,2>"],"f.E":"D<1,2>"},"b9":{"B":["D<1,2>"]},"aO":{"ar":[]},"a8":{"a9":[],"v":[],"q":[]},"a9":{"v":[],"q":[]},"bj":{"v":[]},"c8":{"e4":[],"v":[],"q":[]},"aI":{"X":["1"],"v":[],"F":["1"]},"bh":{"n":["b"],"h":["b"],"X":["b"],"k":["b"],"v":[],"F":["b"],"f":["b"],"J":["b"]},"bi":{"n":["e"],"h":["e"],"X":["e"],"k":["e"],"v":[],"F":["e"],"f":["e"],"J":["e"]},"be":{"c1":[],"n":["b"],"h":["b"],"X":["b"],"k":["b"],"v":[],"F":["b"],"f":["b"],"J":["b"],"q":[],"n.E":"b"},"bf":{"K":[],"n":["b"],"h":["b"],"X":["b"],"k":["b"],"v":[],"F":["b"],"f":["b"],"J":["b"],"q":[],"n.E":"b"},"bg":{"aB":[],"n":["e"],"h":["e"],"X":["e"],"k":["e"],"v":[],"F":["e"],"f":["e"],"J":["e"],"q":[],"n.E":"e"},"bk":{"aM":[],"n":["e"],"h":["e"],"X":["e"],"k":["e"],"v":[],"F":["e"],"f":["e"],"J":["e"],"q":[],"n.E":"e"},"bl":{"dO":[],"n":["e"],"h":["e"],"X":["e"],"k":["e"],"v":[],"F":["e"],"f":["e"],"J":["e"],"q":[],"n.E":"e"},"ck":{"r":[]},"bH":{"r":[]},"bG":{"B":["1"]},"aQ":{"f":["1"],"f.E":"1"},"t":{"A":["1","2"]},"aH":{"A":["1","2"]},"bw":{"aR":["1","2"],"aH":["1","2"],"bM":["1","2"],"A":["1","2"]},"cm":{"t":["i","@"],"A":["i","@"],"t.K":"i","t.V":"@"},"cn":{"y":["i"],"k":["i"],"f":["i"],"y.E":"i","f.E":"i"},"b":{"E":[]},"e":{"E":[]},"h":{"k":["1"],"f":["1"]},"i":{"eh":[]},"bS":{"r":[]},"bv":{"r":[]},"a5":{"r":[]},"bo":{"r":[]},"c2":{"r":[]},"c9":{"r":[]},"bx":{"r":[]},"cg":{"r":[]},"aK":{"r":[]},"bX":{"r":[]},"bs":{"r":[]},"dO":{"h":["e"],"k":["e"],"f":["e"]},"aM":{"h":["e"],"k":["e"],"f":["e"]},"aB":{"h":["e"],"k":["e"],"f":["e"]},"c1":{"h":["b"],"k":["b"],"f":["b"]},"K":{"h":["b"],"k":["b"],"f":["b"]}}'))
A.h1(v.typeUniverse,JSON.parse('{"bN":2,"aI":1,"bW":2,"bY":2}'))
var u=(function rtii(){var t=A.ag
return{_:t("b1<aL,@>"),X:t("k<@>"),C:t("r"),G:t("c_"),M:t("K"),Z:t("al"),A:t("ea"),l:t("f<b>"),V:t("f<@>"),Y:t("f<e>"),w:t("l<K>"),b:t("l<h<b>>"),v:t("l<h<e>>"),U:t("l<h<E>>"),k:t("l<A<i,aN>>"),f:t("l<o>"),s:t("l<i>"),J:t("l<Q>"),x:t("l<cj>"),h:t("l<R>"),n:t("l<b>"),r:t("l<@>"),t:t("l<e>"),e:t("F<@>"),T:t("b5"),m:t("v"),g:t("L"),D:t("X<@>"),W:t("Y<aL,@>"),E:t("h<K>"),I:t("h<h<b>>"),c:t("h<i>"),p:t("h<Q>"),H:t("h<R>"),o:t("h<b>"),j:t("h<@>"),L:t("h<e>"),a:t("A<i,@>"),d:t("A<@,@>"),B:t("A<e,b>"),af:t("a8"),P:t("bm"),K:t("o"),cY:t("i2"),F:t("+()"),N:t("i"),Q:t("aL"),R:t("q"),cr:t("ap"),cs:t("aN"),y:t("bQ"),i:t("b"),z:t("@"),S:t("e"),bc:t("e9<bm>?"),aQ:t("v?"),aL:t("h<@>?"),bS:t("A<e,b>?"),O:t("o?"),aD:t("i?"),u:t("bQ?"),dd:t("b?"),a3:t("e?"),ae:t("E?"),q:t("E"),cQ:t("~(i,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.B=J.c3.prototype
B.a=J.l.prototype
B.c=J.aC.prototype
B.b=J.aD.prototype
B.d=J.aE.prototype
B.C=J.L.prototype
B.D=J.b7.prototype
B.Z=A.be.prototype
B.e=A.bf.prototype
B.h=A.bg.prototype
B.a_=A.bk.prototype
B.a0=A.bl.prototype
B.r=J.ca.prototype
B.i=J.ap.prototype
B.j=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.t=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.y=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.u=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.x=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.w=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.v=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.k=function(hooks) { return hooks; }

B.z=new A.cY()
B.f=new A.d7()
B.l=new A.de()
B.R=t([0.4,0.335,0.29],u.n)
B.G=t([0.66,0.155,0.045],u.n)
B.Y=t([0.06,0.055,0.053],u.n)
B.J=t([0.085,0.08,0.077],u.n)
B.A=new A.cV(!0,B.R,B.G,B.Y,B.J,0.72)
B.E=new A.cZ(null)
B.m=t([0,1,0],u.n)
B.F=t([1,0,0],u.n)
B.o=t([],u.s)
B.N=t([],u.t)
B.n=t([],u.r)
B.S=t([0,0,0,1,0,0,0,1,0,0,0,1],u.n)
B.a1={}
B.p=new A.ak(B.a1,[],A.ag("ak<aL,@>"))
B.a2={chest:0,shoulders:1,biceps:2,triceps:3,forearm:4,back:5,trapezius:6,abdomen:7,obliques:8,glutes:9,quads:10,hamstrings:11,calves:12}
B.L=t(["chest"],u.s)
B.M=t(["delt"],u.s)
B.I=t(["biceps"],u.s)
B.X=t(["triceps"],u.s)
B.O=t(["fore"],u.s)
B.T=t(["lats","lowback","traps"],u.s)
B.W=t(["traps","neck"],u.s)
B.H=t(["abs"],u.s)
B.U=t(["obliques"],u.s)
B.P=t(["glutes"],u.s)
B.V=t(["quads"],u.s)
B.Q=t(["hams"],u.s)
B.K=t(["calves"],u.s)
B.q=new A.ak(B.a2,[B.L,B.M,B.I,B.X,B.O,B.T,B.W,B.H,B.U,B.P,B.V,B.Q,B.K],A.ag("ak<i,h<i>>"))
B.a3=new A.ac("call")
B.a4=A.aw("hX")
B.a5=A.aw("e4")
B.a6=A.aw("c1")
B.a7=A.aw("K")
B.a8=A.aw("aB")
B.a9=A.aw("o")
B.aa=A.aw("aM")
B.ab=A.aw("dO")})();(function staticFields(){$.dc=null
$.H=A.c([],u.f)
$.ei=null
$.e2=null
$.e1=null
$.eQ=null
$.eM=null
$.eT=null
$.dq=null
$.dw=null
$.dX=null
$.dd=A.c([],A.ag("l<h<o>?>"))
$.ft=function(){var t=A.ag("l<i?>")
return A.fz(["upper",A.c([null,"biceps","triceps","delt"],t),"fore",A.c(["fore","fore"],u.s),"thigh",A.c([null,"quads","hams"],t),"shin",A.c([null,"calves"],t)],u.N,A.ag("h<i?>"))}()
$.e6=A.Z(u.S,A.ag("+(aM,aB)"))
$.e8=A.Z(u.S,A.ag("+(aM,aB)"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"hZ","eW",()=>A.dr("_$dart_dartClosure"))
t($,"hY","dB",()=>A.dr("_$dart_dartClosure_dartJSInterop"))
t($,"ie","f7",()=>A.c([new J.c4()],A.ag("l<bq>")))
t($,"i3","eY",()=>A.a1(A.da({
toString:function(){return"$receiver$"}})))
t($,"i4","eZ",()=>A.a1(A.da({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"i5","f_",()=>A.a1(A.da(null)))
t($,"i6","f0",()=>A.a1(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"i9","f3",()=>A.a1(A.da(void 0)))
t($,"ia","f4",()=>A.a1(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"i8","f2",()=>A.a1(A.em(null)))
t($,"i7","f1",()=>A.a1(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"ic","f6",()=>A.a1(A.em(void 0)))
t($,"ib","f5",()=>A.a1(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"id","dC",()=>A.eR(B.a9))
t($,"i0","aX",()=>A.fE(4))
t($,"i_","eX",()=>{var s,r=A.c([],u.t)
for(s=0;s<=4096;++s)r.push(B.b.aI(A.hS(s/4096,0.45454545454545453)*255))
return A.fH(r)})})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.a9,ArrayBuffer:A.a8,ArrayBufferView:A.bj,DataView:A.c8,Float32Array:A.be,Float64Array:A.bf,Int32Array:A.bg,Uint16Array:A.bk,Uint8Array:A.bl})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int32Array:true,Uint16Array:true,Uint8Array:false})
A.aI.$nativeSuperclassTag="ArrayBufferView"
A.bC.$nativeSuperclassTag="ArrayBufferView"
A.bD.$nativeSuperclassTag="ArrayBufferView"
A.bh.$nativeSuperclassTag="ArrayBufferView"
A.bE.$nativeSuperclassTag="ArrayBufferView"
A.bF.$nativeSuperclassTag="ArrayBufferView"
A.bi.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$7=function(a,b,c,d,e,f,g){return this(a,b,c,d,e,f,g)}
Function.prototype.$8=function(a,b,c,d,e,f,g,h){return this(a,b,c,d,e,f,g,h)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.hQ
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})();
// The moving, turning figure on an exercise page. tool/site_figures.mjs puts this behind the
// compiled renderer (figure_web.dart) in one file, `go-img/exercises/3d/figure.js`, which a page loads
// when its figure comes near or a small picture is pointed at (partials/figures.js in the site repo):
//
//   <div data-figure data-pause="…" data-play="…" data-hint="…"><img src="…" data-move="squat|quads|glutes,hamstrings"></div>
//   <a …><img src="…" data-move="squat|quads|glutes,hamstrings"></a>       moves while pointed at
//
// The canvas covers the picture once the whole rep is drawn; the picture stays when anything here fails.
(() => {
  const [, base, version] = document.currentScript.src.match(/^(.*\/)[^/?]*(\?.*)?$/);
  const CYCLE = 3000, LOOP = 1500, KEEP = 6;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // The app's rep: rest, go, rest, come back (repPhase in lib/widgets/exercise_figure.dart).
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
  const phase = (c) => (c < 0.15 ? 0 : c < 0.5 ? ease((c - 0.15) / 0.35) : c < 0.65 ? 1 : 1 - ease((c - 0.65) / 0.35));

  /** Where in the cycle the rep stands at [t], on the way there. */
  const cycleAt = (t) => {
    let c = 0.15;
    while (c < 0.5 && phase(c) < t) c += 0.005;
    return c;
  };

  const text = (f) => fetch(base + f + (version ?? '')).then((r) => (r.ok ? r.text() : Promise.reject(new Error(`${f}: ${r.status}`))));
  const figures = new Map(); // a movement's name -> what draws it, the last few kept
  let body;
  function load(move) {
    let figure = figures.get(move);
    figures.delete(move);
    figure ??= Promise.all([(body ??= text('body.json').catch((e) => { body = undefined; throw e; })), text(`m/${move.replace('@', '--')}.json`)]).then(([b, file]) => {
      const m = JSON.parse(file);
      return hadeedFigure(b, JSON.stringify({ [move]: m.move }), Uint8Array.from(atob(m.bin), (c) => c.charCodeAt(0)).buffer);
    });
    figures.set(move, figure);
    figure.catch(() => figures.delete(move)); // one lost download: the next look asks again
    if (figures.size > KEEP) figures.delete(figures.keys().next().value);
    return figure;
  }
  const breath = () => new Promise((r) => requestAnimationFrame(r));
  const el = (tag, name) => Object.assign(document.createElement(tag), { className: name });

  function painter(canvas) {
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) throw new Error('no WebGL');
    const shader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const p = gl.createProgram();
    // Positions run -1..1 over the shorter side, y down; colours arrive as B G R A bytes.
    gl.attachShader(p, shader(gl.VERTEX_SHADER, 'attribute vec2 a;attribute vec4 c;uniform vec2 s;varying vec4 v;void main(){v=vec4(c.bgr*c.a,c.a);gl_Position=vec4(a.x*s.x,-a.y*s.y,0.,1.);}'));
    gl.attachShader(p, shader(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 v;void main(){gl_FragColor=v;}'));
    gl.linkProgram(p);
    gl.useProgram(p);
    const at = gl.getAttribLocation(p, 'a'), col = gl.getAttribLocation(p, 'c'), size = gl.getUniformLocation(p, 's');
    gl.enableVertexAttribArray(at);
    gl.enableVertexAttribArray(col);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const buffers = (pic) => {
      const b = { n: pic.indices.length, x: gl.createBuffer(), c: gl.createBuffer(), i: gl.createBuffer() };
      gl.bindBuffer(gl.ARRAY_BUFFER, b.x);
      gl.bufferData(gl.ARRAY_BUFFER, pic.positions, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, b.c);
      gl.bufferData(gl.ARRAY_BUFFER, pic.colors, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.i);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, pic.indices, gl.STATIC_DRAW);
      return b;
    };
    return {
      buffers,
      free: (b) => [b.x, b.c, b.i].forEach((x) => gl.deleteBuffer(x)),
      show(b) {
        const w = canvas.width, h = canvas.height, s = Math.min(w, h);
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(size, s / w, s / h);
        gl.bindBuffer(gl.ARRAY_BUFFER, b.x);
        gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, b.c);
        gl.vertexAttribPointer(col, 4, gl.UNSIGNED_BYTE, true, 0, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.i);
        gl.drawElements(gl.TRIANGLES, b.n, gl.UNSIGNED_SHORT, 0);
      },
    };
  }

  /** The figure of [img] on [canvas]: draws the rep, plays it, turns it. */
  function player(canvas, img, draw, steps) {
    const [move, primary = '', secondary = ''] = img.dataset.move.split('|');
    const paint = painter(canvas);
    const p = { yaw: null, playing: false, seen: true, held: false, spin: 0 };
    let rep = [], loops = false, clock = 0, last = 0, run = 0, turning = null, awake = false;

    const picture = (t) => {
      const w = canvas.width, h = canvas.height;
      return draw(move, t, p.yaw, w / h, 2 / Math.min(w, h), primary, secondary);
    };
    // the moment on screen: the clock's, or, before the figure ever moved, the picture's own
    const moment = () => (rep.length > 1 ? (loops ? clock : phase(clock)) : null);
    const show = () => {
      if (turning) paint.show(turning);
      else if (rep.length) paint.show(rep[Math.round((moment() ?? 0) * (rep.length - 1))]);
    };
    const live = () => {
      const next = paint.buffers(picture(moment()));
      if (turning) paint.free(turning);
      turning = next;
      show();
    };
    p.fit = () => {
      const r = img.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(r.width * d), h = Math.round(r.height * d);
      if (!w || (canvas.width === w && canvas.height === h)) return false;
      canvas.width = w;
      canvas.height = h;
      return true;
    };
    /** The rep for this angle and size, one picture a frame so that the page never stalls; or just the one moment. */
    p.draw = async (whole) => {
      const mine = ++run, next = [], at = moment();
      if (!whole) next.push(paint.buffers(picture(at)));
      for (let i = 0; whole && i <= steps; i++) {
        const pic = picture(i / steps);
        loops = pic.loops;
        next.push(paint.buffers(pic));
        await breath();
        if (mine !== run) return next.forEach(paint.free);
      }
      rep.forEach(paint.free);
      rep = next;
      if (turning) paint.free(turning);
      turning = null;
      show();
    };
    /** Stands where the picture stands, so the change from one to the other is not seen. */
    p.open = async (whole) => {
      p.fit();
      const first = picture(null);
      if (!first) throw new Error(`no movement ${move}`);
      p.yaw = first.yaw;
      loops = first.loops;
      clock = loops ? first.t : cycleAt(first.t);
      await p.draw(whole);
    };
    const tick = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const turns = p.held || p.spin !== 0;
      if (!p.seen || !(turns || (p.playing && rep.length > 1))) return (awake = false);
      if (p.spin && !p.held) {
        p.yaw += p.spin * dt;
        p.spin *= Math.exp(-dt / 260);
        if (Math.abs(p.spin) < 0.01) p.settle();
      }
      if (p.playing && rep.length > 1 && !turns) clock = (clock + dt / (loops ? LOOP : CYCLE)) % 1;
      if (turns) live();
      else show();
      requestAnimationFrame(tick);
    };
    p.wake = () => {
      if (awake) return;
      awake = true;
      last = performance.now();
      requestAnimationFrame(tick);
    };
    /** The turn is over: the rep is drawn again from here. */
    p.settle = () => {
      p.spin = 0;
      p.draw(p.playing || rep.length > 1).then(p.wake);
    };
    p.hold = () => {
      run++; // a rep being drawn for the old angle is of no use
      p.held = true;
      p.spin = 0;
      p.wake();
    };
    p.live = live;
    p.stop = () => {
      run++;
      p.playing = false;
    };
    p.whole = () => rep.length > 1;
    return p;
  }

  // ---- the figure of the page

  async function start(box) {
    const img = box.querySelector('img');
    const draw = await load(img.dataset.move.split('|')[0]);
    const canvas = el('canvas', 'fig-3d');
    const p = player(canvas, img, draw, 36);
    await p.open(!calm.matches);
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', `${img.alt}. ${box.dataset.hint}`);
    img.setAttribute('aria-hidden', 'true');
    const hint = el('span', 'fig-hint');
    hint.textContent = box.dataset.hint;
    hint.setAttribute('aria-hidden', 'true');
    // Anything that moves for longer than five seconds can be stopped.
    const btn = el('button', 'fig-play');
    btn.type = 'button';
    const play = (on) => {
      p.playing = on;
      btn.setAttribute('aria-label', on ? box.dataset.pause : box.dataset.play);
      btn.toggleAttribute('data-on', on);
      if (on && !p.whole()) p.draw(true).then(p.wake);
      else p.wake();
    };
    btn.onclick = () => play(!p.playing);
    box.append(canvas, hint, btn);
    // A phone takes the graphics back from a page left in the background: the picture is still there underneath.
    canvas.addEventListener('webglcontextlost', () => {
      p.stop();
      for (const part of [canvas, hint, btn]) part.remove();
      img.removeAttribute('aria-hidden');
    });
    play(!calm.matches);

    let x = 0, t = 0, id = null;
    canvas.addEventListener('pointerdown', (e) => {
      if (e.button || id !== null) return;
      id = e.pointerId;
      canvas.setPointerCapture(id);
      x = e.clientX;
      t = e.timeStamp;
      p.hold();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - x, dt = Math.max(e.timeStamp - t, 1);
      p.yaw -= dx * 0.5;
      p.spin = 0.7 * p.spin + 0.3 * ((-dx * 0.5) / dt);
      x = e.clientX;
      t = e.timeStamp;
      if (dx) box.classList.add('turned');
    });
    const drop = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      p.held = false;
      if (calm.matches || e.timeStamp - t > 80 || Math.abs(p.spin) < 0.03) p.settle();
    };
    canvas.addEventListener('pointerup', drop);
    canvas.addEventListener('pointercancel', drop);
    canvas.addEventListener('keydown', (e) => {
      const by = { ArrowLeft: 15, ArrowRight: -15 }[e.key];
      if (!by) return;
      e.preventDefault();
      p.yaw += by;
      p.live();
      p.settle();
      box.classList.add('turned');
    });
    new IntersectionObserver(([e]) => {
      p.seen = e.isIntersecting;
      if (p.seen) p.wake();
    }).observe(box);
    new ResizeObserver(() => p.fit() && p.draw(p.whole()).then(p.wake)).observe(img);
  }

  const watch = new IntersectionObserver((seen) => {
    for (const e of seen) {
      if (!e.isIntersecting) continue;
      watch.unobserve(e.target);
      start(e.target).catch((err) => console.warn('figure:', err.message));
    }
  }, { rootMargin: '200px' });
  document.querySelectorAll('[data-figure]').forEach((b) => watch.observe(b));

  // ---- small pictures: the one under the pointer moves

  let over = null;
  async function point(img) {
    if (img === over?.img) return;
    if (over) {
      over.player?.stop();
      over.canvas?.remove();
      over.gl?.loseContext();
    }
    over = img && { img };
    const mine = over;
    if (!img) return;
    await new Promise((r) => setTimeout(r, 90)); // passing over is not pointing at
    if (mine !== over) return;
    try {
      const draw = await load(img.dataset.move.split('|')[0]);
      if (mine !== over) return;
      const canvas = (mine.canvas = el('canvas', 'fig-3d'));
      mine.player = player(canvas, img, draw, 24);
      mine.gl = canvas.getContext('webgl').getExtension('WEBGL_lose_context');
      await mine.player.open(true);
      if (mine !== over) return;
      img.after(canvas);
      mine.player.playing = true;
      mine.player.wake();
    } catch (err) {
      console.warn('figure:', err.message);
    }
  }
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const find = (e) => {
      if (!calm.matches) point(e.target.closest?.('a')?.querySelector('img[data-move]') ?? null);
    };
    document.addEventListener('pointerover', find);
    document.addEventListener('focusin', find);
    const now = document.querySelector('a:hover img[data-move], a:focus-visible img[data-move]');
    if (now && !calm.matches) point(now);
  }
})();

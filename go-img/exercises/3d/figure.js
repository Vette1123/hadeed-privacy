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
if(a[b]!==t){A.i1(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.c(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.e5(b)
return new t(c,this)}:function(){if(t===null)t=A.e5(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.e5(a).prototype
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
e8(a,b,c,d){return{i:a,p:b,e:c,x:d}},
dz(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.e6==null){A.hS()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.i(A.ez("Return interceptor for "+A.q(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.dl
if(p==null)p=$.dl=A.dy(o)
q=r[p]}if(q!=null)return q
q=A.hX(a)
if(q!=null)return q
if(typeof a=="function")return B.E
t=Object.getPrototypeOf(a)
if(t==null)return B.t
if(t===Object.prototype)return B.t
if(typeof r=="function"){p=$.dl
if(p==null)p=$.dl=A.dy(o)
Object.defineProperty(r,p,{value:B.h,enumerable:false,writable:true,configurable:true})
return B.h}return B.h},
dR(a,b){if(a<0||a>4294967295)throw A.i(A.av(a,0,4294967295,"length",null))
return J.fG(new Array(a),b)},
dS(a,b){if(a<0)throw A.i(A.bU("Length must be a non-negative integer: "+a))
return A.c(new Array(a),b.i("l<0>"))},
fG(a,b){var t=A.c(a,b.i("l<0>"))
t.$flags=1
return t},
a6(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aL.prototype
return J.bc.prototype}if(typeof a=="string")return J.aN.prototype
if(a==null)return J.bb.prototype
if(typeof a=="boolean")return J.c7.prototype
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.O.prototype
if(typeof a=="symbol")return J.aP.prototype
if(typeof a=="bigint")return J.aO.prototype
return a}if(a instanceof A.n)return a
return J.dz(a)},
S(a){if(typeof a=="string")return J.aN.prototype
if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.O.prototype
if(typeof a=="symbol")return J.aP.prototype
if(typeof a=="bigint")return J.aO.prototype
return a}if(a instanceof A.n)return a
return J.dz(a)},
M(a){if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.O.prototype
if(typeof a=="symbol")return J.aP.prototype
if(typeof a=="bigint")return J.aO.prototype
return a}if(a instanceof A.n)return a
return J.dz(a)},
f0(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aL.prototype
return J.bc.prototype}if(a==null)return a
if(!(a instanceof A.n))return J.aw.prototype
return a},
hN(a){if(typeof a=="number")return J.aM.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.aw.prototype
return a},
hO(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.O.prototype
if(typeof a=="symbol")return J.aP.prototype
if(typeof a=="bigint")return J.aO.prototype
return a}if(a instanceof A.n)return a
return J.dz(a)},
a8(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.a6(a).L(a,b)},
fl(a,b){if(typeof b==="number")if(Array.isArray(a)||A.hV(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.M(a).h(a,b)},
fm(a,b,c){return J.M(a).p(a,b,c)},
fn(a,b,c){return J.hO(a).aG(a,b,c)},
aF(a,b){return J.M(a).a_(a,b)},
dK(a,b){return J.M(a).u(a,b)},
a9(a){return J.a6(a).gt(a)},
T(a){return J.M(a).gq(a)},
U(a){return J.S(a).gk(a)},
fo(a){return J.a6(a).gA(a)},
fp(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.f0(a).ga1(a)},
fq(a,b){return J.a6(a).aL(a,b)},
fr(a,b,c,d,e){return J.M(a).D(a,b,c,d,e)},
dL(a,b){return J.M(a).G(a,b)},
fs(a){return J.hN(a).C(a)},
b2(a){return J.a6(a).j(a)},
c5:function c5(){},
c7:function c7(){},
bb:function bb(){},
bd:function bd(){},
ac:function ac(){},
cd:function cd(){},
aw:function aw(){},
O:function O(){},
aO:function aO(){},
aP:function aP(){},
l:function l(a){this.$ti=a},
c6:function c6(){},
d5:function d5(a){this.$ti=a},
an:function an(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aM:function aM(){},
aL:function aL(){},
bc:function bc(){},
aN:function aN(){}},A={dT:function dT(){},
fV(a){var t,s=a.a
if(!B.d.aO(s,"_"))return s
t=B.d.R(s,"@")
if(t===-1)return s
return B.d.ak(s,0,t)},
cw(a,b,c){if(u.X.b(a))return new A.bC(a,b.i("@<0>").B(c).i("bC<1,2>"))
return new A.ao(a,b.i("@<0>").B(c).i("ao<1,2>"))},
fH(a){return new A.aQ("Field '"+a+"' has been assigned during initialization.")},
fJ(a){return new A.aQ("Field '"+a+"' has not been initialized.")},
fI(a){return new A.aQ("Field '"+a+"' has already been initialized.")},
ai(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
dX(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
e7(a){var t,s
for(t=$.K.length,s=0;s<t;++s)if(a===$.K[s])return!0
return!1},
dh(a,b,c,d){A.V(b,"start")
if(c!=null){A.V(c,"end")
if(b>c)A.cu(A.av(b,0,c,"start",null))}return new A.bw(a,b,c,d.i("bw<0>"))},
fM(a,b,c,d){if(u.X.b(a))return new A.b6(a,b,c.i("@<0>").B(d).i("b6<1,2>"))
return new A.au(a,b,c.i("@<0>").B(d).i("au<1,2>"))},
fU(a,b,c){var t="count"
if(u.X.b(a)){A.cv(b,t,u.S)
A.V(b,t)
return new A.aH(a,b,c.i("aH<0>"))}A.cv(b,t,u.S)
A.V(b,t)
return new A.a3(a,b,c.i("a3<0>"))},
em(){return new A.aS("No element")},
en(){return new A.aS("Too few elements")},
ak:function ak(){},
b3:function b3(a,b){this.a=a
this.$ti=b},
ao:function ao(a,b){this.a=a
this.$ti=b},
bC:function bC(a,b){this.a=a
this.$ti=b},
bB:function bB(){},
Y:function Y(a,b){this.a=a
this.$ti=b},
aQ:function aQ(a){this.a=a},
dg:function dg(){},
k:function k(){},
A:function A(){},
bw:function bw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
a1:function a1(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
au:function au(a,b,c){this.a=a
this.b=b
this.$ti=c},
b6:function b6(a,b,c){this.a=a
this.b=b
this.$ti=c},
bh:function bh(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
bi:function bi(a,b,c){this.a=a
this.b=b
this.$ti=c},
a3:function a3(a,b,c){this.a=a
this.b=b
this.$ti=c},
aH:function aH(a,b,c){this.a=a
this.b=b
this.$ti=c},
bt:function bt(a,b,c){this.a=a
this.b=b
this.$ti=c},
b7:function b7(a){this.$ti=a},
b8:function b8(a){this.$ti=a},
N:function N(){},
br:function br(a,b){this.a=a
this.$ti=b},
ah:function ah(a){this.a=a},
bQ:function bQ(){},
f7(a){var t=A.f6(a)
if(t!=null)return t
return"minified:"+a},
hV(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.D.b(a)},
q(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.b2(a)
return t},
ce(a){var t,s=$.et
if(s==null)s=$.et=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
cf(a){var t,s,r,q
if(a instanceof A.n)return A.J(A.a7(a),null)
t=J.a6(a)
if(t===B.D||t===B.F||u.cr.b(a)){s=B.i(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.J(A.a7(a),null)},
eu(a){var t,s,r
if(a==null||typeof a=="number"||A.e3(a))return J.b2(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ab)return a.j(0)
if(a instanceof A.a5)return a.aC(!0)
t=$.fk()
for(s=0;s<1;++s){r=t[s].bw(a)
if(r!=null)return r}return"Instance of '"+A.cf(a)+"'"},
ag(a,b,c){var t,s,r={}
r.a=0
t=[]
s=[]
r.a=b.length
B.a.H(t,b)
r.b=""
if(c!=null&&c.a!==0)c.I(0,new A.de(r,s,t))
return J.fq(a,new A.c8(B.aa,0,t,s,0))},
fS(a,b,c){var t,s,r
if(Array.isArray(b))t=c==null||c.a===0
else t=!1
if(t){s=b.length
if(s===0){if(!!a.$0)return a.$0()}else if(s===1){if(!!a.$1)return a.$1(b[0])}else if(s===2){if(!!a.$2)return a.$2(b[0],b[1])}else if(s===3){if(!!a.$3)return a.$3(b[0],b[1],b[2])}else if(s===4){if(!!a.$4)return a.$4(b[0],b[1],b[2],b[3])}else if(s===5)if(!!a.$5)return a.$5(b[0],b[1],b[2],b[3],b[4])
r=a[""+"$"+s]
if(r!=null)return r.apply(a,b)}return A.fR(a,b,c)},
fR(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(Array.isArray(b))t=b
else t=A.bg(b,u.z)
s=t.length
r=a.$R
if(s<r)return A.ag(a,t,c)
q=a.$D
p=q==null
o=!p?q():null
n=J.a6(a)
m=n.$C
if(typeof m=="string")m=n[m]
if(p){if(c!=null&&c.a!==0)return A.ag(a,t,c)
if(s===r)return m.apply(a,t)
return A.ag(a,t,c)}if(Array.isArray(o)){if(c!=null&&c.a!==0)return A.ag(a,t,c)
l=r+o.length
if(s>l)return A.ag(a,t,null)
if(s<l){k=o.slice(s-r)
if(t===b)t=A.bg(t,u.z)
B.a.H(t,k)}return m.apply(a,t)}else{if(s>r)return A.ag(a,t,c)
if(t===b)t=A.bg(t,u.z)
j=Object.keys(o)
if(c==null)for(p=j.length,i=0;i<j.length;j.length===p||(0,A.C)(j),++i){h=o[A.x(j[i])]
if(B.k===h)return A.ag(a,t,c)
B.a.l(t,h)}else{for(p=j.length,g=0,i=0;i<j.length;j.length===p||(0,A.C)(j),++i){f=A.x(j[i])
if(c.v(f)){++g
B.a.l(t,c.h(0,f))}else{h=o[f]
if(B.k===h)return A.ag(a,t,c)
B.a.l(t,h)}}if(g!==c.a)return A.ag(a,t,c)}return m.apply(a,t)}},
ct(a){throw A.i(A.eZ(a))},
a(a,b){if(a==null)J.U(a)
throw A.i(A.dw(a,b))},
dw(a,b){var t,s="index"
if(!A.eU(b))return new A.aa(!0,b,s,null)
t=J.U(a)
if(b<0||b>=t)return A.dQ(b,t,a,s)
return new A.bq(null,null,!0,b,s,"Value not in range")},
eZ(a){return new A.aa(!0,a,null,null)},
dv(a){return a},
i(a){return A.y(a,new Error())},
y(a,b){var t
if(a==null)a=new A.bx()
b.dartException=a
t=A.i2
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
i2(){return J.b2(this.dartException)},
cu(a,b){throw A.y(a,b==null?new Error():b)},
d(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.cu(A.hj(a,b,c),t)},
hj(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.bz("'"+t+"': Cannot "+p+" "+m+l+o)},
C(a){throw A.i(A.ap(a))},
a4(a){var t,s,r,q,p,o
a=A.i0(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.c([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.di(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
dj(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
ey(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
dU(a,b){var t=b==null,s=t?null:b.method
return new A.c9(a,s,t?null:b.receiver)},
i3(a){if(a==null)return new A.dd(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.aD(a,a.dartException)
return A.hJ(a)},
aD(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
hJ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.c.bc(s,16)&8191)===10)switch(r){case 438:return A.aD(a,A.dU(A.q(t)+" (Error "+r+")",null))
case 445:case 5007:A.q(t)
return A.aD(a,new A.bp())}}if(a instanceof TypeError){q=$.fa()
p=$.fb()
o=$.fc()
n=$.fd()
m=$.fg()
l=$.fh()
k=$.ff()
$.fe()
j=$.fj()
i=$.fi()
h=q.F(t)
if(h!=null)return A.aD(a,A.dU(A.x(t),h))
else{h=p.F(t)
if(h!=null){h.method="call"
return A.aD(a,A.dU(A.x(t),h))}else if(o.F(t)!=null||n.F(t)!=null||m.F(t)!=null||l.F(t)!=null||k.F(t)!=null||n.F(t)!=null||j.F(t)!=null||i.F(t)!=null){A.x(t)
return A.aD(a,new A.bp())}}return A.aD(a,new A.ck(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.bu()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.aD(a,new A.aa(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.bu()
return a},
f2(a){if(a==null)return J.a9(a)
if(typeof a=="object")return A.ce(a)
return J.a9(a)},
hM(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.p(0,a[t],a[s])}return b},
fz(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.ch().constructor.prototype):Object.create(new A.aG(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.ef(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.fv(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.ef(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
fv(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.i("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.ft)}throw A.i("Error in functionType of tearoff")},
fw(a,b,c,d){var t=A.ed
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
ef(a,b,c,d){if(c)return A.fy(a,b,d)
return A.fw(b.length,d,a,b)},
fx(a,b,c,d){var t=A.ed,s=A.fu
switch(b?-1:a){case 0:throw A.i(new A.cg("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
fy(a,b,c){var t,s
if($.eb==null)$.eb=A.ea("interceptor")
if($.ec==null)$.ec=A.ea("receiver")
t=b.length
s=A.fx(t,c,a,b)
return s},
e5(a){return A.fz(a)},
ft(a,b){return A.bO(v.typeUniverse,A.a7(a.a),b)},
ed(a){return a.a},
fu(a){return a.b},
ea(a){var t,s,r,q=new A.aG("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.i(A.bU("Field name "+a+" not found."))},
dy(a){return v.getIsolateTag(a)},
ip(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
hX(a){var t,s,r,q,p,o=A.x($.f1.$1(a)),n=$.dx[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.dD[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.eQ($.eY.$2(a,o))
if(r!=null){n=$.dx[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.dD[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.dH(t)
$.dx[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.dD[o]=t
return t}if(q==="-"){p=A.dH(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.f3(a,t)
if(q==="*")throw A.i(A.ez(o))
if(v.leafTags[o]===true){p=A.dH(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.f3(a,t)},
f3(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.e8(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
dH(a){return J.e8(a,!1,null,!!a.$iZ)},
hZ(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.dH(t)
else return J.e8(t,c,null,null)},
hS(){if(!0===$.e6)return
$.e6=!0
A.hT()},
hT(){var t,s,r,q,p,o,n,m
$.dx=Object.create(null)
$.dD=Object.create(null)
A.hR()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.f4.$1(p)
if(o!=null){n=A.hZ(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
hR(){var t,s,r,q,p,o,n=B.v()
n=A.b_(B.w,A.b_(B.x,A.b_(B.j,A.b_(B.j,A.b_(B.y,A.b_(B.z,A.b_(B.A(B.i),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.f1=new A.dA(q)
$.eY=new A.dB(p)
$.f4=new A.dC(o)},
b_(a,b){return a(b)||b},
hK(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
i0(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
az:function az(a,b){this.a=a
this.b=b},
al:function al(a,b,c){this.a=a
this.b=b
this.c=c},
b5:function b5(a,b){this.a=a
this.$ti=b},
b4:function b4(){},
aq:function aq(a,b,c){this.a=a
this.b=b
this.$ti=c},
bD:function bD(a,b){this.a=a
this.$ti=b},
bE:function bE(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c8:function c8(a,b,c,d,e){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e},
de:function de(a,b,c){this.a=a
this.b=b
this.c=c},
bs:function bs(){},
di:function di(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bp:function bp(){},
c9:function c9(a,b,c){this.a=a
this.b=b
this.c=c},
ck:function ck(a){this.a=a},
dd:function dd(a){this.a=a},
ab:function ab(){},
bX:function bX(){},
bY:function bY(){},
ci:function ci(){},
ch:function ch(){},
aG:function aG(a,b){this.a=a
this.b=b},
cg:function cg(a){this.a=a},
dn:function dn(){},
a_:function a_(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
d8:function d8(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
at:function at(a,b){this.a=a
this.$ti=b},
bf:function bf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
as:function as(a,b){this.a=a
this.$ti=b},
be:function be(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dA:function dA(a){this.a=a},
dB:function dB(a){this.a=a},
dC:function dC(a){this.a=a},
a5:function a5(){},
aV:function aV(){},
aW:function aW(){},
e1(a,b,c){},
R(a){var t,s,r
if(u.e.b(a))return a
t=J.S(a)
s=A.dV(t.gk(a),null,!1,u.z)
for(r=0;r<t.gk(a);++r)B.a.p(s,r,t.h(a,r))
return s},
fN(a,b,c){var t
A.e1(a,b,c)
t=new DataView(a,b)
return t},
fO(a){return new Float64Array(a)},
fP(a,b,c){A.e1(a,b,c)
if(c==null)c=B.c.V(a.byteLength-b,4)
return new Int32Array(a,b,c)},
fQ(a){return new Uint8Array(A.R(a))},
bS(a,b,c){if(a>>>0!==a||a>=c)throw A.i(A.dw(b,a))},
ae:function ae(){},
ad:function ad(){},
bl:function bl(){},
dr:function dr(a){this.a=a},
ca:function ca(){},
G:function G(){},
af:function af(){},
a2:function a2(){},
cb:function cb(){},
bj:function bj(){},
bk:function bk(){},
bm:function bm(){},
bn:function bn(){},
bF:function bF(){},
bG:function bG(){},
bH:function bH(){},
bI:function bI(){},
dW(a,b){var t=b.c
return t==null?b.c=A.bM(a,"ek",[b.x]):t},
ev(a){var t=a.w
if(t===6||t===7)return A.ev(a.x)
return t===11||t===12},
fT(a){return a.as},
X(a){return A.dq(v.typeUniverse,a,!1)},
aA(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.aA(a0,t,a2,a3)
if(s===t)return a1
return A.eI(a0,s,!0)
case 7:t=a1.x
s=A.aA(a0,t,a2,a3)
if(s===t)return a1
return A.eH(a0,s,!0)
case 8:r=a1.y
q=A.aZ(a0,r,a2,a3)
if(q===r)return a1
return A.bM(a0,a1.x,q)
case 9:p=a1.x
o=A.aA(a0,p,a2,a3)
n=a1.y
m=A.aZ(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.dZ(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.aZ(a0,k,a2,a3)
if(j===k)return a1
return A.eJ(a0,l,j)
case 11:i=a1.x
h=A.aA(a0,i,a2,a3)
g=a1.y
f=A.hG(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.eG(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.aZ(a0,e,a2,a3)
p=a1.x
o=A.aA(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.e_(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.i(A.bW("Attempted to substitute unexpected RTI kind "+a))}},
aZ(a,b,c,d){var t,s,r,q,p=b.length,o=A.ds(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.aA(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
hH(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.ds(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.aA(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
hG(a,b,c,d){var t,s=b.a,r=A.aZ(a,s,c,d),q=b.b,p=A.aZ(a,q,c,d),o=b.c,n=A.hH(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.co()
t.a=r
t.b=p
t.c=n
return t},
c(a,b){a[v.arrayRti]=b
return a},
f_(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.hQ(t)
return a.$S()}return null},
hU(a,b){var t
if(A.ev(b))if(a instanceof A.ab){t=A.f_(a)
if(t!=null)return t}return A.a7(a)},
a7(a){if(a instanceof A.n)return A.m(a)
if(Array.isArray(a))return A.W(a)
return A.e2(J.a6(a))},
W(a){var t=a[v.arrayRti],s=u.r
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
m(a){var t=a.$ti
return t!=null?t:A.e2(a)},
e2(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.hq(a,t)},
hq(a,b){var t=a instanceof A.ab?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.ha(v.typeUniverse,t.name)
b.$ccache=s
return s},
hQ(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.dq(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
hP(a){return A.aB(A.m(a))},
e4(a){var t
if(a instanceof A.a5)return A.hL(a.$r,a.a4())
t=a instanceof A.ab?A.f_(a):null
if(t!=null)return t
if(u.R.b(a))return J.fo(a).a
if(Array.isArray(a))return A.W(a)
return A.a7(a)},
aB(a){var t=a.r
return t==null?a.r=new A.dp(a):t},
hL(a,b){var t,s,r=b,q=r.length
if(q===0)return u.F
if(0>=q)return A.a(r,0)
t=A.bO(v.typeUniverse,A.e4(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.a(r,s)
t=A.eL(v.typeUniverse,t,A.e4(r[s]))}return A.bO(v.typeUniverse,t,a)},
aE(a){return A.aB(A.dq(v.typeUniverse,a,!1))},
hp(a){var t=this
t.b=A.hF(t)
return t.b(a)},
hF(a){var t,s,r,q,p
if(a===u.K)return A.hw
if(A.aC(a))return A.hA
t=a.w
if(t===6)return A.hn
if(t===1)return A.eW
if(t===7)return A.hr
s=A.hE(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.aC)){a.f="$i"+r
if(r==="h")return A.hu
if(a===u.m)return A.ht
return A.hz}}else if(t===10){q=A.hK(a.x,a.y)
p=q==null?A.eW:q
return p==null?A.eP(p):p}return A.hl},
hE(a){if(a.w===8){if(a===u.S)return A.eU
if(a===u.i||a===u.q)return A.hv
if(a===u.N)return A.hy
if(a===u.y)return A.e3}return null},
ho(a){var t=this,s=A.hk
if(A.aC(t))s=A.hg
else if(t===u.K)s=A.eP
else if(A.b0(t)){s=A.hm
if(t===u.a3)s=A.hd
else if(t===u.aD)s=A.eQ
else if(t===u.u)s=A.hc
else if(t===u.ae)s=A.bR
else if(t===u.dd)s=A.e0
else if(t===u.aQ)s=A.hf}else if(t===u.S)s=A.F
else if(t===u.N)s=A.x
else if(t===u.y)s=A.eO
else if(t===u.q)s=A.cr
else if(t===u.i)s=A.dt
else if(t===u.m)s=A.he
t.a=s
return t.a(a)},
hl(a){var t=this
if(a==null)return A.b0(t)
return A.hW(v.typeUniverse,A.hU(a,t),t)},
hn(a){if(a==null)return!0
return this.x.b(a)},
hz(a){var t,s=this
if(a==null)return A.b0(s)
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.a6(a)[t]},
hu(a){var t,s=this
if(a==null)return A.b0(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.a6(a)[t]},
ht(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.n)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
eV(a){if(typeof a=="object"){if(a instanceof A.n)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
hk(a){var t=this
if(a==null){if(A.b0(t))return a}else if(t.b(a))return a
throw A.y(A.eR(a,t),new Error())},
hm(a){var t=this
if(a==null||t.b(a))return a
throw A.y(A.eR(a,t),new Error())},
eR(a,b){return new A.bK("TypeError: "+A.eB(a,A.J(b,null)))},
eB(a,b){return A.aI(a)+": type '"+A.J(A.e4(a),null)+"' is not a subtype of type '"+b+"'"},
L(a,b){return new A.bK("TypeError: "+A.eB(a,b))},
hr(a){var t=this
return t.x.b(a)||A.dW(v.typeUniverse,t).b(a)},
hw(a){return a!=null},
eP(a){if(a!=null)return a
throw A.y(A.L(a,"Object"),new Error())},
hA(a){return!0},
hg(a){return a},
eW(a){return!1},
e3(a){return!0===a||!1===a},
eO(a){if(!0===a)return!0
if(!1===a)return!1
throw A.y(A.L(a,"bool"),new Error())},
hc(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.y(A.L(a,"bool?"),new Error())},
dt(a){if(typeof a=="number")return a
throw A.y(A.L(a,"double"),new Error())},
e0(a){if(typeof a=="number")return a
if(a==null)return a
throw A.y(A.L(a,"double?"),new Error())},
eU(a){return typeof a=="number"&&Math.floor(a)===a},
F(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.y(A.L(a,"int"),new Error())},
hd(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.y(A.L(a,"int?"),new Error())},
hv(a){return typeof a=="number"},
cr(a){if(typeof a=="number")return a
throw A.y(A.L(a,"num"),new Error())},
bR(a){if(typeof a=="number")return a
if(a==null)return a
throw A.y(A.L(a,"num?"),new Error())},
hy(a){return typeof a=="string"},
x(a){if(typeof a=="string")return a
throw A.y(A.L(a,"String"),new Error())},
eQ(a){if(typeof a=="string")return a
if(a==null)return a
throw A.y(A.L(a,"String?"),new Error())},
he(a){if(A.eV(a))return a
throw A.y(A.L(a,"JSObject"),new Error())},
hf(a){if(a==null)return a
if(A.eV(a))return a
throw A.y(A.L(a,"JSObject?"),new Error())},
eX(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.J(a[r],b)
return t},
hD(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.eX(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.J(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
eS(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.c([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.l(a3,"T"+(s+r))
for(q=u.O,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.a(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.J(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.J(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.J(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.J(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.J(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
J(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.J(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.J(a.x,b)+">"
if(m===8){q=A.hI(a.x)
p=a.y
return p.length>0?q+("<"+A.eX(p,b)+">"):q}if(m===10)return A.hD(a,b)
if(m===11)return A.eS(a,b,null)
if(m===12)return A.eS(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
hI(a){var t=A.f6(a)
if(t!=null)return t
return"minified:"+a},
hb(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
ha(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.dq(a,b,!1)
else if(typeof n=="number"){t=n
s=A.bN(a,5,"#")
r=A.ds(t)
for(q=0;q<t;++q)r[q]=s
p=A.bM(a,b,r)
o[b]=p
return p}else return n},
h9(a,b){return A.eM(a.tR,b)},
h8(a,b){return A.eM(a.eT,b)},
dq(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.eK(a,null,b,!1)
s.set(b,t)
return t},
bO(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.eK(a,b,c,!0)
r.set(c,s)
return s},
eL(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.dZ(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
eK(a,b,c,d){return A.h1(A.fW(a,b,c,d))},
am(a,b){b.a=A.ho
b.b=A.hp
return b},
bN(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.P(null,null)
t.w=b
t.as=c
s=A.am(a,t)
a.eC.set(c,s)
return s},
eI(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.h6(a,b,s,c)
a.eC.set(s,t)
return t},
h6(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.aC(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.b0(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.P(null,null)
r.w=6
r.x=b
r.as=c
return A.am(a,r)},
eH(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.h4(a,b,s,c)
a.eC.set(s,t)
return t},
h4(a,b,c,d){var t,s
if(d){t=b.w
if(A.aC(b)||b===u.K)return b
else if(t===1)return A.bM(a,"ek",[b])
else if(b===u.P||b===u.T)return u.bc}s=new A.P(null,null)
s.w=7
s.x=b
s.as=c
return A.am(a,s)},
h7(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.P(null,null)
t.w=13
t.x=b
t.as=r
s=A.am(a,t)
a.eC.set(r,s)
return s},
bL(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
h3(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
bM(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.bL(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.P(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.am(a,s)
a.eC.set(q,r)
return r},
dZ(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.bL(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.P(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.am(a,p)
a.eC.set(r,o)
return o},
eJ(a,b,c){var t,s,r="+"+(b+"("+A.bL(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.P(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.am(a,t)
a.eC.set(r,s)
return s},
eG(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.bL(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.bL(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.h3(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.P(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.am(a,q)
a.eC.set(s,p)
return p},
e_(a,b,c,d){var t,s=b.as+("<"+A.bL(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.h5(a,b,c,s,d)
a.eC.set(s,t)
return t},
h5(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.ds(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.aA(a,b,s,0)
n=A.aZ(a,c,s,0)
return A.e_(a,o,n,c!==n)}}m=new A.P(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.am(a,m)},
fW(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
h1(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.fY(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.eD(a,s,m,l,!1)
else if(r===46)s=A.eD(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.ax(a.u,a.e,l.pop()))
break
case 94:l.push(A.h7(a.u,l.pop()))
break
case 35:l.push(A.bN(a.u,5,"#"))
break
case 64:l.push(A.bN(a.u,2,"@"))
break
case 126:l.push(A.bN(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.h_(a,l)
break
case 38:A.fZ(a,l)
break
case 63:q=a.u
l.push(A.eI(q,A.ax(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.eH(q,A.ax(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.fX(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.eE(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.h2(a.u,a.e,p)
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
return A.ax(a.u,a.e,n)},
fY(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
eD(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.hb(t,p.x)[q]
if(o==null)A.cu('No "'+q+'" in "'+A.fT(p)+'"')
d.push(A.bO(t,p,o))}else d.push(q)
return n},
h_(a,b){var t,s=a.u,r=A.eC(a,b),q=b.pop()
if(typeof q=="string")b.push(A.bM(s,q,r))
else{t=A.ax(s,a.e,q)
switch(t.w){case 11:b.push(A.e_(s,t,r,a.n))
break
default:b.push(A.dZ(s,t,r))
break}}},
fX(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.eC(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.ax(q,a.e,p)
r=new A.co()
r.a=t
r.b=o
r.c=n
b.push(A.eG(q,s,r))
return
case-4:b.push(A.eJ(q,b.pop(),t))
return
default:throw A.i(A.bW("Unexpected state under `()`: "+A.q(p)))}},
fZ(a,b){var t=b.pop()
if(0===t){b.push(A.bN(a.u,1,"0&"))
return}if(1===t){b.push(A.bN(a.u,4,"1&"))
return}throw A.i(A.bW("Unexpected extended operation "+A.q(t)))},
eC(a,b){var t=b.splice(a.p)
A.eE(a.u,a.e,t)
a.p=b.pop()
return t},
ax(a,b,c){if(typeof c=="string")return A.bM(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.h0(a,b,c)}else return c},
eE(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.ax(a,b,c[t])},
h2(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.ax(a,b,c[t])},
h0(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.i(A.bW("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.i(A.bW("Bad index "+c+" for "+b.j(0)))},
hW(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.w(a,b,null,c,null)
s.set(c,t)}return t},
w(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.aC(d))return!0
t=b.w
if(t===4)return!0
if(A.aC(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.w(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.w(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.w(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.w(a,b.x,c,d,e))return!1
return A.w(a,A.dW(a,b),c,d,e)}if(t===6)return A.w(a,q,c,d,e)&&A.w(a,b.x,c,d,e)
if(r===7){if(A.w(a,b,c,d.x,e))return!0
return A.w(a,b,c,A.dW(a,d),e)}if(r===6)return A.w(a,b,c,q,e)||A.w(a,b,c,d.x,e)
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
if(!A.w(a,k,c,j,e)||!A.w(a,j,e,k,c))return!1}return A.eT(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.eT(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.hs(a,b,c,d,e)}if(p&&r===10)return A.hx(a,b,c,d,e)
return!1},
eT(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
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
hs(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.bO(a,b,s[p])
return A.eN(a,q,null,c,d.y,e)}return A.eN(a,b.y,null,c,d.y,e)},
eN(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.w(a,b[t],d,e[t],f))return!1
return!0},
hx(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.w(a,s[t],c,r[t],e))return!1
return!0},
b0(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.aC(a))if(t!==6)s=t===7&&A.b0(a.x)
return s},
aC(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.O},
eM(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
ds(a){return a>0?new Array(a):v.typeUniverse.sEA},
P:function P(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
co:function co(){this.c=this.b=this.a=null},
dp:function dp(a){this.a=a},
cn:function cn(){},
bK:function bK(a){this.a=a},
eF(a,b,c){return 0},
bJ:function bJ(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aX:function aX(a,b){this.a=a
this.$ti=b},
fK(a,b,c){return b.i("@<0>").B(c).i("ep<1,2>").a(A.hM(a,new A.a_(b.i("@<0>").B(c).i("a_<1,2>"))))},
a0(a,b){return new A.a_(a.i("@<0>").B(b).i("a_<1,2>"))},
da(a){var t,s
if(A.e7(a))return"{...}"
t=new A.bv("")
try{s={}
B.a.l($.K,a)
t.a+="{"
s.a=!0
a.I(0,new A.db(s,t))
t.a+="}"}finally{if(0>=$.K.length)return A.a($.K,-1)
$.K.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
p:function p(){},
u:function u(){},
d9:function d9(a){this.a=a},
db:function db(a,b){this.a=a
this.b=b},
bP:function bP(){},
aR:function aR(){},
by:function by(){},
aY:function aY(){},
hC(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.i3(s)
r=String(t)
throw A.i(new A.d4(r))}r=A.du(q)
return r},
du(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.cp(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.du(a[t])
return a},
cp:function cp(a,b){this.a=a
this.b=b
this.c=null},
cq:function cq(a){this.a=a},
bZ:function bZ(){},
c0:function c0(){},
d6:function d6(){},
d7:function d7(a){this.a=a},
dV(a,b,c,d){var t,s=c?J.dS(a,d):J.dR(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
fL(a,b,c){var t,s,r=A.c([],c.i("l<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.C)(a),++s)B.a.l(r,c.a(a[s]))
r.$flags=1
return r},
bg(a,b){var t,s
if(Array.isArray(a))return A.c(a.slice(0),b.i("l<0>"))
t=A.c([],b.i("l<0>"))
for(s=J.T(a);s.m();)B.a.l(t,s.gn())
return t},
ex(a,b,c){var t=J.T(b)
if(!t.m())return a
if(c.length===0){do a+=A.q(t.gn())
while(t.m())}else{a+=A.q(t.gn())
while(t.m())a=a+c+A.q(t.gn())}return a},
eq(a,b){return new A.cc(a,b.gbq(),b.gbs(),b.gbr())},
aI(a){if(typeof a=="number"||A.e3(a)||a==null)return J.b2(a)
if(typeof a=="string")return JSON.stringify(a)
return A.eu(a)},
bW(a){return new A.bV(a)},
bU(a){return new A.aa(!1,null,null,a)},
cv(a,b,c){return a},
av(a,b,c,d,e){return new A.bq(b,c,!0,a,d,"Invalid value")},
df(a,b,c){if(0>a||a>c)throw A.i(A.av(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.i(A.av(b,a,c,"end",null))
return b}return c},
V(a,b){if(a<0)throw A.i(A.av(a,0,null,b,null))
return a},
dQ(a,b,c,d){return new A.c4(b,!0,a,d,"Index out of range")},
cl(a){return new A.bz(a)},
ez(a){return new A.cj(a)},
ew(a){return new A.aS(a)},
ap(a){return new A.c_(a)},
fF(a,b,c){var t,s
if(A.e7(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.c([],u.s)
B.a.l($.K,a)
try{A.hB(a,t)}finally{if(0>=$.K.length)return A.a($.K,-1)
$.K.pop()}s=A.ex(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
eo(a,b,c){var t,s
if(A.e7(a))return b+"..."+c
t=new A.bv(b)
B.a.l($.K,a)
try{s=t
s.a=A.ex(s.a,a,", ")}finally{if(0>=$.K.length)return A.a($.K,-1)
$.K.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
hB(a,b){var t,s,r,q,p,o,n,m=a.gq(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.m())return
t=A.q(m.gn())
B.a.l(b,t)
l+=t.length+2;++k}if(!m.m()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gn();++k
if(!m.m()){if(k<=4){B.a.l(b,A.q(q))
return}s=A.q(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gn();++k
for(;m.m();q=p,p=o){o=m.gn();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.a.l(b,"...")
return}}r=A.q(q)
s=A.q(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.l(b,n)
B.a.l(b,r)
B.a.l(b,s)},
er(a,b,c,d){var t
if(B.f===c){t=B.c.gt(a)
b=J.a9(b)
return A.dX(A.ai(A.ai($.dJ(),t),b))}if(B.f===d){t=B.c.gt(a)
b=J.a9(b)
c=J.a9(c)
return A.dX(A.ai(A.ai(A.ai($.dJ(),t),b),c))}t=B.c.gt(a)
b=J.a9(b)
c=J.a9(c)
d=J.a9(d)
d=A.dX(A.ai(A.ai(A.ai(A.ai($.dJ(),t),b),c),d))
return d},
dc:function dc(a,b){this.a=a
this.b=b},
t:function t(){},
bV:function bV(a){this.a=a},
bx:function bx(){},
aa:function aa(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bq:function bq(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
c4:function c4(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cc:function cc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bz:function bz(a){this.a=a},
cj:function cj(a){this.a=a},
aS:function aS(a){this.a=a},
c_:function c_(a){this.a=a},
bu:function bu(){},
d4:function d4(a){this.a=a},
f:function f(){},
E:function E(a,b,c){this.a=a
this.b=b
this.$ti=c},
bo:function bo(){},
n:function n(){},
bv:function bv(a){this.a=a},
cs(a){var t,s,r,q,p,o,n,m=u.S,l=A.a0(m,m)
m=u.t
t=A.c([],m)
for(s=J.S(a),r=0;r<s.gk(a);r+=3)for(q=0;q<3;){p=s.h(a,r+q);++q
o=s.h(a,r+q%3)
n=l.bt(0,o*65536+p)
if(n!=null)B.a.p(t,n+3,B.c.V(r,3))
else{l.p(0,p*65536+o,t.length)
B.a.H(t,A.c([p,o,B.c.V(r,3),-1],m))}}return new Int32Array(A.R(t))},
fA(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.j,f=u.N,e=J.aF(g.a(a.h(0,"muscles")),f),d=A.a0(f,u.E)
for(t=u.d,s=t.a(a.h(0,"cones")).gK(),s=s.gq(s),r=u.w;s.m();){q=s.gn()
p=A.x(q.a)
o=A.c([],r)
for(q=J.T(g.a(q.b));q.m();)o.push(A.c1(g.a(q.gn())))
d.p(0,p,o)}s=u.M
r=A.a0(f,s)
for(q=t.a(a.h(0,"k")).gK(),q=q.gq(q);q.m();){p=q.gn()
r.p(0,A.x(p.a),A.c1(g.a(p.b)))}s=A.a0(f,s)
for(q=t.a(a.h(0,"torso")).gK(),q=q.gq(q),p=u.z;q.m();){o=q.gn()
n=A.x(o.a)
o=g.a(o.b)
m=J.M(o)
l=A.bg(g.a(m.h(o,0)),p)
B.a.H(l,g.a(m.h(o,1)))
s.p(0,n,A.c1(l))}q=A.c1(g.a(a.h(0,"trap")))
p=A.c([],u.k)
for(g=J.T(g.a(a.h(0,"lod"))),o=u.cs;g.m();){n=A.a0(f,o)
for(m=t.a(g.gn()),l=m.gK(),l=l.gq(l);l.m();){k=l.gn()
j=A.x(k.a)
k=t.a(k.b)
n.p(0,j,k.v("p")?A.eg(k):A.fC(A.F(k.h(0,"rows")),A.F(k.h(0,"cols"))))}for(i=0;i<3;++i){h=B.o[i]
n.p(0,h+"L",A.fB(A.eg(t.a(m.h(0,h)))))}p.push(n)}return new A.cy(e,d,r,s,q,p)},
c1(a){var t,s=A.c([],u.n)
for(t=J.T(a);t.m();)s.push(A.cr(t.gn()))
return new Float64Array(A.R(s))},
eg(a){var t,s=new A.cz(a),r=u.j,q=u.S,p=J.aF(r.a(a.h(0,"t")),q),o=s.$1("p"),n=s.$1("n"),m=new Uint8Array(A.R(J.aF(r.a(a.h(0,"m")),q))),l=new Uint16Array(A.R(p)),k=A.c([],u.v)
for(t=J.T(r.a(a.h(0,"g")));t.m();)k.push(J.aF(r.a(t.gn()),q))
return new A.ay(o,n,m,l,k,A.cs(p))},
fB(a){var t,s,r,q,p,o,n,m,l,k
for(t=a.a,s=t.length,r=t.$flags|0,q=a.b,p=q.length,o=q.$flags|0,n=2;n<s;n+=3){m=t[n]
r&2&&A.d(t)
t[n]=-m
if(!(n<p))return A.a(q,n)
m=q[n]
o&2&&A.d(q)
q[n]=-m}for(s=a.d,r=s.length,p=s.$flags|0,n=0;n<r;n+=3){o=n+1
if(!(o<r))return A.a(s,o)
l=s[o]
m=n+2
if(!(m<r))return A.a(s,m)
k=s[m]
p&2&&A.d(s)
s[o]=k
s[m]=l}return new A.ay(t,q,a.c,s,a.e,A.cs(s))},
fC(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.n,i=A.c([],j),h=A.c([],j),g=u.t,f=A.c([],g)
for(t=a-1,s=0;s<a;++s)for(r=s*b,q=s===t,p=s/t,o=0;o<b;++o){n=o/b*2*3.141592653589793
B.a.H(i,A.c([p,Math.cos(n),Math.sin(n)],j))
B.a.H(h,A.c([0,Math.cos(n),Math.sin(n)],j))
if(q)continue
m=r+o
l=r+B.c.a0(o+1,b)
k=l+b
B.a.H(f,A.c([m,l,k,m,k,m+b],g))}j=new Float32Array(A.R(i))
g=new Float32Array(A.R(h))
t=a*b
return new A.ay(j,g,new Uint8Array(t),new Uint16Array(A.R(f)),A.dV(t,B.Q,!1,u.L),A.cs(f))},
o(a,b,c){var t,s=(c-a)/(b-a)
if(s<0)t=0
else t=s>1?1:s
return t*t*(3-2*t)},
aU(a,b,c,d,e,f,g,h){var t=d-a,s=e-b,r=f-c
return new A.bA(a,b,c,t,s,r,Math.max(t*t+s*s+r*r,0.000001),g,h)},
ba(a,b){var t,s,r,q,p,o=a.length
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
c3(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h=a.length
if(!(b<h))return A.a(a,b)
t=a[b]
if(!(c<h))return A.a(a,c)
s=a[c]
r=b+1
if(!(r<h))return A.a(a,r)
q=a[r]
p=c+1
if(!(p<h))return A.a(a,p)
o=a[p]
n=b+2
if(!(n<h))return A.a(a,n)
m=a[n]
l=c+2
if(!(l<h))return A.a(a,l)
k=t*s+q*o+m*a[l]
a.$flags&2&&A.d(a)
a[b]=t-s*k
a[r]=a[r]-a[p]*k
a[n]=a[n]-a[l]*k
h=a[b]
t=a[r]
s=a[n]
if(h*h+t*t+s*s<1e-12){j=a[p]
i=Math.abs(j)<0.9
j=i?j:a[c]
h=i?0:1
a[b]=h-a[c]*j
h=i?1:0
a[r]=h-a[p]*j
a[n]=-a[l]*j}A.ba(a,b)},
dN(a,b,c,d){var t,s,r,q,p,o,n,m=c+1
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
dO(a){var t,s,r,q,p,o
A.ba(a,3)
A.c3(a,6,3)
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
dM(b0,b1,b2,b3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=b3.length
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
c=B.b.P((q-p)/o,-0.999,0.999)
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
a1=d*b+h*c-q}a9=$.b1()
a9.$flags&2&&A.d(a9)
a9[0]=a1
a9[1]=a2
a9[2]=a3
a9[3]=a4},
b9(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=d.length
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
t=$.b1()
t.$flags&2&&A.d(t)
t[0]=p*(p-1)/l
t[1]=o/l
t[2]=n/l
t[3]=m/l},
eh(a,b){var t=a*1000+b,s=$.ei.h(0,t)
if(s==null){s=new A.cL(a,b).$0()
$.ei.p(0,t,s)
t=s}else t=s
return t},
dP(a){var t,s,r,q,p,o,n,m,l,k,j=a.length
if(1>=j)return A.a(a,1)
t=a[1]
s=Math.abs(t)<0.9?B.l:B.H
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
eA(a,b,c,d,e,f,g){var t,s,r,q,p,o,n,m,l,k,j=a.length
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
r=b[2]
o=c.length
if(0>=o)return A.a(c,0)
n=c[0]
if(1>=o)return A.a(c,1)
m=c[1]
if(2>=o)return A.a(c,2)
o=c[2]
l=e*e
k=g?l:f*f
return new A.cm(t,s,j,q,p,r,n,m,o,p*o-r*m,r*n-q*o,q*m-p*n,d,e,f,g,Math.sqrt(d*d+l+k))},
ay:function ay(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cy:function cy(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cz:function cz(a){this.a=a},
c2:function c2(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
_.Q=k
_.as=l},
cB:function cB(a,b,c){this.a=a
this.b=b
this.c=c},
cC:function cC(a,b){this.a=a
this.b=b},
cA:function cA(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
d3:function d3(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
dk:function dk(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Q:function Q(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bA:function bA(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=$
_.y=i},
cE:function cE(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
cW:function cW(a,b){this.a=a
this.b=b},
cZ:function cZ(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
d_:function d_(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
cV:function cV(){},
cT:function cT(a,b){this.a=a
this.b=b},
cU:function cU(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
cX:function cX(a,b){this.a=a
this.b=b},
cY:function cY(a){this.a=a},
cL:function cL(a,b){this.a=a
this.b=b},
cF:function cF(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
cG:function cG(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cI:function cI(a,b){this.a=a
this.b=b},
cH:function cH(a,b){this.a=a
this.b=b},
cJ:function cJ(){},
cK:function cK(a,b){this.a=a
this.b=b},
cN:function cN(a,b,c){this.a=a
this.b=b
this.c=c},
cS:function cS(a,b){this.a=a
this.b=b},
cR:function cR(a,b){this.a=a
this.b=b},
cO:function cO(a,b){this.a=a
this.b=b},
cQ:function cQ(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
cP:function cP(){},
cM:function cM(a,b){this.a=a
this.b=b},
cm:function cm(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.ax=o
_.ay=p
_.ch=q},
cD:function cD(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$
_.r=0
_.w=f
_.at=_.as=_.Q=_.z=_.y=_.x=$
_.ay=_.ax=0},
cx:function cx(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=f
_.x=g
_.y=h
_.z=i},
d0:function d0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d1:function d1(a){this.a=a},
d2:function d2(a,b,c){this.a=a
this.b=b
this.c=c},
hY(){var t,s=new A.dF()
if(typeof s=="function")A.cu(A.bU("Attempting to rewrap a JS function."))
t=function(a,b){return function(c,d,e){return a(b,c,d,e,arguments.length)}}(A.hh,s)
t[$.dI()]=s
v.G.hadeedFigure=t},
dF:function dF(){},
dG:function dG(){},
dE:function dE(a){this.a=a},
fE(a,b,c){var t=a.BYTES_PER_ELEMENT,s=(A.df(b,c,B.c.aQ(a.byteLength,t))-b)*t
if(B.c.a0(s,4)!==0)throw A.i(A.bU("The number of bytes to view must be a multiple of 4"))
return J.fn(B.a2.gbi(a),a.byteOffset+b*t,B.c.V(s,4))},
f6(a){return v.mangledGlobalNames[a]},
i1(a){throw A.y(A.fH(a),new Error())},
e9(){throw A.y(A.fJ(""),new Error())},
f5(){throw A.y(A.fI(""),new Error())},
hh(a,b,c,d,e){u.Z.a(a)
A.F(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
hi(a,b){u.Z.a(a)
u.j.a(b)
return A.fS(a,b,null)},
i_(a,b){return Math.pow(a,b)}},B={}
var w=[A,J,B]
var $={}
A.dT.prototype={}
J.c5.prototype={
L(a,b){return a===b},
gt(a){return A.ce(a)},
j(a){return"Instance of '"+A.cf(a)+"'"},
aL(a,b){throw A.i(A.eq(a,u.A.a(b)))},
gA(a){return A.aB(A.e2(this))}}
J.c7.prototype={
j(a){return String(a)},
gt(a){return a?519018:218159},
gA(a){return A.aB(u.y)},
$ir:1,
$ibT:1}
J.bb.prototype={
L(a,b){return null==b},
j(a){return"null"},
gt(a){return 0},
$ir:1}
J.bd.prototype={$iv:1}
J.ac.prototype={
gt(a){return 0},
j(a){return String(a)}}
J.cd.prototype={}
J.aw.prototype={}
J.O.prototype={
j(a){var t=a[$.f8()]
if(t==null)t=a[$.dI()]
if(t==null)return this.aP(a)
return"JavaScript function for "+J.b2(t)},
$iar:1}
J.aO.prototype={
gt(a){return 0},
j(a){return String(a)}}
J.aP.prototype={
gt(a){return 0},
j(a){return String(a)}}
J.l.prototype={
a_(a,b){return new A.Y(a,A.W(a).i("@<1>").B(b).i("Y<1,2>"))},
l(a,b){A.W(a).c.a(b)
a.$flags&1&&A.d(a,29)
a.push(b)},
H(a,b){var t
A.W(a).i("f<1>").a(b)
a.$flags&1&&A.d(a,"addAll",2)
if(Array.isArray(b)){this.aS(a,b)
return}for(t=J.T(b);t.m();)a.push(t.gn())},
aS(a,b){var t,s
u.r.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.i(A.ap(a))
for(s=0;s<t;++s)a.push(b[s])},
aH(a){a.$flags&1&&A.d(a,"clear","clear")
a.length=0},
G(a,b){return A.dh(a,b,null,A.W(a).c)},
u(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gbm(a){if(a.length>0)return a[0]
throw A.i(A.em())},
D(a,b,c,d,e){var t,s,r,q
A.W(a).i("f<1>").a(d)
a.$flags&2&&A.d(a,5)
A.df(b,c,a.length)
t=c-b
if(t===0)return
A.V(e,"skipCount")
s=A.m(d)
s=A.cw(J.dL(d.a,e),s.c,s.y[1])
s=A.bg(s,A.m(s).i("f.E"))
s.$flags=1
r=s
if(t>r.length)throw A.i(A.en())
if(0<b)for(q=t-1;q>=0;--q){if(!(q>=0&&q<r.length))return A.a(r,q)
a[b+q]=r[q]}else for(q=0;q<t;++q){if(!(q>=0&&q<r.length))return A.a(r,q)
a[b+q]=r[q]}},
j(a){return A.eo(a,"[","]")},
gq(a){return new J.an(a,a.length,A.W(a).i("an<1>"))},
gt(a){return A.ce(a)},
gk(a){return a.length},
h(a,b){A.F(b)
if(!(b>=0&&b<a.length))throw A.i(A.dw(a,b))
return a[b]},
p(a,b,c){A.W(a).c.a(c)
a.$flags&2&&A.d(a)
if(!(b>=0&&b<a.length))throw A.i(A.dw(a,b))
a[b]=c},
$iI:1,
$ik:1,
$if:1,
$ih:1}
J.c6.prototype={
bw(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.cf(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.d5.prototype={}
J.an.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.C(r)
throw A.i(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iz:1}
J.aM.prototype={
ac(a,b){var t
A.cr(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gag(b)
if(this.gag(a)===t)return 0
if(this.gag(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gag(a){return a===0?1/a<0:a<0},
ga1(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
C(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.i(A.cl(""+a+".toInt()"))},
W(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.i(A.cl(""+a+".ceil()"))},
bn(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.i(A.cl(""+a+".floor()"))},
ah(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.i(A.cl(""+a+".round()"))},
P(a,b,c){if(this.ac(b,c)>0)throw A.i(A.eZ(b))
if(this.ac(a,b)<0)return b
if(this.ac(a,c)>0)return c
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
a0(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
aQ(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.aB(a,b)},
V(a,b){return(a|0)===a?a/b|0:this.aB(a,b)},
aB(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.i(A.cl("Result of truncating division is "+A.q(t)+": "+A.q(a)+" ~/ "+b))},
bc(a,b){var t
if(a>0)t=this.bb(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
bb(a,b){return b>31?0:a>>>b},
gA(a){return A.aB(u.q)},
$ib:1,
$iH:1}
J.aL.prototype={
ga1(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
gA(a){return A.aB(u.S)},
$ir:1,
$ie:1}
J.bc.prototype={
gA(a){return A.aB(u.i)},
$ir:1}
J.aN.prototype={
aO(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
ak(a,b,c){return a.substring(b,A.df(b,c,a.length))},
R(a,b){var t=a.indexOf(b,0)
return t},
j(a){return a},
gt(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gA(a){return A.aB(u.N)},
gk(a){return a.length},
$iI:1,
$ir:1,
$ies:1,
$ij:1}
A.ak.prototype={
gq(a){return new A.b3(J.T(this.gO()),A.m(this).i("b3<1,2>"))},
gk(a){return J.U(this.gO())},
G(a,b){var t=A.m(this)
return A.cw(J.dL(this.gO(),b),t.c,t.y[1])},
u(a,b){return A.m(this).y[1].a(J.dK(this.gO(),b))},
j(a){return J.b2(this.gO())}}
A.b3.prototype={
m(){return this.a.m()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iz:1}
A.ao.prototype={
gO(){return this.a}}
A.bC.prototype={$ik:1}
A.bB.prototype={
h(a,b){return this.$ti.y[1].a(J.fl(this.a,A.F(b)))},
p(a,b,c){var t=this.$ti
J.fm(this.a,b,t.c.a(t.y[1].a(c)))},
D(a,b,c,d,e){var t=this.$ti
J.fr(this.a,b,c,A.cw(t.i("f<2>").a(d),t.y[1],t.c),e)},
M(a,b,c,d){return this.D(0,b,c,d,0)},
$ik:1,
$ih:1}
A.Y.prototype={
a_(a,b){return new A.Y(this.a,this.$ti.i("@<1>").B(b).i("Y<1,2>"))},
gO(){return this.a}}
A.aQ.prototype={
j(a){return"LateInitializationError: "+this.a}}
A.dg.prototype={}
A.k.prototype={}
A.A.prototype={
gq(a){var t=this
return new A.a1(t,t.gk(t),A.m(t).i("a1<A.E>"))},
aK(a,b,c){var t=A.m(this)
return new A.bi(this,t.B(c).i("1(A.E)").a(b),t.i("@<A.E>").B(c).i("bi<1,2>"))},
G(a,b){return A.dh(this,b,null,A.m(this).i("A.E"))}}
A.bw.prototype={
gaZ(){var t=J.U(this.a),s=this.c
if(s==null||s>t)return t
return s},
gbe(){var t=J.U(this.a),s=this.b
if(s>t)return t
return s},
gk(a){var t,s=J.U(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
u(a,b){var t=this,s=t.gbe()+b
if(b<0||s>=t.gaZ())throw A.i(A.dQ(b,t.gk(0),t,"index"))
return J.dK(t.a,s)},
G(a,b){var t,s,r=this
A.V(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.b7(r.$ti.i("b7<1>"))
return A.dh(r.a,t,s,r.$ti.c)},
ai(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.S(o),m=n.gk(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.dS(0,o):J.dR(0,o)}s=A.dV(t,n.u(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.p(s,r,n.u(o,p+r))
if(n.gk(o)<m)throw A.i(A.ap(q))}return s}}
A.a1.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t,s=this,r=s.a,q=J.S(r),p=q.gk(r)
if(s.b!==p)throw A.i(A.ap(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.u(r,t);++s.c
return!0},
$iz:1}
A.au.prototype={
gq(a){var t=this.a
return new A.bh(t.gq(t),this.b,A.m(this).i("bh<1,2>"))},
gk(a){var t=this.a
return t.gk(t)},
u(a,b){var t=this.a
return this.b.$1(t.u(t,b))}}
A.b6.prototype={$ik:1}
A.bh.prototype={
m(){var t=this,s=t.b
if(s.m()){t.a=t.c.$1(s.gn())
return!0}t.a=null
return!1},
gn(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iz:1}
A.bi.prototype={
gk(a){return J.U(this.a)},
u(a,b){return this.b.$1(J.dK(this.a,b))}}
A.a3.prototype={
G(a,b){A.cv(b,"count",u.S)
A.V(b,"count")
return new A.a3(this.a,this.b+b,A.m(this).i("a3<1>"))},
gq(a){var t=this.a
return new A.bt(t.gq(t),this.b,A.m(this).i("bt<1>"))}}
A.aH.prototype={
gk(a){var t=this.a,s=t.gk(t)-this.b
if(s>=0)return s
return 0},
G(a,b){A.cv(b,"count",u.S)
A.V(b,"count")
return new A.aH(this.a,this.b+b,this.$ti)},
$ik:1}
A.bt.prototype={
m(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.m()
this.b=0
return t.m()},
gn(){return this.a.gn()},
$iz:1}
A.b7.prototype={
gq(a){return B.u},
gk(a){return 0},
u(a,b){throw A.i(A.av(b,0,0,"index",null))},
G(a,b){A.V(b,"count")
return this},
ai(a,b){var t=this.$ti.c
return b?J.dS(0,t):J.dR(0,t)}}
A.b8.prototype={
m(){return!1},
gn(){throw A.i(A.em())},
$iz:1}
A.N.prototype={}
A.br.prototype={
gk(a){return J.U(this.a)},
u(a,b){var t=this.a,s=J.S(t)
return s.u(t,s.gk(t)-1-b)}}
A.ah.prototype={
gt(a){var t=this._hashCode
if(t!=null)return t
t=664597*B.d.gt(this.a)&536870911
this._hashCode=t
return t},
j(a){return'Symbol("'+A.fV(this)+'")'},
L(a,b){if(b==null)return!1
return b instanceof A.ah&&this.a===b.a},
$iaT:1}
A.bQ.prototype={}
A.az.prototype={$r:"+(1,2)",$s:1}
A.al.prototype={$r:"+(1,2,3)",$s:2}
A.b5.prototype={}
A.b4.prototype={
j(a){return A.da(this)},
gK(){return new A.aX(this.bl(),A.m(this).i("aX<E<1,2>>"))},
bl(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gK(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gJ(),p=p.gq(p),o=A.m(t),n=o.y[1],o=o.i("E<1,2>")
case 2:if(!p.m()){s=3
break}m=p.gn()
l=t.h(0,m)
s=4
return a.b=new A.E(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$iB:1}
A.aq.prototype={
gk(a){return this.b.length},
gau(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
v(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.v(b))return null
return this.b[this.a[b]]},
I(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gau()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gJ(){return new A.bD(this.gau(),this.$ti.i("bD<1>"))}}
A.bD.prototype={
gk(a){return this.a.length},
gq(a){var t=this.a
return new A.bE(t,t.length,this.$ti.i("bE<1>"))}}
A.bE.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iz:1}
A.c8.prototype={
gbq(){var t=this.a
if(t instanceof A.ah)return t
return this.a=new A.ah(A.x(t))},
gbs(){var t,s,r,q,p,o=this
if(o.c===1)return B.m
t=o.d
s=J.S(t)
r=s.gk(t)-J.U(o.e)-o.f
if(r===0)return B.m
q=[]
for(p=0;p<r;++p)q.push(s.h(t,p))
q.$flags=3
return q},
gbr(){var t,s,r,q,p,o,n,m,l=this
if(l.c!==0)return B.p
t=l.e
s=J.S(t)
r=s.gk(t)
q=l.d
p=J.S(q)
o=p.gk(q)-r-l.f
if(r===0)return B.p
n=new A.a_(u.W)
for(m=0;m<r;++m)n.p(0,new A.ah(A.x(s.h(t,m))),p.h(q,o+m))
return new A.b5(n,u._)},
$iel:1}
A.de.prototype={
$2(a,b){var t
A.x(a)
t=this.a
t.b=t.b+"$"+a
B.a.l(this.b,a)
B.a.l(this.c,b);++t.a},
$S:3}
A.bs.prototype={}
A.di.prototype={
F(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.bp.prototype={
j(a){return"Null check operator used on a null value"}}
A.c9.prototype={
j(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.ck.prototype={
j(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.dd.prototype={
j(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.ab.prototype={
j(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.f7(s==null?"unknown":s)+"'"},
$iar:1,
gbx(){return this},
$C:"$1",
$R:1,
$D:null}
A.bX.prototype={$C:"$0",$R:0}
A.bY.prototype={$C:"$2",$R:2}
A.ci.prototype={}
A.ch.prototype={
j(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.f7(t)+"'"}}
A.aG.prototype={
L(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aG))return!1
return this.$_target===b.$_target&&this.a===b.a},
gt(a){return(A.f2(this.a)^A.ce(this.$_target))>>>0},
j(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cf(this.a)+"'")}}
A.cg.prototype={
j(a){return"RuntimeError: "+this.a}}
A.dn.prototype={}
A.a_.prototype={
gk(a){return this.a},
gJ(){return new A.at(this,A.m(this).i("at<1>"))},
gK(){return new A.as(this,A.m(this).i("as<1,2>"))},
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
return r}else return this.bo(b)},
bo(a){var t,s,r=this.d
if(r==null)return null
t=this.b1(r,a)
s=this.ae(t,a)
if(s<0)return null
return t[s].b},
p(a,b,c){var t,s,r,q,p,o,n=this,m=A.m(n)
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.am(t==null?n.b=n.a6():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.am(s==null?n.c=n.a6():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.a6()
q=n.ad(b)
p=r[q]
if(p==null)r[q]=[n.a7(b,c)]
else{o=n.ae(p,b)
if(o>=0)p[o].b=c
else p.push(n.a7(b,c))}}},
bt(a,b){if((b&0x3fffffff)===b)return this.b9(this.c,b)
else return this.bp(b)},
bp(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.ad(a)
s=o[t]
r=p.ae(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.aF(q)
if(s.length===0)delete o[t]
return q.b},
I(a,b){var t,s,r=this
A.m(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.i(A.ap(r))
t=t.c}},
am(a,b,c){var t,s=A.m(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.a7(b,c)
else t.b=c},
b9(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.aF(t)
delete a[b]
return t.b},
az(){this.r=this.r+1&1073741823},
a7(a,b){var t=this,s=A.m(t),r=new A.d8(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.az()
return r},
aF(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.az()},
ad(a){return J.a9(a)&1073741823},
b1(a,b){return a[this.ad(b)]},
ae(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a8(a[s].a,b))return s
return-1},
j(a){return A.da(this)},
a6(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$iep:1}
A.d8.prototype={}
A.at.prototype={
gk(a){return this.a.a},
gq(a){var t=this.a
return new A.bf(t,t.r,t.e,this.$ti.i("bf<1>"))},
aI(a,b){return this.a.v(b)}}
A.bf.prototype={
gn(){return this.d},
m(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.i(A.ap(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iz:1}
A.as.prototype={
gk(a){return this.a.a},
gq(a){var t=this.a
return new A.be(t,t.r,t.e,this.$ti.i("be<1,2>"))}}
A.be.prototype={
gn(){var t=this.d
t.toString
return t},
m(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.i(A.ap(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.E(t.a,t.b,s.$ti.i("E<1,2>"))
s.c=t.c
return!0}},
$iz:1}
A.dA.prototype={
$1(a){return this.a(a)},
$S:4}
A.dB.prototype={
$2(a,b){return this.a(a,b)},
$S:5}
A.dC.prototype={
$1(a){return this.a(A.x(a))},
$S:6}
A.a5.prototype={
j(a){return this.aC(!1)},
aC(a){var t,s,r,q,p,o=this.b_(),n=this.a4(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.a(n,r)
p=n[r]
m=a?m+A.eu(p):m+A.q(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
b_(){var t,s=this.$s
while($.dm.length<=s)B.a.l($.dm,null)
t=$.dm[s]
if(t==null){t=this.aX()
B.a.p($.dm,s,t)}return t},
aX(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.c(new Array(m),u.f)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.p(l,r,s[t])}}l=A.fL(l,!1,u.K)
l.$flags=3
return l}}
A.aV.prototype={
a4(){return[this.a,this.b]},
L(a,b){if(b==null)return!1
return b instanceof A.aV&&this.$s===b.$s&&J.a8(this.a,b.a)&&J.a8(this.b,b.b)},
gt(a){return A.er(this.$s,this.a,this.b,B.f)}}
A.aW.prototype={
a4(){return[this.a,this.b,this.c]},
L(a,b){var t=this
if(b==null)return!1
return b instanceof A.aW&&t.$s===b.$s&&J.a8(t.a,b.a)&&J.a8(t.b,b.b)&&J.a8(t.c,b.c)},
gt(a){var t=this
return A.er(t.$s,t.a,t.b,t.c)}}
A.ae.prototype={
gA(a){return B.ab},
aG(a,b,c){A.e1(a,b,c)
if(c==null)c=B.c.V(a.byteLength-b,4)
return new Int32Array(a,b,c)},
$ir:1,
$iae:1}
A.ad.prototype={$iad:1}
A.bl.prototype={
gbi(a){if(((a.$flags|0)&2)!==0)return new A.dr(a.buffer)
else return a.buffer},
b3(a,b,c,d){var t=A.av(b,0,c,d,null)
throw A.i(t)},
ap(a,b,c,d){if(b>>>0!==b||b>c)this.b3(a,b,c,d)}}
A.dr.prototype={
aG(a,b,c){var t=A.fP(this.a,b,c)
t.$flags=3
return t}}
A.ca.prototype={
gA(a){return B.ac},
$ir:1,
$iee:1}
A.G.prototype={
gk(a){return a.length},
aA(a,b,c,d,e){var t,s,r
u.aa.a(d)
t=a.length
this.ap(a,b,t,"start")
this.ap(a,c,t,"end")
if(b>c)throw A.i(A.av(b,0,c,null,null))
s=c-b
r=d.length
if(r-e<s)throw A.i(A.ew("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iI:1,
$iZ:1}
A.af.prototype={
h(a,b){A.F(b)
A.bS(b,a,a.length)
return a[b]},
p(a,b,c){A.dt(c)
a.$flags&2&&A.d(a)
A.bS(b,a,a.length)
a[b]=c},
D(a,b,c,d,e){u.l.a(d)
a.$flags&2&&A.d(a,5)
if(u.Q.b(d)){this.aA(a,b,c,d,e)
return}this.al(a,b,c,d,e)},
M(a,b,c,d){return this.D(a,b,c,d,0)},
$ik:1,
$if:1,
$ih:1}
A.a2.prototype={
p(a,b,c){A.F(c)
a.$flags&2&&A.d(a)
A.bS(b,a,a.length)
a[b]=c},
D(a,b,c,d,e){u.Y.a(d)
a.$flags&2&&A.d(a,5)
if(u.cu.b(d)){this.aA(a,b,c,d,e)
return}this.al(a,b,c,d,e)},
M(a,b,c,d){return this.D(a,b,c,d,0)},
$ik:1,
$if:1,
$ih:1}
A.cb.prototype={
gA(a){return B.ad},
$ir:1,
$iaJ:1}
A.bj.prototype={
gA(a){return B.ae},
$ir:1,
$iD:1}
A.bk.prototype={
gA(a){return B.af},
h(a,b){A.F(b)
A.bS(b,a,a.length)
return a[b]},
$ir:1,
$iaK:1}
A.bm.prototype={
gA(a){return B.ah},
h(a,b){A.F(b)
A.bS(b,a,a.length)
return a[b]},
$ir:1,
$iaj:1}
A.bn.prototype={
gA(a){return B.ai},
gk(a){return a.length},
h(a,b){A.F(b)
A.bS(b,a,a.length)
return a[b]},
$ir:1,
$idY:1}
A.bF.prototype={}
A.bG.prototype={}
A.bH.prototype={}
A.bI.prototype={}
A.P.prototype={
i(a){return A.bO(v.typeUniverse,this,a)},
B(a){return A.eL(v.typeUniverse,this,a)}}
A.co.prototype={}
A.dp.prototype={
j(a){return A.J(this.a,null)}}
A.cn.prototype={
j(a){return this.a}}
A.bK.prototype={}
A.bJ.prototype={
gn(){var t=this.b
return t==null?this.$ti.c.a(t):t},
ba(a,b){var t,s,r
a=A.F(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
m(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.m()){p.b=t.gn()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.ba(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.eF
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
p.a=A.eF
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.i(A.ew("sync*"))}return!1},
by(a){var t,s,r=this
if(a instanceof A.aX){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.l(s,r.a)
r.a=t
return 2}else{r.d=J.T(a)
return 2}},
$iz:1}
A.aX.prototype={
gq(a){return new A.bJ(this.a(),this.$ti.i("bJ<1>"))}}
A.p.prototype={
gq(a){return new A.a1(a,this.gk(a),A.a7(a).i("a1<p.E>"))},
u(a,b){return this.h(a,b)},
G(a,b){return A.dh(a,b,null,A.a7(a).i("p.E"))},
a_(a,b){return new A.Y(a,A.a7(a).i("@<p.E>").B(b).i("Y<1,2>"))},
D(a,b,c,d,e){var t,s,r,q,p
A.a7(a).i("f<p.E>").a(d)
A.df(b,c,this.gk(a))
t=c-b
if(t===0)return
A.V(e,"skipCount")
if(u.j.b(d)){s=e
r=d}else{r=J.dL(d,e).ai(0,!1)
s=0}q=J.S(r)
if(s+t>q.gk(r))throw A.i(A.en())
if(s<b)for(p=t-1;p>=0;--p)this.p(a,b+p,q.h(r,s+p))
else for(p=0;p<t;++p)this.p(a,b+p,q.h(r,s+p))},
M(a,b,c,d){return this.D(a,b,c,d,0)},
R(a,b){var t
for(t=0;t<this.gk(a);++t)if(J.a8(this.h(a,t),b))return t
return-1},
aj(a,b,c){A.a7(a).i("f<p.E>").a(c)
this.M(a,b,b+c.length,c)},
j(a){return A.eo(a,"[","]")}}
A.u.prototype={
I(a,b){var t,s,r,q=A.m(this)
q.i("~(u.K,u.V)").a(b)
for(t=this.gJ(),t=t.gq(t),q=q.i("u.V");t.m();){s=t.gn()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gK(){return this.gJ().aK(0,new A.d9(this),A.m(this).i("E<u.K,u.V>"))},
v(a){return this.gJ().aI(0,a)},
gk(a){var t=this.gJ()
return t.gk(t)},
j(a){return A.da(this)},
$iB:1}
A.d9.prototype={
$1(a){var t=this.a,s=A.m(t)
s.i("u.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("u.V").a(t)
return new A.E(a,t,s.i("E<u.K,u.V>"))},
$S(){return A.m(this.a).i("E<u.K,u.V>(u.K)")}}
A.db.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.q(a)
s.a=(s.a+=t)+": "
t=A.q(b)
s.a+=t},
$S:7}
A.bP.prototype={}
A.aR.prototype={
h(a,b){return this.a.h(0,b)},
v(a){return this.a.v(a)},
I(a,b){this.a.I(0,this.$ti.i("~(1,2)").a(b))},
gk(a){return this.a.a},
j(a){return A.da(this.a)},
gK(){var t=this.a
return new A.as(t,t.$ti.i("as<1,2>"))},
$iB:1}
A.by.prototype={}
A.aY.prototype={}
A.cp.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.b8(b):t}},
gk(a){return this.b==null?this.c.a:this.X().length},
gJ(){if(this.b==null){var t=this.c
return new A.at(t,A.m(t).i("at<1>"))}return new A.cq(this)},
v(a){if(this.b==null)return this.c.v(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
I(a,b){var t,s,r,q,p=this
u.cQ.a(b)
if(p.b==null)return p.c.I(0,b)
t=p.X()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.du(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.i(A.ap(p))}},
X(){var t=u.aL.a(this.c)
if(t==null)t=this.c=A.c(Object.keys(this.a),u.s)
return t},
b8(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.du(this.a[a])
return this.b[a]=t}}
A.cq.prototype={
gk(a){return this.a.gk(0)},
u(a,b){var t=this.a
if(t.b==null)t=t.gJ().u(0,b)
else{t=t.X()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gq(a){var t=this.a
if(t.b==null){t=t.gJ()
t=t.gq(t)}else{t=t.X()
t=new J.an(t,t.length,A.W(t).i("an<1>"))}return t},
aI(a,b){return this.a.v(b)}}
A.bZ.prototype={}
A.c0.prototype={}
A.d6.prototype={
bj(a,b){var t=A.hC(a,this.gbk().a)
return t},
gbk(){return B.G}}
A.d7.prototype={}
A.dc.prototype={
$2(a,b){var t,s,r
u.cm.a(a)
t=this.b
s=this.a
r=(t.a+=s.a)+a.a
t.a=r
t.a=r+": "
r=A.aI(b)
t.a+=r
s.a=", "},
$S:8}
A.t.prototype={}
A.bV.prototype={
j(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.aI(t)
return"Assertion failed"}}
A.bx.prototype={}
A.aa.prototype={
ga3(){return"Invalid argument"+(!this.a?"(s)":"")},
ga2(){return""},
j(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.q(q),o=t.ga3()+r+p
if(!t.a)return o
return o+t.ga2()+": "+A.aI(t.gaf())},
gaf(){return this.b}}
A.bq.prototype={
gaf(){return A.bR(this.b)},
ga3(){return"RangeError"},
ga2(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.q(r):""
else if(r==null)t=": Not greater than or equal to "+A.q(s)
else if(r>s)t=": Not in inclusive range "+A.q(s)+".."+A.q(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.q(s)
return t}}
A.c4.prototype={
gaf(){return A.F(this.b)},
ga3(){return"RangeError"},
ga2(){if(A.F(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gk(a){return this.f}}
A.cc.prototype={
j(a){var t,s,r,q,p,o,n,m,l=this,k={},j=new A.bv("")
k.a=""
t=l.c
for(s=t.length,r=0,q="",p="";r<s;++r,p=", "){o=t[r]
j.a=q+p
q=A.aI(o)
q=j.a+=q
k.a=", "}l.d.I(0,new A.dc(k,j))
n=A.aI(l.a)
m=j.j(0)
return"NoSuchMethodError: method not found: '"+l.b.a+"'\nReceiver: "+n+"\nArguments: ["+m+"]"}}
A.bz.prototype={
j(a){return"Unsupported operation: "+this.a}}
A.cj.prototype={
j(a){return"UnimplementedError: "+this.a}}
A.aS.prototype={
j(a){return"Bad state: "+this.a}}
A.c_.prototype={
j(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.aI(t)+"."}}
A.bu.prototype={
j(a){return"Stack Overflow"},
$it:1}
A.d4.prototype={
j(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.f.prototype={
a_(a,b){return A.cw(this,A.m(this).i("f.E"),b)},
aK(a,b,c){var t=A.m(this)
return A.fM(this,t.B(c).i("1(f.E)").a(b),t.i("f.E"),c)},
ai(a,b){var t=A.bg(this,A.m(this).i("f.E"))
t.$flags=1
return t},
gk(a){var t,s=this.gq(this)
for(t=0;s.m();)++t
return t},
G(a,b){return A.fU(this,b,A.m(this).i("f.E"))},
u(a,b){var t,s
A.V(b,"index")
t=this.gq(this)
for(s=b;t.m();){if(s===0)return t.gn();--s}throw A.i(A.dQ(b,b-s,this,"index"))},
j(a){return A.fF(this,"(",")")}}
A.E.prototype={
j(a){return"MapEntry("+A.q(this.a)+": "+A.q(this.b)+")"}}
A.bo.prototype={
gt(a){return A.n.prototype.gt.call(this,0)},
j(a){return"null"}}
A.n.prototype={$in:1,
L(a,b){return this===b},
gt(a){return A.ce(this)},
j(a){return"Instance of '"+A.cf(this)+"'"},
aL(a,b){throw A.i(A.eq(this,u.A.a(b)))},
gA(a){return A.hP(this)},
toString(){return this.j(this)}}
A.bv.prototype={
gk(a){return this.a.length},
j(a){var t=this.a
return t.charCodeAt(0)==0?t:t}}
A.ay.prototype={}
A.cy.prototype={}
A.cz.prototype={
$1(a){var t,s=A.c([],u.n)
for(t=J.T(u.j.a(this.a.h(0,a)));t.m();)s.push(A.cr(t.gn())/100)
return new Float32Array(A.R(s))},
$S:9}
A.c2.prototype={
bh(a,b){var t,s,r,q,p,o,n,m,l,k=B.b.P(a,0,1)*10,j=Math.min(B.b.bn(k),9),i=k-j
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
A.cB.prototype={
h(a,b){var t,s
if(this.a.v(b)){t=this.c
s=t.h(0,b)
if(s==null){s=this.bg(b)
t.p(0,b,s)
t=s}else t=s}else t=null
return t},
bg(a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1={},a2=u.a.a(this.a.h(0,a7)),a3=A.F(a2.h(0,"c")),a4=new Uint8Array(a3),a5=a3*11,a6=new Float32Array(a5)
a1.a=A.F(a2.h(0,"o"))*2
t=new A.cC(a1,this)
for(s=0;s<a3;++s){B.a3.p(a4,s,t.$0())
r=s-111
if(s>=51)q=r>=0&&B.c.a0(r,9)<3
else q=!0
p=q?0.01:0.0001
o=t.$0()
n=s*11
if(!(n<a5))return A.a(a6,n)
a6[n]=o*p
m=1
for(;;){if(!(m<11&&a4[s]===0))break
l=t.$0()
if(typeof l!=="number")return A.ct(l)
o+=l
l=n+m
if(!(l<a5))return A.a(a6,l)
a6[l]=o*p;++m}}a5=u.j
n=u.q
k=J.aF(a5.a(a2.h(0,"w")),n)
l=A.c([],u.U)
for(j=J.T(a5.a(a2.h(0,"s")));j.m();)l.push(J.aF(a5.a(j.gn()),n))
n=A.c1(a5.a(a2.h(0,"b")))
j=A.cr(a2.h(0,"y"))
i=A.bR(a2.h(0,"p"))
if(i==null)i=10
h=A.bR(a2.h(0,"z"))
if(h==null)h=1
g=A.bR(a2.h(0,"r"))
if(g==null)g=26
f=A.bR(a2.h(0,"i"))
if(f==null)f=1
e=J.a8(a2.h(0,"l"),1)
d=u.S
c=A.a0(d,u.i)
for(b=k.a,a=J.S(b),a0=k.$ti.y[1],m=0;m<a.gk(b);m+=2)c.p(0,J.fs(a0.a(a.h(b,m))),a0.a(a.h(b,m+1)))
return new A.c2(a4,a6,l,n,j,i,h,g,f,e,c,J.aF(a5.a(a2.h(0,"h")),d))}}
A.cC.prototype={
$0(){var t=this.a,s=this.b.b.getInt16(t.a,!0)
t.a+=2
return s},
$S:10}
A.cA.prototype={}
A.d3.prototype={}
A.dk.prototype={}
A.Q.prototype={}
A.bA.prototype={
gaM(){var t=this.x
return t===$?this.x=1/this.r:t}}
A.cE.prototype={
bu(a,b,c,d,e,f,g,h,i,j){var t,s,r,q,p,o,n=this
u.bS.a(i)
t=n.b.h(0,a)
if(t==null)return null
t.bh(b,n.d)
s=n.c
s.ax=0
r=A.c([],u.h)
q=A.c([],u.x)
n.b7(t,e,i==null?t.Q:i,r,q)
p=s.ax
n.bd(t,e,r,q)
s=j==null?t.f:j
o=t.r
return n.b4(t,s,o,c,f,e,h,1.06,g,!0,r,q,p)},
ab(a){var t,s=this.e
s===$&&A.e9()
t=this.a.a
t=s.h(0,t.R(t,a))
return t==null?0:t},
b7(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this
u.B.a(a4)
u.H.a(a5)
u.p.a(a6)
a1.e=a4
t=a1.d
s=a1.a.f
if(!(a3<s.length))return A.a(s,a3)
r=s[a3]
A.ba(t,51)
A.ba(t,57)
A.ba(t,63)
A.c3(t,54,51)
A.c3(t,60,57)
A.c3(t,66,63)
s=a1.f
A.dN(s,t,54,51)
q=a1.r
A.dN(q,t,60,57)
A.dN(a1.w,t,66,63)
for(p=a1.x,o=a1.y,n=a1.z,m=a1.Q,l=a1.as,k=a1.at,j=0;j<2;++j){i=j*3
h=15+i
g=j*9
f=69+g
a1.Z(p[j],9+i,h,f)
e=21+i
a1.Z(o[j],h,e,f+3)
a1.aT(n[j],e,f+6,105+i)
f=33+i
g=87+g
a1.Z(m[j],27+i,f,g)
e=39+i
a1.Z(l[j],f,e,g+3)
a1.aq(k[j],e,45+i,g+6,l[j])}i=r.h(0,"torso")
i.toString
a1.bf(i,a5)
i=r.h(0,"head")
i.toString
a1.b2(i,a5)
i=r.h(0,"neck")
i.toString
a1.b6(i,a5)
for(i=a2.as,h=i.a,g=J.M(h),i=i.$ti.y[1],j=0;j<2;++j){f=r.h(0,"upper")
f.toString
e=3+j
a1.T(f,p[j],e,a5)
f=r.h(0,"fore")
f.toString
d=5+j
a1.av(f,o[j],d,a5,J.a8(i.a(g.h(h,j)),1))
f=B.a.h(B.o,i.a(g.h(h,j)))
f=r.h(0,f+(j===0?"":"L"))
f.toString
a1.T(f,n[j],7+j,a5)
f=r.h(0,"thigh"+j)
f.toString
c=9+j
a1.T(f,m[j],c,a5)
f=r.h(0,"shin")
f.toString
b=11+j
a1.T(f,l[j],b,a5)
f=r.h(0,"shoe")
f.toString
a=13+j
a1.T(f,k[j],a,a5)
f=j*3
a0=15+f
a1.S(a6,9+f,a0,2.7,e)
a1.S(a6,a0,21+f,1.8,d)
d=33+f
a1.S(a6,27+f,d,3.9,c)
c=39+f
a1.S(a6,d,c,2.2,b)
a1.S(a6,c,45+f,1.6,a)}p=new A.cW(t,a6)
p.$6(0,51,s,1,2.2,4.6)
p.$6(3,57,q,12,1.6,4.4)
p.$6(3,57,q,22,3.6,4.9)
q=t[6]
p=t[7]
s=t[8]
B.a.l(a6,A.aU(q,p-0.1,s,q,p,s,4.1,1))},
aq(a,b,c,d,e){var t,s,r,q,p,o,n=this.d
for(t=e==null,s=a.$flags|0,r=0;r<3;++r){q=b+r
if(!(q<400))return A.a(n,q)
p=n[q]
s&2&&A.d(a)
if(!(r<12))return A.a(a,r)
a[r]=p
p=3+r
o=c+r
if(!(o<400))return A.a(n,o)
o=n[o]
q=n[q]
if(!(p<12))return A.a(a,p)
a[p]=o-q
q=6+r
o=d+r
if(!(o<400))return A.a(n,o)
o=n[o]
p=t?0:e[q]*0.1
if(!(q<12))return A.a(a,q)
a[q]=o+p}A.dO(a)},
Z(a,b,c,d){return this.aq(a,b,c,d,null)},
aT(a,b,c,d){var t,s,r,q,p=this.d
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
r=d+s
if(!(r<400))return A.a(p,r)
r=p[r]
if(!(q<12))return A.a(a,q)
a[q]=r}A.dO(a)},
S(a,b,c,d,e){var t,s,r,q,p,o,n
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
return B.a.l(a,A.aU(s,r,q,p,o,t[n],d,e))},
ar(a){var t,s,r,q,p
u.L.a(a)
for(t=J.S(a),s=0,r=0;r<t.gk(a);r+=2){q=this.e
q===$&&A.e9()
q=q.h(0,t.h(a,r))
if(q==null)q=0
p=q*t.h(a,r+1)/100
if(p>s)s=p}return s},
bf(c1,c2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this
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
b0=A.o(6,17,a7)
b1=1-b0
b2=t.ax++
if(!(a4<k))return A.a(l,a4)
b3=l[a4]
if(!(a6<k))return A.a(l,a6)
b4=l[a6]
if(!(a8<k))return A.a(l,a8)
b5=new A.cZ(c0,b1,s,a5,a7,a9,b0)
b6=new A.d_(c0,b1,b3,s,b4,l[a8],b0)
B.e.p(j,b2,b5.$1(0))
B.e.p(i,b2,b5.$1(1))
B.e.p(h,b2,b5.$1(2))
c0.U(b2,b6.$1(0),b6.$1(1),b6.$1(2))
if(!(a3<f.length))return A.a(f,a3)
a8=c0.ar(f[a3])
e&2&&A.d(g)
if(!(b2<24e3))return A.a(g,b2)
g[b2]=a8
a8=q[a3]
c&2&&A.d(d)
d[b2]=a8
a&2&&A.d(b)
b[b2]=0
a1&2&&A.d(a0)
a0[b2]=0
if(a7>12){for(b7=0;b7<2;++b7){b8=a2[b7]
b9=c0.Y(b2,b8)
if(b9<13)c0.E(b2,b8,"upper",2+-1.88*A.o(4,9.5,b9))}if(a7>26)c0.aw(b2,2.4)}else for(b7=0;b7<2;++b7){b8=o[b7]
b9=c0.Y(b2,b8)
if(b9<16)c0.E(b2,b8,"thigh",2.4+-2.25*A.o(6,13,b9))}}B.a.l(c2,new A.Q(r,t.ax-r,0,c1.d,c1.f))},
b2(b6,b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this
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
if(!(b0<24e3))return A.a(l,b0)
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
b5.U(b0,k[0]*b1+s[63]*b2+s[66]*b3,k[1]*b1+s[64]*b2+s[67]*b3,k[2]*b1+s[65]*b2+s[68]*b3)
d&2&&A.d(e)
e[b0]=0
b&2&&A.d(c)
c[b0]=0
a0&2&&A.d(a)
a[b0]=0
a2&2&&A.d(a1)
a1[b0]=1
if(a7<1)b5.aw(b0,0.8)}B.a.l(b7,new A.Q(r,t.ax-r,0,b6.d,b6.f))},
b6(c1,c2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this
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
A.dO(m)
k=c0.ab("neck")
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
if(!(b5<24e3))return A.a(h,b5)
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
c0.U(b5,b9*b1+b8*a9,m[7]*b1+m[10]*a9,m[8]*b1+m[11]*a9)
a1&2&&A.d(a0)
a0[b5]=k
a3&2&&A.d(a2)
a2[b5]=0
a5&2&&A.d(a4)
a4[b5]=0
a7&2&&A.d(a6)
a6[b5]=2
c0.a5(b5,2.4)}B.a.l(c2,new A.Q(s,t.ax-s,0,c1.d,c1.f))},
av(d6,d7,d8,d9,e0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5=this
u.H.a(d9)
t=d5.c
s=t.ax
r=(d8+1)%2
if(d8===5||d8===6)if(e0)q=1.7
else{p=d5.z[r]
p=1.2*(1-A.o(0.8,0.97,d7[3]*p[3]+d7[4]*p[4]+d7[5]*p[5]))
q=p}else q=0
for(p=d6.c,o=p.length,n=13!==d8,m=11!==d8,l=9!==d8,k=7!==d8,j=5!==d8,i=3!==d8,h=d6.a,g=h.length,f=d6.b,e=f.length,d=t.a,c=d.$flags|0,b=t.b,a=b.$flags|0,a0=t.c,a1=a0.$flags|0,a2=t.r,a3=d6.e,a4=a2.$flags|0,a5=t.w,a6=a5.$flags|0,a7=t.x,a8=a7.$flags|0,a9=t.y,b0=a9.$flags|0,b1=4===d8,b2=6===d8,b3=8===d8,b4=10===d8,b5=12===d8,b6=14===d8,b7=d5.as,b8=d5.Q,b9=d5.at,c0=d5.y,c1=d5.x,c2=d5.z,c3=0;c3<o;++c3){c4=c3*3
if(!(c4<g))return A.a(h,c4)
c5=h[c4]
c6=c5+q*A.o(5,11,c5)
c5=c4+1
if(!(c5<g))return A.a(h,c5)
c7=h[c5]
c8=c4+2
if(!(c8<g))return A.a(h,c8)
c9=h[c8]
d0=t.ax++
if(!(c4<e))return A.a(f,c4)
d1=f[c4]
if(!(c5<e))return A.a(f,c5)
d2=f[c5]
if(!(c8<e))return A.a(f,c8)
d3=f[c8]
c8=d7[0]
c5=d7[3]
c4=d7[6]
d4=d7[9]
c&2&&A.d(d)
if(!(d0<24e3))return A.a(d,d0)
d[d0]=c8+c5*c6+c4*c7+d4*c9
d4=d7[1]
c4=d7[4]
c5=d7[7]
c8=d7[10]
a&2&&A.d(b)
b[d0]=d4+c4*c6+c5*c7+c8*c9
c8=d7[2]
c5=d7[5]
c4=d7[8]
d4=d7[11]
a1&2&&A.d(a0)
a0[d0]=c8+c5*c6+c4*c7+d4*c9
d5.U(d0,d7[3]*d1+d7[6]*d2+d7[9]*d3,d7[4]*d1+d7[7]*d2+d7[10]*d3,d7[5]*d1+d7[8]*d2+d7[11]*d3)
if(!(c3<a3.length))return A.a(a3,c3)
d4=d5.ar(a3[c3])
a4&2&&A.d(a2)
a2[d0]=d4
d4=p[c3]
a6&2&&A.d(a5)
a5[d0]=d4
a8&2&&A.d(a7)
a7[d0]=0
b0&2&&A.d(a9)
a9[d0]=d8
if(!i||b1){if(c6<10)d5.a5(d0,2+-1.88*A.o(4,9.5,d5.Y(d0,d7)))
if(c6>11)d5.E(d0,c0[r],"fore",0.8)
continue}if(!j||b2){if(c6<5)d5.E(d0,c1[r],"upper",0.8)
if(c6>8)d5.E(d0,c2[r],"hand",0.5)
continue}if(!k||b3){if(c6<0)d5.E(d0,c0[r],"fore",0.5)
continue}if(!l||b4){if(c6<14)d5.a5(d0,2.4+-2.25*A.o(6,13,d5.Y(d0,d7)))
if(c6>18)d5.E(d0,b7[r],"shin",0.9)
continue}if(!m||b5){if(c6<6)d5.E(d0,b8[r],"thigh",0.9)
if(c6>17)d5.E(d0,b9[r],"shoe",0.3)
continue}if(!n||b6)d5.E(d0,b7[r],"shin",0.3)}B.a.l(d9,new A.Q(s,t.ax-s,0,d6.d,d6.f))},
T(a,b,c,d){return this.av(a,b,c,d,!1)},
U(a,b,c,d){var t,s,r=Math.sqrt(b*b+c*c+d*d)
if(r<1e-9)return
t=this.c
s=t.d
s.$flags&2&&A.d(s)
if(!(a<24e3))return A.a(s,a)
s[a]=b/r
s=t.e
s.$flags&2&&A.d(s)
s[a]=c/r
t=t.f
t.$flags&2&&A.d(t)
t[a]=d/r},
Y(a,b){var t,s,r,q=this.c,p=q.a
if(!(a<24e3))return A.a(p,a)
t=p[a]-b[0]
s=q.b[a]-b[1]
r=q.c[a]-b[2]
return Math.sqrt(t*t+s*s+r*r)},
aa(){var t=this,s=$.b1()
t.ay=s[0]
t.ch=s[1]
t.CW=s[2]
t.cx=s[3]},
N(a){var t=this,s=$.b1(),r=s[0],q=t.ay,p=Math.max(a-Math.abs(q-r),0)/a,o=p*0.5
o=q<r?o:1-o
t.ay=Math.min(q,r)-p*p*a*0.25
q=t.ch
t.ch=q+(s[1]-q)*o
q=t.CW
t.CW=q+(s[2]-q)*o
q=t.cx
t.cx=q+(s[3]-q)*o},
E(a,a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c,b=c.a
if(!(a<24e3))return A.a(b,a)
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
l=$.fD.h(0,a1)
for(k=m.length,j=l!=null,b=b.a,i=0,h=0;h<n.length;++h){A.dM(q,p,o,n[h])
if(j){if(!(h<l.length))return A.a(l,h)
g=l[h]!=null}else g=!1
if(g){if(!(h<l.length))return A.a(l,h)
g=l[h]
g.toString
f=d.e
f===$&&A.e9()
e=f.h(0,b.R(b,g))
if(e==null)e=0
if(e>0)i=Math.max(i,e*(1-A.o(0.2,1.15,$.b1()[0])))}if(h===0)d.aa()
else{g=h-1
if(!(g>=0&&g<k))return A.a(m,g)
d.N(m[g])}}if(a1==="thigh")d.ay=d.ay-0.3*(1-A.o(0.545,0.565,q/23.5))
b=a0[3]
n=d.ch
m=a0[6]
k=d.CW
j=a0[9]
g=d.cx
d.an(a,a2,b*n+m*k+j*g,a0[4]*n+a0[7]*k+a0[10]*g,a0[5]*n+a0[8]*k+a0[11]*g,i)},
aw(a,b){var t,s,r,q,p,o,n,m=this,l=m.d,k=m.ax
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
if(!(a<24e3))return A.a(r,a)
A.dM(r[a],t.b[a],t.c[a],k)
m.aa()
n=m.ab("neck")
t=m.ch
r=m.CW
q=m.cx
m.an(a,b,t,r,q,n>0?n*(1-A.o(0.3,1.4,m.ay)):0)},
a5(b2,b3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6={},a7=a5.c,a8=a5.d,a9=a5.a,b0=a9.d,b1=a7.a
if(!(b2<24e3))return A.a(b1,b2)
t=b1[b2]
s=t-a8[0]
r=a7.b
q=r[b2]
p=q-a8[1]
o=a7.c
n=o[b2]
m=n-a8[2]
l=t-a8[3]
k=q-a8[4]
j=n-a8[5]
n=new A.cV()
i=n.$5(s,p,m,a8,51)
h=n.$5(l,k,j,a8,57)
g=A.o(6,17,(i+h)*0.5)
f=1-g
q=n.$5(s,p,m,a5.f,0)
if(typeof q!=="number")return A.ct(q)
t=n.$5(l,k,j,a5.r,0)
if(typeof t!=="number")return A.ct(t)
e=f*q+g*t
d=Math.abs(e)
c=f*i+g*h
t=n.$5(s,p,m,a8,54)
if(typeof t!=="number")return A.ct(t)
n=n.$5(l,k,j,a8,60)
if(typeof n!=="number")return A.ct(n)
b=f*t+g*n
a6.a=0
n=new A.cT(a6,a5)
t=b0.h(0,"rib")
t.toString
A.b9(d,c,b,t)
a5.aa()
t=b0.h(0,"belly")
t.toString
A.b9(d,c,b,t)
a5.N(3.5)
t=b0.h(0,"pelvis")
t.toString
A.b9(d,c,b,t)
a5.N(2.6)
t=b0.h(0,"lat")
t.toString
A.b9(d,c,b,t)
t=$.b1()
n.$2("lats",(1-A.o(0.2,1.1,t[0]))*(1-A.o(-0.4,1.4,b)))
a5.N(1.6)
q=b0.h(0,"pec")
q.toString
A.b9(d,c,b,q)
n.$2("chest",(1-A.o(0.3,1.2,t[0]))*A.o(1,2.4,b))
a5.N(1.6)
q=b0.h(0,"glute")
q.toString
A.b9(d,c,b,q)
n.$2("glutes",(1-A.o(0.4,1.4,t[0]))*(1-A.o(-1.6,-0.4,b)))
a5.N(1.3)
A.dM(d,c,b,a9.e)
n.$2("traps",(1-A.o(0.3,1.2,t[0]))*(1-A.o(-0.2,1.6,b)))
a5.N(2.4)
a=a5.ch
if(e<0)a=-a
a9=new A.cU(a5,f,a,a8,a5.CW,a5.cx,g)
a0=a7.y[b2]>8?A.o(3.2,4.4,c)*(1-A.o(0.6,1.6,a5.ay)):0
if(a0>0){a1=a0*(Math.max(a5.ay,0)+0.5)
a2=a9.$1(0)
a3=a9.$1(1)
a4=a9.$1(2)
t=b1[b2]
b1.$flags&2&&A.d(b1)
b1[b2]=t-a2*a1
t=r[b2]
r.$flags&2&&A.d(r)
r[b2]=t-a3*a1
t=o[b2]
o.$flags&2&&A.d(o)
o[b2]=t-a4*a1
a5.ay-=a1}b1=1-a0
a5.ao(b2,b3*b1+0.05,a9.$1(0),a9.$1(1),a9.$1(2),a6.a,b1)},
ao(a,b,c,d,e,f,a0){var t,s,r,q,p,o,n,m,l,k,j,i=this.c,h=this.ay,g=i.r
if(!(a<24e3))return A.a(g,a)
if(f>g[a]){g.$flags&2&&A.d(g)
g[a]=f}if(h>=b)return
t=Math.max(b-Math.abs(h),0)/b
s=t*0.5
if(h<0)s=1-s
r=(t*t*b*0.25-Math.min(h,0))*a0*(1-A.o(0.1,0.7,-h))
g=i.d
q=g[a]
p=q+(c-q)*s
q=i.e
o=q[a]
n=o+(d-o)*s
o=i.f
m=o[a]
l=m+(e-m)*s
if(h<-1.1){m=i.x
m.$flags&2&&A.d(m)
m[a]=1}k=Math.sqrt(p*p+n*n+l*l)
if(k<0.000001)return
g.$flags&2&&A.d(g)
g[a]=p/k
q.$flags&2&&A.d(q)
q[a]=n/k
o.$flags&2&&A.d(o)
o[a]=l/k
if(r>0){m=i.a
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
an(a,b,c,d,e,f){return this.ao(a,b,c,d,e,f,1)},
bd(a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this
u.H.a(a4)
u.p.a(a5)
B.a.aH(a1.cy)
t=new Float64Array(12)
s=new A.cX(t,a1.d)
r=new A.cY(t)
A:for(q=a2.d,p=q.length,o=u.n,n=0;n<q.length;q.length===p||(0,A.C)(q),++n){m=q[n]
l=B.b.C(m.h(0,0))
k=B.b.C(m.h(0,1))
switch(l){case 0:s.$1(B.b.C(m.h(0,2)))
a1.aY(r.$3(m.h(0,3),m.h(0,4),m.h(0,5)),r.$4(m.h(0,6),m.h(0,7),m.h(0,8),0),m.h(0,9),m.h(0,10),m.h(0,11),k,a3,a4,a5)
break
case 1:s.$1(B.b.C(m.h(0,2)))
a1.a9(r.$3(m.h(0,3),m.h(0,4),m.h(0,5)),r.$3(m.h(0,6),m.h(0,7),m.h(0,8)),m.h(0,9),m.h(0,10),k,a3,a4,a5)
break
case 3:s.$1(B.b.C(m.h(0,2)))
j=r.$3(m.h(0,3),m.h(0,4),m.h(0,5))
s.$1(B.b.C(m.h(0,7)))
i=r.$3(m.h(0,8),m.h(0,9),m.h(0,10))
h=J.M(i)
g=J.M(j)
f=Math.sqrt(Math.pow(h.h(i,0)-g.h(j,0),2)+Math.pow(h.h(i,1)-g.h(j,1),2)+Math.pow(h.h(i,2)-g.h(j,2),2))
if(f<0.01)continue A
if(m.h(0,12)<0){a1.aW(j,i,f,-m.h(0,12),k,a3,a4,a5)
continue A}e=m.h(0,6)/f
d=m.h(0,11)/f
c=A.c([],o)
for(b=0;b<3;++b)c.push(g.h(j,b)-(h.h(i,b)-g.h(j,b))*e)
a=A.c([],o)
for(b=0;b<3;++b)a.push(h.h(i,b)+(h.h(i,b)-g.h(j,b))*d)
a1.a9(c,a,m.h(0,12),m.h(0,12),k,a3,a4,a5)
break
case 5:s.$1(B.b.C(m.h(0,2)))
a0=r.$3(0,0,m.h(0,3))
h=J.M(a0)
a1.a9(A.c([h.h(a0,0),0,h.h(a0,2)],o),A.c([h.h(a0,0),h.h(a0,1)+1,h.h(a0,2)],o),m.h(0,4),m.h(0,4),k,a3,a4,a5)
break
case 2:s.$1(B.b.C(m.h(0,2)))
a1.aV(r.$3(m.h(0,3),m.h(0,4),m.h(0,5)),r.$4(m.h(0,6),m.h(0,7),m.h(0,8),0),r.$4(m.h(0,9),m.h(0,10),m.h(0,11),0),m.h(0,12),m.h(0,13),m.h(0,14),m.h(0,15),k,a3,a4)
break
case 4:s.$1(B.b.C(m.h(0,2)))
a1.aU(r.$3(m.h(0,3),m.h(0,4),m.h(0,5)),m.h(0,6),m.h(0,7),k,a3,a4,a5,m.h(0,2)===0)
break}}},
a8(a,b,c,d,e,f,g){var t=this.c,s=t.ax++,r=t.a
r.$flags&2&&A.d(r)
if(!(s<24e3))return A.a(r,s)
r[s]=a
r=t.b
r.$flags&2&&A.d(r)
r[s]=b
r=t.c
r.$flags&2&&A.d(r)
r[s]=c
this.U(s,d,e,f)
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
aE(b5,b6,b7,b8,b9,c0,c1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=u.o
b4.a(b5)
b4.a(b6)
u.I.a(b7)
u.H.a(c0)
t=A.dP(b6)
b4=b6.length
if(1>=b4)return A.a(b6,1)
s=b6[1]
r=t[2]
if(2>=b4)return A.a(b6,2)
b4=b6[2]
q=t[1]
p=t[0]
o=b6[0]
n=[s*r-b4*q,b4*p-o*r,o*q-s*p]
p=this.c
m=p.ax
for(b4=b7.length,s=n.length,l=0;r=b7.length,l<r;b7.length===b4||(0,A.C)(b7),++l){k=b7[l]
for(r=J.M(k),j=0;j<b8;++j){i=j/b8*2*3.141592653589793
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
if(0>=b5.length)return A.a(b5,0)
q=b5[0]
if(0>=b6.length)return A.a(b6,0)
o=b6[0]
c=r.h(k,0)
b=r.h(k,1)
if(1>=b5.length)return A.a(b5,1)
a=b5[1]
if(1>=b6.length)return A.a(b6,1)
a0=b6[1]
a1=r.h(k,0)
a2=r.h(k,1)
if(2>=b5.length)return A.a(b5,2)
a3=b5[2]
if(2>=b6.length)return A.a(b6,2)
a4=b6[2]
a5=r.h(k,0)
a6=r.h(k,1)
if(0>=b6.length)return A.a(b6,0)
a7=b6[0]
a8=r.h(k,2)
a9=r.h(k,3)
if(1>=b6.length)return A.a(b6,1)
b0=b6[1]
b1=r.h(k,2)
b2=r.h(k,3)
if(2>=b6.length)return A.a(b6,2)
this.a8(q+o*c+f*b,a+a0*a1+e*a2,a3+a4*a5+d*a6,a7*a8+f*a9,b0*b1+e*b2,b6[2]*r.h(k,2)+d*r.h(k,3),b9)}}b3=A.eh(r,b8)
B.a.l(c0,new A.Q(m,p.ax-m,c1,b3.a,b3.b))},
aD(a,b,c,d,e,f){return this.aE(a,b,c,d,e,f,0)},
aY(a,b,c,d,e,f,g,h,a0){var t,s,r,q,p,o,n,m,l,k,j,i=u.o
i.a(a)
i.a(b)
u.H.a(h)
u.p.a(a0)
if(d>4)t=g===0?32:16
else if(d>1.2){i=g===0?16:9
t=i}else{i=g===0?9:6
t=i}e=Math.min(e,Math.min(c,d)*0.8)
i=2*c
s=Math.max(1,B.b.W(i/6))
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
for(i=A.W(r).i("br<1>"),p=new A.br(r,i),p=new A.a1(p,p.gk(0),i.i("a1<A.E>")),i=i.i("A.E");p.m();){o=p.d
q.push(A.c([c,n*(o==null?i.a(o):o),1,0],m))}this.aE(a,b,q,t,f,h,c<0.6?1.5:0)
if(d>2.2)B.a.l(this.cy,A.eA(a,b,A.dP(b),c,d,d,!0))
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
B.a.l(a0,A.aU(q-o,n-m,i-p,q+o,n+m,i+p,d,20))}},
a9(a,b,c,d,e,f,g,h){var t,s,r,q,p,o,n,m,l,k,j=u.o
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
l=Math.max(1,B.b.W(n/5))
j=-c
j=A.c([A.c([j,0.02,-1,0],t),A.c([j*0.7,c*0.7,-0.7,0.7],t)],u.b)
for(s=d-c,k=0;k<=l;++k)j.push(A.c([n*k/l,c+s*k/l,0,1],t))
s=d*0.7
j.push(A.c([n+s,s,0.7,0.7],t))
j.push(A.c([n+d,0.02,1,0],t))
if(c>1.4)t=f===0?14:8
else t=f===0?8:5
this.aD(a,m,j,t,e,g)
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
B.a.l(h,A.aU(t,s,j,q,p,b[2],c,20))}},
aW(b6,b7,b8,b9,c0,c1,c2,c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=u.o
b5.a(b6)
b5.a(b7)
u.H.a(c2)
u.p.a(c3)
b5=b7.length
if(0>=b5)return A.a(b7,0)
t=b7[0]
s=b6.length
if(0>=s)return A.a(b6,0)
r=b6[0]
if(1>=b5)return A.a(b7,1)
q=b7[1]
if(1>=s)return A.a(b6,1)
p=b6[1]
if(2>=b5)return A.a(b7,2)
b5=b7[2]
if(2>=s)return A.a(b6,2)
o=A.c([(t-r)/b8,(q-p)/b8,(b5-b6[2])/b8],u.n)
n=A.dP(o)
b5=this.c
m=b5.ax
p=o[1]
q=n[2]
r=o[2]
t=n[1]
s=n[0]
l=o[0]
k=[p*q-r*t,r*s-l*q,l*t-p*s]
j=Math.max(1,B.b.ah(b8/(b9*5.4)))
i=c1===0?8:6
for(t=k.length,h=b9*2.3,g=b9*0.8,f=0;f<j;++f){s=(f&1)===0
e=s?h:g
d=s?g:h
for(c=0;c<4;++c){s=B.X[c]
b=s.b
a=s.c
a0=b8*(f+s.a)/j
for(a1=0;a1<i;++a1){a2=a1/i*2*3.141592653589793
a3=Math.cos(a2)
a4=Math.sin(a2)
a5=a3/e*b9
a6=a4/d*b9
s=b6.length
if(0>=s)return A.a(b6,0)
r=b6[0]
q=o[0]
p=n[0]
if(0>=t)return A.a(k,0)
l=k[0]
if(1>=s)return A.a(b6,1)
a7=b6[1]
a8=o[1]
a9=n[1]
if(1>=t)return A.a(k,1)
b0=k[1]
if(2>=s)return A.a(b6,2)
s=b6[2]
b1=o[2]
b2=n[2]
if(2>=t)return A.a(k,2)
b3=k[2]
this.a8(r+q*a0+(p*e*a3+l*d*a4)*b,a7+a8*a0+(a9*e*a3+b0*d*a4)*b,s+b1*a0+(b2*e*a3+b3*d*a4)*b,q*a+p*a5+l*a6,a8*a+a9*a5+b0*a6,b1*a+b2*a5+b3*a6,c0)}}}b4=A.eh(j*4,i)
B.a.l(c2,new A.Q(m,b5.ax-m,0,b4.a,b4.b))
b5=b6.length
if(0>=b5)return A.a(b6,0)
t=b6[0]
if(1>=b5)return A.a(b6,1)
s=b6[1]
if(2>=b5)return A.a(b6,2)
b5=b6[2]
r=b7.length
if(0>=r)return A.a(b7,0)
q=b7[0]
if(1>=r)return A.a(b7,1)
p=b7[1]
if(2>=r)return A.a(b7,2)
B.a.l(c3,A.aU(t,s,b5,q,p,b7[2],b9*1.5,20))},
aU(a,b,c,d,e,f,g,h){var t,s,r,q,p,o,n
u.o.a(a)
u.H.a(f)
u.p.a(g)
t=b<2
s=e===0
if(s)if(b>8)r=18
else{q=t?7:12
r=q}else r=t?5:8
if(h){if(1>=a.length)return A.a(a,1)
q=a[1]<c-0.3}else q=!1
if(q){if(1>=a.length)return A.a(a,1)
p=Math.asin(B.b.P(-a[1]/c,-0.99,0.9))*180/3.141592653589793}else p=-89
q=A.c([],u.b)
for(o=0;o<=r;++o)q.push(new A.cF(p,o,r,c,b).$0())
if(s)if(b>8)s=28
else s=t?10:18
else s=t?7:12
this.aD(a,B.l,q,s,d,f)
s=a.length
if(0>=s)return A.a(a,0)
q=a[0]
if(1>=s)return A.a(a,1)
n=a[1]
if(2>=s)return A.a(a,2)
s=a[2]
B.a.l(g,A.aU(q,n-0.05,s,q,n,s,Math.min(b,c),20))},
aV(a,b,c,d,e,f,g,h,i,j){var t,s,r,q,p,o,n,m={}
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
m=new A.cG(m,this,i===0?5:9,a,h,j)
t=new A.cJ()
m.$6(b,c,n,d,e,f)
m.$6(t.$1(b),n,c,d,f,e)
m.$6(c,n,b,e,f,d)
m.$6(t.$1(c),b,n,e,d,f)
m.$6(n,b,c,f,d,e)
m.$6(t.$1(n),c,b,f,e,d)
B.a.l(this.cy,A.eA(a,b,c,d,e,f,!1))},
b0(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h={},g=this.c,f=Math.max(c,1),e=Math.max(1/c,1)
h.a=1e9
h.b=-1e9
h.c=1e9
h.d=-1e9
t=new A.cK(h,g)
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
for(s=g.ax,r=g.z,q=r.$flags|0,p=g.Q,o=p.$flags|0,i=0;i<s;++i){if(!(i<24e3))return A.a(r,i)
n=r[i]
q&2&&A.d(r)
r[i]=(n-k)*l
n=p[i]
o&2&&A.d(p)
p[i]=(n-j)*l}},
b4(m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7={}
u.H.a(n8)
u.p.a(n9)
t=this.c
s=m9*3.141592653589793/180
r=n0*3.141592653589793/180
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
d=m8.e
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
a7=Math.max(a7,Math.abs(a9*g+(b0-a3)*f+b1*e))}c=Math.max(n1,1)
b=Math.max(1/n1,1)
b2=330/(Math.max(Math.max(a6*0.9/c,a7*0.96/b),m8.x)*n5/m8.w)
b3=a0+q*330
b4=a3+p*330
b5=a5+o*330
b6=m7.a=0.42+j*0.1-n*0.42
b7=m7.b=0.86-m*0.42
b8=m7.c=0.3+i*0.1-l*0.42
b9=Math.sqrt(b6*b6+b7*b7+b8*b8)
m7.a/=b9
m7.b/=b9
m7.c/=b9
c0=-j*0.8+n*0.35
c1=0.35+m*0.35
c2=h*0.8+l*0.35
c3=Math.sqrt(c0*c0+c1*c1+c2*c2)
c0/=c3
c1/=c3
c2/=c3
h=n3===0
c4=h?32:20
c5=t.ax
c6=Math.max(d[3]-d[0],d[5]-d[2])*0.5+34
for(a=t.a,a1=a.$flags|0,a2=t.b,a4=a2.$flags|0,b0=t.c,c7=b0.$flags|0,c8=0;c8<=c4;++c8)for(c9=a0+(c8/c4*2-1)*c6,d0=0;d0<=c4;++d0){d1=t.ax++
a1&2&&A.d(a)
if(!(d1<24e3))return A.a(a,d1)
a[d1]=c9
a4&2&&A.d(a2)
a2[d1]=0
c7&2&&A.d(b0)
b0[d1]=a5+(d0/c4*2-1)*c6}d2=this.cy
d3=new A.cN(m7,A.c([],u.J),d2)
d4=new A.cS(m7,n9)
d5=new A.cR(n9,d2)
for(a1=t.ax,a4=t.z,c7=a4.$flags|0,c9=t.Q,d1=c9.$flags|0,d6=t.as,d7=d6.$flags|0,d8=0;d8<a1;++d8){if(!(d8<24e3))return A.a(a,d8)
d9=a[d8]-b3
e0=a2[d8]-b4
e1=b0[d8]-b5
n7=d9*n+e0*m+e1*l
c7&2&&A.d(a4)
a4[d8]=(d9*j+e1*i)/n7*b2
d1&2&&A.d(c9)
c9[d8]=-(d9*g+e0*f+e1*e)/n7*b2
d7&2&&A.d(d6)
d6[d8]=n7}if(n6)this.b0(o0,c5,n1)
a1=u.t
e2=A.c([],a1)
e3=A.c([],a1)
for(c7=n8.length,d1=t.x,e4=0;d7=n8.length,e4<d7;n8.length===c7||(0,A.C)(n8),++e4){e5=n8[e4]
e6=e5.d
e7=e5.a
d7=e6.length
e8=d7/3|0
e9=new Uint8Array(e8)
f0=new Int32Array(e8)
for(c8=0;c8<e8;++c8){f1=c8*3
if(!(f1<d7))return A.a(e6,f1)
f2=e6[f1]+e7
f3=f1+1
if(!(f3<d7))return A.a(e6,f3)
f4=e6[f3]+e7
f1+=2
if(!(f1<d7))return A.a(e6,f1)
f5=e6[f1]+e7
if(!(f2<24e3))return A.a(d1,f2)
f1=d1[f2]
if(!(f4<24e3))return A.a(d1,f4)
f3=d1[f4]
if(!(f5<24e3))return A.a(d1,f5)
if(f1+f3+d1[f5]===3){e9[c8]=2
continue}f1=a4[f4]
f3=a4[f2]
f6=c9[f5]
f7=c9[f2]
if((f1-f3)*(f6-f7)-(a4[f5]-f3)*(c9[f4]-f7)>=0)continue
e9[c8]=1
f0[c8]=e2.length/3|0
B.a.l(e3,e7)
B.a.l(e2,f2)
B.a.l(e2,f4)
B.a.l(e2,f5)}continue}c7=t.ax
f8=c7+[].length+6000
f9=new Float64Array(f8)
for(g0=1e9,g1=0,e4=0;e4<d7;++e4){e5=n8[e4]
for(d8=e5.a,g2=d8+e5.b,d1=e5.c;d8<g2;++d8){if(!(d8<24e3))return A.a(d6,d8)
b1=d6[d8]-d1
if(!(d8<f8))return A.a(f9,d8)
f9[d8]=-1/b1
if(b1<g0)g0=b1
if(b1>g1)g1=b1}}d1=new Float64Array(f8)
B.e.M(d1,0,c7,a4)
c7=new Float64Array(f8)
B.e.M(c7,0,t.ax,c9)
d6=t.ax
d7=0.12/(g0*g1)
h=h?160:90
new A.cD(d1,c7,f9,d6,d7,A.c([],a1)).aR(d1,c7,f9,d6,d7,c,b,h)
g3=new A.az(e2,null).a
g4=new Uint8Array(c5)
for(h=g3.length,e4=0;e4<h;++e4){d8=g3[e4]
if(!(d8>=0&&d8<c5))return A.a(g4,d8)
g4[d8]=1}g5=c4+1
h=c4/2|0
g6=new A.cO(c5+h*g5+h,g5)
g7=g6.$2(a4,c)
g8=g6.$2(c9,b)
g9=n4.b
h0=n4.c
for(h=t.at,a1=n4.a,c7=t.w,d1=t.d,d6=t.e,d7=t.f,f1=t.y,f3=t.r,f6=n4.f,f7=n4.e,h1=n4.d,h2=n4.r,h3=1-h2,h4=h.$flags|0,h5=c6*0.55,h6=c6*0.98,h7=g7-0.24,h8=g8-0.24,d8=0;d8<t.ax;++d8){h9={}
if(d8<c5&&g4[d8]===0)continue
if(!(d8<24e3))return A.a(a,d8)
a9=a[d8]
i0=a2[d8]
b1=b0[d8]
d9=a9-b3
e0=i0-b4
e1=b1-b5
if(d8>=c5){i1=a9-a0
i2=b1-a5
i3=(1-A.o(h5,h6,Math.sqrt(i1*i1+i2*i2)))*((1-A.o(h7,g7,Math.abs(a4[d8])/c))*(1-A.o(h8,g8,Math.abs(c9[d8])/b)))
if(i3<=0){h4&2&&A.d(h)
h[d8]=0
continue}i4=d4.$5(a9,0.05,b1,99,6)
i5=d3.$4(a9,0.05,b1,1.2)
i6=Math.min(A.dv(i4),A.dv(i5))
i5=B.c.P(B.b.ah((1-(h3+h2*i6*i6*(3-2*i6))*(0.45+0.55*d5.$7(a9,0.05,b1,0,1,0,99)))*i3*255),0,255)
h4&2&&A.d(h)
h[d8]=i5<<24>>>0
continue}i7=d1[d8]
i8=d6[d8]
i9=d7[d8]
j0=Math.sqrt(d9*d9+e0*e0+e1*e1)
j1=d9/j0
j2=e0/j0
j3=e1/j0
j4=i7*m7.a+i8*m7.b+i9*m7.c
j5=Math.max(j4,0)
j6=Math.max(j4*0.6+0.4,0)
i4=1-Math.max(-(i7*j1+i8*j2+i9*j3),0)
j7=i4*i4*i4
j8=f1[d8]
j9=d8<o0
k0=d5.$7(a9,i0,b1,i7,i8,i9,j8)
if(j5>0){i4=d4.$5(a9+i7*0.3,i0+i8*0.3,b1+i9*0.3,j8,10)
i5=d3.$4(a9+i7*0.4,i0+i8*0.4,b1+i9*0.4,0.8)
i6=Math.min(A.dv(i4),A.dv(i5))
i6=i6*i6*(3-2*i6)}else i6=1
h9.a=0
k1=22
if(j9){k2=c7[d8]
i4=k2===1
if(i4)k3=h1
else if(k2===2)k3=f7
else{i5=k2===3?f6:g9
k3=i5}if(i4)k4=0.05
else k4=k2===2?0.2:0.13
if(k2>1)k5=0
else{i5=f3[d8]
k5=i5*(i4?0.82:1)}h9.a=k5
k6=k5*0.94
i4=k3[0]
f5=i4+(h0[0]-i4)*k6
i4=k3[1]
k7=i4+(h0[1]-i4)*k6
i4=k3[2]
a8=i4+(h0[2]-i4)*k6}else{k4=0.2
switch(c7[d8]){case 4:f5=0.4
k7=0.39
a8=0.38
k4=0.9
k1=60
break
case 5:f5=0.042
k7=0.04
a8=0.039
k4=0.38
k1=30
break
case 6:f5=0.072
k7=0.066
a8=0.063
k1=14
break
case 7:i4=[h0[0]*0.25+0.15,h0[1]*0.25+0.135,h0[2]*0.25+0.1275,0.3,22]
f5=i4[0]
k7=i4[1]
a8=i4[2]
k4=i4[3]
k1=i4[4]
break
case 8:f5=0.55
k7=0.42
a8=0.3
break
default:f5=0.33
k7=0.25
a8=0.17
k4=0.1}}k8=m7.a-j1
k9=m7.b-j2
l0=m7.c-j3
i4=Math.pow(Math.max((i7*k8+i8*k9+i9*l0)/Math.sqrt(k8*k8+k9*k9+l0*l0),0),k1)
l1=2*(j1*i7+j2*i8+j3*i9)
l2=j1-i7*l1
l3=j2-i8*l1
l4=j3-i9*l1
i5=A.o(0.55,0.95,(l2*0.35+l3*0.8+l4*0.55)/1.032)
l5=A.o(0.75,0.96,(-l2*0.8+l3*0.25-l4*0.5)/0.976)
l6=j6*0.3
l7=Math.max(-i8,0)
l8=j9?0.14*(1-i6)*j6:0
l9=a1?0.3:0.08
l9=new A.cQ(h9,(l6*0.24+j5*0.76)*(0.2+0.8*i6)+l6*0,i8*0.5+0.5,k0,l7*0.3*k0,l8,i4*k4*i6,(i5+0.6*l5)*k4*(0.1+0.6*j7)*k0,j7*l9*k0*Math.max(i7*c0+i8*c1+i9*c2+0.45,0))
l5=h0[0]
m0=l9.$8(f5,1.5,0.26,0.5,0.5,0.5,l5*0.65+0.35,l5)
l5=h0[1]
m1=l9.$8(k7,1.425,0.235,0.52,0.17,0.33,l5*0.65+0.252,l5)
l5=h0[2]
m2=l9.$8(a8,1.335,0.225,0.57,0.08,0.25,l5*0.65+0.1925,l5)
l5=$.f9()
if(m0<=0)i4=0
else i4=m0>=1?4096:B.b.C(m0*4096)
i5=l5.length
if(!(i4>=0&&i4<i5))return A.a(l5,i4)
i4=l5[i4]
if(m1<=0)l6=0
else l6=m1>=1?4096:B.b.C(m1*4096)
if(!(l6>=0&&l6<i5))return A.a(l5,l6)
l6=l5[l6]
if(m2<=0)l7=0
else l7=m2>=1?4096:B.b.C(m2*4096)
if(!(l7>=0&&l7<i5))return A.a(l5,l7)
l7=l5[l7]
h4&2&&A.d(h)
h[d8]=(i4<<16|l6<<8|l7|4278190080)>>>0}c=c4*c4*6
m3=new Uint16Array(c)
m7.d=0
for(c8=0;c8<c4;++c8)for(b=c5+c8*g5,d0=0;d0<c4;++d0){h1=b+d0
if(!(h1<24e3))return A.a(h,h1)
a=h[h1]
a1=h1+1
if(!(a1<24e3))return A.a(h,a1)
a2=h[a1]
b0=h1+c4
c7=b0+1
if(!(c7<24e3))return A.a(h,c7)
d1=h[c7]
b0+=2
if(!(b0<24e3))return A.a(h,b0)
if((a|a2|d1|h[b0])>>>0===0)continue
a=m7.d
m4=m7.d=a+1
if(!(a<c))return A.a(m3,a)
m3[a]=h1
m5=m7.d=m4+1
if(!(m4<c))return A.a(m3,m4)
m3[m4]=a1
m4=m7.d=m5+1
if(!(m5<c))return A.a(m3,m5)
m3[m5]=b0
m5=m7.d=m4+1
if(!(m4<c))return A.a(m3,m4)
m3[m4]=h1
m4=m7.d=m5+1
if(!(m5<c))return A.a(m3,m5)
m3[m5]=b0
m7.d=m4+1
if(!(m4<c))return A.a(m3,m4)
m3[m4]=c7}c=t.ax
b1=new Float32Array(c)
b=1/g0
m6=b-1/g1
for(d8=0;d8<c5;++d8)if(g4[d8]===1){if(!(d8<f8))return A.a(f9,d8)
a=f9[d8]
if(!(d8<c))return A.a(b1,d8)
b1[d8]=(b+a)/m6}return new A.cA(new A.cP().$3(c,a4,c9),new Int32Array(A.R(A.fE(h,0,t.ax))),new A.cM(m7,m3).$1(g3),b1,m7.d)}}
A.cW.prototype={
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
B.a.l(this.b,A.aU(s-t,q-o,p-r,s+t,q+o,p+r,f,0))},
$S:11}
A.cZ.prototype={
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
A.d_.prototype={
$1(a){var t,s,r,q,p=this,o=p.a,n=o.f
if(!(a<3))return A.a(n,a)
t=p.c
s=p.d
r=p.e
q=p.f
return p.b*(n[a]*t+s[51+a]*r+s[54+a]*q)+p.r*(o.r[a]*t+s[57+a]*r+s[60+a]*q)},
$S:0}
A.cV.prototype={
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
A.cT.prototype={
$2(a,b){var t=this.b.ab(a)
if(t>0&&t*b>this.a.a)this.a.a=t*b},
$S:1}
A.cU.prototype={
$1(a){var t,s,r,q,p=this,o=p.a,n=o.f
if(!(a<3))return A.a(n,a)
t=p.c
s=p.d
r=p.e
q=p.f
return p.b*(n[a]*t+s[51+a]*r+s[54+a]*q)+p.r*(o.r[a]*t+s[57+a]*r+s[60+a]*q)},
$S:0}
A.cX.prototype={
$1(a){var t,s,r,q,p,o,n,m,l
if(a===0){B.e.aj(this.a,0,B.V)
return}t=111+(a-1)*9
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
s[9+n]=r[m]}A.ba(s,9)
A.c3(s,6,9)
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
A.cY.prototype={
$4(a,b,c,d){var t,s,r=A.c([],u.n)
for(t=this.a,s=0;s<3;++s)r.push(t[s]*d+t[3+s]*a+t[6+s]*b+t[9+s]*c)
return r},
$3(a,b,c){return this.$4(a,b,c,1)},
$S:14}
A.cL.prototype={
$0(){var t,s,r,q,p,o,n,m,l=u.t,k=A.c([],l)
for(t=this.a-1,s=this.b,r=0;r<t;++r)for(q=r*s,p=0;p<s;){o=q+p;++p
n=q+p%s
m=n+s
B.a.H(k,A.c([o,n,m,o,m,o+s],l))}return new A.az(new Uint16Array(A.R(k)),A.cs(k))},
$S:2}
A.cF.prototype={
$0(){var t,s=this,r=s.a,q=(r+(89-r)*s.b/s.c)*3.141592653589793/180
r=s.d
t=s.e
return A.c([Math.sin(q)*r,Math.cos(q)*t,Math.sin(q)*t,Math.cos(q)*r],u.n)},
$S:15}
A.cG.prototype={
$6(b6,b7,b8,b9,c0,c1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=u.o
b5.a(b6)
b5.a(b7)
b5.a(b8)
b5=b4.a
t=new A.cI(b5,b4.c)
s=t.$1(c0)
r=t.$1(c1)
q=b4.b
p=q.c
o=p.ax
for(n=s.length,m=b4.d,l=b4.e,k=0;k<s.length;s.length===n||(0,A.C)(s),++k){j=s[k]
for(i=r.length,h=Math.abs(j),g=J.f0(j),f=0;f<r.length;r.length===i||(0,A.C)(r),++f){e=r[f]
d=Math.max(h-(c0-b5.a),0)
c=g.ga1(j)
b=b5.a
a=d*c/b
b=Math.max(Math.abs(e)-(c1-b),0)
c=J.fp(e)
d=b5.a
a0=b*c/d
a1=b9-(Math.max(Math.abs(a),Math.abs(a0))>0.5?d*0.3:0)
d=m.length
if(0>=d)return A.a(m,0)
c=m[0]
b=b6.length
if(0>=b)return A.a(b6,0)
a2=b6[0]
a3=b7.length
if(0>=a3)return A.a(b7,0)
a4=b7[0]
a5=b8.length
if(0>=a5)return A.a(b8,0)
a6=b8[0]
if(1>=d)return A.a(m,1)
a7=m[1]
if(1>=b)return A.a(b6,1)
a8=b6[1]
if(1>=a3)return A.a(b7,1)
a9=b7[1]
if(1>=a5)return A.a(b8,1)
b0=b8[1]
if(2>=d)return A.a(m,2)
d=m[2]
if(2>=b)return A.a(b6,2)
b=b6[2]
if(2>=a3)return A.a(b7,2)
a3=b7[2]
if(2>=a5)return A.a(b8,2)
a5=b8[2]
q.a8(c+a2*a1+a4*j+a6*e,a7+a8*a1+a9*j+b0*e,d+b*a1+a3*j+a5*e,a2+(a4*a+a6*a0)*1.4,a8+(a9*a+b0*a0)*1.4,b+(a3*a+a5*a0)*1.4,l)}}b1=J.U(s)
b2=J.U(r)
b5=b1*1000+b2
b3=$.ej.h(0,b5)
if(b3==null){b3=new A.cH(b1,b2).$0()
$.ej.p(0,b5,b3)}B.a.l(b4.f,new A.Q(o,p.ax-o,0,b3.a,b3.b))},
$S:16}
A.cI.prototype={
$1(a){var t,s,r=2*a,q=this.a,p=Math.max(1,B.b.W((r-2*q.a)/this.b)),o=-a,n=A.c([o+q.a*0.3],u.n)
for(t=0;t<=p;++t){s=q.a
n.push(o+s+(r-2*s)*t/p)}n.push(a-q.a*0.3)
return n},
$S:17}
A.cH.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k=u.t,j=A.c([],k)
for(t=this.a-1,s=this.b,r=s-1,q=0;q<t;++q)for(p=q*s,o=0;o<r;++o){n=p+o
m=n+s
l=m+1
B.a.H(j,A.c([n,m,l,n,l,n+1],k))}return new A.az(new Uint16Array(A.R(j)),A.cs(j))},
$S:2}
A.cJ.prototype={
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
A.cK.prototype={
$6(a,b,c,d,e,f){var t,s,r,q,p,o
for(t=this.b,s=t.z,t=t.Q,r=this.a,q=a;q<b;++q){if(!(q<24e3))return A.a(s,q)
p=B.b.P(s[q],c,e)
o=B.b.P(t[q],d,f)
r.a=Math.min(r.a,p)
r.b=Math.max(r.b,p)
r.c=Math.min(r.c,o)
r.d=Math.max(r.d,o)}},
$S:19}
A.cN.prototype={
$4(a,b,a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.b
B.a.aH(c)
for(t=this.c,s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.C)(t),++q){p=t[q]
o=p.a-a
n=p.b-b
m=p.c-a0
l=o*r.a+n*r.b+m*r.c
k=p.ch
j=l+k
if(j<0)continue
i=k+j/9
if(o*o+n*n+m*m-l*l<i*i)B.a.l(c,p)}t=c.length
if(t===0)return 1
for(h=a1,g=1,f=0;f<9;++f,t=s){for(e=1e9,q=0;s=c.length,q<s;c.length===t||(0,A.C)(c),++q){d=c[q].aJ(a+r.a*h,b+r.b*h,a0+r.c*h)
if(d<e)e=d}t=9*e
if(t<g*h)g=t/h
if(g<=0)return 0
if(h>90)break
if(e<0.8)t=0.8
else t=e>12?12:e
h+=t}return g},
$S:20}
A.cS.prototype={
$5(b4,b5,b6,b7,b8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
for(t=this.b,s=t.length,r=this.a,q=b7!==20,p=1,o=0;o<t.length;t.length===s||(0,A.C)(t),++o){n=t[o]
if(n.y===b7&&q)continue
m=n.d
l=n.e
k=n.f
j=n.r
i=b4-n.a
h=b5-n.b
g=b6-n.c
f=r.a
e=r.b
d=r.c
c=f*m+e*l+d*k
b=i*m+h*l+g*k
a=i*f+h*e+g*d
a0=j-c*c
a1=a0>0.000001?(b*c-a*j)/a0:0
if(a1<0)a1=0
a2=(b+a1*c)*n.gaM()
if(a2<0)a2=0
else if(a2>1)a2=1
f=m*a2
e=r.a
d=l*a2
a3=r.b
a4=k*a2
a5=r.c
a1=Math.max(f*e+d*a3+a4*a5-a,0)
if(a1<0.5)continue
a6=i+e*a1-f
a7=h+a3*a1-d
a8=g+a5*a1-a4
a9=a6*a6+a7*a7+a8*a8
f=n.w
b0=f+a1/b8
if(a9>=b0*b0)continue
b1=b8*(Math.sqrt(a9)-f)/a1
b2=A.o(1,6,a1)
if(b1<-0.4)f=-0.4
else f=b1>1?1:b1
b3=1-(1-f)*b2
if(b3<p)p=b3}return p<0?0:p},
$S:21}
A.cR.prototype={
$7(a,b,a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
for(t=this.a,s=t.length,r=0,q=0;q<t.length;t.length===s||(0,A.C)(t),++q){p=t[q]
if(p.y===a4)continue
o=p.d
n=p.e
m=p.f
l=p.a
k=p.b
j=p.c
i=((a-l)*o+(b-k)*n+(a0-j)*m)*p.gaM()
if(i<0)i=0
else if(i>1)i=1
h=l+o*i-a
g=k+n*i-b
f=j+m*i-a0
e=h*h+g*g+f*f
if(e>400)continue
d=a1*h+a2*g+a3*f
if(d<=0)continue
l=p.w
r+=d/Math.sqrt(e)*Math.min(l*l/e,1)}for(t=this.b,s=t.length,l=a+a1*2.5,k=b+a2*2.5,j=a0+a3*2.5,q=0;q<t.length;t.length===s||(0,A.C)(t),++q){c=t[q].aJ(l,k,j)
if(c<2.5)r+=(2.5-Math.max(c,0))*0.22}return 1-Math.min((a2<0.3&&b<14?r+(0.3-a2)*0.5*(1-b/14):r)*0.72,0.8)},
$S:22}
A.cO.prototype={
$2(a,b){var t,s=this.a,r=s+1
if(!(r<24e3))return A.a(a,r)
r=a[r]
if(!(s<24e3))return A.a(a,s)
t=a[s]
s+=this.b
if(!(s<24e3))return A.a(a,s)
return 1-1.4*Math.max(Math.abs(r-t),Math.abs(a[s]-t))/b},
$S:23}
A.cQ.prototype={
$8(a,b,c,d,e,f,g,h){var t=this,s=t.d,r=(a*(b*t.b+(c+(d-c)*t.c)*0.66*s+f*t.e+e*t.f)+t.r*b+t.w+g*t.x+h*t.a.a*0.1)*(0.6+0.4*s)
return r*(2.51*r+0.03)/(r*(2.43*r+0.59)+0.14)},
$S:24}
A.cP.prototype={
$3(a,b,c){var t,s,r,q,p,o=a*2,n=new Float32Array(o)
for(t=b.length,s=c.length,r=0;r<a;++r){q=r*2
if(!(r<t))return A.a(b,r)
p=b[r]
if(!(q<o))return A.a(n,q)
n[q]=p;++q
if(!(r<s))return A.a(c,r)
p=c[r]
if(!(q<o))return A.a(n,q)
n[q]=p}return n},
$S:25}
A.cM.prototype={
$1(a){var t,s,r
u.L.a(a)
t=this.a
s=t.d
r=a.length
r=new Uint16Array(s+r)
B.r.M(r,0,s,this.b)
B.r.aj(r,t.d,a)
return r},
$S:26}
A.cm.prototype={
aJ(a,b,c){var t,s,r,q,p,o,n,m,l,k=this,j=a-k.a,i=b-k.b,h=c-k.c,g=Math.abs(j*k.d+i*k.e+h*k.f)-k.as
if(k.ay){t=j*k.r+i*k.w+h*k.x
s=j*k.y+i*k.z+h*k.Q
r=Math.sqrt(t*t+s*s)-k.at
if(g<=0&&r<=0)return g>r?g:r
q=g>0?g:0
p=r>0?r:0
return Math.sqrt(q*q+p*p)}o=Math.abs(j*k.r+i*k.w+h*k.x)-k.at
n=Math.abs(j*k.y+i*k.z+h*k.Q)-k.ax
if(g<=0&&o<=0&&n<=0){if(g>o)m=g>n?g:n
else m=o>n?o:n
return m}q=g>0?g:0
p=o>0?o:0
l=n>0?n:0
return Math.sqrt(q*q+p*p+l*l)}}
A.cD.prototype={
aR(a,b,c,d,e,f,g,h){var t,s,r=this,q=r.at=h
for(t=2*f,s=2*g;(t*q+2)*(s*q+2)>262144;){q*=0.9
r.at=q}r.Q=-f
r.as=-g
q=B.b.W(t*q)
r.y!==$&&A.f5()
r.y=q+1
s=B.b.W(s*r.at)
r.z!==$&&A.f5()
r.z=s+1}}
A.cx.prototype={}
A.d0.prototype={}
A.d1.prototype={
bv(a){var t,s,r=this.a.b.a
if(r.v(a))return a
t=B.d.R(a,"@")
s=t<0?a:B.d.ak(a,0,t)
return r.v(s)?s:null},
aN(a){var t,s,r,q,p,o=this.bv(a.a)
if(o==null)return null
t=this.a
s=t.b.h(0,o)
s.toString
r=a.b
if(r==null)r=s.y
q=a.c
p=t.bu(o,r,a.d,!0,0,a.e,a.w,B.C,this.b5(s.Q,a.y,a.z),q)
if(p==null)t=null
else{t=q==null?s.f:q
s=new A.d0(p,r,t,s.z)
t=s}return t},
b5(a,b,c){var t,s,r,q
u.B.a(a)
u.c.a(c)
if(!B.q.v(b))return null
t=A.a0(u.S,u.i)
s=new A.d2(this.a.a.a,a,t)
s.$2(b,1)
for(r=c.length,q=0;q<c.length;c.length===r||(0,A.C)(c),++q)s.$2(c[q],0.45)
return t}}
A.d2.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k=A.c([],u.t),j=B.q.h(0,a)
if(j==null)j=B.n
t=j.length
s=this.a
r=0
for(;r<t;++r)k.push(s.R(s,j[r]))
j=k.length
if(j===0)return
for(t=this.b,q=0,r=0;s=k.length,r<s;k.length===j||(0,A.C)(k),++r){p=t.h(0,k[r])
if(p==null)p=0
if(p>q)q=p}for(j=this.c,o=q===0,r=0;r<k.length;k.length===s||(0,A.C)(k),++r){n=k[r]
if(o)p=n===B.a.gbm(k)?1:0
else{m=t.h(0,n)
p=(m==null?0:m)/q}m=p*b
l=j.h(0,n)
if(m>(l==null?0:l))j.p(0,n,m)}},
$S:1}
A.dF.prototype={
$3(a9,b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8
A.x(a9)
A.x(b0)
u.af.a(b1)
t=new A.dG()
s=t.$1(a9)
t=t.$1(b0)
r=A.fN(b1,0,null)
s=A.fA(s)
q=new Float64Array(24e3)
p=new Float64Array(24e3)
o=new Float64Array(24e3)
n=new Float64Array(24e3)
m=new Float64Array(24e3)
l=new Float64Array(24e3)
k=new Float64Array(24e3)
j=new Uint8Array(24e3)
i=new Uint8Array(24e3)
h=new Uint8Array(24e3)
g=new Float64Array(24e3)
f=new Float64Array(24e3)
e=new Float64Array(24e3)
d=new Int32Array(24e3)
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
t=new A.dE(new A.d1(new A.cE(s,new A.cB(t,r,A.a0(u.N,u.G)),new A.dk(q,p,o,n,m,l,k,j,i,h,g,f,e,d),c,b,a,a0,a1,a3,a4,a5,a6,a2,new Float64Array(8),A.c([],u.J))))
if(typeof t=="function")A.cu(A.bU("Attempting to rewrap a JS function."))
a8=function(b2,b3,b4){return function(){return b2(b3,Array.prototype.slice.call(arguments,0,Math.min(arguments.length,b4)))}}(A.hi,t,8)
a8[$.dI()]=t
return a8},
$C:"$3",
$R:3,
$S:27}
A.dG.prototype={
$1(a){return u.a.a(B.B.bj(a,null))},
$S:28}
A.dE.prototype={
$8(a,b,c,d,e,f,g,h){var t,s,r,q
A.x(a)
A.e0(b)
A.e0(c)
A.dt(d)
A.dt(e)
A.x(f)
A.x(g)
A.eO(h)
t=b==null?null:b
s=c==null?null:c
r=g.length===0?B.n:A.c(g.split(","),u.s)
q=this.a.aN(new A.cx(a,t,s,d,e,h,!0,f,r))
if(q==null)return null
t=q.a
s=t.d
s.toString
return{positions:t.a,colors:t.b,indices:t.c,depths:s,floor:t.e,t:q.b,yaw:q.c,loops:q.d}},
$7(a,b,c,d,e,f,g){return this.$8(a,b,c,d,e,f,g,!1)},
$C:"$8",
$R:7,
$D(){return[!1]},
$S:29};(function aliases(){var t=J.ac.prototype
t.aP=t.j
t=A.p.prototype
t.al=t.D})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.n,null)
r(A.n,[A.dT,J.c5,A.bs,J.an,A.f,A.b3,A.t,A.dg,A.a1,A.bh,A.bt,A.b8,A.N,A.ah,A.a5,A.aR,A.b4,A.bE,A.c8,A.ab,A.di,A.dd,A.dn,A.u,A.d8,A.bf,A.be,A.dr,A.P,A.co,A.dp,A.bJ,A.p,A.bP,A.bZ,A.c0,A.bu,A.d4,A.E,A.bo,A.bv,A.ay,A.cy,A.c2,A.cB,A.cA,A.d3,A.dk,A.Q,A.bA,A.cE,A.cm,A.cD,A.cx,A.d0,A.d1])
r(J.c5,[J.c7,J.bb,J.bd,J.aO,J.aP,J.aM,J.aN])
r(J.bd,[J.ac,J.l,A.ae,A.bl])
r(J.ac,[J.cd,J.aw,J.O])
s(J.c6,A.bs)
s(J.d5,J.l)
r(J.aM,[J.aL,J.bc])
r(A.f,[A.ak,A.k,A.au,A.a3,A.bD,A.aX])
r(A.ak,[A.ao,A.bQ])
s(A.bC,A.ao)
s(A.bB,A.bQ)
s(A.Y,A.bB)
r(A.t,[A.aQ,A.bx,A.c9,A.ck,A.cg,A.cn,A.bV,A.aa,A.cc,A.bz,A.cj,A.aS,A.c_])
r(A.k,[A.A,A.b7,A.at,A.as])
r(A.A,[A.bw,A.bi,A.br,A.cq])
s(A.b6,A.au)
s(A.aH,A.a3)
r(A.a5,[A.aV,A.aW])
s(A.az,A.aV)
s(A.al,A.aW)
s(A.aY,A.aR)
s(A.by,A.aY)
s(A.b5,A.by)
s(A.aq,A.b4)
r(A.ab,[A.bY,A.bX,A.ci,A.dA,A.dC,A.d9,A.cz,A.cW,A.cZ,A.d_,A.cV,A.cU,A.cX,A.cY,A.cG,A.cI,A.cJ,A.cK,A.cN,A.cS,A.cR,A.cQ,A.cP,A.cM,A.dF,A.dG,A.dE])
r(A.bY,[A.de,A.dB,A.db,A.dc,A.cT,A.cO,A.d2])
s(A.bp,A.bx)
r(A.ci,[A.ch,A.aG])
r(A.u,[A.a_,A.cp])
s(A.ad,A.ae)
r(A.bl,[A.ca,A.G])
r(A.G,[A.bF,A.bH])
s(A.bG,A.bF)
s(A.af,A.bG)
s(A.bI,A.bH)
s(A.a2,A.bI)
r(A.af,[A.cb,A.bj])
r(A.a2,[A.bk,A.bm,A.bn])
s(A.bK,A.cn)
s(A.d6,A.bZ)
s(A.d7,A.c0)
r(A.aa,[A.bq,A.c4])
r(A.bX,[A.cC,A.cL,A.cF,A.cH])
t(A.bQ,A.p)
t(A.bF,A.p)
t(A.bG,A.N)
t(A.bH,A.p)
t(A.bI,A.N)
t(A.aY,A.bP)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{e:"int",b:"double",H:"num",j:"String",bT:"bool",bo:"Null",h:"List",n:"Object",B:"Map",v:"JSObject"},mangledNames:{},types:["b(e)","~(j,b)","+(aj,aK)()","~(j,@)","@(@)","@(@,j)","@(j)","~(n?,n?)","~(aT,@)","aJ(j)","e()","~(e,e,D,b,b,b)","b(b,b,b,D,e)","~(e)","h<b>(H,H,H[b])","h<b>()","~(h<b>,h<b>,h<b>,b,b,b)","h<b>(b)","h<b>(h<b>)","~(e,e,b,b,b,b)","b(b,b,b,b)","b(b,b,b,e,b)","b(b,b,b,b,b,b,e)","b(D,b)","b(b,b,b,b,b,b,b,b)","aJ(e,D,D)","aj(h<e>)","O(j,j,ad)","B<j,@>(j)","v?(j,b?,b?,b,b,j,j[bT])"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.az&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.al&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.h9(v.typeUniverse,JSON.parse('{"O":"ac","cd":"ac","aw":"ac","i9":"ae","c7":{"bT":[],"r":[]},"bb":{"r":[]},"bd":{"v":[]},"ac":{"v":[]},"l":{"h":["1"],"k":["1"],"v":[],"f":["1"],"I":["1"]},"c6":{"bs":[]},"d5":{"l":["1"],"h":["1"],"k":["1"],"v":[],"f":["1"],"I":["1"]},"an":{"z":["1"]},"aM":{"b":[],"H":[]},"aL":{"b":[],"e":[],"H":[],"r":[]},"bc":{"b":[],"H":[],"r":[]},"aN":{"j":[],"es":[],"I":["@"],"r":[]},"ak":{"f":["2"]},"b3":{"z":["2"]},"ao":{"ak":["1","2"],"f":["2"],"f.E":"2"},"bC":{"ao":["1","2"],"ak":["1","2"],"k":["2"],"f":["2"],"f.E":"2"},"bB":{"p":["2"],"h":["2"],"ak":["1","2"],"k":["2"],"f":["2"]},"Y":{"bB":["1","2"],"p":["2"],"h":["2"],"ak":["1","2"],"k":["2"],"f":["2"],"p.E":"2","f.E":"2"},"aQ":{"t":[]},"k":{"f":["1"]},"A":{"k":["1"],"f":["1"]},"bw":{"A":["1"],"k":["1"],"f":["1"],"f.E":"1","A.E":"1"},"a1":{"z":["1"]},"au":{"f":["2"],"f.E":"2"},"b6":{"au":["1","2"],"k":["2"],"f":["2"],"f.E":"2"},"bh":{"z":["2"]},"bi":{"A":["2"],"k":["2"],"f":["2"],"f.E":"2","A.E":"2"},"a3":{"f":["1"],"f.E":"1"},"aH":{"a3":["1"],"k":["1"],"f":["1"],"f.E":"1"},"bt":{"z":["1"]},"b7":{"k":["1"],"f":["1"],"f.E":"1"},"b8":{"z":["1"]},"br":{"A":["1"],"k":["1"],"f":["1"],"f.E":"1","A.E":"1"},"ah":{"aT":[]},"az":{"aV":[],"a5":[]},"al":{"aW":[],"a5":[]},"b5":{"by":["1","2"],"aY":["1","2"],"aR":["1","2"],"bP":["1","2"],"B":["1","2"]},"b4":{"B":["1","2"]},"aq":{"b4":["1","2"],"B":["1","2"]},"bD":{"f":["1"],"f.E":"1"},"bE":{"z":["1"]},"c8":{"el":[]},"bp":{"t":[]},"c9":{"t":[]},"ck":{"t":[]},"ab":{"ar":[]},"bX":{"ar":[]},"bY":{"ar":[]},"ci":{"ar":[]},"ch":{"ar":[]},"aG":{"ar":[]},"cg":{"t":[]},"a_":{"u":["1","2"],"ep":["1","2"],"B":["1","2"],"u.K":"1","u.V":"2"},"at":{"k":["1"],"f":["1"],"f.E":"1"},"bf":{"z":["1"]},"as":{"k":["E<1,2>"],"f":["E<1,2>"],"f.E":"E<1,2>"},"be":{"z":["E<1,2>"]},"aV":{"a5":[]},"aW":{"a5":[]},"ad":{"ae":[],"v":[],"r":[]},"ae":{"v":[],"r":[]},"bl":{"v":[]},"ca":{"ee":[],"v":[],"r":[]},"G":{"Z":["1"],"v":[],"I":["1"]},"af":{"p":["b"],"G":["b"],"h":["b"],"Z":["b"],"k":["b"],"v":[],"I":["b"],"f":["b"],"N":["b"]},"a2":{"p":["e"],"G":["e"],"h":["e"],"Z":["e"],"k":["e"],"v":[],"I":["e"],"f":["e"],"N":["e"]},"cb":{"af":[],"aJ":[],"p":["b"],"G":["b"],"h":["b"],"Z":["b"],"k":["b"],"v":[],"I":["b"],"f":["b"],"N":["b"],"r":[],"p.E":"b"},"bj":{"af":[],"D":[],"p":["b"],"G":["b"],"h":["b"],"Z":["b"],"k":["b"],"v":[],"I":["b"],"f":["b"],"N":["b"],"r":[],"p.E":"b"},"bk":{"a2":[],"aK":[],"p":["e"],"G":["e"],"h":["e"],"Z":["e"],"k":["e"],"v":[],"I":["e"],"f":["e"],"N":["e"],"r":[],"p.E":"e"},"bm":{"a2":[],"aj":[],"p":["e"],"G":["e"],"h":["e"],"Z":["e"],"k":["e"],"v":[],"I":["e"],"f":["e"],"N":["e"],"r":[],"p.E":"e"},"bn":{"a2":[],"dY":[],"p":["e"],"G":["e"],"h":["e"],"Z":["e"],"k":["e"],"v":[],"I":["e"],"f":["e"],"N":["e"],"r":[],"p.E":"e"},"cn":{"t":[]},"bK":{"t":[]},"bJ":{"z":["1"]},"aX":{"f":["1"],"f.E":"1"},"u":{"B":["1","2"]},"aR":{"B":["1","2"]},"by":{"aY":["1","2"],"aR":["1","2"],"bP":["1","2"],"B":["1","2"]},"cp":{"u":["j","@"],"B":["j","@"],"u.K":"j","u.V":"@"},"cq":{"A":["j"],"k":["j"],"f":["j"],"f.E":"j","A.E":"j"},"b":{"H":[]},"e":{"H":[]},"h":{"k":["1"],"f":["1"]},"j":{"es":[]},"bV":{"t":[]},"bx":{"t":[]},"aa":{"t":[]},"bq":{"t":[]},"c4":{"t":[]},"cc":{"t":[]},"bz":{"t":[]},"cj":{"t":[]},"aS":{"t":[]},"c_":{"t":[]},"bu":{"t":[]},"dY":{"h":["e"],"k":["e"],"f":["e"]},"aj":{"h":["e"],"k":["e"],"f":["e"]},"aK":{"h":["e"],"k":["e"],"f":["e"]},"aJ":{"h":["b"],"k":["b"],"f":["b"]},"D":{"h":["b"],"k":["b"],"f":["b"]}}'))
A.h8(v.typeUniverse,JSON.parse('{"bQ":2,"G":1,"bZ":2,"c0":2}'))
var u=(function rtii(){var t=A.X
return{_:t("b5<aT,@>"),X:t("k<@>"),C:t("t"),G:t("c2"),M:t("D"),Z:t("ar"),A:t("el"),l:t("f<b>"),V:t("f<@>"),Y:t("f<e>"),w:t("l<D>"),b:t("l<h<b>>"),v:t("l<h<e>>"),U:t("l<h<H>>"),k:t("l<B<j,ay>>"),f:t("l<n>"),s:t("l<j>"),x:t("l<bA>"),J:t("l<cm>"),h:t("l<Q>"),n:t("l<b>"),r:t("l<@>"),t:t("l<e>"),e:t("I<@>"),T:t("bb"),m:t("v"),g:t("O"),D:t("Z<@>"),W:t("a_<aT,@>"),E:t("h<D>"),I:t("h<h<b>>"),c:t("h<j>"),p:t("h<bA>"),H:t("h<Q>"),o:t("h<b>"),j:t("h<@>"),L:t("h<e>"),a:t("B<j,@>"),d:t("B<@,@>"),B:t("B<e,b>"),af:t("ad"),Q:t("af"),cu:t("a2"),aa:t("G<@>"),P:t("bo"),K:t("n"),cY:t("ia"),F:t("+()"),N:t("j"),cm:t("aT"),R:t("r"),cr:t("aw"),cs:t("ay"),y:t("bT"),i:t("b"),z:t("@"),S:t("e"),bc:t("ek<bo>?"),aQ:t("v?"),aL:t("h<@>?"),bS:t("B<e,b>?"),O:t("n?"),aD:t("j?"),u:t("bT?"),dd:t("b?"),a3:t("e?"),ae:t("H?"),q:t("H"),cQ:t("~(j,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.D=J.c5.prototype
B.a=J.l.prototype
B.c=J.aL.prototype
B.b=J.aM.prototype
B.d=J.aN.prototype
B.E=J.O.prototype
B.F=J.bd.prototype
B.e=A.bj.prototype
B.a2=A.bk.prototype
B.r=A.bm.prototype
B.a3=A.bn.prototype
B.t=J.cd.prototype
B.h=J.aw.prototype
B.u=new A.b8(A.X("b8<0&>"))
B.i=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.v=function() {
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
B.A=function(getTagFallback) {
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
B.w=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.z=function(hooks) {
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
B.y=function(hooks) {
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
B.x=function(hooks) {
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
B.j=function(hooks) { return hooks; }

B.B=new A.d6()
B.f=new A.dg()
B.k=new A.dn()
B.U=t([0.4,0.335,0.29],u.n)
B.J=t([0.66,0.155,0.045],u.n)
B.a1=t([0.06,0.055,0.053],u.n)
B.M=t([0.085,0.08,0.077],u.n)
B.I=t([0.52,0.49,0.46],u.n)
B.C=new A.d3(!0,B.U,B.J,B.a1,B.M,B.I,0.72)
B.G=new A.d7(null)
B.l=t([0,1,0],u.n)
B.H=t([1,0,0],u.n)
B.n=t([],u.s)
B.Q=t([],u.t)
B.m=t([],u.r)
B.o=t(["fist","flat","open"],u.s)
B.V=t([0,0,0,1,0,0,0,1,0,0,0,1],u.n)
B.a6=new A.al(0.03,0.5,-0.8)
B.a7=new A.al(0.3,1,-0.2)
B.a9=new A.al(0.7,1,0.2)
B.a8=new A.al(0.97,0.5,0.8)
B.X=t([B.a6,B.a7,B.a9,B.a8],A.X("l<+(b,b,b)>"))
B.a4={}
B.p=new A.aq(B.a4,[],A.X("aq<aT,@>"))
B.a5={chest:0,shoulders:1,biceps:2,triceps:3,forearm:4,back:5,trapezius:6,abdomen:7,obliques:8,glutes:9,quads:10,hamstrings:11,calves:12}
B.O=t(["chest"],u.s)
B.P=t(["delt"],u.s)
B.L=t(["biceps"],u.s)
B.a0=t(["triceps"],u.s)
B.R=t(["fore"],u.s)
B.W=t(["lats","lowback","traps"],u.s)
B.a_=t(["traps","neck"],u.s)
B.K=t(["abs"],u.s)
B.Y=t(["obliques"],u.s)
B.S=t(["glutes"],u.s)
B.Z=t(["quads"],u.s)
B.T=t(["hams"],u.s)
B.N=t(["calves"],u.s)
B.q=new A.aq(B.a5,[B.O,B.P,B.L,B.a0,B.R,B.W,B.a_,B.K,B.Y,B.S,B.Z,B.T,B.N],A.X("aq<j,h<j>>"))
B.aa=new A.ah("call")
B.ab=A.aE("i4")
B.ac=A.aE("ee")
B.ad=A.aE("aJ")
B.ae=A.aE("D")
B.af=A.aE("aK")
B.ag=A.aE("n")
B.ah=A.aE("aj")
B.ai=A.aE("dY")})();(function staticFields(){$.dl=null
$.K=A.c([],u.f)
$.et=null
$.ec=null
$.eb=null
$.f1=null
$.eY=null
$.f4=null
$.dx=null
$.dD=null
$.e6=null
$.dm=A.c([],A.X("l<h<n>?>"))
$.fD=function(){var t=A.X("l<j?>")
return A.fK(["upper",A.c([null,"biceps","triceps","delt"],t),"fore",A.c(["fore","fore"],u.s),"thigh",A.c([null,"quads","hams"],t),"shin",A.c([null,"calves"],t)],u.N,A.X("h<j?>"))}()
$.ei=A.a0(u.S,A.X("+(aj,aK)"))
$.ej=A.a0(u.S,A.X("+(aj,aK)"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"i6","f8",()=>A.dy("_$dart_dartClosure"))
t($,"i5","dI",()=>A.dy("_$dart_dartClosure_dartJSInterop"))
t($,"io","fk",()=>A.c([new J.c6()],A.X("l<bs>")))
t($,"ib","fa",()=>A.a4(A.dj({
toString:function(){return"$receiver$"}})))
t($,"ic","fb",()=>A.a4(A.dj({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"id","fc",()=>A.a4(A.dj(null)))
t($,"ie","fd",()=>A.a4(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"ii","fg",()=>A.a4(A.dj(void 0)))
t($,"ij","fh",()=>A.a4(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"ih","ff",()=>A.a4(A.ey(null)))
t($,"ig","fe",()=>A.a4(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"il","fj",()=>A.a4(A.ey(void 0)))
t($,"ik","fi",()=>A.a4(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"im","dJ",()=>A.f2(B.ag))
t($,"i8","b1",()=>A.fO(4))
t($,"i7","f9",()=>{var s,r=A.c([],u.t)
for(s=0;s<=4096;++s)r.push(B.b.ah(A.i_(s/4096,0.45454545454545453)*255))
return A.fQ(r)})})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.ae,ArrayBuffer:A.ad,ArrayBufferView:A.bl,DataView:A.ca,Float32Array:A.cb,Float64Array:A.bj,Int32Array:A.bk,Uint16Array:A.bm,Uint8Array:A.bn})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int32Array:true,Uint16Array:true,Uint8Array:false})
A.G.$nativeSuperclassTag="ArrayBufferView"
A.bF.$nativeSuperclassTag="ArrayBufferView"
A.bG.$nativeSuperclassTag="ArrayBufferView"
A.af.$nativeSuperclassTag="ArrayBufferView"
A.bH.$nativeSuperclassTag="ArrayBufferView"
A.bI.$nativeSuperclassTag="ArrayBufferView"
A.a2.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.hY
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
    figure ??= Promise.all([(body ??= text('body.json').catch((e) => { body = undefined; throw e; })), text(`m/${move.split('@')[0]}.json`)]).then(([b, file]) => {
      const m = JSON.parse(file)[move];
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
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true });
    if (!gl) throw new Error('no WebGL');
    const shader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const p = gl.createProgram();
    // Positions run -1..1 over the shorter side, y down; colours arrive as B G R A bytes.
    gl.attachShader(p, shader(gl.VERTEX_SHADER, 'attribute vec2 a;attribute float z;attribute vec4 c;uniform vec2 s;varying vec4 v;void main(){v=vec4(c.bgr*c.a,c.a);gl_Position=vec4(a.x*s.x,-a.y*s.y,z*1.8-.9,1.);}'));
    gl.attachShader(p, shader(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 v;void main(){gl_FragColor=v;}'));
    gl.linkProgram(p);
    gl.useProgram(p);
    const at = gl.getAttribLocation(p, 'a'), deep = gl.getAttribLocation(p, 'z'), col = gl.getAttribLocation(p, 'c'), size = gl.getUniformLocation(p, 's');
    gl.enableVertexAttribArray(at);
    gl.enableVertexAttribArray(deep);
    gl.enableVertexAttribArray(col);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const buffers = (pic) => {
      const b = { n: pic.indices.length, floor: pic.floor, x: gl.createBuffer(), z: gl.createBuffer(), c: gl.createBuffer(), i: gl.createBuffer() };
      gl.bindBuffer(gl.ARRAY_BUFFER, b.x);
      gl.bufferData(gl.ARRAY_BUFFER, pic.positions, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, b.z);
      gl.bufferData(gl.ARRAY_BUFFER, pic.depths, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, b.c);
      gl.bufferData(gl.ARRAY_BUFFER, pic.colors, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.i);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, pic.indices, gl.STATIC_DRAW);
      return b;
    };
    return {
      buffers,
      free: (b) => [b.x, b.z, b.c, b.i].forEach((x) => gl.deleteBuffer(x)),
      show(b) {
        const w = canvas.width, h = canvas.height, s = Math.min(w, h);
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniform2f(size, s / w, s / h);
        gl.bindBuffer(gl.ARRAY_BUFFER, b.x);
        gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, b.z);
        gl.vertexAttribPointer(deep, 1, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, b.c);
        gl.vertexAttribPointer(col, 4, gl.UNSIGNED_BYTE, true, 0, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.i);
        // the shadow lies under everything; after it, the nearest wins
        gl.disable(gl.DEPTH_TEST);
        gl.drawElements(gl.TRIANGLES, b.floor, gl.UNSIGNED_SHORT, 0);
        gl.enable(gl.DEPTH_TEST);
        gl.drawElements(gl.TRIANGLES, b.n - b.floor, gl.UNSIGNED_SHORT, b.floor * 2);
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

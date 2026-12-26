import{g as _,a as G,r as p,u as X,j as n,s as E,c as U,b as A,d as D,m as V,e as ge,f as be,h as z,i as $e,B as Ke,k as xe,l as Qe,n as Ye,o as H,p as eo,q as m,t as oo,v as ee,w as to,x as K,A as ro,V as no,y as ao}from"./index-CZB60LxW.js";import{i as so,u as Q,f as ze,c as io,T as lo,F as co,a as uo,n as po}from"./index.browser-B-WweYcP.js";function fo(e){return _("MuiTypography",e)}G("MuiTypography",["root","h1","h2","h3","h4","h5","h6","subtitle1","subtitle2","body1","body2","inherit","button","caption","overline","alignLeft","alignRight","alignCenter","alignJustify","noWrap","gutterBottom","paragraph"]);const mo={primary:!0,secondary:!0,error:!0,info:!0,success:!0,warning:!0,textPrimary:!0,textSecondary:!0,textDisabled:!0},ho=so(),go=e=>{const{align:o,gutterBottom:r,noWrap:t,paragraph:a,variant:c,classes:l}=e,i={root:["root",c,e.align!=="inherit"&&`align${A(o)}`,r&&"gutterBottom",t&&"noWrap",a&&"paragraph"]};return D(i,fo,l)},bo=E("span",{name:"MuiTypography",slot:"Root",overridesResolver:(e,o)=>{const{ownerState:r}=e;return[o.root,r.variant&&o[r.variant],r.align!=="inherit"&&o[`align${A(r.align)}`],r.noWrap&&o.noWrap,r.gutterBottom&&o.gutterBottom,r.paragraph&&o.paragraph]}})(V(({theme:e})=>({margin:0,variants:[{props:{variant:"inherit"},style:{font:"inherit",lineHeight:"inherit",letterSpacing:"inherit"}},...Object.entries(e.typography).filter(([o,r])=>o!=="inherit"&&r&&typeof r=="object").map(([o,r])=>({props:{variant:o},style:r})),...Object.entries(e.palette).filter(ge()).map(([o])=>({props:{color:o},style:{color:(e.vars||e).palette[o].main}})),...Object.entries(e.palette?.text||{}).filter(([,o])=>typeof o=="string").map(([o])=>({props:{color:`text${A(o)}`},style:{color:(e.vars||e).palette.text[o]}})),{props:({ownerState:o})=>o.align!=="inherit",style:{textAlign:"var(--Typography-textAlign)"}},{props:({ownerState:o})=>o.noWrap,style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},{props:({ownerState:o})=>o.gutterBottom,style:{marginBottom:"0.35em"}},{props:({ownerState:o})=>o.paragraph,style:{marginBottom:16}}]}))),Se={h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",h6:"h6",subtitle1:"h6",subtitle2:"h6",body1:"p",body2:"p",inherit:"p"},je=p.forwardRef(function(o,r){const{color:t,...a}=X({props:o,name:"MuiTypography"}),c=!mo[t],l=ho({...a,...c&&{color:t}}),{align:i="inherit",className:d,component:s,gutterBottom:u=!1,noWrap:f=!1,paragraph:h=!1,variant:y="body1",variantMapping:b=Se,...S}=l,v={...l,align:i,color:t,className:d,component:s,gutterBottom:u,noWrap:f,paragraph:h,variant:y,variantMapping:b},j=s||(h?"p":b[y]||Se[y])||"span",x=go(v);return n.jsx(bo,{as:j,ref:r,className:U(x.root,d),...S,ownerState:v,style:{...i!=="inherit"&&{"--Typography-textAlign":i},...S.style}})}),xo=be(n.jsx("path",{d:"M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"}));function vo(e){return _("MuiAvatar",e)}G("MuiAvatar",["root","colorDefault","circular","rounded","square","img","fallback"]);const yo=e=>{const{classes:o,variant:r,colorDefault:t}=e;return D({root:["root",r,t&&"colorDefault"],img:["img"],fallback:["fallback"]},vo,o)},So=E("div",{name:"MuiAvatar",slot:"Root",overridesResolver:(e,o)=>{const{ownerState:r}=e;return[o.root,o[r.variant],r.colorDefault&&o.colorDefault]}})(V(({theme:e})=>({position:"relative",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,width:40,height:40,fontFamily:e.typography.fontFamily,fontSize:e.typography.pxToRem(20),lineHeight:1,borderRadius:"50%",overflow:"hidden",userSelect:"none",variants:[{props:{variant:"rounded"},style:{borderRadius:(e.vars||e).shape.borderRadius}},{props:{variant:"square"},style:{borderRadius:0}},{props:{colorDefault:!0},style:{color:(e.vars||e).palette.background.default,...e.vars?{backgroundColor:e.vars.palette.Avatar.defaultBg}:{backgroundColor:e.palette.grey[400],...e.applyStyles("dark",{backgroundColor:e.palette.grey[600]})}}}]}))),jo=E("img",{name:"MuiAvatar",slot:"Img"})({width:"100%",height:"100%",textAlign:"center",objectFit:"cover",color:"transparent",textIndent:1e4}),Co=E(xo,{name:"MuiAvatar",slot:"Fallback"})({width:"75%",height:"75%"});function wo({crossOrigin:e,referrerPolicy:o,src:r,srcSet:t}){const[a,c]=p.useState(!1);return p.useEffect(()=>{if(!r&&!t)return;c(!1);let l=!0;const i=new Image;return i.onload=()=>{l&&c("loaded")},i.onerror=()=>{l&&c("error")},i.crossOrigin=e,i.referrerPolicy=o,i.src=r,t&&(i.srcset=t),()=>{l=!1}},[e,o,r,t]),a}const Ro=p.forwardRef(function(o,r){const t=X({props:o,name:"MuiAvatar"}),{alt:a,children:c,className:l,component:i="div",slots:d={},slotProps:s={},imgProps:u,sizes:f,src:h,srcSet:y,variant:b="circular",...S}=t;let v=null;const j={...t,component:i,variant:b},x=wo({...u,...typeof s.img=="function"?s.img(j):s.img,src:h,srcSet:y}),w=h||y,I=w&&x!=="error";j.colorDefault=!I,delete j.ownerState;const R=yo(j),[P,q]=z("root",{ref:r,className:U(R.root,l),elementType:So,externalForwardedProps:{slots:d,slotProps:s,component:i,...S},ownerState:j}),[L,T]=z("img",{className:R.img,elementType:jo,externalForwardedProps:{slots:d,slotProps:{img:{...u,...s.img}}},additionalProps:{alt:a,src:h,srcSet:y,sizes:f},ownerState:j}),[M,N]=z("fallback",{className:R.fallback,elementType:Co,externalForwardedProps:{slots:d,slotProps:s},shouldForwardComponentProp:!0,ownerState:j});return I?v=n.jsx(L,{...T}):c||c===0?v=c:w&&a?v=a[0]:v=n.jsx(M,{...N}),n.jsx(P,{...q,children:v})});function Po(e){return _("PrivateSwitchBase",e)}G("PrivateSwitchBase",["root","checked","disabled","input","edgeStart","edgeEnd"]);const ko=e=>{const{classes:o,checked:r,disabled:t,edge:a}=e,c={root:["root",r&&"checked",t&&"disabled",a&&`edge${A(a)}`],input:["input"]};return D(c,Po,o)},Fo=E(Ke,{name:"MuiSwitchBase"})({padding:9,borderRadius:"50%",variants:[{props:{edge:"start",size:"small"},style:{marginLeft:-3}},{props:({edge:e,ownerState:o})=>e==="start"&&o.size!=="small",style:{marginLeft:-12}},{props:{edge:"end",size:"small"},style:{marginRight:-3}},{props:({edge:e,ownerState:o})=>e==="end"&&o.size!=="small",style:{marginRight:-12}}]}),Io=E("input",{name:"MuiSwitchBase",shouldForwardProp:xe})({cursor:"inherit",position:"absolute",opacity:0,width:"100%",height:"100%",top:0,left:0,margin:0,padding:0,zIndex:1}),To=p.forwardRef(function(o,r){const{autoFocus:t,checked:a,checkedIcon:c,defaultChecked:l,disabled:i,disableFocusRipple:d=!1,edge:s=!1,icon:u,id:f,inputProps:h,inputRef:y,name:b,onBlur:S,onChange:v,onFocus:j,readOnly:x,required:w=!1,tabIndex:I,type:R,value:P,slots:q={},slotProps:L={},...T}=o,[M,N]=$e({controlled:a,default:!!l,name:"SwitchBase",state:"checked"}),k=Q(),g=F=>{j&&j(F),k&&k.onFocus&&k.onFocus(F)},C=F=>{S&&S(F),k&&k.onBlur&&k.onBlur(F)},B=F=>{if(F.nativeEvent.defaultPrevented||x)return;const O=F.target.checked;N(O),v&&v(F,O)};let $=i;k&&typeof $>"u"&&($=k.disabled);const We=R==="checkbox"||R==="radio",Y={...o,checked:M,disabled:$,disableFocusRipple:d,edge:s},ve=ko(Y),ye={slots:q,slotProps:{input:h,...L}},[Xe,He]=z("root",{ref:r,elementType:Fo,className:ve.root,shouldForwardComponentProp:!0,externalForwardedProps:{...ye,component:"span",...T},getSlotProps:F=>({...F,onFocus:O=>{F.onFocus?.(O),g(O)},onBlur:O=>{F.onBlur?.(O),C(O)}}),ownerState:Y,additionalProps:{centerRipple:!0,focusRipple:!d,role:void 0,tabIndex:null}}),[Ze,Je]=z("input",{ref:y,elementType:Io,className:ve.input,externalForwardedProps:ye,getSlotProps:F=>({...F,onChange:O=>{F.onChange?.(O),B(O)}}),ownerState:Y,additionalProps:{autoFocus:t,checked:a,defaultChecked:l,disabled:$,id:We?f:void 0,name:b,readOnly:x,required:w,tabIndex:I,type:R,...R==="checkbox"&&P===void 0?{}:{value:P}}});return n.jsxs(Xe,{...He,children:[n.jsx(Ze,{...Je}),M?c:u]})});function Bo(e){return _("MuiFormControlLabel",e)}const W=G("MuiFormControlLabel",["root","labelPlacementStart","labelPlacementTop","labelPlacementBottom","disabled","label","error","required","asterisk"]),Mo=e=>{const{classes:o,disabled:r,labelPlacement:t,error:a,required:c}=e,l={root:["root",r&&"disabled",`labelPlacement${A(t)}`,a&&"error",c&&"required"],label:["label",r&&"disabled"],asterisk:["asterisk",a&&"error"]};return D(l,Bo,o)},qo=E("label",{name:"MuiFormControlLabel",slot:"Root",overridesResolver:(e,o)=>{const{ownerState:r}=e;return[{[`& .${W.label}`]:o.label},o.root,o[`labelPlacement${A(r.labelPlacement)}`]]}})(V(({theme:e})=>({display:"inline-flex",alignItems:"center",cursor:"pointer",verticalAlign:"middle",WebkitTapHighlightColor:"transparent",marginLeft:-11,marginRight:16,[`&.${W.disabled}`]:{cursor:"default"},[`& .${W.label}`]:{[`&.${W.disabled}`]:{color:(e.vars||e).palette.text.disabled}},variants:[{props:{labelPlacement:"start"},style:{flexDirection:"row-reverse",marginRight:-11}},{props:{labelPlacement:"top"},style:{flexDirection:"column-reverse"}},{props:{labelPlacement:"bottom"},style:{flexDirection:"column"}},{props:({labelPlacement:o})=>o==="start"||o==="top"||o==="bottom",style:{marginLeft:16}}]}))),Eo=E("span",{name:"MuiFormControlLabel",slot:"Asterisk"})(V(({theme:e})=>({[`&.${W.error}`]:{color:(e.vars||e).palette.error.main}}))),Z=p.forwardRef(function(o,r){const t=X({props:o,name:"MuiFormControlLabel"}),{checked:a,className:c,componentsProps:l={},control:i,disabled:d,disableTypography:s,inputRef:u,label:f,labelPlacement:h="end",name:y,onChange:b,required:S,slots:v={},slotProps:j={},value:x,...w}=t,I=Q(),R=d??i.props.disabled??I?.disabled,P=S??i.props.required,q={disabled:R,required:P};["checked","name","onChange","value","inputRef"].forEach(B=>{typeof i.props[B]>"u"&&typeof t[B]<"u"&&(q[B]=t[B])});const L=ze({props:t,muiFormControl:I,states:["error"]}),T={...t,disabled:R,labelPlacement:h,required:P,error:L.error},M=Mo(T),N={slots:v,slotProps:{...l,...j}},[k,g]=z("typography",{elementType:je,externalForwardedProps:N,ownerState:T});let C=f;return C!=null&&C.type!==je&&!s&&(C=n.jsx(k,{component:"span",...g,className:U(M.label,g?.className),children:C})),n.jsxs(qo,{className:U(M.root,c),ownerState:T,ref:r,...w,children:[p.cloneElement(i,q),P?n.jsxs("div",{children:[C,n.jsxs(Eo,{ownerState:T,"aria-hidden":!0,className:M.asterisk,children:[" ","*"]})]}):C]})});function Lo(e){return _("MuiFormGroup",e)}G("MuiFormGroup",["root","row","error"]);const Oo=e=>{const{classes:o,row:r,error:t}=e;return D({root:["root",r&&"row",t&&"error"]},Lo,o)},Ao=E("div",{name:"MuiFormGroup",slot:"Root",overridesResolver:(e,o)=>{const{ownerState:r}=e;return[o.root,r.row&&o.row]}})({display:"flex",flexDirection:"column",flexWrap:"wrap",variants:[{props:{row:!0},style:{flexDirection:"row"}}]}),No=p.forwardRef(function(o,r){const t=X({props:o,name:"MuiFormGroup"}),{className:a,row:c=!1,...l}=t,i=Q(),d=ze({props:t,muiFormControl:i,states:["error"]}),s={...t,row:c,error:d.error},u=Oo(s);return n.jsx(Ao,{className:U(u.root,a),ownerState:s,ref:r,...l})}),$o=be(n.jsx("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"})),zo=be(n.jsx("path",{d:"M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"})),Uo=E("span",{name:"MuiRadioButtonIcon",shouldForwardProp:xe})({position:"relative",display:"flex"}),_o=E($o,{name:"MuiRadioButtonIcon"})({transform:"scale(1)"}),Go=E(zo,{name:"MuiRadioButtonIcon"})(V(({theme:e})=>({left:0,position:"absolute",transform:"scale(0)",transition:e.transitions.create("transform",{easing:e.transitions.easing.easeIn,duration:e.transitions.duration.shortest}),variants:[{props:{checked:!0},style:{transform:"scale(1)",transition:e.transitions.create("transform",{easing:e.transitions.easing.easeOut,duration:e.transitions.duration.shortest})}}]})));function Ue(e){const{checked:o=!1,classes:r={},fontSize:t}=e,a={...e,checked:o};return n.jsxs(Uo,{className:r.root,ownerState:a,children:[n.jsx(_o,{fontSize:t,className:r.background,ownerState:a}),n.jsx(Go,{fontSize:t,className:r.dot,ownerState:a})]})}const _e=p.createContext(void 0);function Do(){return p.useContext(_e)}function Vo(e){return _("MuiRadio",e)}const Ce=G("MuiRadio",["root","checked","disabled","colorPrimary","colorSecondary","sizeSmall"]),Wo=e=>{const{classes:o,color:r,size:t}=e,a={root:["root",`color${A(r)}`,t!=="medium"&&`size${A(t)}`]};return{...o,...D(a,Vo,o)}},Xo=E(To,{shouldForwardProp:e=>xe(e)||e==="classes",name:"MuiRadio",slot:"Root",overridesResolver:(e,o)=>{const{ownerState:r}=e;return[o.root,r.size!=="medium"&&o[`size${A(r.size)}`],o[`color${A(r.color)}`]]}})(V(({theme:e})=>({color:(e.vars||e).palette.text.secondary,[`&.${Ce.disabled}`]:{color:(e.vars||e).palette.action.disabled},variants:[{props:{color:"default",disabled:!1,disableRipple:!1},style:{"&:hover":{backgroundColor:e.alpha((e.vars||e).palette.action.active,(e.vars||e).palette.action.hoverOpacity)}}},...Object.entries(e.palette).filter(ge()).map(([o])=>({props:{color:o,disabled:!1,disableRipple:!1},style:{"&:hover":{backgroundColor:e.alpha((e.vars||e).palette[o].main,(e.vars||e).palette.action.hoverOpacity)}}})),...Object.entries(e.palette).filter(ge()).map(([o])=>({props:{color:o,disabled:!1},style:{[`&.${Ce.checked}`]:{color:(e.vars||e).palette[o].main}}})),{props:{disableRipple:!1},style:{"&:hover":{"@media (hover: none)":{backgroundColor:"transparent"}}}}]})));function Ho(e,o){return typeof o=="object"&&o!==null?e===o:String(e)===String(o)}const Zo=n.jsx(Ue,{checked:!0}),Jo=n.jsx(Ue,{}),Ko=p.forwardRef(function(o,r){const t=X({props:o,name:"MuiRadio"}),{checked:a,checkedIcon:c=Zo,color:l="primary",icon:i=Jo,name:d,onChange:s,size:u="medium",className:f,disabled:h,disableRipple:y=!1,slots:b={},slotProps:S={},inputProps:v,...j}=t,x=Q();let w=h;x&&typeof w>"u"&&(w=x.disabled),w??=!1;const I={...t,disabled:w,disableRipple:y,color:l,size:u},R=Wo(I),P=Do();let q=a;const L=io(s,P&&P.onChange);let T=d;P&&(typeof q>"u"&&(q=Ho(P.value,t.value)),typeof T>"u"&&(T=P.name));const M=S.input??v,[N,k]=z("root",{ref:r,elementType:Xo,className:U(R.root,f),shouldForwardComponentProp:!0,externalForwardedProps:{slots:b,slotProps:S,...j},getSlotProps:g=>({...g,onChange:(C,...B)=>{g.onChange?.(C,...B),L(C,...B)}}),ownerState:I,additionalProps:{type:"radio",icon:p.cloneElement(i,{fontSize:i.props.fontSize??u}),checkedIcon:p.cloneElement(c,{fontSize:c.props.fontSize??u}),disabled:w,name:T,checked:q,slots:b,slotProps:{input:typeof M=="function"?M(I):M}}});return n.jsx(N,{...k,classes:R})});function Qo(e){return _("MuiRadioGroup",e)}G("MuiRadioGroup",["root","row","error"]);const Yo=e=>{const{classes:o,row:r,error:t}=e;return D({root:["root",r&&"row",t&&"error"]},Qo,o)},et=p.forwardRef(function(o,r){const{actions:t,children:a,className:c,defaultValue:l,name:i,onChange:d,value:s,...u}=o,f=p.useRef(null),h=Yo(o),[y,b]=$e({controlled:s,default:l,name:"RadioGroup"});p.useImperativeHandle(t,()=>({focus:()=>{let x=f.current.querySelector("input:not(:disabled):checked");x||(x=f.current.querySelector("input:not(:disabled)")),x&&x.focus()}}),[]);const S=Qe(r,f),v=Ye(i),j=p.useMemo(()=>({name:v,onChange(x){b(x.target.value),d&&d(x,x.target.value)},value:y}),[v,d,b,y]);return n.jsx(_e.Provider,{value:j,children:n.jsx(No,{role:"radiogroup",ref:S,className:U(h.root,c),...u,children:a})})});var oe,we;function Ge(){if(we)return oe;we=1;function e(o){var r=typeof o;return o!=null&&(r=="object"||r=="function")}return oe=e,oe}var te,Re;function ot(){if(Re)return te;Re=1;var e=typeof H=="object"&&H&&H.Object===Object&&H;return te=e,te}var re,Pe;function De(){if(Pe)return re;Pe=1;var e=ot(),o=typeof self=="object"&&self&&self.Object===Object&&self,r=e||o||Function("return this")();return re=r,re}var ne,ke;function tt(){if(ke)return ne;ke=1;var e=De(),o=function(){return e.Date.now()};return ne=o,ne}var ae,Fe;function rt(){if(Fe)return ae;Fe=1;var e=/\s/;function o(r){for(var t=r.length;t--&&e.test(r.charAt(t)););return t}return ae=o,ae}var se,Ie;function nt(){if(Ie)return se;Ie=1;var e=rt(),o=/^\s+/;function r(t){return t&&t.slice(0,e(t)+1).replace(o,"")}return se=r,se}var ie,Te;function Ve(){if(Te)return ie;Te=1;var e=De(),o=e.Symbol;return ie=o,ie}var le,Be;function at(){if(Be)return le;Be=1;var e=Ve(),o=Object.prototype,r=o.hasOwnProperty,t=o.toString,a=e?e.toStringTag:void 0;function c(l){var i=r.call(l,a),d=l[a];try{l[a]=void 0;var s=!0}catch{}var u=t.call(l);return s&&(i?l[a]=d:delete l[a]),u}return le=c,le}var ce,Me;function st(){if(Me)return ce;Me=1;var e=Object.prototype,o=e.toString;function r(t){return o.call(t)}return ce=r,ce}var de,qe;function it(){if(qe)return de;qe=1;var e=Ve(),o=at(),r=st(),t="[object Null]",a="[object Undefined]",c=e?e.toStringTag:void 0;function l(i){return i==null?i===void 0?a:t:c&&c in Object(i)?o(i):r(i)}return de=l,de}var ue,Ee;function lt(){if(Ee)return ue;Ee=1;function e(o){return o!=null&&typeof o=="object"}return ue=e,ue}var pe,Le;function ct(){if(Le)return pe;Le=1;var e=it(),o=lt(),r="[object Symbol]";function t(a){return typeof a=="symbol"||o(a)&&e(a)==r}return pe=t,pe}var fe,Oe;function dt(){if(Oe)return fe;Oe=1;var e=nt(),o=Ge(),r=ct(),t=NaN,a=/^[-+]0x[0-9a-f]+$/i,c=/^0b[01]+$/i,l=/^0o[0-7]+$/i,i=parseInt;function d(s){if(typeof s=="number")return s;if(r(s))return t;if(o(s)){var u=typeof s.valueOf=="function"?s.valueOf():s;s=o(u)?u+"":u}if(typeof s!="string")return s===0?s:+s;s=e(s);var f=c.test(s);return f||l.test(s)?i(s.slice(2),f?2:8):a.test(s)?t:+s}return fe=d,fe}var me,Ae;function ut(){if(Ae)return me;Ae=1;var e=Ge(),o=tt(),r=dt(),t="Expected a function",a=Math.max,c=Math.min;function l(i,d,s){var u,f,h,y,b,S,v=0,j=!1,x=!1,w=!0;if(typeof i!="function")throw new TypeError(t);d=r(d)||0,e(s)&&(j=!!s.leading,x="maxWait"in s,h=x?a(r(s.maxWait)||0,d):h,w="trailing"in s?!!s.trailing:w);function I(g){var C=u,B=f;return u=f=void 0,v=g,y=i.apply(B,C),y}function R(g){return v=g,b=setTimeout(L,d),j?I(g):y}function P(g){var C=g-S,B=g-v,$=d-C;return x?c($,h-B):$}function q(g){var C=g-S,B=g-v;return S===void 0||C>=d||C<0||x&&B>=h}function L(){var g=o();if(q(g))return T(g);b=setTimeout(L,P(g))}function T(g){return b=void 0,w&&u?I(g):(u=f=void 0,y)}function M(){b!==void 0&&clearTimeout(b),v=0,u=S=f=b=void 0}function N(){return b===void 0?y:T(o())}function k(){var g=o(),C=q(g);if(u=arguments,f=this,S=g,C){if(b===void 0)return R(S);if(x)return clearTimeout(b),b=setTimeout(L,d),I(S)}return b===void 0&&(b=setTimeout(L,d)),y}return k.cancel=M,k.flush=N,k}return me=l,me}var pt=ut();const ft=eo(pt),mt=m.form`
  display: flex;
  flex-direction: column;
  gap: 50px;
`,he=m(lo)`
  & .MuiInputLabel-root {
    color: #7e7e7e;
  }

  & label.Mui-focused:not(.Mui-error) {
    color: #7e7e7e;
  }

  & label.Mui-focused.Mui-error {
    color: #d32f2f;
  }

  & .MuiOutlinedInput-root {
    &.Mui-focused:not(.Mui-error) fieldset {
      border-color: #d0cfcf;
    }

    &.Mui-focused.Mui-error fieldset {
      border-color: #d32f2f;
    }

    &.Mui-error fieldset {
      border-color: #d32f2f;
    }
  }

  & .MuiInputBase-input {
    font-size: 16px;
    color: #000;
    line-height: 26px;
  }
`,ht=({onSubmitData:e,resetForm:o})=>{const r=oo().shape({name:ee().required("Required").matches(/^[a-zA-Zа-яА-ЯёЁіІїЇєЄґҐ\s]+$/,"Only letters and spaces are allowed").min(2),email:ee().required("Required").matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Incorrect email address"),phone:ee().required("Required").matches(/^\+380\s?\(?\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/,"Phone number must start with +380 and contain only numbers")}),t=to({initialValues:{name:"",email:"",phone:""},validationSchema:r,onSubmit:()=>{},validateOnMount:!1,validateOnBlur:!0,validateOnChange:!0}),{values:a,isValid:c,resetForm:l}=t,i=p.useMemo(()=>ft(d=>{e(d)},300),[e]);return p.useEffect(()=>(i.cancel(),c?i(a):e({name:"",email:"",phone:""}),()=>i.cancel()),[a,c,i]),p.useEffect(()=>{l()},[o]),n.jsxs(mt,{onSubmit:t.handleSubmit,children:[n.jsx(he,{name:"name",autoComplete:"name",id:"outlined-name",label:"Your name",value:t.values.name,onChange:t.handleChange,onBlur:t.handleBlur,error:t.touched.name&&t.values.name!==""&&!!t.errors.name,helperText:t.touched.name&&t.values.name!==""?t.errors.name:""}),n.jsx(he,{name:"email",autoComplete:"email",id:"outlined-email",label:"Email",value:t.values.email,onChange:t.handleChange,onBlur:t.handleBlur,error:t.touched.email&&t.values.email!==""&&!!t.errors.email,helperText:t.touched.email&&t.values.email!==""?t.errors.email:""}),n.jsx(he,{name:"phone",autoComplete:"phone",id:"outlined-phone",label:"Phone",value:t.values.phone,onChange:t.handleChange,onBlur:t.handleBlur,error:t.touched.phone&&!!t.values.phone&&!!t.errors.phone,helperText:t.touched.phone&&t.values.phone!==""?t.errors.phone:" +380 (XX) XXX - XX - XX"})]})},gt=m(co)`
  color: #000 !important;
`,J=m(Ko)`
  color: #d0cfcf;

  &:hover,
  &:focus {
    color: #f5cc66;
  }

  &.Mui-checked {
    color: #f5cc66;
  }
`,bt=({onSubmitData:e,resetForm:o})=>{const[r,t]=p.useState("frontendDeveloper"),a=c=>{const{value:l}=c.target;t(l),e(l)};return p.useEffect(()=>{t("")},[o]),n.jsx(n.Fragment,{children:n.jsxs(uo,{children:[n.jsx(gt,{id:"demo-radio-buttons-group-label",children:"Select your position"}),n.jsxs(et,{"aria-labelledby":"demo-radio-buttons-group-label",name:"radio-buttons-group",value:r,onChange:a,children:[n.jsx(Z,{value:"frontendDeveloper",control:n.jsx(J,{}),label:"Frontend developer"}),n.jsx(Z,{value:"backendDeveloper",control:n.jsx(J,{}),label:"Backend developer"}),n.jsx(Z,{value:"designer",control:n.jsx(J,{}),label:"Designer"}),n.jsx(Z,{value:"qualityAssuranceEngineer",control:n.jsx(J,{}),label:"QA"})]})]})})},xt=m.div``,vt=m.label`
  display: flex;
  justify-content: flex-start;
  align-items: center;

  width: 100%;
  height: 54px;
  border: ${({isVisible:e})=>e?"2px solid #CB3D40":"1px solid rgba(63, 63, 63, 0.23)"};
  border-radius: 4px;
  color: #7e7e7e;
`,yt=m.button`
  all: unset;

  width: 83px;
  height: 100%;
  font-size: 16px;
  line-height: 26px;
  color: #000;
  text-align: center;

  cursor: pointer;

  border: ${({isVisible:e})=>e?"2px solid #CB3D40":"1px solid #000"};

  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;

  background-color: inherit;
  margin-left: -2px;
`,St=m.span`
  font-size: 16px;
  line-height: 26px;
  color: #000;
  margin-left: 16px;
`,jt=m.input``,Ct=m.span`
  display: block;
  height: 18px;
  color: red;
  font-size: 14px;

  visibility: ${({isVisible:e})=>e?"visible":"hidden"};
`,wt=5*1024*1024,Rt=["image/jpeg","image/jpg"],Pt=({onSubmitData:e,resetForm:o})=>{const[r,t]=p.useState("Upload your photo"),[a,c]=p.useState(""),[l,i]=p.useState(null);p.useEffect(()=>{l!==null&&e(l)},[l,e]);const d=()=>{const u=document.querySelector('input[type="file"]');u&&u.click()},s=u=>{const f=u.target.files?.[0];if(f){if(!Rt.includes(f.type)){c("Only JPEG and JPG formats are supported."),t(f.name),i(null);return}if(f.size>wt){c("File size exceeds the 5MB limit."),t(f.name),i(null);return}else c(""),t(f.name),i(f)}};return p.useEffect(()=>{t("Upload your photo"),c(""),i(null)},[o]),n.jsxs(xt,{children:[n.jsxs(vt,{isVisible:!!a,children:[n.jsx(yt,{type:"button",onClick:d,isVisible:!!a,children:"Upload"}),n.jsx(St,{children:r}),n.jsx(jt,{type:"file",accept:"image/jpeg, image/jpg",onChange:s,style:{display:"none"}})]}),n.jsx(Ct,{isVisible:!!a,"aria-live":"polite",children:a})]})},{breakpoints:kt}=K,Ft=m.div`
  display: flex;
  flex-direction: column;
  gap: 50px;

  width: 328px;

  @media screen and (min-width: ${kt.tablet}) {
    width: 380px;
  }
`,It=()=>{const[e,o]=p.useState({name:"",email:"",phone:""}),[r,t]=p.useState(""),[a,c]=p.useState(null),[l,i]=p.useState(0),[d,s]=p.useState(!0),u=Object.values(e).every(h=>h!=="");p.useEffect(()=>{s(!(u&&r&&a))},[e,r,a,u]);const f=()=>{if(u&&r&&a){const h={id:po(),...e,position:r,photo:a};s(!0),console.log("Form submitted:",h)}else console.log("Not all forms are filled correctly"),s(!0);i(h=>h+1),o(h=>({...h,name:"",email:"",phone:""})),t(""),c(null)};return n.jsxs(Ft,{children:[n.jsx(ht,{onSubmitData:o,resetForm:l}),n.jsx(bt,{onSubmitData:t,resetForm:l}),n.jsx(Pt,{onSubmitData:c,resetForm:l}),n.jsx(ro,{variant:"signUp",onClick:()=>{f()},type:"submit",disabled:d,children:"Sign Up"})]})},{shadows:Tt}=K,Bt=m.section`
  grid-area: profile-card;
  /* width: 400px; */
  
  border: 2px solid #f5cc66;
  border-radius: 8px;
  box-shadow: ${Tt.hoverShadow};
`,Mt=m.h2`
  border-bottom: 2px solid #f5cc66;
  background-color: #f4e041;
  margin: 0;
  padding: 8px;
`,qt=m.ul``,Et=m.li``,Lt=m.li``,Ot=m.li``,At=m.button``,Nt=({user:e})=>{const[o,r]=p.useState(!1),{name:t,email:a,phone:c,avatarUrl:l}=e||{};return n.jsxs(Bt,{children:[n.jsx(Mt,{children:"Profile Information"}),n.jsx(Ro,{alt:t||"User Avatar",src:l||void 0}),n.jsxs(qt,{children:[n.jsx(Et,{children:t}),n.jsx(Lt,{children:a}),n.jsx(Ot,{children:c??"Not provided"})]}),n.jsx(At,{onClick:()=>r(!o),children:"Edit Profile"}),o&&n.jsx(It,{})]})},$t=m.article`
  background-color: #fff;
  border: 1px solid #a2a2a2;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: row;
  align-items: center;

  width: clamp(320px, 60vw, 680px);
`,zt=m.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin-bottom: 15px;
`,Ut=m.h3`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 10px;
`,_t=m.span`
  font-size: 16px;
  color: #555;
`,Gt=({statusCard:e})=>{const{company:o,logo:r,status:t}=e;return n.jsxs($t,{children:[n.jsx(zt,{src:r,alt:"Company Logo"}),n.jsx(Ut,{children:o}),n.jsx(_t,{children:t})]})},{shadows:Dt}=K,Vt=m.section`
  grid-area: application-status;
  /* overflow: auto; */
  height: 440px;

  border: 2px solid #f5cc66;
  border-radius: 8px;
  box-shadow: ${Dt.hoverShadow};
`,Wt=m.div`
  border-bottom: 2px solid #f5cc66;
  background-color: #f4e041;
`,Xt=m.h2`
  /* border-bottom: 2px solid #f5cc66;
  background-color: #f4e041; */
  margin: 0;
  padding: 8px;
`,Ht=m.ul`
  overflow: scroll;
  height: 350px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 10px;
`,Zt=m.li``,Jt=({applicationStatus:e})=>n.jsxs(Vt,{children:[n.jsx(Wt,{children:n.jsx(Xt,{children:"Application Status List"})}),n.jsx(Ht,{children:e.map(o=>n.jsx(Zt,{children:n.jsx(Gt,{statusCard:o})},o.id))})]}),{breakpoints:Ne}=K,Kt=m.main`
  display: grid;
  gap: 1rem;
  padding: 1rem;
  margin: 0 auto;
  box-sizing: border-box;
  /* width: 1240px; */
  /* height: 90vh; */

  grid-template-areas:
    'title'
    'profile-card'
    'vacancy-list'
    'application-status';

  /* border: 1px solid #ccc;
  border-radius: 8px; */

  @media screen and (min-width: ${Ne.tablet}) {
    /* width: 768px; */
    grid-template-areas:
      'title title'
      'profile-card vacancy-list'
      'profile-card application-status';
  }

  @media screen and (min-width: ${Ne.desktop}) {
    width: 1240px;
  };
`,Qt=[{id:"1",vacancyId:"1",logo:"/src",company:"Tech Solutions Inc.",status:"Pending",color:"#b5c9e9"},{id:"2",vacancyId:"2",logo:"/src",company:"Creative Agency LLC",status:"Approved",color:"#a2da99"},{id:"3",vacancyId:"3",logo:"/src",company:"Innovate Corp.",status:"Rejected",color:"#ec6152"},{id:"4",vacancyId:"4",logo:"/src",company:"Cloud Services Ltd.",status:"Not Applied",color:"#f5f244"},{id:"5",vacancyId:"5",logo:"/src",company:"Project Manager",status:"Approved",color:"#a2da99"},{id:"6",vacancyId:"6",logo:"/src",company:"Quality First LLC",status:"Not Applied",color:"#f5f244"}],Yt={name:"John Doe",email:"john.doe@example.com",phone:"+1234567890",avatarUrl:"/path/to/avatar.jpg"},tr=()=>{const e=p.useContext(no);if(!e)throw new Error("HomePage must be used within VacanciesProvider");const{vacancies:o}=e;return n.jsxs(Kt,{children:[n.jsx(Nt,{user:Yt}),n.jsx(ao,{vacancies:o,variant:"candidate"}),n.jsx(Jt,{applicationStatus:Qt})]})};export{tr as default};

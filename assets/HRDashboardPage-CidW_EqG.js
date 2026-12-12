const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/CandidatesPage-WlAD29ap.js","assets/index-re6IX1iZ.js","assets/index-CXKiO37P.css","assets/VacanciesPage-CymVydCH.js","assets/CandidateProfilePage.styled-BYuXNTl_.js"])))=>i.map(i=>d[i]);
import{g as M,a as B,r as n,u as I,j as t,s as j,c as P,d as z,m as f,h as S,B as O,f as v,x as U,q as i,N as G,z as q,L as X,H as J,D as K,R as Q,C as u,E as Y,F as Z,_ as V}from"./index-re6IX1iZ.js";function tt(o){return M("MuiBottomNavigation",o)}B("MuiBottomNavigation",["root"]);const ot=o=>{const{classes:a}=o;return z({root:["root"]},tt,a)},et=j("div",{name:"MuiBottomNavigation",slot:"Root"})(f(({theme:o})=>({display:"flex",justifyContent:"center",height:56,backgroundColor:(o.vars||o).palette.background.paper}))),at=n.forwardRef(function(a,e){const s=I({props:a,name:"MuiBottomNavigation"}),{children:c,className:d,component:h="div",onChange:g,showLabels:p=!1,value:w,...R}=s,x={...s,component:h,showLabels:p},b=ot(x);return t.jsx(et,{as:h,className:P(b.root,d),ref:e,ownerState:x,...R,children:n.Children.map(c,(r,y)=>{if(!n.isValidElement(r))return null;const l=r.props.value===void 0?y:r.props.value;return n.cloneElement(r,{selected:l===w,showLabel:r.props.showLabel!==void 0?r.props.showLabel:p,value:l,onChange:g})})})});function st(o){return M("MuiBottomNavigationAction",o)}const $=B("MuiBottomNavigationAction",["root","iconOnly","selected","label"]),nt=o=>{const{classes:a,showLabel:e,selected:s}=o;return z({root:["root",!e&&!s&&"iconOnly",s&&"selected"],label:["label",!e&&!s&&"iconOnly",s&&"selected"]},st,a)},it=j(O,{name:"MuiBottomNavigationAction",slot:"Root",overridesResolver:(o,a)=>{const{ownerState:e}=o;return[a.root,!e.showLabel&&!e.selected&&a.iconOnly]}})(f(({theme:o})=>({transition:o.transitions.create(["color","padding-top"],{duration:o.transitions.duration.short}),padding:"0px 12px",minWidth:80,maxWidth:168,color:(o.vars||o).palette.text.secondary,flexDirection:"column",flex:"1",[`&.${$.selected}`]:{color:(o.vars||o).palette.primary.main},variants:[{props:({showLabel:a,selected:e})=>!a&&!e,style:{paddingTop:14}},{props:({showLabel:a,selected:e,label:s})=>!a&&!e&&!s,style:{paddingTop:0}}]}))),rt=j("span",{name:"MuiBottomNavigationAction",slot:"Label"})(f(({theme:o})=>({fontFamily:o.typography.fontFamily,fontSize:o.typography.pxToRem(12),opacity:1,transition:"font-size 0.2s, opacity 0.2s",transitionDelay:"0.1s",[`&.${$.selected}`]:{fontSize:o.typography.pxToRem(14)},variants:[{props:({showLabel:a,selected:e})=>!a&&!e,style:{opacity:0,transitionDelay:"0s"}}]}))),ct=n.forwardRef(function(a,e){const s=I({props:a,name:"MuiBottomNavigationAction"}),{className:c,icon:d,label:h,onChange:g,onClick:p,selected:w,showLabel:R,value:x,slots:b={},slotProps:r={},...y}=s,l=s,k=nt(l),T=m=>{g&&g(m,x),p&&p(m)},N={slots:b,slotProps:r},[F,D]=S("root",{elementType:it,externalForwardedProps:{...N,...y},shouldForwardComponentProp:!0,ownerState:l,ref:e,className:P(k.root,c),additionalProps:{focusRipple:!0},getSlotProps:m=>({...m,onClick:L=>{m.onClick?.(L),T(L)}})}),[H,W]=S("label",{elementType:rt,externalForwardedProps:N,ownerState:l,className:k.label});return t.jsxs(F,{...D,children:[d,t.jsx(H,{...W,children:h})]})}),C=[{id:"1",avatarUrl:"https://i.pravatar.cc/300?img=12",name:"Анна Ковальська",email:"anna.koval@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"2",avatarUrl:"https://i.pravatar.cc/300?img=15",name:"Виктор Авраменко",email:"viktor.avramenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"3",avatarUrl:"https://i.pravatar.cc/300?img=21",name:"Марина Ткаченко",email:"marina.tkachenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"4",avatarUrl:"https://i.pravatar.cc/300?img=33",name:"Олександр Бондар",email:"oleksandr.bondar@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"5",avatarUrl:"https://i.pravatar.cc/300?img=44",name:"Наталія Сидоренко",email:"natalia.sydorenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"6",avatarUrl:"https://i.pravatar.cc/300?img=52",name:"Дмитро Іваненко",email:"dmytro.ivanenko@recruito.com",company:"Recruito Agency",role:"Recruiter"}],lt=v(t.jsx("path",{d:"M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"})),dt=v(t.jsx("path",{d:"M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2m-6 0h-4V4h4z"})),pt=v([t.jsx("path",{d:"M18 13c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5m3 5.5h-2.5V21h-1v-2.5H15v-1h2.5V15h1v2.5H21zM7 5h13v2H7z"},"0"),t.jsx("circle",{cx:"3.5",cy:"18",r:"1.5"},"1"),t.jsx("path",{d:"M18 11H7v2h6.11c1.26-1.24 2.99-2 4.89-2M7 17v2h4.08c-.05-.33-.08-.66-.08-1s.03-.67.08-1z"},"2"),t.jsx("circle",{cx:"3.5",cy:"6",r:"1.5"},"3"),t.jsx("circle",{cx:"3.5",cy:"12",r:"1.5"},"4")]),mt=v(t.jsx("path",{d:"M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6"})),E=[{id:1,nameItem:"Candidates",linkItem:"/hr-dashboard/candidates",icon:t.jsx(lt,{})},{id:2,nameItem:"Vacancies",linkItem:"/hr-dashboard/vacancies",icon:t.jsx(dt,{})},{id:3,nameItem:"Applications",linkItem:"/hr-dashboard/applications",icon:t.jsx(pt,{})},{id:4,nameItem:"Settings",linkItem:"/hr-dashboard/settings",icon:t.jsx(mt,{})}],{breakpoints:{tablet:ut,desktop:ht},colors:{primary:gt,secondary:_,lightGray:xt},shadows:{hoverShadow:vt}}=U,bt=i.section`
  grid-area: sidebar;
  display: none;
  box-sizing: border-box;
  /* width: 160px; */
  height: 100%;
  background-color: var(--bg-color);
  padding: 10px;
  /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */
  border-right: 1px solid ${xt};

  @media (min-width: ${ut}) {
    display: block;
    width: 180px;
  }

  @media (min-width: ${ht}) {
    width: 240px;
  }
`,yt=i.div`
display: flex;
`,jt=i.div``,ft=i.img``,wt=i.span``,Rt=i.nav``,kt=i.ul``,Nt=i.li``,Lt=i(G)`
  display: inline-block;
  text-decoration: none;
  color: inherit;
  transition:
    font-weight 0.25s,
    color 0.25s,
    text-shadow 0.25s ease-in-out;

  &:hover {
    color: ${_};
  }
`,St=i.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100px;
  height: 34px;
  border-radius: 80px;
  border: none;
  background-color: ${gt};

  transition:
    var(--animation-button);

  &:hover,
  &:focus-visible {
    transform: scale(1.05);
    background-color: ${_};
    box-shadow: ${vt};
  }

  &:active {
    transform: scale(0.95);
  }
`,Ct=()=>{const o=E;return t.jsxs(bt,{children:[t.jsxs(yt,{children:[t.jsx(jt,{children:t.jsx(ft,{src:C[0].avatarUrl,alt:"user avatar"})}),t.jsx(wt,{children:C[0].name})]}),t.jsx(Rt,{"aria-label":"HR sections",children:t.jsx(kt,{children:o.map(({nameItem:a,linkItem:e})=>t.jsx(Nt,{children:t.jsx(Lt,{to:e,children:a})},e))})}),t.jsx(St,{type:"button",onClick:()=>{console.log("Logout button clicked")},children:"Logout"})]})},{colors:{lightGray:At,darkGray:A}}=U,Mt={position:"fixed",bottom:"20px",left:"50%",transform:"translateX(-50%)",width:"max-content",borderRadius:"50px",border:`1px solid ${At}`,backgroundColor:"rgba(224, 221, 221, 0.5)",zIndex:"1",backdropFilter:"blur(10px)","@media screen and (min-width: 768px)":{display:"none",margin:"0"},lineHeight:"1"},Bt={minWidth:0,width:"80px",maxWidth:"80px",padding:"8px 0",color:`${A}`,borderRadius:"50px",transition:"background-color 0.3s, color 0.3s","&:hover, &:active, &:focus, &:visited":{color:`${A}`},"&.Mui-selected, &.Mui-selected:hover, &.Mui-selected:active, &.Mui-selected:focus":{color:"var(--pr-mob-color-hover)"},"& .MuiBottomNavigationAction-label":{transition:"none"},"&.Mui-selected .MuiBottomNavigationAction-label":{fontSize:"0.75rem"},"&.Mui-selected":{backgroundColor:"rgba(33, 150, 243, 0.15)"}},It=()=>{const{pathname:o}=q(),a=E;return t.jsx(t.Fragment,{children:t.jsx(at,{sx:Mt,value:o,showLabels:!0,children:a.map(({id:e,nameItem:s,linkItem:c,icon:d})=>t.jsx(ct,{sx:Bt,label:s,value:c,icon:d,component:X,to:c},e))})})},Pt=()=>t.jsx(t.Fragment,{children:t.jsx("h1",{children:"Candidates Page"})}),zt=()=>t.jsx(t.Fragment,{children:t.jsx("h1",{children:"Settings Page"})}),Ut=n.lazy(()=>V(()=>import("./CandidatesPage-WlAD29ap.js"),__vite__mapDeps([0,1,2]))),Vt=n.lazy(()=>V(()=>import("./VacanciesPage-CymVydCH.js"),__vite__mapDeps([3,1,2,4]))),Et=()=>{const[o,a]=n.useState(window.innerWidth<=767);return n.useEffect(()=>{let e;const s=()=>{clearTimeout(e),e=setTimeout(()=>{a(window.innerWidth<=767)},300)};return window.addEventListener("resize",s),()=>{clearTimeout(e),window.removeEventListener("resize",s)}},[]),t.jsxs(J,{children:[t.jsx(Ct,{}),o&&t.jsx(It,{}),t.jsx(K,{children:t.jsx(n.Suspense,{fallback:t.jsx(Z,{children:"Loading..."}),children:t.jsxs(Q,{children:[t.jsx(u,{path:"candidates",element:t.jsx(Ut,{})}),t.jsx(u,{path:"vacancies",element:t.jsx(Vt,{})}),t.jsx(u,{path:"applications",element:t.jsx(Pt,{})}),t.jsx(u,{path:"settings",element:t.jsx(zt,{})}),t.jsx(u,{path:"*",element:t.jsx(Y,{})})]})})})]})};export{Et as default};

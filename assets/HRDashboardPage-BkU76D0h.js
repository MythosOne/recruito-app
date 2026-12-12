const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/CandidatesPage-Db5xKBZk.js","assets/index-Bq0odTgl.js","assets/index-DfwMIcZM.css","assets/VacanciesPage-Df_jseuI.js","assets/CandidateProfilePage.styled-BXkUqc5K.js"])))=>i.map(i=>d[i]);
import{g as A,a as M,r as n,u as B,j as t,s as j,c as I,d as P,m as f,h as C,B as W,f as x,x as z,q as i,N as O,L as G,H as q,D as X,R as J,z as g,E as K,C as Q,_ as U}from"./index-Bq0odTgl.js";function Y(o){return A("MuiBottomNavigation",o)}M("MuiBottomNavigation",["root"]);const Z=o=>{const{classes:a}=o;return P({root:["root"]},Y,a)},tt=j("div",{name:"MuiBottomNavigation",slot:"Root"})(f(({theme:o})=>({display:"flex",justifyContent:"center",height:56,backgroundColor:(o.vars||o).palette.background.paper}))),ot=n.forwardRef(function(a,e){const s=B({props:a,name:"MuiBottomNavigation"}),{children:c,className:l,component:d="div",onChange:p,showLabels:h=!1,value:w,...R}=s,v={...s,component:d,showLabels:h},b=Z(v);return t.jsx(tt,{as:d,className:I(b.root,l),ref:e,ownerState:v,...R,children:n.Children.map(c,(r,y)=>{if(!n.isValidElement(r))return null;const m=r.props.value===void 0?y:r.props.value;return n.cloneElement(r,{selected:m===w,showLabel:r.props.showLabel!==void 0?r.props.showLabel:h,value:m,onChange:p})})})});function et(o){return A("MuiBottomNavigationAction",o)}const V=M("MuiBottomNavigationAction",["root","iconOnly","selected","label"]),at=o=>{const{classes:a,showLabel:e,selected:s}=o;return P({root:["root",!e&&!s&&"iconOnly",s&&"selected"],label:["label",!e&&!s&&"iconOnly",s&&"selected"]},et,a)},st=j(W,{name:"MuiBottomNavigationAction",slot:"Root",overridesResolver:(o,a)=>{const{ownerState:e}=o;return[a.root,!e.showLabel&&!e.selected&&a.iconOnly]}})(f(({theme:o})=>({transition:o.transitions.create(["color","padding-top"],{duration:o.transitions.duration.short}),padding:"0px 12px",minWidth:80,maxWidth:168,color:(o.vars||o).palette.text.secondary,flexDirection:"column",flex:"1",[`&.${V.selected}`]:{color:(o.vars||o).palette.primary.main},variants:[{props:({showLabel:a,selected:e})=>!a&&!e,style:{paddingTop:14}},{props:({showLabel:a,selected:e,label:s})=>!a&&!e&&!s,style:{paddingTop:0}}]}))),nt=j("span",{name:"MuiBottomNavigationAction",slot:"Label"})(f(({theme:o})=>({fontFamily:o.typography.fontFamily,fontSize:o.typography.pxToRem(12),opacity:1,transition:"font-size 0.2s, opacity 0.2s",transitionDelay:"0.1s",[`&.${V.selected}`]:{fontSize:o.typography.pxToRem(14)},variants:[{props:({showLabel:a,selected:e})=>!a&&!e,style:{opacity:0,transitionDelay:"0s"}}]}))),it=n.forwardRef(function(a,e){const s=B({props:a,name:"MuiBottomNavigationAction"}),{className:c,icon:l,label:d,onChange:p,onClick:h,selected:w,showLabel:R,value:v,slots:b={},slotProps:r={},...y}=s,m=s,N=at(m),$=u=>{p&&p(u,v),h&&h(u)},k={slots:b,slotProps:r},[T,D]=C("root",{elementType:st,externalForwardedProps:{...k,...y},shouldForwardComponentProp:!0,ownerState:m,ref:e,className:I(N.root,c),additionalProps:{focusRipple:!0},getSlotProps:u=>({...u,onClick:L=>{u.onClick?.(L),$(L)}})}),[F,H]=C("label",{elementType:nt,externalForwardedProps:k,ownerState:m,className:N.label});return t.jsxs(T,{...D,children:[l,t.jsx(F,{...H,children:d})]})}),S=[{id:"1",avatarUrl:"https://i.pravatar.cc/300?img=12",name:"Анна Ковальська",email:"anna.koval@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"2",avatarUrl:"https://i.pravatar.cc/300?img=15",name:"Виктор Авраменко",email:"viktor.avramenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"3",avatarUrl:"https://i.pravatar.cc/300?img=21",name:"Марина Ткаченко",email:"marina.tkachenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"4",avatarUrl:"https://i.pravatar.cc/300?img=33",name:"Олександр Бондар",email:"oleksandr.bondar@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"5",avatarUrl:"https://i.pravatar.cc/300?img=44",name:"Наталія Сидоренко",email:"natalia.sydorenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"6",avatarUrl:"https://i.pravatar.cc/300?img=52",name:"Дмитро Іваненко",email:"dmytro.ivanenko@recruito.com",company:"Recruito Agency",role:"Recruiter"}],rt=x(t.jsx("path",{d:"M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"})),ct=x(t.jsx("path",{d:"M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2m-6 0h-4V4h4z"})),lt=x([t.jsx("path",{d:"M18 13c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5m3 5.5h-2.5V21h-1v-2.5H15v-1h2.5V15h1v2.5H21zM7 5h13v2H7z"},"0"),t.jsx("circle",{cx:"3.5",cy:"18",r:"1.5"},"1"),t.jsx("path",{d:"M18 11H7v2h6.11c1.26-1.24 2.99-2 4.89-2M7 17v2h4.08c-.05-.33-.08-.66-.08-1s.03-.67.08-1z"},"2"),t.jsx("circle",{cx:"3.5",cy:"6",r:"1.5"},"3"),t.jsx("circle",{cx:"3.5",cy:"12",r:"1.5"},"4")]),dt=x(t.jsx("path",{d:"M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6"})),_=[{id:1,nameItem:"Candidates",linkItem:"/hr-dashboard/candidates",icon:t.jsx(rt,{})},{id:2,nameItem:"Vacancies",linkItem:"/hr-dashboard/vacancies",icon:t.jsx(ct,{})},{id:3,nameItem:"Applications",linkItem:"/hr-dashboard/applications",icon:t.jsx(lt,{})},{id:4,nameItem:"Settings",linkItem:"/hr-dashboard/settings",icon:t.jsx(dt,{})}],{breakpoints:{tablet:pt,desktop:mt},colors:{primary:ht,secondary:E,lightGray:ut},shadows:{hoverShadow:gt}}=z,vt=i.section`
  grid-area: sidebar;
  display: none;
  box-sizing: border-box;
  /* width: 160px; */
  height: 100%;
  background-color: var(--bg-color);
  padding: 10px;
  /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */
  border-right: 1px solid ${ut};

  @media (min-width: ${pt}) {
    display: block;
    width: 180px;
  }

  @media (min-width: ${mt}) {
    width: 240px;
  }
`,xt=i.div`
display: flex;
`,bt=i.div``,yt=i.img``,jt=i.span``,ft=i.nav``,wt=i.ul``,Rt=i.li``,Nt=i(O)`
  display: inline-block;
  text-decoration: none;
  color: inherit;
  transition:
    font-weight 0.25s,
    color 0.25s,
    text-shadow 0.25s ease-in-out;

  &:hover {
    color: ${E};
  }
`,kt=i.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100px;
  height: 34px;
  border-radius: 80px;
  border: none;
  background-color: ${ht};

  transition:
    var(--animation-button);

  &:hover,
  &:focus-visible {
    transform: scale(1.05);
    background-color: ${E};
    box-shadow: ${gt};
  }

  &:active {
    transform: scale(0.95);
  }
`,Lt=()=>{const o=_;return t.jsxs(vt,{children:[t.jsxs(xt,{children:[t.jsx(bt,{children:t.jsx(yt,{src:S[0].avatarUrl,alt:"user avatar"})}),t.jsx(jt,{children:S[0].name})]}),t.jsx(ft,{"aria-label":"HR sections",children:t.jsx(wt,{children:o.map(({nameItem:a,linkItem:e})=>t.jsx(Rt,{children:t.jsx(Nt,{to:e,children:a})},e))})}),t.jsx(kt,{type:"button",onClick:()=>{console.log("Logout button clicked")},children:"Logout"})]})},{colors:{lightGray:Ct}}=z,St={position:"fixed",bottom:"20px",left:"50%",transform:"translateX(-50%)",width:"max-content",borderRadius:"50px",border:`1px solid ${Ct}`,backgroundColor:"rgba(224, 221, 221, 0.5)",zIndex:"1",backdropFilter:"blur(10px)","@media screen and (min-width: 767px)":{display:"none",margin:"0"},lineHeight:"1"},At={minWidth:0,width:"80px",maxWidth:"80px",padding:"8px 0",color:"var(--pr-color-hover)",borderRadius:"50px",transition:"background-color 0.3s, color 0.3s","&:hover, &:active, &:focus, &:visited":{color:"var(--pr-color-hover)"},"&.Mui-selected, &.Mui-selected:hover, &.Mui-selected:active, &.Mui-selected:focus":{color:"#2196f3"},"& .MuiBottomNavigationAction-label":{transition:"none"},"&.Mui-selected .MuiBottomNavigationAction-label":{fontSize:"0.75rem"},"&.Mui-selected":{backgroundColor:"rgba(33, 150, 243, 0.15)"}},Mt=()=>{const[o,a]=n.useState(0),e=_,s=(c,l)=>{a(l)};return t.jsx(t.Fragment,{children:t.jsx(ot,{sx:St,value:o,onChange:s,showLabels:!0,children:e.map(({id:c,nameItem:l,linkItem:d,icon:p})=>t.jsx(it,{sx:At,label:l,value:d,icon:p,component:G,to:d},c))})})},Bt=()=>t.jsx(t.Fragment,{children:t.jsx("h1",{children:"Candidates Page"})}),It=()=>t.jsx(t.Fragment,{children:t.jsx("h1",{children:"Settings Page"})}),Pt=n.lazy(()=>U(()=>import("./CandidatesPage-Db5xKBZk.js"),__vite__mapDeps([0,1,2]))),zt=n.lazy(()=>U(()=>import("./VacanciesPage-Df_jseuI.js"),__vite__mapDeps([3,1,2,4]))),Vt=()=>{const[o,a]=n.useState(window.innerWidth<=767);return n.useEffect(()=>{let e;const s=()=>{clearTimeout(e),e=setTimeout(()=>{a(window.innerWidth<=767)},300)};return window.addEventListener("resize",s),()=>{clearTimeout(e),window.removeEventListener("resize",s)}},[]),t.jsxs(q,{children:[t.jsx(Lt,{}),o&&t.jsx(Mt,{}),t.jsx(X,{children:t.jsx(n.Suspense,{fallback:t.jsx(Q,{children:"Loading..."}),children:t.jsxs(J,{children:[t.jsx(g,{path:"candidates",element:t.jsx(Pt,{})}),t.jsx(g,{path:"vacancies",element:t.jsx(zt,{})}),t.jsx(g,{path:"applications",element:t.jsx(Bt,{})}),t.jsx(g,{path:"settings",element:t.jsx(It,{})}),t.jsx(g,{path:"*",element:t.jsx(K,{})})]})})})]})};export{Vt as default};

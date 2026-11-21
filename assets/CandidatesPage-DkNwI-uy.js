import{r as s,q as n,x as N,j as e,C as W,F as J,G as Q,P as q}from"./index-CaEZzneC.js";const V={search:"",position:"",status:""},_=[{id:"1",avatarUrl:"https://i.pravatar.cc/300?img=1",candidateInfo:{firstName:"John",lastName:"Doe",position:"Frontend Developer"},status:"Pending",expandedInfo:{email:"john.doe@example.com",phone:"+380671111111",experience:4,skills:["React","TypeScript","Redux"],location:"Kyiv",summary:"4 years of commercial frontend development experience."}},{id:"2",avatarUrl:"https://i.pravatar.cc/300?img=2",candidateInfo:{firstName:"Emily",lastName:"Smith",position:"UI/UX Designer"},status:"Approved",expandedInfo:{email:"emily.smith@example.com",phone:"+380672222222",experience:6,skills:["Figma","Adobe XD","Photoshop"],location:"Lviv",summary:"Experienced designer focused on mobile applications."}},{id:"3",avatarUrl:"https://i.pravatar.cc/300?img=3",candidateInfo:{firstName:"Michael",lastName:"Brown",position:"Backend Developer"},status:"Pending",expandedInfo:{email:"michael.brown@example.com",phone:"+380673333333",experience:5,skills:["Node.js","Express","MongoDB"],location:"Odesa",summary:"Backend engineer with REST API development experience."}},{id:"4",avatarUrl:"https://i.pravatar.cc/300?img=4",candidateInfo:{firstName:"Sophia",lastName:"Wilson",position:"QA Engineer"},status:"Rejected",expandedInfo:{email:"sophia.wilson@example.com",phone:"+380674444444",experience:3,skills:["Cypress","Playwright","Jest"],location:"Dnipro",summary:"Automation QA engineer with frontend testing experience."}},{id:"5",avatarUrl:"https://i.pravatar.cc/300?img=5",candidateInfo:{firstName:"Daniel",lastName:"Taylor",position:"DevOps Engineer"},status:"Approved",expandedInfo:{email:"daniel.taylor@example.com",phone:"+380675555555",experience:7,skills:["Docker","Kubernetes","AWS"],location:"Kharkiv",summary:"Infrastructure and CI/CD specialist."}},{id:"6",avatarUrl:"https://i.pravatar.cc/300?img=6",candidateInfo:{firstName:"Olivia",lastName:"Martin",position:"React Native Developer"},status:"Pending",expandedInfo:{email:"olivia.martin@example.com",phone:"+380676666666",experience:4,skills:["React Native","Expo","TypeScript"],location:"Kyiv",summary:"Develops cross-platform mobile applications."}},{id:"7",avatarUrl:"https://i.pravatar.cc/300?img=7",candidateInfo:{firstName:"James",lastName:"Anderson",position:"Full Stack Developer"},status:"Approved",expandedInfo:{email:"james.anderson@example.com",phone:"+380677777777",experience:8,skills:["React","Node.js","PostgreSQL"],location:"Zaporizhzhia",summary:"Full stack developer experienced in scalable web applications."}},{id:"8",avatarUrl:"https://i.pravatar.cc/300?img=8",candidateInfo:{firstName:"Emma",lastName:"Thomas",position:"Project Manager"},status:"Pending",expandedInfo:{email:"emma.thomas@example.com",phone:"+380678888888",experience:9,skills:["Scrum","Kanban","Jira"],location:"Vinnytsia",summary:"Led software teams delivering enterprise products."}},{id:"9",avatarUrl:"https://i.pravatar.cc/300?img=9",candidateInfo:{firstName:"William",lastName:"Harris",position:"Business Analyst"},status:"Rejected",expandedInfo:{email:"william.harris@example.com",phone:"+380679999999",experience:5,skills:["SQL","BPMN","Confluence"],location:"Cherkasy",summary:"Business analyst with experience gathering product requirements."}},{id:"10",avatarUrl:"https://i.pravatar.cc/300?img=10",candidateInfo:{firstName:"Isabella",lastName:"Moore",position:"Data Analyst"},status:"Pending",expandedInfo:{email:"isabella.moore@example.com",phone:"+380670000000",experience:2,skills:["SQL","Power BI","Excel"],location:"Poltava",summary:"Junior data analyst passionate about data visualization."}}];function G(t,r,a,i){var l=this,c=s.useRef(null),d=s.useRef(0),x=s.useRef(0),o=s.useRef(null),m=s.useRef([]),f=s.useRef(),v=s.useRef(),j=s.useRef(t),p=s.useRef(!0),b=s.useRef(),y=s.useRef();j.current=t;var g=typeof window<"u",I=!r&&r!==0&&g;if(typeof t!="function")throw new TypeError("Expected a function");r=+r||0;var A=!!(a=a||{}).leading,$=!("trailing"in a)||!!a.trailing,S=!!a.flushOnExit&&$,k="maxWait"in a,T="debounceOnServer"in a&&!!a.debounceOnServer,F=k?Math.max(+a.maxWait||0,r):null,B=s.useMemo(function(){var w=function(u){var h=m.current,C=f.current;return m.current=f.current=null,d.current=u,x.current=x.current||u,v.current=j.current.apply(C,h)},P=function(u,h){I&&cancelAnimationFrame(o.current),o.current=I?requestAnimationFrame(u):setTimeout(u,h)},U=function(u){if(!p.current)return!1;var h=u-c.current;return!c.current||h>=r||h<0||k&&u-d.current>=F},O=function(u){return o.current=null,$&&m.current?w(u):(m.current=f.current=null,v.current)},D=function u(){var h=Date.now();if(A&&x.current===d.current&&K(),U(h))return O(h);if(p.current){var C=r-(h-c.current),E=k?Math.min(C,F-(h-d.current)):C;P(u,E)}},K=function(){i&&i({})},R=function(){if(g||T){var u,h=Date.now(),C=U(h);if(m.current=[].slice.call(arguments),f.current=l,c.current=h,S&&!b.current&&(b.current=function(){var E;((E=globalThis.document)==null?void 0:E.visibilityState)==="hidden"&&y.current.flush()},(u=globalThis.document)==null||u.addEventListener==null||u.addEventListener("visibilitychange",b.current)),C){if(!o.current&&p.current)return d.current=c.current,P(D,r),A?w(c.current):v.current;if(k)return P(D,r),w(c.current)}return o.current||P(D,r),v.current}};return R.cancel=function(){var u=o.current;u&&(I?cancelAnimationFrame(o.current):clearTimeout(o.current)),d.current=0,m.current=c.current=f.current=o.current=null,u&&i&&i({})},R.isPending=function(){return!!o.current},R.flush=function(){return o.current?O(Date.now()):v.current},R},[A,k,r,F,$,S,I,g,T,i]);return y.current=B,s.useEffect(function(){return p.current=!0,function(){var w;S&&y.current.flush(),b.current&&((w=globalThis.document)==null||w.removeEventListener==null||w.removeEventListener("visibilitychange",b.current),b.current=null),p.current=!1}},[S]),B}function X(t,r){return t===r}function Y(t,r,a){var i=X,l=s.useRef(t),c=s.useState({})[1],d=G(s.useCallback(function(o){l.current=o,c({})},[c]),r,a,c),x=s.useRef(t);return i(x.current,t)||(d(t),x.current=t),[l.current,d]}const{shadows:Z}=N,ee=n.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  /* height: 100px; */
  background-color: #f5f5f5;
  /* border: 1px solid #ccc; */
  /* border-radius: 8px; */
  /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */
`,ne=n.h2`
  margin: 0 auto;
  font-size: 1.5rem;
  color: #333;
`,te=n.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`,re=n.label`
  display: flex;
  flex-direction: column;
  font-size: 14px;
`,oe=n.input`
  box-sizing: border-box;
  width: 280px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  font-size: 14px;
  padding: 4px;

  transition: var(--animation-border-color);

  &:hover,
  &:focus {
    outline: none;
    border: 2px solid var(--pr-color-hover);
  }
`,ae=n.label`
  display: flex;
  flex-direction: column;
  font-size: 14px;
`,ie=n.select`
  box-sizing: border-box;
  width: 280px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  font-size: 14px;
  color: var(--text-secondary);

  transition: var(--animation-border-color);

  &:hover,
  &:focus {
    outline: none;
    border: 2px solid var(--pr-color-hover);
  }
`,se=n.label`
  display: flex;
  flex-direction: column;
  font-size: 14px;
`,ce=n.select`
  box-sizing: border-box;
  width: 280px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  font-size: 14px;
  color: var(--text-secondary);

  transition: var(--animation-border-color);

  &:hover,
  &:focus {
    outline: none;
    border: 2px solid var(--pr-color-hover);
  }
`,le=n.button`
  width: 100px;
  height: 34px;
  border-radius: 80px;
  border: none;
  background-color: #f4e041;
  margin: 10px auto;

  cursor: pointer;

  transition:
    var(--animation-button);

  &:hover,
  &:focus-visible {
    transform: scale(1.05);
    background-color: #f5cc66;
    box-shadow: ${Z.hoverShadow};
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    background-color: #d3d3d3;
    cursor: not-allowed;
    box-shadow: none;
  }

  &:disabled:hover,
  &:disabled:focus-visible {
    transform: none;
  }
`,de=({filters:t,onFiltersChange:r,availablePositions:a})=>{const[i,l]=s.useState(t.search),[c]=Y(i,300);s.useEffect(()=>{r({...t,search:c})},[c]);const d=(o,m)=>{r({...t,[m]:o.target.value})},x=()=>{l(""),r(V)};return e.jsxs(ee,{children:[e.jsx(ne,{children:"HR Filters"}),e.jsxs(te,{children:[e.jsxs(re,{children:["Search candidates",e.jsx(oe,{name:"search",value:i,placeholder:"Search candidate...",type:"search",onChange:o=>l(o.target.value)})]}),e.jsxs(ae,{children:["Position",e.jsxs(ie,{name:"position",value:t.position,onChange:o=>{d(o,"position")},children:[e.jsx("option",{value:"",children:"All positions"}),a.map(o=>e.jsx("option",{value:o,children:o},o))]})]}),e.jsxs(se,{children:["Status",e.jsxs(ce,{name:"status",value:t.status,onChange:o=>d(o,"status"),children:[e.jsx("option",{value:"",children:"All statuses"}),e.jsx("option",{value:"Pending",children:"Pending"}),e.jsx("option",{value:"Approved",children:"Approved"}),e.jsx("option",{value:"Rejected",children:"Rejected"})]})]}),e.jsx(le,{type:"button",onClick:x,children:"Reset filters"})]})]})},{shadows:H}=N,ue=n.div`
  position: fixed;
  inset: 0;
  z-index: 1001;
  overflow-y: scroll;
  background-color: rgba(0, 0, 0, 0.5);

  opacity: ${({visible:t})=>t?1:0};
  transition: opacity 300ms ease-out;
`,pe=n.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: clamp(300px, 90vw, 500px);
  display: flex;
  flex-direction: column;
  padding: 10px;
  background-color: #fff;
  border: 2px solid #f5cc66;
  border-radius: 16px;

  box-shadow: ${H.hoverShadow};
`,xe=n.h2`
  margin-bottom: 16px;
`,me=n.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  height: 100%;
`,he=n.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,fe=n.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,be=n.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,ve=n.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,ge=n.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,ye=n.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,we=n.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,je=n.button`
  width: 100px;
  height: 34px;
  border-radius: 80px;
  border: none;
  background-color: #f4e041;
  margin: 10px auto 0;

  cursor: pointer;

  transition:
    var(--animation-button);

  &:hover,
  &:focus-visible {
    transform: scale(1.05);
    background-color: #f5cc66;
    box-shadow: ${H.hoverShadow};
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    background-color: #d3d3d3;
    cursor: not-allowed;
    box-shadow: none;
  }

  &:disabled:hover,
  &:disabled:focus-visible {
    transform: none;
  }
`,Ce=({candidate:t,isOpen:r,setIsOpen:a})=>{const[i,l]=s.useState(!1),[c,d]=s.useState(!1);W(r,()=>a(!1)),s.useLayoutEffect(()=>{r?(d(!0),requestAnimationFrame(()=>{l(!0)})):l(!1)},[r]);const x=()=>{i||d(!1)};if(!c)return null;const{candidateInfo:{firstName:o,lastName:m,position:f},expandedInfo:{email:v,phone:j,experience:p,skills:b,location:y,summary:g}}=t;return J.createPortal(e.jsx(ue,{visible:i,onTransitionEnd:x,children:e.jsxs(pe,{role:"dialog","aria-modal":"true","aria-labelledby":"candidate-detail-modal",children:[e.jsxs(xe,{children:["View details about ",o," ",m]}),e.jsxs(me,{children:[e.jsxs(he,{children:["Position: ",f]}),e.jsxs(fe,{children:["Email: ",v]}),e.jsxs(be,{children:["Phone: ",j]}),e.jsxs(ve,{children:["Experience: ",p," years"]}),e.jsxs(ge,{children:["Skills: ",b.join(", ")]}),e.jsxs(ye,{children:["Location: ",y]}),e.jsxs(we,{children:["Summary: ",g]})]}),e.jsx(je,{onClick:()=>a(!1),children:"Close"})]})}),document.body)},{colors:L,shadows:{hoverShadow:z},breakpoints:{tablet:ke,desktop:Ie}}=N,Se=n.li`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 8px;
  /* margin: 16px; */
  width: clamp(320px, 90vw, 600px);
  height: 200px;

  /* @media (min-width: ${ke}) {
    min-width: 520px;
  }

  @media (min-width: ${Ie}) {
    min-width: 600px;
  } */

  transition: box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover,
  &:focus-visible {
    border: 1px solid #f5cc66;
    box-shadow: ${z};
  }
`,Pe=n.div`
  display: flex;
  align-items: center;
  gap: 12px;
  /* width: 100%; */

  & > :last-child {
    margin-left: auto;
  }
`,Re=n.div`
  width: 100px;
  height: 100px;
  border-radius: 8px;
  overflow: hidden;
`,Ee=n.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,Ne=n.div`
  display: flex;
  flex-direction: column;
  justify-content: start;
  line-height: 1.4;
  height: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
`,Ae=n.h3`
  margin: 0;
`,$e=n.p`
  margin: 0;
`,Fe=n.p`
  margin: 0;
`,De=n.p`
  margin: 0;
`,Le=n.span`
  width: 30vw;
  text-align: right;
  font-weight: bold;
  color: ${({children:t})=>{switch(t){case"Approved":return L.success;case"Rejected":return L.error;case"Pending":return L.pending;default:return"black"}}};
`,Me=n.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  
`,ze=n.button`
  background: none;
  border: none;
  color: #007bff;
  text-decoration: underline;
  cursor: pointer;
  display: flex;
  align-items: center;
  margin-top: 8px;
`,Te=n.span`
  display: inline-block;
  margin-right: 0.5rem;
  cursor: pointer;
`,Be=n.button`
  background-color: #4caf50;
  color: white;
  border: none;
  padding: 8px 16px;
  /* margin-right: 8px; */
  cursor: pointer;

  transition:
    transform 250ms,
    background-color 250ms,
    box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover,
  &:focus-visible {
    transform: scale(1.05);
    background-color: #45a049;
    box-shadow: ${z};
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    background-color: #d3d3d3;
    cursor: not-allowed;
    box-shadow: none;
  }

  &:disabled:hover,
  &:disabled:focus-visible {
    transform: none;
  }
`,Ue=n.button`
  background-color: #f44336;
  color: white;
  border: none;
  padding: 8px 16px;
  cursor: pointer;

  transition:
    transform 250ms,
    background-color 250ms,
    box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover,
  &:focus-visible {
    transform: scale(1.05);
    background-color: #da190b;
    box-shadow: ${z};
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    background-color: #d3d3d3;
    cursor: not-allowed;
    box-shadow: none;
  }

  &:disabled:hover,
  &:disabled:focus-visible {
    transform: none;
  }
`,Oe=({candidate:t,onStatusChange:r})=>{const{avatarUrl:a,candidateInfo:{firstName:i,lastName:l,position:c},expandedInfo:{experience:d,location:x},status:o}=t,[m,f]=s.useState(!1);return e.jsxs(Se,{children:[e.jsxs(Pe,{children:[e.jsx(Re,{children:e.jsx(Ee,{alt:`${i} ${l}`,src:a})}),e.jsxs(Ne,{children:[e.jsxs(Ae,{children:[i," ",l]}),e.jsx($e,{children:c}),e.jsxs(Fe,{children:[d," years of experience"]}),e.jsxs(De,{children:["Located in ",x]})]}),e.jsx(Le,{children:o})]}),e.jsxs(Me,{children:[e.jsxs(ze,{type:"button","aria-label":`View details of ${i} ${l}`,onClick:()=>f(!0),children:[e.jsx(Te,{"aria-hidden":"true",children:"⌄"}),"View details"]}),e.jsx(Ce,{candidate:t,isOpen:m,setIsOpen:f}),e.jsx(Be,{type:"button","aria-label":`Approve ${i} ${l}`,onClick:()=>r(t.id,"Approved"),children:"Approve"}),e.jsx(Ue,{type:"button","aria-label":`Reject ${i} ${l}`,onClick:()=>r(t.id,"Rejected"),children:"Reject"})]})]})},Ve=Q`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,He=n.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  /* height: 68vh; */
  /* padding: 20px; */
  background-color: #f5f5f5;
  /* border: 1px solid #ccc; */
  /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */
`,Ke=n.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  list-style: none;
  padding: 0;
  margin: 0;

  animation: ${Ve} 500ms ease forwards;
`,We=n.h2`
  font-size: 24px;
  margin-bottom: 20px;
`,Je=({candidates:t,currentPage:r,onStatusChange:a})=>e.jsxs(He,{children:[e.jsx(We,{children:"Candidates List"}),e.jsx(Ke,{children:t.map(i=>e.jsx(Oe,{candidate:i,onStatusChange:a},i.id))},r)]}),{colors:{primary:Qe,secondary:qe}}=N,_e=n.div`
  display: flex;
  justify-content: center;
  margin-top: 10px;
  
  .Mui-selected {
    background-color: ${Qe} !important;
  }

  .MuiPaginationItem-root:hover {
    background-color: ${qe};
  }
`,Ge=({currentPage:t,totalPages:r,onPageChange:a})=>{const i=(l,c)=>{a(c)};return e.jsx(_e,{"aria-label":"Candidates pagination",children:e.jsx(q,{count:r,page:t,onChange:i,shape:"rounded",color:"primary"})})},Xe=n.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    /* padding: 6px; */
    gap: 10px;
    margin: 6px;
    background-color: #f5f5f5;
    /* border: 1px solid #ccc; */
    /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */
`,M=4,Ze=()=>{const[t,r]=s.useState(1),[a,i]=s.useState(V),[l,c]=s.useState(_),d=[...new Set(l.map(p=>p.candidateInfo.position))],x=l.filter(p=>(p.candidateInfo.position===a.position||!a.position)&&(p.status===a.status||!a.status)&&(`${p.candidateInfo.firstName} ${p.candidateInfo.lastName}`.toLowerCase().trim().includes(a.search.toLowerCase().trim())||!a.search)),o=Math.ceil(x.length/M),m=(t-1)*M,f=x.slice(m,m+M),v=p=>{i(p),r(1)},j=(p,b)=>{c(y=>y.map(g=>g.id===p?{...g,status:b}:g))};return e.jsxs(Xe,{children:[e.jsx(de,{filters:a,onFiltersChange:v,availablePositions:d}),e.jsx(Je,{candidates:f,currentPage:t,onStatusChange:j}),e.jsx(Ge,{currentPage:t,totalPages:o,onPageChange:r})]})};export{Ze as default};

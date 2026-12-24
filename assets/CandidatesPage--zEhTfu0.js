import{r as i,q as t,x as k,j as e,G as q,I as _,J as G,P as X}from"./index-BcwdYm3l.js";const K={search:"",position:"",status:""},Y=[{id:"1",avatarUrl:"https://i.pravatar.cc/300?img=1",candidateInfo:{firstName:"John",lastName:"Doe",position:"Frontend Developer"},status:"Pending",expandedInfo:{email:"john.doe@example.com",phone:"+380671111111",experience:4,skills:["React","TypeScript","Redux"],location:"Kyiv",summary:"4 years of commercial frontend development experience."}},{id:"2",avatarUrl:"https://i.pravatar.cc/300?img=2",candidateInfo:{firstName:"Emily",lastName:"Smith",position:"UI/UX Designer"},status:"Approved",expandedInfo:{email:"emily.smith@example.com",phone:"+380672222222",experience:6,skills:["Figma","Adobe XD","Photoshop"],location:"Lviv",summary:"Experienced designer focused on mobile applications."}},{id:"3",avatarUrl:"https://i.pravatar.cc/300?img=3",candidateInfo:{firstName:"Michael",lastName:"Brown",position:"Backend Developer"},status:"Pending",expandedInfo:{email:"michael.brown@example.com",phone:"+380673333333",experience:5,skills:["Node.js","Express","MongoDB"],location:"Odesa",summary:"Backend engineer with REST API development experience."}},{id:"4",avatarUrl:"https://i.pravatar.cc/300?img=4",candidateInfo:{firstName:"Sophia",lastName:"Wilson",position:"QA Engineer"},status:"Rejected",expandedInfo:{email:"sophia.wilson@example.com",phone:"+380674444444",experience:3,skills:["Cypress","Playwright","Jest"],location:"Dnipro",summary:"Automation QA engineer with frontend testing experience."}},{id:"5",avatarUrl:"https://i.pravatar.cc/300?img=5",candidateInfo:{firstName:"Daniel",lastName:"Taylor",position:"DevOps Engineer"},status:"Approved",expandedInfo:{email:"daniel.taylor@example.com",phone:"+380675555555",experience:7,skills:["Docker","Kubernetes","AWS"],location:"Kharkiv",summary:"Infrastructure and CI/CD specialist."}},{id:"6",avatarUrl:"https://i.pravatar.cc/300?img=6",candidateInfo:{firstName:"Olivia",lastName:"Martin",position:"React Native Developer"},status:"Pending",expandedInfo:{email:"olivia.martin@example.com",phone:"+380676666666",experience:4,skills:["React Native","Expo","TypeScript"],location:"Kyiv",summary:"Develops cross-platform mobile applications."}},{id:"7",avatarUrl:"https://i.pravatar.cc/300?img=7",candidateInfo:{firstName:"James",lastName:"Anderson",position:"Full Stack Developer"},status:"Approved",expandedInfo:{email:"james.anderson@example.com",phone:"+380677777777",experience:8,skills:["React","Node.js","PostgreSQL"],location:"Zaporizhzhia",summary:"Full stack developer experienced in scalable web applications."}},{id:"8",avatarUrl:"https://i.pravatar.cc/300?img=8",candidateInfo:{firstName:"Emma",lastName:"Thomas",position:"Project Manager"},status:"Pending",expandedInfo:{email:"emma.thomas@example.com",phone:"+380678888888",experience:9,skills:["Scrum","Kanban","Jira"],location:"Vinnytsia",summary:"Led software teams delivering enterprise products."}},{id:"9",avatarUrl:"https://i.pravatar.cc/300?img=9",candidateInfo:{firstName:"William",lastName:"Harris",position:"Business Analyst"},status:"Rejected",expandedInfo:{email:"william.harris@example.com",phone:"+380679999999",experience:5,skills:["SQL","BPMN","Confluence"],location:"Cherkasy",summary:"Business analyst with experience gathering product requirements."}},{id:"10",avatarUrl:"https://i.pravatar.cc/300?img=10",candidateInfo:{firstName:"Isabella",lastName:"Moore",position:"Data Analyst"},status:"Pending",expandedInfo:{email:"isabella.moore@example.com",phone:"+380670000000",experience:2,skills:["SQL","Power BI","Excel"],location:"Poltava",summary:"Junior data analyst passionate about data visualization."}}];function Z(n,a,r,s){var c=this,d=i.useRef(null),l=i.useRef(0),x=i.useRef(0),o=i.useRef(null),m=i.useRef([]),f=i.useRef(),g=i.useRef(),j=i.useRef(n),u=i.useRef(!0),b=i.useRef(),w=i.useRef();j.current=n;var v=typeof window<"u",S=!a&&a!==0&&v;if(typeof n!="function")throw new TypeError("Expected a function");a=+a||0;var A=!!(r=r||{}).leading,D=!("trailing"in r)||!!r.trailing,P=!!r.flushOnExit&&D,I="maxWait"in r,U="debounceOnServer"in r&&!!r.debounceOnServer,F=I?Math.max(+r.maxWait||0,a):null,O=i.useMemo(function(){var y=function(p){var h=m.current,C=f.current;return m.current=f.current=null,l.current=p,x.current=x.current||p,g.current=j.current.apply(C,h)},$=function(p,h){S&&cancelAnimationFrame(o.current),o.current=S?requestAnimationFrame(p):setTimeout(p,h)},V=function(p){if(!u.current)return!1;var h=p-d.current;return!d.current||h>=a||h<0||I&&p-l.current>=F},J=function(p){return o.current=null,D&&m.current?y(p):(m.current=f.current=null,g.current)},L=function p(){var h=Date.now();if(A&&x.current===l.current&&Q(),V(h))return J(h);if(u.current){var C=a-(h-d.current),R=I?Math.min(C,F-(h-l.current)):C;$(p,R)}},Q=function(){s&&s({})},E=function(){if(v||U){var p,h=Date.now(),C=V(h);if(m.current=[].slice.call(arguments),f.current=c,d.current=h,P&&!b.current&&(b.current=function(){var R;((R=globalThis.document)==null?void 0:R.visibilityState)==="hidden"&&w.current.flush()},(p=globalThis.document)==null||p.addEventListener==null||p.addEventListener("visibilitychange",b.current)),C){if(!o.current&&u.current)return l.current=d.current,$(L,a),A?y(d.current):g.current;if(I)return $(L,a),y(d.current)}return o.current||$(L,a),g.current}};return E.cancel=function(){var p=o.current;p&&(S?cancelAnimationFrame(o.current):clearTimeout(o.current)),l.current=0,m.current=d.current=f.current=o.current=null,p&&s&&s({})},E.isPending=function(){return!!o.current},E.flush=function(){return o.current?J(Date.now()):g.current},E},[A,I,a,F,D,P,S,v,U,s]);return w.current=O,i.useEffect(function(){return u.current=!0,function(){var y;P&&w.current.flush(),b.current&&((y=globalThis.document)==null||y.removeEventListener==null||y.removeEventListener("visibilitychange",b.current),b.current=null),u.current=!1}},[P]),O}function ee(n,a){return n===a}function te(n,a,r){var s=ee,c=i.useRef(n),d=i.useState({})[1],l=Z(i.useCallback(function(o){c.current=o,d({})},[d]),a,r,d),x=i.useRef(n);return s(x.current,n)||(l(n),x.current=n),[c.current,l]}const{shadows:ne,breakpoints:{tablet:N}}=k,ae=t.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  /* height: 100px; */
  background-color: inherit;
  /* border: 1px solid #ccc; */
  /* border-radius: 8px; */
  /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */
`,oe=t.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;

  @media (min-width: ${N}) {
    /* width: 100%; */
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    padding: 10px;
    gap: 20px;
  }
`,re=t.label`
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  font-size: 14px;
`,ie=t.input`
  box-sizing: border-box;
  width: 100%;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  font-size: 14px;
  padding: 4px;
  color: var(--text-color);
  /* width: clamp(280px, 30%, 286px); */

  @media (max-width: ${N}) {
    width: 320px;
  }

  transition: var(--animation-border-color);

  &:hover,
  &:focus {
    outline: none;
    border: 2px solid var(--pr-color-hover);
  }
`,se=t.label`
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  font-size: 14px;
`,ce=t.select`
  box-sizing: border-box;
  width: 100%;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  font-size: 14px;
  color: var(--text-secondary);
  /* width: clamp(280px, 30%, 286px); */

  @media (max-width: ${N}) {
    width: 320px;
  }

  transition: var(--animation-border-color);

  &:hover,
  &:focus {
    outline: none;
    border: 2px solid var(--pr-color-hover);
  }
`,de=t.label`
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  font-size: 14px;
`,le=t.select`
  box-sizing: border-box;
  width: 100%;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  font-size: 14px;
  color: var(--text-secondary);
  /* width: clamp(280px, 30%, 286px); */

  @media (max-width: ${N}) {
    width: 320px;
  }

  transition: var(--animation-border-color);

  &:hover,
  &:focus {
    outline: none;
    border: 2px solid var(--pr-color-hover);
  }
`,pe=t.button`
  width: 100px;
  height: 34px;
  border-radius: 80px;
  border: none;
  background-color: #f4e041;
  /* margin: 10px auto; */

  cursor: pointer;

  transition: var(--animation-button);

  &:hover,
  &:focus-visible {
    transform: scale(1.05);
    background-color: #f5cc66;
    box-shadow: ${ne.hoverShadow};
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
`,ue=({filters:n,onFiltersChange:a,availablePositions:r})=>{const[s,c]=i.useState(n.search),[d]=te(s,300);i.useEffect(()=>{a({...n,search:d})},[d]);const l=(o,m)=>{a({...n,[m]:o.target.value})},x=()=>{c(""),a(K)};return e.jsx(ae,{children:e.jsxs(oe,{children:[e.jsxs(re,{children:["Search candidates",e.jsx(ie,{name:"search",value:s,placeholder:"Search candidate...",type:"search",onChange:o=>c(o.target.value)})]}),e.jsxs(se,{children:["Position",e.jsxs(ce,{name:"position",value:n.position,onChange:o=>{l(o,"position")},children:[e.jsx("option",{value:"",children:"All positions"}),r.map(o=>e.jsx("option",{value:o,children:o},o))]})]}),e.jsxs(de,{children:["Status",e.jsxs(le,{name:"status",value:n.status,onChange:o=>l(o,"status"),children:[e.jsx("option",{value:"",children:"All statuses"}),e.jsx("option",{value:"Pending",children:"Pending"}),e.jsx("option",{value:"Approved",children:"Approved"}),e.jsx("option",{value:"Rejected",children:"Rejected"})]})]}),e.jsx(pe,{type:"button",onClick:x,children:"Reset filters"})]})})},{shadows:W}=k,xe=t.div`
  position: fixed;
  inset: 0;
  z-index: 1001;
  overflow-y: scroll;
  background-color: rgba(0, 0, 0, 0.5);

  opacity: ${({visible:n})=>n?1:0};
  transition: opacity 300ms ease-out;
`,me=t.div`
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

  box-shadow: ${W.hoverShadow};
`,he=t.h2`
  margin-bottom: 16px;
`,fe=t.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  height: 100%;
`,be=t.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,ge=t.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,ve=t.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,we=t.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,ye=t.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,je=t.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,Ce=t.p`
  margin-bottom: 8px;
  color: var(--text-secondary);
`,ke=t.button`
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
    box-shadow: ${W.hoverShadow};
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
`,Ie=({candidate:n,isOpen:a,setIsOpen:r})=>{const[s,c]=i.useState(!1),[d,l]=i.useState(!1);q(a,()=>r(!1)),i.useLayoutEffect(()=>{a?(l(!0),requestAnimationFrame(()=>{c(!0)})):c(!1)},[a]);const x=()=>{s||l(!1)};if(!d)return null;const{candidateInfo:{firstName:o,lastName:m,position:f},expandedInfo:{email:g,phone:j,experience:u,skills:b,location:w,summary:v}}=n;return _.createPortal(e.jsx(xe,{visible:s,onTransitionEnd:x,children:e.jsxs(me,{role:"dialog","aria-modal":"true","aria-labelledby":"candidate-detail-modal",children:[e.jsxs(he,{children:["View details about ",o," ",m]}),e.jsxs(fe,{children:[e.jsxs(be,{children:["Position: ",f]}),e.jsxs(ge,{children:["Email: ",g]}),e.jsxs(ve,{children:["Phone: ",j]}),e.jsxs(we,{children:["Experience: ",u," years"]}),e.jsxs(ye,{children:["Skills: ",b.join(", ")]}),e.jsxs(je,{children:["Location: ",w]}),e.jsxs(Ce,{children:["Summary: ",v]})]}),e.jsx(ke,{onClick:()=>r(!1),children:"Close"})]})}),document.body)},{colors:z,shadows:{hoverShadow:T},breakpoints:{tablet:H,desktop:B},colors:{gray:Se}}=k,Pe=t.li`
  box-sizing: border-box;
  width: 100%;
`,$e=t.article`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border: 1px solid ${Se};
  border-radius: 8px;
  padding: 8px;
  /* margin: 16px; */
  width: clamp(320px, 100%, 980px);
  height: 200px;

  /* @media (min-width: ${H}) {
    min-width: 520px;
  }*/

  @media (min-width: ${B}) {
    flex-direction: row;
    height: 140px;
  }

  transition: box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover,
  &:focus-visible {
    border: 1px solid #f5cc66;
    box-shadow: ${T};
  }
`,Ee=t.div`
  display: flex;
  align-items: center;
  gap: 12px;
  /* width: 100%; */

  @media (min-width: ${B}) {
    width: 460px;
  }

  & > :last-child {
    margin-left: auto;
  }
`,Re=t.div`
  width: 100px;
  height: 100px;
  border-radius: 8px;
  overflow: hidden;
`,Ne=t.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,Ae=t.div`
  /* display: flex;
  flex-direction: column; */
  min-width: 0;
  justify-content: start;
  line-height: 1.4;
  /* height: 140px; */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 5;
  line-clamp: 5;
  overflow: hidden;
`,De=t.h3`
  margin: 0;
`,Fe=t.p`
  margin: 0;
`,Le=t.p`
  margin: 0;
`,ze=t.p`
  overflow: hidden;
  text-overflow: ellipsis;
  margin: 0;
`,Me=t.span`
  width: 30vw;
  @media (min-width: ${H}) {
    width: 20vw;
  }
  @media (min-width: ${B}) {
    width: 10vw;
  }
  text-align: right;
  font-weight: bold;
  color: ${({children:n})=>{switch(n){case"Approved":return z.success;case"Rejected":return z.error;case"Pending":return z.pending;default:return"black"}}};
`,Te=t.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
`,Be=t.button`
  background: none;
  border: none;
  color: #007bff;
  text-decoration: underline;
  cursor: pointer;
  display: flex;
  align-items: center;
  margin-top: 8px;
`,Ue=t.span`
  display: inline-block;
  margin-right: 0.5rem;
  cursor: pointer;
`,Oe=t.button`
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
    box-shadow: ${T};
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
`,Ve=t.button`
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
    box-shadow: ${T};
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
`,Je=({candidate:n,onStatusChange:a})=>{const{avatarUrl:r,candidateInfo:{firstName:s,lastName:c,position:d},expandedInfo:{experience:l,location:x},status:o}=n,[m,f]=i.useState(!1);return e.jsx(Pe,{children:e.jsxs($e,{children:[e.jsxs(Ee,{children:[e.jsx(Re,{children:e.jsx(Ne,{alt:`${s} ${c}`,src:r})}),e.jsxs(Ae,{children:[e.jsxs(De,{children:[s," ",c]}),e.jsx(Fe,{children:d}),e.jsxs(Le,{children:[l," years of experience"]}),e.jsxs(ze,{children:["Located in ",x]})]}),e.jsx(Me,{children:o})]}),e.jsxs(Te,{children:[e.jsxs(Be,{type:"button","aria-label":`View details of ${s} ${c}`,onClick:()=>f(!0),children:[e.jsx(Ue,{"aria-hidden":"true",children:"⌄"}),"View details"]}),e.jsx(Ie,{candidate:n,isOpen:m,setIsOpen:f}),e.jsx(Oe,{type:"button","aria-label":`Approve ${s} ${c}`,onClick:()=>a(n.id,"Approved"),children:"Approve"}),e.jsx(Ve,{type:"button","aria-label":`Reject ${s} ${c}`,onClick:()=>a(n.id,"Rejected"),children:"Reject"})]})]})})},{colors:{gray:Ke}}=k,We=G`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,He=t.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  /* height: 68vh; */
  /* padding: 20px; */
  background-color: inherit;
  /* border: 1px solid #ccc; */
  /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */
`,Qe=t.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  list-style: none;
  padding: 0;
  margin: 0;

  animation: ${We} 500ms ease forwards;
`,qe=t.span`
  font-size: 14px;
  color: ${Ke};
`,_e=({candidates:n,filteredCandidates:a,currentPage:r,onStatusChange:s})=>e.jsxs(He,{children:[e.jsxs(qe,{children:["Found ",a.length," candidates"]}),e.jsx(Qe,{children:n.map(c=>e.jsx(Je,{candidate:c,onStatusChange:s},c.id))},r)]}),{colors:{primary:Ge,secondary:Xe}}=k,Ye=t.div`
  display: flex;
  justify-content: center;
  /* margin-top: 10px; */
  margin: 0 auto;
  
  .Mui-selected {
    background-color: ${Ge} !important;
  }

  .MuiPaginationItem-root:hover {
    background-color: ${Xe};
  }
`,Ze=({currentPage:n,totalPages:a,onPageChange:r})=>{const s=(c,d)=>{r(d)};return e.jsx(Ye,{"aria-label":"Candidates pagination",children:e.jsx(X,{count:a,page:n,onChange:s,shape:"rounded",color:"primary"})})},{colors:{gray:et},breakpoints:{desktop:tt}}=k,nt=t.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  /* padding: 6px; */
  gap: 10px;
  /* margin: 6px; */
  background-color: var(--bg-color);
  /* border: 1px solid #ccc; */
  /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */

  /* @media (min-width: ${tt}) {
    width: 980px;
  } */
`,at=t.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`,ot=t.h2``,rt=t.span`
  font-size: 14px;
  color: ${et};
`,M=6,st=()=>{const[n,a]=i.useState(1),[r,s]=i.useState(K),[c,d]=i.useState(Y),l=[...new Set(c.map(u=>u.candidateInfo.position))],x=c.filter(u=>(u.candidateInfo.position===r.position||!r.position)&&(u.status===r.status||!r.status)&&(`${u.candidateInfo.firstName} ${u.candidateInfo.lastName}`.toLowerCase().trim().includes(r.search.toLowerCase().trim())||!r.search)),o=Math.ceil(x.length/M),m=(n-1)*M,f=x.slice(m,m+M),g=u=>{s(u),a(1)},j=(u,b)=>{d(w=>w.map(v=>v.id===u?{...v,status:b}:v))};return e.jsxs(nt,{children:[e.jsxs(at,{children:[e.jsx(ot,{children:"Candidates"}),e.jsx(rt,{children:"List of all candidates and their applications"})]}),e.jsx(ue,{filters:r,onFiltersChange:g,availablePositions:l}),e.jsx(_e,{filteredCandidates:x,candidates:f,currentPage:n,onStatusChange:j}),x.length>0&&e.jsx(Ze,{currentPage:n,totalPages:o,onPageChange:a})]})};export{st as default};

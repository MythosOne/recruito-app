const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/CandidatesPage-soS-xaWK.js","assets/index-D20b3fjv.js","assets/index-DfwMIcZM.css","assets/VacanciesPage-AVwSOwjj.js","assets/CandidateProfilePage.styled-DXZ85CmK.js"])))=>i.map(i=>d[i]);
import{x as l,q as e,N as h,j as a,H as m,T as p,D as x,r as t,R as u,z as r,E as g,L as b,_ as s}from"./index-D20b3fjv.js";const o=[{id:"1",avatarUrl:"https://i.pravatar.cc/300?img=12",name:"Анна Ковальська",email:"anna.koval@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"2",avatarUrl:"https://i.pravatar.cc/300?img=15",name:"Виктор Авраменко",email:"viktor.avramenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"3",avatarUrl:"https://i.pravatar.cc/300?img=21",name:"Марина Ткаченко",email:"marina.tkachenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"4",avatarUrl:"https://i.pravatar.cc/300?img=33",name:"Олександр Бондар",email:"oleksandr.bondar@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"5",avatarUrl:"https://i.pravatar.cc/300?img=44",name:"Наталія Сидоренко",email:"natalia.sydorenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"6",avatarUrl:"https://i.pravatar.cc/300?img=52",name:"Дмитро Іваненко",email:"dmytro.ivanenko@recruito.com",company:"Recruito Agency",role:"Recruiter"}],{breakpoints:{tablet:v,desktop:j},colors:{primary:y,secondary:n},shadows:{hoverShadow:R}}=l,k=e.section`
  grid-area: sidebar;
  display: none;
  box-sizing: border-box;
  /* width: 160px; */
  height: 100%;
  background-color: #f5f5f5;
  padding: 10px;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);
  border: 1px solid #ccc;

  @media (min-width: ${v}) {
    display: block;
    width: 180px;
  }

  @media (min-width: ${j}) {
    width: 240px;
  }
`,f=e.div`
display: flex;
`,L=e.div``,_=e.img``,w=e.span``,A=e.nav``,S=e.ul``,P=e.li``,U=e(h)`
  display: inline-block;
  text-decoration: none;
  color: inherit;
  transition:
    font-weight 0.25s,
    color 0.25s,
    text-shadow 0.25s ease-in-out;

  &:hover {
    color: ${n};
  }
`,E=e.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100px;
  height: 34px;
  border-radius: 80px;
  border: none;
  background-color: ${y};

  transition:
    var(--animation-button);

  &:hover,
  &:focus-visible {
    transform: scale(1.05);
    background-color: ${n};
    box-shadow: ${R};
  }

  &:active {
    transform: scale(0.95);
  }
`,C=()=>{const c=[{label:"Candidates",to:"/hr-dashboard/candidates"},{label:"Vacancies",to:"/hr-dashboard/vacancies"},{label:"Applications",to:"/hr-dashboard/applications"},{label:"Settings",to:"/hr-dashboard/settings"}];return a.jsxs(k,{children:[a.jsxs(f,{children:[a.jsx(L,{children:a.jsx(_,{src:o[0].avatarUrl,alt:"user avatar"})}),a.jsx(w,{children:o[0].name})]}),a.jsx(A,{"aria-label":"HR sections",children:a.jsx(S,{children:c.map(({label:d,to:i})=>a.jsx(P,{children:a.jsx(U,{to:i,children:d})},i))})}),a.jsx(E,{type:"button",onClick:()=>{console.log("Logout button clicked")},children:"Logout"})]})},D=()=>a.jsx(a.Fragment,{children:a.jsx("h1",{children:"Candidates Page"})}),z=()=>a.jsx(a.Fragment,{children:a.jsx("h1",{children:"Settings Page"})}),I=t.lazy(()=>s(()=>import("./CandidatesPage-soS-xaWK.js"),__vite__mapDeps([0,1,2]))),$=t.lazy(()=>s(()=>import("./VacanciesPage-AVwSOwjj.js"),__vite__mapDeps([3,1,2,4]))),N=()=>a.jsxs(m,{children:[a.jsx(p,{children:"HR Dashboard Page"}),a.jsx(C,{}),a.jsx(x,{children:a.jsx(t.Suspense,{fallback:a.jsx(b,{children:"Loading..."}),children:a.jsxs(u,{children:[a.jsx(r,{path:"candidates",element:a.jsx(I,{})}),a.jsx(r,{path:"vacancies",element:a.jsx($,{})}),a.jsx(r,{path:"applications",element:a.jsx(D,{})}),a.jsx(r,{path:"settings",element:a.jsx(z,{})}),a.jsx(r,{path:"*",element:a.jsx(g,{})})]})})})]});export{N as default};

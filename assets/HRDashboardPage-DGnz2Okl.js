const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/CandidatesPage-BydatK6X.js","assets/index-Cq0HChML.js","assets/index-DfwMIcZM.css","assets/VacanciesPage-BCLwfkSw.js","assets/CandidateProfilePage.styled-Cb4peG8Z.js"])))=>i.map(i=>d[i]);
import{x as l,q as e,N as h,j as a,H as m,D as p,r as t,R as x,z as r,E as g,L as u,_ as n}from"./index-Cq0HChML.js";const o=[{id:"1",avatarUrl:"https://i.pravatar.cc/300?img=12",name:"Анна Ковальська",email:"anna.koval@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"2",avatarUrl:"https://i.pravatar.cc/300?img=15",name:"Виктор Авраменко",email:"viktor.avramenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"3",avatarUrl:"https://i.pravatar.cc/300?img=21",name:"Марина Ткаченко",email:"marina.tkachenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"4",avatarUrl:"https://i.pravatar.cc/300?img=33",name:"Олександр Бондар",email:"oleksandr.bondar@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"5",avatarUrl:"https://i.pravatar.cc/300?img=44",name:"Наталія Сидоренко",email:"natalia.sydorenko@recruito.com",company:"Recruito Agency",role:"Recruiter"},{id:"6",avatarUrl:"https://i.pravatar.cc/300?img=52",name:"Дмитро Іваненко",email:"dmytro.ivanenko@recruito.com",company:"Recruito Agency",role:"Recruiter"}],{breakpoints:{tablet:b,desktop:v},colors:{primary:j,secondary:s,lightGray:y},shadows:{hoverShadow:R}}=l,k=e.section`
  grid-area: sidebar;
  display: none;
  box-sizing: border-box;
  /* width: 160px; */
  height: 100%;
  background-color: var(--bg-color);
  padding: 10px;
  /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */
  border-right: 1px solid ${y};

  @media (min-width: ${b}) {
    display: block;
    width: 180px;
  }

  @media (min-width: ${v}) {
    width: 240px;
  }
`,L=e.div`
display: flex;
`,_=e.div``,w=e.img``,A=e.span``,S=e.nav``,f=e.ul``,P=e.li``,U=e(h)`
  display: inline-block;
  text-decoration: none;
  color: inherit;
  transition:
    font-weight 0.25s,
    color 0.25s,
    text-shadow 0.25s ease-in-out;

  &:hover {
    color: ${s};
  }
`,E=e.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100px;
  height: 34px;
  border-radius: 80px;
  border: none;
  background-color: ${j};

  transition:
    var(--animation-button);

  &:hover,
  &:focus-visible {
    transform: scale(1.05);
    background-color: ${s};
    box-shadow: ${R};
  }

  &:active {
    transform: scale(0.95);
  }
`,C=()=>{const c=[{label:"Candidates",to:"/hr-dashboard/candidates"},{label:"Vacancies",to:"/hr-dashboard/vacancies"},{label:"Applications",to:"/hr-dashboard/applications"},{label:"Settings",to:"/hr-dashboard/settings"}];return a.jsxs(k,{children:[a.jsxs(L,{children:[a.jsx(_,{children:a.jsx(w,{src:o[0].avatarUrl,alt:"user avatar"})}),a.jsx(A,{children:o[0].name})]}),a.jsx(S,{"aria-label":"HR sections",children:a.jsx(f,{children:c.map(({label:d,to:i})=>a.jsx(P,{children:a.jsx(U,{to:i,children:d})},i))})}),a.jsx(E,{type:"button",onClick:()=>{console.log("Logout button clicked")},children:"Logout"})]})},$=()=>a.jsx(a.Fragment,{children:a.jsx("h1",{children:"Candidates Page"})}),z=()=>a.jsx(a.Fragment,{children:a.jsx("h1",{children:"Settings Page"})}),D=t.lazy(()=>n(()=>import("./CandidatesPage-BydatK6X.js"),__vite__mapDeps([0,1,2]))),I=t.lazy(()=>n(()=>import("./VacanciesPage-BCLwfkSw.js"),__vite__mapDeps([3,1,2,4]))),N=()=>a.jsxs(m,{children:[a.jsx(C,{}),a.jsx(p,{children:a.jsx(t.Suspense,{fallback:a.jsx(u,{children:"Loading..."}),children:a.jsxs(x,{children:[a.jsx(r,{path:"candidates",element:a.jsx(D,{})}),a.jsx(r,{path:"vacancies",element:a.jsx(I,{})}),a.jsx(r,{path:"applications",element:a.jsx($,{})}),a.jsx(r,{path:"settings",element:a.jsx(z,{})}),a.jsx(r,{path:"*",element:a.jsx(g,{})})]})})})]});export{N as default};

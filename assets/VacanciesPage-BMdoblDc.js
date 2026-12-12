import{q as n,w as g,t as f,v as l,j as o,A as y,r as x,V as b}from"./index-CYS-JWPk.js";import{T as C,n as V}from"./index.browser-D9FiDFbg.js";const j=n.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
`,T=n.h2`
  font-size: 1.3rem;
  font-weight: 600;
  margin: 0;
  color: #333;
`,d=n(C)`
  & .MuiInputLabel-root {
    /* border: 1px solid var(--border-color); */
    color: #7e7e7e;
  }

  & label.Mui-focused:not(.Mui-error) {
    color: var(--text-color);
  }

  & label.Mui-focused.Mui-error {
    color: var(--error-color);
  }

  & .MuiOutlinedInput-root {
    border-radius: 8px;

    & fieldset {
      border: 1px solid var(--border-color);
    }

    &.Mui-focused:not(.Mui-error) fieldset {
      border: 2px solid var(--pr-color-hover);
    }

    &.Mui-focused.Mui-error fieldset {
      border-color: #d32f2f;
    }

    &.Mui-error fieldset {
      border-color: #d32f2f;
    }
  }

  & .MuiInputBase-input {
    box-sizing: border-box;
    width: 100%;
    height: 50px;
    //! border-radius: 8px;
    font-size: 16px;
    color: var(--text-color);
  }
`,B=({onCreateVacancy:r,currentRecruiterId:s})=>{const e=g({initialValues:{position:"",company:"",location:"",employmentType:"",description:"",tags:""},validationSchema:f().shape({position:l().min(3).max(50).required("Position is required"),company:l().min(3).max(50).required("Company is required"),location:l().min(3).max(50).required("Location is required"),employmentType:l().min(3).max(50).required("Employment Type is required"),description:l().min(3).max(200).required("Description is required"),tags:l().test("tags-required","At least one tag is required",t=>!!t?.split(",").some(i=>i.trim())).required("Tags are required")}),onSubmit:(t,{resetForm:i})=>{const p={id:V(),recruiterId:s,status:"draft",...t,tags:t.tags.split(",").map(u=>u.trim().toLowerCase()).filter(Boolean),createdAt:new Date().toISOString()};r(p),i()}});return o.jsxs(j,{onSubmit:e.handleSubmit,children:[o.jsx(T,{children:"Vacancies Form"}),o.jsx(d,{name:"position",label:"Position",placeholder:"Enter position",value:e.values.position,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.position&&!!e.errors.position,helperText:e.touched.position&&e.errors.position}),o.jsx(d,{name:"company",label:"Company",placeholder:"Enter company name",value:e.values.company,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.company&&!!e.errors.company,helperText:e.touched.company&&e.errors.company}),o.jsx(d,{name:"location",label:"Location",placeholder:"Enter location",value:e.values.location,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.location&&!!e.errors.location,helperText:e.touched.location&&e.errors.location}),o.jsx(d,{name:"employmentType",label:"Employment Type",placeholder:"Enter employment type",value:e.values.employmentType,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.employmentType&&!!e.errors.employmentType,helperText:e.touched.employmentType&&e.errors.employmentType}),o.jsx(d,{name:"description",label:"Description",placeholder:"Enter job description",value:e.values.description,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.description&&!!e.errors.description,helperText:e.touched.description&&e.errors.description}),o.jsx(d,{name:"tags",label:"Tags",placeholder:"Enter tags (comma separated)",value:e.values.tags,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.tags&&!!e.errors.tags,helperText:e.touched.tags&&e.errors.tags}),o.jsx(y,{type:"submit",variant:"submit",disabled:!e.isValid||!e.dirty,children:"CReate Vacancy"})]})},v=n.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  background-color: #f5f5f5;
`,w=n.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;
  padding: 5px;

  width: clamp(320px, 90vw, 880px);
  height: 150px;

  border: 1px solid #a2a2a2;
  border-radius: 16px;

  transition:
    transform 250ms,
    border 250ms,
    box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover,
  &:focus-visible {
    transform: scale(1.02);
    border: 2px solid #f5cc66;
    box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;
  }
`,q=n.h3`
  margin: 0;
  font-size: 1.5rem;
`,E=n.p`
  margin: 4px 0;
  font-weight: bold;
`,M=n.p`
  margin: 4px 0;
`,P=n.p`
  margin: 4px 0;
`,k=n.p`
  margin: 4px 0;
`,F=n.p`
  margin: 8px 0;
`,I=n.p`
  margin: 4px 0;
`,L=n.button`
  padding: 6px 12px;
  background-color: #f5cc66;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #fff;

  &:hover {
    background-color: #e0b35c;
  }
`,z=n.button`
  padding: 6px 12px;
  background-color: #4caf50;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #fff;

  &:hover {
    background-color: #45a049;
  }

  &:disabled {
    background-color: #d3d3d3;
    cursor: not-allowed;
    box-shadow: none;
  }
`,A=({vacancy:r,onDeleteVacancy:s,onPublishVacancy:e})=>{const{position:t,company:i,location:p,employmentType:u,description:a,createdAt:m}=r;return o.jsxs(w,{children:[o.jsx(q,{children:"Vacancy Title"}),o.jsx(E,{children:t}),o.jsx(M,{children:i}),o.jsx(P,{children:p}),o.jsx(k,{children:u}),o.jsx(F,{children:a}),o.jsxs(I,{children:["Created At: ",m]}),o.jsx(L,{onClick:()=>s(r.id),children:"Clear Vacancies"}),o.jsx(z,{onClick:()=>e(r.id),disabled:r.status==="published",children:r.status==="published"?"Published":"Publish Vacancy"})]})},S=({recruiterId:r})=>{const s=x.useContext(b);if(!s)throw new Error("VacanciesList must be used within VacanciesProvider");const{vacancies:e,setVacancies:t}=s,i=e.filter(a=>a.recruiterId===r),p=a=>{t(m=>m.filter(c=>c.id!==a||c.recruiterId!==r))},u=a=>{t(m=>m.map(c=>c.id===a&&c.recruiterId===r?{...c,status:"published"}:c))};return o.jsx(v,{children:i.map(a=>o.jsx(A,{vacancy:a,onDeleteVacancy:p,onPublishVacancy:u},a.id))})},h="recruiter-123",O=()=>{const r=x.useContext(b);if(!r)throw new Error("VacanciesPage must be used within VacanciesProvider");const{setVacancies:s}=r,e=t=>{s(i=>[...i,t])};return o.jsxs(o.Fragment,{children:[o.jsx(B,{onCreateVacancy:e,currentRecruiterId:h}),o.jsx(S,{recruiterId:h})]})};export{O as default};

import{q as d,w as g,t as b,v as l,j as r,A as f,r as x,V as y,K as V}from"./index-CZB60LxW.js";import{T as C,n as B}from"./index.browser-B-WweYcP.js";const T=d.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 0 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
`,v=d.h2`
  font-size: 1.3rem;
  font-weight: 600;
  margin: 0;
  color: #333;
`,c=d(C)`
  min-width: 340px;
  max-width: 500px;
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
`,j=({onCreateVacancy:a,currentRecruiterId:s})=>{const e=g({initialValues:{position:"",company:"",location:"",employmentType:"",description:"",tags:""},validationSchema:b().shape({position:l().min(3).max(50).required("Position is required"),company:l().min(3).max(50).required("Company is required"),location:l().min(3).max(50).required("Location is required"),employmentType:l().min(3).max(50).required("Employment Type is required"),description:l().min(3).max(200).required("Description is required"),tags:l().test("tags-required","At least one tag is required",o=>!!o?.split(",").some(t=>t.trim())).required("Tags are required")}),onSubmit:(o,{resetForm:t})=>{const u={id:B(),recruiterId:s,status:"draft",...o,tags:o.tags.split(",").map(p=>p.trim().toLowerCase()).filter(Boolean),createdAt:new Date().toISOString()};a(u),t()}});return r.jsxs(T,{onSubmit:e.handleSubmit,children:[r.jsx(v,{children:"Vacancies Form"}),r.jsx(c,{name:"position",label:"Position",placeholder:"Enter position",value:e.values.position,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.position&&!!e.errors.position,helperText:e.touched.position&&e.errors.position}),r.jsx(c,{name:"company",label:"Company",placeholder:"Enter company name",value:e.values.company,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.company&&!!e.errors.company,helperText:e.touched.company&&e.errors.company}),r.jsx(c,{name:"location",label:"Location",placeholder:"Enter location",value:e.values.location,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.location&&!!e.errors.location,helperText:e.touched.location&&e.errors.location}),r.jsx(c,{name:"employmentType",label:"Employment Type",placeholder:"Enter employment type",value:e.values.employmentType,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.employmentType&&!!e.errors.employmentType,helperText:e.touched.employmentType&&e.errors.employmentType}),r.jsx(c,{name:"description",label:"Description",multiline:!0,minRows:5,maxRows:7,placeholder:"Enter job description",value:e.values.description,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.description&&!!e.errors.description,helperText:e.touched.description&&e.errors.description}),r.jsx(c,{name:"tags",label:"Tags",multiline:!0,minRows:2,maxRows:3,placeholder:"Enter tags (comma separated)",value:e.values.tags,onChange:e.handleChange,onBlur:e.handleBlur,error:e.touched.tags&&!!e.errors.tags,helperText:e.touched.tags&&e.errors.tags}),r.jsx(f,{type:"submit",variant:"create",disabled:!e.isValid||!e.dirty,children:"Create Vacancy"})]})},w=d.ul`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  /* background-color: #f5f5f5; */
`,q=d.li``,E=({recruiterId:a})=>{const s=x.useContext(y);if(!s)throw new Error("VacanciesList must be used within VacanciesProvider");const{vacancies:e,setVacancies:o}=s,t=e.filter(n=>n.recruiterId===a),u=n=>{o(m=>m.filter(i=>i.id!==n||i.recruiterId!==a))},p=n=>{o(m=>m.map(i=>i.id===n&&i.recruiterId===a?{...i,status:"published"}:i))};return r.jsx(w,{children:t.map(n=>r.jsx(q,{children:r.jsx(V,{vacancy:n,variant:"dashboard",onDeleteVacancy:u,onPublishVacancy:p},n.id)},n.id))})},h="recruiter-123",F=()=>{const a=x.useContext(y);if(!a)throw new Error("VacanciesPage must be used within VacanciesProvider");const{setVacancies:s}=a,e=o=>{s(t=>[...t,o])};return r.jsxs(r.Fragment,{children:[r.jsx(j,{onCreateVacancy:e,currentRecruiterId:h}),r.jsx(E,{recruiterId:h})]})};export{F as default};

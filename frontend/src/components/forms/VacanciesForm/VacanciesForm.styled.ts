import styled from '@emotion/styled';
import { TextField } from '@mui/material';

export const VacanciesFormContainer = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 0 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
`;

export const HeadForm = styled.h2`
  font-size: 1.3rem;
  font-weight: 600;
  margin: 0;
  color: #333;
`;

export const TextFieldStyled = styled(TextField)`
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
`;

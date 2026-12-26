import type { Vacancy } from '@/types/Vacancy';

import {
  // VacancyCardListItem,
  VacancyCardItem,
  /*Logo,*/
  JobInfo,
  Position,
  Company,
  Location,
  Description,
  Tags,
  Tag,
  RespondedButton,
  ClearVacancyButton,
  PublishVacancyButton,
} from './VacancyCard.styled';
import { Tooltip } from '@mui/material';

// type VacancyCardProps = {
//   vacancy: Vacancy;
//   variant?: 'main' | 'profile' | 'publish';
//   onDeleteVacancy: (id: string) => void;
//   onPublishVacancy: (id: string) => void;
// };

type VacancyCardProps =
  | {
      vacancy: Vacancy;
      variant: 'home' | 'candidate';
      onDeleteVacancy?: never;
      onPublishVacancy?: never;
    }
  | {
      vacancy: Vacancy;
      variant: 'dashboard';
      onDeleteVacancy: (id: string) => void;
      onPublishVacancy: (id: string) => void;
    };

export const VacancyCard: React.FC<VacancyCardProps> = (props) => {
  const { vacancy } = props;
  const variant = props.variant;
  const { position, company, location, employmentType, description, tags } =
    vacancy;

  const content = (
    // <VacancyCardListItem>
    <>
      <Position>{position}</Position>
      <Company>{company}</Company>
      <Location>
        {location} • {employmentType}
      </Location>
      {variant === 'home' ? (
        <>
          <Description>{description}</Description>
          <Tags>
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
            ˇ
          </Tags>
        </>
      ) : (
        <>
          <Tooltip title={description}>
            <Description>Job description...</Description>
          </Tooltip>
          <Tags>
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </Tags>
        </>
      )}
      {/* </VacancyCardListItem> */}
    </>
  );

  return (
    <VacancyCardItem variant={variant}>
      {/* {variant === 'profile' && <Logo src="/logo.png" alt="Company Logo" />} */}
      {variant === 'home' ? content : <JobInfo>{content}</JobInfo>}
      {variant === 'candidate' && (
        <RespondedButton onClick={() => console.log('Responded')}>
          Responded
        </RespondedButton>
      )}
      {variant === 'dashboard' && (
        <>
          <ClearVacancyButton
            onClick={() => props.onDeleteVacancy(vacancy.id)}
          >
            Clear Vacancy
          </ClearVacancyButton>
          <PublishVacancyButton
            onClick={() => props.onPublishVacancy(vacancy.id)}
            disabled={vacancy.status === 'published'}
          >
            {vacancy.status === 'published' ? 'Published' : 'Publish Vacancy'}
          </PublishVacancyButton>
        </>
      )}
    </VacancyCardItem>
  );
};

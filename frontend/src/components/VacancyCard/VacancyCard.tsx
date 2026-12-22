import type { Vacancy } from '@/types/Vacancy';

import {
  Card,
  /*Logo,*/
  JobInfo,
  Position,
  Company,
  Location,
  Description,
  Tags,
  Tag,
  RespondedButton,
  ClearVacanciesButton,
  PublishVacanciesButton,
} from './VacancyCard.styled';
import { Tooltip } from '@mui/material';

type VacancyCardProps = {
  vacancy: Vacancy;
  variant?: 'main' | 'profile' | 'publish';
  onDeleteVacancy: (id: string) => void;
  onPublishVacancy: (id: string) => void;
};

export const VacancyCard: React.FC<VacancyCardProps> = ({
  vacancy,
  variant = 'main',
  onDeleteVacancy,
  onPublishVacancy,
}) => {
  const { position, company, location, employmentType, description, tags } =
    vacancy;

  const content = (
    <>
      <Position>{position}</Position>
      <Company>{company}</Company>
      <Location>
        {location} • {employmentType}
      </Location>
      {variant === 'main' ? (
        <>
          <Description>{description}</Description>
          <Tags>
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}ˇ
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
    </>
  );

  return (
    <Card variant={variant}>
      {/* {variant === 'profile' && <Logo src="/logo.png" alt="Company Logo" />} */}
      {variant === 'main' ? content : <JobInfo>{content}</JobInfo>}
      {variant === 'profile' && (
        <RespondedButton onClick={() => console.log('Responded')}>
          Responded
        </RespondedButton>
      )}
      {variant === 'publish' && (
        <>
          <ClearVacanciesButton onClick={() => onDeleteVacancy(vacancy.id)}>
            Clear Vacancies
          </ClearVacanciesButton>
          <PublishVacanciesButton
            onClick={() => onPublishVacancy(vacancy.id)}
            disabled={vacancy.status === 'published'}
          >
            {vacancy.status === 'published' ? 'Published' : 'Publish Vacancy'}
          </PublishVacanciesButton>
        </>
      )}
    </Card>
  );
};

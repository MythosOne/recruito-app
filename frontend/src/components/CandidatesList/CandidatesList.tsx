import { CandidateCard } from '@/components/CandidateCard/CandidateCard';
import type { Candidate } from '@/types/Candidate';

import {
  CandidatesListContainer,
  CandidatesListCard,
  CandidatesListTitle,
} from './CandidatesList.styled';

type CandidatesListProps = {
  candidates: Candidate[];
  filteredCandidates: Candidate[];
  currentPage: number;
  onStatusChange: (
    candidateId: string,
    newStatus: 'Approved' | 'Rejected',
  ) => void;
};

export const CandidatesList = ({
  candidates,
  filteredCandidates,
  currentPage,
  onStatusChange,
}: CandidatesListProps) => {
  
  return (
    <CandidatesListContainer>
      <CandidatesListTitle>Found {filteredCandidates.length} candidates</CandidatesListTitle>
      <CandidatesListCard key={currentPage}>
        {candidates.map((candidate) => (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            onStatusChange={onStatusChange}
          />
        ))}
      </CandidatesListCard>
    </CandidatesListContainer>
  );
};

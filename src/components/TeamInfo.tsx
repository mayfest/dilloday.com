// components/TeamInfo.tsx
import { Team } from '@/lib/teams';
import { XMarkIcon } from '@heroicons/react/24/outline';
import styled from 'styled-components';
import { mobile } from '.';
import TeamMembers from './TeamMembers';

const Container = styled.div`
  width: 100%;
  grid-column: 1 / -1;
  background-color: #1a1a1a;
  border: 2px solid #ffffff;
  margin: 0;
  border-radius: 16px;
  display: grid;
  grid-template-columns: 48% minmax(0, 1fr);
  align-items: center;
  padding: 20px;
  gap: 24px;

  ${mobile} {
    grid-template-columns: minmax(0, 1fr);
    padding: 12px;
    gap: 16px;
  }
`;

const Photo = styled.div`
  aspect-ratio: 3 / 2;
  width: 100%;
  overflow: hidden;
  border-radius: 8px;
`;

const Image = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;

  /* Keep the gallery arrows outside the frame. */
  &[src$='/promotions-team.webp'],
  &[src$='/sponsorships-team.webp'] {
    transform: scale(1.07);
  }

  &[src$='/finance-team.webp'] {
    object-position: center 25%;
  }
`;

const Contents = styled.div`
  position: relative;
  min-width: 0;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 0;
  right: 0;
  background: none;
  color: #ffffff;
  border: none;
  cursor: pointer;
  border-radius: 8px;

  &:hover {
    background-color: #323232;
  }

  &:active {
    background-color: #484848;
  }

  svg {
    width: 32px;
    height: 32px;
    stroke-width: 2px;
  }
`;

const Text = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 20px 0;
`;

const Title = styled.h3`
  font-size: 24px;
  font-weight: 700;
  color: #d8b4fe;
  margin: 0;
  padding-right: 40px;
`;

interface TeamInfoProps {
  team: Team;
  onClose: () => void;
}

export function TeamInfo({ team, onClose }: TeamInfoProps) {
  return (
    <Container>
      <Photo>
        <Image src={team.teamImage} alt={`${team.name} team image`} />
      </Photo>
      <Contents>
        <Title>{team.name}</Title>
        <Text>{team.description}</Text>
        <TeamMembers team={team} />
        <CloseButton aria-label="Close team details" onClick={onClose}>
          <XMarkIcon />
        </CloseButton>
      </Contents>
    </Container>
  );
}

export default TeamInfo;

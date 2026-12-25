import { Fragment } from 'react';
import { HistoricalEvent } from '@/lib/history';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { mobile } from '.';
import { XMarkIcon } from '@heroicons/react/24/outline';

const Backdrop = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #000000;
  opacity: 0.5;
  z-index: 100;
`;

const Panel = styled(motion.div)`
  position: fixed;
  inset: 5% 0 auto;
  margin-inline: auto;
  width: min(92%, 1120px);
  background: #151515;
  border-radius: 16px;
  z-index: 101;

  @media (max-width: 900px) {
    max-width: 620px;
  }
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  align-items: center;
  max-height: 90dvh;
  overflow: auto;
  overscroll-behavior: contain;
  border-radius: inherit;
  text-align: left;

  @media (max-width: 900px) {
    display: block;
  }
`;

const Image = styled(motion.img)`
  width: 100%;
  height: auto;
  max-height: 90dvh;
  object-fit: contain;
  border-radius: 16px;
`;

const Information = styled(motion.div)`
  padding: 20px 48px 20px 24px;
  @media (max-width: 900px) {
    padding-inline: 16px;
  }
`;

const Title = styled.h3`
  font-size: 32px;
  font-weight: 700;
  ${mobile} {
    font-size: 18px;
  }
`;

const Description = styled.p`
  color: #f0f0f0;
  font-size: 14px;
`;

const Featured = styled(motion.div)`
  padding: 0 24px 20px;
  @media (max-width: 900px) {
    padding-inline: 16px;
  }
`;

const FeaturedTitle = styled.p`
  font-weight: 700;
  font-size: 14px;
  opacity: 0.75;
  &:not(:first-child) {
    margin-top: 12px;
  }
  ${mobile} {
    font-size: 12px;
  }
`;

const FeaturedItem = styled.p`
  font-size: 15px;
  font-weight: 500;
`;

const CloseButton = styled(motion.button)`
  position: absolute;
  top: 8px;
  right: 8px;
  background: #151515;
  color: #ffffff;
  border: none;
  cursor: pointer;
  border-radius: 8px;

  &:hover {
    background-color: #202020;
  }

  &:active {
    background-color: #323232;
  }

  svg {
    width: 32px;
    height: 32px;
    stroke-width: 2px;
  }
`;

const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
  },
};

const backdropVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 0.5,
  },
};

const slideLeftVariants = {
  initial: { opacity: 0, x: -20 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.25,
    },
  },
};

const slideRightvariants = {
  initial: { opacity: 0, x: 20 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.25,
    },
  },
};

const closeButtonVariants = {
  initial: { opacity: 0, scale: 0.5 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      delay: 0.25,
    },
  },
};

interface PastDilloInfoProps {
  i: number;
  item: HistoricalEvent;
  onClose: () => void;
}

export default function PastDilloInfo({
  i,
  item,
  onClose,
}: PastDilloInfoProps) {
  return (
    <>
      <Backdrop
        variants={backdropVariants}
        initial="initial"
        animate="animate"
        exit="initial"
        onClick={() => onClose()}
      />
      <Panel
        variants={containerVariants}
        initial="initial"
        animate="animate"
        exit="initial"
      >
        <Content>
          <Image
            layoutId={`history-slide-${i}`}
            src={item.image}
            alt={`Dillo Day ${item.year}`}
          />
          <div>
            <Information
              variants={slideLeftVariants}
              initial="initial"
              animate="animate"
            >
              <Title>Dillo Day {item.year}</Title>
              <Description>{item.description}</Description>
            </Information>
            <Featured
              variants={slideRightvariants}
              initial="initial"
              animate="animate"
            >
              <FeaturedTitle>EVENT DATE</FeaturedTitle>
              <FeaturedItem>{item.date}</FeaturedItem>
              {item.artists?.map((stage, i) => (
                <Fragment key={`stage-${i}`}>
                  <FeaturedTitle>{stage.stage}</FeaturedTitle>
                  <FeaturedItem>{stage.names.join(' · ')}</FeaturedItem>
                </Fragment>
              ))}
            </Featured>
          </div>
        </Content>
        <CloseButton
          aria-label="Close lineup"
          variants={closeButtonVariants}
          initial="initial"
          animate="animate"
          onClick={() => onClose()}
        >
          <XMarkIcon />
        </CloseButton>
      </Panel>
    </>
  );
}

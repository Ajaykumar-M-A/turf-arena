import styled, { keyframes } from 'styled-components'

const rise = keyframes`
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

export const Wrap = styled.section`
  padding: clamp(44px, 7vw, 82px) clamp(18px, 5vw, 72px);
  background: #ffffff;
`

export const SectionHeader = styled.div`
  max-width: 720px;
  margin-bottom: 28px;

  span {
    color: #d46c25;
    font-size: 0.78rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h2 {
    margin: 10px 0 0;
    color: #172117;
    font-size: clamp(2rem, 4vw, 3.6rem);
    line-height: 1.05;
    letter-spacing: 0;
  }
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(280px, 0.85fr) minmax(0, 1fr);
  gap: 18px;
  align-items: stretch;

  > div:last-child {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  @media (max-width: 920px) {
    grid-template-columns: 1fr;

    > div:last-child {
      grid-template-columns: 1fr;
    }
  }
`

export const FacilityImage = styled.div`
  min-height: 430px;
  border-radius: 8px;
  background:
    linear-gradient(180deg, rgba(18, 32, 22, 0.05), rgba(18, 32, 22, 0.4)),
    url(${({ $image }) => $image}) center / cover;

  @media (max-width: 920px) {
    min-height: 320px;
  }
`

export const FacilityCard = styled.article`
  display: grid;
  align-content: start;
  gap: 12px;
  min-height: 190px;
  padding: 22px;
  border: 1px solid rgba(25, 82, 52, 0.12);
  border-radius: 8px;
  background: #f7faf3;
  animation: ${rise} 600ms ${({ $delay }) => $delay}ms ease both;

  strong {
    color: #172117;
    font-size: 1.08rem;
  }

  p {
    margin: 0;
    color: #5d6c60;
    line-height: 1.58;
  }
`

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
  background: #edf4e8;
`

export const SectionHeader = styled.div`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 28px;

  span {
    color: #d46c25;
    font-size: 0.78rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h2 {
    margin: 8px 0 0;
    color: #172117;
    font-size: clamp(2rem, 4vw, 3.4rem);
    line-height: 1.05;
    letter-spacing: 0;
  }

  p {
    max-width: 440px;
    margin: 0;
    color: #617063;
    line-height: 1.58;
  }

  @media (max-width: 760px) {
    display: block;

    p {
      margin-top: 12px;
    }
  }
`

export const TournamentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`

export const TournamentCard = styled.article`
  overflow: hidden;
  border: 1px solid rgba(25, 82, 52, 0.12);
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 16px 38px rgba(25, 82, 52, 0.1);
  animation: ${rise} 520ms ease both;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 22px 52px rgba(25, 82, 52, 0.14);
  }

  > div:last-child {
    padding: 20px;
  }

  h3 {
    margin: 0 0 8px;
    color: #172117;
    font-size: 1.22rem;
  }

  p {
    margin: 0 0 10px;
    color: #617063;
  }

  strong {
    display: block;
    margin-top: 12px;
    color: #d46c25;
  }
`

export const TournamentImage = styled.div`
  aspect-ratio: 16 / 10;
  background:
    linear-gradient(180deg, rgba(18, 32, 22, 0.02), rgba(18, 32, 22, 0.28)),
    url(${({ $image }) => $image}) center / cover;
`

export const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  span {
    padding: 8px 10px;
    border-radius: 8px;
    color: #195234;
    background: #eef6e8;
    font-size: 0.88rem;
    font-weight: 850;
  }
`

export const EntryButton = styled.button`
  width: 100%;
  min-height: 46px;
  margin-top: 18px;
  padding: 12px 14px;
  border: 0;
  border-radius: 8px;
  color: #ffffff;
  background: #195234;
  font-weight: 900;
  transition:
    transform 180ms ease,
    opacity 180ms ease,
    background 180ms ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    background: #123b25;
  }

  &:disabled {
    opacity: 0.62;
  }
`

export const TournamentNotice = styled.div`
  margin-bottom: 16px;
  padding: 14px 16px;
  border: 1px solid ${({ $error }) => ($error ? 'rgba(184, 69, 37, 0.24)' : 'rgba(25, 82, 52, 0.18)')};
  border-radius: 8px;
  color: ${({ $error }) => ($error ? '#9f361e' : '#195234')};
  background: ${({ $error }) => ($error ? '#fff0e8' : '#ffffff')};
  box-shadow: 0 12px 34px rgba(25, 82, 52, 0.08);
  font-weight: 850;
  animation: ${rise} 420ms ease both;
`

export const ClosedSection = styled.div`
  margin-top: clamp(42px, 6vw, 70px);
`

export const ClosedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  article {
    display: grid;
    gap: 10px;
    min-height: 190px;
    padding: 20px;
    border: 1px solid rgba(25, 82, 52, 0.12);
    border-radius: 8px;
    background: #ffffff;
    box-shadow: 0 16px 38px rgba(25, 82, 52, 0.1);
    animation: ${rise} 520ms ease both;
  }

  small {
    color: #d46c25;
    font-weight: 900;
  }

  h3 {
    margin: 0;
    color: #172117;
    font-size: 1.18rem;
  }

  p,
  span {
    margin: 0;
    color: #617063;
    line-height: 1.5;
  }

  strong {
    color: #195234;
  }

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`

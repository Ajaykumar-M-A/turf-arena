import styled, { keyframes } from 'styled-components'

const enter = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

export const AdminShell = styled.main`
  min-height: calc(100vh - 164px);
  padding: clamp(34px, 7vw, 82px) clamp(18px, 5vw, 72px);
  background:
    linear-gradient(135deg, rgba(25, 82, 52, 0.92), rgba(18, 32, 22, 0.94)),
    url('/images/foot4.jpeg') center / cover;
`

export const AdminHero = styled.section`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  max-width: 850px;
  margin-bottom: 22px;
  color: #ffffff;
  animation: ${enter} 520ms ease both;

  span {
    color: #f5b36e;
    font-size: 0.78rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h1 {
    margin: 10px 0 12px;
    font-size: clamp(2.5rem, 6vw, 5rem);
    line-height: 0.98;
    letter-spacing: 0;
  }

  p {
    max-width: 620px;
    margin: 0;
    color: rgba(255, 255, 255, 0.78);
    font-size: 1.08rem;
    line-height: 1.62;
  }

  @media (max-width: 760px) {
    align-items: flex-start;
    flex-direction: column;
  }
`

export const LogoutButton = styled.button`
  flex: 0 0 auto;
  min-height: 44px;
  padding: 11px 14px;
  border: 1px solid rgba(255, 255, 255, 0.32);
  border-radius: 8px;
  color: #122016;
  background: #ffffff;
  font-weight: 900;
  transition:
    transform 180ms ease,
    background 180ms ease;

  &:hover {
    transform: translateY(-1px);
    background: #eef6e8;
  }
`

export const Notice = styled.div`
  max-width: 920px;
  margin-bottom: 16px;
  padding: 14px 16px;
  border: 1px solid ${({ $error }) => ($error ? 'rgba(255, 190, 160, 0.42)' : 'rgba(255, 255, 255, 0.28)')};
  border-radius: 8px;
  color: ${({ $error }) => ($error ? '#ffd2c0' : '#e8ffe2')};
  background: ${({ $error }) => ($error ? 'rgba(113, 32, 14, 0.44)' : 'rgba(21, 84, 45, 0.52)')};
  font-weight: 850;
  backdrop-filter: blur(12px);
  animation: ${enter} 420ms ease both;
`

export const SectionTitle = styled.div`
  max-width: 920px;
  margin: 28px 0 14px;
  color: #ffffff;
  animation: ${enter} 520ms ease both;

  span {
    color: #f5b36e;
    font-size: 0.78rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h2 {
    margin: 8px 0 0;
    font-size: clamp(1.6rem, 4vw, 2.6rem);
    line-height: 1.06;
    letter-spacing: 0;
  }
`

export const EntryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`

export const EntryCard = styled.article`
  display: grid;
  gap: 8px;
  padding: 18px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 18px 44px rgba(4, 18, 10, 0.14);
  animation: ${enter} 520ms ease both;

  strong {
    color: #172117;
    font-size: 1.04rem;
  }

  p {
    margin: 0;
    color: #195234;
    font-weight: 850;
  }

  small {
    color: #617063;
    line-height: 1.45;
  }
`

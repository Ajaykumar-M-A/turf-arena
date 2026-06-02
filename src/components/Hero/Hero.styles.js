import styled, { keyframes } from 'styled-components'

const floatIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const pulse = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
`

export const HeroSection = styled.section`
  padding: clamp(34px, 7vw, 84px) clamp(18px, 5vw, 72px) clamp(30px, 6vw, 72px);
`

export const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(320px, 1fr);
  gap: clamp(28px, 5vw, 72px);
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

export const TextBlock = styled.div`
  animation: ${floatIn} 700ms ease both;

  h1 {
    max-width: 720px;
    margin: 14px 0 18px;
    color: #122016;
    font-size: clamp(2.55rem, 7vw, 5.9rem);
    line-height: 0.96;
    letter-spacing: 0;
  }

  p {
    max-width: 620px;
    margin: 0;
    color: #526155;
    font-size: clamp(1rem, 2vw, 1.2rem);
    line-height: 1.72;
  }
`

export const Kicker = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #d46c25;
  font-size: 0.82rem;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;

  &::before {
    content: '';
    width: 28px;
    height: 3px;
    background: #d46c25;
    border-radius: 999px;
  }
`

export const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;

  a {
    display: inline-flex;
    min-height: 48px;
    align-items: center;
    justify-content: center;
    padding: 12px 18px;
    border: 1px solid rgba(23, 33, 23, 0.14);
    border-radius: 8px;
    color: #172117;
    background: #ffffff;
    font-weight: 850;
    text-decoration: none;
    box-shadow: 0 12px 30px rgba(17, 48, 27, 0.09);
    transition:
      transform 180ms ease,
      box-shadow 180ms ease,
      background 180ms ease;
  }

  a:first-child {
    color: #ffffff;
    background: #195234;
  }

  a:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 34px rgba(17, 48, 27, 0.14);
  }
`

export const HeroStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  max-width: 640px;
  margin-top: 34px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const Stat = styled.div`
  padding: 16px;
  border: 1px solid rgba(25, 82, 52, 0.12);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.72);

  strong {
    display: block;
    color: #195234;
    font-size: 1.55rem;
    line-height: 1;
  }

  span {
    display: block;
    margin-top: 7px;
    color: #667268;
    font-size: 0.9rem;
  }
`

export const HeroImage = styled.div`
  position: relative;
  min-height: clamp(380px, 60vw, 650px);
  overflow: hidden;
  border-radius: 8px;
  background:
    linear-gradient(180deg, rgba(18, 32, 22, 0.08), rgba(18, 32, 22, 0.42)),
    url(${({ $image }) => $image}) center / cover;
  box-shadow: 0 28px 70px rgba(20, 46, 29, 0.22);
  animation: ${floatIn} 850ms 120ms ease both;

  &::before {
    content: '';
    position: absolute;
    inset: 18px;
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 8px;
  }
`

export const ImageBadge = styled.div`
  position: absolute;
  right: 24px;
  bottom: 24px;
  width: min(280px, calc(100% - 48px));
  padding: 18px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 8px;
  color: #ffffff;
  background: rgba(18, 32, 22, 0.72);
  backdrop-filter: blur(14px);
  animation: ${pulse} 4s ease-in-out infinite;

  strong,
  span {
    display: block;
  }

  strong {
    margin-bottom: 6px;
    font-size: 1rem;
  }

  span {
    color: rgba(255, 255, 255, 0.78);
    line-height: 1.45;
  }
`

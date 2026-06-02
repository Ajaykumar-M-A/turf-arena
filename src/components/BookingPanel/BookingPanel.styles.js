import styled, { keyframes } from 'styled-components'

const liftIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(22px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const shine = keyframes`
  0% {
    transform: translateX(-130%);
  }
  100% {
    transform: translateX(130%);
  }
`

export const Panel = styled.section`
  position: relative;
  display: grid;
  gap: 22px;
  overflow: hidden;
  padding: clamp(24px, 4vw, 34px);
  border: 1px solid rgba(255, 255, 255, 0.34);
  border-radius: 8px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(239, 248, 234, 0.98)),
    #ffffff;
  box-shadow: 0 26px 70px rgba(4, 18, 10, 0.22);
  animation: ${liftIn} 560ms ease both;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 42%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.42), transparent);
    animation: ${shine} 5s ease-in-out infinite;
    pointer-events: none;
  }

  > * {
    position: relative;
  }

  > div:first-child span {
    color: #d46c25;
    font-size: 0.78rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h2 {
    margin: 8px 0;
    color: #172117;
    font-size: clamp(1.8rem, 4vw, 2.9rem);
    line-height: 1.06;
    letter-spacing: 0;
  }

  p {
    margin: 0;
    color: #617063;
    line-height: 1.55;
  }
`

export const BookingForm = styled.form`
  display: grid;
  gap: 18px;
`

export const SportToggle = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;

  button {
    min-height: 48px;
    border: 1px solid rgba(25, 82, 52, 0.16);
    border-radius: 8px;
    color: #195234;
    background: #fbfdf8;
    font-weight: 900;
    transition:
      transform 180ms ease,
      background 180ms ease,
      color 180ms ease;
  }

  button.active,
  button:hover {
    color: #ffffff;
    background: #195234;
    transform: translateY(-1px);
  }
`

export const Field = styled.div`
  display: grid;
  gap: 8px;

  label {
    color: #344237;
    font-size: 0.9rem;
    font-weight: 800;
  }

  input,
  select {
    width: 100%;
    min-height: 48px;
    padding: 12px 13px;
    border: 1px solid rgba(25, 82, 52, 0.18);
    border-radius: 8px;
    color: #172117;
    background: #fbfdf8;
    outline: none;
    transition:
      border-color 180ms ease,
      box-shadow 180ms ease;
  }

  input:focus,
  select:focus {
    border-color: #195234;
    box-shadow: 0 0 0 4px rgba(25, 82, 52, 0.12);
  }
`

export const Hint = styled.p`
  margin: 0 0 8px;
  color: #344237;
  font-size: 0.9rem;
  font-weight: 800;
`

export const SlotGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  button {
    position: relative;
    min-height: 44px;
    border: 1px solid rgba(25, 82, 52, 0.16);
    border-radius: 8px;
    color: #344237;
    background: #fbfdf8;
    font-weight: 850;
    transition:
      transform 180ms ease,
      background 180ms ease,
      color 180ms ease;
  }

  button.unavailable {
    border-color: rgba(159, 54, 30, 0.26);
    color: #9f361e;
    background: #fff0e8;
  }

  button.unavailable::after {
    content: '';
    position: absolute;
    right: 8px;
    top: 8px;
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: #d46c25;
  }

  button.active,
  button:hover {
    color: #ffffff;
    background: #d46c25;
    transform: translateY(-1px);
  }

  button.active.unavailable,
  button.unavailable:hover {
    color: #ffffff;
    background: #9f361e;
  }
`

export const Availability = styled.div`
  padding: 12px 14px;
  border: 1px solid ${({ $unavailable }) => ($unavailable ? 'rgba(184, 69, 37, 0.24)' : 'rgba(25, 82, 52, 0.18)')};
  border-radius: 8px;
  color: ${({ $unavailable }) => ($unavailable ? '#9f361e' : '#195234')};
  background: ${({ $unavailable }) => ($unavailable ? '#fff0e8' : '#eef6e8')};
  font-weight: 800;
  line-height: 1.45;
`

export const SuggestionList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  button,
  span {
    min-height: 40px;
    padding: 10px 12px;
    border: 1px solid rgba(212, 108, 37, 0.22);
    border-radius: 8px;
    color: #9f4b16;
    background: #fff8ed;
    font-weight: 850;
  }
`

export const SubmitButton = styled.button`
  min-height: 50px;
  padding: 13px 18px;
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
    opacity: 0.55;
  }
`

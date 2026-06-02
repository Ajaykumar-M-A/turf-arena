import styled, { keyframes } from 'styled-components'

const rise = keyframes`
  from {
    opacity: 0;
    transform: translateY(22px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

export const LoginShell = styled.section`
  display: grid;
  min-height: 520px;
  place-items: center;
`

export const LoginCard = styled.article`
  display: grid;
  width: min(620px, 100%);
  gap: 22px;
  padding: clamp(24px, 4vw, 36px);
  border: 1px solid rgba(255, 255, 255, 0.34);
  border-radius: 8px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(239, 248, 234, 0.98)),
    #ffffff;
  box-shadow: 0 28px 80px rgba(4, 18, 10, 0.28);
  animation: ${rise} 520ms ease both;

  span {
    color: #d46c25;
    font-size: 0.78rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h2 {
    margin: 8px 0;
    color: #172117;
    font-size: clamp(1.9rem, 5vw, 3.3rem);
    line-height: 1.04;
    letter-spacing: 0;
  }

  p,
  small {
    margin: 0;
    color: #617063;
    line-height: 1.58;
  }

  small {
    padding: 12px;
    border-radius: 8px;
    background: #eef6e8;
    font-weight: 800;
  }
`

export const LoginForm = styled.form`
  display: grid;
  gap: 16px;

  > strong {
    color: #9f361e;
    font-size: 0.95rem;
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

  input {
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

  input:focus {
    border-color: #195234;
    box-shadow: 0 0 0 4px rgba(25, 82, 52, 0.12);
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
    background 180ms ease;

  &:hover {
    transform: translateY(-1px);
    background: #123b25;
  }
`

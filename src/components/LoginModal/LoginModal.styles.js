import styled, { keyframes } from 'styled-components'

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`

const popIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 18px;
  background: rgba(12, 22, 15, 0.66);
  backdrop-filter: blur(12px);
  animation: ${fadeIn} 180ms ease both;
`

export const ModalCard = styled.div`
  position: relative;
  display: grid;
  width: min(720px, 100%);
  gap: 22px;
  padding: clamp(22px, 4vw, 34px);
  border: 1px solid rgba(255, 255, 255, 0.38);
  border-radius: 8px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(243, 250, 236, 0.98)),
    #ffffff;
  box-shadow: 0 28px 80px rgba(4, 18, 10, 0.34);
  animation: ${popIn} 260ms ease both;

  span {
    color: #d46c25;
    font-size: 0.78rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h2 {
    margin: 8px 42px 8px 0;
    color: #172117;
    font-size: clamp(1.7rem, 4vw, 2.6rem);
    line-height: 1.04;
    letter-spacing: 0;
  }

  p {
    max-width: 560px;
    margin: 0;
    color: #617063;
    line-height: 1.6;
  }
`

export const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  display: grid;
  width: 38px;
  height: 38px;
  place-items: center;
  border: 1px solid rgba(25, 82, 52, 0.16);
  border-radius: 8px;
  color: #172117;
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

export const ModalForm = styled.form`
  display: grid;
  gap: 18px;
`

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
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
  justify-self: start;
  min-height: 48px;
  padding: 12px 18px;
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

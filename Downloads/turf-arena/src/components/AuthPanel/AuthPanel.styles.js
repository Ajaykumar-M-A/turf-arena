import styled from 'styled-components'

export const Panel = styled.section`
  display: grid;
  gap: 22px;
  padding: 24px;
  border: 1px solid rgba(25, 82, 52, 0.14);
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 16px 42px rgba(25, 82, 52, 0.08);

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
    font-size: 1.55rem;
  }

  p {
    margin: 0;
    color: #617063;
    line-height: 1.55;
  }
`

export const AuthForm = styled.form`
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

export const AccountBadge = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 14px;
  border: 1px solid rgba(25, 82, 52, 0.16);
  border-radius: 8px;
  background: #eef6e8;

  strong {
    color: #195234;
  }

  span {
    color: #526155;
  }
`

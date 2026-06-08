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

export const AdminList = styled.div`
  display: grid;
  gap: 12px;
  max-height: 540px;
  overflow: auto;
  padding-right: 4px;
`

export const AdminCard = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 16px;
  align-items: center;
  padding: 16px;
  border: 1px solid rgba(25, 82, 52, 0.12);
  border-radius: 8px;
  background: #fbfdf8;

  h3 {
    margin: 0 0 6px;
    color: #172117;
    font-size: 1rem;
  }

  p {
    margin: 0 0 6px;
    color: #344237;
    font-weight: 750;
  }

  small {
    color: #6a756c;
    line-height: 1.4;
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`

export const StatusRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;

  button {
    min-height: 38px;
    padding: 9px 11px;
    border: 1px solid rgba(25, 82, 52, 0.16);
    border-radius: 8px;
    color: #195234;
    background: #ffffff;
    font-size: 0.9rem;
    font-weight: 850;
  }

  button:first-of-type {
    color: #ffffff;
    background: #195234;
  }

  button:disabled {
    opacity: 0.5;
  }
`

export const Status = styled.span`
  display: inline-flex;
  min-height: 38px;
  align-items: center;
  padding: 9px 11px;
  border-radius: 8px;
  color: ${({ $status }) => ($status === 'confirmed' ? '#195234' : '#9f4b16')};
  background: ${({ $status }) => ($status === 'confirmed' ? '#eef6e8' : '#fff8ed')};
  font-size: 0.86rem;
  font-weight: 900;
  text-transform: capitalize;
`

export const EmptyState = styled.div`
  padding: 18px;
  border: 1px dashed rgba(25, 82, 52, 0.2);
  border-radius: 8px;
  color: #617063;
  background: #fbfdf8;
`

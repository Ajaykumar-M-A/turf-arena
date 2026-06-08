import styled from 'styled-components'

export const Card = styled.article`
  display: flex;
  min-height: 100%;
  flex-direction: column;
  justify-content: space-between;
  gap: 22px;
  padding: 24px;
  border: 1px solid ${({ $selected }) => ($selected ? '#195234' : 'rgba(25, 82, 52, 0.13)')};
  border-radius: 8px;
  background: ${({ $selected }) => ($selected ? '#eef6e8' : '#ffffff')};
  box-shadow: ${({ $selected }) =>
    $selected ? '0 20px 48px rgba(25, 82, 52, 0.17)' : '0 12px 32px rgba(25, 82, 52, 0.08)'};
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    border-color 180ms ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 22px 52px rgba(25, 82, 52, 0.15);
  }

  h3 {
    margin: 0 0 10px;
    color: #172117;
    font-size: 1.25rem;
  }
`

export const Summary = styled.p`
  margin: 0;
  color: #617063;
  line-height: 1.58;
`

export const Price = styled.div`
  strong {
    display: block;
    color: #195234;
    font-size: 2rem;
    line-height: 1;
  }

  span {
    display: block;
    margin-top: 7px;
    color: #69746b;
    font-size: 0.93rem;
  }
`

export const FeatureList = styled.ul`
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  color: #344237;
  list-style: none;

  li {
    display: flex;
    gap: 10px;
    line-height: 1.45;
  }

  li::before {
    content: '';
    flex: 0 0 8px;
    width: 8px;
    height: 8px;
    margin-top: 8px;
    border-radius: 999px;
    background: #d46c25;
  }
`

export const PlanButton = styled.button`
  min-height: 46px;
  padding: 12px 14px;
  border: 1px solid ${({ $selected }) => ($selected ? '#195234' : 'rgba(25, 82, 52, 0.18)')};
  border-radius: 8px;
  color: ${({ $selected }) => ($selected ? '#ffffff' : '#195234')};
  background: ${({ $selected }) => ($selected ? '#195234' : '#ffffff')};
  font-weight: 850;
  transition:
    transform 180ms ease,
    background 180ms ease;

  &:hover {
    transform: translateY(-1px);
    background: ${({ $selected }) => ($selected ? '#123b25' : '#f5faf1')};
  }
`

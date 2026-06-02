import styled from 'styled-components'

export const FooterBar = styled.footer`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 28px clamp(18px, 5vw, 72px);
  color: rgba(255, 255, 255, 0.82);
  background: #122016;

  strong {
    color: #ffffff;
    font-size: 1.05rem;
  }
`

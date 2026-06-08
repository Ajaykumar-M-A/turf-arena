import styled from 'styled-components'

export const HeaderBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 18px clamp(18px, 5vw, 72px);
  background: rgba(245, 247, 239, 0.88);
  border-bottom: 1px solid rgba(33, 51, 38, 0.1);
  backdrop-filter: blur(18px);

  @media (max-width: 820px) {
    align-items: flex-start;
    flex-direction: column;
  }
`

export const Logo = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #172117;
  font-weight: 900;
  letter-spacing: 0;
  text-decoration: none;
  white-space: nowrap;

  span {
    display: grid;
    width: 42px;
    height: 42px;
    place-items: center;
    color: #f7fbef;
    background: #195234;
    border-radius: 8px;
    font-size: 0.82rem;
  }
`

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;

  @media (max-width: 820px) {
    justify-content: flex-start;
    width: 100%;
  }
`

export const NavLink = styled.a`
  padding: 10px 12px;
  color: #304235;
  border-radius: 8px;
  font-size: 0.94rem;
  font-weight: 700;
  text-decoration: none;
  transition:
    color 180ms ease,
    background 180ms ease;

  &:hover {
    color: #0e2a1b;
    background: rgba(25, 82, 52, 0.09);
  }
`

export const PrimaryLink = styled(NavLink)`
  color: #f7fbef;
  background: #d46c25;

  &:hover {
    color: #ffffff;
    background: #b85618;
  }
`

export const PrimaryButton = styled.button`
  min-height: 40px;
  padding: 10px 14px;
  border: 0;
  border-radius: 8px;
  color: #ffffff;
  background: #195234;
  font-weight: 850;
  transition:
    transform 180ms ease,
    background 180ms ease;

  &:hover {
    transform: translateY(-1px);
    background: #123b25;
  }
`

export const AccountChip = styled.span`
  display: inline-flex;
  min-height: 40px;
  max-width: 180px;
  align-items: center;
  padding: 10px 12px;
  overflow: hidden;
  border: 1px solid rgba(25, 82, 52, 0.14);
  border-radius: 8px;
  color: #195234;
  background: #eef6e8;
  font-size: 0.9rem;
  font-weight: 900;
  text-overflow: ellipsis;
  white-space: nowrap;
`

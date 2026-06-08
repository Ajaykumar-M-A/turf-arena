import { AccountChip, HeaderBar, Logo, Nav, NavLink, PrimaryButton, PrimaryLink } from './Header.styles'

export function Header({ account, onLoginClick, onNavigate }) {
  function handleNavigate(event, path, hash) {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(path, hash)
  }

  return (
    <HeaderBar>
      <Logo href="/" aria-label="Dar um jeito home" onClick={(event) => handleNavigate(event, '/', 'home')}>
        <span>DUJ</span>
        Dar um jeito
      </Logo>

      <Nav aria-label="Primary navigation">
        <NavLink href="/#plans" onClick={(event) => handleNavigate(event, '/', 'plans')}>
          Plans
        </NavLink>
        <NavLink href="/#booking" onClick={(event) => handleNavigate(event, '/', 'booking')}>
          Booking
        </NavLink>
        <NavLink href="/#tournaments" onClick={(event) => handleNavigate(event, '/', 'tournaments')}>
          Tournaments
        </NavLink>
        <NavLink href="/admin" onClick={(event) => handleNavigate(event, '/admin')}>
          Admin
        </NavLink>
        {account ? (
          <AccountChip title={account.email}>{account.name}</AccountChip>
        ) : (
          <PrimaryButton type="button" onClick={onLoginClick}>
            Login
          </PrimaryButton>
        )}
        <PrimaryLink href="/#booking" onClick={(event) => handleNavigate(event, '/', 'booking')}>
          Book turf
        </PrimaryLink>
      </Nav>
    </HeaderBar>
  )
}

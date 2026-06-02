import {
  ActionRow,
  HeroGrid,
  HeroImage,
  HeroSection,
  HeroStats,
  ImageBadge,
  Kicker,
  Stat,
  TextBlock,
} from './Hero.styles'

export function Hero({ backgroundImage }) {
  return (
    <HeroSection id="home">
      <HeroGrid>
        <TextBlock>
          <Kicker>Football and cricket turf bookings</Kicker>
          <h1>Dar um jeito keeps your team on the turf.</h1>
          <p>
            Create an account, choose football or cricket, pick a date and time, and request
            monthly or yearly slots with instant availability guidance.
          </p>

          <ActionRow>
            <a href="#booking">Check slots</a>
            <a href="#tournaments">View tournaments</a>
          </ActionRow>

          <HeroStats aria-label="Turf highlights">
            <Stat>
              <strong>7</strong>
              <span>daily time slots</span>
            </Stat>
            <Stat>
              <strong>2</strong>
              <span>main sports</span>
            </Stat>
            <Stat>
              <strong>52</strong>
              <span>weekly yearly plays</span>
            </Stat>
          </HeroStats>
        </TextBlock>

        <HeroImage $image={backgroundImage} aria-label="Players on football turf">
          <ImageBadge>
            <strong>Live slot check</strong>
            <span>Unavailable times show smart suggestions.</span>
          </ImageBadge>
        </HeroImage>
      </HeroGrid>
    </HeroSection>
  )
}

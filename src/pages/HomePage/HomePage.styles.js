import styled from 'styled-components'

export const Main = styled.main`
  overflow: hidden;
`

export const Section = styled.section`
  padding: clamp(44px, 7vw, 82px) clamp(18px, 5vw, 72px);
`

export const SectionHeader = styled.div`
  display: grid;
  max-width: 760px;
  gap: 12px;
  margin-bottom: 28px;

  span {
    color: #d46c25;
    font-size: 0.78rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h2 {
    margin: 0;
    color: #172117;
    font-size: clamp(2rem, 4vw, 3.6rem);
    line-height: 1.05;
    letter-spacing: 0;
  }

  p {
    margin: 0;
    color: #617063;
    font-size: 1.04rem;
    line-height: 1.64;
  }
`

export const PlanGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`

export const SplitBand = styled.section`
  padding: clamp(44px, 7vw, 82px) clamp(18px, 5vw, 72px);
  background:
    linear-gradient(135deg, rgba(25, 82, 52, 0.92), rgba(18, 32, 22, 0.94)),
    url('/images/foot2.jpeg') center / cover;
`

export const BookingWrap = styled.div`
  width: min(920px, 100%);
  margin: 0 auto;
`

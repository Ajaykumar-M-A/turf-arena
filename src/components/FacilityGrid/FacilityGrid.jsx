import { FacilityCard, FacilityImage, Grid, SectionHeader, Wrap } from './FacilityGrid.styles'

export function FacilityGrid({ facilities, image }) {
  return (
    <Wrap id="facilities">
      <SectionHeader>
        <span>Facilities</span>
        <h2>Built for serious football and cricket sessions</h2>
      </SectionHeader>

      <Grid>
        <FacilityImage $image={image} aria-label="Floodlit turf facility" />
        <div>
          {facilities.map((facility, index) => (
            <FacilityCard key={facility.title} $delay={index * 80}>
              <strong>{facility.title}</strong>
              <p>{facility.detail}</p>
            </FacilityCard>
          ))}
        </div>
      </Grid>
    </Wrap>
  )
}

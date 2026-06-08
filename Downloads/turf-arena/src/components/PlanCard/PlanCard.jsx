import { Card, FeatureList, PlanButton, Price, Summary } from './PlanCard.styles'

export function PlanCard({ plan, isSelected, onSelect }) {
  return (
    <Card $selected={isSelected}>
      <div>
        <h3>{plan.title}</h3>
        <Summary>{plan.summary}</Summary>
      </div>

      <Price>
        <strong>{plan.price}</strong>
        <span>{plan.cadence}</span>
      </Price>

      <FeatureList>
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </FeatureList>

      <PlanButton type="button" $selected={isSelected} onClick={() => onSelect(plan.id)}>
        {isSelected ? 'Selected plan' : 'Choose plan'}
      </PlanButton>
    </Card>
  )
}

import {
  ActionRow,
  CloseButton,
  GatewayBox,
  ModalCard,
  Overlay,
  PaymentButton,
  SecondaryButton,
  SuccessMark,
} from './PaymentModal.styles'

export function PaymentModal({ isOpen, isProcessing, isSuccess, tournament, onClose, onConfirm }) {
  if (!isOpen || !tournament) return null

  return (
    <Overlay role="dialog" aria-modal="true" aria-labelledby="payment-title">
      <ModalCard>
        {!isProcessing && !isSuccess && (
          <CloseButton type="button" aria-label="Close payment modal" onClick={onClose}>
            x
          </CloseButton>
        )}

        {isSuccess ? (
          <>
            <SuccessMark aria-hidden="true">✓</SuccessMark>
            <div>
              <span>Payment successful</span>
              <h2 id="payment-title">Advance paid</h2>
              <p>
                Your dummy payment for {tournament.title} is complete. The admin dashboard now has
                this advance entry.
              </p>
            </div>
            <ActionRow>
              <PaymentButton type="button" onClick={onClose}>
                Done
              </PaymentButton>
            </ActionRow>
          </>
        ) : (
          <>
            <div>
              <span>Dummy payment gateway</span>
              <h2 id="payment-title">Pay tournament advance?</h2>
              <p>
                Are you sure you want to pay the {tournament.advance} advance for{' '}
                {tournament.title}? This uses demo payment content only.
              </p>
            </div>

            <GatewayBox>
              <div>
                <small>Merchant</small>
                <strong>Turf Arena</strong>
              </div>
              <div>
                <small>Amount</small>
                <strong>{tournament.advance}</strong>
              </div>
              <div>
                <small>Payment method</small>
                <strong>Demo UPI / Card</strong>
              </div>
              <div>
                <small>Status</small>
                <strong>{isProcessing ? 'Processing...' : 'Ready to pay'}</strong>
              </div>
            </GatewayBox>

            <ActionRow>
              <PaymentButton type="button" disabled={isProcessing} onClick={onConfirm}>
                {isProcessing ? 'Processing payment...' : `Pay ${tournament.advance} now`}
              </PaymentButton>
              <SecondaryButton type="button" disabled={isProcessing} onClick={onClose}>
                Cancel
              </SecondaryButton>
            </ActionRow>
          </>
        )}
      </ModalCard>
    </Overlay>
  )
}

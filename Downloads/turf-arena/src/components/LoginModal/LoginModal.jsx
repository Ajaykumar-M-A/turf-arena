import {
  CloseButton,
  Field,
  FormGrid,
  ModalCard,
  ModalForm,
  Overlay,
  SubmitButton,
} from './LoginModal.styles'

export function LoginModal({ isOpen, form, onChange, onClose, onSubmit }) {
  if (!isOpen) return null

  return (
    <Overlay role="dialog" aria-modal="true" aria-labelledby="login-title">
      <ModalCard>
        <CloseButton type="button" aria-label="Close login modal" onClick={onClose}>
          x
        </CloseButton>

        <div>
          <span>Login required</span>
          <h2 id="login-title">Create your booking account</h2>
          <p>Enter your name, email, and phone number once. Then you can confirm turf slots.</p>
        </div>

        <ModalForm onSubmit={onSubmit}>
          <FormGrid>
            <Field>
              <label htmlFor="modal-name">Team or user name</label>
              <input
                id="modal-name"
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Green Strikers"
                required
              />
            </Field>

            <Field>
              <label htmlFor="modal-email">Email</label>
              <input
                id="modal-email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="team@example.com"
                required
              />
            </Field>

            <Field>
              <label htmlFor="modal-phone">Phone</label>
              <input
                id="modal-phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={onChange}
                placeholder="+91 98765 43210"
                required
              />
            </Field>
          </FormGrid>

          <SubmitButton type="submit">Login and continue</SubmitButton>
        </ModalForm>
      </ModalCard>
    </Overlay>
  )
}

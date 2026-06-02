import {
  AccountBadge,
  AuthForm,
  Field,
  FormGrid,
  Panel,
  SubmitButton,
} from './AuthPanel.styles'

export function AuthPanel({ account, form, onChange, onSubmit }) {
  return (
    <Panel>
      <div>
        <span>Account</span>
        <h2>Create account and login</h2>
        <p>Teams only need a name, email, and phone number before requesting turf slots.</p>
      </div>

      {account ? (
        <AccountBadge>
          <strong>{account.name}</strong>
          <span>{account.email}</span>
          <span>{account.phone}</span>
        </AccountBadge>
      ) : (
        <AuthForm onSubmit={onSubmit}>
          <FormGrid>
            <Field>
              <label htmlFor="name">Team or user name</label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Green Strikers"
                required
              />
            </Field>

            <Field>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="team@example.com"
                required
              />
            </Field>

            <Field>
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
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
        </AuthForm>
      )}
    </Panel>
  )
}

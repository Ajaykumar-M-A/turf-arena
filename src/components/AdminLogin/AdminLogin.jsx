import { Field, LoginCard, LoginForm, LoginShell, SubmitButton } from './AdminLogin.styles'

export function AdminLogin({ credentials, error, onChange, onSubmit }) {
  return (
    <LoginShell>
      <LoginCard>
        <div>
          <span>Admin login</span>
          <h2>Confirm bookings securely</h2>
          <p>Use the demo admin account to review, confirm, or release slot requests.</p>
        </div>

        <LoginForm onSubmit={onSubmit}>
          <Field>
            <label htmlFor="admin-email">Admin email</label>
            <input
              id="admin-email"
              name="email"
              type="email"
              value={credentials.email}
              onChange={onChange}
              placeholder="admin@darumjeito.com"
              required
            />
          </Field>

          <Field>
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              name="password"
              type="password"
              value={credentials.password}
              onChange={onChange}
              placeholder="admin123"
              required
            />
          </Field>

          {error && <strong>{error}</strong>}

          <SubmitButton type="submit">Login as admin</SubmitButton>
        </LoginForm>

        <small>Demo credentials: admin@darumjeito.com / admin123</small>
      </LoginCard>
    </LoginShell>
  )
}

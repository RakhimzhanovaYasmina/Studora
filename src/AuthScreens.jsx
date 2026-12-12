import { useEffect, useState } from 'react'
import './App.css'
import brandBook from './assets/auth/brand-book.svg'
import loginAccents from './assets/auth/login-accents.svg'
import loginCalendar from './assets/auth/login-calendar.svg'
import loginAssignmentDocument from './assets/auth/login-assignment-document.svg'
import loginAssignmentCompleted from './assets/auth/login-assignment-completed.svg'
import loginMailIcon from './assets/auth/login-mail-icon.svg'
import loginPasswordVisibility from './assets/auth/login-password-visibility.svg'
import signupOrbitalLines from './assets/auth/signup-orbital-lines.svg'
import signupCalendar from './assets/auth/signup-calendar.svg'
import signupVioletTextbook from './assets/auth/signup-violet-textbook.svg'
import signupCreamTextbook from './assets/auth/signup-cream-textbook.svg'
import signupUpperTaskCard from './assets/auth/signup-upper-task-card.svg'
import signupLowerTaskCard from './assets/auth/signup-lower-task-card.svg'
import signupFloatingAccents from './assets/auth/signup-floating-accents.svg'
import signupCheckmark from './assets/auth/signup-checkmark.svg'
import signupFirstNameIcon from './assets/auth/signup-first-name.svg'
import signupLastNameIcon from './assets/auth/signup-last-name.svg'
import signupEmailIcon from './assets/auth/signup-email.svg'
import signupPasswordIcon from './assets/auth/signup-password.svg'
import signupPasswordVisibility from './assets/auth/signup-password-visibility.svg'
import signupArrow from './assets/auth/signup-arrow.svg'
import googleMark from './assets/auth/google-mark.svg'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function AuthBrand({ mode }) {
  if (mode === 'login') {
    return (
      <section className="auth-brand auth-brand-login">
        <div className="auth-brand-lockup">
          <span className="auth-logo-tile"><img src={brandBook} alt="" /></span>
          <strong>STUDORA</strong>
        </div>
        <div className="auth-brand-copy auth-brand-copy-login">
          <h1>Plan your<br />academic life</h1>
          <p>Organize assignments, deadlines and<br className="auth-desktop-break" /> your study progress in one place.</p>
        </div>
        <div className="login-illustration" aria-hidden="true">
          <img className="login-art-accents" src={loginAccents} alt="" />
          <img className="login-art-calendar" src={loginCalendar} alt="" />
          <img className="login-art-document" src={loginAssignmentDocument} alt="" />
          <img className="login-art-completed" src={loginAssignmentCompleted} alt="" />
        </div>
      </section>
    )
  }

  return (
    <section className="auth-brand auth-brand-signup">
      <div className="signup-orbitals" aria-hidden="true"><img src={signupOrbitalLines} alt="" /></div>
      <div className="auth-brand-lockup">
        <span className="auth-logo-tile"><img src={brandBook} alt="" /></span>
        <strong>STUDORA</strong>
      </div>
      <div className="signup-art" aria-hidden="true">
        <img className="signup-art-calendar" src={signupCalendar} alt="" />
        <img className="signup-art-violet-book" src={signupVioletTextbook} alt="" />
        <img className="signup-art-cream-book" src={signupCreamTextbook} alt="" />
        <img className="signup-art-upper-card" src={signupUpperTaskCard} alt="" />
        <img className="signup-art-lower-card" src={signupLowerTaskCard} alt="" />
        <img className="signup-art-accents" src={signupFloatingAccents} alt="" />
      </div>
      <div className="auth-brand-copy auth-brand-copy-signup">
        <p className="auth-eyebrow"><i /> THE STUDENT PLANNER</p>
        <h1>Your academic<br />journey starts here.</h1>
        <p className="signup-brand-description">Create your account and bring all your assignments,<br className="auth-desktop-break" /> deadlines and study goals together.</p>
      </div>
      <div className="signup-motivation">
        <span><img src={signupCheckmark} alt="" /></span>
        <p>One step closer to your goals!</p>
      </div>
    </section>
  )
}

function LoginScreen({ onNavigate, onSuccess }) {
  const [values, setValues] = useState({ email: '', password: '' })
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const update = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }))
    setError('')
    setMessage('')
  }

  const submit = (event) => {
    event.preventDefault()
    if (!values.email.trim() || !values.password) {
      setError('Enter your email address and password.')
      return
    }
    if (!emailPattern.test(values.email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    onSuccess({ email: values.email.trim() })
  }

  return (
    <main className="auth-page auth-login-page">
      <header className="auth-spec-header">
        <span className="auth-section-number">01</span>
        <div><h2>LOGIN &amp; SIGN UP</h2><p>Guest access · Account creation</p></div>
      </header>
      <div className="auth-login-card">
        <AuthBrand mode="login" />
        <section className="auth-login-panel">
          <div className="login-heading">
            <h2>Welcome back</h2>
            <p>Sign in to continue to your planner</p>
          </div>
          <form className="login-form" onSubmit={submit} noValidate>
            <label className="auth-field">
              <span>Email address</span>
              <span className="auth-input-shell">
                <img src={loginMailIcon} alt="" />
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="Enter email address..."
                  value={values.email}
                  onChange={(event) => update('email', event.target.value)}
                  aria-label="Email address"
                />
              </span>
            </label>
            <label className="auth-field">
              <span>Password</span>
              <span className="auth-input-shell">
                <input
                  type={passwordVisible ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter password..."
                  value={values.password}
                  onChange={(event) => update('password', event.target.value)}
                  aria-label="Password"
                />
                <button className="auth-visibility" type="button" aria-label={passwordVisible ? 'Hide password' : 'Show password'} onClick={() => setPasswordVisible((visible) => !visible)}>
                  <img src={loginPasswordVisibility} alt="" />
                </button>
              </span>
            </label>
            <button type="button" className="auth-forgot-link" onClick={() => setMessage('Password recovery is unavailable because no authentication service is connected.')}>Forgot password?</button>
            <button type="submit" className="auth-primary login-submit">Log In</button>
            {(error || message) && <p className={`auth-feedback ${error ? 'is-error' : ''}`} role={error ? 'alert' : 'status'}>{error || message}</p>}
          </form>
          <div className="login-account-prompt">
            <p>Don't have an account?</p>
            <button type="button" onClick={() => onNavigate('signup')}>Create account</button>
          </div>
          <div className="auth-divider" />
          <div className="login-signup-prompt">
            <h3>New to Studora?</h3>
            <p>Create an account to manage your academic tasks.</p>
            <button type="button" className="auth-outline" onClick={() => onNavigate('signup')}>Sign Up</button>
          </div>
        </section>
      </div>
      <p className="auth-demo-note">Preview access uses local form validation; no account service is connected.</p>
    </main>
  )
}

function passwordStrength(password) {
  if (!password) return 0
  const hasLength = password.length >= 8
  const variety = [/[a-z]/.test(password), /[A-Z]/.test(password), /\d/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length
  if (password.length >= 12 && variety >= 3) return 3
  if (hasLength && variety >= 2) return 2
  return 1
}

function SignupScreen({ onNavigate, onSuccess }) {
  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptedTerms: false,
  })
  const [passwordVisible, setPasswordVisible] = useState({ password: false, confirmPassword: false })
  const [errors, setErrors] = useState({})
  const strength = passwordStrength(values.password)

  const update = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!values.firstName.trim()) nextErrors.firstName = 'Enter your first name.'
    if (!values.lastName.trim()) nextErrors.lastName = 'Enter your last name.'
    if (!values.email.trim()) nextErrors.email = 'Enter your university email address.'
    else if (!emailPattern.test(values.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!values.password) nextErrors.password = 'Create a password.'
    else if (values.password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    if (!values.confirmPassword) nextErrors.confirmPassword = 'Confirm your password.'
    else if (values.password !== values.confirmPassword) nextErrors.confirmPassword = 'Passwords do not match.'
    if (!values.acceptedTerms) nextErrors.acceptedTerms = 'Accept the Terms of Service and Privacy Policy to continue.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    onSuccess({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
    })
  }

  return (
    <main className="auth-page auth-signup-page">
      <div className="auth-signup-layout">
        <AuthBrand mode="signup" />
        <section className="auth-registration-panel">
          <form className="auth-registration-card" onSubmit={submit} noValidate>
            <header className="registration-heading">
              <h1>Create your account</h1>
              <p>Join Studora and make studying more organized.</p>
            </header>
            <div className="registration-fields">
              <div className="auth-name-fields">
                <label className="auth-field">
                  <span>First Name <b>*</b></span>
                  <span className="auth-input-shell">
                    <img src={signupFirstNameIcon} alt="" />
                    <input autoComplete="given-name" placeholder="First name" value={values.firstName} onChange={(event) => update('firstName', event.target.value)} aria-label="First name" aria-invalid={Boolean(errors.firstName)} />
                  </span>
                  {errors.firstName && <small className="auth-field-error">{errors.firstName}</small>}
                </label>
                <label className="auth-field">
                  <span>Last Name <b>*</b></span>
                  <span className="auth-input-shell">
                    <img src={signupLastNameIcon} alt="" />
                    <input autoComplete="family-name" placeholder="Last name" value={values.lastName} onChange={(event) => update('lastName', event.target.value)} aria-label="Last name" aria-invalid={Boolean(errors.lastName)} />
                  </span>
                  {errors.lastName && <small className="auth-field-error">{errors.lastName}</small>}
                </label>
              </div>
              <label className="auth-field">
                <span>University Email Address <b>*</b></span>
                <span className="auth-input-shell">
                  <img src={signupEmailIcon} alt="" />
                  <input type="email" autoComplete="email" placeholder="you@university.edu" value={values.email} onChange={(event) => update('email', event.target.value)} aria-label="University email address" aria-invalid={Boolean(errors.email)} />
                </span>
                {errors.email && <small className="auth-field-error">{errors.email}</small>}
              </label>
              <label className="auth-field">
                <span>Password <b>*</b></span>
                <span className="auth-input-shell">
                  <img src={signupPasswordIcon} alt="" />
                  <input type={passwordVisible.password ? 'text' : 'password'} autoComplete="new-password" placeholder="Create a password" value={values.password} onChange={(event) => update('password', event.target.value)} aria-label="Password" aria-invalid={Boolean(errors.password)} />
                  <button className="auth-visibility" type="button" aria-label={passwordVisible.password ? 'Hide password' : 'Show password'} onClick={() => setPasswordVisible((current) => ({ ...current, password: !current.password }))}><img src={signupPasswordVisibility} alt="" /></button>
                </span>
                {errors.password && <small className="auth-field-error">{errors.password}</small>}
                <div className="password-strength" aria-label={`Password strength: ${['empty', 'weak', 'medium', 'strong'][strength]}`}>
                  <p>Password strength</p>
                  <div className="strength-levels">
                    {['Weak', 'Medium', 'Strong'].map((level, index) => (
                      <div className="strength-level" key={level}>
                        <span className={strength > index ? `filled strength-${strength}` : ''} />
                        <small>{level}</small>
                      </div>
                    ))}
                  </div>
                </div>
              </label>
              <label className="auth-field">
                <span>Confirm Password <b>*</b></span>
                <span className="auth-input-shell">
                  <img src={signupPasswordIcon} alt="" />
                  <input type={passwordVisible.confirmPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Re-enter your password" value={values.confirmPassword} onChange={(event) => update('confirmPassword', event.target.value)} aria-label="Confirm password" aria-invalid={Boolean(errors.confirmPassword)} />
                  <button className="auth-visibility" type="button" aria-label={passwordVisible.confirmPassword ? 'Hide confirmation password' : 'Show confirmation password'} onClick={() => setPasswordVisible((current) => ({ ...current, confirmPassword: !current.confirmPassword }))}><img src={signupPasswordVisibility} alt="" /></button>
                </span>
                {errors.confirmPassword && <small className="auth-field-error">{errors.confirmPassword}</small>}
              </label>
            </div>
            <div className="registration-actions">
              <div className="terms-row">
                <label className="terms-check">
                  <input type="checkbox" checked={values.acceptedTerms} onChange={(event) => update('acceptedTerms', event.target.checked)} aria-label="Accept Terms of Service and Privacy Policy" />
                  <span />
                </label>
                <p>I agree to the <span>Terms of Service</span> and <span>Privacy Policy</span>.</p>
              </div>
              {errors.acceptedTerms && <small className="auth-field-error terms-error" role="alert">{errors.acceptedTerms}</small>}
              <button type="submit" className="auth-primary create-account-button">Create Account <img src={signupArrow} alt="" /></button>
              <div className="registration-divider"><span />OR<span /></div>
              <button type="button" className="auth-google-button" disabled aria-label="Google sign-in unavailable" title="Google sign-in is not configured">
                <img src={googleMark} alt="" />
                <span>Google sign-in unavailable</span>
              </button>
            </div>
            <p className="registration-login-prompt">Already have an account? <button type="button" onClick={() => onNavigate('login')}>Log in</button></p>
          </form>
          <p className="auth-demo-note">Preview access uses local form validation; no account service is connected.</p>
        </section>
      </div>
    </main>
  )
}

export default function AuthScreens({ screen, onNavigate, onSuccess }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen])

  return screen === 'signup'
    ? <SignupScreen onNavigate={onNavigate} onSuccess={onSuccess} />
    : <LoginScreen onNavigate={onNavigate} onSuccess={onSuccess} />
}

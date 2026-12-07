import { useRef, useState } from 'react'
import { validateForm } from '../utils/validation.js'

const emptyForm = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  age: '',
  agree: false,
}

function RegistrationForm() {
  const [form, setForm] = useState(emptyForm)
  const [touched, setTouched] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [registeredName, setRegisteredName] = useState('')
  const nameRef = useRef(null)

  const errors = validateForm(form)
  const isValid = Object.keys(errors).length === 0

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setRegisteredName('')
    setForm((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function handleBlur(event) {
    setTouched((previous) => ({ ...previous, [event.target.name]: true }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const allTouched = Object.keys(form).reduce((result, key) => ({ ...result, [key]: true }), {})
    setTouched(allTouched)

    if (!isValid) {
      const firstInvalidField = Object.keys(errors)[0]
      document.querySelector(`[name="${firstInvalidField}"]`)?.focus()
      return
    }

    setRegisteredName(form.name.trim())
    setForm(emptyForm)
    setTouched({})
    setShowPassword(false)
    nameRef.current?.focus()
  }

  function renderError(field) {
    if (!touched[field] || !errors[field]) return null
    return <span className="field-error">{errors[field]}</span>
  }

  function fieldClass(field) {
    return touched[field] && errors[field] ? 'field invalid' : 'field'
  }

  return (
    <section className="section">
      <h2>Регистрация</h2>
      {registeredName && <p className="success">Готово, {registeredName}! Форма отправлена.</p>}

      <form className="registration-form" onSubmit={handleSubmit} noValidate>
        <label className="form-field">
          Имя
          <input autoFocus ref={nameRef} className={fieldClass('name')} name="name" value={form.name} onChange={handleChange} onBlur={handleBlur} />
          {renderError('name')}
        </label>

        <label className="form-field">
          Email
          <input className={fieldClass('email')} name="email" type="email" value={form.email} onChange={handleChange} onBlur={handleBlur} />
          {renderError('email')}
        </label>

        <label className="form-field">
          Пароль
          <span className="password-row">
            <input className={fieldClass('password')} name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={handleChange} onBlur={handleBlur} />
            <button type="button" className="small-button" onClick={() => setShowPassword((value) => !value)}>
              {showPassword ? 'Скрыть' : 'Показать'}
            </button>
          </span>
          {renderError('password')}
        </label>

        <label className="form-field">
          Повторите пароль
          <input className={fieldClass('confirmPassword')} name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} onBlur={handleBlur} />
          {renderError('confirmPassword')}
        </label>

        <label className="form-field">
          Возраст
          <input className={fieldClass('age')} name="age" type="number" value={form.age} onChange={handleChange} onBlur={handleBlur} />
          {renderError('age')}
        </label>

        <label className="agree-field">
          <input name="agree" type="checkbox" checked={form.agree} onChange={handleChange} onBlur={handleBlur} />
          Согласен с условиями
        </label>
        {renderError('agree')}

        <button className="submit-button" type="submit" disabled={!isValid}>Зарегистрироваться</button>
      </form>
    </section>
  )
}

export default RegistrationForm

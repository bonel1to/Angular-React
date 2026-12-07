export function validateForm(form) {
  const errors = {}

  if (form.name.trim().length < 2) {
    errors.name = 'Введите имя (не менее 2 символов)'
  }

  if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = 'Введите корректный email'
  }

  if (form.password.length < 6) {
    errors.password = 'Пароль должен содержать не менее 6 символов'
  }

  if (form.confirmPassword !== form.password || !form.confirmPassword) {
    errors.confirmPassword = 'Пароли должны совпадать'
  }

  const age = Number(form.age)
  if (!form.age || age < 18 || age > 120) {
    errors.age = 'Возраст должен быть от 18 до 120 лет'
  }

  if (!form.agree) {
    errors.agree = 'Нужно согласиться с условиями'
  }

  return errors
}

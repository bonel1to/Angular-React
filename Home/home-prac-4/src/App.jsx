import RegistrationForm from './components/RegistrationForm.jsx'
import UsersSection from './components/UsersSection.jsx'
import './App.css'

function App() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">Домашняя практика 4 · React</p>
        <h1>API и формы</h1>
        <p>Загрузка данных, состояние и проверка формы</p>
      </header>

      <UsersSection />
      <RegistrationForm />
    </main>
  )
}

export default App

import { useState } from 'react'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import StatCard from './components/StatCard.jsx'
import StudentList from './components/StudentList.jsx'
import { students } from './data/students.js'
import './App.css'

function App() {
  const [sortBy, setSortBy] = useState('name')
  const averageGpa = students.reduce((sum, student) => sum + student.gpa, 0) / students.length
  const youngestStudent = Math.min(...students.map((student) => student.age))
  const uniqueCities = new Set(students.map((student) => student.city)).size

  return (
    <main className="page">
      <Header />

      <section className="stats" aria-label="Статистика студентов">
        <StatCard label="Всего студентов" value={students.length} icon="👥" color="#e0f2fe" />
        <StatCard label="Средний балл" value={averageGpa.toFixed(2)} icon="⭐" color="#dcfce7" />
        <StatCard label="Самый младший возраст" value={`${youngestStudent} лет`} icon="🎓" color="#fef3c7" />
        <StatCard label="Городов" value={uniqueCities} icon="📍" color="#fce7f3" />
      </section>

      <section className="catalog">
        <div className="catalog-heading">
          <div>
            <p className="section-label">Список</p>
            <h2>Студенты</h2>
          </div>
          <label className="sort-control">
            Сортировать по
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="name">Имени</option>
              <option value="gpa">Среднему баллу</option>
              <option value="course">Курсу</option>
              <option value="age">Возрасту</option>
            </select>
          </label>
        </div>
        <StudentList students={students} sortBy={sortBy} />
      </section>

      <Footer />
    </main>
  )
}

export default App

import Avatar from './Avatar.jsx'
import Badge from './Badge.jsx'
import SkillsList from './SkillsList.jsx'

function StudentCard({ student }) {
  const { name, age, course, city, gpa, skills } = student

  return (
    <article className="student-card">
      <div className="student-heading">
        <Avatar name={name} />
        <div>
          <h3>{name}</h3>
          <Badge text={`${course} курс`} color={course >= 3 ? '#dcfce7' : '#fef3c7'} />
        </div>
      </div>

      <p><strong>Возраст:</strong> {age} лет</p>
      <p><strong>Город:</strong> {city}</p>
      <p><strong>Средний балл:</strong> {gpa.toFixed(1)} {gpa >= 4.5 && <span className="honor">🏆 Отличник</span>}</p>
      <SkillsList skills={skills} />
    </article>
  )
}

export default StudentCard

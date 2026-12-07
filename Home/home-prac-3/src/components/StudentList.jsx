import StudentCard from './StudentCard.jsx'

const sortFunctions = {
  name: (a, b) => a.name.localeCompare(b.name, 'ru'),
  gpa: (a, b) => b.gpa - a.gpa,
  course: (a, b) => a.course - b.course,
  age: (a, b) => a.age - b.age,
}

function StudentList({ students, sortBy = 'name' }) {
  if (students.length === 0) {
    return <p className="empty-message">Студентов пока нет.</p>
  }

  const sortedStudents = [...students].sort(sortFunctions[sortBy] ?? sortFunctions.name)

  return (
    <div className="student-list">
      {sortedStudents.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  )
}

export default StudentList

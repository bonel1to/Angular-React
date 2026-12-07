import Badge from './Badge.jsx'

function SkillsList({ skills }) {
  return (
    <div className="skills-block">
      <strong>Навыки:</strong>
      <div className="skills-list">
        {skills.map((skill) => (
          <Badge key={skill} text={skill} />
        ))}
      </div>
    </div>
  )
}

export default SkillsList

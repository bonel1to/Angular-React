function Avatar({ name }) {
  const imageUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=e0e7ff&color=3730a3&size=96`

  return <img className="avatar" src={imageUrl} alt={`Аватар: ${name}`} />
}

export default Avatar

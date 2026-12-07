import { useEffect, useState } from 'react'
import { getUserById, getUsers } from '../api.js'
import UserDetails from './UserDetails.jsx'
import UserList from './UserList.jsx'

function UsersSection() {
  const [users, setUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(true)
  const [usersError, setUsersError] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)
  const [userLoading, setUserLoading] = useState(false)
  const [userError, setUserError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadUsers() {
      setUsersLoading(true)
      setUsersError('')

      try {
        setUsers(await getUsers(controller.signal))
      } catch (error) {
        if (error.name !== 'AbortError') setUsersError(error.message)
      } finally {
        if (!controller.signal.aborted) setUsersLoading(false)
      }
    }

    loadUsers()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (selectedId === null) {
      setSelectedUser(null)
      return
    }

    const controller = new AbortController()
    setSelectedUser(null)
    setUserLoading(true)
    setUserError('')

    getUserById(selectedId, controller.signal)
      .then(setSelectedUser)
      .catch((error) => {
        if (error.name !== 'AbortError') setUserError(error.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setUserLoading(false)
      })

    return () => controller.abort()
  }, [selectedId])

  return (
    <section className="section">
      <h2>Пользователи</h2>
      <div className="users-layout">
        <UserList
          users={users}
          selectedId={selectedId}
          onSelect={setSelectedId}
          loading={usersLoading}
          error={usersError}
        />
        <UserDetails
          user={selectedUser}
          selectedId={selectedId}
          loading={userLoading}
          error={userError}
        />
      </div>
    </section>
  )
}

export default UsersSection

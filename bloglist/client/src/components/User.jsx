import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import usersService from '../services/users'

const User = () => {
  const [user, setUser] = useState(null)
  const { id } = useParams()

  useEffect(() => {
    usersService.getAll().then((users) => setUser(users.find((item) => item.id === id)))
  }, [id])

  if (!user) return <p>user not found</p>

  return (
    <div>
      <h2>{user.name || user.username}</h2>
      <h3>added blogs</h3>
      <ul>{user.blogs.map((blog) => <li key={blog.id}>{blog.title}</li>)}</ul>
    </div>
  )
}

export default User
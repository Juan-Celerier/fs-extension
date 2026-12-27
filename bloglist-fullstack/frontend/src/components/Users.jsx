import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import usersService from '../services/users'
import { DataTable } from '../StyledComponents'

const Users = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    usersService.getAll().then(setUsers)
  }, [])

  return (
    <div>
      <h2>users</h2>
      <DataTable>
        <thead>
          <tr><th>name</th><th>blogs created</th></tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td><Link to={`/users/${user.id}`}>{user.name || user.username}</Link></td>
              <td>{user.blogs.length}</td>
            </tr>
          ))}
        </tbody>
      </DataTable>
    </div>
  )
}

export default Users
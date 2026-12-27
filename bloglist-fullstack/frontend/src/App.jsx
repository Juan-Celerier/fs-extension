import { useEffect } from 'react'
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import BlogList from './components/BlogList'
import SingleBlog from './components/SingleBlog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'
import NotFound from './components/NotFound'
import Users from './components/Users'
import User from './components/User'
import loginService from './services/login'
import { Page, Navigation } from './StyledComponents'
import ErrorBoundary from './components/ErrorBoundary'
import { useNotificationActions } from './store/notificationStore'
import useBlogStore from './store/blogStore'
import useUserStore from './store/userStore'

const App = () => {
  const blogs = useBlogStore((state) => state.blogs)
  const initializeBlogs = useBlogStore((state) => state.initialize)
  const createBlog = useBlogStore((state) => state.createBlog)
  const user = useUserStore((state) => state.user)
  const initializeUser = useUserStore((state) => state.initialize)
  const loginUser = useUserStore((state) => state.login)
  const logoutUser = useUserStore((state) => state.logout)

  const navigate = useNavigate()
  const { showNotification } = useNotificationActions()

  useEffect(() => {
    initializeBlogs()
    initializeUser()
  }, [initializeBlogs, initializeUser])

  const handleLogin = async (event, credentials) => {
    event.preventDefault()
    try {
      const loggedUser = await loginService.login(credentials)
      loginUser(loggedUser)
      navigate('/')
    } catch {
      showNotification('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    logoutUser()
    navigate('/')
  }

  const handleCreateBlog = async (blogObject) => {
    try {
      const returnedBlog = await createBlog(blogObject)
      showNotification(`a new blog "${returnedBlog.title}" by ${returnedBlog.author} added`)
      navigate('/')
    } catch {
      showNotification('error creating blog', 'error')
    }
  }

  return (
    <Page>
      <Navigation>
        <Link to="/">blogs</Link>
        <Link to="/users">users</Link>
        {user
          ? <button onClick={handleLogout}>logout</button>
          : <Link to="/login">login</Link>
        }
        {user && <Link to="/create">new blog</Link>}
        {user && <span>{user.name} logged in</span>}
      </Navigation>
      <ErrorBoundary>
        <Notification />

        <Routes>
          <Route path="/" element={<BlogList blogs={blogs} />} />
          <Route path="/login" element={
            user
              ? <Navigate replace to="/" />
              : (
                <LoginForm handleLogin={handleLogin} />
              )
          } />
          <Route path="/blogs/:id" element={<SingleBlog />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
          <Route path="/create" element={
            user
              ? <BlogForm createBlog={handleCreateBlog} />
              : <Navigate replace to="/login" />
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Page>
  )
}

export default App
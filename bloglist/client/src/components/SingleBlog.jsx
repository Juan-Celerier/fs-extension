import { useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import { BlogCard, CommentInput, StyledButton } from '../StyledComponents'
import useBlogStore from '../store/blogStore'
import useUserStore from '../store/userStore'
import { useNotificationActions } from '../store/notificationStore'
import NotFound from './NotFound'

const SingleBlog = (props) => {
  const id = useParams().id
  const navigate = useNavigate()
  const storeBlogs = useBlogStore((state) => state.blogs)
  const likeBlog = useBlogStore((state) => state.likeBlog)
  const removeBlog = useBlogStore((state) => state.removeBlog)
  const addComment = useBlogStore((state) => state.addComment)
  const currentUser = useUserStore((state) => state.user)
  const { showNotification } = useNotificationActions()
  const [comment, setComment] = useState('')
  const blogs = props.blogs || storeBlogs
  const blog = blogs.find((b) => b.id === id)
  const effectiveUser =
    props.currentUser !== undefined ? props.currentUser : currentUser

  if (!blog) {
    return <NotFound />
  }

  const handleLike = async () => {
    try {
      await (props.updateBlog ? props.updateBlog(blog) : likeBlog(blog))
    } catch {
      showNotification('error updating blog', 'error')
    }
  }

  const handleDelete = () => {
    if (window.confirm(`Remove blog "${blog.title}" by ${blog.author}?`)) {
      const deletion = props.deleteBlog
        ? props.deleteBlog(blog)
        : removeBlog(blog)
      Promise.resolve(deletion).then(() => {
        showNotification(`blog "${blog.title}" removed`)
        navigate('/')
      })
    }
  }

  const showDeleteButton =
    effectiveUser && blog.user && effectiveUser.username === blog.user.username

  const submitComment = async (event) => {
    event.preventDefault()
    if (!comment.trim()) return
    try {
      await addComment(blog, comment)
      setComment('')
    } catch {
      showNotification('error adding comment', 'error')
    }
  }

  return (
    <BlogCard>
      <h2>
        {blog.title} {blog.author}
      </h2>
      <div>
        <a href={blog.url}>{blog.url}</a>
      </div>
      <div>
        likes {blog.likes}
        {effectiveUser && (
          <StyledButton onClick={handleLike}>like</StyledButton>
        )}
      </div>
      <div>added by {blog.user ? blog.user.name : ''}</div>
      {showDeleteButton && (
        <StyledButton onClick={handleDelete}>remove</StyledButton>
      )}
      <h3>comments</h3>
      <ul>
        {(blog.comments || []).map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
      <form onSubmit={submitComment}>
        <CommentInput
          value={comment}
          onChange={({ target }) => setComment(target.value)}
          placeholder="write a comment..."
          aria-label="comment"
        />
        <StyledButton type="submit">add comment</StyledButton>
      </form>
    </BlogCard>
  )
}

export default SingleBlog

import Blog from './Blog'

const BlogList = ({ blogs }) => {
  const blogsSortedByLikes = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <h2>blogs</h2>
      {blogsSortedByLikes.map((blog) => (
        <Blog key={blog.id} blog={blog} />
      ))}
    </div>
  )
}

export default BlogList

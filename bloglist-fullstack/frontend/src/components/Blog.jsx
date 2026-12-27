import { useState } from 'react'
import { BlogCard } from '../StyledComponents'

const Blog = ({ blog, updateBlog, currentUser }) => {
  const [detailsVisible, setDetailsVisible] = useState(false)

  return (
    <BlogCard>
      <div>
        <a href={`/blogs/${blog.id}`}>
          {blog.title} {blog.author}
        </a>
        <button onClick={() => setDetailsVisible(!detailsVisible)}>
          {detailsVisible ? 'hide' : 'view'}
        </button>
      </div>
      {detailsVisible && (
        <div>
          <div>{blog.url}</div>
          <div>
            likes {blog.likes}
            {currentUser && updateBlog && (
              <button onClick={() => updateBlog(blog)}>like</button>
            )}
          </div>
        </div>
      )}
    </BlogCard>
  )
}

export default Blog

import { create } from 'zustand'
import blogService from '../services/blogs'

const useBlogStore = create((set) => ({
  blogs: [],
  initialize: async () => {
    const blogs = await blogService.getAll()
    set({ blogs })
  },
  createBlog: async (blog) => {
    const returnedBlog = await blogService.create(blog)
    set((state) => ({ blogs: state.blogs.concat(returnedBlog) }))
    return returnedBlog
  },
  likeBlog: async (blog) => {
    const returnedBlog = await blogService.update(blog.id, {
      ...blog,
      likes: blog.likes + 1,
    })
    set((state) => ({
      blogs: state.blogs.map((item) => item.id === blog.id ? returnedBlog : item),
    }))
  },
  removeBlog: async (blog) => {
    await blogService.remove(blog.id)
    set((state) => ({ blogs: state.blogs.filter((item) => item.id !== blog.id) }))
  },
  addComment: async (blog, comment) => {
    const returnedBlog = await blogService.addComment(blog.id, comment)
    set((state) => ({
      blogs: state.blogs.map((item) => item.id === blog.id ? returnedBlog : item),
    }))
    return returnedBlog
  },
}))

export default useBlogStore
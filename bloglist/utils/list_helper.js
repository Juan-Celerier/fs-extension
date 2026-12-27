const dummy = (blogs) => 1

const totalLikes = (blogs) => blogs.reduce((sum, blog) => sum + blog.likes, 0)

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) return null
  const favorite = blogs.reduce((current, blog) => blog.likes > current.likes ? blog : current)
  return { title: favorite.title, author: favorite.author, likes: favorite.likes }
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) return null
  const counts = {}
  blogs.forEach((blog) => { counts[blog.author] = (counts[blog.author] || 0) + 1 })
  return Object.entries(counts).reduce((current, [author, count]) =>
    !current || count > current.blogs ? { author, blogs: count } : current, null)
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) return null
  const likes = {}
  blogs.forEach((blog) => { likes[blog.author] = (likes[blog.author] || 0) + blog.likes })
  return Object.entries(likes).reduce((current, [author, total]) =>
    !current || total > current.likes ? { author, likes: total } : current, null)
}

module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes }
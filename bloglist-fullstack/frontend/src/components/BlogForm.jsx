import { FormContainer, StyledInput, StyledButton } from '../StyledComponents'
import useField from '../hooks/useField'

const BlogForm = ({ createBlog }) => {
  const title = useField('text')
  const author = useField('text')
  const url = useField('text')
  const { reset: resetTitle, ...titleInput } = title
  const { reset: resetAuthor, ...authorInput } = author
  const { reset: resetUrl, ...urlInput } = url

  const addBlog = (event) => {
    event.preventDefault()
    createBlog({ title: title.value, author: author.value, url: url.value })
    resetTitle()
    resetAuthor()
    resetUrl()
  }

  return (
    <FormContainer>
      <h2>create new</h2>
      <form onSubmit={addBlog}>
        <div>
          title:
          <StyledInput
            {...titleInput}
            placeholder="blog title"
          />
        </div>
        <div>
          author:
          <StyledInput
            {...authorInput}
            placeholder="blog author"
          />
        </div>
        <div>
          url:
          <StyledInput
            {...urlInput}
            placeholder="blog url"
          />
        </div>
        <StyledButton type="submit">create</StyledButton>
      </form>
    </FormContainer>
  )
}

export default BlogForm

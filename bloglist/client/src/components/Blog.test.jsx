import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import Blog from './Blog'

describe('<Blog />', () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'Someone',
    url: 'http://example.com',
    likes: 5,
    user: { username: 'tester', name: 'Test User' },
  }

  test('renders title and author, but not url or likes by default', () => {
    render(<Blog blog={blog} currentUser={{ username: 'tester' }} />)

    screen.getByText('Component testing is done with react-testing-library', {
      exact: false,
    })
    screen.getByText('Someone', { exact: false })

    const url = screen.queryByText('http://example.com')
    expect(url).toBeNull()

    const likes = screen.queryByText('likes 5', { exact: false })
    expect(likes).toBeNull()
  })

  test('url and likes are shown when the view button is clicked', async () => {
    render(<Blog blog={blog} currentUser={{ username: 'tester' }} />)

    const user = userEvent.setup()
    const button = screen.getByText('view')
    await user.click(button)

    screen.getByText('http://example.com')
    screen.getByText('likes 5', { exact: false })
  })

  test('clicking the like button twice calls event handler twice', async () => {
    const mockHandler = vi.fn()

    render(
      <Blog
        blog={blog}
        updateBlog={mockHandler}
        currentUser={{ username: 'tester' }}
      />
    )

    const user = userEvent.setup()

    const viewButton = screen.getByText('view')
    await user.click(viewButton)

    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})

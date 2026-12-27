import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import SingleBlog from './SingleBlog'
import { describe, expect, test } from 'vitest'

const renderWithRouter = (blog, props = {}) => {
  return render(
    <MemoryRouter initialEntries={[`/blogs/${blog.id}`]}>
      <Routes>
        <Route
          path="/blogs/:id"
          element={<SingleBlog blogs={[blog]} {...props} />}
        />
      </Routes>
    </MemoryRouter>
  )
}
describe('<SingleBlog />', () => {
  const blog = {
    id: '1',
    title: 'Component testing is done with react-testing-library',
    author: 'Someone',
    url: 'http://example.com',
    likes: 5,
    user: { username: 'creator', name: 'Creator Name' },
  }

  test('shows blog info and likes to unauthenticated users, no buttons', () => {
    renderWithRouter(blog, { currentUser: null })

    screen.getByText('Component testing is done with react-testing-library', {
      exact: false,
    })
    screen.getByText('http://example.com')
    screen.getByText('likes 5', { exact: false })

    expect(screen.queryByText('like')).toBeNull()
    expect(screen.queryByText('remove')).toBeNull()
  })

  test('shows only the like button to logged in non-creator users', () => {
    renderWithRouter(blog, { currentUser: { username: 'someoneelse' } })

    screen.getByText('like')
    expect(screen.queryByText('remove')).toBeNull()
  })

  test('shows both like and remove buttons to the creator', () => {
    renderWithRouter(blog, { currentUser: { username: 'creator' } })

    screen.getByText('like')
    screen.getByText('remove')
  })
})

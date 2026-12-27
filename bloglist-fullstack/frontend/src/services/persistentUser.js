const storageKey = 'loggedBloglistUser'

const getUser = () => {
  if (typeof window === 'undefined') return null
  const userJSON = window.localStorage.getItem(storageKey)
  return userJSON ? JSON.parse(userJSON) : null
}

const saveUser = (user) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(storageKey, JSON.stringify(user))
}

const removeUser = () => {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(storageKey)
}

export default { getUser, saveUser, removeUser }
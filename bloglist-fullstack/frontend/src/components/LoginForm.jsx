import { FormContainer, StyledInput, StyledButton } from '../StyledComponents'
import useField from '../hooks/useField'

const LoginForm = ({ handleLogin }) => {
  const username = useField('text')
  const password = useField('password')
  const { reset: resetUsername, ...usernameInput } = username
  const { reset: resetPassword, ...passwordInput } = password

  const submit = (event) => {
    handleLogin(event, { username: username.value, password: password.value })
    resetUsername()
    resetPassword()
  }

  return <FormContainer>
    <h2>Log in to application</h2>
    <form onSubmit={submit}>
      <div>
        <label>
          username
          <StyledInput
            {...usernameInput}
          />
        </label>
      </div>
      <div>
        <label>
          password
          <StyledInput
            {...passwordInput}
          />
        </label>
      </div>
      <StyledButton type="submit">login</StyledButton>
    </form>
  </FormContainer>
}

export default LoginForm

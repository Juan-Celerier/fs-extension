import styled from 'styled-components'

export const Page = styled.div`
  padding: 1em;
  background: #fafafa;
  min-height: 100vh;
`

export const Navigation = styled.nav`
  background: #34495e;
  padding: 1em;
  display: flex;
  gap: 1em;
  align-items: center;

  a {
    color: white;
    text-decoration: none;
    font-weight: bold;
  }
`

export const StyledButton = styled.button`
  background: #2980b9;
  color: white;
  font-size: 1em;
  padding: 0.5em 1em;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background: #1f6391;
  }
`

export const StyledInput = styled.input`
  margin: 0.25em 0;
  padding: 0.4em;
  width: 250px;
`

export const FormContainer = styled.div`
  background: white;
  padding: 1.5em;
  border-radius: 8px;
  max-width: 400px;
  margin-top: 1em;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
`

export const BlogCard = styled.div`
  background: white;
  padding: 1em;
  margin-bottom: 0.5em;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  a {
    color: #2980b9;
    text-decoration: none;
    font-weight: 500;
  }
`

export const DataTable = styled.table`
  background: white;
  border-collapse: collapse;
  margin-top: 1em;

  th,
  td {
    border-bottom: 1px solid #dfe6e9;
    padding: 0.75em 1em;
    text-align: left;
  }

  th {
    background: #ecf0f1;
  }

  a {
    color: #2980b9;
    text-decoration: none;
  }
`

export const CommentInput = styled.input`
  margin-right: 0.5em;
  padding: 0.4em;
  width: min(300px, 70vw);
`

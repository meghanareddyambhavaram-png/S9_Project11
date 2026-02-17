import React, { useState } from 'react'

const Registration = () => {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isValid, setIsValid] = useState(false)

  const btnSubmitClick = () => {
    alert("Hii I am button SUBMIT")
  }

  const btnResetClick = () => {
    setUsername("")
    setPassword("")
    setConfirmPassword("")
    setIsValid(false)
  }

  const validateForm = (user, pass, confirmPass) => {
    if (user.length >= 8 && pass !== "" && pass === confirmPass) {
      setIsValid(true)
    } else {
      setIsValid(false)
    }
  }

  return (
    <div>
      <table border="2">
        <tbody>
          <tr>
            <td><h5>Registration</h5></td>
          </tr>

          <tr>
            <td>
              <input
                type="text"
                placeholder="Enter user name"
                value={username}
                onChange={(e) => {
                  const value = e.target.value
                  setUsername(value)
                  validateForm(value, password, confirmPassword)
                }}
              />
            </td>
          </tr>

          <tr>
            <td>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  const value = e.target.value
                  setPassword(value)
                  validateForm(username, value, confirmPassword)
                }}
              />
            </td>
          </tr>

          <tr>
            <td>
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => {
                  const value = e.target.value
                  setConfirmPassword(value)
                  validateForm(username, password, value)
                }}
              />
            </td>
          </tr>

          <tr>
            <td>
              <input type="email" placeholder="Enter the mail id" />
            </td>
          </tr>

          <tr>
            <td>
              <button disabled={!isValid} onClick={btnSubmitClick}>
                Submit
              </button>
              &nbsp;
              <button onClick={btnResetClick}>Reset</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Registration

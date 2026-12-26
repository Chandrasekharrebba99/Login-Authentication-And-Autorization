// Write your JS code here
import {Component} from 'react'
import Cookies from 'js-cookie'

class Login extends Component {
  state = {loading: false, error: ''}

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
      path: '/',
    })
    history.replace('/')
  }

  onLogin = async () => {
    if (this.state.loading) return
    this.setState({loading: true, error: ''})
    const userDetails = {username: 'rahul', password: 'rahul@2021'}
    try {
      const response = await fetch('https://apis.ccbp.in/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(userDetails),
      })
      const data = await response.json()
      if (response.ok && typeof data.jwt_token === 'string' && data.jwt_token) {
        this.onSubmitSuccess(data.jwt_token)
        return
      }
      this.setState({loading: false, error: data.error_msg || 'Login failed. Please try again.'})
    } catch {
      this.setState({loading: false, error: 'Could not log in. Please try again.'})
    }
  }

  render() {
    const {loading, error} = this.state
    return (
      <div>
        <h1>Please Login</h1>
        <button type="button" onClick={this.onLogin} disabled={loading}>
          {loading ? 'Logging in...' : 'Log in with sample credentials'}
        </button>
        {error && <p role="alert">{error}</p>}
      </div>
    )
  }
}

export default Login

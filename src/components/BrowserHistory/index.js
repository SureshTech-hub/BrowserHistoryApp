import {Component} from 'react'
import './index.css'

const initialHistoryList = [
  {
    id: 0,
    timeAccessed: '07:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/instagram-img.png',
    title: 'Instagram',
    domainUrl: 'instagram.com',
  },
  {
    id: 1,
    timeAccessed: '05:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/twitter-img.png',
    title: 'Twitter. It’s what’s happening / Twitter',
    domainUrl: 'twitter.com',
  },
  {
    id: 2,
    timeAccessed: '04:35 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/facebook-img.png',
    title: 'Facebook – log in or sign up',
    domainUrl: 'facebook.com',
  },
  {
    id: 3,
    timeAccessed: '04:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/linkedin-img.png',
    title: 'LinkedIn: Log In or Sign Up',
    domainUrl: 'linkedin.com',
  },
  {
    id: 4,
    timeAccessed: '04:00 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/hashnode-img.png',
    title: 'Hashnode: Everything you need to start blogging as a developer!',
    domainUrl: 'hashnode.com',
  },
  {
    id: 5,
    timeAccessed: '03:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/github-img.png',
    title: 'GitHub: Where the world builds software · GitHub',
    domainUrl: 'github.com',
  },

  {
    id: 6,
    timeAccessed: '02:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/react-img.png',
    title: 'React – A JavaScript library for building user interfaces',
    domainUrl: 'reactjs.org',
  },
  {
    id: 7,
    timeAccessed: '01:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/stackoverflow-img.png',
    title: 'Stack Overflow - Where Developers Learn, Share, & Build Careers',
    domainUrl: 'stackoverflow.com',
  },

  {
    id: 8,
    timeAccessed: '09:25 AM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/gmail-img.png',
    title: 'Gmail',
    domainUrl: 'mail.google.com',
  },
  {
    id: 9,
    timeAccessed: '09:00 AM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/google-img.png',
    title: 'Google',
    domainUrl: 'google.com',
  },
]

// Replace your code here
class BrowserHistory extends Component {
  state = {
    searchInput: '',
    browserHistoryList: initialHistoryList,
  }

  onSearching = event => {
    this.setState({searchInput: event.target.value})
  }

  onClicking = id => {
    const {browserHistoryList} = this.state
    const filteredData = browserHistoryList.filter(
      eachData => eachData.id !== id,
    )
    this.setState({browserHistoryList: filteredData})
  }

  render() {
    const {searchInput, browserHistoryList} = this.state
    const searchRelatedData = browserHistoryList.filter(eachHistory =>
      eachHistory.title.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div>
        <div className="browserHistory-top-section">
          <img
            src="https://assets.ccbp.in/frontend/react-js/history-website-logo-img.png"
            alt="app logo"
            className="history-logo"
          />
          <div className="search-bar-items">
            <div className="search-image-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/search-img.png"
                alt="search"
              />
            </div>
            <input
              type="search"
              className="search-bar"
              placeholder="Search history"
              onChange={this.onSearching}
              value={searchInput}
            />
          </div>
        </div>
        <div className="browserHistory-bottom-section">
          {searchRelatedData.length === 0 && (
            <p className="no-history-text">There is no history to show</p>
          )}
          <ul>
            {searchRelatedData.length > 0 &&
              searchRelatedData.map(eachItem => {
                const {timeAccessed, logoUrl, title, domainUrl, id} = eachItem
                return (
                  <li key={id} className="browser-list-item">
                    <div className="app-details">
                      <p className="history-time">{timeAccessed}</p>
                      <img
                        src={logoUrl}
                        alt="domain logo"
                        className="logo-icon"
                      />
                      <p className="app-name">{title}</p>
                      <p className="domain-url">{domainUrl}</p>
                    </div>
                    <button
                      data-testid="delete"
                      type="button"
                      className="delete-button"
                      onClick={() => this.onClicking(id)}
                    >
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
                        alt="delete"
                        className="delete-icon"
                      />
                    </button>
                  </li>
                )
              })}
          </ul>
        </div>
      </div>
    )
  }
}

export default BrowserHistory

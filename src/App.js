import {Component} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'
import 'reactjs-popup/dist/index.css'
import './App.css'

const choicesList = [
  {
    id: 'ROCK',
    name: 'Rock',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    name: 'Scissors',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    name: 'Paper',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]

class App extends Component {
  state = {
    score: 0,
    playerChoice: null,
    computerChoice: null,
    resultMessage: '',
  }

  getRandomChoice = () =>
    choicesList[Math.floor(Math.random() * choicesList.length)]

  determineResult = (playerChoice, computerChoice) => {
    if (playerChoice.id === computerChoice.id) return 'IT IS DRAW'
    if (
      (playerChoice.id === 'ROCK' && computerChoice.id === 'SCISSORS') ||
      (playerChoice.id === 'SCISSORS' && computerChoice.id === 'PAPER') ||
      (playerChoice.id === 'PAPER' && computerChoice.id === 'ROCK')
    )
      return 'YOU WON'
    return 'YOU LOSE'
  }

  onClickChoice = playerChoice => {
    const computerChoice = this.getRandomChoice()
    const resultMessage = this.determineResult(playerChoice, computerChoice)
    this.setState(prev => ({
      playerChoice,
      computerChoice,
      resultMessage,
      score:
        resultMessage === 'YOU WON'
          ? prev.score + 1
          : resultMessage === 'YOU LOSE'
          ? prev.score - 1
          : prev.score,
    }))
  }

  restartGame = () => {
    this.setState({playerChoice: null, computerChoice: null, resultMessage: ''})
  }

  render() {
    const {score, playerChoice, computerChoice, resultMessage} = this.state

    return (
      <div className="app-container">
        {/* Header with white border */}
        <div className="header">
          <h1 className="title">Rock Paper Scissors</h1>
          <div className="score-container">
            <p>Score</p>
            <p className="score-value">{score}</p>
          </div>
        </div>

        {/* Playing View */}
        {!playerChoice ? (
          <div className="choices-container">
            <div className="top-choice">
              <div className="choice-card">
                <button
                  onClick={() => this.onClickChoice(choicesList[0])}
                  data-testid="rockButton"
                  className="choice-button"
                >
                  <img
                    src={choicesList[0].imageUrl}
                    alt="Rock"
                    className="choice-img"
                  />
                </button>
                <p className="choice-text">{choicesList[0].name}</p>
              </div>
            </div>
            <div className="bottom-choices">
              {choicesList.slice(1).map(each => (
                <div className="choice-card" key={each.id}>
                  <button
                    onClick={() => this.onClickChoice(each)}
                    data-testid={`${each.id.toLowerCase()}Button`}
                    className="choice-button"
                  >
                    <img
                      src={each.imageUrl}
                      alt={each.name}
                      className="choice-img"
                    />
                  </button>
                  <p className="choice-text">{each.name}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Result View */
          <div className="result-view">
            <div className="result-choices">
              <div className="choice-result">
                <p>You</p>
                <img
                  src={playerChoice.imageUrl}
                  alt="your choice"
                  className="choice-img"
                />
              </div>
              <div className="choice-result">
                <p>Opponent</p>
                <img
                  src={computerChoice.imageUrl}
                  alt="opponent choice"
                  className="choice-img"
                />
              </div>
            </div>
            <h2 className="result-message">{resultMessage}</h2>
            <button
              onClick={this.restartGame}
              className="play-again-btn"
              data-testid="playAgainButton"
            >
              Play Again
            </button>
          </div>
        )}

        {/* Rules Popup */}
        <Popup
          trigger={
            <button className="rules-btn" data-testid="rulesButton">
              Rules
            </button>
          }
          modal
          nested
        >
          {close => (
            <div className="rules-popup">
              <button className="close-btn" onClick={close}>
                <RiCloseLine size={24} />
              </button>
              <img
                src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                alt="rules"
                className="rules-img"
              />
            </div>
          )}
        </Popup>
      </div>
    )
  }
}

export default App

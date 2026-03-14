import './index.css'

const WinOrLoseCard = props => {
  const {isWon, score, playAgain} = props

  const imageUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  const resultText = isWon ? 'You Won' : 'You Lose'

  return (
    <div className="result-card">
      <div>
        <h1>{resultText}</h1>
        <p>Best Score</p>
        <p className="score">{score}/12</p>

        <button type="button" className="play-btn" onClick={playAgain}>
          Play Again
        </button>
      </div>

      <img src={imageUrl} alt="win or lose" className="result-img" />
    </div>
  )
}

export default WinOrLoseCard

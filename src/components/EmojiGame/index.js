import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'

import './index.css'

class EmojiGame extends Component {
  state = {
    clickedEmojis: [],
    score: 0,
    topScore: 0,
    isGameOver: false,
    isWon: false,
  }

  shuffleList = list => list.sort(() => Math.random() - 0.5)

  onEmojiClick = id => {
    const {clickedEmojis, score, topScore} = this.state
    const {emojisList} = this.props

    if (clickedEmojis.includes(id)) {
      const newTop = score > topScore ? score : topScore

      this.setState({
        isGameOver: true,
        topScore: newTop,
        isWon: false,
      })
    } else {
      const newScore = score + 1

      if (newScore === emojisList.length) {
        const newTop = newScore > topScore ? newScore : topScore

        this.setState({
          score: newScore,
          topScore: newTop,
          isGameOver: true,
          isWon: true,
        })
      } else {
        this.setState(prevState => ({
          clickedEmojis: [...prevState.clickedEmojis, id],
          score: prevState.score + 1,
        }))
      }
    }
  }

  resetGame = () => {
    this.setState({
      clickedEmojis: [],
      score: 0,
      isGameOver: false,
      isWon: false,
    })
  }

  render() {
    const {emojisList} = this.props
    const {score, topScore, isGameOver, isWon} = this.state

    const shuffledList = this.shuffleList([...emojisList])

    return (
      <div className="app-container">
        <NavBar score={score} topScore={topScore} isGameOver={isGameOver} />

        <div className="game-container">
          {isGameOver ? (
            <WinOrLoseCard
              isWon={isWon}
              score={score}
              playAgain={this.resetGame}
            />
          ) : (
            <ul className="emoji-list">
              {shuffledList.map(each => (
                <EmojiCard
                  key={each.id}
                  emojiDetails={each}
                  onEmojiClick={this.onEmojiClick}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default EmojiGame

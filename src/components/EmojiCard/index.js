import './index.css'

const EmojiCard = props => {
  const {emojiDetails, onEmojiClick} = props
  const {id, emojiName, emojiUrl} = emojiDetails

  const onClickEmoji = () => {
    onEmojiClick(id)
  }

  return (
    <li className="emoji-card">
      <button className="emoji-button" onClick={onClickEmoji} type="button">
        <img src={emojiUrl} alt={emojiName} className="emoji-img" />
      </button>
    </li>
  )
}

export default EmojiCard

import styles from './ChatMessage.module.css'

export default function ChatMessage({ message }) {
  const isUser = message.role === 'user'

  return (
    <div className={`${styles.wrapper} ${isUser ? styles.userWrapper : styles.assistantWrapper}`}>
      {!isUser && (
        <div className={styles.label}>TECHNOSSUS AI</div>
      )}
      <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.assistantBubble}`}>
        {message.content.split('\n').map((line, i) => (
          line ? <p key={i} className={styles.line}>{line}</p> : <br key={i} />
        ))}
      </div>
    </div>
  )
}

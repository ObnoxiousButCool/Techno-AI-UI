import styles from './SuggestedQuestions.module.css'

const QUESTIONS = [
  'What services does Technossus offer?',
  'Tell me about Technossus case studies.',
  'What industries does Technossus serve?',
  'How can I contact Technossus?',
]

export default function SuggestedQuestions({ onSelect }) {
  return (
    <div className={styles.container}>
      <p className={styles.hint}>Try asking</p>
      <div className={styles.pills}>
        {QUESTIONS.map((q) => (
          <button key={q} className={styles.pill} onClick={() => onSelect(q)}>
            {q}
          </button>
        ))}
      </div>
    </div>
  )
}

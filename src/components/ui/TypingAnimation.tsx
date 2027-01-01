import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './TypingAnimation.css'

interface TypingAnimationProps {
  /** Stays in place in front of the words, such as "A" */
  prefix: string
  words: readonly string[]
  typingSpeed?: number
  deletingSpeed?: number
  delayBetweenWords?: number
}

/** Types out one word after another, over and over. */
export default function TypingAnimation({
  prefix,
  words,
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetweenWords = 2000,
}: TypingAnimationProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return

    const currentWord = words[currentWordIndex]

    if (!isDeleting && currentText === currentWord) {
      const pause = setTimeout(() => setIsDeleting(true), delayBetweenWords)
      return () => clearTimeout(pause)
    }

    if (isDeleting && currentText === '') {
      const next = setTimeout(() => {
        setIsDeleting(false)
        setCurrentWordIndex((prev) => (prev + 1) % words.length)
      }, typingSpeed)
      return () => clearTimeout(next)
    }

    const timeout = setTimeout(
      () => {
        setCurrentText((prev) => {
          if (isDeleting) {
            return currentWord.substring(0, prev.length - 1)
          } else {
            return currentWord.substring(0, prev.length + 1)
          }
        })
      },
      isDeleting ? deletingSpeed : typingSpeed,
    )

    return () => clearTimeout(timeout)
  }, [
    reducedMotion,
    currentText,
    currentWordIndex,
    isDeleting,
    words,
    typingSpeed,
    deletingSpeed,
    delayBetweenWords,
  ])

  return (
    <span className="typing-animation">
      {/* Screen readers get all the words at once */}
      <span className="visually-hidden">{`${prefix} ${words.join(', ')}`}</span>

      <span aria-hidden="true">
        <span className="typing-text">
          {prefix} {reducedMotion ? words.join(' / ') : currentText}
          {!reducedMotion && <span className="typing-cursor">|</span>}
        </span>
      </span>
    </span>
  )
}

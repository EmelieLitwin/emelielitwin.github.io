import { useEffect, useState } from 'react'
import './TypingAnimation.css'

interface TypingAnimationProps {
  words: readonly string[]
  prefix?: string
  typingSpeed?: number
  deletingSpeed?: number
  delayBetweenWords?: number
}

export default function TypingAnimation({
  words,
  prefix = '',
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetweenWords = 2000
}: TypingAnimationProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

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
      isDeleting ? deletingSpeed : typingSpeed
    )

    return () => clearTimeout(timeout)
  }, [reducedMotion, currentText, currentWordIndex, isDeleting, words, typingSpeed, deletingSpeed, delayBetweenWords])

  const fullText = prefix ? `${prefix} ${words.join(', ')}` : words.join(', ')

  return (
    <span className="typing-animation">
      {/* Visually hidden text for screen readers with full context */}
      <span className="visually-hidden">{fullText}</span>
      
      {/* Visual presentation with animation (hidden from screen readers) */}
      <span aria-hidden="true">
        {prefix && <span className="typing-prefix">{prefix} </span>}
        <span className="typing-text">
          {/* The zero-width space keeps the line height when the word is erased */}
          {reducedMotion ? words.join(' / ') : currentText || '\u200B'}
          {!reducedMotion && (
            <span className="typing-cursor">|</span>
          )}
        </span>
      </span>
    </span>
  )
}

import { useEffect, useState } from 'react'

interface UseTypingAnimationProps {
  texts: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseTime?: number
}

interface UseTypingAnimationReturn {
  displayText: string
}

export function useTypingAnimation({
  texts,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseTime = 1800,
}: UseTypingAnimationProps): UseTypingAnimationReturn {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!texts.length) return

    const currentText = texts[currentIndex]
    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        const nextText = currentText.slice(0, displayText.length + 1)
        setDisplayText(nextText)
        if (nextText === currentText) {
          window.setTimeout(() => setIsDeleting(true), pauseTime)
        }
      } else {
        const nextText = currentText.slice(0, displayText.length - 1)
        setDisplayText(nextText)
        if (nextText === '') {
          setIsDeleting(false)
          setCurrentIndex((prev) => (prev + 1) % texts.length)
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed)

    return () => window.clearTimeout(timer)
  }, [displayText, currentIndex, isDeleting, pauseTime, texts, typingSpeed, deletingSpeed])

  return { displayText }
}

export default useTypingAnimation

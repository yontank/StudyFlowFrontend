import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getPrecentage(current: number, total: number) {
  return (current / total) * 100
}

/**
 * Turns English letters into hebrew letters in alphabetical order, if a letter isnt english, it doesnt change it.
 *
 * specifically used for db to website conversion, that changes semester or moeds from english to hebrew
 * @param chars a string in english
 * @returns a string where the english letters turn into hebrew in alphabetical order
 */
export function engToHebrew(chars: string) {
  const HEBREW_LETTERS = 'אבגדהוזחטיכלמנסעפצקרשת'
  const isEnglishRegex = /[a-z]/i
  const convert = (char: string) => {
    return HEBREW_LETTERS[char.toLowerCase().charCodeAt(0) - 97] ?? ''
  }
  return [...chars].map((e) => (isEnglishRegex.test(e) ? convert(e) : e))
}

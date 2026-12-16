import { useState } from 'react'

export type AnswerType = 'answering' | 'reviewing' | 'submitted'
export type Progress = ReturnType<typeof useProgress>

function arrInit<T>(arr: T[]): AnswerType[] {
  return Array<AnswerType>(arr.length).fill('answering')
}

export const useProgress = <T>(arr: T[]) => {
  const [index, setIndex] = useState<number>(0)
  const [status, setStatus] = useState<AnswerType[]>(() => arrInit(arr))

  const getNext = () => {
    if (index + 1 < arr.length) setIndex((old) => old + 1)
  }

  const getPrev = () => {
    if (index > 0) setIndex((old) => old - 1)
  }

  const updateAnswer = (answer: AnswerType) => {
    if (index >= status.length) return
    setStatus(status.map((e, i) => (i == index ? answer : e)))
  }
  const isEmpty = arr.length === 0
  const item = status[index]

  const isReviewed = item === 'reviewing' || item === 'submitted'
  const isSolved = item === 'submitted'
  const isFinished = status.every((v) => {
    return v === 'submitted'
  })

  return {
    isEmpty,
    getNext,
    getPrev,
    index,
    item,
    isSolved,
    isReviewed,
    updateAnswer,
    isFinished
  }
}

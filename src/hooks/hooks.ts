import { useState } from 'react'

export type AnswerType = 'answering' | 'reviewing' | 'submitted'
export type Progress = ReturnType<typeof useProgress>

function arrInit<T>(arr: T[]): AnswerType[] {
  return Array<AnswerType>(arr.length).fill('answering')
}

export const useProgress = <T>(queryArr: T[]) => {
  const [arr] = useState(queryArr)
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
  const current = arr[index]
  const count = arr.length

  const item = status[index]
  const isReviewed = item === 'reviewing' || item === 'submitted'
  const isSolved = item === 'submitted'
  const isSessionFinished = status.every((v) => {
    return v === 'submitted'
  })

  return {
    current,
    count,
    arr,
    isEmpty,
    getNext,
    getPrev,
    index,
    isSolved,
    isReviewed,
    updateAnswer,
    isSessionFinished
  }
}

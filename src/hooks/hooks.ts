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

export const useUniqueState = <T>(iter: T[]) => {
  const [unique, setUnique] = useState<Set<T>>(() => new Set(iter))

  const addItem = (item: T) => {
    setUnique((e) => new Set([...e, item]))
  }

  const removeItem = (item: T) => {
    if (unique.delete(item)) setUnique(new Set(unique))
  }

  const toggleItem = (item: T) => {
    if (unique.has(item)) removeItem(item)
    else addItem(item)
  }

  const toggleItems = (items: T[]) => {
    if (items.every((e) => unique.has(e))) items.forEach((e) => removeItem(e))
    else items.forEach((e) => addItem(e))
  }
  return { unique, toggleItem, toggleItems }
}

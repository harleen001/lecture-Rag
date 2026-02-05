import * as React from "react"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

type ToasterToast = {
  id: string
  title?: string
  description?: string
  open?: boolean
}

let count = 0
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

export function useToast() {
  const [toasts, setToasts] = React.useState<ToasterToast[]>([])

  const toast = ({ title, description }: Omit<ToasterToast, "id">) => {
    const id = genId()
    setToasts((prev) => [{ id, title, description, open: true }, ...prev].slice(0, TOAST_LIMIT))
  }

  return {
    toasts,
    toast,
  }
}
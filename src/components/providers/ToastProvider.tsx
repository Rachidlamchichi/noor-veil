"use client"

import { Toaster } from "sonner"

export const ToastProvider = () => {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#F5F1ED",
          color: "#2C2420",
          border: "1px solid #E8DFD6",
        },
        className: "font-sans",
      }}
      richColors
    />
  )
}

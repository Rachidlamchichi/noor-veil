// Google Analytics 4
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID

// Track page views
export const pageview = (url: string) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", GA_TRACKING_ID!, {
      page_path: url,
    })
  }
}

// Track events
export const event = ({ action, category, label, value }: {
  action: string
  category: string
  label?: string
  value?: number
}) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

// E-commerce events
export const trackAddToCart = (product: {
  id: string
  name: string
  price: number
  category: string
  quantity: number
}) => {
  event({
    action: "add_to_cart",
    category: "ecommerce",
    label: product.name,
    value: product.price * product.quantity,
  })

  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "add_to_cart", {
      currency: "EUR",
      value: product.price * product.quantity,
      items: [
        {
          item_id: product.id,
          item_name: product.name,
          item_category: product.category,
          price: product.price,
          quantity: product.quantity,
        },
      ],
    })
  }
}

export const trackPurchase = (transaction: {
  id: string
  total: number
  tax?: number
  shipping?: number
  items: Array<{
    id: string
    name: string
    price: number
    category: string
    quantity: number
  }>
}) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "purchase", {
      transaction_id: transaction.id,
      value: transaction.total,
      currency: "EUR",
      tax: transaction.tax || 0,
      shipping: transaction.shipping || 0,
      items: transaction.items.map((item) => ({
        item_id: item.id,
        item_name: item.name,
        item_category: item.category,
        price: item.price,
        quantity: item.quantity,
      })),
    })
  }
}

export const trackViewItem = (product: {
  id: string
  name: string
  price: number
  category: string
}) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "view_item", {
      currency: "EUR",
      value: product.price,
      items: [
        {
          item_id: product.id,
          item_name: product.name,
          item_category: product.category,
          price: product.price,
        },
      ],
    })
  }
}

export const trackBeginCheckout = (items: Array<{
  id: string
  name: string
  price: number
  category: string
  quantity: number
}>, total: number) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "begin_checkout", {
      currency: "EUR",
      value: total,
      items: items.map((item) => ({
        item_id: item.id,
        item_name: item.name,
        item_category: item.category,
        price: item.price,
        quantity: item.quantity,
      })),
    })
  }
}

// Type declaration for gtag
declare global {
  interface Window {
    gtag: (
      command: string,
      targetId: string,
      config?: Record<string, any>
    ) => void
  }
}

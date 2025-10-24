import { test, expect } from "@playwright/test"

test.describe("Checkout Flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
  })

  test("should complete checkout flow", async ({ page }) => {
    // Navigate to shop
    await page.click('a[href="/shop"]')
    await expect(page).toHaveURL(/.*shop/)

    // Click on first product
    await page.click(".product-card:first-child")
    await expect(page).toHaveURL(/.*product/)

    // Add to cart
    await page.click('button:has-text("Añadir al carrito")')
    
    // Wait for toast notification
    await expect(page.locator(".sonner-toast")).toBeVisible()

    // Go to cart
    await page.click('a[href="/cart"]')
    await expect(page).toHaveURL(/.*cart/)

    // Verify product in cart
    await expect(page.locator(".cart-item")).toHaveCount(1)

    // Proceed to checkout
    await page.click('a[href="/checkout"]')
    
    // Note: This will redirect to login if not authenticated
    // In a real test, you'd mock authentication or use a test account
  })

  test("should update cart quantity", async ({ page }) => {
    // Add product to cart first
    await page.goto("/shop")
    await page.click(".product-card:first-child")
    await page.click('button:has-text("Añadir al carrito")')
    
    // Go to cart
    await page.goto("/cart")
    
    // Increase quantity
    await page.click('button[aria-label="Aumentar cantidad"]')
    
    // Verify quantity updated
    await expect(page.locator('input[type="number"]')).toHaveValue("2")
  })

  test("should remove item from cart", async ({ page }) => {
    // Add product to cart
    await page.goto("/shop")
    await page.click(".product-card:first-child")
    await page.click('button:has-text("Añadir al carrito")')
    
    // Go to cart
    await page.goto("/cart")
    
    // Remove item
    await page.click('button[aria-label="Eliminar"]')
    
    // Verify cart is empty
    await expect(page.locator("text=Tu carrito está vacío")).toBeVisible()
  })
})

test.describe("Product Search", () => {
  test("should search for products", async ({ page }) => {
    await page.goto("/")
    
    // Type in search
    await page.fill('input[placeholder*="Buscar"]', "hijab")
    
    // Wait for results
    await expect(page.locator(".search-results")).toBeVisible()
    
    // Verify results contain search term
    await expect(page.locator(".search-results")).toContainText("hijab", { ignoreCase: true })
  })
})

test.describe("Wishlist", () => {
  test("should add product to wishlist", async ({ page }) => {
    await page.goto("/shop")
    
    // Click wishlist button on first product
    await page.click(".product-card:first-child button[aria-label*="favoritos"]")
    
    // Verify toast notification
    await expect(page.locator(".sonner-toast")).toContainText("añadido a favoritos")
    
    // Go to wishlist
    await page.goto("/account/wishlist")
    
    // Verify product in wishlist
    await expect(page.locator(".product-card")).toHaveCount(1)
  })
})

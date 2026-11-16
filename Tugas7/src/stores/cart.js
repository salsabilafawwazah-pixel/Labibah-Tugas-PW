
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
state: () => ({
    items: []
}),

getters: {
    totalItems: (state) => {
return state.items.reduce(
        (total, item) => total + item.quantity, 0
)
    },

    totalPrice: (state) => {
return state.items.reduce(
        (total, item) => total + item.price * item.quantity, 0
)
    }
},

actions: {
    addToCart(product) {
const existing = this.items.find(
        item => item.id === product.id
)

if (existing) {
        existing.quantity++
} else {
        this.items.push({
...product,
quantity: 1
        })
}
    },

    increase(id) {
const item = this.items.find(item => item.id === id)
if (item) item.quantity++
    },

    decrease(id) {
const item = this.items.find(item => item.id === id)

if (!item) return

if (item.quantity > 1) {
        item.quantity--
} else {
        this.removeFromCart(id)
}
    },

    removeFromCart(id) {
this.items = this.items.filter(
        item => item.id !== id
)
    }
}
})

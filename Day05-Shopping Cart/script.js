"use strict";

function createShoppingCart() {
    let cart = [];

    return {
        addProduct(product) {
            if (!product ||
                !Number.isInteger(product.id) ||
                product.id <= 0 ||
                typeof product.name !== "string" ||
                product.name.trim() === "" ||
                !Number.isFinite(product.price) ||
                product.price <= 0 ||
                !Number.isInteger(product.quantity) ||
                product.quantity <= 0
            ) {
                return {
                    success: false,
                    message: "Invalid Product Details"
                }
            }

            const existingProduct = cart.find(
                item => item.id === product.id
            )

            if (existingProduct) {
                existingProduct.quantity += product.quantity;

                return {
                    success: true,
                    message: "Existing product quantity updated"
                };
            }

            cart.push({
                ...product,
                name: product.name.trim()
            })

            return {
                success: true,
                message: "Product added successfully"
            }

        },

        removeProduct(productId) {
            const existingProduct = cart.find(
                item => item.id === productId
            )

            if (!existingProduct) {
                return {
                    success: false,
                    message: "Product not found"
                }
            }

            cart = cart.filter(
                item => item.id !== productId
            )

            return {
                success: true,
                message: "Product Removed Successfully"
            }
        },

        updateQuantity(productId, quantity) {
            if (!Number.isInteger(quantity) || quantity <= 0) {
                return {
                    success: false,
                    message: "Quantity must be a postive integer"
                }
            }
            const product = cart.find(
                item => item.id === productId
            )
            if (!product) {
                return {
                    success: false,
                    message: "Product not found"
                }
            }

            product.quantity = quantity;

            return {
                success: true,
                message: "Quantity updated successfully"
            }
        },

        getCartTotal() {
            return cart.reduce((total, product) => {
                return total + product.price * product.quantity;
            })
        },

        getCartItems() {
            return cart.map(product => ({
                ...product
            }))
        },

        clearCart(){
            cart = [];
            return {
                success: true,
                message: "Shopping cart cleared"
            }
        }
    }
}
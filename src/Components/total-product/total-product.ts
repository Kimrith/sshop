import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-total-product',
  imports: [DecimalPipe],
  templateUrl: './total-product.html',
  styleUrl: './total-product.css',
})
export class TotalProduct {
  allProduct: any[] = [];

  ngOnInit(): void {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      try {
        const parsed = JSON.parse(storedCart);
        this.allProduct = Array.isArray(parsed) ? parsed : [];
      } catch (err) {
        console.error('Invalid cart data:', err);
      }
    }
  }

  get totalProductPrice(): number {
    return this.allProduct.reduce((total, product) => {
      const discount = product.discountPercentage || 0;
      const discountedPrice = product.price * (1 - discount / 100);
      return total + discountedPrice * product.addcart;
    }, 0);
  }

  get totalQuantity(): number {
    return this.allProduct.reduce((sum, product) => sum + product.addcart, 0);
  }

  get totalProductPriceKH(): number {
    return this.totalProductPrice * 4100;
  }

  payNow() {
    alert(
      `🧾 Order Summary\n\n` +
        `🧮 Total Quantity: ${this.totalQuantity}\n` +
        `💰 Total Product Price: $${this.totalProductPrice.toFixed(2)}\n` +
        `💰 Total Product Price (៛): ${new Intl.NumberFormat('km-KH').format(
          this.totalProductPriceKH
        )}`
    );

    // simulate payment success
    alert('✅ Payment Successful\nThank you for your purchase!');
  }
}

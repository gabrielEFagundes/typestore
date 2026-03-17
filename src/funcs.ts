import { Product, ShopcartItem } from './shop';

export function addToCart(product: Product, amount: number = 1): ShopcartItem{
    if(product.stock == 0 || amount > product.stock){
        throw new Error("Not enough stock for the product " + product.name);
    }
    return { product, amount }
}

export function calculateTotal(cart: ShopcartItem[]): number{
    let sum: number = 0.0;
    cart.forEach(item => {
        sum += (item.product.discount != undefined ? item.product.price - item.product.discount : item.product.price) * item.amount;
    });

    return sum;
}

export function finishPurchase(cart: ShopcartItem[]): string{
    let itemsResume: string = "";
    cart.forEach(item => {
        itemsResume += `${item.amount}x ${item.product.name} - R$${item.product.price}\n`;
    });

    return `
Purchase Summary:
--
${itemsResume}
--
Total: R$ ${calculateTotal(cart)}
    `;
}
type Category = "Eletronics" | "Books" | "Vestuary";
type ID = string | number;

export interface Product{
    id: ID;
    name: string;
    price: number;
    category: Category;
    stock: number;
    discount?: number;
}

export interface ShopcartItem{
    product: Product;
    amount: number;
}
interface Product {
    name: string;
    price: number;
    inStock: boolean;
}

let product: Product = {
    name: "Laptop",
    price: 899.99,
    inStock: true
}

console.log("product is:" + product);
console.log(product.name);
console.log(product.price);

// product.price = "cheap";
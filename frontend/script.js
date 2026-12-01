const API_URL = "http://localhost:8888/api/products";


async function getProducts() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        const products = data.products;

        const productList = document.getElementById("productList");

        productList.innerHTML = "";

        if (products.length === 0) {
            productList.innerHTML = "No products found";
            return;
        }

        products.forEach(product => {
            productList.innerHTML += `
                <div class="product">
                    <h3>${product.name}</h3>
                    <p>Category: ${product.category}</p>
                    <p>Price: ₹${product.price}</p>
                    <p>Quantity: ${product.quantity}</p>
                </div>
            `;
        });

    } catch (error) {
        console.log("Error:", error);
        document.getElementById("productList").innerHTML =
            "Unable to load products";
    }
}

// Load products when page opens
getProducts();
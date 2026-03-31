exports.SauceMinicart = class SauceMinicart {

    constructor(page){
        this.page = page;
        this.ProductCount ='.shopping_cart_badge';
         
    }
    async checkProduct(productName) {
        const productsInCart = await this.page.$$(this.ProductCount);

        for (const product of productsInCart) {
            if (productName === await product.textContent()) {
                break;
            }
        }

        return true;
}
}

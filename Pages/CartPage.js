exports.CartPage = class CartPage {

    constructor(page) {
        this.page = page;
        this.ProductCount = '//tbody[@id="tbodyid"]/tr/td[2]';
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
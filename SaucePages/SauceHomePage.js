exports.SauceHomePage = class SauceHomePage{


    constructor(page) {
        this.page = page;
        this.productList = '//div[@class="inventory_list"]';
        this.addToCartBtn = '//button[@id="add-to-cart-sauce-labs-backpack"]';
        this.Cart = '.shopping_cart_link';
        
    }

    async addProducts(productName) {
        const productLists = await this.page.$$(this.productList);
        for (const product of productLists) {
            if (productName === await product.textContent()) {
                await product.click();
                break;
            }
        }

        await this.page.on('dialog', async dialog => {
            if (dialog.message().includes('Product added.')) {
                await dialog.accept();
            }
        });                     
        await this.page.locator(this.addToCartBtn).click();
    }

    async gotoCart() {
        await this.page.locator(this.Cart).click();
    }
}


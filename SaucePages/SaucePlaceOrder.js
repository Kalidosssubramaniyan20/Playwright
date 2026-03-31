exports.SaucePlaceOrder = class SaucePlaceOrder {

    constructor(page) {
        this.page = page;
        this.CheckoutBtn = '#checkout';
        this.FirstNameInput = '#first-name';
        this.LastNameInput = '#last-name';
        this.zipInput = '#postal-code';
        this.ContinueBtn = '#continue';
        this.FinishBtn = '#finish';
        this.BackHomeBtn = '#back-to-products';

    }
    async placeOrder(firstName, lastName, zip) {
        await this.page.locator(this.CheckoutBtn).click();
        await this.page.locator(this.FirstNameInput).fill(firstName);
        await this.page.locator(this.LastNameInput).fill(lastName);
        await this.page.locator(this.zipInput).fill(zip);
        await this.page.locator(this.ContinueBtn).click();
        await this.page.locator(this.FinishBtn).click();
    }
    async verifyOrderPlaced() {
        const confirmationText = await this.page.locator('.complete-header').textContent();
        console.log('Order Confirmation : ', confirmationText);

        return confirmationText.includes('Thank you for your order!');

        await this.page.locator(this.BackHomeBtn).click();
    }

}
class InventoryPage {
  constructor(page) {
    this.page = page;

    this.pageTitle = page.locator('.title');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.shoppingCart = page.locator('.shopping_cart_link');
  }

  async addFirstProductToCart() {
    await this.addToCartButton.first().click();
  }

  async openCart() {
    await this.shoppingCart.click();
  }
}

module.exports = { InventoryPage };
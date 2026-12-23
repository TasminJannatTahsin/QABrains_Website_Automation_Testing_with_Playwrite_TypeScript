import { expect, Locator, Page } from '@playwright/test';

export interface Customer {
  firstName: string;
  lastName: string;
  zip: string;
}

export class EcommercePage {
  constructor(private page: Page) {}

  // ---------- Locators (getters, because the active tab can change) ----------

  private get addToCartButton(): Locator {
    return this.page.getByRole('button', { name: /^add to cart$/i }).first();
  }

  private get cartIcon(): Locator {
    return this.page.locator('#ecommerce-header').getByRole('button').filter({ hasText: /^\d*$/ });
  }

  private get checkoutButton(): Locator {
    return this.page.getByRole('button', { name: /checkout/i });
  }

  // ---------- Navigation ----------

  async openHomepage(): Promise<void> {
    await this.page.goto('https://qabrains.com/');
    await expect(this.page).toHaveTitle(/.+/);
  }

  async navigateToEcommerceSite(): Promise<void> {
    // Go straight to the practice page, so no guessed menu link is needed.
    await this.page.goto('https://qabrains.com/practice-site');
    await this.clickAndFollow(this.page.locator('a[href*="ecommerce-site"]').first());
  }

  async clickVisitDemoSite(): Promise<void> {
    const name = /visit demo ?site/i;
    const visit = this.page.getByRole('link', { name })
      .or(this.page.getByRole('button', { name }));
    await this.clickAndFollow(visit.first());
  }

  async loginIfRequired(email: string, password: string): Promise<void> {
    const emailInput = this.page.locator('#email');
    await expect(emailInput.or(this.addToCartButton).first()).toBeVisible({ timeout: 20_000 });

    if (await emailInput.isVisible()) {
      await emailInput.fill(email);
      await this.page.locator('#password').fill(password);
      await this.page.getByRole('button', { name: 'Login' }).click();
    }
    await expect(this.addToCartButton).toBeVisible({ timeout: 20_000 });
  }

  // ---------- Cart ----------

  async addFirstProductToCart(): Promise<void> {
    await this.addToCartButton.click();
    await expect(this.page.getByRole('button', { name: /remove from cart/i })).toHaveCount(1);
  }

  // Adds more products until the cart holds `total` different products.
  async addProductsUntil(total: number): Promise<void> {
    const added = this.page.getByRole('button', { name: /remove from cart/i });
    for (let count = await added.count(); count < total; count++) {
      // A button changes to "Remove from cart" once used, so .first() is the next product.
      await this.addToCartButton.click();
      await expect(added).toHaveCount(count + 1);
    }
  }

  async verifyCartCount(total: number): Promise<void> {
    await expect(this.page.getByText('Remove', { exact: true })).toHaveCount(total);
  }

  async openCart(): Promise<void> {
    await this.cartIcon.click();
    await expect(this.page).toHaveURL(/\/cart/);
  }

  async verifyCartHasProduct(): Promise<void> {
    await expect(this.page.getByText('Remove', { exact: true }).first()).toBeVisible();
    await expect(this.checkoutButton).toBeVisible();
  }

  async removeFromCart(): Promise<void> {
    const remove = this.page.getByText('Remove', { exact: true });
    await remove.first().click();
    // The site asks for confirmation before removing.
    await expect(this.page.getByText(/are you absolutely sure/i)).toBeVisible();
    await this.page.getByRole('button', { name: 'Remove' }).last().click();
    await expect(remove).toHaveCount(0);
  }

  async continueShopping(): Promise<void> {
    const name = /continue shopping/i;
    await this.page.getByRole('button', { name })
      .or(this.page.getByRole('link', { name }))
      .first()
      .click();
  }

  async verifyOnProductsPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/ecommerce\/?$/);
    await expect(this.addToCartButton).toBeVisible();
  }

  // ---------- Sorting ----------

  async sortBy(option: RegExp): Promise<void> {
    await this.page.getByRole('combobox')
      .or(this.page.locator('button:has-text("Select")'))
      .first()
      .click();
    await this.page.getByRole('option', { name: option }).click();
  }

  async verifySortedByNameAscending(): Promise<void> {
    await expect(async () => {
      const names = (await this.productCards()).map((card) => card.name);
      expect(names.length).toBeGreaterThan(1);
      // A failure here lists the names in screen order next to the sorted order.
      expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    }).toPass({ timeout: 10_000 });
  }

  async verifySortedByPriceAscending(): Promise<void> {
    await expect.poll(async () => {
      const prices = (await this.productCards()).map((card) => card.price);
      const sorted = [...prices].sort((a, b) => a - b);
      return prices.length > 1 && prices.every(Number.isFinite) && prices.join() === sorted.join();
    }, { message: 'product prices should be from low to high' }).toBe(true);
  }

  // Name and price of each product, in the order shown on screen.
  private async productCards(): Promise<{ name: string; price: number }[]> {
    return this.page
      .getByRole('button', { name: /^(add to|remove from) cart$/i })
      .evaluateAll((buttons) => buttons.map((button) => {
        // The card is the closest box around the button that has a picture and a price.
        let card = button.parentElement;
        while (card && !(card.querySelector('img') && /\$\d/.test(card.innerText))) {
          card = card.parentElement;
        }
        const text = card?.innerText ?? '';
        // The name is the first line that is not a price or a button label.
        const name = text.split('\n')
          .map((line) => line.trim())
          .find((line) => line && !/^\$|^(add to|remove from) cart$/i.test(line)) ?? '';
        const price = text.match(/\$(\d+(\.\d+)?)/)?.[1];
        return { name, price: Number(price ?? NaN) };
      }));
  }

  // ---------- Checkout ----------

  async clickCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  // The email comes from the logged-in account, so it is verified, not typed.
  async fillInformation(email: string, customer: Customer): Promise<void> {
    await expect(this.page.getByText(email).last()).toBeVisible();
    await this.page.getByPlaceholder('Ex. John').fill(customer.firstName);
    await this.page.getByPlaceholder('Ex. Doe').fill(customer.lastName);
    await this.page.getByText('Zip Code', { exact: true })
      .locator('xpath=following::input[1]')
      .fill(customer.zip);
  }

  async clickContinue(): Promise<void> {
    await this.page.getByRole('button', { name: /^continue$/i }).click();
  }

  async clickFinish(): Promise<void> {
    await this.page.getByRole('button', { name: /^finish$/i }).click();
  }

  async verifyOrderConfirmation(): Promise<void> {
    await expect(
      this.page.getByText(/thank you|order (successful|confirmed|complete)/i).first(),
    ).toBeVisible();
  }

  // ---------- Helper ----------

  // Click and carry on in whichever tab the site uses (same tab or a new one).
  private async clickAndFollow(target: Locator): Promise<void> {
    const popup = this.page.context()
      .waitForEvent('page', { timeout: 3000 })
      .catch(() => null);
    await target.click();
    this.page = (await popup) ?? this.page;
    await this.page.waitForLoadState('domcontentloaded');
  }
}
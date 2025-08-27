import { test, expect } from '../fixtures/fixtures';
import { SubscriptionCheckoutPageFixture } from "../fixtures/interfaces";

test.describe('Subscription Checkout Page Tests', () => {

    test('Should choose Canada from dropdown', async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.openCountryDropdown();
        await checkoutPage.selectCountry("Canada");

        const selected: string | null = await checkoutPage.page
            .locator(checkoutPage.countryDropDownButton)
            .textContent();

        expect(selected?.trim()).toBe("Canada");
    });

    // Email field
    test("should accept valid email", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeEmail("user@example.com");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.emailField);
        expect(isValid).toBeTruthy();
    });

    test("should not accept invalid email (numbers only)", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeEmail("123456");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.emailField);
        expect(isValid).toBeFalsy();
    });

    test("should not accept invalid email (special characters only)", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeEmail("!@#$%^&*");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.emailField);
        expect(isValid).toBeFalsy();
    });

    // First Name field
    test("should accept valid first name", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeFirstName("John");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.firstNameField);
        expect(isValid).toBeTruthy();
    });

    test("should not accept numeric first name", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeFirstName("123456");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.firstNameField);
        expect(isValid).toBeFalsy();
    });

    test("should not accept special characters in first name", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeFirstName("@#$%^&");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.firstNameField);
        expect(isValid).toBeFalsy();
    });

    // Last Name field
    test("should accept valid last name", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeLastName("Doe");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.lastNameField);
        expect(isValid).toBeTruthy();
    });

    test("should not accept numeric last name", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeLastName("78910");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.lastNameField);
        expect(isValid).toBeFalsy();
    });

    test("should not accept special characters in last name", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeLastName("*&^%$#");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.lastNameField);
        expect(isValid).toBeFalsy();
    });

    // Phone field
    test("should accept valid phone number", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typePhone("1234567890");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.phoneField);
        expect(isValid).toBeTruthy();
    });

    test("should not accept alphabetic phone number", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typePhone("abcdef");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.phoneField);
        expect(isValid).toBeFalsy();
    });

    test("should not accept special characters in phone number", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typePhone("!@#$%^");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.phoneField);
        expect(isValid).toBeFalsy();
    });

    // Street Address field
    test("should accept valid street address", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeStreetAddress("123 Main St");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.streetAddressField);
        expect(isValid).toBeTruthy();
    });

    test("should not accept numeric-only street address", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeStreetAddress("123456");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.streetAddressField);
        expect(isValid).toBeFalsy();
    });

    test("should not accept special characters only in street address", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeStreetAddress("!@#$%^");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.streetAddressField);
        expect(isValid).toBeFalsy();
    });

    // City field
    test("should accept valid city", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeCity("Toronto");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.shippingCityField);
        expect(isValid).toBeTruthy();
    });

    test("should not accept numeric-only city", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeCity("456789");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.shippingCityField);
        expect(isValid).toBeFalsy();
    });

    test("should not accept special characters only in city", async ({ checkoutPage }: SubscriptionCheckoutPageFixture) => {
        await checkoutPage.typeCity("!@#$%");
        await checkoutPage.clickSubmitButton();
        const isValid = await checkoutPage.isFieldValid(checkoutPage.shippingCityField);
        expect(isValid).toBeFalsy();
    });

});

import {Page} from "playwright"

export class SubscriptionCheckOutPage {
    public readonly page: Page
    public readonly emailField: string
    public readonly firstNameField: string
    public readonly lastNameField: string
    public readonly countryDropDownButton: string
    public readonly countryDropdownList: string
    public readonly countryOptionLocatorTemplate: string
    public readonly streetAddressField: string
    public readonly shippingCityField: string
    public readonly submitButton: string
    public readonly fieldValidMark: string
    public readonly phoneField: string

    constructor(page: Page) {
        this.page = page;
        this.emailField = "#shipping_email"
        this.phoneField = "#shipping_phone"
        this.firstNameField = "#shipping_first_name"
        this.lastNameField = "#shipping_last_name"
        this.countryDropDownButton = "#select2-shipping_country-container"
        this.countryDropdownList = "#select2-shipping_country-results"
        this.countryOptionLocatorTemplate = 'li.select2-results__option:text("{{countryName}}")'
        this.streetAddressField = "#shipping_address_1"
        this.shippingCityField = "#shipping_city"
        this.submitButton = "#place_order"
        this.fieldValidMark = "> span.check.valid"
    }

    async typeEmail(value: string): Promise<void> {
        await this.page.fill(this.emailField, value)
    }

    async typeFirstName(value: string): Promise<void> {
        await this.page.fill(this.firstNameField, value)
    }

    async typeLastName(value:string): Promise<void> {
        await this.page.fill(this.lastNameField, value)
    }

    async typePhone(value: string): Promise<void> {
        await this.page.fill(this.phoneField, value)
    }

    async typeStreetAddress(value: string): Promise<void> {
        await this.page.fill(this.streetAddressField, value)
    }

    async typeCity(value: string): Promise<void> {
        await this.page.fill(this.shippingCityField, value)
    }

    async clickSubmitButton(): Promise<void> {
        await this.page.click(this.submitButton)
    }

    async isFieldValid(fieldId: string): Promise<boolean> {
        const selector: string = `${fieldId}_field ${this.fieldValidMark}`
        return await this.page.isVisible(selector)
    }

    async openCountryDropdown(): Promise<void> {
        await this.page.click(this.countryDropDownButton)
    }

    async selectCountry(countryName: string): Promise<void> {
        await this.page.waitForSelector(this.countryDropdownList)
        const countryOption: string = this.countryOptionLocatorTemplate.replace("{{countryName}}", countryName)
        await this.page.click(countryOption)
    }
}
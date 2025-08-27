import {test as base, Page, TestType} from "@playwright/test"
import {SubscriptionCheckoutPageFixture} from "./interfaces"
import {SubscriptionCheckOutPage} from "../pages/subscriptionCheckOutPage";

export const test: TestType<SubscriptionCheckoutPageFixture, {}> = base.extend<SubscriptionCheckoutPageFixture>({
    checkoutPage: async (
        {page, baseURL}: {page: Page; baseURL?: string},
        use: (checkoutPage: SubscriptionCheckOutPage) => Promise<void>
    ): Promise<void> => {
        await page.goto(baseURL || '');
        const checkoutPage: SubscriptionCheckOutPage = new SubscriptionCheckOutPage(page)
        await use(checkoutPage);
    },
});

export {expect} from '@playwright/test'
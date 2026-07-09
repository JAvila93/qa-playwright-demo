import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { expect } from '../fixtures/test-base';

export class HomePage extends BasePage {
    private readonly landingHeader: Locator;
    private readonly caseStudyLink: Locator;
    private readonly cookieDisclaimer: Locator;
    private readonly cookieAcceptButton: Locator;

    constructor(page: Page) {
        super(page);
        this.landingHeader = page.locator("div.is-python");
        this.caseStudyLink = page.locator("//a[starts-with(@href, '/portfolio') and contains(@class, 'navbar-button-wrap')]");
        this.cookieDisclaimer = page.locator("div.CybotCookiebotDialogContentWrapper");
        this.cookieAcceptButton = page.locator("button#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll");
    }

    async assertLandingHeader() {
        await expect(this.landingHeader).toBeVisible();
    }

    async gotoPortfolio() {
        await this.caseStudyLink.click();
    }

    async acceptCookiesIfVisible() {
        if (await this.cookieDisclaimer.isVisible()) {
            await this.cookieAcceptButton.click();
        }
    }
}
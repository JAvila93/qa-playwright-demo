import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class PortfolioPage extends BasePage {
    private readonly portfolioHeader: Locator;
    private readonly countryDropdown: Locator;
    private readonly projectCards: Locator;
    private readonly pagination: Locator;

    constructor(page: Page) {
        super(page);
        this.portfolioHeader = page.locator("//div[contains(@class, 'is-portfolio-bck')]");
        this.countryDropdown = page.locator('.multi-select-country');
        this.projectCards = page.locator("div.project-card");
        this.pagination = page.locator("div.projects-pagination-count-container");
    }

    async getPortfolioHeader() {
        return this.portfolioHeader;
    }

    async selectCountry(country: string) {
        await this.countryDropdown.click();
        await this.page.locator("//div[@data-value='" + country + "']").click();
    }

    async getProjectCards() {
        return this.projectCards;
    }

    async getPagination() {
        return this.pagination.locator("a");
    }
}
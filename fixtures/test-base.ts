import { test as baseTest } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { PortfolioPage } from '../pages/portfolio.page';

type TestFixtures = {
  homePage: HomePage;
  portfolioPage: PortfolioPage;
};

export const test = baseTest.extend<TestFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
  portfolioPage: async ({ page }, use) => {
    const portfolioPage = new PortfolioPage(page);
    await use(portfolioPage);
  },
});

export { expect } from '@playwright/test';
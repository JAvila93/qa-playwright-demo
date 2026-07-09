import { test, expect } from '../../fixtures/test-base';

test.describe('Portfolio Suite', () => {
    test('Should return expected search results', async ({ homePage, portfolioPage }) => {

        // Navigate to the website's home page
        await homePage.navigateTo('https://stxnext.com');

        // Dismiss cookie disclaimer if visible
        await homePage.acceptCookiesIfVisible();

        // Navigate to the portfolio page
        await homePage.gotoPortfolio();

        // Verify that the portfolio header is visible
        await expect(await portfolioPage.getPortfolioHeader()).toBeVisible();

        // Select a countries from the dropdown
        await portfolioPage.selectCountry('Netherlands');
        await portfolioPage.selectCountry('United States');
        
        // Verify that the expected number of project cards are displayed
        await expect(await portfolioPage.getProjectCards()).toHaveCount(9);

        // Verify that the pagination displays the expected number of pages
        await expect(await portfolioPage.getPagination()).toHaveCount(2);
    });
});
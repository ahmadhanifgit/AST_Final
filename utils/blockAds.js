// The website shows Google adverts that can cover buttons and links.
// This function stops advert requests so they cannot disturb the tests.
async function blockAds(page) {
  await page.route(/googlesyndication|doubleclick|googleads/, (route) => route.abort());
}

module.exports = { blockAds };

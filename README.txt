FOUNDERS MARKET — HORIZONTAL PRODUCT SHELVES PATCH

This patch adds vertically stacked category sections with horizontally swipeable product cards.
It uses existing active products from Supabase and keeps the existing cart, details popup,
image viewer and WhatsApp actions.

INSTALLATION
1. Upload homepage-shelves.js and homepage-shelves.css to the ROOT of your GitHub repository:
   wakinyankalif-glitch/founders-market
2. In index.html, immediately after the existing styles.css link, add:
   <link rel="stylesheet" href="homepage-shelves.css?v=1">
3. In index.html, immediately BEFORE the existing result-line element, add:
   <div id="productShelves" class="product-shelves" aria-label="Shop by collection"></div>
4. At the bottom of index.html, find the existing app.js script:
   <script src="app.js?v=175"></script>
   Immediately AFTER it, add:
   <script src="homepage-shelves.js?v=1"></script>
5. Save all changes and wait for GitHub Pages to publish. Refresh the marketplace.

The homepage will show category shelves when "All" is selected and the search box is empty.
Selecting a category or searching switches to the normal filtered product grid.
Mobile Phones, Televisions, Laptops and More Electronics are split using product titles.
If a category has no active products, its shelf is automatically hidden.

IMPORTANT
- Do not delete or replace app.js.
- Do not change Supabase settings or product records.
- Existing product IDs and cart/checkout logic remain in app.js.

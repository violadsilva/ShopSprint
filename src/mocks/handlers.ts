// 1. http — defines which HTTP requests to intercept.
// 2. HttpResponse — creates the simulated HTTP response.
// 3. delay — simulates the time taken by a real API to respond.

import { http, HttpResponse, delay } from 'msw';

// mockProducts — contains the sample product data returned by our mock API.
import { mockProducts } from './products.mock';

// handlers — an array of functions that tell MSW how to respond
// when the browser makes particular HTTP requests.

export const handlers = [
  // 1. http.get() — intercepts GET requests made to /api/products.
  // 2. async — allows us to use await inside the callback.
  // 3. request — contains information about the incoming HTTP request.

  http.get('/api/products', async ({ request }) => {

    // Simulates a real API taking 600 milliseconds to respond.
    // await pauses execution until the delay finishes.
    await delay(600);

    // Creates a URL object from the incoming request URL.
    // This allows us to read query parameters from the URL.
    const url = new URL(request.url);

    // Reads the scenario query parameter.
    // Example: /api/products?scenario=error
    const scenario = url.searchParams.get('scenario');

    // Reads the category query parameter.
    // Example: /api/products?category=electronics
    const category = url.searchParams.get('category');

    // Reads the search query parameter.
    // Example: /api/products?q=headphones
    const searchQuery = url.searchParams.get('q');

    // 1. ERROR SCENARIO
    // Checks whether the requested scenario is 'error'.
    if (scenario === 'error') {

      // Returns a JSON error message with HTTP status 500.
      return HttpResponse.json(
        { message: 'Internal Server Error' },
        { status: 500 },
      );
    }

    // 2. EMPTY SCENARIO
    // Checks whether the requested scenario is 'empty'.
    if (scenario === 'empty') {

      // Returns an empty array with HTTP status 200.
      // The request succeeded, but there are no products.
      return HttpResponse.json([]);
    }

    // 3. PRODUCT FILTERING
    // filter() creates a new array containing only products
    // that satisfy the conditions inside its callback.

    const filteredProducts = mockProducts.filter((product) => {

      // Checks whether the product belongs to the requested category.
      // If no category was provided, all categories are allowed.
      const matchesCategory =
        !category || ('category' in product && product.category === category);

      // Checks whether the product title contains the search query.
      // toLowerCase() makes the comparison case-insensitive.
      // If no search query was provided, all products are allowed.
      const searchableText = [
        product.title,
        'brand' in product ? product.brand : undefined,
        'category' in product ? product.category : undefined,
        'description' in product ? product.description : undefined,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      const matchesSearch =
        !searchQuery || searchableText.includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    // 4. SUCCESS RESPONSE
    // Sends the filtered product array as a JSON response.
    return HttpResponse.json(filteredProducts);
  }),
];

// REQUEST FLOW:
//
// 1. Browser sends a GET request to /api/products.
// 2. MSW intercepts the request through its Service Worker.
// 3. MSW matches the HTTP method and endpoint.
// 4. The handler waits for 600 milliseconds.
// 5. It reads the query parameters.
// 6. It checks whether an error or empty scenario was requested.
// 7. Otherwise, it filters products by category and search query.
// 8. HttpResponse.json() creates the HTTP response.
// 9. The browser receives the response.
// 10. Our apiClient processes the response and returns the data.

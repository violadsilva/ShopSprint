
import { delay, http, HttpResponse } from 'msw';
import { locationsMock } from './locations.mock';
import { mockProducts } from './products.mock';
import { languagesMock } from './languages.mock';

import { mockCategories } from '@/pages/Home/mocks/categories.mock';
import { authHandlers } from '@/features/auth/mocks/auth.handlers';

export const handlers = [
  ...authHandlers,

  http.get('/api/categories', async () => {
    await delay(600);
    return HttpResponse.json(mockCategories);
  }),
  http.get('/api/languages', () => {
    return HttpResponse.json(languagesMock);
  }),

  // PIN code API
  http.get(
    'https://api.postalpincode.in/pincode/:pinCode',
    ({ params }) => {
      const pinCode = String(params.pinCode);
      const location = locationsMock[pinCode];

      if (!location) {
        return HttpResponse.json([
          {
            Message: 'No records found',
            Status: 'Error',
            PostOffice: null,
          },
        ]);
      }

      return HttpResponse.json(location);
    }
  ),

  // Products API
  http.get('/api/products', async ({ request }) => {
    // Simulate network delay
    await delay(600);

    // Read URL parameters
    const url = new URL(request.url);
    const searchQuery = url.searchParams.get('q')?.toLowerCase() ?? '';
    const category = url.searchParams.get('category');

    // Filter products by search query
    const filteredProducts = mockProducts.filter((product) =>
      product.title.toLowerCase().includes(searchQuery)
    );

    // Filter products by category
    const categoryFilteredProducts =
      category && category !== 'all'
        ? filteredProducts.filter((product) => product.category === category)
        : filteredProducts;

    return HttpResponse.json(categoryFilteredProducts);
  }),
];

// 1. http — defines which HTTP requests to intercept.
// 2. HttpResponse — creates the simulated HTTP response.

import { http, HttpResponse } from 'msw';
import { mockProducts } from './products.mock';
// , handlers are functions that tell our mock API what to do when it receives a request.
export const handlers = [
http.get('/api/products',()=>{
    return HttpResponse.json(mockProducts);
}),
// 1. MSW receives the browser's request through its Service Worker.
// 2. MSW matches the GET method and URL.
// 3. It executes our callback function.
// 4. HttpResponse.json() creates an HTTP response.
// 5. mockProducts becomes the JSON response body.
// 6. The browser receives the response.
];
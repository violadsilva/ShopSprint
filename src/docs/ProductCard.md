Fisrt The ProductCard was created 
THe Product Card contain the the structure of the Product card

The ProductGrid 
The ProductGrid Your ProductGrid component is responsible for displaying multiple products together in a grid layout on your ShopSprint homepage.
1. products accesses your array.
2. .map() goes through each array element.
3. (product) represents the current product.
4. <ProductCard /> creates a card for that product.
5. product={product} passes that product's information to the card.
6. key={product.id} gives React a unique identifier for the card


The HomePage
the HomePage dispalys the cards and where to dispaly the cards


The mocks
The Product.mock.ts
contains the data that is to be dispalyed on the cards


The handler 
Returns mockProducts as JSON
import { http, HttpResponse } from 'msw';
- http lets us define HTTP request handlers.
- HttpResponse lets us create mock HTTP responses.

return HttpResponse.json(mockProducts);
tells MSW to send your mock product data back as a JSON HTTP response when the frontend requests /api/products.

Browser.ts
import { handlers } from './handlers';

setupWorker() creates the MSW worker using our handlers.
- ...handlers uses the JavaScript spread syntax to pass each handler as an individual argument.
- worker stores the configured worker so we can start it later.

1. products.mock.ts
   
   Stores our mock product data.
2. handlers.ts
   
   Defines how MSW responds to API requests.
3. browser.ts
   
   Configures the MSW browser worker with our handlers.

   The main .tsx
   async This is a javascriptkeyword
   It takes a function asynchronous
   An asynchronous function always returns a Promise
   Because we need to load our MSW browser module and wait for it before rendering React.

- mport.meta → provides information about the current JavaScript module.
- env → provides environment variables made available by Vite.
- DEV → tells us whether the application is running in development mode.


import('./mocks/browser');
Dynamic import 
Called when needed
Loads module asynchronously

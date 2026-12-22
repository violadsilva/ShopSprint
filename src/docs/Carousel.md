Imagine your carousel has only two products and both fit inside the visisble area

What should happen 
Left arraow: disabled
Right arrow: disbled

const [canScrollLeft, setCanScrollLeft] = useState(false);
const [canScrollRight, setCanScrollRight] = useState(true);

The right arrow initially assumes scrolling is possible.

That's why we use useEffect to measure the actual content after the component renders.

useEffect(() => {
  updateScrollButtons();
}, [children]);

1. React renders the carousel.
2. React attaches track to the DOM.
3. useEffect runs.
4. updateScrollButtons() measures the content.
5. React updates the arrow states.

useEffect runs after React commits the rendered UI to the DOM.



HEROCAUROUSAL 
- HeroCarousel() → builds and returns the UI.
- goToNext() → handles the Next button click.
- setActiveIndex() → updates React state.
- React → re-renders the UI with the new banner.


- useEffect() manages side effects.
- setInterval() creates a repeating timer.
- setActiveIndex() changes the banner.
- clearInterval() cleans up the timer.


- event represents the input change event.
- event.target refers to the input element.
- event.target.value contains the text the user typed.
- setPinCode() updates React state.
- React re-renders the input with the updated value.

.test() method. It checks whether a string matches the pattern.


fetch() is a built in JS function used to send HTTP request to the server.
fecth returns a promise because the server may take time to repond

async tells JS that this function performs asynchronous work.
without waiting for the response JS can continue doing other work

An async function alwaus returns a Promise.
Think of a Promise as a box that wil contain a result in the future.

So Promise<PostOffice[]> means:

"When this asynchronous function finishes, it will provide an array of post office objects."

We should check whether the request succeeded before processing its data.

response.ok

our response variable contains the HTTP response, not the actual post office information.

We need to extract the data from it.
response.json()
1. Reads the response body.
2. Parses the JSON text.
3. Converts it into JavaScript data (objects and arrays).
4. Returns a Promise.


File	Responsibility
location.types.ts                   	Describes the data structure.
location.service.ts	                Communicates with the API.
useLocation.ts	                        Manages API-related React state.
LocationSelector.tsx	                       Displays the interface.
handlers.ts	
Intercepts requests with MSW.
locations.mock.ts
Stores fake API response data.

- http — defines which HTTP request to intercept.
- HttpResponse — creates the mock HTTP response.

1. Application starts
   
   The browser loads main.tsx.
2. MSW initialization
   
   enableMocking() checks whether Vite is in development mode.
3. Worker starts
   
   await worker.start() waits for MSW initialization.
4. React renders
   
   createRoot() mounts your application only after initialization succeeds.

   React components  are functins
   These functions decide what should appear on the screen


   useNavigate?
Normally, clicking an HTML link navigates to another URL.

But sometimes we want navigation to happen programmatically, after an action such as submitting a search form.

useNavigate gives us a function to do that.



SEARCHBAR content flow

SearchBar

Navbar state

useDebounce(500)

URL search parameters

HomePage

useProducts







User clicks Retry

retry() calls setRetryCount

retryCount changes

useEffect runs again

Products are fetched again


1. Calling getProducts() to request products.
2. Waiting for the API response.
3. Updating products, loading, and error states.
4. Running the request again when category, searchQuery, or retryCount changes.




How it works
When someone clicks Explore more on Electronics:
1. handleCategoryClick() runs.
2. URLSearchParams creates a query-parameter object.
3. params.set() adds category=electronics.
4. setSearchParams() updates the browser URL.
5. Your HomePage reads the updated category.
6. useProducts fetches products for that category.

Important architecture concept
Your data flow is:
CategoryCard

User clicks Explore more

React Router

Updates URL search parameters

HomePage

Reads selected category

useProducts → product service → MSW





useCategories.ts


Understand the request lifecycle
1. setIsLoading(true) — show loading state.
2. setError(null) — clear an old error.
3. getCategories() — request data from the API.
4. setCategories(data) — store the returned categories.
5. catch — handle a failed request.
6. finally — stop the loading state whether the request succeeds or fails.


When the user clicks Explore more:
1. CategoryCard.tsx reads the current URL search parameters.
2. It adds the selected category, such as category=electronics.
3. React Router updates the URL.
4. HomePage.tsx reads the updated URL.
5. useProducts.ts receives the new category.
6. product.service.ts requests the filtered products.
7. The product API returns matching products.
This is how the category feature connects to the product feature.




Here's what happens:
1. categories.mock.ts stores this object.
2. handlers.ts returns it when the browser requests /api/categories.
3. category.service.ts receives the response and returns the data.
4. useCategories.ts stores the returned data using setCategories(data).
5. CategoryGrid.tsx loops through the categories using .map().
6. CategoryCard.tsx receives one category through its category prop.
7. The card displays its title and image.
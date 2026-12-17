React Router provides a component called Outlet
router.tsx defines application routes
Think of it as a n empty space reserved for whichever page the current URL requires.

Outlet is better because it allows different pages to appear inside the same layout depending on the current URL

"Outlet allows us to reuse a common layout across multiple routes. Instead of manually importing individual pages into the layout, React Router renders the matching child route inside Outlet. This avoids code duplication and makes routing easier to maintain."

Code	Explanation
createBrowserRouter	Creates the route configuration.
MainLayout import	Imports the shared layout.
HomePage import	Imports the homepage.
export const router	Makes the router available to other files.
path: '/'	Defines the parent URL.
element: <MainLayout />	Renders the shared layout.
children	Defines nested routes.
index: true	Makes this the default child route.
element: <HomePage ... />	Renders the homepage inside the layout's Outlet.


RouterProviderconnects our previously configured router to React component tree.
main.tsx(Starts React)
App.tsx (Connects application level providers and router)
RouterProvider(Uses the router configuration)
MainLayout -> Outlet -> Current Page

1. RouterProvider – a component provided by React Router. It makes the routing system work in your React application.
2. router – the route configuration you created in router.tsx. It tells React Router which layout and page to display for each URL.


1. main.tsx starts the React application.
2. App.tsx renders RouterProvider.
3. RouterProvider reads the configuration from router.tsx.
4. React Router matches /.
5. MainLayout renders.
6. Outlet displays HomePage.
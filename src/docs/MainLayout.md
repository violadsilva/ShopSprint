MainLayout.tsx connects the shared shopping interface with individual pages.


What is Outlet?
Outlet is a React component provided by React Router.

Its job is to render the matching child route inside a parent route.


1. Browser loads the application
   
   Vite serves the HTML and JavaScript entry point.
2. main.tsx runs
   
   React is initialized and <App /> is rendered.
3. App.tsx renders
   
   AuthProvider wraps AppRouter.
4. AppRouter renders
   
   BrowserRouter reads the current URL and Routes matches /.
5. MainLayout renders
   
   React Router selects the shopping layout.
6. Navbar renders
   
   The shared navigation interface appears.
7. Outlet renders HomePage
   
   The matching child route appears inside main.
8. Footer renders
   
   The shared footer appears below the page content.
This is how the files we studied work together.



Mounting
	Component is added to the rendered React tree

Updating	

    Component renders again because of changed props, state or context

Unmounting
	Component is removed from the rendered React tree
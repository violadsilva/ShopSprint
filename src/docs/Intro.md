Architecture

Pages : Compose complete screens
Components : Display reusableUI
Features : Contain buisness functionality
Hooks : Reuse stateful React logic
Context : Share application wide state
Types : Define data structures
Layouts : Define common page structures
Router : Decide which page to dispaly


Application Starts

index.html
(The browser loads the HTML document)

src/main.tsx
JS entry point initializes React and MSW

App.tsx
Application - level composition and providers

AppRouter.tsx
Choose the correct route and page


Main.tsx
The browser cannot automatically understand React main.tsx .
The browser understands HTML, CSS and JavaScript. React provides the machinery that turns your component descriptions into updates to the browser's DOM.

StrictMode is a React development tool.

It helps identify certain problems in your component, including some unsafe lifcycle patterns and unexpected side effects.

createRoot
This creates a React root associated with areal DOM element

asyc function enableMocking()
This is a created function whic enables mocking

if (import.meta.env.DEV)

This checks whether your application is running in development mode.

import.meta provides information about the current JavaScript module.

Vite exposes environment information through import.meta.env.

Architecture of MSW

React component/custome hook
    Product service
    fetch('/api/products')

        MSW service worker intercepts request

           Matching request handler

           Return mock product data

 await worker.start();
 It starts the MSW browser worker.

JavaScript promises have methods such as:
- .then() — runs after successful completion.
- .catch() — handles rejection.
- .finally() — runs after settlement, whether fulfilled or rejected.           

The sequence is approximately:
1. Vite starts its development server.
2. You open the application in the browser.
3. The browser parses index.html.
4. The browser loads the JavaScript entry module.
5. main.tsx executes its imports.
6. enableMocking() starts.
7. Vite's development flag is checked.
8. MSW's browser module is dynamically imported.
9. worker.start() starts the service worker.
10. The promise resolves.
11. .then() executes.
12. The browser's root element is located.
13. createRoot() creates the React root.
14. .render() starts rendering the React component tree.
15. App and its descendants produce the UI.




App.tsx
App.tsx decides which major parts of the application shoul be connected together

When React renders AuthProvider:
1. React executes the provider component.
2. It reads authentication state from useLocalStorage.
3. It creates a Context value containing user, token, isAuthenticated, login and logout.
4. It provides that value to its descendants.
5. Descendant components can read it using useContext(AuthContext)



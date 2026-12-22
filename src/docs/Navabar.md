searchQuery
it stores the current search text

setSearchQuery
It updates the state

  searchParams.get('category') ?? 'all
  - If searchParams.get('q') returns a string, use it.
- If it returns null, use an empty string.

useEffect
React renders the component first After the render is committed the effect runs when its dependencies have changed


params.set('q', debouncedQuery.trim());
Adds or updates the q parameters

params.delte('q')
removes it when the search is empty


{replace : true}
It replaces the current history entery instead of pushing a new one

Navbar search Architecture

User 
Types a search or selects a category

Searchbar
calls Navbar callback props

Navbar state
searchQuery and selectedCategory

useDebounce

Waits 500 ms after typing stops.

useEffect

Updates URL query parameters.

Product page / product hook

Reads the URL and loads matching products.
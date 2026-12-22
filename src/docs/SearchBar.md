useRef 
Use the to access a DOM element directly

A ref is a object that React keeps between renders.

It has a propert called
searchInputRef.current

After React atteaches the ref to a n actual DOM elemnt it points to that element.


  event.preventDefault();
    if (!searchQuery.trim()) {
      searchInputRef.current?.focus();
      return;

   - If searchInputRef.current exists, call focus().
- If it is null, do nothing.
    }


 onSearch(searchQuery.trim(), selectedCategory);
 sending information to the navbar

- onSearch: notifies Navbar when the user submits the search.
- onQueryChange: notifies Navbar when the query or category changes.

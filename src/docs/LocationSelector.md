  const {
    isLoading,
    error: apiError,
    lookupPinCode,
  } = useLocation();

  Custom hook returns an object ang you extract three propeties

  
  .test() Checks whether the string matches


Promise<void>: returns a Promise that eventually resolves without a meaningful return value.

setError('');


This clears the error message stored in your component's error state.





Customer clicks Update location
isOpen becomes true

Customer enters PIN and clicks Apply
handleApply() validates and calls lookupPinCode()

Custom hook communicates with API
Component updates delivery location after successful result


cleanup function
If we remove the cleanup function from useEffect, the browser's keyboard event listener will not be removed when the popup closes.


window is a browser-provided JavaScript object.

It represents the browser window (the current page's browsing context).

element.addEventListener(eventName, functionToRun);

'keydown'	The event to listen for

handleKeyDown	The function to execute when the event occurs


useLocation
Hook

const [location, setLocation] = useState<PostOffice | null>(null);

- PostOffice means a valid location object.
- null means no location is currently available.


this is the service function waits for the API request
 const data = await getLocationByPinCode(pinCode);

 Data is found start from the first element of the array

      const foundLocation = data[0] ?? null;



Complete request flow
LocationSelector

User enters a PIN code and clicks Apply.

useLocation

Sets loading to true and clears the previous error.

location.services

Sends the API request.

Success

Store location and return it to the component.


Failure

Store error and return null.



finally

Sets loading to false.
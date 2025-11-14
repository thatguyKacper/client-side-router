## Client-Side Routing for Single Page Applications

This pattern enables navigation between different URLs within a Single Page Application (SPA) without triggering server network requests or full page reloads.

### Core Mechanism

The router relies on the `history.pushState` method and the `popstate` event to manage the URL and browser history stack.

### Implementation Logic

- Link Interception: Standard link click events are intercepted. The default browser behavior (full page navigation) is suppressed using `preventDefault`. instead, the target URL is passed to the router to dynamically render the matching content.

- History Navigation: To support the browser's "Back" button, the system listens for the `popstate` event. When triggered, the router identifies the current URL and updates the view accordingly without creating a new history entry.

### Trade-offs

- Advantages: Navigation is smoother and more responsive as it eliminates server round-trips.

- Disadvantages: The initial page load may be slower due to the size of the JavaScript required to power the routing logic.
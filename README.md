# Lab 6.2: Promises and Error Handling Challenge

A TypeScript project simulating asynchronous API requests for an e-commerce dashboard using Promises, `.then()` / `.catch()` / `.finally()` chaining, and custom error classes (`NetworkError` and `DataError`).

## Project Structure
- `src/apiSimulator.ts` — Mock API functions (`fetchProductCatalog`, `fetchProductReviews`, `fetchSalesReport`) with simulated network delays and random failures, plus custom error classes.
- `src/index.ts` — Main execution file chaining the API calls and handling resolved data and errors.

---------------------------------------------------------------------------------------------------------

   Reflection Questions
1. Why is it important to handle errors for each individual API call rather than just at the end of the promise chain?
Handling errors individually allows an application to isolate faults and recover gracefully, rather than having the entire workflow collapse when a non-critical request fails. For instance, if fetching reviews for a product fails, catching this error locally ensures that other product reviews and sales reports can still load and be displayed to the user.

2. How does using custom error classes improve debugging and error identification?
Custom error classes, such as `NetworkError` and `DataError`, provide clear names and context for errors, rather than relying on generic error strings or standard `Error` objects. Using `instanceof` within a `.catch()` block makes it immediately apparent whether an issue stems from a connection or timeout error, or from corrupted or missing data. This accelerates the debugging process and enables the delivery of more precise feedback to the user.

3. When might a retry mechanism be more effective than an immediate failure response?
The retry mechanism is the most effective approach for handling transient issues such as brief network interruptions, rate limiting, or momentary server glitches that are likely to be resolved if retried after a short delay.
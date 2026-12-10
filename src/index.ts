import {
  fetchProductCatalog,
  fetchProductReviews,
  fetchSalesReport,
  NetworkError,
  DataError,
} from "./apiSimulator";

fetchProductCatalog()
  .then((products) => {
    console.log("Product Catalog:", products);

    for (const product of products) {
      fetchProductReviews(product.id)
        .then((reviews) => {
          console.log(`Reviews for ${product.name}:`, reviews);
        })
        .catch((error) => {
          console.error(`Error fetching reviews for ${product.name}:`, error);
        });
    }

    return fetchSalesReport();
  })
  .then((salesReport) => {
    console.log("Sales Report:", salesReport);
  })
  .catch((error) => {
  if (error instanceof NetworkError) {
    console.error("Network Error:", error.message);
  } else if (error instanceof DataError) {
    console.error("Data Error:", error.message);
  } else {
    console.error("Unknown Error:", error);
  }
})
  .finally(() => {
    console.log("All API calls have been attempted.");
  });
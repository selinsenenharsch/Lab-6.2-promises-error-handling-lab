const fetchProductCatalog = (): Promise<
  { id: number; name: string; price: number }[]
> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve([
          { id: 1, name: "Laptop", price: 1200 },
          { id: 2, name: "Headphones", price: 200 },
        ]);
      } else {
        reject("Failed to fetch product catalog");
      }
    }, 1000);
  });
};

interface Review {
  id: number;
  reviewer: string;
  rating: number;
  comment: string;
}

const fetchProductReviews = (productId: number): Promise<Review[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve([
          {
            id: 1,
            reviewer: "Selin",
            rating: 4.5,
            comment: "Great! It's very cheap.",
          },
          {
            id: 2,
            reviewer: "Lincoln",
            rating: 4,
            comment: "Works smoothly and fast delivery.",
          },
        ]);
      } else {
        reject(`Failed to fetch reviews for product ${productId}`);
      }
    }, 1500);
  });
};

interface SalesReport {
  totalSales: number;
  unitsSold: number;
  averagePrice: number;
}

const fetchSalesReport = (): Promise<SalesReport> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve({
          totalSales: 50000,
          unitsSold: 250,
          averagePrice: 200,
        });
      } else {
        reject("Failed to fetch sales report");
      }
    }, 1000);
  });
};

export = {
  fetchProductCatalog,
  fetchProductReviews,
  fetchSalesReport,
};


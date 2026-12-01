// Each shirt + size mapped to its Printful "sync variant" ID
// (store "Half-Minute-Cinema", Manual order platform / API).
//
// To refresh after changing products in Printful, call
// GET https://api.printful.com/store/products, then GET /store/products/{id}
// for each one, and copy each size's sync variant id here.
// A size set to null is not sent to Printful (the order is logged instead).
export const PRINTFUL_VARIANTS = {
  // Black · Printful product 501379543
  "me-at-3-am": { S: 5680333313, M: 5680333314, L: 5680333315, XL: 5680333316, "2XL": 5680333317, "3XL": 5680333318 },
  // Black · Printful product 501379919
  "monday-again": { S: 5680337937, M: 5680337938, L: 5680337939, XL: 5680337940, "2XL": 5680337941, "3XL": 5680337942 },
  // Brown · Printful product 501380511
  "i-said-one-bite": { S: 5680342155, M: 5680342156, L: 5680342157, XL: 5680342158, "2XL": 5680342159, "3XL": 5680342160 },
  // White · Printful product 501380771
  "this-is-fine": { S: 5680344169, M: 5680344170, L: 5680344171, XL: 5680344172, "2XL": 5680344173, "3XL": 5680344174 },
  // White · Printful product 501380970
  "do-not-disturb": { S: 5680345584, M: 5680345585, L: 5680345586, XL: 5680345587, "2XL": 5680345588, "3XL": 5680345589 },
};

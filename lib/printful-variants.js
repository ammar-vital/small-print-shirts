// Map each shirt + size to its Printful "sync variant" ID.
//
// How to fill this in (once the products exist in Printful):
// 1. In Printful, create a store of type "Manual order platform / API".
// 2. Add each of the five shirts as a product there, using the matching file from "01 Print Files".
// 3. Call GET https://api.printful.com/store/products (with your API token) and then
//    GET /store/products/{id} for each one; each size has a "sync variant" id.
// 4. Paste those ids below. Leave a size as null if you do not offer it.
//
// Orders for any size still set to null will not be sent to Printful (they are logged instead).
export const PRINTFUL_VARIANTS = {
  "me-at-3-am": { S: null, M: null, L: null, XL: null, "2XL": null, "3XL": null },
  "monday-again": { S: null, M: null, L: null, XL: null, "2XL": null, "3XL": null },
  "i-said-one-bite": { S: null, M: null, L: null, XL: null, "2XL": null, "3XL": null },
  "this-is-fine": { S: null, M: null, L: null, XL: null, "2XL": null, "3XL": null },
  "do-not-disturb": { S: null, M: null, L: null, XL: null, "2XL": null, "3XL": null },
};

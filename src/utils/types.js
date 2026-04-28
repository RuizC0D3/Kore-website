/**
 * Product type definition
 * @typedef {Object} Product
 * @property {number} id
 * @property {string} title
 * @property {number} price
 * @property {string} description
 * @property {string} category
 * @property {string} image
 * @property {Object} rating
 * @property {number} rating.rate
 * @property {number} rating.count
 * @property {number} [stock]
 */

/**
 * CartItem type definition
 * @typedef {Object} CartItem
 * @property {number} id
 * @property {string} title
 * @property {number} price
 * @property {string} description
 * @property {string} category
 * @property {string} image
 * @property {Object} rating
 * @property {number} quantity
 */

/**
 * Category type definition
 * @typedef {Object} Category
 * @property {string|number} id
 * @property {string} name
 * @property {string} slug
 * @property {string} [description]
 * @property {number} [order]
 */

/**
 * Filter state definition
 * @typedef {Object} FilterState
 * @property {string|null} category
 * @property {number} minPrice
 * @property {number} maxPrice
 */

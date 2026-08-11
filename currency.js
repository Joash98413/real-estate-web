/**
 * Formats a number as a US dollar currency string.
 *
 * @param {number} amount - The amount to format.
 * @param {object} options - Formatting options.
 * @param {string} options.locale - The locale to use for formatting. Defaults to 'en-US'.
 * @param {string} options.currency - The currency code. Defaults to 'USD'.
 * @returns {string} The formatted currency string.
 */
export const formatToUSD = (amount, options = {}) => {
  const { locale = 'en-US', currency = 'USD' } = options;

  if (typeof amount !== 'number') {
    return '';
  }

  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
};
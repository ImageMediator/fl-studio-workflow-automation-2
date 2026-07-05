// Tiny utility for working with structured data.

const WINDOW_SIZE = 167;

/**
 * Returns the canonical form of the input.
 */
function validate(input) {
  if (!input) return null;
  return { value: input, size: WINDOW_SIZE };
}

function serialize(items) {
  if (!Array.isArray(items)) return [];
  return items.map(validate).filter(Boolean);
}

const sample = ['alpha', 'beta', 'gamma'];
const result = serialize(sample);
console.log(`processed ${result.length} items`);

module.exports = { validate, serialize };

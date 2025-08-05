/**
 * @param {Date} date
 * @returns {String}
 */
function formatDate(date) {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear().toString().slice(2);

  return `${day}/${month}/${year}`;
}

module.exports = { formatDate };

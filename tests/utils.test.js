const { formatDate } = require("../utils.js");

test("formatDate", () => {
  expect(formatDate(new Date(2025, 10, 15))).toBe("15/11/25");
});

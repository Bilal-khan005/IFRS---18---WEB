// Works out the first IFRS 18 year from the month in which the financial year ends.
//
// The rule: IFRS 18 applies to annual periods beginning on or after 1 January 2027.
// So the first IFRS 18 year is the first financial year that STARTS in 2027.
// This assumes a 12-month year that ends on the last day of a month.

export const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Turns a year, month and day into text such as "30 June 2028".
// Months count from 0 here (January is 0), and day 0 means
// "the last day of the month before", which also handles leap years.
function formatDate(year: number, month: number, day: number) {
  const date = new Date(Date.UTC(year, month, day));
  return `${date.getUTCDate()} ${monthNames[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

// endMonth is 0 for January, up to 11 for December
export function getIfrs18Dates(endMonth: number) {
  // The financial year starts in the month after it ends: a June year-end starts in July.
  // After December comes January, so a December year-end starts in January (month 0).
  const startMonth = (endMonth + 1) % 12;

  return {
    firstYearStart: formatDate(2027, startMonth, 1),
    firstYearEnd: formatDate(2028, startMonth, 0),
    comparativeStart: formatDate(2026, startMonth, 1),
    comparativeEnd: formatDate(2027, startMonth, 0),
  };
}

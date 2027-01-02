/** The day of a holiday in a certain year. */
export type Holiday = (year: number) => Date

export const valentinesDay: Holiday = (year) => new Date(year, 1, 14)

/** The first Sunday after the first full moon of spring, with Gauss's method. Works from 1900 to 2099. */
export const easterSunday: Holiday = (year) => {
  const moon = (19 * (year % 19) + 24) % 30
  const weekday = (2 * (year % 4) + 4 * (year % 7) + 6 * moon + 5) % 7
  const days = moon + weekday
  // Two years when the method comes out a week late
  const isLate = days === 35 || (days === 34 && moon === 28 && year % 19 > 10)
  return new Date(year, 2, 22 + days - (isLate ? 7 : 0))
}

/** A Friday, and always the 19th to the 25th of June. */
export const midsummerEve: Holiday = (year) => {
  const first = new Date(year, 5, 19)
  return new Date(year, 5, 19 + ((5 - first.getDay() + 7) % 7))
}

export const halloween: Holiday = (year) => new Date(year, 9, 31)

export const christmasEve: Holiday = (year) => new Date(year, 11, 24)

export const newYearsEve: Holiday = (year) => new Date(year, 11, 31)

/** From one month before the holiday until one week after it. */
export function isInSeason(holiday: Holiday, today = new Date()) {
  const year = today.getFullYear()
  // Around New Year the season belongs to a holiday in the year before or after
  return [year - 1, year, year + 1].some((y) => {
    const day = holiday(y)
    const start = new Date(y, day.getMonth() - 1, day.getDate())
    const end = new Date(y, day.getMonth(), day.getDate() + 8)
    return today >= start && today < end
  })
}

import { format, isValid, parseISO } from 'date-fns';

export const formatDate = (date, givenFormat) => {
  return format(new Date(date), givenFormat)
}

export function checkValidDate(dateString) {
  const parsedDate = parseISO(dateString);
  return isValid(parsedDate);
}
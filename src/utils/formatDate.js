import { format, isValid, parseISO, addDays, isBefore, formatDistanceToNow } from 'date-fns';

export const formatDate = (date, givenFormat, timeAgo = false) => {
  if (!timeAgo) return format(new Date(date), givenFormat)

  const now = new Date();
  const twoDaysAgo = addDays(now, -2);
  const parsedDate = new Date(date);

  if (isBefore(twoDaysAgo, parsedDate)) return formatDistanceToNow(parsedDate, { addSuffix: true });
  
  return format(new Date(date), givenFormat)
}

export function checkValidDate(dateString) {
  const parsedDate = parseISO(dateString);
  return isValid(parsedDate);
}

export const getDateTime = (dateString) => {
  const date = new Date(dateString);

  return {
      years: date.getFullYear(),
      months: date.getMonth(),
      days: date.getDate(),
      hours: date.getHours(),
      minutes: date.getMinutes(),
      seconds: date.getSeconds()
  };
};
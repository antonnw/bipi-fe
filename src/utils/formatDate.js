import { format, isValid, parseISO, isToday, isYesterday, differenceInDays } from 'date-fns';

export const formatDate = (date, givenFormat, timeAgo = false) => {
  const parsedDate = new Date(date);

  if (!timeAgo) return format(parsedDate, givenFormat);

  const now = new Date();

  if (isToday(parsedDate)) {
    // Jika tanggal adalah hari ini, format menjadi HH:mm (jam:menit)
    // return format(parsedDate, 'HH:mm aaa');
    return 'Today'
  }

  if (isYesterday(parsedDate)) {
    // Jika tanggal adalah kemarin, tambahkan suf`fix "yesterday"
    return 'Yesterday';
  }

  const dayDifference = differenceInDays(now, parsedDate);

  if (dayDifference > 1 && dayDifference < 7) {
    // Jika lebih dari kemarin tapi kurang dari seminggu, tampilkan nama hari
    return format(parsedDate, 'EEEE'); // Misal: Monday, Tuesday
  }

  if (dayDifference >= 7) {
    // Jika lebih dari atau sama dengan 7 hari, tampilkan format default
    return format(parsedDate, 'dd/MM/yyyy');
  }

  return format(parsedDate, givenFormat); // Fallback jika kondisi tidak terpenuhi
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
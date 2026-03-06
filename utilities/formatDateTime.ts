export const formatDateTime = (timestamp: string): string => {
  const now = new Date();
  const date = timestamp ? new Date(timestamp) : now;

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const month = monthNames[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();

  return `${month} ${day}, ${year}`;
};

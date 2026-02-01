const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();

  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 0) return "방금 전";

  if (diffInSeconds < 259200) {
    const rtf = new Intl.RelativeTimeFormat("ko", { numeric: "always" });

    if (diffInSeconds < 60) return "방금 전";
    if (diffInSeconds < 3600)
      return rtf.format(-Math.floor(diffInSeconds / 60), "minute");
    if (diffInSeconds < 86400)
      return rtf.format(-Math.floor(diffInSeconds / 3600), "hour");
    return rtf.format(-Math.floor(diffInSeconds / 86400), "day");
  }

  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .replace(/\s/g, "")
    .slice(0, -1);
};

export default formatDate;

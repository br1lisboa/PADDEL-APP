const dateFormatter = new Intl.DateTimeFormat("es", {
  month: "long",
  year: "numeric",
});

export const formatMemberSince = (date: string | undefined): string => {
  if (!date) return "-";
  const d = new Date(date);
  return dateFormatter.format(d);
};

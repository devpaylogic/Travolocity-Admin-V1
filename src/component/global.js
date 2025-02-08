import moment from "moment";

// Constatnts
export const AllRegions = ["Asia", "Europe", "India", "Oceania"];

export const DateFormate = (isoDate) => {
  const humanReadableDate = moment(isoDate).format("DD MMM YYYY h:mmA");
  return humanReadableDate;
};

export function IsoDateFormate(date) {
  return new Date(date).toISOString();
}

export const handleCopy = (value) => {
  navigator.clipboard.writeText(value);
};

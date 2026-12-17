import { basename } from "node:path";

export type Review = {
  file: string;
  minutes: number;
  status: "pending" | "approved" | "rejected";
};

/** Keep full paths so files with the same name stay distinct. */
export function summarize(reviews: readonly Review[]) {
  const pending = new Set<string>();
  let recoveredMinutes = 0;
  for (const review of reviews) {
    if (!Number.isSafeInteger(review.minutes) || review.minutes < 0) {
      throw new RangeError("Invalid estimate");
    }
    if (review.status === "approved") recoveredMinutes += review.minutes;
    if (review.status === "pending") pending.add(review.file);
  }
  return { recoveredMinutes, pending: [...pending].sort((a, b) => Number(a > b) - Number(a < b)) };
}

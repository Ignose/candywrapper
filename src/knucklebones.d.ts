import { Item } from "kolmafia";
/**
 * Value the next knucklebone after reserving enough for two of each better
 * daily special. Prices are evaluated lazily and cached; current bone balance
 * is read on each call.
 * This models one rotation of the special pool, without forecasting future drops.
 *
 * @param value Value function for a tradeable reward.
 * @returns A knucklebone valuation function, with an optional arg for available bones.
 */
export declare function makeKnuckleboneValue(value: (item: Item) => number): (bones?: number) => number;

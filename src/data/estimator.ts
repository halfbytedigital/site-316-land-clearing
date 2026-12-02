export type BrushDensity = "light" | "medium" | "heavy";
export type Terrain = "flat" | "sloped";

/**
 * Day-rate math for the lot estimator. Leave every number null until the
 * rates are real — the UI hides the day count while any of them is null.
 *
 * acresPerDay: acres the crew clears in one day at that brush density.
 * slopeMultiplier: applied to the day count when the lot is sloped.
 * rangeLow / rangeHigh: scale that day count into the "X–Y" band.
 */
export const estimator = {
	acresPerDay: {
		light: null,
		medium: null,
		heavy: null,
	},
	slopeMultiplier: null,
	rangeLow: null,
	rangeHigh: null,
} as {
	acresPerDay: Record<BrushDensity, number | null>;
	slopeMultiplier: number | null;
	rangeLow: number | null;
	rangeHigh: number | null;
};

export function estimateDays(
	acres: number,
	density: BrushDensity,
	terrain: Terrain,
): { low: number; high: number } | null {
	const perDay = estimator.acresPerDay[density];
	const slope = estimator.slopeMultiplier;
	const rangeLow = estimator.rangeLow;
	const rangeHigh = estimator.rangeHigh;
	if (
		perDay == null ||
		perDay <= 0 ||
		slope == null ||
		rangeLow == null ||
		rangeHigh == null ||
		!Number.isFinite(acres) ||
		acres <= 0
	) {
		return null;
	}

	const days = (acres / perDay) * (terrain === "sloped" ? slope : 1);
	const low = days * rangeLow;
	const high = days * rangeHigh;
	if (!Number.isFinite(low) || !Number.isFinite(high) || high < low) return null;
	return { low, high };
}

export type SlopeBand = {
	min: number;
	max: number;
	text: string;
	over?: boolean;
};

export const slopeBands: SlopeBand[] = [
	{ min: 0, max: 10, text: "Flat ground. Easy day. The machine hardly has to work." },
	{ min: 11, max: 25, text: "Gentle slope. No problem. This is comfortable work for us." },
	{ min: 26, max: 40, text: "Steep yard. Tractors start to struggle here. We don't." },
	{ min: 41, max: 55, text: "Serious hillside. Right in our wheelhouse, and we like it." },
	{ min: 56, max: 65, text: "This is what the machine was built for. Steep is the job." },
	{ min: 66, max: 75, text: "Past our max. Give us a call and we'll come take a look.", over: true },
];

export function slopeBand(slope: number): SlopeBand {
	const value = Math.round(slope);
	return slopeBands.find((band) => value >= band.min && value <= band.max) ?? slopeBands[0];
}

import { site, type SiteImage } from "./site";

/**
 * About-page facts. Render a field only when it is filled in.
 * Null or empty hides that element. Do not invent replacements.
 *
 * TODO(owner): these fields are unknown and stay hidden until you fill them in:
 * - owners: [{ name, role }]
 * - nameMeaning: what "316" means
 * - foundedYear
 * - insured: coverage text
 * - licenses
 * - jobsCompleted
 * - google.rating
 * - google.count
 * - google.url
 * - crew photo alt: name the people once owners are known
 * - story: replace the placeholder with the real first-person account
 */

export type AboutOwner = {
	name: string;
	role: string;
};

export type AboutReview = {
	quote: string;
	name: string;
};

export type AboutStat = {
	value: string;
	label?: string;
};

type AboutPage = {
	documentTitle: string;
	description: string;
	eyebrow: string;
	titleLines: string[];
	accentLine: number;
	story: string;
	ctaLabel: string;
	ctaHref: string;
	owners: AboutOwner[] | null;
	nameMeaning: string | null;
	foundedYear: number | null;
	insured: string | null;
	licenses: string[] | null;
	equipment: {
		make: string | null;
		model: string | null;
		note: string | null;
		specs: [string, string][];
		image: SiteImage | null;
	};
	jobsCompleted: number | null;
	google: {
		rating: number | null;
		count: number | null;
		url: string | null;
	};
	serviceArea: string | null;
	crewImage: SiteImage;
	howWeWork: {
		title: string;
		steps: { title: string; description?: string }[];
		note: string;
	};
	machineTitle: string;
	reviewsTitle: string;
	reviews: AboutReview[];
	walkthroughTitle: string[];
	walkthroughLabel: string;
};

export const about: AboutPage = {
	documentTitle: "About 316 Land Clearing | Chattanooga Forestry Mulching",
	description:
		"About 316 Land Clearing in Chattanooga. We walk your land, quote the work in writing, and mulch slopes up to 65° within 100 miles.",
	eyebrow: "About 316 Land Clearing",
	titleLines: ["Your vision.", "Our passion."],
	accentLine: 1,
	story:
		"We started 316 Land Clearing because steep, brushy land around Chattanooga needed a crew that would take the work. We walk the property with you, put the price in writing, and mulch it where it stands. Schedule a walk-through and we will come look at yours.",
	ctaLabel: "Schedule a walk-through",
	ctaHref: "/contact",
	owners: null,
	nameMeaning: null,
	foundedYear: null,
	insured: null,
	licenses: null,
	equipment: {
		make: "Green Climber",
		model: "LV800 Pro",
		note: "Works slopes up to 65°",
		specs: [
			["Engine", "75 hp Kohler turbo diesel"],
			["Cutting width", "61 in"],
			["Remote range", "Up to 500 ft — no one in a cab on the slope"],
			["Tracks", "Extend 60–75 in for stability"],
		],
		image: {
			src: "/images/about-1.jpg",
			alt: "A tracked forestry mulcher cutting brush on a wooded slope",
			width: 1800,
			height: 1201,
		},
	},
	jobsCompleted: null,
	google: {
		rating: null,
		count: null,
		url: null,
	},
	serviceArea: "Up to 100 miles from Chattanooga across Tennessee, Georgia and Alabama",
	crewImage: {
		src: "/images/team.jpg",
		alt: "The 316 Land Clearing crew standing in a field",
		width: 1200,
		height: 1800,
	},
	howWeWork: {
		title: "How we work",
		steps: [
			{ title: "We walk your land first" },
			{ title: "You get the quote in writing" },
			{ title: "We show up when we say we will" },
			{ title: "We leave it looking like land again" },
		],
		note: "Clearing brush takes away trip hazards and dry fire fuel, and it leaves room for native growth.",
	},
	machineTitle: "The machine",
	reviewsTitle: "Reviews",
	reviews: [
		{
			quote:
				"They did a great job clearing a ton of brush behind our house! Professional, courteous and showed up when they said they would! We will definitely use them again!",
			name: "Brandi Curtis",
		},
	],
	walkthroughTitle: ["Not sure what your land needs?", "We'll walk it with you."],
	walkthroughLabel: "Schedule a walk-through",
};

export const aboutPhone = site.phone;

export function filled(value: string | null | undefined): value is string {
	return typeof value === "string" && value.trim().length > 0;
}

export function crewCaption(owners: AboutOwner[] | null): string | null {
	const people = (owners ?? []).filter((owner) => filled(owner.name));
	if (people.length === 0) return null;
	return people
		.map((owner) => (filled(owner.role) ? `${owner.name}, ${owner.role}` : owner.name))
		.join(" · ");
}

/** Names the people in the photo once owner names exist. Otherwise keeps the generic alt. */
export function crewAlt(owners: AboutOwner[] | null, fallback: string): string {
	return crewCaption(owners) ?? fallback;
}

export function trustStats(page: AboutPage = about): AboutStat[] {
	const stats: AboutStat[] = [];
	if (page.foundedYear != null) stats.push({ value: String(page.foundedYear), label: "Founded" });
	if (filled(page.equipment.note)) stats.push({ value: page.equipment.note });
	if (page.jobsCompleted != null) {
		stats.push({ value: String(page.jobsCompleted), label: "Jobs completed" });
	}
	if (page.google.rating != null && page.google.count != null) {
		stats.push({
			value: String(page.google.rating),
			label: `${page.google.count} Google reviews`,
		});
	}
	if (filled(page.insured)) stats.push({ value: "Insured", label: page.insured });
	if (page.licenses?.some((license) => filled(license))) {
		stats.push({
			value: page.licenses.filter((license) => filled(license)).join(", "),
			label: "Licensed",
		});
	}
	if (filled(page.serviceArea)) stats.push({ value: page.serviceArea });
	return stats;
}

export type MachineSpec = {
	label: string;
	value: string;
};

/** Spec rows for The machine. The slope note stays a lead, not a row. */
export function machineSpecs(page: AboutPage = about): MachineSpec[] {
	const rows: MachineSpec[] = [];
	if (filled(page.equipment.make)) rows.push({ label: "Make", value: page.equipment.make.trim() });
	if (filled(page.equipment.model)) rows.push({ label: "Model", value: page.equipment.model.trim() });
	for (const [label, value] of page.equipment.specs) {
		if (filled(label) && filled(value)) rows.push({ label: label.trim(), value: value.trim() });
	}
	return rows;
}

export function visibleReviews(page: AboutPage = about): AboutReview[] {
	return page.reviews
		.filter((review) => filled(review.quote))
		.slice(0, 3)
		.map((review) => ({ quote: review.quote.trim(), name: review.name.trim() }));
}

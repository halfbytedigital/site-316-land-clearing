/**
 * All business-specific content lives here.
 * Replace these values to reuse the site for another local service business.
 * Components and pages read this file only — do not hardcode business copy elsewhere.
 */

export type SiteService = {
	title: string;
	description: string;
};

export type SiteTestimonial = {
	quote: string;
	name: string;
	detail: string;
};

export type SiteHours = {
	days: string;
	time: string;
};

export type SiteColors = {
	primary: string;
	primaryDark: string;
	onPrimary: string;
	accent: string;
	onAccent: string;
	background: string;
	surface: string;
	text: string;
	muted: string;
	line: string;
};

export type Site = {
	name: string;
	phone: {
		display: string;
		href: string;
	};
	email: string;
	city: string;
	serviceArea: string;
	tagline: string;
	services: SiteService[];
	about: string[];
	testimonials: SiteTestimonial[];
	hours: SiteHours[];
	colors: SiteColors;
	logo: string;
};

export const site: Site = {
	name: "Red Clay Land Clearing",
	phone: {
		display: "(423) 555-0142",
		href: "tel:+14235550142",
	},
	email: "hello@redclayclearing.example",
	city: "Chattanooga",
	serviceArea:
		"Chattanooga and the nearby valley — Signal Mountain, Red Bank, Hixson, East Ridge, Soddy-Daisy, Ooltewah, Collegedale, Cleveland, and north Georgia within about an hour.",
	tagline: "Clear the lot. Leave the land ready to build.",
	services: [
		{
			title: "Forestry mulching",
			description:
				"Grind brush, vines, and small trees where they stand. The topsoil stays put, and the ground is left covered in mulch you can walk.",
		},
		{
			title: "Homesite and lot clearing",
			description:
				"Open a pad, yard, or driveway for a new build. We take only what the job needs and leave the grade ready for the next crew.",
		},
		{
			title: "Brush and undergrowth removal",
			description:
				"Reclaim acreage, fencerows, and old fields buried in privet, cedar, and sweetgum.",
		},
		{
			title: "Tree and stump removal",
			description:
				"Take down trees a mulcher should not touch, and grind the stumps flush with the ground.",
		},
		{
			title: "Fence line and access clearing",
			description:
				"Open property lines, farm lanes, and trails so you can walk the boundary and get a truck through.",
		},
		{
			title: "Storm cleanup",
			description:
				"Cut and process timber after wind, ice, or a slope that gives way, and leave the rest of the property intact.",
		},
	],
	about: [
		"Red Clay Land Clearing works wooded lots and overgrown acreage around Chattanooga. Most jobs are a homesite, a driveway cut, or a pasture that disappeared under privet and sweetgum.",
		"We mulch on site when that leaves usable ground, and we haul when you need a clean pad. Trees you want to keep, creeks, and fence corners get marked before any machine comes off the trailer.",
		"The crew is local. If the property is within about an hour of town and you can walk it, we can price the job.",
	],
	testimonials: [
		{
			quote:
				"They mulched a half-acre of privet and cedar and left the oaks we flagged. We could walk the lot that afternoon.",
			name: "Dana H.",
			detail: "Signal Mountain",
		},
		{
			quote:
				"We needed a homesite and a driveway open before the slab date. They hit the window and didn't scalp the grade.",
			name: "Marcus P.",
			detail: "Ooltewah",
		},
		{
			quote:
				"After the spring storms they cleared the downed timber along our fence without rutting the pasture.",
			name: "Ellen V.",
			detail: "Soddy-Daisy",
		},
	],
	hours: [
		{ days: "Monday–Friday", time: "7:00 a.m. – 5:30 p.m." },
		{ days: "Saturday", time: "8:00 a.m. – noon" },
		{ days: "Sunday", time: "Closed" },
	],
	colors: {
		primary: "#1b3a2f",
		primaryDark: "#10241d",
		onPrimary: "#f4f0e6",
		accent: "#e0943f",
		onAccent: "#1c1612",
		background: "#f3efe6",
		surface: "#faf7f2",
		text: "#1c1915",
		muted: "#514c44",
		line: "#e0d6c6",
	},
	logo: "/logo.svg",
};

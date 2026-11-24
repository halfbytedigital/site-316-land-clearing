/**
 * All business-specific content lives here.
 * Replace these values to reuse the site for another local service business.
 */

export type SiteImage = {
	src: string;
	alt: string;
	width: number;
	height: number;
	fit?: "contain";
};

export type SiteService = {
	id: string;
	title: string;
	summary: string;
	description: string;
	linkLabel: string;
	href: string;
	image: SiteImage;
};

export type SitePoint = {
	title: string;
	description: string;
};

export type SiteComparison = {
	label: string;
	caption: string;
	before: SiteImage;
	after: SiteImage;
};

export type SiteNavLink = {
	label: string;
	href: string;
};

export type SiteColors = {
	primary: string;
	onPrimary: string;
	background: string;
	surface: string;
	secondary: string;
	text: string;
	muted: string;
	line: string;
};

export const site = {
	name: "316 Land Clearing",
	url: "https://www.316landclearing.com",
	wordmark: {
		lead: "316",
		accent: "Land Clearing",
	},
	partnerName: "Scenic City Stump Grinding",
	phone: {
		display: "(423) 838-8517",
		href: "tel:+14238388517",
	},
	email: "",
	city: "Chattanooga",
	serviceArea: "Chattanooga, TN and up to 100 miles around.",
	eyebrow: "Your vision. Our passion.",
	headline: ["We go where", "they can't."],
	tagline:
		"Land clearing and forestry mulching on slopes up to 65 degrees, within 100 miles of Chattanooga.",
	primaryCta: "Schedule a Job",
	primaryCtaShort: "Book",
	logo: "/images/logo.jpg",
	heroImage: {
		src: "/images/hero-fog.jpg",
		alt: "Morning fog in a stand of pines",
		width: 1920,
		height: 1440,
	},
	highlight: {
		stat: "65°",
		title: "Steep ground is our ground.",
		body: "We are the tri-state area's go-to crew for land clearing and forestry mulching. Our tracked equipment climbs terrain that stalls a dozer, so brow clearing, hillsides and right-of-way maintenance get done in one clean pass.",
		linkLabel: "See what we clear",
		href: "/services",
		image: {
			src: "/images/strip-4.jpg",
			alt: "A tracked mulcher working a steep slope beside a house",
			width: 1200,
			height: 801,
		},
	},
	servicesHeading: "One machine, six ways to open up your property.",
	servicesPage: {
		documentTitle: "Land Clearing & Forestry Mulching Services | 316 Land Clearing",
		title: "What we clear",
		lede: "Clearing tomorrow's landscapes today, from a quarter acre to a whole ridge.",
		image: {
			src: "/images/woods-mulcher.jpg",
			alt: "A tracked mulcher cutting brush on a wooded slope",
			width: 1920,
			height: 1281,
		},
		reasonsImage: {
			src: "/images/home-b.jpg",
			alt: "A mulcher on a steep ridge with a river and bluffs behind it",
			width: 1800,
			height: 1200,
		},
	},
	services: [
		{
			id: "forestry-mulching",
			title: "Forestry mulching",
			summary:
				"Trees, brush and vines ground to mulch right where they stand. No burn piles, no hauling.",
			description:
				"A tracked mulcher grinds standing trees, brush and vines into a layer of mulch on the spot. One machine, one pass, no burn piles and no debris to haul away.",
			linkLabel: "How mulching works",
			href: "/services#forestry-mulching",
			image: {
				src: "/images/home-a.jpg",
				alt: "A Kubota tracked mulcher parked in a stand of pines",
				width: 1350,
				height: 1800,
			},
		},
		{
			id: "underbrush-clearing",
			title: "Underbrush clearing",
			summary:
				"Take back overgrown lots and tree lines while the trees you want to keep stay standing.",
			description:
				"Overgrown lots, fence lines and tree lines opened up while the trees worth keeping stay standing.",
			linkLabel: "See services",
			href: "/services#underbrush-clearing",
			image: {
				src: "/images/action.jpg",
				alt: "A pine stand with undergrowth and morning light",
				width: 1800,
				height: 1350,
			},
		},
		{
			id: "new-construction-site-prep",
			title: "New construction site prep",
			summary:
				"A cleared, workable pad for builders and homeowners, ready for the surveyor and the excavator.",
			description:
				"Cleared and workable ground for homes and outbuildings, ready for the surveyor and the excavator.",
			linkLabel: "See services",
			href: "/services#new-construction-site-prep",
			image: {
				src: "/images/about-2.jpg",
				alt: "A mulcher working the slope beside a hillside house",
				width: 1800,
				height: 1201,
			},
		},
		{
			id: "commercial-site-prep",
			title: "Commercial site prep",
			summary:
				"Acreage opened up on schedule for developers, contractors and property managers.",
			description:
				"Larger acreage opened on schedule for developers, contractors and property managers.",
			linkLabel: "See services",
			href: "/services#commercial-site-prep",
			image: {
				src: "/images/home-b.jpg",
				alt: "A mulcher on a steep ridge with a river and bluffs behind it",
				width: 1800,
				height: 1200,
			},
		},
		{
			id: "right-of-way-clearing",
			title: "Right-of-way clearing",
			summary:
				"Utility corridors, fence lines and access roads cut back and kept maintainable.",
			description:
				"Utility corridors, easements and access roads cut back and kept maintainable, including brow clearing on steep banks.",
			linkLabel: "See services",
			href: "/services#right-of-way-clearing",
			image: {
				src: "/images/home-b.jpg",
				alt: "A mulcher on a steep ridge with a river and bluffs behind it",
				width: 1800,
				height: 1200,
			},
		},
		{
			id: "stump-grinding-and-removal",
			title: "Stump grinding and removal",
			summary: "Handled by our sister company, Scenic City Stump Grinding.",
			description: "Handled by our sister company, Scenic City Stump Grinding.",
			linkLabel: "Visit Scenic City",
			href: "/stump-grinding",
			image: {
				src: "/images/about-3.jpg",
				alt: "Scenic City Stump Grinding logo",
				width: 1800,
				height: 1346,
				fit: "contain",
			},
		},
	] satisfies SiteService[],
	reasonsHeading: "Why mulch instead of bulldoze?",
	reasons: [
		{
			title: "Vegetation control",
			description:
				"Small trees, shrubs, vines and brush are cleared in one pass, which cuts fire hazards and stops invasive species from spreading.",
		},
		{
			title: "Erosion control",
			description:
				"The mulch layer shields soil from wind and rain, holding the slope and keeping sediment out of nearby water.",
		},
		{
			title: "Soil health",
			description:
				"Mulch breaks down into organic matter, feeding the soil and improving its structure for the growth that follows.",
		},
		{
			title: "Fire mitigation",
			description:
				"Removing dry vegetation and woody debris builds defensible space around buildings and along firebreaks.",
		},
		{
			title: "Efficiency and cost",
			description:
				"No bulldozing, no burning, no hauling. Fewer passes of heavy equipment and less disruption to the ground.",
		},
		{
			title: "Wildlife and restoration",
			description:
				"Selective clearing keeps desirable trees and plants, supports habitat, and prepares ground for replanting.",
		},
	] satisfies SitePoint[],
	galleryHeading: "Cleared, mulched and left looking like land again.",
	galleryIntro: "Drag the line. One real job, before and after the mulcher.",
	comparisons: [
		{
			label: "Pines",
			caption: "Overgrown pines to open ground",
			before: {
				src: "/images/pines-before.jpg",
				alt: "Dense scrub crowding tall pines",
				width: 1900,
				height: 950,
			},
			after: {
				src: "/images/pines-after.jpg",
				alt: "Pines standing in open, mulched ground",
				width: 1900,
				height: 950,
			},
		},
	] satisfies SiteComparison[],
	benefitsHeading: "Clearing land is how you keep it safe.",
	benefits: [
		{
			title: "Fewer hazards",
			description:
				"Fallen trees and tangled brush are trips, slips and snake cover. Take them out and the yard is usable again.",
		},
		{
			title: "Less fire fuel",
			description:
				"Dry brush and woody debris around a house is fuel. Clearing builds defensible space and firebreaks.",
		},
		{
			title: "Healthier ground",
			description:
				"Mulch protects soil from erosion, feeds it as it breaks down, and keeps invasive growth from taking over.",
		},
		{
			title: "Higher property value",
			description: "Open, managed land shows better, builds easier and is easier to sell.",
		},
	] satisfies SitePoint[],
	testimonials: [
		{
			quote:
				"They did a great job clearing a ton of brush behind our house! Professional, courteous and showed up when they said they would! We will definitely use them again!",
			name: "Brandi Curtis",
			detail: "",
		},
	],
	partner: {
		eyebrow: "Our sister company",
		title: "Scenic City Stump Grinding",
		titleLines: ["Scenic City", "Stump Grinding"],
		servicesTitle: "Stump in the way? Scenic City has it.",
		body: "Stumps left behind by a removal, a storm or a clearing job. We grind them below grade, in open fields and tight backyards alike.",
		linkLabel: "Visit Scenic City Stump Grinding",
		href: "/stump-grinding",
	},
	cta: {
		title: "Tell us about your land.",
		body: "Send the address and a few photos. We will walk it, tell you what the machine can reach, and quote it in writing.",
	},
	about: {
		documentTitle: "About 316 Land Clearing | Chattanooga Forestry Mulching",
		title: "Your vision. Our passion.",
		heroLines: ["Your vision.", "Our passion."],
		lede: "316 Land Clearing is the tri-state area's foremost provider of land clearing and forestry mulching, built around equipment that works slopes up to 65°.",
		landImage: {
			src: "/images/strip-4.jpg",
			alt: "A tracked mulcher working a steep slope beside a house",
			width: 1200,
			height: 801,
		},
		image: {
			src: "/images/team.jpg",
			alt: "The 316 Land Clearing crew standing in a field",
			width: 1200,
			height: 1800,
		},
		sections: [
			{
				title: "Why land management matters",
				body: [
					"Whatever the land is for, it needs managing. Small trees, shrubs, vines, brush and weeds come back fast, and left alone they crowd out what you want and hide what you need to see. Mulch returns nutrients to the soil, and a managed property is safer, easier to use and worth more.",
				],
			},
			{
				title: "Safety is a result, not a side effect.",
				body: [
					"Clearing fallen trees and brush takes away trip hazards and the cover that invasive animals use, so your family and your livestock have safer ground.",
					"It is also the first step in restoring invaded habitat: remove the invasives, bring back native vegetation, and let the ecosystem recover.",
				],
			},
			{
				title: "The crew behind the machines",
				body: [
					"We are a Chattanooga-based team that shows up when we say we will, treats your property like our own, and tells you honestly what a job needs.",
				],
			},
		],
	},
	area: {
		documentTitle: "Land Clearing Service Area | Chattanooga, TN",
		title: "100 miles from Chattanooga",
		lede: "Serving Chattanooga and beyond, with the same prompt, reliable crew on every job.",
		heading: "If it is in the tri-state, we can get there.",
		body: "Our service area reaches up to 100 miles from Chattanooga across Tennessee, Georgia and Alabama. City lot, suburban acreage or rural hillside, the equipment comes to you.",
		places: [
			"Chattanooga",
			"Ooltewah",
			"Signal Mountain",
			"Lookout Mountain",
			"Fort Oglethorpe",
			"Ringgold, GA",
			"Dalton, GA",
			"Cleveland, TN",
			"Dayton, TN",
			"Rome, GA",
			"Scottsboro, AL",
			"Huntsville, AL",
		],
		closingTitle: "Not on the list? Ask anyway.",
		image: {
			src: "/images/area.jpg",
			alt: "Map of the Southeast with a circle around Chattanooga",
			width: 1800,
			height: 949,
		},
	},
	stump: {
		documentTitle: "Stump Grinding in Chattanooga, TN | Scenic City Stump Grinding",
		eyebrow: "A 316 Land Clearing company",
		title: "Scenic City Stump Grinding",
		titleLines: ["Scenic City", "Stump", "Grinding"],
		lede: "Stumps ground out of yards, fields and hillsides around Chattanooga, by the same crew that clears the land around them.",
		image: {
			src: "/images/stump-yard.jpg",
			alt: "A stump grinder cutting a large stump down to mulch",
			width: 1152,
			height: 896,
		},
		quoteLabel: "Get a stump quote",
		heading: "The stump is gone. The yard is yours again.",
		points: [
			{
				title: "Ground below grade",
				description:
					"We take the stump and the main roots down far enough to plant grass, lay sod or build over.",
			},
			{
				title: "Tight spaces and slopes",
				description:
					"Compact, tracked grinders get through gates and onto hillsides where bigger rigs cannot.",
			},
			{
				title: "Clean finish",
				description:
					"Chips are raked back into the hole or left as mulch, and the yard is left tidy.",
			},
			{
				title: "One or one hundred",
				description:
					"A single oak by the driveway or every stump left after a clearing job.",
			},
		] satisfies SitePoint[],
		crossTitle: "Clearing the whole lot, too?",
		crossLabel: "See 316 Land Clearing services",
		crossHref: "/services",
		ctaTitle: "Point us at the stump.",
	},
	contact: {
		documentTitle: "Schedule a Land Clearing Job | 316 Land Clearing",
		title: "Schedule a job",
		titleLines: ["Schedule", "a job"],
		lede: "Tell us where the property is and what needs to go. We will call you back to set up a walk-through and a written quote.",
		talkTitle: "Prefer to talk?",
		note: "Chattanooga, TN and up to 100 miles around. Stump grinding requests come through here too.",
		submitLabel: "Request my quote",
		propertyLabel: "Property address or nearest town",
		serviceLabel: "What do you need?",
		servicePlaceholder: "Choose a service",
		otherOption: "Not sure yet",
		messageLabel: "Tell us about the property",
	},
	nav: [
		{ label: "Services", href: "/services" },
		{ label: "Stump Grinding", href: "/stump-grinding" },
		{ label: "About", href: "/about" },
		{ label: "Where We Serve", href: "/where-we-serve" },
		{ label: "Contact", href: "/contact" },
	] satisfies SiteNavLink[],
	socialHeading: "Follow the crew",
	social: [
		{
			label: "Facebook",
			href: "https://www.facebook.com/profile.php?id=61561213437192",
		},
		{
			label: "Instagram",
			href: "https://www.instagram.com/316landclearing",
		},
	],
	footerCredit: "316 Land Clearing and Scenic City Stump Grinding",
	hours: [] as { days: string; time: string }[],
	colors: {
		primary: "#fa6e1d",
		onPrimary: "#0b110f",
		background: "#171c1a",
		surface: "#0b110f",
		secondary: "#1b3427",
		text: "#f0efe7",
		muted: "#a5b6aa",
		line: "rgba(255, 255, 255, 0.14)",
	} satisfies SiteColors,
};

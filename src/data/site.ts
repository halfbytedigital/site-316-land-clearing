/**
 * All business-specific content lives here.
 * Replace these values to reuse the site for another local service business.
 */

export type SiteImage = {
	src: string;
	alt: string;
	fit?: "contain";
};

export type SiteService = {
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

export type SiteGalleryItem = {
	caption: string;
	image: SiteImage;
};

export type SiteComparison = {
	label: string;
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
	logo: "/images/logo.jpg",
	heroImage: {
		src: "/images/hero-dawn.jpg",
		alt: "A forestry mulcher on a fog-covered ridge at dawn",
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
		},
	},
	servicesHeading: "One machine, six ways to open up your property.",
	servicesPage: {
		title: "What we clear",
		lede: "Clearing tomorrow's landscapes today, from a quarter acre to a whole ridge.",
		image: {
			src: "/images/about-4.jpg",
			alt: "A mulcher clearing a commercial lot beside a road",
		},
	},
	services: [
		{
			title: "Forestry mulching",
			summary:
				"Trees, brush and vines ground to mulch right where they stand. No burn piles, no hauling.",
			description:
				"A tracked mulcher grinds standing trees, brush and vines into a layer of mulch on the spot. One machine, one pass, no burn piles and no debris to haul away.",
			linkLabel: "How mulching works",
			href: "/services",
			image: {
				src: "/images/home-a.jpg",
				alt: "A Kubota tracked mulcher parked in a stand of pines",
			},
		},
		{
			title: "Underbrush clearing",
			summary:
				"Take back overgrown lots and tree lines while the trees you want to keep stay standing.",
			description:
				"Overgrown lots, fence lines and tree lines opened up while the trees worth keeping stay standing.",
			linkLabel: "See services",
			href: "/services",
			image: {
				src: "/images/action.jpg",
				alt: "A pine stand with undergrowth and morning light",
			},
		},
		{
			title: "New construction site prep",
			summary:
				"A cleared, workable pad for builders and homeowners, ready for the surveyor and the excavator.",
			description:
				"Cleared and workable ground for homes and outbuildings, ready for the surveyor and the excavator.",
			linkLabel: "See services",
			href: "/services",
			image: {
				src: "/images/about-2.jpg",
				alt: "A mulcher working the slope beside a hillside house",
			},
		},
		{
			title: "Commercial site prep",
			summary:
				"Acreage opened up on schedule for developers, contractors and property managers.",
			description:
				"Larger acreage opened on schedule for developers, contractors and property managers.",
			linkLabel: "See services",
			href: "/services",
			image: {
				src: "/images/about-4.jpg",
				alt: "Crew and equipment clearing a commercial roadside lot",
			},
		},
		{
			title: "Right-of-way clearing",
			summary:
				"Utility corridors, fence lines and access roads cut back and kept maintainable.",
			description:
				"Utility corridors, easements and access roads cut back and kept maintainable, including brow clearing on steep banks.",
			linkLabel: "See services",
			href: "/services",
			image: {
				src: "/images/home-b.jpg",
				alt: "A mulcher on a steep ridge with a river and bluffs behind it",
			},
		},
		{
			title: "Stump grinding and removal",
			summary: "Handled by our sister company, Scenic City Stump Grinding.",
			description: "Handled by our sister company, Scenic City Stump Grinding.",
			linkLabel: "Visit Scenic City",
			href: "/stump-grinding",
			image: {
				src: "/images/about-3.jpg",
				alt: "Scenic City Stump Grinding logo",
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
	galleryIntro: "Drag the line. Six real jobs, before and after the mulcher.",
	comparisons: [
		{
			label: "Pines",
			before: {
				src: "/images/pines-before.jpg",
				alt: "Dense scrub crowding tall pines",
			},
			after: {
				src: "/images/pines-after.jpg",
				alt: "Pines standing in open, mulched ground",
			},
		},
		{
			label: "Foggy flatwoods",
			before: {
				src: "/images/action.jpg",
				alt: "A foggy pine stand before the understory is opened",
			},
			after: {
				src: "/images/strip-3.jpg",
				alt: "An opened pine stand with the mulcher parked in the clearing",
			},
		},
		{
			label: "Open field",
			before: {
				src: "/images/about-1.jpg",
				alt: "A mulcher starting into thick woods on a slope",
			},
			after: {
				src: "/images/strip-1.jpg",
				alt: "A mulcher on an opened ridge above the river",
			},
		},
		{
			label: "Vine-choked lot",
			before: {
				src: "/images/about-1.jpg",
				alt: "Brush and vines around trees on a wooded slope",
			},
			after: {
				src: "/images/strip-4.jpg",
				alt: "A homesite slope after the brush has been mulched",
			},
		},
		{
			label: "Pine and scrub",
			before: {
				src: "/images/pines-before.jpg",
				alt: "Scrub grown up under a pine stand",
			},
			after: {
				src: "/images/strip-3.jpg",
				alt: "Pines left standing after the scrub is cleared",
			},
		},
		{
			label: "Wooded tract",
			before: {
				src: "/images/action.jpg",
				alt: "A wooded tract with dense growth between the trunks",
			},
			after: {
				src: "/images/strip-3.jpg",
				alt: "A mulcher in an opened pine stand",
			},
		},
	] satisfies SiteComparison[],
	jobStrip: [
		{
			caption: "Overgrown to open",
			image: {
				src: "/images/strip-1.jpg",
				alt: "A mulcher on a cleared ridge above the river",
			},
		},
		{
			caption: "Dense growth, one pass",
			image: {
				src: "/images/strip-2.jpg",
				alt: "A mulcher chewing through growth on a commercial lot",
			},
		},
		{
			caption: "Sixty-five degrees",
			image: {
				src: "/images/strip-4.jpg",
				alt: "A mulcher working a steep slope beside a house",
			},
		},
		{
			caption: "Selective clearing",
			image: {
				src: "/images/about-2.jpg",
				alt: "A homesite cleared while mature trees stay standing",
			},
		},
		{
			caption: "Mulch left as ground cover",
			image: {
				src: "/images/strip-3.jpg",
				alt: "Mulched ground under a stand of pines",
			},
		},
	] satisfies SiteGalleryItem[],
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
		image: {
			src: "/images/stump-yard.jpg",
			alt: "A stump grinder cutting a large stump in a backyard",
		},
	},
	cta: {
		title: "Tell us about your land.",
		body: "Send the address and a few photos. We will walk it, tell you what the machine can reach, and quote it in writing.",
	},
	about: {
		title: "Your vision. Our passion.",
		lede: "316 Land Clearing is the tri-state area's foremost provider of land clearing and forestry mulching, built around equipment that works slopes up to sixty-five degrees.",
		image: {
			src: "/images/team.jpg",
			alt: "The 316 Land Clearing crew standing in a field",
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
		},
	},
	stump: {
		eyebrow: "A 316 Land Clearing company",
		title: "Scenic City Stump Grinding",
		lede: "Stumps ground out of yards, fields and hillsides around Chattanooga, by the same crew that clears the land around them.",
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
		title: "Schedule a job",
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

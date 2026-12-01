// The numbers behind the Credits section on /pricing (src/components/Credits.astro).
//
// Copy lives under `pricingPage.credits` in each translations file; the NUMBERS live here,
// once, for every locale. The component formats them per locale and computes the worked
// examples from the rates, so an example can never disagree with the rate above it.
//
// The 2027 pricing model (subo/docs/releases/2026-11-30-new-pricing-for-2027.md, revised
// 2026-12-01; numbers confirmed by the operator in session 2026-12-01). Credits are the one
// currency for usage: answers, action blocks that fire, Drafting/Audit/summaries and file
// storage. The site shows it from December 2026; it starts January 1, 2027 00:00 UTC. Until
// then the December note (`pricingPage.decemberNote`) carries the old numbers, and it comes
// off on January 1 with the prepared commit (branch `pricing-jan-1`).
//
export type CreditPeriod = 'once' | 'monthly';

export interface PlanAllowance {
	/** Matches the price table's tier order: free, premium, vip, custom, max. */
	tier: 'free' | 'premium' | 'vip' | 'custom' | 'max';
	credits: number;
	period: CreditPeriod;
}

/**
 * Credits each plan includes from January 1, 2027, renewed every month on the community's
 * renewal day, no rollover. Same figures as the price table's credits row.
 */
export const planAllowances: PlanAllowance[] = [
	{ tier: 'free', credits: 100_000, period: 'monthly' },
	{ tier: 'premium', credits: 700_000, period: 'monthly' },
	{ tier: 'vip', credits: 1_250_000, period: 'monthly' },
	{ tier: 'custom', credits: 1_250_000, period: 'monthly' },
	{ tier: 'max', credits: 6_000_000, period: 'monthly' },
];

/** What a member's answer, or an action block that fires, uses. Content blocks are free. */
export const usageRates = {
	answer: 50,
	action: 50,
};

/** Answers a credit amount pays for, at the answer rate. */
export const answersFor = (credits: number) => Math.floor(credits / usageRates.answer);

/**
 * Credit packs: one-off, never expire. Same sizes and prices in the Subo dashboard and the
 * Discord store (brief revision 2026-12-01: .99 prices for the Discord store).
 */
export const creditPacks = [
	{ credits: 1_100_000, usd: 4.99 },
	{ credits: 2_500_000, usd: 10.99 },
	{ credits: 5_000_000, usd: 20.99 },
];

/** Usage-based billing: paid plans bought in the Subo dashboard, off by default, capped. */
export const usageBilling = {
	usdPerMillion: 5,
};

/** Free plan daily limits on what the monthly credits pay for. Past them, earned or purchased credits pay. */
export const freeDailyLimits = {
	answers: 500,
	drafts: 5,
	audits: 10,
	summaries: 1,
};

/** Earned credits (install gift, rewards) expire after this many days. Purchased never do. */
export const earnedCredits = {
	installGift: 50_000,
	expiryDays: 90,
};

/** The usage figures as `{placeholder}` values for copy, formatted for `lang`. */
export const usageVars = (lang = 'en') => {
	const nf = new Intl.NumberFormat(lang);
	// Whole amounts without cents ("$5", not "$5.00"); others keep two decimals ("$0.25").
	const usd = (n: number) =>
		new Intl.NumberFormat(lang, {
			style: 'currency',
			currency: 'USD',
			minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
		}).format(n);
	return {
		answerCredits: nf.format(usageRates.answer),
		actionCredits: nf.format(usageRates.action),
		billingRate: usd(usageBilling.usdPerMillion),
		billingPerThousandAnswers: usd((usageBilling.usdPerMillion / 1_000_000) * usageRates.answer * 1000),
		freeAnswers: nf.format(freeDailyLimits.answers),
		freeDrafts: nf.format(freeDailyLimits.drafts),
		freeAudits: nf.format(freeDailyLimits.audits),
		freeSummaries: nf.format(freeDailyLimits.summaries),
		installGift: nf.format(earnedCredits.installGift),
		expiryDays: nf.format(earnedCredits.expiryDays),
		million: nf.format(1_000_000),
	};
};

/**
 * File storage, charged once at upload, same price on Discord and the web (operator decision
 * 2026-11-10; source: subo/docs/releases/2026-11-09-file-uploads.md).
 */
export const fileStorage = {
	creditsPerMB: 200,
	minCreditsPerFile: 10,
	/** How long the one-off charge keeps the file. Say nothing about what happens after. */
	months: 12,
	/** Worked examples, in MB. Copy supplies one label per entry, in the same order. */
	examples: [5, 1, 0.2],
};

/** Credits for one file of `mb` megabytes, the way the app charges it. */
export const fileCost = (mb: number) =>
	Math.max(fileStorage.minCreditsPerFile, Math.ceil(mb * fileStorage.creditsPerMB));

/**
 * Typical Drafting and summary costs, for illustration only: they vary with the job, and the
 * copy says so. 2027 figures: the same dollar cost buys 400,000 credits instead of 500,000,
 * so the 2026 averages (poll draft ~150, Quick Convo draft ~700, summary ~450) scale by 0.8.
 * The brief gives a Quick draft as "about 600 credits"; the others are the scaled averages.
 */
export const typicalCosts = {
	pollDraft: 120,
	convoDraft: 600,
	summary: 360,
};

/**
 * Round DOWN to two significant figures, so "what your plan covers" never overpromises:
 * 714 -> 710, 12,500 -> 12,000, 14 -> 14.
 */
export const roughFloor = (n: number) => {
	if (n < 100) return Math.floor(n);
	const step = 10 ** (Math.floor(Math.log10(n)) - 1);
	return Math.floor(n / step) * step;
};

/**
 * What one plan's credits cover, as `{placeholder}` values for copy: {answers},
 * {convoDrafts}, {pollDrafts}, {summaries}, {screenshots} (the smallest worked file
 * example), {photos} (the largest). Each is the whole allowance spent on that one thing;
 * copy joins them with "or", never "and".
 */
export const allowanceCoverage = (credits: number, lang = 'en') => {
	const nf = new Intl.NumberFormat(lang);
	const files = fileStorage.examples.map(fileCost);
	return {
		answers: nf.format(answersFor(credits)),
		convoDrafts: nf.format(roughFloor(credits / typicalCosts.convoDraft)),
		pollDrafts: nf.format(roughFloor(credits / typicalCosts.pollDraft)),
		summaries: nf.format(roughFloor(credits / typicalCosts.summary)),
		screenshots: nf.format(roughFloor(credits / Math.min(...files))),
		photos: nf.format(roughFloor(credits / Math.max(...files))),
	};
};

const sizeLabel =(nf: Intl.NumberFormat, mb: number) =>
	mb >= 1 ? `${nf.format(mb)} MB` : `${nf.format(Math.round(mb * 1000))} KB`;

/**
 * The file-storage figures as `{placeholder}` values for copy, formatted for `lang`:
 * {perMB} {min} {months}, and per worked example {ex0} {ex0size}, {ex1} {ex1size}, ...
 * Used by the Credits section and by any copy that quotes the rate (the pricing FAQ),
 * so no translation file ever holds a number of its own.
 */
export const fileCreditVars = (lang = 'en') => {
	const nf = new Intl.NumberFormat(lang);
	const vars: Record<string, string> = {
		perMB: nf.format(fileStorage.creditsPerMB),
		min: nf.format(fileStorage.minCreditsPerFile),
		months: nf.format(fileStorage.months),
	};
	fileStorage.examples.forEach((mb, i) => {
		vars[`ex${i}`] = nf.format(fileCost(mb));
		vars[`ex${i}size`] = sizeLabel(nf, mb);
	});
	return vars;
};

/** {pollDraft} {convoDraft} {summary}: the typical Drafting and summary costs, formatted for `lang`. */
export const typicalCostVars = (lang = 'en') => {
	const nf = new Intl.NumberFormat(lang);
	return {
		pollDraft: nf.format(typicalCosts.pollDraft),
		convoDraft: nf.format(typicalCosts.convoDraft),
		summary: nf.format(typicalCosts.summary),
	};
};

/** Replace `{name}` placeholders; unknown names are left as they are. */
export const fillVars = (s: string, vars: Record<string, string | number>) =>
	s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

/**
 * What spends credits. `id` keys the copy in `pricingPage.credits.kinds`. A kind with
 * `live: false` is not rendered: stage future kinds here before they launch.
 */
export const usageKinds: { id: string; live: boolean }[] = [
	{ id: 'answers', live: true },
	{ id: 'actions', live: true },
	{ id: 'ai', live: true },
	{ id: 'files', live: true },
];

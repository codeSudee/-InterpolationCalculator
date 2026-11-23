// The person who writes and maintains the site. Shown in bylines and in Article/Person JSON-LD.
export const author = {
	name: "Sudeepto Jharimunya",
	url: "https://interpcalc.com/about/",
	jobTitle: "Computer science student and developer",
	email: "code.sudeepto@gmail.com",
};

export function personJsonLd() {
	return {
		"@type": "Person",
		name: author.name,
		url: author.url,
		jobTitle: author.jobTitle,
	};
}

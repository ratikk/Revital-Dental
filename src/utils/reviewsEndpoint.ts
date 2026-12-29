// Live Google reviews come from the fetchGoogleReviews Lambda (Revital's own
// Google listing). The address is public: every visitor's browser calls it.
// The GitHub variable, when set, overrides the default. Read this in page
// frontmatter only and pass it down; import.meta.env is unreliable in islands.
export const REVIEWS_ENDPOINT: string = import.meta.env.PUBLIC_GOOGLE_REVIEWS_ENDPOINT
  || 'https://nurdr3myr5iqtpqz4zefo5o64u0orgwr.lambda-url.us-east-1.on.aws/';

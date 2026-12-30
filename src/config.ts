/** Everything you are likely to change later lives here. No secrets. */
export const config = {
  app: {
    // Write the name as it reads mid-sentence; pages capitalize it where needed.
    name: "Lotta",
    // What the app is, as it reads after the name: "Lotta, a private spending tracker".
    kind: "a private spending tracker",
    // The home page headline. social.png shows it too, so redraw that if this changes.
    tagline: "Nobody taught you how to manage money.",
    // Shown wherever the site says when people can get the app. No full stop.
    status: "Coming soon to iPhone",
    // US prices for the Pro upgrade.
    prices: { monthly: "$4.99", yearly: "$29.99", once: "$69.99" },
  },
  // The site's full address, such as "https://example.com", with no slash at the end.
  // While it is empty, pages leave out the tags that need it, including the preview image.
  siteUrl: "",
  // Where the site sits on its host. Only the 404 page uses this, because it can
  // appear at any address. For username.github.io/my-repo/ write "/my-repo/".
  basePath: "/lotta-site/",
  // While this is empty, the footer shows no address and {{contactLink}} is an error.
  contactEmail: "",
};

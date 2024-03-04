module.exports = {
  siteMetadata: {
    title: "Viebeg",
    description:
      "A diversity of products for a diversity of health care needs.",
    author: "@techenfold",
    url: "http://viebeg.com/",
  },
  plugins: [
    "gatsby-plugin-postcss",
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
    "gatsby-plugin-offline",
    {
      resolve: "gatsby-plugin-manifest",
      options: {
        icon: "src/images/favicon.png", // This path is relative to the root of the site.
      },
    },
  ],
}

// Official Devtreez profiles. Only fill in a URL once the profile exists and belongs to Devtreez:
// filled entries show as icons in the footer and are listed in the site's structured data (sameAs).
export const socialLinks = [
  { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/company/devtreez/" },
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com/devtreez/" },
  { id: "x", name: "X (Twitter)", url: "" },
  { id: "facebook", name: "Facebook", url: "" },
  { id: "youtube", name: "YouTube", url: "" },
  { id: "github", name: "GitHub", url: "" },
];

export const activeSocialLinks = socialLinks.filter((s) => /^https:\/\//.test(s.url));

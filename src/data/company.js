// Company facts shown on the site. Only verified information belongs here.
// Founder details are left empty until the owner supplies them (name, role, short bio and an
// optional photo in /public/images). Never add invented team members or experience.
export const founder = {
  name: "",
  role: "Founder",
  bio: "",
  photo: "",
};

// Third-party integrations. Each is used only when configured; nothing here is claimed as live otherwise.
export const integrations = {
  // Calendly scheduling page for the free consultation, e.g. "https://calendly.com/devtreez/consultation".
  calendlyUrl: import.meta.env.VITE_CALENDLY_URL || "",
};

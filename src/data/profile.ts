export const profile = {
  name: "Ferd Aboubakr",
  headline: "Full-Stack Web & Embedded Systems Engineer",
  tagline:
    "I build web products and connected systems with clear interfaces, maintainable architecture, and security considered from the first design step.",
  location: "Nador, Morocco",
  email: import.meta.env.VITE_CONTACT_EMAIL ?? "ferdaboubakr@gmail.com",
  phone: "+212 621 07 53 77",
  phoneHref: "tel:+212621075377",
  github: "https://github.com/ferd-aboubakr",
  linkedin: "https://www.linkedin.com/in/ferd-a-319950156/",
  focus: ["Security by design", "Frontend architecture", "Backend APIs", "Embedded systems", "AI agent workflows"],
  availability: "Open to full-stack, AI engineering, and embedded collaborations.",
} as const;

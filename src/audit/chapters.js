// The report's chapters, in order. Drives the margin rail, the stamps, the
// self-audit and the scroll-spy. `id` is the section id in the document.
export const chapters = [
  { id: "top", tc: "00", label: "Title page" },
  { id: "highlights", tc: "01", label: "Highlights" },
  { id: "about", tc: "02", label: "About" },
  { id: "services", tc: "03", label: "Services" },
  { id: "skills", tc: "04", label: "Skills" },
  { id: "experience", tc: "05", label: "Experience" },
  { id: "projects", tc: "06", label: "Projects" },
  { id: "ai-testing", tc: "07", label: "AI Testing" },
  { id: "tools", tc: "08", label: "Free Tools" },
  { id: "articles", tc: "09", label: "Articles" },
  { id: "process", tc: "10", label: "Process" },
  { id: "testimonials", tc: "11", label: "Testimonials" },
  { id: "credentials", tc: "12", label: "Credentials" },
  { id: "result", tc: "13", label: "Result" },
  { id: "contact", tc: "14", label: "Contact" },
];

export const chapterIds = chapters.map((c) => c.id);

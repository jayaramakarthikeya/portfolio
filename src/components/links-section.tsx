import Link from "next/link"

const links = [
  { title: "email", href: "mailto:hey@jkarthik.com" },
  { title: "github", href: "https://github.com/jayaramakarthikeya" },
  { title: "linkedin", href: "https://www.linkedin.com/in/karthikeya-jayaram/" },
]

export function LinksSection() {
  return (
    <section className="animate-fade-in-up">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center text-white">
        <span className="text-accent mr-2">*</span> links
      </h2>
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm mb-10">
        {links.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            className="text-gray-400 hover:text-accent transition-colors duration-200"
          >
            {link.title}
          </Link>
        ))}
      </div>
    </section>
  );
}

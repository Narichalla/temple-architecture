
import Image from "next/image";

const projects = [
  {
    title: "Sacred Stone Architecture",
    category: "TEMPLE EXTERIOR",
    location: "Traditional Indian Temple Design",
    image: "/images/projects/temple-exterior.jpg",
  },
  {
    title: "The Art of Mandapa",
    category: "PILLAR & MANDAPA DESIGN",
    location: "Traditional Stone Craftsmanship",
    image: "/images/projects/mandapa-interior.jpg",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#202224] py-24 md:py-32"
    >
      <div className="site-container">

        {/* Section heading */}
        <div className="mb-16 max-w-2xl">
          <span className="text-xs tracking-[0.3em] text-[#A8AAAD]">
            SELECTED WORK
          </span>

          <h2 className="mt-6 font-heading text-4xl leading-tight text-[#D5D5D2] md:text-6xl">
            Architecture
            <br />
            <span className="text-[#A8AAAD]">
              Carved in Stone.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-8 text-[#D5D5D2]/65">
            Discover our approach to sacred architecture,
            where traditional craftsmanship meets timeless
            architectural design.
          </p>
        </div>

        {/* Project gallery */}
        <div className="grid gap-12 md:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.title} className="group">

              <div className="relative h-[320px] overflow-hidden md:h-[440px]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-7 flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] tracking-[0.25em] text-[#A8AAAD]">
                    {project.category}
                  </span>

                  <h3 className="mt-3 font-heading text-2xl text-[#D5D5D2] md:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs text-[#D5D5D2]/55">
                    {project.location}
                  </p>
                </div>

                <span className="text-sm text-[#A8AAAD]">
                  0{index + 1}
                </span>
              </div>

              <div className="mt-6 h-px bg-[#A8AAAD]/20 transition-colors group-hover:bg-[#A8AAAD]/70" />
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}


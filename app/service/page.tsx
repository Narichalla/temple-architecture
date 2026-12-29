
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    number: "01",
    title: "Temple Architectural Design",
    description:
      "Architectural planning and design inspired by traditional Indian temple architecture, proportions and sacred spaces.",
    image: "/images/projects/temple-exterior.jpg",
  },
  {
    number: "02",
    title: "Mandapa & Pillar Design",
    description:
      "Detailed design of mandapas, pillars and traditional architectural elements that define the character of a temple.",
    image: "/images/projects/mandapa-interior.jpg",
  },
  {
    number: "03",
    title: "Stone Carving & Sculpture",
    description:
      "Intricate stonework, sculptures and decorative elements rooted in traditional craftsmanship.",
    image: "/images/craftsmanship/stone-carving.jpg",
  },
];

export default function ServicePage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#171819] pt-20 text-[#D5D5D2]">
        <section className="site-container py-24 md:py-32">
          <span className="text-xs tracking-[0.3em] text-[#A8AAAD]">
            WHAT WE DO
          </span>

          <h1 className="mt-6 max-w-4xl font-heading text-5xl leading-tight md:text-7xl">
            Our Services.
            <br />
            <span className="text-[#A8AAAD]">
              Crafted with Purpose.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-[#D5D5D2]/65 md:text-base">
            From architectural planning to intricate stone craftsmanship,
            we bring traditional temple architecture and thoughtful design
            together.
          </p>
        </section>

        <section className="site-container pb-28">
          <div className="space-y-20">
            {services.map((service) => (
              <article
                key={service.number}
                className="grid items-center gap-9 border-t border-white/10 pt-8 md:grid-cols-2 md:gap-16"
              >
                <div className="relative aspect-[4/3] overflow-hidden border border-white/10">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover brightness-[0.82] saturate-[0.7]"
                  />
                </div>

                <div>
                  <span className="text-xs tracking-[0.25em] text-[#A8AAAD]">
                    SERVICE {service.number}
                  </span>

                  <h2 className="mt-5 font-heading text-3xl leading-tight md:text-5xl">
                    {service.title}
                  </h2>

                  <p className="mt-6 max-w-lg text-sm leading-8 text-[#D5D5D2]/65">
                    {service.description}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-8 inline-block border-b border-[#A8AAAD] pb-2 text-xs tracking-[0.15em] text-[#D5D5D2] hover:text-[#A8AAAD]"
                  >
                    DISCUSS YOUR PROJECT →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

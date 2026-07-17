"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import hero_img from "@/app/assets/img/academic/hero_img.png";
import tag_1 from "@/app/assets/img/academic/tag_1.png";
import tag_2 from "@/app/assets/img/academic/tag_2.png";
import tag_3 from "@/app/assets/img/academic/tag_3.png";
import uk from "@/app/assets/img/countries/uk.jpg";
import germany from "@/app/assets/img/countries/germany.jpg";
import nl from "@/app/assets/img/countries/netherlands.jpg";
import ca from "@/app/assets/img/countries/canada.jpg";
import aus from "@/app/assets/img/countries/australia.jpg";
import nz from "@/app/assets/img/countries/newzealand.jpg";
import ire from "@/app/assets/img/countries/uk.jpg";
import fr from "@/app/assets/img/countries/france.jpg";
import sw from "@/app/assets/img/countries/swedan.jpg";
import usa from "@/app/assets/img/countries/usa.jpg";
import dubai from "@/app/assets/img/countries/dubai.png";
import poland from "@/app/assets/img/countries/poland.jpg";
import Link from "next/link";

const destinations = [
  {
    name: "United Kingdom",
    slug: "united-kingdom",
    image: uk,
    description:
      "World-leading academic excellence with strong post-study work opportunities.",
  },
  {
    name: "Germany",
    slug: "germany",
    image: germany,
    description:
      "Innovation-driven, tuition-friendly education with strong STEM focus.",
  },
  {
    name: "Netherlands",
    slug: "netherlands",
    image: nl,
    description: "English-taught programs with global career pathways.",
  },
  {
    name: "Canada",
    slug: "canada",
    image: ca,
    description:
      "High-quality education with attractive immigration and PR pathways.",
  },
  {
    name: "Australia",
    slug: "australia",
    image: aus,
    description:
      "Globally recognized universities with strong post-study work rights.",
  },
  {
    name: "New Zealand",
    slug: "new-zealand",
    image: nz,
    description:
      "Safe, research-focused education with practical learning exposure.",
  },
  {
    name: "Ireland",
    slug: "ireland",
    image: ire,
    description:
      "European tech hub with strong graduate employability outcomes.",
  },
  {
    name: "France",
    slug: "france",
    image: fr,
    description:
      "Affordable public education with growing English-medium programs.",
  },
  {
    name: "Sweden",
    slug: "sweden",
    image: sw,
    description: "Innovation-led economy with sustainability-driven education.",
  },
  {
    name: "United States",
    slug: "united-states",
    image: usa,
    description:
      "Diverse institutions offering global research and career opportunities.",
  },
  {
    name: "Dubai / UAE",
    slug: "dubai-uae",
    image: dubai, // import this image as `dubai`
    description:
      "Visit visas, employment visas, and family visit applications with quick turnaround.",
  },
  {
    name: "Poland",
    slug: "poland",
    image: poland, // import this image as `poland`
    description:
      "Seasonal and general work visas with employer coordination support.",
  },
];
export default function Countries() {
  return (
    <main className="min-w-full">
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 1.5,
          ease: "easeInOut",
        }}
        className="transparent-hero-odd rounded-md h-full lg:my-10 mt-32 mx-2 text-whitey"
      >
        <div className="w-full h-full bg-cover bg-center box-container-transparent pt-5 px-5">
          <div className="flex lg:flex-row flex-col lg:justify-between justify-center items-center lg:pt-32">
            <div className="w-full h-full relative overflow-hidden">
              <div className="flex flex-col justify-end items-end relative">
                <Image src={hero_img} className="z-10" alt="hero" />

                <motion.div
                  animate={{ x: [0, -5, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="z-20 absolute lg:right-[27em] right-28 lg:bottom-16 bottom-4 lg:w-fit w-[60%]"
                >
                  <Image src={tag_1} alt="tag 1" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="z-20 absolute lg:right-40 right-0 lg:-bottom-10 -bottom-9 lg:w-fit w-[60%]"
                >
                  <Image src={tag_2} alt="tag 2" />
                </motion.div>
                <motion.div
                  animate={{ x: [0, -10, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="z-20 absolute lg:-right-30 lg:bottom-12 bottom-2 -right-12 lg:w-fit w-[60%]"
                >
                  <Image src={tag_3} alt="tag 3" />
                </motion.div>
              </div>
            </div>{" "}
            <div className="lg:px-28 lg:text-left ">
              <h1 className="font-bold lg:text-4xl text-xl leading-snug">
                Study in the World&apos;s <br />
                Migration Destinations
              </h1>
              <p className="lg:w-[85%] w-full py-5 lg:text-xl text-sm">
                Find your ideal study destination with expert guidance on
                admissions, visas, and post-study opportunities.
              </p>
            </div>
          </div>
        </div>
      </motion.section>
      <div className="text-center mt-20 mb-20 lg:px-0 px-10">
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 1.5,
            ease: "easeInOut",
          }}
          className="text-4xl text-primary lg:text-6xl font-bold tracking-tight"
        >
          European Study Destinations
        </motion.h1>
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 1.5,
            ease: "easeInOut",
          }}
          className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg"
        >
          Access globally ranked universities, career-focused degrees, and
          post-study work pathways through structured consultancy guidance.
        </motion.p>
      </div>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 1.5,
          ease: "easeInOut",
        }}
        className="py-10 lg:px-0 px-5"
      >
        <div className="flex flex-wrap lg:px-10 gap-10 justify-center items-center">
          {destinations.map((des, index) => (
            <div
              key={index}
              className="group rounded-3xl overflow-hidden shadow-xl bg-white w-87.5 pb-5 flex flex-col items-center"
            >
              <Image
                width={500}
                height={500}
                src={des.image}
                alt={des.name}
                className="h-64 w-full object-cover group-hover:scale-105 transition-all duration-500"
              />
              <div className="py-8 px-4 text-center">
                <h2 className="text-2xl font-semibold ">{des.name}</h2>
                <p className="mt-4 text-sm text-gray-600">{des.description}</p>
              </div>
              <Link href={`/countries/${des.slug}`}>
                <button className="mt-4 system-btn transition">
                  View Universities
                </button>
              </Link>
            </div>
          ))}
        </div>
      </motion.div>
    </main>
  );
}

import { kebabCase, kebabArray } from "@/utils/utils";
import { Project } from "types";

const projects: Project[] = [
  {
    id: 0,
    title: "Rehman Inqlabi Dawakhana",
    desc: "PHP and MySQL clinic website built for a Hafizabad herbal practice with responsive layout and speed tuning.",
    img: "/static/projects/dawakhana.png",
    link: "https://rehmanduakhana.site.je",
    github: "https://github.com/muneeb1882007-beep",
    tags: ["PHP", "MySQL", "HTML/CSS", "JavaScript"],
  },
  {
    id: 1,
    title: "Gym Management DBMS",
    desc: "Normalized relational schema, Chen-notation ERD, SQL queries, and views for BSCS Database Systems.",
    img: "/static/projects/db-project.png",
    link: "https://github.com/muneeb1882007-beep",
    github: "https://github.com/muneeb1882007-beep",
    tags: ["MySQL", "ERD", "SQL Views", "DBMS"],
  },
  {
    id: 2,
    title: "ImagineArt Founding Core Builder",
    desc: "Verified Top 50 open-source builder credential (#7 certificate, IA-2026-T50-17BB4A64) with 2 merged PRs.",
    img: "/static/projects/imagineart-oss.png",
    link: "https://oss.imagine.art/certificate/muneeb1882007-beep",
    github: "https://github.com/imagine-art",
    tags: ["Open Source", "TypeScript", "GitHub", "AI Tools"],
  },
  {
    id: 3,
    title: "BitcoinTemp",
    desc: "A fun way to check the price of bitcoin! Cloudy days, sunny days, and Bitcoin Storms!",
    img: "/static/projects/bitcointemp.png",
    link: "https://ingredo.vercel.app",
    tags: ["React", "NextJS", "SCSS", "API"],
  },
  {
    id: 4,
    title: "Create HTML Boilerplate",
    desc: "Generate a vanilla HTML boilerplate in a flash!",
    img: "/static/projects/create-html-boilerplate.png",
    link: "https://ingredo.vercel.app",
    github: "https://github.com/sx4im/ingredo",
    tags: ["Node", "Javascript", "NPM", "HTML"],
  },
  {
    id: 5,
    title: "8 Ball in your CLI",
    desc: "An 8 ball simulation in your CLI built with Rust!",
    img: "/static/projects/8ball-rust.png",
    link: "https://ingredo.vercel.app",
    github: "https://github.com/sx4im/ingredo",
    tags: ["Rust", "CLI", "Game"],
  },
  {
    id: 6,
    title: "DontLeaveMe 😭",
    desc: "Beg for users to stay on your website.",
    img: "/static/projects/dontleaveme.png",
    link: "https://ingredo.vercel.app",
    github: "https://github.com/sx4im/ingredo",
    tags: ["Javascript", "NPM"],
  },
  {
    id: 7,
    title: "Madlibs",
    desc: "A simple version of Madlibs built for the web!",
    img: "/static/projects/madlibs.png",
    link: "https://ingredo.vercel.app",
    github: "https://github.com/sx4im/ingredo",
    tags: ["HTML", "CSS", "Javascript"],
  },
];

export const allTags = []

projects.forEach((project) => {
  project.tags.forEach((tag) => !allTags.includes(tag) && allTags.push(tag))
});

export const allKebabTags = allTags.map(tag => (
  kebabCase(tag)
))

export default projects

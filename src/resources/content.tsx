import {
  About,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Social,
  Work,
} from "@/types";
import { Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "A.",
  lastName: "Chethan",
  name: "A. Chethan",
  role: "AI & Machine Learning Student",
  avatar: "/images/avatar.jpg",
  email: "chethanaparadapu14@gmail.com",
  location: "Asia/Kolkata",
  languages: ["English", "Telugu", "Hindi"],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about technology and engineering</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/chethanaparadapu14",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/chethan-aparadapu-3392ba343/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: "mailto:chethanaparadapu14@gmail.com",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description:
    "Portfolio of A. Chethan, an AI and Machine Learning student focused on building intelligent software and modern web applications.",

  headline: <>Building Intelligent Solutions with AI & Full Stack Development</>,

  featured: {
    display: false,
    title: <></>,
    href: "",
  },

  subline: (
    <>
      I'm{" "}
      <Text as="span" size="xl" weight="strong">
        A. Chethan
      </Text>
      , a 2nd Year B.Tech student specializing in{" "}
      <strong>Artificial Intelligence & Machine Learning</strong>.
      <br />
      I build AI applications, full-stack projects, and practical software
      solutions while continuously exploring modern technologies.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Learn more about ${person.name}, an AI & Machine Learning student focused on software development and emerging technologies.`,

  tableOfContent: {
    display: true,
    subItems: false,
  },

  avatar: {
    display: true,
  },

  calendar: {
    display: true,
    link: "mailto:chethanaparadapu14@gmail.com",
  },

  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I'm A. Chethan, a 2nd Year B.Tech student specializing in Artificial
        Intelligence & Machine Learning (AIML).
        <br />
        <br />
        I'm interested in Artificial Intelligence, Machine Learning, Full Stack
        Development, and modern web technologies. I enjoy turning ideas into
        practical projects and continuously improving my technical skills.
        <br />
        <br />
        My goal is to become a strong Software Engineer and contribute to
        impactful products that solve real-world problems.
      </>
    ),
  },

  work: {
    display: false,
    title: "Experience",
    experiences: [],
  },

  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Keshav Memorial College of Engineering (KMCE)",
        description: (
          <>
            B.Tech – Artificial Intelligence & Machine Learning
            <br />
            2025 – 2029
          </>
        ),
      },
      {
        name: "Resonance Junior College",
        description: <>Intermediate – MPC</>,
      },
      {
        name: "Geethanjali Digi School",
        description: <>Secondary School Certificate (SSC)</>,
      },
    ],
  },

  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Programming",
        description: <>Python, Java, C, JavaScript, HTML, CSS</>,
        tags: [],
        images: [],
      },
      {
        title: "AI & Machine Learning",
        description: (
          <>Machine Learning, NumPy, Pandas, Matplotlib, Scikit-learn</>
        ),
        tags: [],
        images: [],
      },
      {
        title: "Web Development",
        description: <>React, Next.js, FastAPI</>,
        tags: [],
        images: [],
      },
      {
        title: "Tools & Technologies",
        description: <>Git, GitHub, Linux, SQL</>,
        tags: [],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about technology and development",
  description: `Technical articles and insights from ${person.name}`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `AI, software development, and full-stack projects by ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Gallery – ${person.name}`,
  description: `A visual collection by ${person.name}`,

  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "Project and technology showcase",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "Technology showcase",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "Development workspace",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "Technology project",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "Development project",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "Software development showcase",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "Technology showcase",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "Project showcase",
      orientation: "vertical",
    },
  ],
};

export {
  person,
  social,
  newsletter,
  home,
  about,
  blog,
  work,
  gallery,
};
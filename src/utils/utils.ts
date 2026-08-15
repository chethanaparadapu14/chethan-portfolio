import fs from "fs";
import path from "path";
import matter from "gray-matter";

type Team = {
  name: string;
  role: string;
  avatar: string;
  linkedIn: string;
};

type Metadata = {
  title: string;
  subtitle?: string;
  publishedAt: string;
  summary: string;
  image?: string;
  images: string[];
  tag?: string | string[];
  team: Team[];
  link?: string;
};

function getMDXFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    throw new Error(`MDX directory not found: ${dir}`);
  }

  return fs
    .readdirSync(dir)
    .filter((file) => path.extname(file).toLowerCase() === ".mdx");
}

function readMDXFile(filePath: string) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`MDX file not found: ${filePath}`);
  }

  const rawContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(rawContent);

  const metadata: Metadata = {
    title: data.title || "",
    subtitle: data.subtitle || "",
    publishedAt: data.publishedAt || "",
    summary: data.summary || "",
    image: data.image || "",
    images: Array.isArray(data.images) ? data.images : [],
    tag: data.tag || "",
    team: Array.isArray(data.team) ? data.team : [],
    link: data.link || "",
  };

  return {
    metadata,
    content,
  };
}

function getMDXData(dir: string) {
  const mdxFiles = getMDXFiles(dir);

  return mdxFiles.map((file) => {
    const filePath = path.join(dir, file);
    const { metadata, content } = readMDXFile(filePath);

    const slug = path.basename(file, path.extname(file));

    return {
      metadata,
      slug,
      content,
    };
  });
}

export function getPosts(
  customPath: string[] = ["", "", "", ""]
) {
  const postsDir = path.join(process.cwd(), ...customPath);

  return getMDXData(postsDir);
}
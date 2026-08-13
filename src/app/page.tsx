import {
  Heading,
  Text,
  Button,
  Avatar,
  RevealFx,
  Column,
  Badge,
  Row,
  Schema,
  Meta,
} from "@once-ui-system/core";

import { home, about, person, baseURL } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  return (
    <Column
      maxWidth="m"
      gap="xl"
      paddingY="12"
      horizontal="center"
    >
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      {/* HERO SECTION */}
      <Column
        fillWidth
        horizontal="center"
        gap="m"
        paddingY="24"
      >
        <RevealFx
          fillWidth
          horizontal="center"
          paddingBottom="24"
        >
          <Badge
            background="brand-alpha-weak"
            paddingX="12"
            paddingY="4"
            onBackground="neutral-strong"
            textVariant="label-default-s"
            arrow={false}
          >
            AI & Machine Learning • Full Stack Development
          </Badge>
        </RevealFx>

        <RevealFx
          translateY="4"
          fillWidth
          horizontal="center"
          paddingBottom="16"
        >
          <Heading
            wrap="balance"
            variant="display-strong-l"
          >
            Building Intelligent
            <br />
            Solutions with AI & Full Stack
          </Heading>
        </RevealFx>

        <RevealFx
          translateY="8"
          delay={0.2}
          fillWidth
          horizontal="center"
          paddingBottom="24"
        >
          <Text
            wrap="balance"
            onBackground="neutral-weak"
            variant="heading-default-xl"
          >
            I'm A. Chethan, a 2nd Year B.Tech AIML student
            passionate about Artificial Intelligence,
            Machine Learning, and modern web development.
          </Text>
        </RevealFx>

        {/* ACTION BUTTONS */}
        <RevealFx
          paddingTop="8"
          delay={0.4}
          horizontal="center"
        >
          <Row
            gap="12"
            vertical="center"
            horizontal="center"
          >
            <Button
              href={about.path}
              variant="primary"
              size="m"
              arrowIcon
            >
              About Me
            </Button>

            <Button
              href="/work"
              variant="secondary"
              size="m"
              arrowIcon
            >
              View Projects
            </Button>
          </Row>
        </RevealFx>

        {/* PROFILE */}
        <RevealFx
          paddingTop="24"
          delay={0.5}
          horizontal="center"
        >
          <Avatar
            src={person.avatar}
            size="xl"
          />
        </RevealFx>
      </Column>

      {/* SHORT INTRO */}
      <RevealFx
        delay={0.6}
        fillWidth
        horizontal="center"
      >
        <Column
          maxWidth="s"
          horizontal="center"
          align="center"
          gap="m"
        >
          <Heading variant="heading-strong-xl">
            Exploring AI. Building Products.
          </Heading>

          <Text
            wrap="balance"
            onBackground="neutral-weak"
            variant="body-default-l"
          >
            I build projects using Python, Machine Learning,
            React, Next.js, and modern web technologies.
            My goal is to become a strong Software Engineer
            and build impactful AI solutions.
          </Text>
        </Column>
      </RevealFx>
    </Column>
  );
}
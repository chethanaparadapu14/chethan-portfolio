import {
  Avatar,
  Button,
  Column,
  Heading,
  Icon,
  IconButton,
  Meta,
  Row,
  Schema,
  Tag,
  Text,
} from "@once-ui-system/core";
import { baseURL, about, person, social } from "@/resources";
import TableOfContents from "@/components/about/TableOfContents";
import styles from "@/components/about/about.module.scss";
import React from "react";

export async function generateMetadata() {
  return Meta.generate({
    title: about.title,
    description: about.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(about.title)}`,
    path: about.path,
  });
}

export default function About() {
  const structure = [
    {
      title: about.intro.title,
      display: about.intro.display,
      items: [],
    },
    {
      title: about.studies.title,
      display: about.studies.display,
      items: about.studies.institutions.map(
        (institution) => institution.name,
      ),
    },
    {
      title: about.technical.title,
      display: about.technical.display,
      items: about.technical.skills.map((skill) => skill.title),
    },
    {
      title: "Achievements",
      display: true,
      items: [],
    },
    {
      title: "Certifications",
      display: true,
      items: [],
    },
    {
      title: "Documents",
      display: true,
      items: [],
    },
    {
      title: "Career Objective",
      display: true,
      items: [],
    },
  ];

  const certifications = [
    {
      icon: "🐍",
      title: "Python Programming",
      description:
        "Python programming fundamentals, problem solving and practical development.",
    },
    {
      icon: "☕",
      title: "Java Programming",
      description:
        "Core Java, object-oriented programming and programming fundamentals.",
    },
    {
      icon: "🔧",
      title: "Git & GitHub",
      description:
        "Version control, repositories, Git workflows and collaborative development.",
    },
    {
      icon: "🤖",
      title: "Machine Learning",
      description:
        "Machine learning fundamentals, algorithms and practical applications.",
    },
  ];

  const achievements = [
    "Building AI and full-stack projects",
    "Active GitHub development",
    "Programming practice with Python and Java",
    "Machine Learning and Deep Learning development",
  ];

  const documents = [
    {
      icon: "📄",
      title: "Resume",
      description: "Professional resume will be available here.",
    },
    {
      icon: "🎓",
      title: "Internship Certificates",
      description: "Internship documentation will be added here.",
    },
    {
      icon: "📁",
      title: "Project Reports",
      description: "Detailed project documentation will be added here.",
    },
    {
      icon: "📚",
      title: "Research Papers",
      description: "Research publications and technical papers will appear here.",
    },
  ];

  return (
    <Column maxWidth="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={`/api/og/generate?title=${encodeURIComponent(about.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      {/* TABLE OF CONTENTS */}
      {about.tableOfContent.display && (
        <Column
          left="0"
          style={{
            top: "50%",
            transform: "translateY(-50%)",
          }}
          position="fixed"
          paddingLeft="24"
          gap="32"
          s={{ hide: true }}
        >
          <TableOfContents structure={structure} about={about} />
        </Column>
      )}

      <Row fillWidth s={{ direction: "column" }} horizontal="center">

        {/* PROFILE */}
        {about.avatar.display && (
          <Column
            className={styles.avatar}
            top="64"
            fitHeight
            position="sticky"
            s={{
              position: "relative",
              style: { top: "auto" },
            }}
            xs={{
              style: { top: "auto" },
            }}
            minWidth="160"
            paddingX="l"
            paddingBottom="xl"
            gap="m"
            flex={3}
            horizontal="center"
          >
            <Avatar src={person.avatar} size="xl" />

            <Row gap="8" vertical="center">
              <Icon
                onBackground="accent-weak"
                name="globe"
              />
              {person.location}
            </Row>

            {person.languages &&
              person.languages.length > 0 && (
                <Row wrap gap="8">
                  {person.languages.map((language, index) => (
                    <Tag key={index} size="l">
                      {language}
                    </Tag>
                  ))}
                </Row>
              )}
          </Column>
        )}

        {/* MAIN CONTENT */}
        <Column
          className={styles.blockAlign}
          flex={9}
          maxWidth={40}
        >

          {/* INTRO */}
          <Column
            id={about.intro.title}
            fillWidth
            minHeight="160"
            vertical="center"
            marginBottom="32"
          >
            <Heading
              className={styles.textAlign}
              variant="display-strong-xl"
            >
              {person.name}
            </Heading>

            <Text
              className={styles.textAlign}
              variant="display-default-xs"
              onBackground="neutral-weak"
            >
              {person.role}
            </Text>

            {social.length > 0 && (
              <Row
                className={styles.blockAlign}
                paddingTop="20"
                paddingBottom="8"
                gap="8"
                wrap
                horizontal="center"
                fitWidth
              >
                {social
                  .filter((item) => item.essential)
                  .map(
                    (item) =>
                      item.link && (
                        <React.Fragment key={item.name}>

                          <Row s={{ hide: true }}>
                            <Button
                              href={item.link}
                              prefixIcon={item.icon}
                              label={item.name}
                              size="s"
                              weight="default"
                              variant="secondary"
                            />
                          </Row>

                          <Row hide s={{ hide: false }}>
                            <IconButton
                              size="l"
                              href={item.link}
                              icon={item.icon}
                              variant="secondary"
                            />
                          </Row>

                        </React.Fragment>
                      ),
                  )}
              </Row>
            )}
          </Column>

          {/* INTRODUCTION */}
          {about.intro.display && (
            <Column
              textVariant="body-default-l"
              fillWidth
              gap="m"
              marginBottom="xl"
            >
              {about.intro.description}
            </Column>
          )}

          {/* EDUCATION */}
          {about.studies.display && (
            <>
              <Heading
                as="h2"
                id={about.studies.title}
                variant="display-strong-s"
                marginBottom="m"
              >
                {about.studies.title}
              </Heading>

              <Column
                fillWidth
                gap="l"
                marginBottom="40"
              >
                {about.studies.institutions.map(
                  (institution, index) => (
                    <Column
                      key={`${institution.name}-${index}`}
                      fillWidth
                      gap="4"
                      border="neutral-medium"
                      radius="l"
                      padding="l"
                      style={{
                        transition: "all 0.25s ease",
                      }}
                    >
                      <Text
                        id={institution.name}
                        variant="heading-strong-l"
                      >
                        {institution.name}
                      </Text>

                      <Text
                        variant="heading-default-xs"
                        onBackground="neutral-weak"
                      >
                        {institution.description}
                      </Text>
                    </Column>
                  ),
                )}
              </Column>
            </>
          )}

          {/* TECHNICAL SKILLS */}
          {about.technical.display && (
            <>
              <Heading
                as="h2"
                id={about.technical.title}
                variant="display-strong-s"
                marginBottom="40"
              >
                {about.technical.title}
              </Heading>

              <Column
                fillWidth
                gap="l"
                marginBottom="40"
              >
                {about.technical.skills.map(
                  (skill, index) => (
                    <Column
                      key={`${skill.title}-${index}`}
                      fillWidth
                      gap="4"
                      border="neutral-medium"
                      radius="l"
                      padding="l"
                    >
                      <Text
                        id={skill.title}
                        variant="heading-strong-l"
                      >
                        {skill.title}
                      </Text>

                      <Text
                        variant="body-default-m"
                        onBackground="neutral-weak"
                      >
                        {skill.description}
                      </Text>

                      {skill.tags &&
                        skill.tags.length > 0 && (
                          <Row
                            wrap
                            gap="8"
                            paddingTop="8"
                          >
                            {skill.tags.map(
                              (tag, tagIndex) => (
                                <Tag
                                  key={`${skill.title}-${tagIndex}`}
                                  size="l"
                                  prefixIcon={tag.icon}
                                >
                                  {tag.name}
                                </Tag>
                              ),
                            )}
                          </Row>
                        )}
                    </Column>
                  ),
                )}
              </Column>
            </>
          )}

          {/* ACHIEVEMENTS */}
          <Heading
            id="Achievements"
            as="h2"
            variant="display-strong-s"
            marginTop="40"
            marginBottom="m"
          >
            Achievements
          </Heading>

          <Column
            fillWidth
            gap="12"
            marginBottom="40"
          >
            {achievements.map((achievement, index) => (
              <Row
                key={index}
                fillWidth
                vertical="center"
                gap="16"
                border="neutral-medium"
                radius="l"
                padding="l"
              >
                <Text variant="heading-strong-s">
                  ⭐
                </Text>

                <Text
                  variant="body-default-m"
                  onBackground="neutral-weak"
                >
                  {achievement}
                </Text>
              </Row>
            ))}
          </Column>

          {/* CERTIFICATIONS */}
          <Heading
            id="Certifications"
            as="h2"
            variant="display-strong-s"
            marginTop="40"
            marginBottom="m"
          >
            Certifications
          </Heading>

          <Text
            variant="body-default-m"
            onBackground="neutral-weak"
            marginBottom="l"
          >
            Professional certifications and learning milestones.
          </Text>

          <Column
            fillWidth
            gap="16"
            marginBottom="40"
          >
            {certifications.map((certificate, index) => (
              <Row
                key={index}
                fillWidth
                vertical="center"
                gap="20"
                border="neutral-medium"
                radius="l"
                padding="l"
                style={{
                  transition:
                    "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
                  cursor: "default",
                }}
              >

                {/* CERTIFICATE ICON */}
                <Column
                  horizontal="center"
                  vertical="center"
                  style={{
                    width: "58px",
                    height: "58px",
                    minWidth: "58px",
                    borderRadius: "16px",
                    background:
                      "rgba(70, 150, 255, 0.12)",
                    border:
                      "1px solid rgba(100, 180, 255, 0.25)",
                    fontSize: "28px",
                  }}
                >
                  {certificate.icon}
                </Column>

                {/* CERTIFICATE DETAILS */}
                <Column
                  fillWidth
                  gap="8"
                >
                  <Text
                    variant="heading-strong-m"
                  >
                    {certificate.title}
                  </Text>

                  <Text
                    variant="body-default-s"
                    onBackground="neutral-weak"
                  >
                    {certificate.description}
                  </Text>

                  <Row
                    gap="8"
                    vertical="center"
                    paddingTop="4"
                  >
                    <Tag size="s">
                      Coming Soon
                    </Tag>

                    <Text
                      variant="body-default-xs"
                      onBackground="neutral-weak"
                    >
                      Certificate will be uploaded soon
                    </Text>
                  </Row>
                </Column>

              </Row>
            ))}
          </Column>

          {/* DOCUMENTS */}
          <Heading
            id="Documents"
            as="h2"
            variant="display-strong-s"
            marginTop="40"
            marginBottom="m"
          >
            Documents
          </Heading>

          <Column
            fillWidth
            gap="12"
            marginBottom="40"
          >
            {documents.map((document, index) => (
              <Row
                key={index}
                fillWidth
                vertical="center"
                gap="16"
                border="neutral-medium"
                radius="l"
                padding="l"
              >
                <Text
                  variant="heading-strong-s"
                >
                  {document.icon}
                </Text>

                <Column fillWidth gap="4">
                  <Text variant="heading-strong-s">
                    {document.title}
                  </Text>

                  <Text
                    variant="body-default-s"
                    onBackground="neutral-weak"
                  >
                    {document.description}
                  </Text>
                </Column>

                <Text
                  variant="heading-strong-s"
                  onBackground="accent-weak"
                >
                  →
                </Text>
              </Row>
            ))}
          </Column>

          {/* CAREER OBJECTIVE */}
          <Heading
            id="Career Objective"
            as="h2"
            variant="display-strong-s"
            marginTop="40"
            marginBottom="m"
          >
            Career Objective
          </Heading>

          <Column
            fillWidth
            gap="16"
            border="neutral-medium"
            radius="l"
            padding="xl"
            marginBottom="40"
            style={{
              background:
                "linear-gradient(135deg, rgba(40, 100, 200, 0.18), rgba(10, 20, 40, 0.2))",
            }}
          >
            <Text variant="heading-strong-l">
              Building the Future with AI
            </Text>

            <Text
              variant="body-default-m"
              onBackground="neutral-weak"
            >
              To become a Software Engineer specializing in
              Artificial Intelligence and Full Stack Development,
              building practical products that solve real-world
              problems.
            </Text>

            <Row wrap gap="8">
              <Tag size="l">
                Artificial Intelligence
              </Tag>

              <Tag size="l">
                Machine Learning
              </Tag>

              <Tag size="l">
                Full Stack Development
              </Tag>

              <Tag size="l">
                Software Engineering
              </Tag>
            </Row>
          </Column>

          {/* FOOTER */}
          <Column
            fillWidth
            horizontal="center"
            vertical="center"
            paddingTop="xl"
            paddingBottom="xl"
            gap="8"
          >
            <Text
              variant="body-default-s"
              onBackground="neutral-weak"
            >
              AI & Machine Learning • Full Stack Development
            </Text>

            <Text
              variant="body-default-s"
              onBackground="neutral-weak"
            >
              A. Chethan
            </Text>
          </Column>

        </Column>
      </Row>
    </Column>
  );
}
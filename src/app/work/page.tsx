import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ExpandableList } from "@/components/expandable/ExpandableList";
import { workExperience } from "@/data/work";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work Experience | Shiv Jhalani",
  description:
    "Shiv Jhalani’s work experience, from INRIX and Santa Clara to his current role as a software engineer on Stripe’s Agentic Commerce team.",
};

export default function WorkPage() {
  return (
    <Section variant="compact">
      <Container>
        <PageHeader
          kicker="Work"
          title="Work Experience"
          description="I’m a software engineer on Stripe’s Agentic Commerce team. My previous roles include work at INRIX and Santa Clara."
        />
        <ExpandableList items={workExperience} />
      </Container>
    </Section>
  );
}

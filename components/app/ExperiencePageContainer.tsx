import ExperiencePage from "@/components/design/ExperiencePage";
import { copyright, projects } from "@/lib/content";

export default function ExperiencePageContainer() {
  return <ExperiencePage projects={projects} copyright={copyright} />;
}

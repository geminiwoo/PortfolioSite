import ExperiencePage from "@/components/design/ExperiencePage";
import { copyright, impacts, projects, services } from "@/lib/content";

export default function ExperiencePageContainer() {
  return <ExperiencePage projects={projects} services={services} impacts={impacts} copyright={copyright} />;
}

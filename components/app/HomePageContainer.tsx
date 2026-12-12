import HomePage from "@/components/design/HomePage";
import { contacts, copyright, jobs, profile, skills } from "@/lib/content";
import { publicAsset } from "@/lib/public-assets";

export default function HomePageContainer() {
  return (
    <HomePage
      name={profile.name}
      nameLatin={profile.nameLatin}
      roles={profile.roles}
      intro={profile.intro}
      bio={profile.bio}
      photoSrc={publicAsset(profile.photoFile)}
      jobs={jobs}
      skills={skills}
      contacts={contacts}
      copyright={copyright}
    />
  );
}

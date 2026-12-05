import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { contact, links, profile } from "@/data/site";
import { CopyEmail } from "./CopyEmail";
import { ExternalLink } from "./ExternalLink";
import { ArrowUpRightIcon } from "./Icons";
import { Section } from "./Section";

const profileLink = "inline-flex min-h-11 items-center gap-1 text-[15px] font-medium text-accent-strong";

// Optional hand-drawn avatar: shown only if public/avatar.svg exists (checked at build time).
const hasAvatar = existsSync(join(process.cwd(), "public", "avatar.svg"));

export function Contact() {
  return (
    <Section id="contact" num={7} title={contact.heading} center>
      {hasAvatar && (
        <Image
          src="/avatar.svg"
          alt="Illustration of Anu Deepthi, drawn by me"
          width={112}
          height={112}
          unoptimized
          className="wave mx-auto mb-6 h-28 w-28"
        />
      )}
      <p className="mx-auto max-w-[680px] text-lg text-text">{contact.sentence}</p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-1 gap-y-2">
        <a
          href={links.email}
          className="link font-heading text-[clamp(1.25rem,1rem+1.6vw,2rem)] font-semibold tracking-tight"
        >
          {profile.email}
        </a>
        <CopyEmail email={profile.email} />
      </div>
      <ul className="mt-6 flex justify-center gap-6">
        <li>
          <ExternalLink href={links.github} className={profileLink}>
            <span className="link">GitHub</span>
            <span className="nudge inline-flex">
              <ArrowUpRightIcon />
            </span>
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={links.linkedin} className={profileLink}>
            <span className="link">LinkedIn</span>
            <span className="nudge inline-flex">
              <ArrowUpRightIcon />
            </span>
          </ExternalLink>
        </li>
      </ul>
    </Section>
  );
}

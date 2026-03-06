import React from "react";

import type {
  AboutTeamBlock as AboutTeamBlockPayload,
  Media as MediaType,
} from "@/payload-types";
import { Media } from "@/components/Media";
import { FaLinkedin } from "react-icons/fa";


type TeamMember = {
  id?: string | null;
  image?: string | MediaType | null;
  name: string;
  role: string;
  email?: string | null;
  linkedin?: string | null;
};

type AboutTeamBlockProps = AboutTeamBlockPayload & {
  teamMembers?: TeamMember[] | null;
};

export const AboutTeamBlock: React.FC<AboutTeamBlockProps> = ({
  title,
  text,
  teamMembers,
}) => {
  const hasTeamMembers = Array.isArray(teamMembers) && teamMembers.length > 0;

  return (
    <section className="bg-[#fdfdfd] px-4 lg:px-20 py-24 lg:py-40">
      <div className="max-w-4xl mx-auto">
        <div className="max-w-3xl">
          <h2 className="text-3xl lg:text-4xl font-medium mb-4">{title}</h2>
          <p className="text-black! whitespace-pre-line text-sm lg:text-base">
            {text}
          </p>
        </div>

        {hasTeamMembers && (
          <div className="mt-10 grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {teamMembers?.map((member, index) => {
              const imageResource =
                member.image && typeof member.image !== "string"
                  ? (member.image as MediaType)
                  : null;

              return (
                <article
                  key={member.id ?? member.email ?? `${member.name}-${index}`}
                  className="flex flex-col h-full"
                >
                  {imageResource && (
                    <div className="mb-4">
                      <Media
                        resource={imageResource}
                        className="w-full h-auto rounded-2xl overflow-hidden bg-neutral-100 border-4 border-white shadow-2xl shadow-neutral-200"
                      />
                    </div>
                  )}
                  <div className="flex flex-row justify-between items-center"
                  >
                    <h3 className="text-base lg:text-lg font-medium text-neutral-900">
                      {member.name}
                    </h3>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-neutral-700 hover:text-neutral-900 underline decoration-neutral-300"
                      >
                        <FaLinkedin />
                      </a>
                    )}


                  </div>
                  <p className="text-sm text-neutral-500 font-medium mb-4">{member.role}</p>

                  {(member.email || member.linkedin) && (
                    <div className="mt-auto space-y-1 text-sm">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="block text-neutral-700 hover:text-neutral-900 underline decoration-neutral-300"
                        >
                          {member.email}
                        </a>
                      )}

                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

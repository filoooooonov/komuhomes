import type { PrivacyPolicyBlock as PrivacyPolicyProps } from "@/payload-types";
import RichText from "@/components/RichText";
import { CMSLink } from "@/components/Link";

export const PrivacyPolicyBlock: React.FC<PrivacyPolicyProps> = ({
  links,
  richText,
}) => {
  return (
    <div className="relative z-20 pb-[var(--footer-height-mobile)] md:pb-[var(--footer-height-desktop)]">
      <div className="bg-background pt-32 md:pt-40 pb-16 md:pb-20 px-4 md:px-0">
        <div className="max-w-3xl mx-auto">
          {richText && (
            <RichText
              data={richText}
              className="rich-text"
              enableGutter={true}
              enableProse={true}
            />
          )}
          {links && links.length > 0 && (
            <div className="flex flex-col gap-4 mt-8">
              {links.map(({ link }, i: number) => (
                <CMSLink key={i} size={null} {...link} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

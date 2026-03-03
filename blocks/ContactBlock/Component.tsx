"use client";

import type { ContactBlock as ContactBlockProps } from "@/payload-types";
import ReactPlayer from "react-player/lazy";
import { Form as PayloadForm } from "@payloadcms/plugin-form-builder/types";

import { useState } from "react";
import { motion } from "motion/react";

import { MapPin, Phone } from "lucide-react";
import { FiInbox } from "react-icons/fi";
import RichText from "@/components/RichText";
import { FormBlock } from "@/blocks/Form/Component";

export const ContactBlock: React.FC<ContactBlockProps> = ({
  title,
  mainText,
  address,
  contacts,
  form,
}) => {
  return (
    <section
      id="contact"
      className="px-4 sm:px-6 lg:px-0 py-16 md:py-32 max-w-7xl mx-auto w-full"
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-neutral-500 mb-3 md:mb-4 text-sm md:text-base"
      >
        Contact us
      </motion.p>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 md:mb-16"
          >
            {title}
          </motion.h2>

          {mainText && (
            <RichText
              data={mainText}
              enableGutter={false}
              className="text-base md:text-lg mb-8 md:mb-12"
            />
          )}

          <div className="space-y-6 md:space-y-8">
            <div className="flex items-start gap-3 md:gap-4">
              <MapPin className="w-4 h-4 text-neutral-500 mt-1 flex-shrink-0" />
              <p className="text-sm md:text-base">
                VitalSigns Oy
                <br />
                <a
                  target="_blank"
                  className="hover:underline"
                  href="https://www.google.com/maps/place/Otakaari+5,+02150+Espoo/@60.1891669,24.8302895,477m/data=!3m1!1e3!4m6!3m5!1s0x468df5ec2cbd624b:0xc071cd6e9ef6e65!8m2!3d60.189176!4d24.8325448!16s%2Fg%2F12hr4f3f_?entry=ttu&g_ep=EgoyMDI1MDQxNi4xIKXMDSoASAFQAw%3D%3D"
                >
                  {address}
                </a>
              </p>
            </div>

            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center gap-3 md:gap-4">
                <FiInbox className="w-4 h-4 text-neutral-500 flex-shrink-0" />
                <a
                  href="mailto:alexis@vitalsigns.fi"
                  className="hover:underline text-sm md:text-base"
                >
                  {contacts[0].email}
                </a>
              </div>

              <div className="flex items-center gap-3 md:gap-4">
                <Phone className="w-4 h-4 text-neutral-500 flex-shrink-0" />
                <div>
                  <a
                    href="tel:+358503719400"
                    className="hover:underline text-sm md:text-base"
                  >
                    {contacts[0].phoneNumber}
                  </a>
                  <p className="text-xs md:text-sm text-neutral-500">
                    ({contacts[0].name})
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center gap-3 md:gap-4">
                <FiInbox className="w-4 h-4 text-neutral-500 flex-shrink-0" />
                <a
                  href="mailto:thomas@vitalsigns.fi"
                  className="hover:underline text-sm md:text-base"
                >
                  {contacts[1].email}
                </a>
              </div>

              <div className="flex items-center gap-3 md:gap-4">
                <Phone className="w-4 h-4 text-neutral-500 flex-shrink-0" />
                <div>
                  <a
                    href="tel:+358407236822"
                    className="hover:underline text-sm md:text-base"
                  >
                    {contacts[1].phoneNumber}
                  </a>
                  <p className="text-xs md:text-sm text-neutral-500">
                    ({contacts[1].name})
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          {form && typeof form !== "string" && (
            <FormBlock
              form={form as unknown as PayloadForm}
              enableIntro={false}
              blockType="formBlock"
            />
          )}
        </motion.div>
      </div>
    </section>
  );
};

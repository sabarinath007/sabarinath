"use client";

import React from "react";
import {
  SiDrizzle,
  SiGithub,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const HERO_TECH = [
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#F4F6FC" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "NestJS", Icon: SiNestjs, color: "#E0234E" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#38BDF8" },
  { name: "Prisma", Icon: SiPrisma, color: "#F4F6FC" },
  { name: "Drizzle", Icon: SiDrizzle, color: "#C5F74F" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
  { name: "GitHub", Icon: SiGithub, color: "#F4F6FC" },
];

export function TechStack() {
  return (
    <div className="pt-4">
      <div className="flex flex-wrap items-center gap-5 sm:gap-6">
        {HERO_TECH.map(({ name, Icon, color }) => (
          <div
            key={name}
            className="flex flex-col items-center gap-1.5 text-center"
          >
            <Icon
              className="h-6 w-6"
              style={{
                color:
                  name === "Next.js" || name === "Prisma" || name === "GitHub"
                    ? undefined
                    : color,
              }}
            />
            <span className="text-[11px] font-medium text-slate-600 dark:text-[#A5AFBF]">
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

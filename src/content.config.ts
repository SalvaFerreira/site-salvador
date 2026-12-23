import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per place in the city. The scene and the List both read from here.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    /** One line: what it is and what came of it. First in the panel and the Profile page. */
    summary: z.string().optional(),
    /** Short name shown on the map label. Defaults to the title. */
    label: z.string().optional(),
    /** Places with the same group share one label and one panel. */
    group: z.string().optional(),
    /** Colour code on the map. */
    category: z.enum(["job", "education", "personal"]).optional(),
    place: z.string(),
    /**
     * Logo of the company, school or project, in public/logos/ (e.g. "/logos/deloitte.webp").
     * Shown on the map label instead of the dot, and next to the title in the panel.
     */
    logo: z.string().optional(),
    /** Position held or degree, and when: shown under the title. */
    role: z.string().optional(),
    /** Shorter version of the role for the map label, when the role is long. */
    tagline: z.string().optional(),
    period: z.string().optional(),
    /** [longitude, latitude] of the building (or spot) to mark. */
    coordinates: z.tuple([z.number(), z.number()]),
    /** Reading order in the List; places with the same date keep this order. */
    order: z.number(),
    /** When it started. Orders the Tour; without a date a place comes last. */
    date: z.coerce.date().optional(),
    /**
     * Screenshots, photos or short videos for the panel, in public/ (e.g. "/images/correntes-1.jpg").
     * A video (.mp4) plays silently in a loop, like a GIF; `poster` is the still shown before it
     * plays, and instead of it for visitors who ask for reduced motion.
     */
    images: z.array(z.object({ src: z.string(), alt: z.string(), poster: z.string().optional() })).default([]),
    stack: z.array(z.string()).default([]),
    /** Company or school website, email, profiles. */
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    /** Shows the links under the role, before the pictures, instead of after the text. */
    linksAtTop: z.boolean().default(false),
    /**
     * "work" marks the building at the coordinates and lives at /work/<file name>.
     * "now" is a spot without a building, at /now.
     * "contact" is not on the map; it opens from the top bar, at /contact.
     */
    kind: z.enum(["work", "now", "contact"]).default("work"),
    /**
     * Marks a spot instead of the building at the coordinates (for a landmark drawn
     * by hand, like the Arco da Rua Augusta): the label stands this many metres up.
     */
    spot: z.number().optional(),
    /** "off" keeps the building dark. */
    lights: z.enum(["on", "off"]).default("on"),
  }),
});

// Text about Salvador himself: the top bar, the welcome card and the List read it from here.
const site = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/site" }),
  schema: z.object({
    /** The role Salvador is looking for, first in the profile and the structured data. */
    role: z.string(),
    /** One line: what he is and what he does. */
    headline: z.string(),
    /** Three strengths, each with its proof. */
    strengths: z.array(z.object({ title: z.string(), short: z.string(), proof: z.string() })),
    /** The tools shown first, on the card in the city. */
    keySkills: z.array(z.string()),
    /** Tools and skills, in groups. */
    skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })),
    languages: z.array(z.object({ name: z.string(), level: z.string() })),
    github: z.string().optional(),
  }),
});

export const collections = { projects, site };

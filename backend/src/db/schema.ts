import {
  pgTable,
  serial,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  varchar,
  pgEnum,
} from "drizzle-orm/pg-core";

// ─── Enums ───

export const statusEnum = pgEnum("content_status", ["draft", "published"]);

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 255 }),
  message: text("message").notNull(),
  read: boolean("read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Admin Users ───

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Projects ───

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),
  content: text("content"), // markdown
  techStack: jsonb("tech_stack").$type<string[]>().default([]),
  thumbnailUrl: text("thumbnail_url"),
  liveUrl: text("live_url"),
  githubUrl: text("github_url"),
  status: statusEnum("status").default("draft").notNull(),
  featured: boolean("featured").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Blog Posts ───

export const blogs = pgTable("blogs", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  excerpt: text("excerpt"),
  content: text("content"), // markdown
  coverImageUrl: text("cover_image_url"),
  tags: jsonb("tags").$type<string[]>().default([]),
  status: statusEnum("status").default("draft").notNull(),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Resume (Singleton JSON) ───

export const resume = pgTable("resume", {
  id: serial("id").primaryKey(),
  data: jsonb("data")
    .$type<{
      name: string;
      title: string;
      email: string;
      phone?: string;
      location?: string;
      website?: string;
      summary: string;
      links: { label: string; url: string }[];
      experience: {
        company: string;
        role: string;
        startDate: string;
        endDate?: string;
        current?: boolean;
        description: string;
        highlights: string[];
      }[];
      education: {
        institution: string;
        degree: string;
        field: string;
        startDate: string;
        endDate?: string;
        description?: string;
      }[];
      skills: { category: string; items: string[] }[];
      certifications?: { name: string; issuer: string; date: string; url?: string }[];
    }>()
    .notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Media ───

export const media = pgTable("media", {
  id: serial("id").primaryKey(),
  url: text("url").notNull(),
  altText: varchar("alt_text", { length: 255 }),
  filename: varchar("filename", { length: 255 }).notNull(),
  mimeType: varchar("mime_type", { length: 100 }),
  sizeBytes: integer("size_bytes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

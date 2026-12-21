import { boolean, index, integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const registrations = pgTable(
  "registrations",
  {
    id: serial("id").primaryKey(),
    reference: varchar("reference", { length: 20 }).notNull().unique(),
    plan: varchar("plan", { length: 20 }).notNull(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    gender: varchar("gender", { length: 10 }).notNull(),
    dateOfBirth: varchar("date_of_birth", { length: 10 }).notNull(),
    heightCm: integer("height_cm"),
    maritalStatus: varchar("marital_status", { length: 20 }).notNull(),
    education: varchar("education", { length: 120 }).notNull(),
    occupation: varchar("occupation", { length: 120 }).notNull(),
    city: varchar("city", { length: 120 }).notNull(),
    state: varchar("state", { length: 120 }).notNull(),
    phone: varchar("phone", { length: 20 }).notNull(),
    whatsapp: varchar("whatsapp", { length: 20 }),
    email: varchar("email", { length: 160 }),
    familyContactName: varchar("family_contact_name", { length: 120 }),
    familyContactPhone: varchar("family_contact_phone", { length: 20 }),
    partnerPreferences: text("partner_preferences"),
    isMuslim: boolean("is_muslim").notNull().default(false),
    consentConfidential: boolean("consent_confidential").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("registrations_plan_idx").on(table.plan), index("registrations_created_idx").on(table.createdAt)],
);

export type Registration = typeof registrations.$inferSelect;
export type NewRegistration = typeof registrations.$inferInsert;

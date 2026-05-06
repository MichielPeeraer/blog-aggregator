import { pgTable, timestamp, uuid, text, unique } from "drizzle-orm/pg-core";

const baseColumns = {
    id: uuid("id").primaryKey().defaultRandom().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
        .notNull()
        .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .notNull()
        .defaultNow()
        .$onUpdate(() => new Date()),
};

export const users = pgTable("users", {
    ...baseColumns,
    name: text("name").notNull().unique(),
});
export type User = typeof users.$inferSelect;

export const feeds = pgTable("feeds", {
    ...baseColumns,
    name: text("name").notNull(),
    url: text("url").notNull().unique(),
    userId: uuid("user_id")
        .references(() => users.id, { onDelete: "cascade" })
        .notNull(),
    lastFetchedAt: timestamp("last_fetched_at", { withTimezone: true }),
});
export type Feed = typeof feeds.$inferSelect;

export const feedFollows = pgTable(
    "feed_follows",
    {
        ...baseColumns,
        userId: uuid("user_id")
            .references(() => users.id, { onDelete: "cascade" })
            .notNull(),
        feedId: uuid("feed_id")
            .references(() => feeds.id, { onDelete: "cascade" })
            .notNull(),
    },
    (table) => [unique("user_feed_constraint").on(table.userId, table.feedId)],
);
export type FeedFollow = typeof feedFollows.$inferSelect;

export const posts = pgTable("posts", {
    id: uuid("id").primaryKey().defaultRandom().notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
        .notNull()
        .defaultNow()
        .$onUpdate(() => new Date()),
    title: text("title").notNull(),
    url: text("url").notNull().unique(),
    description: text("description"),
    publishedAt: timestamp("published_at"),
    feedId: uuid("feed_id")
        .references(() => feeds.id, { onDelete: "cascade" })
        .notNull(),
});

export type NewPost = typeof posts.$inferInsert;

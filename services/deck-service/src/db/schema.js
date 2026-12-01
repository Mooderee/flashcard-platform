import { pgTable, integer, varchar, text, jsonb, timestamp } from 'drizzle-orm/pg-core';

export const decks = pgTable('decks', {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    language: varchar('language', { length: 10 }).notNull().default('en'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const cards = pgTable('cards', {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    deckId: integer('deck_id')
        .notNull()
        .references(() => decks.id, { onDelete: 'cascade' }),
    front: text('front').notNull(),
    back: text('back').notNull(),
    language: varchar('language', { length: 10 }).notNull().default('en'),
    metadata: jsonb('metadata').default({}).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
import { db } from "../index.js";
import { users } from "../schema.js";
import { eq } from "drizzle-orm";
import { firstOrUndefined } from "./utils.js";

export async function createUser(name: string) {
    const [result] = await db.insert(users).values({ name }).returning();
    return result;
}

export async function getUserByName(name: string) {
    const result = await db.select().from(users).where(eq(users.name, name));
    return firstOrUndefined(result);
}

export async function getUserById(id: string) {
    const result = await db.select().from(users).where(eq(users.id, id));
    return firstOrUndefined(result);
}

export async function getUsers() {
    return db.select().from(users);
}

export async function deleteUsers() {
    await db.delete(users);
}

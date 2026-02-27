import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  const user = await currentUser();

  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, user?.primaryEmailAddress?.emailAddress as string));

  if (users?.length == 0) {
    const newUsers = await db
      .insert(usersTable)
      .values({
        email: user?.primaryEmailAddress?.emailAddress as string,
        name: user?.fullName as string,
      })
      .returning();

    return NextResponse.json(newUsers[0]);
  }

  return NextResponse.json(users[0]);
}
import { currentUser } from "@clerk/nextjs/server";
import connectToDB from "@/database/index.js"; // make sure the path is correct
import Profile from "@/models/profile.js";
await connectToDB();
export async function GET() {
  try {
    const user = await currentUser();
    if (!user) {
      return new Response(JSON.stringify({ error: "No user logged in" }), {
        status: 401,
      });
    }

    return new Response(JSON.stringify(user), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message || "Failed to fetch user" }),
      { status: 500 }
    );
  }
}

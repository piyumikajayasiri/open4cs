import bcrypt from "bcryptjs";

import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

const ALLOWED_CATEGORIES = [
  "Student",
  "Trader",
  "Gemologist",
  "Professional",
];

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const name = data.name?.trim();
    const email = data.email?.trim().toLowerCase();
    const password = data.password;
    const category = typeof data.category === "string" && data.category.trim()
      ? data.category.trim()
      : "Student";

    if (!name || !email || !password) {
      return Response.json(
        {
          error:
            "Name, email, and password are required.",
        },
        { status: 400 }
      );
    }

    if (!ALLOWED_CATEGORIES.includes(category)) {
      return Response.json(
        { error: "Invalid user category." },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return Response.json(
        {
          error:
            "Password must contain at least 8 characters.",
        },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return Response.json(
        {
          code: "EMAIL_ALREADY_REGISTERED",
          error: "This email is already registered. Please log in or use a different email.",
        },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email,
      passwordHash,
      category,
      role: "USER",
    });

    return Response.json(
      {
        message: "Registration successful.",
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          category: user.category,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    // The unique MongoDB index is the final guard against simultaneous
    // registrations using the same normalized email address.
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === 11000 &&
      "keyPattern" in error &&
      error.keyPattern &&
      typeof error.keyPattern === "object" &&
      "email" in error.keyPattern
    ) {
      return Response.json(
        {
          code: "EMAIL_ALREADY_REGISTERED",
          error: "This email is already registered. Please log in or use a different email.",
        },
        { status: 409 }
      );
    }

    console.error("Registration failed:", error);

    return Response.json(
      { error: "Registration failed." },
      { status: 500 }
    );
  }
}

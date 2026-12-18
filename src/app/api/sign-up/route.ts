
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    await dbConnect();

    const { username, email, password } = await request.json();

    // Basic validation
    if (!username || !email || !password) {
      return Response.json(
        {
          success: false,
          message: "All fields are required.",
        },
        { status: 400 }
      );
    }

    const normalizedUsername = username.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedUsername.length < 2) {
      return Response.json(
        {
          success: false,
          message: "Username must be at least 2 characters.",
        },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return Response.json(
        {
          success: false,
          message: "Password must be at least 6 characters.",
        },
        { status: 400 }
      );
    }

    // Check existing username
    const existingUsername = await UserModel.findOne({
      username: normalizedUsername,
    });

    if (existingUsername) {
      return Response.json(
        {
          success: false,
          message: "Username is already taken.",
        },
        { status: 409 }
      );
    }

    // Check existing email
    const existingEmail = await UserModel.findOne({
      email: normalizedEmail,
    });

    if (existingEmail) {
      return Response.json(
        {
          success: false,
          message: "An account with this email already exists.",
        },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new UserModel({
      username: normalizedUsername,
      email: normalizedEmail,
      password: hashedPassword,
      isVerified: true,
      isAcceptingMessages: true,
      messages: [],
    });

    await newUser.save();

    return Response.json(
      {
        success: true,
        message: "Account created successfully!",
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("Signup error:", error);

    if (error.code === 11000) {
      return Response.json(
        {
          success: false,
          message: "Username or email already exists.",
        },
        { status: 409 }
      );
    }

    return Response.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}

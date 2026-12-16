import { connection } from "next/server";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { z } from "zod";
import { usernameValidation } from "@/schemas/signUpSchema";

const UsernamequerySchema = z.object({
    username: usernameValidation
});

export async function GET(request: Request) {
    // ✅ Yeh line add karein (try se pehle)
    await connection();

    try {
        // Connect to database
        await dbConnect();

        // Get username from URL
        const { searchParams } = new URL(request.url);

        const queryParams = {
            username: searchParams.get("username") || ""
        };

        // Validate username with Zod
        const result = UsernamequerySchema.safeParse(queryParams);

        if (!result.success) {
            const usernameErrors =
                result.error.format().username?._errors || [];

            return Response.json(
                {
                    success: false,
                    message:
                        usernameErrors.length > 0
                            ? usernameErrors.join(", ")
                            : "Invalid username",
                    errors: usernameErrors
                },
                { status: 400 }
            );
        }

        const { username } = result.data;

        // Check if verified user already exists
        const existingVerifiedUser = await UserModel.findOne({
            username,
            isVerified: true
        });

        if (existingVerifiedUser) {
            return Response.json(
                {
                    success: false,
                    message: "Username is already taken"
                },
                { status: 400 }
            );
        }

        // Username is available
        return Response.json(
            {
                success: true,
                message: "Username is available"
            },
            { status: 200 }
        );

    } catch (error) {
        console.error(
            "Error checking username uniqueness:",
            error
        );

        return Response.json(
            {
                success: false,
                message: "Error checking username uniqueness"
            },
            { status: 500 }
        );
    }
}
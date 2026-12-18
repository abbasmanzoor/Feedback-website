
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";

export async function POST(request: Request) {
    try {
        await dbConnect();

        const { username, code } = await request.json();

        if (!username || !code) {
            return Response.json(
                {
                    success: false,
                    message: "Username and verification code are required"
                },
                { status: 400 }
            );
        }

        const decodedUsername = decodeURIComponent(username);

        const user = await UserModel.findOne({
            username: decodedUsername
        });

        if (!user) {
            return Response.json(
                {
                    success: false,
                    message: "User not found"
                },
                { status: 404 }
            );
        }

        // OTP verification is no longer used.
        // New accounts are automatically verified during signup.
        if (user.isVerified) {
            return Response.json(
                {
                    success: true,
                    message: "User is already verified"
                },
                { status: 200 }
            );
        }

        if (!user.verificationCode || !user.verificationCodeExpiry) {
            return Response.json(
                {
                    success: false,
                    message: "Verification code is unavailable or expired"
                },
                { status: 400 }
            );
        }

        const isCodeValid = user.verificationCode === code;
        const isCodeExpired =
            user.verificationCodeExpiry.getTime() < Date.now();

        if (isCodeValid && !isCodeExpired) {
            user.isVerified = true;
            await user.save();

            return Response.json(
                {
                    success: true,
                    message: "User verified successfully"
                },
                { status: 200 }
            );
        }

        return Response.json(
            {
                success: false,
                message: "Invalid or expired verification code"
            },
            { status: 400 }
        );

    } catch (error) {
        console.error("Error verifying user:", error);

        return Response.json(
            {
                success: false,
                message: "Error verifying user"
            },
            { status: 500 }
        );
    }
}

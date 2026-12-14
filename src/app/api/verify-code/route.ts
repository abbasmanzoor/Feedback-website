import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";

export async function POST(request: Request) {
    await dbConnect();

    try {
        const { username, code } = await request.json();

        const decodedUsername = decodeURIComponent(username);

        const user = await UserModel.findOne({
            username: decodedUsername
        });

        if (!user) {
            return Response.json({
                success: false,
                message: "User not found"
            }, { status: 404 });
        }

        const isCodeValid = user.verificationCode === code;
        
        // Safe date comparison
        const isCodeExpired = new Date(user.verificationCodeExpiry) < new Date();

        // --- DEBUG LOGS (Terminal mein check karne ke liye) ---
        console.log("User ka Code:", user.verificationCode);
        console.log("Input Code:", code);
        console.log("Kya Code Expire ho chuka hai?:", isCodeExpired);
        console.log("Kya User pehle se verified hai?:", user.isVerified);
        // ------------------------------------------------------

        if (isCodeValid && !isCodeExpired) {

            user.isVerified = true;
            await user.save();

            return Response.json({
                success: true,
                message: "User verified successfully"
            }, { status: 200 });

        } else {
            return Response.json({
                success: false,
                message: "Invalid or expired verification code"
            }, { status: 400 });
        }

    } catch (error) {
        console.error("Error verifying user:", error);
        return Response.json({
            success: false,
            message: "Error verifying user"
        }, { status: 500 });
    }
}
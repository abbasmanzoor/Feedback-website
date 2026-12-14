import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";

export async function GET(request: Request) {
    await dbConnect();
    const session = await getServerSession(authOptions);
    const user = session?.user;

    if (!session || !user) {
        return Response.json({ success: false, message: "Not Authenticated" }, { status: 401 });
    }

    try {
        const foundUser = await UserModel.findById(user._id);
        if (!foundUser) {
            return Response.json({ success: false, message: "User not found" }, { status: 404 });
        }

        return Response.json(
            { 
                success: true, 
                messages: foundUser.messages.reverse(),
                isAcceptingMessages: foundUser.isAcceptingMessages // <-- Ye add kiya hai
            },
            { status: 200 }
        );
    } catch (error) {
        return Response.json({ success: false, message: "Error fetching messages" }, { status: 500 });
    }
}
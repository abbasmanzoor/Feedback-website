import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";

export async function POST(request: Request) {
    await dbConnect();
    
    const session = await getServerSession(authOptions);
    const user = session?.user;

    if (!session || !user) {
        return Response.json({ success: false, message: "Not Authenticated" }, { status: 401 });
    }

    try {
        const { acceptMessages } = await request.json();

        const updatedUser = await UserModel.findByIdAndUpdate(
            user._id,
            { isAcceptingMessages: acceptMessages },
            { new: true }
        );

        if (!updatedUser) {
            return Response.json({ success: false, message: "Failed to update user status" }, { status: 404 });
        }

        return Response.json(
            { success: true, message: "Message acceptance status updated successfully", isAcceptingMessages: updatedUser.isAcceptingMessages },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error updating message status:", error);
        return Response.json({ success: false, message: "Error updating message status" }, { status: 500 });
    }
}
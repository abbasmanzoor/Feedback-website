import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { NextResponse } from "next/server";

export async function DELETE(request: Request) {
  // 1. Database se connect karein
  await dbConnect();

  // 2. URL se messageId nikalain (Frontend isay URL mein bhejega)
  const { searchParams } = new URL(request.url);
  const messageId = searchParams.get("messageId");

  if (!messageId) {
    return NextResponse.json(
      { success: false, message: "Message ID is required" },
      { status: 400 }
    );
  }

  // 3. Check karein ke user logged in hai ya nahi
  const session = await getServerSession(authOptions);
  const user = session?.user;

  if (!session || !user) {
    return NextResponse.json(
      { success: false, message: "Not Authenticated" },
      { status: 401 }
    );
  }

  try {
    // 4. Database mein user ko dhoondein aur uske messages array se us id wale message ko nikal dein ($pull)
    const result = await UserModel.updateOne(
      { _id: user._id }, 
      { $pull: { messages: { _id: messageId } } }
    );

    // Agar modifiedCount 0 hai iska matlab message pehle hi delete ho chuka tha ya mila hi nahi
    if (result.modifiedCount === 0) {
      return NextResponse.json(
        { success: false, message: "Message not found or already deleted" },
        { status: 404 }
      );
    }

    // 5. Success response bhejein
    return NextResponse.json(
      { success: true, message: "Message deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting message:", error);
    return NextResponse.json(
      { success: false, message: "Error deleting message" },
      { status: 500 }
    );
  }
}
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";

export async function POST(request: Request) {
  await dbConnect();

  try {
    const { username, content } = await request.json();
    const decodedUsername = decodeURIComponent(username);

    const user = await UserModel.findOne({ username: decodedUsername });

    if (!user) {
      return Response.json({ success: false, message: "User not found" }, { status: 404 });
    }

    // Check karein ke user messages accept kar raha hai ya nahi
    if (!user.isAcceptingMessages) {
      return Response.json({ success: false, message: "User is not accepting messages right now" }, { status: 403 });
    }

    // Naya message object banayein
    const newMessage = { content, createdAt: new Date() };

    // Database mein message push karein
    user.messages.push(newMessage as any);
    await user.save();

    return Response.json({ success: true, message: "Message sent successfully" }, { status: 201 });

  } catch (error) {
    console.error("Error sending message:", error);
    return Response.json({ success: false, message: "Failed to send message" }, { status: 500 });
  }
}
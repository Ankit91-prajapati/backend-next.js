import dbConnect from "@/lib/dbConnection";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function GET(request, { params }) { 
  await dbConnect();
  const id = params.id;
  try {
    const singleUser = await User.findById(id);
    if (!singleUser) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { success: true, data: singleUser },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}


export async function PUT(request, { params }) {
  await dbConnect();
  const { id } = await params;

  try {
    const body = await request.json(); // ✅ await here
    const updateUser = await User.findByIdAndUpdate(id, body, { new: true }); // ✅ await here

    if (!updateUser) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, Updatedata: updateUser },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 } 
    );
  }
}


export async function DELETE(request, { params }) {
  await dbConnect();
  try {
    const deletedTask = await User.findByIdAndDelete(params.id);
    if (!deletedTask) {
      return NextResponse.json({ success: false, error: 'Task not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: {} }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete task' }, { status: 500 });
  }
}
<<<<<<< HEAD
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, ctx: RouteContext) {
  try {
    const { id } = await ctx.params;

    const todo = await prisma.todo.findUnique({
      where: {
        id,
      },
=======
import { NextRequest , NextResponse } from "next/server";
import { prisma } from "@/lib/db"

// @ts-ignore
export async function GET(request: NextRequest,ctx: RouteContext<"/todos/[id]">
) {
  try {
    // @ts-ignore
    const { id } = await ctx.params

    const todo = await prisma.todo.findUnique({
      where: {
        id: id
      }
>>>>>>> 61a4df9 (todo routes)
    });

    if (!todo) {
      return NextResponse.json(
        {
<<<<<<< HEAD
          error: "todo not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: todo }, { status: 200 });
  } catch (error) {
    console.log(error);
=======
          error: "todo not found"
        },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { success: true, data: todo },
      { status: 200 }
    )

  } catch (error) {
    console.log(error)
>>>>>>> 61a4df9 (todo routes)

    return NextResponse.json(
      {
        success: false,
<<<<<<< HEAD
        error: "Failed to fetch todo",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest, ctx: RouteContext) {
  try {
    const { id } = await ctx.params;
    const { completed } = await request.json();

    if (typeof completed !== "boolean") {
      return NextResponse.json(
        { success: false, error: "completed must be boolean" },
        { status: 400 }
      );
    }

    const existing = await prisma.todo.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "todo not found" },
        { status: 404 }
      );
    }

    const updatedTodo = await prisma.todo.update({
      where: { id },
      data: { completed },
    });

    return NextResponse.json({ success: true, data: updatedTodo }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, error: "Failed to update todo" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, ctx: RouteContext) {
  try {
    const { id } = await ctx.params;

    const existing = await prisma.todo.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "todo not found" },
        { status: 404 }
      );
    }

    await prisma.todo.delete({
      where: { id },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { success: false, error: "Failed to delete todo" },
      { status: 500 }
    );
=======
        error: "Failed to create todo"
      },
      { status: 500 }
    )
>>>>>>> 61a4df9 (todo routes)
  }
}
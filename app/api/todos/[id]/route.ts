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
    });

    if (!todo) {
      return NextResponse.json(
        {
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

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch todo"
      },
      { status: 500 }
    )
  }
}

// @ts-ignore
export async function DELETE(
  request: NextRequest,
  ctx: RouteContext<"/todos/[id]">
) {
  try {
    // @ts-ignore
    const { id } = await ctx.params

    const existing = await prisma.todo.findUnique({
      where: { id },
    })

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "todo not found" },
        { status: 404 }
      )
    }

    await prisma.todo.delete({
      where: { id },
    })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.log(error)

    return NextResponse.json(
      { success: false, error: "Failed to delete todo" },
      { status: 500 }
    )
  }
}
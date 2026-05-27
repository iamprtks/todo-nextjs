"use server";
import { prisma } from "@/lib/db";
export async function createTodo(title: string) {
  try {
    const todo = await prisma.todo.create({
      data: { title },
    });
    return todo;
  } catch (error) {
    console.error(error);
    return null;
  }
}
export async function getTodos(){
    try {
        const todos = await prisma.todo.findMany();
        return todos;
    } catch (error) {
        console.error(error);
        return null;
    }
}
export async function updateTodo(id: string, title: string) {
    try {
        const todo = await prisma.todo.update({
            where: { id },
            data: { title },
        });
        return todo;
    } catch (error) {
        console.error(error);
        return null;
    }
}
export async function deleteTodo(id: string) {
    try {
        const todo = await prisma.todo.delete({
            where: { id },
        });
        return todo;
    } catch (error) {
        console.error(error);
        return null;
    }
}
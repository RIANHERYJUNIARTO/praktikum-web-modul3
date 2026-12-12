"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getTasks(keyword?: string) {
  return await prisma.task.findMany({
    where: keyword
      ? {
          OR: [
            { title: { contains: keyword, mode: "insensitive" } },
            { course: { contains: keyword, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

export async function createTask(formData: FormData) {
  const title = formData.get("title") as string;
  const course = formData.get("course") as string;

  if (!title || !course) return;

  await prisma.task.create({
    data: {
      title,
      course,
      isDone: false,
    },
  });

  revalidatePath("/");
}

export async function updateTask(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = formData.get("title") as string;
  const course = formData.get("course") as string;

  if (!id || !title || !course) return;

  await prisma.task.update({
    where: { id },
    data: { title, course },
  });

  revalidatePath("/");
}

export async function toggleTaskStatus(formData: FormData) {
  const id = Number(formData.get("id"));
  const currentStatus = formData.get("isDone") === "true";

  if (!id) return;

  await prisma.task.update({
    where: { id },
    data: { isDone: !currentStatus },
  });

  revalidatePath("/");
}

export async function deleteTask(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.task.delete({
    where: { id },
  });

  revalidatePath("/");
}

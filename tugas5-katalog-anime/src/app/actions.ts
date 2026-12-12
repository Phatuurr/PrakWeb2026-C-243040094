"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 1. READ + SEARCH (Pencarian kata kunci menggunakan contains)
export async function getAnimes(keyword: string = "") {
    return await prisma.anime.findMany({
        where: keyword
            ? {
                OR: [
                    { title: { contains: keyword, mode: "insensitive" } },
                    { genre: { contains: keyword, mode: "insensitive" } },
                ],
            }
            : undefined,
        orderBy: { createdAt: "desc" },
    });
}

// 2. CREATE
export async function createAnime(formData: FormData) {
    const title = String(formData.get("title") || "").trim();
    const genre = String(formData.get("genre") || "Action").trim();
    const isWatched = formData.get("isWatched") === "on";

    if (!title) return;

    await prisma.anime.create({
        data: { title, genre, isWatched },
    });

    revalidatePath("/");
}

// 3. UPDATE
export async function updateAnime(formData: FormData) {
    const id = Number(formData.get("id"));
    const title = String(formData.get("title") || "").trim();
    const genre = String(formData.get("genre") || "").trim();
    const isWatched = formData.get("isWatched") === "on";

    if (!id || !title || !genre) return;

    await prisma.anime.update({
        where: { id },
        data: { title, genre, isWatched },
    });

    revalidatePath("/");
}

// 4. DELETE
export async function deleteAnime(formData: FormData) {
    const id = Number(formData.get("id"));
    if (!id) return;

    await prisma.anime.delete({
        where: { id },
    });

    revalidatePath("/");
}
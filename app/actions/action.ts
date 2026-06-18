'use server'
import prisma from "../lib/db"
import { revalidatePath } from "next/cache"

export default async function createPost(formData: FormData){
    // we also have error codes in the prisma we can catch error codes in try catch block
    // and we can also use throw Error
    const posts = await prisma.post.create({
        data :{
            title: formData.get('title') as string,
            slug: (formData.get('title') as string)
            .replace(/\s+/g, '-')
            .toLowerCase(),
            content: formData.get('content') as string,
            author:{
                connect:{
                    email:'abhishek@gmail.com'
                }
            }
        }
    })
    revalidatePath('/Posts')
}

export async function deletePost(id: string){
    await prisma.post.delete({
        where: {id}
    })
    revalidatePath('/Posts')
}

export async function updatePost(id: string, data: {title: string, content: string}){
    await prisma.post.update({
        where: {id},
        data
    })
    revalidatePath('/Posts')
}
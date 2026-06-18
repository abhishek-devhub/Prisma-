import createPost from "../actions/action"
import prisma from "../lib/db"
import Link from 'next/link'

export default async function Posts() {
    // const posts = await prisma.post.findMany({
    //     where: {
    //         title: {
    //             endsWith: 'Post'
    //         },
    //         // published : true 
    //     },
    //     select: {
    //         id: true,
    //         title: true,
    //         slug: true
    //     },
    //     // take:1, No of results want to fetch
    //     // skip:1  No of results want to skip
    // })
    const user = await prisma.user.findUnique({
        where:{
            email:'abhishek@gmail.com'
        },
        include:{
            posts:true
        }
    })
    return (
        <div className="">
            <h1 className="text-center text-3xl font-bold text-blue-700 m-50">All Posts ({user?.posts.length})</h1>
            <ul>
                {user?.posts.map((post: any) => (
                    <li key={post.id}>
                        <Link href={`/Posts/${post.slug}`}><h1>{post.title}</h1></Link>
                    </li>
                ))}
            </ul>

            <div>
                <form action={createPost}>
                    <input
                        type="text"
                        placeholder="Title"
                        name='title' />
                    <input type="text"
                     placeholder="Content" 
                     name = 'content'/>
                    <button type="submit">Create Post</button>
                </form>
            </div>
        </div>
    )
}

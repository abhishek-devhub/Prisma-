import prisma from "../../lib/db"
import Link from 'next/link'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await prisma.post.findUnique({
        where : {slug}
    })
  return (
    <div>
        <div className="title">{post?.title}</div>
        <div className="content">{post?.content}</div>
    </div>
  )
}
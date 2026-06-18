import { Prisma, PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()

const intialPost: Prisma.PostCreateInput[] = [
    {
        title: 'Post 1',
        slug: 'post-1',
        content: 'content for the post 1',
        author: {
            connectOrCreate: {
                where: {
                    email: 'abhishek@gmail.com'
                },
                create: {
                    email: 'abhishek@gmail.com',
                    hashedPassword: '63298hduin'
                }
            }
        }

    }
]
async function main() {
    console.log('Seeding started...');
    try {
        for (const post of intialPost) {
            await prisma.post.create({
                data: post
            })
        }
    }
    catch (e) {
        console.error(e)
        process.exit(1);
    }
    console.log('Seeding completed...');
}
main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
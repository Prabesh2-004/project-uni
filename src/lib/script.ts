import { prisma } from "./prisma"

async function main () {
  const user = await prisma.user.create({
    data: {
      name: 'Prabesh Lamichhane',
      email: 'mrprabeshlc@gmail.com',
      password: 'prabeshlc123',
    }
  })
  console.log(user)

  const getAllUser = await prisma.user.findMany()
  console.log(getAllUser)
}

main().then(async () => {
  await prisma.$disconnect();
}).catch(async (e) => {
  console.error(e)
  await prisma.$disconnect();
  process.exit(1)
})
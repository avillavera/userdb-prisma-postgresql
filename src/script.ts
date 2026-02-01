import { prisma } from "./db";

async function main() {
  console.log("=== Resetting users table ===");
  await prisma.user.deleteMany();

  console.log("=== Creating users ===");

  const user1 = await prisma.user.create({
    data: {
      name: "Alice",
      email: "alice@example.com",
    },
  });

  const user2 = await prisma.user.create({
    data: {
      name: "Bob",
      email: "bob@example.com",
    },
  });

  console.log(user1);
  console.log(user2);

  console.log("\n=== Fetch all users ===");
  const allUsers = await prisma.user.findMany();
  console.log(allUsers);

  console.log("\n=== Fetch user by ID ===");
  const fetchedUser = await prisma.user.findUnique({
    where: { id: user1.id },
  });
  console.log(fetchedUser);

  console.log("\n=== Update user ===");
  const updatedUser = await prisma.user.update({
    where: { id: user1.id },
    data: { name: "Alice Updated" },
  });
  console.log(updatedUser);

  console.log("\n=== Delete user ===");
  const deletedUser = await prisma.user.delete({
    where: { id: user2.id },
  });
  console.log(deletedUser);

  console.log("\n=== Final users in DB ===");
  const finalUsers = await prisma.user.findMany();
  console.log(finalUsers);
}

main()
  .catch((e) => {
    console.error("Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
import bcrypt from "bcrypt";
import { prisma } from "../config/prisma.js";

async function bootstrapAdmin() {
  const employeeId = "ADMIN-001";
  const fullName = "System Administrator";
  const email = "admin@railway.com";
  const password = "Admin@12345";

  const existingUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) {
    console.log("Admin user already exists.");

    if (existingUser.role !== "ADMIN") {
      await prisma.user.update({
        where: {
          id: existingUser.id,
        },
        data: {
          role: "ADMIN",
        },
      });

      console.log("Existing user promoted to ADMIN.");
    }

    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: {
      employeeId,
      fullName,
      email,
      role: "ADMIN",
      auth: {
        create: {
          passwordHash,
        },
      },
    },
    include: {
      auth: true,
    },
  });

  console.log("=================================");
  console.log("ADMIN BOOTSTRAP SUCCESSFUL");
  console.log("=================================");
  console.log(`User ID: ${user.id}`);
  console.log(`Email: ${user.email}`);
  console.log(`Password: ${password}`);
  console.log(`Role: ${user.role}`);
  console.log("=================================");
}

bootstrapAdmin()
  .catch((error) => {
    console.error("Admin bootstrap failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
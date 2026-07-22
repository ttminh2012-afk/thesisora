import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) {
    console.log("No ADMIN_EMAIL set — skipping admin bootstrap. Set ADMIN_EMAIL and re-run `npm run db:seed`.");
    return;
  }

  const user = await prisma.user.findUnique({ where: { email: adminEmail.toLowerCase() } });
  if (!user) {
    console.log(`No user found with email ${adminEmail}. Register the account first, then re-run the seed.`);
    return;
  }

  await prisma.user.update({ where: { id: user.id }, data: { role: "SUPER_ADMIN" } });
  console.log(`Promoted ${adminEmail} to SUPER_ADMIN.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

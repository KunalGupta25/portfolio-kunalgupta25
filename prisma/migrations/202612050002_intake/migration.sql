-- AlterTable
ALTER TABLE "leads" ADD COLUMN "email" TEXT;

-- AlterTable
ALTER TABLE "bookings" ADD COLUMN "email" TEXT;
ALTER TABLE "bookings" ADD COLUMN "notes" TEXT;

-- CreateTable
CREATE TABLE "automation_events" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "kind" TEXT NOT NULL,
    "payload" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deliveredAt" DATETIME,
    "leaseUntil" DATETIME,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "lastError" TEXT
);

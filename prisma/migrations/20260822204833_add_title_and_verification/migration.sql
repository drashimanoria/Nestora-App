/*
  Warnings:

  - Added the required column `title` to the `complaints` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_complaints" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "complaint_number" TEXT NOT NULL,
    "resident_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'OPEN',
    "priority" TEXT NOT NULL DEFAULT 'MEDIUM',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "resolved_at" DATETIME,
    CONSTRAINT "complaints_resident_id_fkey" FOREIGN KEY ("resident_id") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_complaints" ("category", "complaint_number", "created_at", "description", "id", "priority", "resident_id", "resolved_at", "status", "updated_at") SELECT "category", "complaint_number", "created_at", "description", "id", "priority", "resident_id", "resolved_at", "status", "updated_at" FROM "complaints";
DROP TABLE "complaints";
ALTER TABLE "new_complaints" RENAME TO "complaints";
CREATE UNIQUE INDEX "complaints_complaint_number_key" ON "complaints"("complaint_number");
CREATE INDEX "complaints_resident_id_idx" ON "complaints"("resident_id");
CREATE INDEX "complaints_status_priority_idx" ON "complaints"("status", "priority");
CREATE INDEX "complaints_category_idx" ON "complaints"("category");
CREATE INDEX "complaints_created_at_idx" ON "complaints"("created_at");
CREATE TABLE "new_users" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'RESIDENT',
    "flat_number" TEXT NOT NULL,
    "phone" TEXT,
    "email_verified" BOOLEAN NOT NULL DEFAULT false,
    "verification_token" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);
INSERT INTO "new_users" ("created_at", "email", "flat_number", "id", "name", "password_hash", "phone", "role", "updated_at") SELECT "created_at", "email", "flat_number", "id", "name", "password_hash", "phone", "role", "updated_at" FROM "users";
DROP TABLE "users";
ALTER TABLE "new_users" RENAME TO "users";
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

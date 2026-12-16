/*
  Warnings:

  - You are about to drop the column `cardsetId` on the `Word` table. All the data in the column will be lost.

*/
-- CreateTable
CREATE TABLE "_CardsetToWord" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_CardsetToWord_A_fkey" FOREIGN KEY ("A") REFERENCES "Cardset" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_CardsetToWord_B_fkey" FOREIGN KEY ("B") REFERENCES "Word" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Word" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "original" TEXT NOT NULL,
    "definition" TEXT,
    "translation" TEXT NOT NULL,
    "rating" INTEGER NOT NULL DEFAULT 0
);
INSERT INTO "new_Word" ("definition", "id", "original", "rating", "translation") SELECT "definition", "id", "original", "rating", "translation" FROM "Word";
DROP TABLE "Word";
ALTER TABLE "new_Word" RENAME TO "Word";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "_CardsetToWord_AB_unique" ON "_CardsetToWord"("A", "B");

-- CreateIndex
CREATE INDEX "_CardsetToWord_B_index" ON "_CardsetToWord"("B");

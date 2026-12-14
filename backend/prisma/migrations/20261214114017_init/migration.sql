-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Cardset" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "definition" TEXT,
    "rating" INTEGER NOT NULL
);
INSERT INTO "new_Cardset" ("definition", "id", "name", "rating") SELECT "definition", "id", "name", "rating" FROM "Cardset";
DROP TABLE "Cardset";
ALTER TABLE "new_Cardset" RENAME TO "Cardset";
CREATE TABLE "new_Word" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "original" TEXT NOT NULL,
    "definition" TEXT,
    "translation" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "cardsetId" INTEGER,
    CONSTRAINT "Word_cardsetId_fkey" FOREIGN KEY ("cardsetId") REFERENCES "Cardset" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Word" ("cardsetId", "definition", "id", "original", "rating", "translation") SELECT "cardsetId", "definition", "id", "original", "rating", "translation" FROM "Word";
DROP TABLE "Word";
ALTER TABLE "new_Word" RENAME TO "Word";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Cardset" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "definition" TEXT,
    "rating" INTEGER NOT NULL DEFAULT 0,
    "color" TEXT DEFAULT 'blue',
    "icon" TEXT DEFAULT '📁'
);
INSERT INTO "new_Cardset" ("color", "definition", "icon", "id", "name", "rating") SELECT "color", "definition", "icon", "id", "name", "rating" FROM "Cardset";
DROP TABLE "Cardset";
ALTER TABLE "new_Cardset" RENAME TO "Cardset";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

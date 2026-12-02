-- CreateTable
CREATE TABLE `SiteBranding` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `logoPath` VARCHAR(255) NULL,
    `logoAlt` VARCHAR(160) NOT NULL,
    `showBrandText` BOOLEAN NOT NULL DEFAULT true,
    `faviconPath` VARCHAR(255) NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

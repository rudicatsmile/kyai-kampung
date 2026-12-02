-- CreateTable
CREATE TABLE `SiteContact` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `secretariatName` VARCHAR(180) NOT NULL,
    `address` VARCHAR(255) NOT NULL,
    `city` VARCHAR(120) NOT NULL,
    `whatsappDisplay` VARCHAR(60) NOT NULL,
    `whatsappUrl` VARCHAR(255) NOT NULL,
    `email` VARCHAR(160) NOT NULL,
    `serviceHours` VARCHAR(160) NOT NULL,
    `footerTagline` VARCHAR(180) NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SocialLink` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(80) NOT NULL,
    `handle` VARCHAR(120) NOT NULL,
    `url` VARCHAR(500) NOT NULL,
    `icon` VARCHAR(40) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `SocialLink_isActive_sortOrder_idx`(`isActive`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Profile` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `fullName` VARCHAR(120) NOT NULL,
    `nickname` VARCHAR(80) NOT NULL,
    `origin` VARCHAR(100) NOT NULL,
    `portraitPath` VARCHAR(255) NULL,
    `portraitAlt` VARCHAR(160) NOT NULL,
    `biography` TEXT NOT NULL,
    `vision` TEXT NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ProfileTimelineItem` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `type` ENUM('JOURNEY', 'EDUCATION') NOT NULL,
    `year` VARCHAR(20) NOT NULL,
    `title` VARCHAR(150) NOT NULL,
    `place` VARCHAR(150) NOT NULL,
    `description` VARCHAR(500) NOT NULL,
    `sortOrder` INTEGER NOT NULL,

    INDEX `ProfileTimelineItem_type_sortOrder_idx`(`type`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ProfileMission` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `content` VARCHAR(500) NOT NULL,
    `sortOrder` INTEGER NOT NULL,

    INDEX `ProfileMission_sortOrder_idx`(`sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ProfileValue` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(100) NOT NULL,
    `description` VARCHAR(500) NOT NULL,
    `sortOrder` INTEGER NOT NULL,

    INDEX `ProfileValue_sortOrder_idx`(`sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HomePageSettings` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `heroType` ENUM('VIDEO', 'PHOTO') NOT NULL DEFAULT 'VIDEO',
    `heroGreeting` VARCHAR(180) NOT NULL,
    `heroHeading` VARCHAR(120) NOT NULL,
    `heroTagline` VARCHAR(300) NOT NULL,
    `heroPosterPath` VARCHAR(255) NULL,
    `heroPosterAlt` VARCHAR(180) NOT NULL,
    `heroYoutubeId` VARCHAR(11) NULL,
    `heroVideoTitle` VARCHAR(160) NOT NULL,
    `featuredSermonId` INTEGER NULL,
    `showSermons` BOOLEAN NOT NULL DEFAULT true,
    `sermonsTitle` VARCHAR(120) NOT NULL,
    `sermonsSubtitle` VARCHAR(255) NOT NULL,
    `showEvents` BOOLEAN NOT NULL DEFAULT true,
    `eventsTitle` VARCHAR(120) NOT NULL,
    `eventsSubtitle` VARCHAR(255) NOT NULL,
    `showArticles` BOOLEAN NOT NULL DEFAULT true,
    `articlesTitle` VARCHAR(120) NOT NULL,
    `articlesSubtitle` VARCHAR(255) NOT NULL,
    `showTestimonials` BOOLEAN NOT NULL DEFAULT true,
    `testimonialsTitle` VARCHAR(120) NOT NULL,
    `testimonialsSubtitle` VARCHAR(255) NOT NULL,
    `showSocial` BOOLEAN NOT NULL DEFAULT true,
    `socialTitle` VARCHAR(120) NOT NULL,
    `socialSubtitle` VARCHAR(255) NOT NULL,
    `seoTitle` VARCHAR(120) NOT NULL,
    `seoDescription` VARCHAR(255) NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `HomePageSettings` ADD CONSTRAINT `HomePageSettings_featuredSermonId_fkey` FOREIGN KEY (`featuredSermonId`) REFERENCES `Sermon`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

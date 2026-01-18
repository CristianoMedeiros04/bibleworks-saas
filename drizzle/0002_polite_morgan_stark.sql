CREATE TABLE `critical_apparatus` (
	`id` int AUTO_INCREMENT NOT NULL,
	`apparatus_type` varchar(50) NOT NULL,
	`book` varchar(50) NOT NULL,
	`chapter` int NOT NULL,
	`verse` int NOT NULL,
	`verse_end` int,
	`greek_text` text,
	`rating` varchar(10),
	`commentary` text NOT NULL,
	`ref_id` varchar(50),
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `critical_apparatus_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `apparatus_idx` ON `critical_apparatus` (`apparatus_type`,`book`,`chapter`,`verse`);--> statement-breakpoint
CREATE INDEX `book_chapter_idx` ON `critical_apparatus` (`book`,`chapter`);
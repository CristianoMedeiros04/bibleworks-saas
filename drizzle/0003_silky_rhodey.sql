CREATE TABLE `book_info` (
	`id` int AUTO_INCREMENT NOT NULL,
	`book_name` varchar(100) NOT NULL,
	`book_code` varchar(10) NOT NULL,
	`identity` json NOT NULL,
	`authorship` json NOT NULL,
	`context` json NOT NULL,
	`structure` json NOT NULL,
	`theology` json NOT NULL,
	`characters` json NOT NULL,
	`themes` json,
	`applications` json,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `book_info_id` PRIMARY KEY(`id`),
	CONSTRAINT `book_info_book_name_unique` UNIQUE(`book_name`)
);
--> statement-breakpoint
CREATE TABLE `chapter_info` (
	`id` int AUTO_INCREMENT NOT NULL,
	`book_name` varchar(100) NOT NULL,
	`chapter` int NOT NULL,
	`summary` text,
	`connections` json,
	`applications` json,
	`events` json,
	`lessons` json,
	`questions` json,
	`metadata` json,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `chapter_info_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `book_code_idx` ON `book_info` (`book_code`);--> statement-breakpoint
CREATE INDEX `book_chapter_idx` ON `chapter_info` (`book_name`,`chapter`);
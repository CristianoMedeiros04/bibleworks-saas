CREATE TABLE `apologetic_categories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`description` text,
	`order_index` int NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `apologetic_categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `apologetic_categories_name_unique` UNIQUE(`name`)
);
--> statement-breakpoint
CREATE TABLE `apologetic_commentaries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`subcategory_id` int NOT NULL,
	`book_code` varchar(10) NOT NULL,
	`chapter` int NOT NULL,
	`verse_start` int NOT NULL,
	`verse_end` int,
	`problem` mediumtext NOT NULL,
	`response` mediumtext NOT NULL,
	`tags` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `apologetic_commentaries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `apologetic_subcategories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`category_id` int NOT NULL,
	`name` varchar(150) NOT NULL,
	`description` text,
	`order_index` int NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `apologetic_subcategories_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `subcategory_idx` ON `apologetic_commentaries` (`subcategory_id`);--> statement-breakpoint
CREATE INDEX `reference_idx` ON `apologetic_commentaries` (`book_code`,`chapter`,`verse_start`);--> statement-breakpoint
CREATE INDEX `category_idx` ON `apologetic_subcategories` (`category_id`);
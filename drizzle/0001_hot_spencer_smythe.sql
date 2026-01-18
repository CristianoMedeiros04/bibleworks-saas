CREATE TABLE `cross_references` (
	`id` int AUTO_INCREMENT NOT NULL,
	`from_book` varchar(64) NOT NULL,
	`from_chapter` int NOT NULL,
	`from_verse` int NOT NULL,
	`to_book` varchar(64) NOT NULL,
	`to_chapter` int NOT NULL,
	`to_verse_start` int NOT NULL,
	`to_verse_end` int NOT NULL,
	`votes` int DEFAULT 0,
	CONSTRAINT `cross_references_id` PRIMARY KEY(`id`)
);

CREATE TABLE `agricultural_production` (
	`id` int AUTO_INCREMENT NOT NULL,
	`marker_id` varchar(50) NOT NULL,
	`name` varchar(255) NOT NULL,
	`category` varchar(100) NOT NULL,
	`lat` float NOT NULL,
	`lng` float NOT NULL,
	`icon` varchar(50),
	`description` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `agricultural_production_id` PRIMARY KEY(`id`),
	CONSTRAINT `agricultural_production_marker_id_unique` UNIQUE(`marker_id`)
);
--> statement-breakpoint
CREATE TABLE `biblical_empires` (
	`id` int AUTO_INCREMENT NOT NULL,
	`empire_id` varchar(50) NOT NULL,
	`name` varchar(255) NOT NULL,
	`name_en` varchar(255),
	`period` varchar(255),
	`description` text,
	`color` varchar(20),
	`coordinates` json NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `biblical_empires_id` PRIMARY KEY(`id`),
	CONSTRAINT `biblical_empires_empire_id_unique` UNIQUE(`empire_id`)
);
--> statement-breakpoint
CREATE TABLE `biblical_periods` (
	`id` int AUTO_INCREMENT NOT NULL,
	`period_id` varchar(50) NOT NULL,
	`name` varchar(255) NOT NULL,
	`start_year` int,
	`end_year` int,
	`description` text,
	`topics` json,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `biblical_periods_id` PRIMARY KEY(`id`),
	CONSTRAINT `biblical_periods_period_id_unique` UNIQUE(`period_id`)
);
--> statement-breakpoint
CREATE TABLE `biblical_places` (
	`id` int AUTO_INCREMENT NOT NULL,
	`place_id` varchar(50) NOT NULL,
	`name` varchar(255) NOT NULL,
	`category` varchar(100),
	`types` json,
	`lat` float NOT NULL,
	`lng` float NOT NULL,
	`certainty` varchar(20),
	`description` text,
	`bible_refs` json,
	`url_slug` varchar(255),
	`pleiades_id` varchar(100),
	`wikidata_id` varchar(100),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `biblical_places_id` PRIMARY KEY(`id`),
	CONSTRAINT `biblical_places_place_id_unique` UNIQUE(`place_id`)
);
--> statement-breakpoint
CREATE TABLE `biblical_routes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`route_id` varchar(50) NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`color` varchar(20),
	`coordinates` json NOT NULL,
	`bible_refs` json,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `biblical_routes_id` PRIMARY KEY(`id`),
	CONSTRAINT `biblical_routes_route_id_unique` UNIQUE(`route_id`)
);
--> statement-breakpoint
CREATE TABLE `biblical_units` (
	`id` int AUTO_INCREMENT NOT NULL,
	`unit_id` varchar(50) NOT NULL,
	`name` varchar(255) NOT NULL,
	`category` varchar(50) NOT NULL,
	`hebrew_name` varchar(255),
	`greek_name` varchar(255),
	`modern_equivalent` varchar(255),
	`description` text,
	`bible_refs` json,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `biblical_units_id` PRIMARY KEY(`id`),
	CONSTRAINT `biblical_units_unit_id_unique` UNIQUE(`unit_id`)
);
--> statement-breakpoint
CREATE TABLE `genealogies` (
	`id` int AUTO_INCREMENT NOT NULL,
	`genealogy_id` varchar(50) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`tree_data` json NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `genealogies_id` PRIMARY KEY(`id`),
	CONSTRAINT `genealogies_genealogy_id_unique` UNIQUE(`genealogy_id`)
);
--> statement-breakpoint
CREATE TABLE `geography_elements` (
	`id` int AUTO_INCREMENT NOT NULL,
	`element_id` varchar(50) NOT NULL,
	`name` varchar(255) NOT NULL,
	`type` varchar(50) NOT NULL,
	`coordinates` json,
	`description` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `geography_elements_id` PRIMARY KEY(`id`),
	CONSTRAINT `geography_elements_element_id_unique` UNIQUE(`element_id`)
);
--> statement-breakpoint
CREATE TABLE `jewish_calendar` (
	`id` int AUTO_INCREMENT NOT NULL,
	`event_id` varchar(50) NOT NULL,
	`name` varchar(255) NOT NULL,
	`type` varchar(50) NOT NULL,
	`month` varchar(100),
	`description` text,
	`bible_refs` json,
	`metadata` json,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `jewish_calendar_id` PRIMARY KEY(`id`),
	CONSTRAINT `jewish_calendar_event_id_unique` UNIQUE(`event_id`)
);
--> statement-breakpoint
CREATE TABLE `trade_routes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`route_id` varchar(50) NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`color` varchar(20),
	`coordinates` json NOT NULL,
	`goods` json,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `trade_routes_id` PRIMARY KEY(`id`),
	CONSTRAINT `trade_routes_route_id_unique` UNIQUE(`route_id`)
);
--> statement-breakpoint
CREATE INDEX `agri_category_idx` ON `agricultural_production` (`category`);--> statement-breakpoint
CREATE INDEX `agri_coords_idx` ON `agricultural_production` (`lat`,`lng`);--> statement-breakpoint
CREATE INDEX `empire_name_idx` ON `biblical_empires` (`name`);--> statement-breakpoint
CREATE INDEX `period_years_idx` ON `biblical_periods` (`start_year`,`end_year`);--> statement-breakpoint
CREATE INDEX `name_idx` ON `biblical_places` (`name`);--> statement-breakpoint
CREATE INDEX `category_idx` ON `biblical_places` (`category`);--> statement-breakpoint
CREATE INDEX `coords_idx` ON `biblical_places` (`lat`,`lng`);--> statement-breakpoint
CREATE INDEX `route_name_idx` ON `biblical_routes` (`name`);--> statement-breakpoint
CREATE INDEX `unit_category_idx` ON `biblical_units` (`category`);--> statement-breakpoint
CREATE INDEX `geo_type_idx` ON `geography_elements` (`type`);--> statement-breakpoint
CREATE INDEX `calendar_type_idx` ON `jewish_calendar` (`type`);--> statement-breakpoint
CREATE INDEX `trade_route_name_idx` ON `trade_routes` (`name`);
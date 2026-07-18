CREATE TABLE `availability_blocks` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`start_at` text NOT NULL,
	`end_at` text NOT NULL,
	`status` text DEFAULT 'unavailable' NOT NULL,
	`label` text DEFAULT '' NOT NULL,
	`inquiry_reference_code` text DEFAULT '' NOT NULL,
	`notes` text DEFAULT '' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX `availability_blocks_range_idx` ON `availability_blocks` (`start_at`,`end_at`);--> statement-breakpoint
CREATE TABLE `inquiry_activity` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`inquiry_reference_code` text NOT NULL,
	`activity_type` text NOT NULL,
	`summary` text NOT NULL,
	`actor_email` text DEFAULT 'system' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX `inquiry_activity_reference_idx` ON `inquiry_activity` (`inquiry_reference_code`);--> statement-breakpoint
CREATE TABLE `inquiry_notes` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`inquiry_reference_code` text NOT NULL,
	`author_email` text NOT NULL,
	`body` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX `inquiry_notes_reference_idx` ON `inquiry_notes` (`inquiry_reference_code`);--> statement-breakpoint
CREATE TABLE `notification_outbox` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`event_type` text NOT NULL,
	`destination` text NOT NULL,
	`template_key` text NOT NULL,
	`payload_json` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`attempts` integer DEFAULT 0 NOT NULL,
	`last_error` text DEFAULT '' NOT NULL,
	`sent_at` text DEFAULT '' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX `notification_outbox_status_idx` ON `notification_outbox` (`status`,`created_at`);--> statement-breakpoint
CREATE TABLE `quote_items` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`quote_number` text NOT NULL,
	`description` text NOT NULL,
	`quantity` integer DEFAULT 1 NOT NULL,
	`unit_price_cents` integer DEFAULT 0 NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE INDEX `quote_items_quote_idx` ON `quote_items` (`quote_number`);--> statement-breakpoint
CREATE TABLE `quotes` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`quote_number` text NOT NULL,
	`inquiry_reference_code` text NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`subtotal_cents` integer DEFAULT 0 NOT NULL,
	`discount_cents` integer DEFAULT 0 NOT NULL,
	`travel_fee_cents` integer DEFAULT 0 NOT NULL,
	`tax_cents` integer DEFAULT 0 NOT NULL,
	`total_cents` integer DEFAULT 0 NOT NULL,
	`expires_at` text DEFAULT '' NOT NULL,
	`customer_note` text DEFAULT '' NOT NULL,
	`internal_note` text DEFAULT '' NOT NULL,
	`sent_at` text DEFAULT '' NOT NULL,
	`accepted_at` text DEFAULT '' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `quotes_quote_number_unique` ON `quotes` (`quote_number`);--> statement-breakpoint
CREATE INDEX `quotes_inquiry_idx` ON `quotes` (`inquiry_reference_code`);--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `idempotency_key` text;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `ip_hash` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `best_contact_time` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `organization_name` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `alternate_date` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `date_flexible` integer DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `guest_age_range` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `setting_type` text DEFAULT 'Not sure' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `setup_time` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `power_available` text DEFAULT 'Not sure' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `access_notes` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `venue_contact` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `insurance_required` text DEFAULT 'Not sure' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `package_preference` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `clean_music` text DEFAULT 'Not sure' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `cultural_details` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `theme_colors` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `key_moments` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `marketing_consent` integer DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `booking_inquiries` ADD `follow_up_at` text DEFAULT '' NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX `booking_inquiries_idempotency_key_unique` ON `booking_inquiries` (`idempotency_key`);--> statement-breakpoint
CREATE INDEX `booking_inquiries_status_idx` ON `booking_inquiries` (`status`);--> statement-breakpoint
CREATE INDEX `booking_inquiries_event_date_idx` ON `booking_inquiries` (`event_date`);--> statement-breakpoint
CREATE INDEX `booking_inquiries_created_at_idx` ON `booking_inquiries` (`created_at`);--> statement-breakpoint
CREATE INDEX `booking_inquiries_ip_hash_idx` ON `booking_inquiries` (`ip_hash`);
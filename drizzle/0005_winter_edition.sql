-- Winter Edition (dic 2026): las dos líneas nuevas, seis cepas cada una.
-- Solo inserta: INSERT IGNORE se salta una cepa cuyo slug ya existe, así que
-- una ficha ya editada desde el panel se queda como está. Los mismos datos
-- están en server/seed.ts.
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-pre-rolls-frost-bite', 'Frost Bite', 'Winter Edition Pre-Rolls', 'Single 1.25G pre-roll', 'sativa', '#dcef2a', 'Frost Bite, from the Winter Edition: indoor exotic flower rolled straight, in a frosted pouch. A sativa. One 1.25-gram pre-roll to a pouch, forty pouches to a display.', 'Edition: Winter Edition
Per pouch: 1 pre-roll
Net weight: 1.25 G per pouch (0.044 oz)
Display: 40 pouches, 50 G (1.76 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-pre-rolls-frost-bite.webp', NULL, NULL, NULL, 400, 1);
--> statement-breakpoint
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-pre-rolls-black-ice', 'Black Ice', 'Winter Edition Pre-Rolls', 'Single 1.25G pre-roll', 'indica', '#ead9a6', 'Black Ice, from the Winter Edition: indoor exotic flower rolled straight, in a frosted pouch. An indica. One 1.25-gram pre-roll to a pouch, forty pouches to a display.', 'Edition: Winter Edition
Per pouch: 1 pre-roll
Net weight: 1.25 G per pouch (0.044 oz)
Display: 40 pouches, 50 G (1.76 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-pre-rolls-black-ice.webp', NULL, NULL, NULL, 401, 1);
--> statement-breakpoint
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-pre-rolls-artic-haze', 'Artic Haze', 'Winter Edition Pre-Rolls', 'Single 1.25G pre-roll', 'sativa', '#f06cbf', 'Artic Haze, from the Winter Edition: indoor exotic flower rolled straight, in a frosted pouch. A sativa. One 1.25-gram pre-roll to a pouch, forty pouches to a display.', 'Edition: Winter Edition
Per pouch: 1 pre-roll
Net weight: 1.25 G per pouch (0.044 oz)
Display: 40 pouches, 50 G (1.76 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-pre-rolls-artic-haze.webp', NULL, NULL, NULL, 402, 1);
--> statement-breakpoint
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-pre-rolls-snow-drift', 'Snow Drift', 'Winter Edition Pre-Rolls', 'Single 1.25G pre-roll', 'hybrid', '#ec1c2e', 'Snow Drift, from the Winter Edition: indoor exotic flower rolled straight, in a frosted pouch. A hybrid. One 1.25-gram pre-roll to a pouch, forty pouches to a display.', 'Edition: Winter Edition
Per pouch: 1 pre-roll
Net weight: 1.25 G per pouch (0.044 oz)
Display: 40 pouches, 50 G (1.76 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-pre-rolls-snow-drift.webp', NULL, '/products/winter-pre-rolls-snow-drift-box.webp', NULL, 403, 1);
--> statement-breakpoint
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-pre-rolls-polar-kush', 'Polar Kush', 'Winter Edition Pre-Rolls', 'Single 1.25G pre-roll', 'indica', '#a6e6dc', 'Polar Kush, from the Winter Edition: indoor exotic flower rolled straight, in a frosted pouch. An indica. One 1.25-gram pre-roll to a pouch, forty pouches to a display.', 'Edition: Winter Edition
Per pouch: 1 pre-roll
Net weight: 1.25 G per pouch (0.044 oz)
Display: 40 pouches, 50 G (1.76 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-pre-rolls-polar-kush.webp', NULL, NULL, NULL, 404, 1);
--> statement-breakpoint
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-pre-rolls-ice-storm', 'Ice Storm', 'Winter Edition Pre-Rolls', 'Single 1.25G pre-roll', 'hybrid', '#e3d6ee', 'Ice Storm, from the Winter Edition: indoor exotic flower rolled straight, in a frosted pouch. A hybrid. One 1.25-gram pre-roll to a pouch, forty pouches to a display.', 'Edition: Winter Edition
Per pouch: 1 pre-roll
Net weight: 1.25 G per pouch (0.044 oz)
Display: 40 pouches, 50 G (1.76 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-pre-rolls-ice-storm.webp', NULL, NULL, NULL, 405, 1);
--> statement-breakpoint
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-diamond-infused-silent-night', 'Silent Night', 'Winter Edition Diamond Infused', '3 per pouch, 1.5G each', 'indica', '#eef3f8', 'Silent Night, from the Winter Edition: indoor exotic flower infused with diamonds, in an iced-over jug. An indica. Three 1.5-gram pre-rolls to a pouch, ten pouches to a display.', 'Edition: Winter Edition
Per pouch: 3 pre-rolls
Per pre-roll: 1.5 G
Net weight: 4.5 G per pouch (0.15 oz)
Display: 10 pouches, 45 G (1.58 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-diamond-infused-silent-night.webp', NULL, '/products/winter-diamond-infused-silent-night-box.webp', NULL, 500, 1);
--> statement-breakpoint
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-diamond-infused-naughty-list', 'Naughty List', 'Winter Edition Diamond Infused', '3 per pouch, 1.5G each', 'indica', '#f2e21e', 'Naughty List, from the Winter Edition: indoor exotic flower infused with diamonds, in an iced-over jug. An indica. Three 1.5-gram pre-rolls to a pouch, ten pouches to a display.', 'Edition: Winter Edition
Per pouch: 3 pre-rolls
Per pre-roll: 1.5 G
Net weight: 4.5 G per pouch (0.15 oz)
Display: 10 pouches, 45 G (1.58 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-diamond-infused-naughty-list.webp', NULL, NULL, NULL, 501, 1);
--> statement-breakpoint
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-diamond-infused-north-star', 'North Star', 'Winter Edition Diamond Infused', '3 per pouch, 1.5G each', 'sativa', '#42d13b', 'North Star, from the Winter Edition: indoor exotic flower infused with diamonds, in an iced-over jug. A sativa. Three 1.5-gram pre-rolls to a pouch, ten pouches to a display.', 'Edition: Winter Edition
Per pouch: 3 pre-rolls
Per pre-roll: 1.5 G
Net weight: 4.5 G per pouch (0.15 oz)
Display: 10 pouches, 45 G (1.58 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-diamond-infused-north-star.webp', NULL, NULL, NULL, 502, 1);
--> statement-breakpoint
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-diamond-infused-mistletoe', 'Mistletoe', 'Winter Edition Diamond Infused', '3 per pouch, 1.5G each', 'hybrid', '#1fb8d0', 'Mistletoe, from the Winter Edition: indoor exotic flower infused with diamonds, in an iced-over jug. A hybrid. Three 1.5-gram pre-rolls to a pouch, ten pouches to a display.', 'Edition: Winter Edition
Per pouch: 3 pre-rolls
Per pre-roll: 1.5 G
Net weight: 4.5 G per pouch (0.15 oz)
Display: 10 pouches, 45 G (1.58 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-diamond-infused-mistletoe.webp', NULL, NULL, NULL, 503, 1);
--> statement-breakpoint
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-diamond-infused-sleigh-ride', 'Sleigh Ride', 'Winter Edition Diamond Infused', '3 per pouch, 1.5G each', 'sativa', '#ec2b33', 'Sleigh Ride, from the Winter Edition: indoor exotic flower infused with diamonds, in an iced-over jug. A sativa. Three 1.5-gram pre-rolls to a pouch, ten pouches to a display.', 'Edition: Winter Edition
Per pouch: 3 pre-rolls
Per pre-roll: 1.5 G
Net weight: 4.5 G per pouch (0.15 oz)
Display: 10 pouches, 45 G (1.58 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-diamond-infused-sleigh-ride.webp', NULL, NULL, NULL, 504, 1);
--> statement-breakpoint
INSERT IGNORE INTO `products` (`slug`, `name`, `collection`, `subtitle`, `strain`, `accentColor`, `description`, `facts`, `imageUrl`, `imageKey`, `altImageUrl`, `altImageKey`, `sortOrder`, `published`) VALUES ('winter-diamond-infused-holiday-haze', 'Holiday Haze', 'Winter Edition Diamond Infused', '3 per pouch, 1.5G each', 'hybrid', '#a77bf0', 'Holiday Haze, from the Winter Edition: indoor exotic flower infused with diamonds, in an iced-over jug. A hybrid. Three 1.5-gram pre-rolls to a pouch, ten pouches to a display.', 'Edition: Winter Edition
Per pouch: 3 pre-rolls
Per pre-roll: 1.5 G
Net weight: 4.5 G per pouch (0.15 oz)
Display: 10 pouches, 45 G (1.58 oz)
Delta-9 THC: <0.3% on a dry weight basis
Delta-8: None
Compliance: 2018 Farm Bill, Texas Agriculture Code § 122.153', '/products/winter-diamond-infused-holiday-haze.webp', NULL, NULL, NULL, 505, 1);

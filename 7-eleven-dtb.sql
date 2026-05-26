-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: 7-eleven-dtb
-- ------------------------------------------------------
-- Server version	8.0.43

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `price` decimal(38,2) DEFAULT NULL,
  `quantity` int DEFAULT NULL,
  `subtotal` decimal(38,2) DEFAULT NULL,
  `order_id` bigint DEFAULT NULL,
  `product_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKbioxgbv59vetrxe0ejfubep1w` (`order_id`),
  KEY `FKocimc7dtr037rh4ls4l95nlfi` (`product_id`),
  CONSTRAINT `FKbioxgbv59vetrxe0ejfubep1w` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  CONSTRAINT `FKocimc7dtr037rh4ls4l95nlfi` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (5,28000.00,1,28000.00,3,10),(6,35000.00,1,35000.00,3,8);
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `customer_name` varchar(255) DEFAULT NULL,
  `customer_phone` varchar(255) DEFAULT NULL,
  `status` enum('CANCELLED','COMPLETED','PENDING') DEFAULT NULL,
  `total_amount` decimal(38,2) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (3,'2026-05-26 21:39:23.887565','2026-05-26 21:39:23.887565','Đoàn Quốc Thông','0945946668','PENDING',63000.00);
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `description` text,
  `image_url` varchar(255) DEFAULT NULL,
  `is_active` bit(1) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `price` decimal(38,2) NOT NULL,
  `stock` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (8,'2026-05-26 21:30:48.405779','2026-05-26 21:39:23.892700',NULL,'https://image-cdn.7-eleven.vn/resize?type=webp&width=900&height=900&url=https%3A%2F%2Fcdn.7-eleven.vn%2Fproduction%2Fattachment_v2s%2Ffiles%2F7206_1779079039_original.png%3F1779079039',_binary '','Cơm Gà Xào Sả Ớt',35000.00,4),(9,'2026-05-26 21:31:17.294193','2026-05-26 21:31:36.232270','UPC: 8938528582574\n\nThương hiệu: 7-Select SSV\n\nXuất xứ: Vietnam (VN)\n\nTổ chức chịu trách nhiệm về hàng hoá: Công Ty Cổ Phần Seven System Việt Nam\nĐịa chỉ: Cobi Tower II, Số 2-4 Đường số 8, Phường Tân Phú, Quận 7, TP. HCM\nXuất xứ: Việt Nam','https://image-cdn.7-eleven.vn/resize?type=webp&width=900&height=900&url=https%3A%2F%2Fcdn.7-eleven.vn%2Fproduction%2Fattachment_v2s%2Ffiles%2F6758_1773740614_original.png%3F1773740614',_binary '','Bánh Giò Thịt Heo Trứng Cút (HCM)',18000.00,12),(10,'2026-05-26 21:32:10.644254','2026-05-26 21:39:23.892700','Tàu Hủ Pudding Anh Lùn 150ml mang đến sự kết hợp độc đáo giữa tàu hủ mềm mịn, thanh mát và lớp pudding béo ngậy, ngọt dịu. Món tráng miệng này không chỉ giúp giải nhiệt mà còn mang lại cảm giác nhẹ nhàng, dễ ăn, phù hợp cho mọi lứa tuổi. Đóng hũ 150ml nhỏ gọn, tiện lợi, dễ dàng mang đi và thưởng thức bất kỳ lúc nào.','https://image-cdn.7-eleven.vn/resize?type=webp&width=900&height=900&url=https%3A%2F%2Fcdn.7-eleven.vn%2Fproduction%2Fproduct_uoms%2Fimages%2F17763_1644399140_original.png%3F1667966496',_binary '','Tàu Hủ Pudding Anh Lùn 150ml',28000.00,76),(11,'2026-05-26 21:32:44.886462','2026-05-26 21:32:44.886462','Thương hiệu: 7-Select SSV\n\nXuất xứ: Vietnam (VN)\n\nTổ chức chịu trách nhiệm về hàng hoá: Công Ty Cổ Phần Seven System Việt Nam\nĐịa chỉ: Cobi Tower II, Số 2-4 Đường số 8, Phường Tân Phú, Quận 7, TP. HCM\nXuất xứ: Việt Nam','https://image-cdn.7-eleven.vn/resize?type=webp&width=900&height=900&url=https%3A%2F%2Fhcm04.vstorage.vngcloud.vn%2Fssv-promotion-image%2Fpromo_16717_1719632309529.jpg%3F1719632309697',_binary '','Combo 3 Bánh Mì Que Pate, Gà Xé (tùy chọn)',44000.00,17),(12,'2026-05-26 21:33:11.878994','2026-05-26 21:33:11.878994','Thương hiệu: Lays, Lay\'s\n\nXuất xứ: Vietnam (VN)\n\nSản phẩm: Snack Lay\'s Wavy Bò Nướng Texas 90g\nNhà sản xuất/Nhập khẩu: CÔNG TY TNHH THỰC PHẨM PEPSICO VIỆT NAM\nĐịa chỉ: Số 3-4-5, lô CN2, đường số 2, khu công nghiệp Sóng Thần 3, Phường Bình Dương, Tp. Hồ Chí Minh, Việt Nam\nXuất Xứ: Viet Nam','https://image-cdn.7-eleven.vn/resize?type=webp&width=900&height=900&url=https%3A%2F%2Fhcm04.vstorage.vngcloud.vn%2Fssv-promotion-image%2Fpromo_24213_1779165468375.jpg%3F1779165468441',_binary '','Combo 3 Snack Lay\'s Wavy Bò Nướng',77000.00,23);
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-26 21:41:28

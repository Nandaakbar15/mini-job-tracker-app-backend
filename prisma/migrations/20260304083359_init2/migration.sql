-- AlterTable
ALTER TABLE `candidate` MODIFY `status` ENUM('applied', 'interview', 'rejected', 'ghosted') NOT NULL DEFAULT 'applied';

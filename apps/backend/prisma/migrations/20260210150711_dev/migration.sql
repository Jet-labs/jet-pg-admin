/*
  Warnings:

  - You are about to drop the `tblAPIKeyRoleMappings` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tblAPIKeys` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tblCronJobHistory` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tblCronJobs` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tblDashboards` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tblDatabaseNotifications` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tblUserNotifications` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tblWidgetQueryMappings` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tblWidgets` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "tblAPIKeyRoleMappings" DROP CONSTRAINT "tblAPIKeyRoleMappings_apiKeyID_fkey";

-- DropForeignKey
ALTER TABLE "tblAPIKeyRoleMappings" DROP CONSTRAINT "tblAPIKeyRoleMappings_roleID_fkey";

-- DropForeignKey
ALTER TABLE "tblAPIKeys" DROP CONSTRAINT "fkTblAPIKeysCreatorID";

-- DropForeignKey
ALTER TABLE "tblAPIKeys" DROP CONSTRAINT "fkTblAPIKeysTenantID";

-- DropForeignKey
ALTER TABLE "tblCronJobHistory" DROP CONSTRAINT "fkTblCronJobHistoryCronjobID";

-- DropForeignKey
ALTER TABLE "tblCronJobs" DROP CONSTRAINT "fkTblConJobsDataQueryID";

-- DropForeignKey
ALTER TABLE "tblCronJobs" DROP CONSTRAINT "fkTblCronJobsTenantID";

-- DropForeignKey
ALTER TABLE "tblDashboards" DROP CONSTRAINT "fkTblDashboardCreatorID";

-- DropForeignKey
ALTER TABLE "tblDashboards" DROP CONSTRAINT "fkTblDashboardsTenantIDTenantID";

-- DropForeignKey
ALTER TABLE "tblDatabaseNotifications" DROP CONSTRAINT "fkTblDatabaseNotificationsTenantID";

-- DropForeignKey
ALTER TABLE "tblDatasources" DROP CONSTRAINT "fkTblDatasourceTblUsersCreatorID";

-- DropForeignKey
ALTER TABLE "tblTenants" DROP CONSTRAINT "fktblTenantstblUsersCreatorID";

-- DropForeignKey
ALTER TABLE "tblUserNotifications" DROP CONSTRAINT "fkTblUserNotificationsTenantID";

-- DropForeignKey
ALTER TABLE "tblUserNotifications" DROP CONSTRAINT "fkTblUserNotificationsUserIDUserID";

-- DropForeignKey
ALTER TABLE "tblWidgetQueryMappings" DROP CONSTRAINT "fk_tblWidgetQueryMappings_tblDatabaseQueries";

-- DropForeignKey
ALTER TABLE "tblWidgetQueryMappings" DROP CONSTRAINT "fk_tblWidgetQueryMappings_tblDatabaseWidgets";

-- DropForeignKey
ALTER TABLE "tblWidgets" DROP CONSTRAINT "fkTblWidgetsCreatorID";

-- DropForeignKey
ALTER TABLE "tblWidgets" DROP CONSTRAINT "fkTblWidgetsTenantIDTenantID";

-- AlterTable
ALTER TABLE "tblDataQueries" ADD COLUMN     "createdByApiKeyID" UUID;

-- AlterTable
ALTER TABLE "tblDatasources" ADD COLUMN     "createdByApiKeyID" UUID,
ALTER COLUMN "creatorID" DROP NOT NULL;

-- AlterTable
ALTER TABLE "tblTenants" ADD COLUMN     "createdByApiKeyID" UUID,
ALTER COLUMN "creatorID" DROP NOT NULL;

-- DropTable
DROP TABLE "tblAPIKeyRoleMappings";

-- DropTable
DROP TABLE "tblAPIKeys";

-- DropTable
DROP TABLE "tblCronJobHistory";

-- DropTable
DROP TABLE "tblCronJobs";

-- DropTable
DROP TABLE "tblDashboards";

-- DropTable
DROP TABLE "tblDatabaseNotifications";

-- DropTable
DROP TABLE "tblUserNotifications";

-- DropTable
DROP TABLE "tblWidgetQueryMappings";

-- DropTable
DROP TABLE "tblWidgets";

-- CreateIndex
CREATE INDEX "idx_tblDataQueries_createdByApiKeyID" ON "tblDataQueries"("createdByApiKeyID");

-- CreateIndex
CREATE INDEX "idx_tblDatasources_createdByApiKeyID" ON "tblDatasources"("createdByApiKeyID");

-- CreateIndex
CREATE INDEX "idx_tblTenants_createdByApiKeyID" ON "tblTenants"("createdByApiKeyID");

-- AddForeignKey
ALTER TABLE "tblDatasources" ADD CONSTRAINT "fkTblDatasourceTblUsersCreatorID" FOREIGN KEY ("creatorID") REFERENCES "tblUsers"("userID") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "tblTenants" ADD CONSTRAINT "fktblTenantstblUsersCreatorID" FOREIGN KEY ("creatorID") REFERENCES "tblUsers"("userID") ON DELETE SET NULL ON UPDATE NO ACTION;

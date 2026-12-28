-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "vtm_email_code_purpose" AS ENUM ('register', 'reset');

-- CreateTable
CREATE TABLE "vtm_users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "balance_seconds" INTEGER NOT NULL DEFAULT 0,
    "token_version" INTEGER NOT NULL DEFAULT 0,
    "last_login_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "vtm_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vtm_email_codes" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "purpose" "vtm_email_code_purpose" NOT NULL,
    "code_hash" TEXT NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "consumed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "vtm_email_codes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vtm_balance_logs" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "delta_seconds" INTEGER NOT NULL,
    "reason" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "vtm_balance_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "vtm_users_email_key" ON "vtm_users"("email");

-- CreateIndex
CREATE INDEX "vtm_email_codes_email_purpose_created_at_idx" ON "vtm_email_codes"("email", "purpose", "created_at");

-- CreateIndex
CREATE INDEX "vtm_balance_logs_user_id_created_at_idx" ON "vtm_balance_logs"("user_id", "created_at");

-- AddForeignKey
ALTER TABLE "vtm_balance_logs" ADD CONSTRAINT "vtm_balance_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "vtm_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

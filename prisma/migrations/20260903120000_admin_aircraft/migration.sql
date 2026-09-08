CREATE TYPE "InquiryStatus" AS ENUM ('NEW', 'CONTACTED', 'QUALIFIED', 'CLOSED');

ALTER TABLE "CharterRequest" ADD COLUMN "status" "InquiryStatus" NOT NULL DEFAULT 'NEW';
ALTER TABLE "PartnerInquiry" ADD COLUMN "status" "InquiryStatus" NOT NULL DEFAULT 'NEW';

CREATE TABLE "Aircraft" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "passengers" INTEGER NOT NULL,
    "rangeNm" INTEGER NOT NULL,
    "imageUrl" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Aircraft_pkey" PRIMARY KEY ("id")
);

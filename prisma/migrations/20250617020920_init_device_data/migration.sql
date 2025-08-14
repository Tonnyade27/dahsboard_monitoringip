-- CreateTable
CREATE TABLE "device_data" (
    "id" TEXT NOT NULL,
    "unit" TEXT NOT NULL,
    "user" TEXT NOT NULL,
    "hostname" TEXT NOT NULL,
    "ip" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "device_data_pkey" PRIMARY KEY ("id")
);

/*
  Warnings:

  - You are about to drop the column `createdAt` on the `Motorista` table. All the data in the column will be lost.
  - You are about to drop the column `fim` on the `Viagem` table. All the data in the column will be lost.
  - You are about to drop the column `inicio` on the `Viagem` table. All the data in the column will be lost.
  - You are about to drop the column `veiculoId` on the `Viagem` table. All the data in the column will be lost.
  - You are about to drop the `Evento` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Jornada` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Veiculo` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Evento" DROP CONSTRAINT "Evento_jornadaId_fkey";

-- DropForeignKey
ALTER TABLE "Evento" DROP CONSTRAINT "Evento_viagemId_fkey";

-- DropForeignKey
ALTER TABLE "Jornada" DROP CONSTRAINT "Jornada_motoristaId_fkey";

-- DropForeignKey
ALTER TABLE "Viagem" DROP CONSTRAINT "Viagem_veiculoId_fkey";

-- AlterTable
ALTER TABLE "Motorista" DROP COLUMN "createdAt",
ADD COLUMN     "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "Viagem" DROP COLUMN "fim",
DROP COLUMN "inicio",
DROP COLUMN "veiculoId",
ADD COLUMN     "data" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- DropTable
DROP TABLE "Evento";

-- DropTable
DROP TABLE "Jornada";

-- DropTable
DROP TABLE "Veiculo";

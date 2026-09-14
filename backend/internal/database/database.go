package database

import (
	"fmt"
	"log"
	"os"

	"github.com/Alexaldi/carport-v2/backend/internal/model"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() {

	// Merangkai DSN dinamis dari environment variable
	dsn := fmt.Sprintf(
		"host=%s user=%s password=%s dbname=%s port=%s sslmode=%s TimeZone=%s",
		os.Getenv("DB_HOST"),
		os.Getenv("DB_USER"),
		os.Getenv("DB_PASSWORD"),
		os.Getenv("DB_NAME"),
		os.Getenv("DB_PORT"),
		os.Getenv("DB_SSLMODE"),
		os.Getenv("DB_TIMEZONE"),
	)
	var err error
	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatalf("Gagal terhubung ke database: %v", err)
	}

	// Otomatis bikin / sinkronisasi tabel bookings di PostgreSQL
	if err := DB.AutoMigrate(&model.Booking{}); err != nil {
		log.Fatalf("Gagal auto-migrate tabel: %v", err)
	}

	fmt.Println(">> PostgreSQL connected & AutoMigrate berhasil!")
}

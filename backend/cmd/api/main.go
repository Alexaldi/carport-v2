package main

import (
	"log"
	"net/http"

	"github.com/Alexaldi/carport-v2/backend/internal/database"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

// healthHandler adalah fungsi yang menangani request GET /api/health.
//
// Parameter c diberikan oleh Gin ketika request masuk.
// Melalui c, kita bisa membaca request dan mengirim response.
func healthHandler(c *gin.Context) {
	// Mengirim response:
	// HTTP status: 200 OK
	// Body: JSON
	c.JSON(http.StatusOK, gin.H{
		"status":  "ok",
		"message": "Carport API is running",
	})
}

func main() {
	// Memuat variabel dari file .env ke environment.
	// Harus dipanggil sebelum os.Getenv() digunakan di mana pun.
	if err := godotenv.Load(); err != nil {
		log.Println("Peringatan: file .env tidak ditemukan, menggunakan environment variable sistem")
	}

	database.ConnectDB()

	// gin.Default() juga memasang logger dan recovery middleware bawaan.
	router := gin.Default()

	if err := router.SetTrustedProxies(nil); err != nil {
		log.Fatal(err)
	}

	router.GET("/api/health", healthHandler)

	// Menjalankan server di port 5000.
	// Server bisa diakses melalui http://localhost:5000
	if err := router.Run(":5000"); err != nil {
		log.Fatal(err)
	}
}

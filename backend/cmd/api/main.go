package main

import (
	"net/http"

	"github.com/gin-gonic/gin"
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
	// Membuat router/server Gin.
	// gin.Default() juga memasang logger dan recovery middleware bawaan.
	router := gin.Default()

	// Mendaftarkan route:
	// Method  : GET
	// URL     : /api/health
	// Handler : healthHandler
	router.GET("/api/health", healthHandler)

	// Menjalankan server di port 5000.
	// Server bisa diakses melalui http://localhost:5000
	router.Run(":5000")
}

package model

import (
	"time"

	"gorm.io/gorm"
)

type Booking struct {
	ID           uint           `gorm:"primaryKey" json:"id"`
	BookingCode  string         `gorm:"uniqueIndex;size:50" json:"bookingCode"`
	CustomerName string         `gorm:"size:100;not null" json:"customerName"`
	Whatsapp     string         `gorm:"size:20;not null" json:"whatsapp"`
	ArrivalDate  string         `gorm:"size:20;not null" json:"arrivalDate"`
	PlateNumber  string         `gorm:"size:20;not null" json:"plateNumber"`
	VehicleMake  string         `gorm:"size:50" json:"vehicleMake"`
	VehicleModel string         `gorm:"size:50" json:"vehicleModel"`
	VehicleYear  string         `gorm:"size:10" json:"vehicleYear"`
	Service      string         `gorm:"size:100" json:"service"`
	Complaint    string         `gorm:"type:text" json:"complaint"`
	Status       string         `gorm:"size:30;default:'BOOKED'" json:"status"`
	CreatedAt    time.Time      `json:"createdAt"`
	UpdatedAt    time.Time      `json:"updatedAt"`
	DeletedAt    gorm.DeletedAt `gorm:"index" json:"-"`
}

package config

import (
	"exchangeapp/global"
	"fmt"
	"log"
	"time"

	"gorm.io/driver/mysql"
	"gorm.io/gorm"
)

func InitDb() {
	dsn:= fmt.Sprintf("%s:%s@tcp(%s:%s)/%s?charset=utf8mb4&parseTime=True&loc=Local",
		AppConfig.Database.User,
		AppConfig.Database.Password,
		AppConfig.Database.Host,
		AppConfig.Database.Port,
		AppConfig.Database.Name,
	)
	
	db, err := gorm.Open(mysql.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}
	sqlDb, err := db.DB()
	if err != nil {
		log.Fatalf("Failed to get database instance: %v", err)
	}
	sqlDb.SetMaxIdleConns(AppConfig.Database.MaxIdleConnections)
	sqlDb.SetMaxOpenConns(AppConfig.Database.MaxOpenConnections)
	sqlDb.SetConnMaxLifetime(time.Duration(AppConfig.Database.ConnectionMaxLifetime) * time.Minute)
	global.DB = db
}

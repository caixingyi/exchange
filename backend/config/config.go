package config

import (
	"context"
	"errors"
	"log"
	"strings"

	"github.com/spf13/viper"
)

type AppSettings struct {
	Name string `mapstructure:"name"`
	Port string `mapstructure:"port"`
}

type DatabaseSettings struct {
	Host                  string `mapstructure:"host"`
	Port                  string `mapstructure:"port"`
	User                  string `mapstructure:"user"`
	Password              string `mapstructure:"password"`
	Name                  string `mapstructure:"name"`
	MaxIdleConnections    int    `mapstructure:"maxidleconnections"`
	MaxOpenConnections    int    `mapstructure:"maxopenconnections"`
	ConnectionMaxLifetime int    `mapstructure:"connectionmaxlifetime"`
}

type RedisSettings struct {
	Addr     string `mapstructure:"addr"`
	Password string `mapstructure:"password"`
	DB       int    `mapstructure:"db"`
}

type AuthSettings struct {
	JWTSecret string `mapstructure:"jwtsecret"`
}

type CORSSettings struct {
	AllowOrigins string `mapstructure:"alloworigins"`
}

type Config struct {
	App      AppSettings      `mapstructure:"app"`
	Database DatabaseSettings `mapstructure:"database"`
	Redis    RedisSettings    `mapstructure:"redis"`
	Auth     AuthSettings     `mapstructure:"auth"`
	CORS     CORSSettings     `mapstructure:"cors"`
}

var AppConfig *Config

func InitConfig() {
	viper.SetDefault("app.name", "CurrencyExchangeApp")
	viper.SetDefault("app.port", "3000")
	viper.SetDefault("database.host", "localhost")
	viper.SetDefault("database.port", "3306")
	viper.SetDefault("database.user", "root")
	viper.SetDefault("database.password", "")
	viper.SetDefault("database.name", "test")
	viper.SetDefault("database.maxidleconnections", 10)
	viper.SetDefault("database.maxopenconnections", 100)
	viper.SetDefault("database.connectionmaxlifetime", 30)
	viper.SetDefault("redis.addr", "localhost:6379")
	viper.SetDefault("redis.password", "")
	viper.SetDefault("redis.db", 0)
	viper.SetDefault("auth.jwtsecret", "change-this-in-production")
	viper.SetDefault("cors.alloworigins", "http://localhost:5173")

	viper.SetConfigName("config")
	viper.SetConfigType("yaml")
	viper.AddConfigPath("./config")

	viper.SetEnvKeyReplacer(strings.NewReplacer(".", "_"))
	viper.AutomaticEnv()
	_ = viper.BindEnv("database.maxidleconnections", "DATABASE_MAX_IDLE_CONNECTIONS")
	_ = viper.BindEnv("database.maxopenconnections", "DATABASE_MAX_OPEN_CONNECTIONS")
	_ = viper.BindEnv("database.connectionmaxlifetime", "DATABASE_CONNECTION_MAX_LIFETIME")
	_ = viper.BindEnv("auth.jwtsecret", "AUTH_JWT_SECRET")
	_ = viper.BindEnv("cors.alloworigins", "CORS_ALLOW_ORIGINS")

	if err := viper.ReadInConfig(); err != nil {
		var configFileNotFound viper.ConfigFileNotFoundError
		if !errors.As(err, &configFileNotFound) {
			log.Fatalf("Error reading config file: %v", err)
		}
	} else {
		log.Printf("Using config file: %s", viper.ConfigFileUsed())
	}

	AppConfig = &Config{}

	if err := viper.Unmarshal(AppConfig); err != nil {
		log.Fatalf("Unable to decode into to struct :%v", err)
	}

	ctx := context.Background()
	InitDb()
	if err := InitRedis(ctx); err != nil {
		log.Fatalf("Error initializing Redis: %v", err)
	}
}

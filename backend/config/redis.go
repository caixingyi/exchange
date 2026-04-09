package config

import (
	"context"
	"exchangeapp/global"

	"github.com/redis/go-redis/v9"
)

func InitRedis(ctx context.Context) error {
	RedisClient := redis.NewClient(&redis.Options{
		Addr:     AppConfig.Redis.Addr,
		DB:       AppConfig.Redis.DB,
		Password: AppConfig.Redis.Password,
	})
	_, err := RedisClient.Ping(ctx).Result()
	if err != nil {
		return err
	}
	global.RedisDB = RedisClient
	return nil
}

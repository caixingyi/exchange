package controllers

import (
	"exchangeapp/global"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/redis/go-redis/v9"
)

func LikeArticle(ctx *gin.Context) {
	articleId := ctx.Param("id")

	likeKey := "article:" + articleId + ":likes"
	if err := global.RedisDB.Incr(ctx.Request.Context(), likeKey).Err(); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to like article"})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{"message": "Article liked successfully"})
} 

func GetArticleLikes(ctx *gin.Context) {
	articleId := ctx.Param("id")
	likeKey := "article:" + articleId + ":likes"
	likes, err := global.RedisDB.Get(ctx.Request.Context(), likeKey).Result()
	if err == redis.Nil {
		likes = "0"
	} else if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to get article likes"})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{"likes": likes})
}
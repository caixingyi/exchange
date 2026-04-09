package utils

import (
	"errors"
	"exchangeapp/config"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
)

func HashPassword(pwd string) (string, error) {
	hash, err := bcrypt.GenerateFromPassword([]byte(pwd), 12)

	return string(hash), err
}

func GenerateJWT(usrname string) (string, error) {
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"username": usrname,
		"exp":      time.Now().Add(time.Hour * 72).Unix(),
	})
	signedToken, err := token.SignedString(jwtSecret())
	return "Bearer " + signedToken, err
}

func ParseJWT(tokenStr string) (string, error) {
	if len(tokenStr) > 7 && tokenStr[:7] == "Bearer " {
		tokenStr = tokenStr[7:]
	}
	token, err := jwt.Parse(tokenStr, func(token *jwt.Token) (any, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, errors.New("unexpected signing method")
		}
		return jwtSecret(), nil
	})
	if err != nil {
		return "", err
	}

	if claim, ok := token.Claims.(jwt.MapClaims); ok && token.Valid {
		return claim["username"].(string), nil
	}
	return "", errors.New("invalid token")
}

func CheckPassword(password, hash string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(password))
	return err == nil
}

func jwtSecret() []byte {
	secret := config.AppConfig.Auth.JWTSecret
	if secret == "" {
		secret = "change-this-in-production"
	}
	return []byte(secret)
}

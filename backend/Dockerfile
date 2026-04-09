FROM golang:1.26.1-alpine AS builder

WORKDIR /app

COPY go.mod go.sum ./
RUN go mod download

COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -o /app/server .

FROM alpine:3.21

WORKDIR /app
RUN adduser -D -H -u 10001 appuser

COPY --from=builder /app/server /app/server

USER appuser

EXPOSE 3000

CMD ["/app/server"]

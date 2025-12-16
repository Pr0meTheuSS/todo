FROM golang:1.23-alpine AS builder

RUN apk add --no-cache git ca-certificates

WORKDIR /app

COPY go.mod go.sum ./
RUN go mod download

COPY . .

RUN go build -o backend-app .

FROM alpine:latest

RUN apk add --no-cache ca-certificates

COPY --from=builder /app/backend-app /usr/local/bin/backend-app

# Порт, который слушает приложение
EXPOSE 9090

# Команда запуска
CMD ["backend-app"]

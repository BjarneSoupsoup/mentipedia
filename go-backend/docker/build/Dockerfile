FROM golang:1.24.4-bullseye AS deps_base

WORKDIR /build

RUN apt update && apt install -y postgresql-client libpq-dev build-essential
COPY go.mod go.sum ./
RUN go mod download


# We can leverage the fact that the dependencies have already been installed
FROM deps_base AS backend-dev

RUN apt update -y && apt install curl -y && apt-get clean

RUN go install github.com/air-verse/air@v1.62.0

WORKDIR /go-backend

ENTRYPOINT [ "air", "-c", "./air_config.toml" ]


FROM deps_base AS builder

COPY ../ ./

RUN go build -ldflags='-s -w -extldflags "-static"' -o go-backend



FROM debian:bullseye-slim AS backend

RUN apt update -y && apt install curl -y && apt-get clean
WORKDIR /go-backend
COPY --from=builder /build/assets ./assets
COPY --from=builder /build/healthcheck.sh .
RUN chmod +x healthcheck.sh

COPY --from=builder /build/go-backend .

ENTRYPOINT [ "./go-backend" ]



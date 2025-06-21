FROM golang:1.24.4-bullseye AS builder

WORKDIR /build

RUN apt update && apt install -y postgresql-client libpq-dev build-essential
COPY go.mod go.sum ./
RUN go mod download

COPY ../ ./

# Build the two version of the code. Child docker images will import the suitable binary
RUN go build -ldflags='-s -w -extldflags "-static"' -o go-backend-dev -tags dev
RUN go build -ldflags='-s -w -extldflags "-static"' -o go-backend

FROM debian:bullseye-slim AS backend-base

RUN apt update -y && apt install curl -y && apt-get clean
WORKDIR /go-backend
COPY --from=builder /build/assets ./assets
COPY --from=builder /build/healthcheck.sh .
RUN chmod +x healthcheck.sh

FROM backend-base AS backend

COPY --from=builder /build/go-backend .

ENTRYPOINT [ "./go-backend" ]


FROM backend-base AS backend-dev

COPY --from=builder /build/go-backend-dev .

ENTRYPOINT [ "./go-backend-dev" ]

FROM golang:1.26.3-alpine3.23 as base
WORKDIR /workspace
ENV APP_NAME=auth
COPY "./${APP_NAME}" "./${APP_NAME}"
WORKDIR "/workspace/$APP_NAME"
RUN go mod tidy && go mod verify && go mod download
ENV CGO_ENABLED=0
ENV GOOS=linux
RUN go build -o "./${APP_NAME}"

FROM base as development
RUN apk --no-cache add git=2.52.0-r0 &&\
  go install github.com/air-verse/air@v1.65.1
CMD ["air", "-c", ".air.toml"]

FROM base as production
CMD ["auth"]


FROM golang:1.26.3-alpine3.23 as base
WORKDIR /workspace
ENV APP_NAME=auth
COPY "./${APP_NAME}" "./${APP_NAME}"
WORKDIR "/workspace/$APP_NAME"
RUN go mod tidy && go mod verify && go mod download
ENV CGO_ENABLED=0
ENV GOOS=linux
RUN go build -o "./${APP_NAME}"
HEALTHCHECK --interval=30s --timeout=30s --start-period=90s --retries=3 \
  CMD wget --no-verbose --tries=1 -qO- http://0.0.0.0/health || exit 1


FROM base as development
RUN apk --no-cache add git=2.52.0-r0 &&\
  go install github.com/air-verse/air@v1.65.1
CMD ["air", "-c", ".air.toml"]

FROM base as production
COPY --from=base "/workspace/$APP_NAME/$APP_NAME" "/workspace/$APP_NAME/$APP_NAME"
WORKDIR "/workspace/$APP_NAME"
CMD ["./auth"]


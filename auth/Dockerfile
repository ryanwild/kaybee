FROM golang:1.25
WORKDIR /workspace
ENV APP_NAME=auth
COPY "${APP_NAME}/go.mod" "${APP_NAME}/go.sum" ./
COPY "./${APP_NAME}" "./${APP_NAME}"
WORKDIR "/workspace/$APP_NAME"
RUN go mod tidy && go mod verify && go mod download
ENV CGO_ENABLED=0
ENV GOOS=linux
RUN go build -o "./${APP_NAME}"
CMD ["auth"]

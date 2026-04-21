# Kaybee

Kaybee is an appliaction that collects and serves your browser bookmarks.

- Save any URL.
- Every time you save a URL a snapshot of the page is saved and indexed.
- Search by keyword.

## Contributing

### Setting up your environment

To contribute you need to set up your dev environment.

To relaod the application use `watchexec` if you have Rust installed you can
install via cargo:

```shell
cargo install --locked watchexec-cli
```

For further options and precompiled packages/binaries see here: <https://github.com/watchexec/watchexec/blob/main/doc/packages.md>

Alternatively use the Docker dev containers which have `watchexec` installed
and have the same developer experience.

```bash
docker-compose up
```

### Quirks

#### Adding new Environment variables

If you add a new environment variable you will need to restart your containers so
that the new variable is re-loaded.

```bash
docker-compose down && docker-compose up
```

#### Installing Caddy server certificates for local https

<https://caddyserver.com/docs/running#local-https-with-docker>

```
sudo setcap cap_net_bind_service=ep $(which rootlesskit)

then reboot

docker compose cp caddy:/data/caddy/pki/authorities/local/root.crt root.crt

reverse_proxy backend:{$BACKEND_PORT} { # Optional: Add headers for better proxy behavior
header_up Host {host}
header_up X-Real-IP {remote_host} # header_up X-Forwarded-For {remote_host} # header_up X-Forwarded-Proto {scheme}
}

```


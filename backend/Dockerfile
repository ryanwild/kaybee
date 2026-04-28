FROM node:24.15.0-alpine AS base
WORKDIR /workspace
ENV APP_NAME=backend
ENV USER=app
ENV GROUPNAME=$USER
ENV UID=1001
ENV GID=2002
RUN addgroup --system --gid "$GID" "$GROUPNAME" && \
  adduser --system --disabled-password --gecos "" --home "$(pwd)" --ingroup "$GROUPNAME" --no-create-home --uid "$UID" "$USER"
RUN npm install -g npm@11.13.0
RUN mkdir -p /prod_node_modules && mkdir -p /workspace/node_modules &&\
  chown -R "${USER}:${GROUPNAME}" /workspace &&\
  chown -R "${USER}:${GROUPNAME}" /workspace/node_modules &&\
  chown -R "${USER}:${GROUPNAME}" /prod_node_modules
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD [ "wget","-qO-","http://localhost/health","||","exit","1"]

##### CI
FROM base AS ci
COPY --chown=${USER}:${GROUPNAME} "./$APP_NAME" "./$APP_NAME"
COPY --chown=${USER}:${GROUPNAME} ./shared ./shared
COPY --chown=${USER}:${GROUPNAME} package.json package-lock.json ./
# install production node modules
RUN NODE_ENV=production npm ci --workspace="$APP_NAME" --workspace=shared --omit=dev &&\
  mv ./node_modules /prod_node_modules
# install ALL node modules, including 'devDependencies'
RUN npm ci --workspace="$APP_NAME" --workspace=shared
RUN npm run --workspace="$APP_NAME" test &&\
  npm run --workspace="$APP_NAME" tsc-prod

##### Development
FROM ci AS development
WORKDIR "/workspace/$APP_NAME"
CMD ["./bin/dev"]

##### Production
FROM base AS production
COPY --chown=${USER}:${GROUPNAME} --from=ci /prod_node_modules ./
COPY --chown=${USER}:${GROUPNAME} --from=ci "/workspace/$APP_NAME/dist/" ./
USER "$USER:$GROUPNAME"
WORKDIR "/workspace/$APP_NAME"
CMD ["node", "src/main.js"]

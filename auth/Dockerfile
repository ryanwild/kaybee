# ---- Base Node ----
FROM node:lts-alpine AS base

WORKDIR /workspace

ENV USER=app
ENV GROUPNAME=$USER
ENV UID=1001
ENV GID=2002

RUN addgroup \
  --system \
  --gid "$GID" \
  "$GROUPNAME" \
  &&  adduser \
  --system \
  --disabled-password \
  --gecos "" \
  --home "$(pwd)" \
  --ingroup "$GROUPNAME" \
  --no-create-home \
  --uid "$UID" \
  $USER

RUN npm install -g npm@11.6.1

##### Build
FROM base AS build

# copy app sources
COPY ./auth .

# install production node modules
RUN npm install --omit=dev && \
  mv node_modules /prod_node_modules

# install ALL node modules, including 'devDependencies'
RUN npm install

##### Development
FROM build AS development

RUN echo "[]" > dev-storage.json && chown "$USER:$GROUPNAME" dev-storage.json

USER $USER:$GROUPNAME

COPY --chown=${USER}:${GROUPNAME} ./auth /workspace/
COPY --chown=${USER}:${GROUPNAME} ./shared /shared/

CMD npm run tsc-dev && node --experimental-strip-types --inspect=0.0.0.0:9339 './src/main.ts'

##### CI
FROM build AS ci
COPY ./auth .
RUN npm run test && ./bin/build

##### Production
FROM base AS production

COPY --chown=${USER}:${GROUPNAME} --from=build /prod_node_modules /workspace/node_modules
COPY --chown=${USER}:${GROUPNAME} --from=build /workspace/dist ./dist
COPY --chown=${USER}:${GROUPNAME} ./auth/package*.json .
COPY --chown=${USER}:${GROUPNAME} ./shared /shared/

USER $USER:$GROUPNAME

CMD node ./dist/src/main.js

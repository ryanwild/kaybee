# ---- Base Node ----
FROM node:lts-alpine AS base

# set working directory
WORKDIR /workspace
VOLUME [ "/workspace" ]

RUN apk add --no-cache bash
RUN npm install -g npm@11.6.0

# copy project file
COPY package*.json ./

# ---- Build -------------------------------------------
FROM base AS build

# copy app sources
COPY . .

# install production node modules
RUN npm install --omit=dev && \
mv node_modules /prod_node_modules

# install ALL node modules, including 'devDependencies'
RUN npm install

# ---- Dev --------------------------------------------
FROM base AS development

COPY . .

RUN npm install
RUN apk add --no-cache watchexec

CMD ./bin/dev
EXPOSE 8080

# ---- CI ----------------------------------------------
# run linters, build and tests
FROM build AS ci
COPY . .
RUN npm run test && ./bin/build

# ---- Release -----------------------------------------
FROM base AS production

WORKDIR /workspace

# copy production node_modules
COPY --from=build /prod_node_modules /workspace/node_modules
# copy app sources
COPY --from=build /workspace/dist ./dist

# expose port and define CMD
EXPOSE 8080
CMD node ./dist/src/main.js

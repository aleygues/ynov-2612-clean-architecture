FROM node:26-alpine AS deps

RUN npm install -g yarn
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install

FROM node:26-alpine AS dev

RUN npm install -g yarn
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json tsconfig.json ./
COPY src ./src

EXPOSE 3000
CMD ["yarn", "dev"]

FROM node:26-alpine AS build

RUN npm install -g yarn
COPY --from=dev /app ./
WORKDIR /app
RUN yarn build

FROM node:26-alpine AS prod

RUN npm install -g yarn
WORKDIR /app
COPY --from=build /app/package.json ./
COPY --from=build /app/dist ./dist
RUN yarn install --production

EXPOSE 3000
CMD ["node", "dist/index.js"]
FROM node:22

WORKDIR /home/node/app

COPY package.json package-lock.json ./

RUN npm install

COPY  . /home/node/app/

EXPOSE 3000

CMD [ "npm", "start" ]
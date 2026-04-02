FROM node:18-alpine

# Definir diretório de trabalho
WORKDIR /app

# Copiar package.json e instalar dependências
COPY package*.json ./
RUN npm install

# Copiar código fonte
COPY . .

# Build da aplicação
RUN npm run build

# Expor porta
EXPOSE 5173

# Comando para iniciar
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
FROM php:8.1-cli

# Instalar dependências do sistema
RUN apt-get update && apt-get install -y \
    git \
    unzip \
    libzip-dev \
    && docker-php-ext-install pdo_mysql zip

# Instalar Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Definir diretório de trabalho
WORKDIR /app

# Copiar arquivos do projeto
COPY . .

# Instalar dependências do PHP
RUN composer install --no-dev --optimize-autoloader

# Expor porta
EXPOSE 8000

# Comando para iniciar
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
# Top 5 Músicas Tião Carreiro & Pardinho - Versão 2.0

Página web que exibe uma lista das 5 músicas mais tocadas da dupla caipira Tião Carreiro e Pardinho e permite que o usuário sugira novas músicas informando um link válido no YouTube.

## Funcionalidades Implementadas
- ✅ Separação em backend (Laravel) e frontend (React) com API REST
- ✅ Autenticação de usuários com Sanctum
- ✅ Sugestão de músicas por usuários logados
- ✅ Aprovação/reprovação de sugestões por administradores
- ✅ CRUD completo de músicas para administradores
- ✅ Exibição do top 5 músicas ordenadas por visualizações
- ✅ Lista paginada de músicas além do top 5
- ✅ Layout modernizado com Tailwind CSS
- ✅ Testes automatizados com PHPUnit
- ✅ Conteinerização com Docker
- ✅ Validação de URLs do YouTube

## Pré-requisitos
- Docker e Docker Compose
- Ou: PHP 8.1+, Node.js 18+, MySQL

## Como Executar

### Com Docker (Recomendado)
1. Clone o repositório:
   ```
   git clone <url-do-repo>
   cd top5-tiao-carreiro
   ```

2. Execute com Docker Compose:
   ```
   docker-compose up --build
   ```

3. Acesse:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000

### Sem Docker
1. **Backend:**
   ```
   cd backend
   composer install
   cp .env.example .env
   php artisan key:generate
   php artisan migrate
   php artisan db:seed  # Para criar usuário admin
   php artisan serve
   ```

2. **Frontend:**
   ```
   cd frontend
   npm install
   npm run dev
   ```

3. Configure o banco no `.env` do backend.

## Usuários de Teste
- **Admin:** admin@example.com / password
- **Usuário comum:** test@example.com / password

## Estrutura do Projeto
- `backend/` - API Laravel
- `frontend/` - SPA React
- `docker-compose.yml` - Configuração Docker

## Testes
Execute os testes no backend:
```
cd backend
php artisan test
```

## Tecnologias Utilizadas
- **Backend:** Laravel 12, PHP 8.1, MySQL, Sanctum
- **Frontend:** React 19, TypeScript, Tailwind CSS, Axios
- **Infra:** Docker, Docker Compose

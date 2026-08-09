# 1. Iniciar o repositório local
git init

# 2. Adicionar todos os arquivos (o .gitignore protegerá seus bancos e tokens)
git add .

# 3. Criar o primeiro commit da estrutura profissional
git commit -m "Inicialização do repositório"

# 4. Criar a branch principal
git branch -M main

# 5. Conectar ao seu repositório remoto (Substitua pela sua URL do GitHub)
# Exemplo: git remote add origin https://github.com
git remote add origin https://github.com/jAgnaldoGomes/app0.0.4

# 6. Enviar o código para o GitHub
git push -u origin main

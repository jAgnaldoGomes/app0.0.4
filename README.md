# app0.0.4

Comandos principais e passo a passo.

rem — Mostra quais arquivos foram alterados na sua máquina.
git status 
rem — Prepara todas as modificações para serem salvas.
git add . 
rem — Cria um pacote oficial com as alterações e um texto explicativo.
git commit -m "Atualizando os arquivos" 
rem — Envia o pacote gravado para o seu repositório online no GitHub (substitua main por master se essa for a branch padrão do seu projeto).git push origin main 



…or create a new repository on the command line

echo "# app0.0.4" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/jAgnaldoGomes/app0.0.4.git
git push -u origin main

…or push an existing repository from the command line

git remote add origin https://github.com/jAgnaldoGomes/app0.0.4.git
git branch -M main
git push -u origin main


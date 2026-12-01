@echo off
chcp 65001 >nul
title Atualizar site — Elton Brizola
cd /d "%~dp0.."

echo.
echo ==============================================
echo   ATUALIZAR SITE
echo ==============================================
echo.

echo [1/3] Otimizando imagens...
python "_publicar\otimizar_imagens.py"
if errorlevel 1 goto erro

echo.
echo [2/3] Buscando alteracoes feitas no GitHub...
git pull --rebase --autostash
if errorlevel 1 goto erro

echo.
echo [3/3] Enviando para o GitHub...
git add -A
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "Atualizacao do site %date% %time:~0,5%"
  if errorlevel 1 goto erro
) else (
  echo Nenhuma alteracao nova nos arquivos.
)
rem Envia sempre, assim um envio que falhou antes e refeito agora
git push
if errorlevel 1 goto erro

echo.
echo Pronto! O site foi enviado. Em 1 ou 2 minutos a pagina publica estara atualizada.
goto fim

:erro
echo.
echo *** Algo deu errado. Leia a mensagem acima. Nada foi perdido. ***

:fim
echo.
pause

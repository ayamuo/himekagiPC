@echo off
chcp 65001 >nul
rem Himekagi デスクトップ版のビルド
rem 出力: dist\Himekagi\Himekagi.exe （このフォルダごと好きな場所に置いて使えます）
setlocal
cd /d "%~dp0.."
dotnet publish desktop\Himekagi.csproj -c Release -o dist\Himekagi
if errorlevel 1 (
  echo ビルドに失敗しました。
  exit /b 1
)
echo.
echo 完了: %cd%\dist\Himekagi\Himekagi.exe

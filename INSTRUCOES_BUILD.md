# Instruções para Build e Deploy no GitHub Pages

## Problema Atual
O PowerShell está bloqueando a execução de scripts npm/yarn.

## Solução 1: Habilitar execução de scripts (Recomendado)

1. Abra o PowerShell como **Administrador**
2. Execute o seguinte comando:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
3. Confirme com 'S' (Sim)

## Solução 2: Usar CMD ao invés de PowerShell

1. Abra o **Prompt de Comando (CMD)** como Administrador
2. Navegue até a pasta do frontend:
```cmd
cd c:\Users\pedro.bezerra\Desktop\Montador\projeto\frontend
```
3. Execute o build:
```cmd
npm run build
```

## Após o Build

Depois que o build for concluído, execute os seguintes comandos para mover os arquivos para a raiz:

### No PowerShell ou CMD:
```powershell
# Copiar arquivos da pasta build para a raiz
xcopy "c:\Users\pedro.bezerra\Desktop\Montador\projeto\frontend\build\*" "c:\Users\pedro.bezerra\Desktop\Montador\projeto\" /E /I /Y
```

## Configurar GitHub Pages

1. Faça commit dos arquivos na raiz:
```bash
git add .
git commit -m "Add built files for GitHub Pages"
git push origin main
```

2. No GitHub, vá em **Settings** > **Pages**
3. Em **Source**, selecione **Deploy from a branch**
4. Em **Branch**, selecione **main** e **/ (root)**
5. Clique em **Save**

## Iniciar servidor local para visualização

Após mover os arquivos para a raiz, você pode usar:

### Opção 1: Usar Live Server do VS Code
- Instale a extensão "Live Server" no VS Code
- Clique com botão direito no `index.html` na raiz
- Selecione "Open with Live Server"

### Opção 2: Usar Python (se instalado)
```cmd
cd c:\Users\pedro.bezerra\Desktop\Montador\projeto
python -m http.server 8000
```
Depois acesse: http://localhost:8000

### Opção 3: Usar Node.js
```cmd
cd c:\Users\pedro.bezerra\Desktop\Montador\projeto
npx serve .
```

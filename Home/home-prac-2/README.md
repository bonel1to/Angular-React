## Запуск

Нужны .NET 10 SDK, Node.js и npm.

Сначала запустите API в отдельном терминале:

```bash
cd React/home-prac-2/HybridApp.Server
dotnet run --launch-profile https
```

Для React нужно открыть второй терминал:

```bash
cd React/home-prac-2/HybridApp.Server/ClientApp/react
npm install
npm run dev
```

Для Angular третий терминал:

```bash
cd React/home-prac-2/HybridApp.Server/ClientApp/angular
npm install
npm start
```


# FS22 AgroPlanner online

O sistema agora roda com um servidor Node e salva os dados em SQLite.

## Rodar no seu computador

1. Instale Node.js 24 ou superior.
2. Dê dois cliques em `iniciar-agroplanner.bat`.

Ou, pelo PowerShell, entre na pasta do projeto:

```powershell
cd D:\SitemaFarming
```

E inicie:

```powershell
npm start
```

4. Abra:

```text
http://localhost:3333
```

O banco sera criado em `data/agroplanner.sqlite`.

## Usar em outros dispositivos na mesma rede

Quando o servidor iniciar, ele vai mostrar o link para acessar no celular, parecido com:

```text
http://192.168.0.25:3333
```

Abra esse endereço no navegador do celular enquanto ele estiver conectado no mesmo Wi-Fi do computador.

Se nao abrir, libere o Node.js no Firewall do Windows quando aparecer o aviso.

Tambem pode funcionar pelo nome do computador:

```text
http://NOME-DO-SEU-PC:3333
```

## Recursos adicionados

- Aba `Venda`: registra a quantidade exata vendida e o preco real do jogo, baixa o estoque e grava no historico.
- Aba `Historico`: mostra vendas, colheitas e sobras de contrato registradas.
- Aba `Sistema`: mostra links para celular e permite exportar/importar backup.
- Indicador de salvamento no topo da tela.
- Atalhos fixos no celular para `Silo`, `Vender`, `Colher` e `Historico`.
- Manifest/PWA basico para facilitar adicionar o app a tela inicial quando o navegador permitir.

O cronograma nao marca mais o mes real do calendario. Use os meses apenas como referencia do ciclo do jogo.

Se o celular parecer preso em uma versao antiga, feche a aba e abra de novo. Se ainda assim nao atualizar, use o menu do navegador para recarregar a pagina ou limpe os dados do site.

## Publicar na internet so para voce

Para uso sem login, o ideal e deixar acessivel somente na sua rede de casa.

Se voce publicar na internet, qualquer pessoa que descobrir o link pode abrir e alterar seus dados. Nesse caso, coloque login ou use uma VPN como Tailscale/ZeroTier para manter o acesso privado.

Em um provedor que permita Node.js 24 e disco persistente, configure:

- Comando de start: `npm start`
- Variavel `PORT`: normalmente o provedor define automaticamente
- Disco persistente montado mantendo a pasta `data/`

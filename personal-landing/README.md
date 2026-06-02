# Landing pessoal — instruções

Arquivos criados em `personal-landing`:

- `index.html` — página estática da sua landing.
- `styles.css` — estilos da página.
- `script.js` — script que permite editar os campos (usa `prompt`) e salva em `localStorage`.

Como testar localmente:

1. Abra `C:/Users/202508052601/Documents/Nike-landing-page/personal-landing/index.html` no seu navegador.
2. Clique no botão "✎ Editar" (canto inferior direito) para editar Nome, Bio, URL da foto, Email e Instagram.
3. As alterações são salvas no `localStorage` do seu navegador.

Observações e próximos passos que eu posso fazer por você:

- Se você me autorizar, eu tento buscar automaticamente a bio e a foto do seu perfil Instagram público e atualizo a página.
- Posso baixar a foto de perfil e incorporá-la localmente (se você confirmar que tem os direitos para isso).
- Posso ajustar cores, tipografia e adicionar seções (portfólio, projetos, formulário de contato).

Se quiser que eu importe os dados do seu perfil Instagram agora, confirme que posso tentar novamente buscar (o perfil precisa ser público). Caso prefira, cole aqui sua bio e a URL direta da imagem de perfil.

Como usar a imagem que você anexou aqui no repo:

- Salve a imagem de perfil que você anexou como `profile.jpg` dentro da pasta `personal-landing`.
- Caminho final esperado: `C:\Users\202508052601\Documents\Nike-landing-page\personal-landing\profile.jpg`.
- Se preferir usar o PowerShell para copiar a imagem (por exemplo, de `Downloads`), execute:

```powershell
cd "C:\Users\202508052601\Downloads"
Copy-Item -Path .\nome-da-imagem.jpg -Destination "C:\Users\202508052601\Documents\Nike-landing-page\personal-landing\profile.jpg"
```

Depois disso, abra `index.html` no navegador (`start index.html`) — a página usará `profile.jpg` automaticamente. Se a imagem não estiver presente, a página mostrará um placeholder.

Alterações adicionais que fiz por você:

- Adicionei a localização padrão: **Brasil** (visível na seção principal).
- Acrescentei seções de **Serviços / Interesses** e **Links**, com valores de exemplo que você pode editar pelo botão "✎ Editar".
- O botão Editar agora permite inserir: nome, bio, foto (URL), sobre, email, Instagram, localização, serviços (vírgula) e links (website/outro). Tudo é salvo no `localStorage`.

Se quiser que eu copie automaticamente a imagem anexada para `profile.jpg`, autorize-me a acessar a imagem anexada (ou me diga o nome do arquivo na sua pasta `Downloads`) e eu executo o passo para você.

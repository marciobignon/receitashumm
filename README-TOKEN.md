# Como gerar o Token do GitHub para o `admin.html`

> **Atenção:** **NÃO** use **SSH Keys** nem **GPG Keys**. Elas servem apenas para o Git no terminal.
> O `admin.html` precisa de um **Personal Access Token (PAT)**.

## Passo a passo (Token Fine-grained — recomendado)

1. Acesse o GitHub e clique na sua foto de perfil (canto superior direito) → **Settings**.
2. No menu lateral esquerdo, role até o final e clique em **Developer settings**.
3. Clique em **Personal access tokens** → **Fine-grained tokens**.
4. Clique em **Generate new token**.
5. Preencha:
   - **Token name**: `yum-recipes-admin`
   - **Expiration**: escolha a validade (ex.: 90 days ou No expiration)
   - **Repository access**: selecione **Only select repositories** → escolha o seu repositório `yum-recipes`.
6. Em **Permissions** → **Repository permissions**:
   - Procure **Contents** e mude de *No access* para **Read and write**.
7. Clique em **Generate token** no final da página.
8. **Copie o token** (ele começa com `github_pat_...` e só aparece uma vez).
9. Abra o `admin.html` do seu site, cole o token no campo **Personal Access Token (PAT)** junto com seu **Usuário**, **Repositório** e **Branch (`main`)**, e clique em **Salvar configuração**.

## Alternativa (Token Classic)

Se preferir o modo clássico: **Personal access tokens** → **Tokens (classic)** → **Generate new token (classic)** → marque a caixinha **`repo`** → copie o código (`ghp_...`).

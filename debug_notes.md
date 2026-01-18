# Debug Notes - BibleWorks SaaS

## Atualização do Banco de Dados (15/12/2025)

### Versões Disponíveis
O banco de dados foi atualizado com as seguintes versões:

| Código | Nome | Idioma | Versículos |
|--------|------|--------|------------|
| ARA | Almeida Revisada Atualizada | Portuguese | 30.681 |
| ARC | Almeida Revisada Corrigida | Portuguese | 30.681 |
| NA28 | Nestle-Aland 28th Edition | Greek | 7.941 |
| WTT | Westminster Hebrew OT | Hebrew | 22.922 |

### Alterações Realizadas
1. Substituído o banco de dados com as novas versões ARA e ARC
2. Atualizado `language_code` de "pt" para "Portuguese" para consistência
3. Alterado a versão padrão de ACF para ARA em:
   - `BrowseWindow.tsx` - selectedVersions inicial
   - `uiStore.ts` - currentVersion, searchVersion, parallelVersions
   - `SearchWindow.tsx` - lista de versões disponíveis

### Teste
- Interface carrega corretamente com ARA como versão padrão
- Texto de Mateus 1 exibido corretamente em português
- Seletor de versões mostra Portuguese, Greek e Hebrew como idiomas disponíveis
- Portuguese agora tem 2 versões: ARA e ARC

### Observação
A versão ACF foi removida do banco de dados pelo usuário. Apenas ARA e ARC estão disponíveis para português.

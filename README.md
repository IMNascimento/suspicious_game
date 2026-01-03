# 🕵️ Suspeito - Jogo de Dedução Social

Um jogo web responsivo de dedução social onde alguns jogadores são suspeitos e devem descobrir o tema secreto sem se revelarem.

## 📱 Características

- **100% Frontend**: HTML5, CSS3 e JavaScript puro (sem frameworks ou bibliotecas)
- **Mobile-First**: Interface otimizada para dispositivos móveis
- **Responsivo**: Funciona perfeitamente em smartphones, tablets e desktop
- **Offline**: Não requer conexão com internet após o carregamento
- **Acessível**: Design inclusivo com boa navegação por teclado
- **PWA-Ready**: Pode ser hospedado no GitHub Pages

## 🎮 Como Jogar

### Acesso Rápido às Regras

Um botão flutuante de ajuda (?) está disponível em todas as telas do jogo, permitindo consultar as regras a qualquer momento.

### Objetivo

Um jogo social onde alguns jogadores tentam descobrir o tema secreto enquanto os outros tentam identificá-los.

### Preparação

1. Reúna de 3 a 20 jogadores
2. Configure quantos serão suspeitos (mínimo 1)
3. Escolha a fonte de temas:
   - **Locais** (ex: Praia, Hospital, Aeroporto)
   - **Itens** (ex: Relógio, Celular, Guarda-chuva)
   - **Ambos** (mistura de locais e itens)

### Mecânica

1. **Revelação Secreta**
   - Cada jogador vê seu papel individualmente
   - **Inocentes** recebem o tema (ex: "Praia")
   - **Suspeitos** recebem apenas "VOCÊ É O SUSPEITO"

2. **Dinâmica Presencial**
   - Um jogador é sorteado para começar
   - Cada um fala algo relacionado ao tema
   - Suspeitos tentam se passar por inocentes
   - Inocentes tentam identificar os suspeitos

3. **Votação**
   - Após a rodada de falas, votem para eliminar alguém
   - Se acertarem um suspeito: **Inocentes vencem!**
   - Se errarem: Jogador eliminado e partida continua

### Vitória

- **Inocentes**: Eliminam **todos** os suspeitos (se houver 2 suspeitos, é preciso eliminar os 2)
- **Suspeitos**: Descobrem o tema ou sobrevivem até o final

**Importante**: Quando há múltiplos suspeitos, eliminar apenas 1 não garante vitória! O jogo continua até todos serem encontrados.

## 🚀 Como Rodar Localmente

### Opção 1: Abrir Diretamente

1. Faça o download ou clone o repositório
2. Abra o arquivo `index.html` em seu navegador
3. Pronto! O jogo está funcionando

### Opção 2: Servidor Local (Recomendado)

Se você tem o **Live Server** (extensão do VS Code):

```bash
# Abra o projeto no VS Code
# Clique com o botão direito em index.html
# Selecione "Open with Live Server"
```

Ou use qualquer servidor HTTP simples:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (http-server)
npx http-server -p 8000
```

Depois acesse: `http://localhost:8000`

## 📦 Como Publicar no GitHub Pages

### Passo 1: Criar Repositório

1. Crie um novo repositório no GitHub
2. Faça o upload dos arquivos ou use git:

```bash
git init
git add .
git commit -m "Initial commit: Suspeito game"
git branch -M main
git remote add origin https://github.com/IMNascimento/suspicious_game.git
git push -u origin main
```

### Passo 2: Ativar GitHub Pages

1. Vá nas **Settings** do repositório
2. Clique em **Pages** no menu lateral
3. Em **Source**, selecione:
   - Branch: `main`
   - Folder: `/ (root)`
4. Clique em **Save**

### Passo 3: Acessar

Após alguns minutos, seu jogo estará disponível em:

```
https://IMNascimento.github.io/suspeito/
```

## 📁 Estrutura de Arquivos

```
suspeito/
├── index.html      # Estrutura HTML do jogo
├── styles.css      # Estilos e design responsivo
├── app.js          # Lógica do jogo
└── README.md       # Documentação
```

## 🎯 Funcionalidades

### Configuração Flexível

- **Número de jogadores**: 3 a 50
- **Número de suspeitos**: 1 até N-1
- **Fonte de temas**: Locais, Itens ou Ambos
- **Seleção de temas**:
  - Totalmente aleatório (usa lista padrão)
  - Escolher manualmente da lista
  - Adicionar temas personalizados

### Listas Padrão

**100 Locais:**
Locais urbanos (Praia, Escola, Hospital, Aeroporto, Shopping, Academia, Cinema, Parque, Restaurante, Estádio, Igreja, Museu, Biblioteca, Hotel, Fazenda, Banco, Supermercado, Teatro, etc.), lugares de lazer (Parque de Diversões, Circo, Bowling, Karaokê, Bar, Clube, etc.), lugares públicos (Praça, Rodoviária, Metrô, Terminal, Prefeitura, Correios, etc.), lugares comerciais (Lojas diversas, Pet Shop, Floricultura, Salão de Beleza, etc.), lugares de saúde (Clínica, Consultório, UPA, Dentista, etc.) e muito mais!

**100 Itens:**
Eletrônicos (Celular, Tablet, Notebook, Câmera, Fone de Ouvido, etc.), acessórios pessoais (Relógio, Óculos, Mochila, Carteira, Guarda-chuva, etc.), papelaria (Caderno, Caneta, Lápis, Tesoura, etc.), itens de cozinha (Garrafa, Copo, Prato, Panela, etc.), higiene (Escova de Dente, Perfume, Toalha, etc.), vestuário (Camiseta, Calça, Tênis, etc.) e muito mais!

### Sistema de Votação

- Votação integrada no app
- Eliminação progressiva de jogadores
- Histórico de eliminados
- Detecção automática de vitória

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: 
  - Design mobile-first
  - Flexbox e Grid Layout
  - Variáveis CSS (Custom Properties)
  - Animações e transições
- **JavaScript ES6+**:
  - Manipulação do DOM
  - Fisher-Yates Shuffle (aleatoriedade justa)
  - Gerenciamento de estado
  - Event Listeners

## ✨ Destaques Técnicos

### Aleatoriedade Justa

Implementação do algoritmo **Fisher-Yates** para garantir seleção verdadeiramente aleatória dos suspeitos:

```javascript
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
```

### Gerenciamento de Estado

Sistema centralizado de estados para controle do fluxo do jogo:

- `home` - Tela inicial
- `setup` - Configuração
- `pass` - Passagem entre jogadores
- `reveal` - Revelação de papel
- `start-player` - Sorteio de quem começa
- `round` - Tela de rodada
- `vote` - Votação
- `end` - Resultado final

### Validações

- Número mínimo e máximo de jogadores
- Proporção adequada de suspeitos
- Verificação de temas selecionados
- Prevenção de temas duplicados

## 🎨 Design

- **Paleta de cores**: Tema escuro moderno
- **Tipografia**: System fonts para melhor performance
- **Ícones**: Emojis para compatibilidade universal
- **Feedback visual**: Animações suaves e transições
- **Acessibilidade**: 
  - Contraste adequado (WCAG AA)
  - Navegação por teclado
  - Semântica HTML5
  - ARIA labels

## 📱 Compatibilidade

Testado e funcionando em:

- ✅ Chrome Mobile (Android/iOS)
- ✅ Safari Mobile (iOS)
- ✅ Firefox Mobile
- ✅ Chrome Desktop
- ✅ Firefox Desktop
- ✅ Safari Desktop
- ✅ Edge

Resolução mínima: 320px

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um Fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📝 Ideias de Melhorias

- [ ] Adicionar timer opcional para rodadas
- [ ] Sistema de histórico de partidas
- [ ] Modo competitivo com pontuação
- [ ] Sons e efeitos sonoros (opcional)
- [ ] Temas visuais alternativos
- [ ] Modo multijogador online
- [ ] Estatísticas de jogadores
- [ ] Tutorial interativo

## 🔄 Melhorias Recentes

### v1.0.3
- 🐛 **CORRIGIDO**: Bug crítico onde seções de configuração apareciam mesmo quando "Totalmente aleatório" estava selecionado
- ✅ **CORRIGIDO**: Classe `.hidden` global agora funciona corretamente em todos os elementos
- ✅ **Garantido**: Interface limpa - seções aparecem SOMENTE quando necessário

### v1.0.2
- ✅ **Melhorado**: Interface de configuração mais limpa - seções aparecem SOMENTE quando necessário
- ✅ **Melhorado**: Labels dos radios mais descritivos com subtítulos explicativos
- ✅ **Melhorado**: Animação suave (slide down) ao mostrar/esconder seções
- ✅ **Melhorado**: Botão "Adicionar" tema personalizado agora ocupa largura total no mobile
- ✅ **Melhorado**: Indicador visual mais claro quando não há temas personalizados
- ✅ **Otimizado**: Experiência mobile-first aprimorada na tela de configuração

### v1.0.1
- ✅ **Corrigido**: Lógica de vitória agora verifica se TODOS os suspeitos foram eliminados
- ✅ **Novo**: Botão flutuante de ajuda para acesso rápido às regras durante o jogo
- ✅ **Novo**: Visual completamente redesenhado no estilo iOS nativo
- ✅ **Melhorado**: Feedback visual aprimorado ao eliminar suspeitos (mostra quantos restam)

### v1.0.0
- 🎉 Lançamento inicial do jogo

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👤 Autor

Desenvolvido by **[SophiaLabs](https://www.sophialabs.com.br)**

**Desenvolvedor Principal:** [Igor Nascimento](https://IMNascimento.github.io/Portifolio/)  
**GitHub:** [@IMNascimento](https://github.com/IMNascimento)

## 🎉 Divirta-se!

Aproveite o jogo e que vença o melhor detetive... ou o melhor impostor! 🕵️‍♂️

---

**Versão**: 1.0.3  
**Última atualização**: Janeiro 2026

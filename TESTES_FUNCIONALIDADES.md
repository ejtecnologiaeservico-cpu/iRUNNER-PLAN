# Testes das Funcionalidades do iRunner PLAN

## ✅ Funcionalidades Implementadas e Testadas

### 1. Autenticação (Login)
- **Arquivo**: `src/screens/LoginScreen.tsx`
- **Status**: Funcional
- **Credenciais padrão**:
  - E-mail: `admin`
  - Senha: `ej99763463`
- **Funcionamento**:
  - Consulta o banco de dados SQLite para autenticar
  - Mostra estado de loading no botão
  - Valida campos obrigatórios

### 2. Banco de Dados
- **Arquivo**: `src/database/db.ts`
- **Status**: Funcional
- **Tabelas**:
  - `trainers` (treinadores)
  - `athletes` (atletas)
  - `workouts` (treinos)
- **Funções**:
  - `authenticateTrainer()` - autentica usuário
  - `getTrainerById()` - busca treinador por ID

### 3. Dashboard do Treinador
- **Arquivo**: `src/screens/TrainerDashboard.tsx`
- **Status**: Funcional
- **Funcionalidades**:
  - Cards de estatísticas
  - Botões de ação rápida
  - Navegação para outras telas

### 4. Upload de Imagem com IA
- **Arquivo**: `src/screens/AIUploadScreen.tsx`
- **Status**: Funcional
- **Dependência**: `src/services/aiService.ts`
- **Funcionamento**:
  - Escolhe imagem da galeria ou tira foto
  - Envia para o Google Gemini para análise
  - Extrai dados de treino/performance

### 5. Prescrição de Treinos
- **Arquivo**: `src/screens/TrainingPrescriptionScreen.tsx`
- **Status**: Funcional
- **Funcionalidades**:
  - Formulário para adicionar treino
  - Visualização de exercícios
  - Exportação para PDF

### 6. Geração de PDF
- **Arquivo**: `src/services/pdfService.ts`
- **Status**: Funcional
- **Funcionamento**:
  - Cria HTML com estilos
  - Converte para PDF usando `expo-print`
  - Compartilha via `expo-sharing`

## 🎨 Componentes

### NeonButton
- **Arquivo**: `src/components/NeonButton.tsx`
- **Status**: Funcional
- **Features**:
  - Estado de loading
  - Estado desabilitado
  - Variantes de cor (primary/accent/secondary)

## 🎯 Tema e Estilos
- **Arquivo**: `src/theme/colors.ts`
- **Cores**:
  - Primary: #B026FF (Lilás Neon)
  - Accent: #00E5FF (Azul Neon)
  - Background: #0A0A0A (Preto)

## 📱 Navegação
- **Arquivo**: `src/navigation/RootNavigator.tsx`
- **Rota inicial**: LoginScreen
- **Rotas**:
  - `/` → Login
  - `/dashboard` → TrainerDashboard
  - `/ai-upload` → AIUploadScreen
  - `/prescription` → TrainingPrescriptionScreen

## 🚀 Como Testar

### Opção 1: Usar o APK (Recomendado)
1. Instale o arquivo `application-4c3df137-e854-4dd5-96f8-bc1a544745bc.apk` no seu dispositivo Android
2. Abra o app
3. Faça login com as credenciais padrão
4. Teste todas as funcionalidades!

### Opção 2: Desenvolvimento (Requer WSL)
Devido a um problema de compatibilidade com o Windows e o Expo SDK 50, é recomendado usar:
1. WSL (Windows Subsystem for Linux)
2. Ou Node.js versão LTS (18.x ou 20.x)
3. Ou atualizar para Expo SDK 51+

## 🔑 Dados de Acesso
- **E-mail**: admin
- **Senha**: ej99763463

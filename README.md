# Licenças, alvarás e responsáveis técnicos

Controle de vencimentos por filial, com status automático e aviso de documento vencido.

**Área:** Automação de processos

![Protótipo](tela.png)

## Problema
O acompanhamento de validades e do encerramento de filiais dependia de atualização manual.

## Solução
- Novos campos e status, inclusive "Encerrado" e vencimento indeterminado
- Encerramento da filial propagado para os registros relacionados
- Status vencido calculado após um ano da emissão da ART
- Notificação de ART vencida
- Validação no fluxo de fechamento de filial

## Como funciona
```mermaid
flowchart LR
  F[Fechamento de filial] --> B[Business Rule] --> R[(Licenças e responsáveis)]
  R --> V{Venceu?} -- sim --> N[Notificação]
```

## Tecnologias
Business Rules · UI Policies · Client Script · Notification · Tabelas customizadas

## Neste repositório
- `prototipo.html`: protótipo navegável no navegador (baixe e abra)
- `propagar-status.js`: trecho resumido da técnica

> Projeto desenvolvido na Agro Amazônia. Telas recriadas para portfólio no padrão visual do ConectAA, com dados fictícios; trechos de código, quando há, foram reescritos e resumidos e não são o código de produção.

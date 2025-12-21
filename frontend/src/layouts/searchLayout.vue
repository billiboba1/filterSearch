<script setup lang="ts" />

<template lang="pug">
.search-layout
    header.search-header
        .header-content
            h1.search-title Поиск
            p.search-subtitle селекты, поиск по тексту, сброс, список результатов с пагинацией

    main.search-main
        slot
</template>

<style lang="scss" scoped>
.search-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.search-header {
    background: white;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    padding: 20px 0;
    border-bottom: 2px solid #eef2f7;

    .header-content {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
    }
}

.search-title {
    margin: 0 0 8px 0;
    color: #2c3e50;
    font-size: 28px;
    font-weight: 700;
}

.search-subtitle {
    margin: 0;
    color: #7f8c8d;
    font-size: 14px;
    line-height: 1.4;
}

.search-main {
    flex: 1;
    padding: 30px 20px;
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
}

.search-footer {
    padding: 20px;
    text-align: center;
    background: white;
    border-top: 1px solid #eef2f7;
    color: #95a5a6;
    font-size: 14px;

    .footer-text {
        margin: 0;
    }
}
</style>

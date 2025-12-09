<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
</script>


<template>
    <h1>{{ error.statusCode }}</h1>
    <UError redirect="/" :error="{
        statusCode: 404,
        statusMessage: 'Page not found',
        message: 'The page you are looking for does not exist.'
    }" />
</template>
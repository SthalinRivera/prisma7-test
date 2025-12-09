<script setup lang="ts">
import { ref } from 'vue'

const form = ref({
    email: 'sthalin.dasd@gmail.com',
    name: ''
})

const loading = ref(false)
const message = ref('')

const submit = async () => {
    loading.value = true
    message.value = ''

    try {
        const res = await $fetch('/api/user', {
            method: 'POST',
            body: form.value
        })

        message.value = 'Usuario creado correctamente'
        form.value = { email: '', name: '' }
    } catch (err) {
        message.value = 'Error al crear usuario'
    }

    loading.value = false
}
</script>

<template>
    <UCard class="max-w-md mx-auto mt-8 p-4">
        <h2 class="text-xl font-bold mb-4">Crear Usuario</h2>

        <UForm @submit="submit" class="space-y-4">

            <UFormGroup label="Email">
                <UInput v-model="form.email" type="email" required />
            </UFormGroup>

            <UFormGroup label="Nombre">
                <UInput v-model="form.name" />
            </UFormGroup>

            <UButton type="submit" :loading="loading" color="primary">
                Crear usuario
            </UButton>

            <p class="text-sm text-green-400 mt-2">{{ message }}</p>
        </UForm>
    </UCard>
</template>

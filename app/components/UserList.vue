<script setup lang="ts">
interface User {
    id: number
    email: string
    name: string | null
}

interface UserResponse {
    success: boolean
    data: User[]
    error?: string
}

const { data } = await useFetch<UserResponse>('/api/user', {
    default: () => ({ success: false, data: [] })
})
const users = computed(() => {
    if (!data.value?.success) return []
    return data.value.data
})
</script>

<template>
    <UCard class="max-w-xl mx-auto mt-8">
        <h2 class="text-xl font-bold mb-4">Usuarios Registrados</h2>

        <div v-if="users.length === 0">
            No hay usuarios disponibles.
        </div>

        <ul v-else>
            <li v-for="u in users" :key="u.id" class="border-b py-2">
                <strong>{{ u.name }}</strong><br />
                {{ u.email }}
            </li>
        </ul>


    </UCard>
</template>

<template>
  <div class="min-h-screen flex items-center justify-center bg-background">
    <Card class="w-full max-w-md">
      <CardHeader>
        <CardTitle class="text-2xl">Đăng nhập</CardTitle>
        <CardDescription>
          Nhập email và mật khẩu để tiếp tục
        </CardDescription>
      </CardHeader>

      <CardContent class="space-y-4">
        <div class="space-y-2">
          <Label for="email">Email</Label>
          <Input id="email" v-model="email" type="email" placeholder="you@example.com" />
        </div>

        <div class="space-y-2">
          <Label for="password">Mật khẩu</Label>
          <Input id="password" v-model="password" type="password" />
        </div>
      </CardContent>

      <CardFooter class="flex flex-col gap-3">
        <Button class="w-full" @click="onSubmit">Đăng nhập</Button>

        <Button variant="outline" class="w-full">
          Đăng nhập với Google
        </Button>
      </CardFooter>
    </Card>
  </div>
</template>

<script setup lang="ts">    
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Label } from '../../../components/ui/label'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '../../../components/ui/card'
import { ref } from 'vue'
import { authService } from '../services/auth.service'

const email = ref('')
const password = ref('')

const onSubmit = async () => {
  try {
    await authService.login({
      email: email.value,
      password: password.value,
    })
    alert('Login success')
  } catch (e) {
    alert('Login failed')
  }
}
</script>

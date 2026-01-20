<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../components/ui/table'
import { Progress } from '../../../components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '../../../components/ui/avatar'

const stats = [
  { title: 'Users', value: '12,340', change: '+12%' },
  { title: 'Revenue', value: '$45,200', change: '+8%' },
  { title: 'Orders', value: '1,284', change: '-3%' },
  { title: 'Conversion', value: '3.2%', change: '+0.4%' },
]

const orders = [
  { id: '#1001', customer: 'John Doe', status: 'Paid', amount: '$120' },
  { id: '#1002', customer: 'Jane Smith', status: 'Pending', amount: '$89' },
  { id: '#1003', customer: 'Alex Brown', status: 'Failed', amount: '$45' },
]
</script>

<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold">Dashboard</h1>
        <p class="text-muted-foreground">Overview of your system performance</p>
      </div>
      <Button>Download Report</Button>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card v-for="s in stats" :key="s.title">
        <CardHeader>
          <CardDescription>{{ s.title }}</CardDescription>
          <CardTitle class="text-2xl">{{ s.value }}</CardTitle>
        </CardHeader>
        <CardContent>
          <Badge :variant="s.change.startsWith('-') ? 'destructive' : 'secondary'">
            {{ s.change }}
          </Badge>
        </CardContent>
      </Card>
    </div>

    <!-- Tabs -->
    <Tabs default-value="orders">
      <TabsList>
        <TabsTrigger value="orders">Recent Orders</TabsTrigger>
        <TabsTrigger value="performance">Performance</TabsTrigger>
      </TabsList>

      <TabsContent value="orders">
        <Card>
          <CardHeader>
            <CardTitle>Latest Orders</CardTitle>
            <CardDescription>Last transactions from your store</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead class="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow v-for="o in orders" :key="o.id">
                  <TableCell>{{ o.id }}</TableCell>
                  <TableCell class="flex items-center gap-2">
                    <Avatar class="h-6 w-6">
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    {{ o.customer }}
                  </TableCell>
                  <TableCell>
                    <Badge
                      :variant="o.status === 'Paid' ? 'secondary' : o.status === 'Pending' ? 'outline' : 'destructive'"
                    >
                      {{ o.status }}
                    </Badge>
                  </TableCell>
                  <TableCell class="text-right">{{ o.amount }}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="performance">
        <Card>
          <CardHeader>
            <CardTitle>System Performance</CardTitle>
            <CardDescription>Resource usage</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <div>
              <div class="flex justify-between mb-1">
                <span>CPU</span><span>65%</span>
              </div>
              <Progress :value="65" />
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>Memory</span><span>48%</span>
              </div>
              <Progress :value="48" />
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>Storage</span><span>82%</span>
              </div>
              <Progress :value="82" />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  </div>
</template>

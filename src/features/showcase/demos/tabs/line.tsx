import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function TabsLineDemo() {
  return (
    <Tabs defaultValue="all">
      <TabsList variant="line">
        <TabsTrigger value="all">Tất cả</TabsTrigger>
        <TabsTrigger value="active">Đang hoạt động</TabsTrigger>
        <TabsTrigger value="inactive">Ngưng hoạt động</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}

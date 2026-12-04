import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function TabsBasicDemo() {
  return (
    <Tabs defaultValue="profile" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="profile">Hồ sơ</TabsTrigger>
        <TabsTrigger value="security">Bảo mật</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Thanh toán
        </TabsTrigger>
      </TabsList>
      <TabsContent value="profile">
        <Card>
          <CardHeader>
            <CardTitle>Hồ sơ</CardTitle>
            <CardDescription>Thông tin hiển thị công khai.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm">Nội dung tab Hồ sơ.</CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="security">
        <Card>
          <CardHeader>
            <CardTitle>Bảo mật</CardTitle>
            <CardDescription>Mật khẩu và xác thực 2 bước.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm">Nội dung tab Bảo mật.</CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}

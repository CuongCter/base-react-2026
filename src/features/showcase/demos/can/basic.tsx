import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PERMISSIONS } from '@/config/permissions'
import { Can, useAuth, usePermission } from '@/features/auth'

export default function CanBasicDemo() {
  const { user } = useAuth()
  const canDelete = usePermission(PERMISSIONS.users.delete)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-wrap items-center gap-1.5 text-sm">
        Quyền của bạn:
        {user?.permissions.map((permission) => (
          <Badge key={permission} variant="outline" className="font-mono">
            {permission}
          </Badge>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {/* Hidden when the permission is missing */}
        <Can permission={PERMISSIONS.users.create}>
          <Button>Tạo người dùng</Button>
        </Can>

        {/* Fallback content instead of hiding */}
        <Can
          permission={PERMISSIONS.users.update}
          fallback={<Button disabled>Sửa (không có quyền)</Button>}
        >
          <Button variant="outline">Sửa</Button>
        </Can>

        {/* Hook form: useful for props, conditions or disabling */}
        <Button variant="destructive" disabled={!canDelete}>
          Xoá {canDelete ? '' : '(không có quyền)'}
        </Button>

        {/* mode="any": at least one of the permissions */}
        <Can permission={[PERMISSIONS.users.update, PERMISSIONS.users.delete]} mode="any">
          <Button variant="secondary">Quản lý</Button>
        </Can>
      </div>
      <p className="text-sm text-muted-foreground">
        Đăng nhập bằng tài khoản viewer/editor để thấy khác biệt.
      </p>
    </div>
  )
}

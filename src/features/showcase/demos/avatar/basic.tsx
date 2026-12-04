import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'
import { getInitials } from '@/lib/format'

const MEMBERS = ['Nguyễn Văn An', 'Trần Thị Bình', 'Lê Minh Châu']

export default function AvatarBasicDemo() {
  return (
    <>
      <Avatar size="sm">
        <AvatarFallback>{getInitials('Nguyễn An')}</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/favicon.svg" alt="Base Admin" />
        <AvatarFallback>BA</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        {/* Broken image: the fallback is shown */}
        <AvatarImage src="/does-not-exist.png" alt="Lê Hải" />
        <AvatarFallback>{getInitials('Lê Hải')}</AvatarFallback>
      </Avatar>
      <AvatarGroup>
        {MEMBERS.map((name) => (
          <Avatar key={name}>
            <AvatarFallback>{getInitials(name)}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+5</AvatarGroupCount>
      </AvatarGroup>
    </>
  )
}

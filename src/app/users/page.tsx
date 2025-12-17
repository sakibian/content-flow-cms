import { MainLayout } from "@/components/layout/main-layout"
import { UsersManager } from "@/components/users/users-manager"

export default function UsersPage() {
  return (
    <MainLayout>
      <UsersManager />
    </MainLayout>
  )
}
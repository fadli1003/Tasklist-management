import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import user from "@/routes/user";
import { Head } from "@inertiajs/react";
import KonfirmasiDelete from "@/components/tambahan/confirm-delete";
import { Button } from "@/components/ui/button";
import { UserPen, UserPlus2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User',
        href: user.index().url,
    },
];

export default function Index () {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
        <Head title="User" />
        <div>

        </div>
    </AppLayout>
  )
}

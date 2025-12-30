import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { NavGroup } from '@/types';
import { Link } from '@inertiajs/react';
import { LayoutGrid, ClipboardList, ListTodo, UserPlus2, UserRound, } from 'lucide-react';
import tugas from '@/routes/tugas';
import listTugas from '@/routes/listTugas';
import user from '@/routes/user';

const mainNavItems: NavGroup[] = [
    {
        label: 'Platform',
        items: [
            {
                title: 'Dashboard',
                href: dashboard().url,
                icon: LayoutGrid,
            },
        ],
    },
    {
        label: 'List Tugas',
        items: [
            {
                title: 'List Tugas',
                href: listTugas.index().url,
                icon: ClipboardList,
            },
            {
                title: 'Tambah List Tugas',
                href: listTugas.create().url,
                icon: ListTodo
            },
        ],
    },
    {
        label: 'Tugas',
        items: [
            {
                title: 'Tugas',
                href: tugas.index().url,
                icon: ClipboardList,
            },
            {
                title: 'Tambah Tugas',
                href: tugas.create().url,
                icon: ListTodo
            }
        ],
    },
    {
        label: 'User',
        items: [
            {
                title: 'User',
                href: '/user',
                icon: UserRound,
            },
            {
                title: 'Tambah User',
                href: user.create().url,
                icon: UserPlus2
            },
        ],
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain group={mainNavItems}/>
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

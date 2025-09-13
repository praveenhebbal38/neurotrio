'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  Bot,
  LayoutDashboard,
  Menu,
  Landmark,
  CreditCard,
  PiggyBank,
  TrendingUp,
  Target,
  FileText,
  Settings,
  Receipt,
  ShoppingBasket,
  BookText
} from 'lucide-react';
import { UserNav } from './user-nav';
import { cn } from '@/lib/utils';
import { Logo } from './logo';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/chat', icon: Bot, label: 'AI Assistant' },
  { href: '/accounts', icon: Landmark, label: 'Accounts' },
  { href: '/cards', icon: CreditCard, label: 'Cards' },
  { href: '/loans', icon: Receipt, label: 'Loans' },
  { href: '/investments', icon: TrendingUp, label: 'Investments' },
  { href: '/budgets', icon: PiggyBank, label: 'Budgets' },
  { href: '/goals', icon: Target, label: 'Goals' },
  { href: '/microtransactions', icon: ShoppingBasket, label: 'Microtransactions' },
  { href: '/jargon-buster', icon: BookText, label: 'Jargon Buster' },
  { href: '/reports', icon: FileText, label: 'Reports' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const NavContent = () => (
    <nav className="grid items-start gap-2 text-sm font-medium">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-all hover:text-sidebar-primary hover:bg-sidebar-accent',
            {
              'bg-sidebar-accent text-sidebar-primary font-semibold': pathname.startsWith(item.href),
            }
          )}
        >
          <item.icon className="h-5 w-5" />
          {item.label}
        </Link>
      ))}
    </nav>
  );
  
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-sidebar md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b border-sidebar-border px-4 lg:h-[60px] lg:px-6">
            <Logo />
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="grid items-start p-2 text-sm font-medium lg:p-4">
              <NavContent />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col bg-sidebar border-r-0 p-0">
              <div className="p-4 border-b border-sidebar-border h-14 flex items-center">
                 <Logo />
              </div>
              <div className="overflow-y-auto p-2">
                <NavContent />
              </div>
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
            {/* Can add search or breadcrumbs here */}
          </div>
          <UserNav />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-muted/40">
          {children}
        </main>
      </div>
    </div>
  );
}

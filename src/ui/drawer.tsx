// The shadcn/ui Drawer (a thin layer over Vaul), without Tailwind: each part carries a data-slot and the caller's class.
import type { ComponentProps } from 'react';
import { Drawer as Vaul } from 'vaul';

export const Drawer = (props: ComponentProps<typeof Vaul.Root>) => <Vaul.Root {...props} />;
export const DrawerClose = (props: ComponentProps<typeof Vaul.Close>) => <Vaul.Close data-slot="drawer-close" {...props} />;
export const DrawerTitle = (props: ComponentProps<typeof Vaul.Title>) => <Vaul.Title data-slot="drawer-title" {...props} />;
export const DrawerDescription = (props: ComponentProps<typeof Vaul.Description>) => <Vaul.Description data-slot="drawer-description" {...props} />;

export function DrawerContent({ overlayClassName, ...props }: ComponentProps<typeof Vaul.Content> & { overlayClassName?: string }) {
  return (
    <Vaul.Portal>
      <Vaul.Overlay data-slot="drawer-overlay" className={overlayClassName} />
      <Vaul.Content data-slot="drawer-content" {...props} />
    </Vaul.Portal>
  );
}

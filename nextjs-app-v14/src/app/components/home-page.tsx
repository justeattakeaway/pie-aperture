'use client';

import NavigationLayout from "@/app/layout/navigation";
import { PieLink } from '@justeattakeaway/pie-link/dist/react';
import { useRouter } from 'next/navigation';

export default function HomePage() {

  const router = useRouter();

  return (
    <NavigationLayout title="Aperture">
    <h2>Demo Integrations</h2>
    <ul>
        <li><PieLink onClick={() => router.push('/integrations/css-only-button')} tag="button">CSS Only Button</PieLink></li>
        <li><PieLink onClick={() => router.push('/integrations/css-only-radio')} tag="button">CSS Only Radio</PieLink></li>
        <li><PieLink onClick={() => router.push('/integrations/controlled-form')} tag="button">Controlled Form Demo</PieLink></li>
        <li><PieLink onClick={() => router.push('/integrations/uncontrolled-form')} tag="button">Uncontrolled Form Demo</PieLink></li>
        <li><PieLink onClick={() => router.push('/integrations/typography-classes')} tag="button">Typography Demo (CSS Classes)</PieLink></li>
        <li><PieLink onClick={() => router.push('/integrations/typography-mixins')} tag="button">Typography Demo (Mixins)</PieLink></li>
    </ul>
    <h2>Component Pages</h2>
    <ul>
        <li><PieLink onClick={() => router.push('/components/accordion')} tag="button">Accordion</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/assistive-text')} tag="button">Assistive Text</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/avatar')} tag="button">Avatar</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/button')} tag="button">Button</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/breadcrumb')} tag="button">Breadcrumb</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/card')} tag="button">Card</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/checkbox')} tag="button">Checkbox</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/checkbox-group')} tag="button">Checkbox Group</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/chip')} tag="button">Chip</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/cookie-banner')} tag="button">Cookie Banner</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/custom-tag')} tag="button">Custom Tag</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/data-table')} tag="button">Data Table</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/divider')} tag="button">Divider</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/dropdown')} tag="button">Dropdown</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/form-label')} tag="button">Form Label</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/icon')} tag="button">Icon</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/icon-button')} tag="button">Icon Button</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/icon-with-background')} tag="button">Icon With Background</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/link')} tag="button">Link</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/list')} tag="button">List</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/lottie-player')} tag="button">Lottie Player</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/modal')} tag="button">Modal</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/notification')} tag="button">Notification</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/pagination')} tag="button">Pagination</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/pagination-interactive')} tag="button">Pagination (Interactive)</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/popover')} tag="button">Popover</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/radio')} tag="button">Radio</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/radio-group')} tag="button">Radio Group</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/list-item-radio-selection')} tag="button">List Item Radio Selection</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/list-item-switch-selection')} tag="button">List Item Switch Selection</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/list-item-checkbox-selection')} tag="button">List Item Checkbox Selection</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/list-item-link')} tag="button">List Item Link</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/list-item-button')} tag="button">List Item Button</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/skeleton')} tag="button">Skeleton</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/spinner')} tag="button">Spinner</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/switch')} tag="button">Switch</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/select')} tag="button">Select</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/tag')} tag="button">Tag</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/text-input')} tag="button">Text Input</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/textarea')} tag="button">Textarea</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/toast')} tag="button">Toast</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/toast-provider')} tag="button">Toast Provider</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/thumbnail')} tag="button">Thumbnail</PieLink></li>
        <li><PieLink onClick={() => router.push('/components/tooltip')} tag="button">Tooltip</PieLink></li>
    </ul>
    </NavigationLayout>
  );
}

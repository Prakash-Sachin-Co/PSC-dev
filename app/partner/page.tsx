export const revalidate = 0;

import { redirect } from 'next/navigation';

export default function PartnerIndexPage() {
  redirect('/team');
}

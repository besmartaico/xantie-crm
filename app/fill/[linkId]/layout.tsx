// @ts-nocheck
import { getLinkById } from '@/lib/docLinks'

export const dynamic = 'force-dynamic'

// The public fill link is shared by text and email, so the preview and tab title
// carry only the document's name, not the CRM's.
export async function generateMetadata({ params }) {
  let name = 'Document to complete'
  try {
    const { linkId } = await params
    const found = await getLinkById(linkId)
    if (found && found.record && found.record.documentName) name = found.record.documentName
  } catch (e) {
    // fall through to the generic title
  }
  return {
    title: { absolute: name },
    description: 'Fill in and sign this document.',
    openGraph: { title: name, description: 'Fill in and sign this document.', siteName: name },
    twitter: { title: name, description: 'Fill in and sign this document.' },
  }
}

export default function FillLayout({ children }) {
  return children
}

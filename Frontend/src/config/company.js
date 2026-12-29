// Change the company name here once, then rebuild the website.
export const COMPANY_NAME = 'Loan to SME'

// Add only verified official company profiles.
export const COMPANY_SOCIALS = [
  // { label: 'Facebook', url: 'https://...', symbol: 'f' },
]

export function escapeXml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }
  return String(value).replace(/[&<>"']/g, character => entities[character])
}

export function brandedSvg(template) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    template.replaceAll('__COMPANY_NAME__', escapeXml(COMPANY_NAME))
  )
}

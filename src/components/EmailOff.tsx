// Cloudflare rewrites email addresses it finds in HTML. These markers tell it to leave
// the wrapped content alone, so the address stays plain text for people and crawlers.
const open = { __html: '<!--email_off-->' }
const close = { __html: '<!--/email_off-->' }

export default function EmailOff({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span hidden dangerouslySetInnerHTML={open} />
      {children}
      <span hidden dangerouslySetInnerHTML={close} />
    </>
  )
}

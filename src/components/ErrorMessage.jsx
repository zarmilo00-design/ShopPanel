export default function ErrorMessage({ children }) {
  if (!children) return null
  return <div className="sp-alert-error" role="alert">{children}</div>
}

import { useTranslation } from '../../hooks/useTranslation'

/** "2022 - 2026", which a screen reader says as "2022 to 2026" instead of "2022 minus 2026". */
export default function Period({ children }: { children: string }) {
  const { t } = useTranslation()
  const [from, to] = children.split(' - ')
  if (!to) return children

  return (
    <>
      <span aria-hidden="true">{children}</span>
      <span className="visually-hidden">
        {from} {t.a11y.to} {to}
      </span>
    </>
  )
}

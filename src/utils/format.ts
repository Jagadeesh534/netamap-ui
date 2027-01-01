export const unavailable = 'Data unavailable'
export const number = (n?: number | null) => (n == null ? unavailable : n.toLocaleString('en-IN'))
export const cash = (n?: number | null) =>
  n == null ? unavailable : n >= 100 ? '₹' + (n / 100).toFixed(2) + ' Cr' : '₹' + number(n) + ' L'
export const percent = (n?: number | null) => (n == null ? unavailable : n + '%')
export const date = (s?: string) =>
  s
    ? new Date(s + 'T00:00:00').toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : unavailable

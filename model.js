export function assert(ok, message) {
  if (!ok) throw new RangeError(message)
}
const lines = (s) =>
  s
    .trim()
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean)
function number(s, min = 0, max = 1e6) {
  const n = Number(s)
  assert(
    typeof s === 'string' &&
      s.trim() &&
      Number.isFinite(n) &&
      n >= min &&
      n <= max,
    'Expected a number between ' + min + ' and ' + max,
  )
  return n
}
function integer(s, min = 0, max = 1000000) {
  const value = number(s, min, max)
  assert(Number.isInteger(value), 'Expected a whole number')
  return value
}
function fields(s, n, sep = '|') {
  const a = s.split(sep).map((x) => x.trim())
  assert(
    a.length === n && a.every(Boolean),
    'Expected ' + n + ' fields separated by ' + sep,
  )
  return a
}
export function compute(input) {
  const [head, ...jobs] = lines(input),
    workers = Array(integer(head, 1, 100)).fill(0)
  assert(jobs.length, 'Add a job')
  const rows = jobs
    .map((s) => {
      const [job, a, b] = fields(s, 3)
      return [job, integer(a), integer(b, 1)]
    })
    .sort((a, b) => a[1] - b[1])
    .map(([job, a, b]) => {
      const first = Math.min(...workers),
        i = workers.indexOf(first),
        start = Math.max(a, first)
      workers[i] = start + b
      return [job, i + 1, start, start + b, start - a]
    })
  return {
    summary:
      'Average wait · ' +
      (rows.reduce((s, r) => s + r[4], 0) / rows.length).toFixed(2) +
      ' min',
    columns: ['Job', 'Worker', 'Start', 'Finish', 'Wait'],
    rows,
  }
}
export const example =
  '2\nExport | 0 | 10\nIndex | 2 | 4\nPreview | 4 | 1\nRender | 5 | 6'

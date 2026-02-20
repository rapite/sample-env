export default function Page() {
  return (
    <ul>
      <li>Vercel Env: {process.env.VERCEL_ENV}</li>
      <li>Env Var: {process.env.ENV_VAR}</li>
    </ul>
  )
}
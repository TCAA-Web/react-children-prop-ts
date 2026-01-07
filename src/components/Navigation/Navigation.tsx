import style from './Navigation.module.scss'

export function Navigation() {
  return (
    <ul className={style.navClass}>
      <li>Home</li>
      <li>Products</li>
      <li>About</li>
    </ul>
  )
}

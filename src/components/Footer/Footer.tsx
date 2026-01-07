import style from './Footer.module.scss'

export function Footer() {
  return (
    <footer className={style.footerClass}>
      <div>
        <h5>Links</h5>
        <ul>
          <li>HOME</li>
          <li>ABOUT</li>
          <li>CAUSE</li>
          <li>ANIMALS</li>
        </ul>
      </div>
      <div>
        <h5>Adrress</h5>
        <ul>
          <li>Homestreet 212</li>
          <li>23422 Supertown</li>
        </ul>
      </div>
      <div>
        <h5>Contact</h5>
        <ul>
          <li>Phone: 1312 12344</li>
          <li>email: somemail@mail.com</li>
        </ul>
      </div>
    </footer>
  )
}

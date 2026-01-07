import style from './Button.module.scss'

interface ButtonInterface {
  buttonText: string
  buttonColor: string
}

export function Button({ buttonText, buttonColor }: ButtonInterface) {
  function handleClick() {
    alert('This is an alert!')
  }

  return (
    <button style={{ backgroundColor: buttonColor }} className={style.buttonClass} onClick={handleClick}>
      {buttonText}
    </button>
  )
}

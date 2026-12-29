export class SendErrorAndSuccess {
  public static create = (msg: string) => {
    const message = document.querySelector('.form__validated') as HTMLSpanElement
    const icons = document.querySelectorAll('.form__validated-img') as NodeListOf<HTMLImageElement>

    message.classList.add('form__validated--active')

    icons.forEach(icon => {
      if (msg === 'error') {
        icon.setAttribute('src', '/images/error.png')
        icon.setAttribute('alt', msg)
        message.children[1].classList.add('form__validated--error')
        message.children[1].classList.remove('form__validated--success')
        message.children[1].textContent = 'Error, Rellena los campos correctamente'
      }

      if (msg === 'success') {
        icon.setAttribute('src', '/images/check.png')
        icon.setAttribute('alt', msg)
        message.children[1].classList.add('form__validated--success')
        message.children[1].classList.remove('form__validated--error')
        message.children[1].textContent = 'Mensage enviado'
      }
    })

    setTimeout(() => {
      message.classList.remove('form__validated--active')
    }, 4000);
  }
}
